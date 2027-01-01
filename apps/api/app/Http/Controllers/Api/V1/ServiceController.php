<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Domain\Content\RichTextSanitizer;
use App\Domain\Content\SlugRedirectConflict;
use App\Domain\Content\SlugRedirectManager;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\SlugRedirect;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

final class ServiceController
{
    public function __construct(
        private readonly RichTextSanitizer $sanitizer,
        private readonly SlugRedirectManager $redirects,
    ) {}

    public function publicIndex(Request $request): JsonResponse
    {
        $validated = $this->validateListQuery($request, ['page', 'per_page', 'search', 'sort_by', 'sort_direction'], ['display_order', 'title', 'updated_at']);
        $builder = Service::query()->with('category')
            ->where('status', 'published')->where('is_active', true);

        if (! empty($validated['search'])) {
            $term = trim($validated['search']);
            $builder->where(fn (Builder $query) => $query->where('title', 'like', '%'.$term.'%')->orWhere('summary', 'like', '%'.$term.'%'));
        }

        $paginator = $builder
            ->orderBy($validated['sort_by'] ?? 'display_order', $validated['sort_direction'] ?? 'asc')
            ->orderBy('id', 'asc')
            ->paginate((int) ($validated['per_page'] ?? 10), ['*'], 'page', (int) ($validated['page'] ?? 1));

        return response()->json([
            'success' => true,
            'data' => $paginator->getCollection()->map(fn (Service $service): array => $this->publicItem($service))->values(),
            'meta' => ['pagination' => [
                'page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
                'last_page' => $paginator->lastPage(),
            ]],
        ]);
    }

    public function publicShow(string $slug): JsonResponse
    {
        $service = Service::query()->with('category')
            ->where('slug', $slug)->where('status', 'published')->where('is_active', true)->first();

        if ($service === null) {
            $redirect = SlugRedirect::query()->where('resource_type', 'service')->where('old_slug', $slug)->first();
            if ($redirect !== null) {
                $target = Service::query()->whereKey($redirect->target_id)->where('status', 'published')
                    ->where('is_active', true)->first();
                if ($target !== null) {
                    return response()->json(['success' => true, 'data' => ['redirect_to' => $target->slug]], 301)
                        ->header('Location', '/api/v1/services/'.$target->slug)
                        ->header('Cache-Control', 'no-store');
                }
            }
            return $this->error('Service not found.', 'NOT_FOUND', 404, false)->header('Cache-Control', 'no-store');
        }

        return response()->json(['success' => true, 'data' => $this->publicItem($service)]);
    }

    public function publicCategories(): JsonResponse
    {
        $categories = ServiceCategory::query()
            ->where('is_active', true)
            ->whereHas('services', fn (Builder $query) => $query->where('status', 'published')->where('is_active', true))
            ->orderBy('display_order')->orderBy('name')
            ->get(['id', 'name', 'slug']);

        return response()->json([
            'success' => true,
            'data' => $categories->map(fn (ServiceCategory $category): array => [
                'name' => $category->name,
                'slug' => $category->slug,
            ])->values(),
        ]);
    }

    public function adminIndex(Request $request): JsonResponse
    {
        $query = $request->query();
        $allowed = ['page', 'per_page', 'search', 'sort_by', 'sort_direction', 'status', 'is_active', 'category_id'];
        if (array_diff(array_keys($query), $allowed) !== []) {
            return $this->error('Unsupported query parameter.', 'INVALID_QUERY_PARAMETER', 422);
        }

        $validated = Validator::make($query, [
            'page' => ['sometimes', 'integer', 'min:1'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
            'search' => ['sometimes', 'string'],
            'sort_by' => ['sometimes', Rule::in(['display_order', 'title', 'updated_at'])],
            'sort_direction' => ['sometimes', Rule::in(['asc', 'desc'])],
            'status' => ['sometimes', Rule::in(['draft', 'published', 'archived'])],
            'is_active' => ['sometimes', 'boolean'],
            'category_id' => ['sometimes', 'integer', 'min:1'],
        ])->validate();

        $builder = Service::query()->with('category');
        if (isset($validated['search']) && trim($validated['search']) !== '') {
            $term = trim($validated['search']);
            $builder->where(fn (Builder $query) => $query->where('title', 'like', '%'.$term.'%')->orWhere('slug', 'like', '%'.$term.'%'));
        }
        if (isset($validated['status'])) $builder->where('status', $validated['status']);
        if (array_key_exists('is_active', $validated)) $builder->where('is_active', (bool) $validated['is_active']);
        if (isset($validated['category_id'])) $builder->where('category_id', $validated['category_id']);

        $paginator = $builder
            ->orderBy($validated['sort_by'] ?? 'updated_at', $validated['sort_direction'] ?? 'desc')
            ->orderBy('id', 'desc')
            ->paginate((int) ($validated['per_page'] ?? 10), ['*'], 'page', (int) ($validated['page'] ?? 1));

        return $this->privateJson([
            'success' => true,
            'data' => $paginator->getCollection()->map(fn (Service $service): array => $this->adminItem($service))->values(),
            'meta' => ['pagination' => [
                'page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
                'last_page' => $paginator->lastPage(),
            ]],
        ]);
    }

    public function adminCategories(): JsonResponse
    {
        $categories = ServiceCategory::query()->orderBy('display_order')->orderBy('name')->get(['id', 'name', 'slug']);
        return $this->privateJson([
            'success' => true,
            'data' => $categories->map(fn (ServiceCategory $category): array => [
                'id' => (string) $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
            ])->values(),
        ]);
    }

    public function adminShow(string $id): JsonResponse
    {
        $service = Service::query()->with('category')->findOrFail($id);
        return $this->privateJson(['success' => true, 'data' => $this->adminItem($service)]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validatedWrite($request);
        if ($data instanceof JsonResponse) return $data;
        $data = $this->sanitizeWrite($data);
        if ($data instanceof JsonResponse) return $data;

        try {
            $service = DB::transaction(function () use ($data): Service {
                $service = Service::query()->create([
                    ...$data,
                    'status' => 'draft',
                    'is_active' => false,
                    'published_at' => null,
                ]);
                $this->redirects->assertSlugAvailable('service', $service->slug, (int) $service->id);
                return $service;
            });
        } catch (SlugRedirectConflict $exception) {
            return $this->error($exception->getMessage(), 'SLUG_REDIRECT_CONFLICT', 409);
        }

        return $this->privateJson(['success' => true, 'data' => $this->adminItem($service->load('category'))], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $data = $this->validatedWrite($request, (int) $id);
        if ($data instanceof JsonResponse) return $data;
        $data = $this->sanitizeWrite($data);
        if ($data instanceof JsonResponse) return $data;

        try {
            $service = DB::transaction(function () use ($id, $data): Service {
                $locked = Service::query()->lockForUpdate()->findOrFail($id);
                if ($locked->slug !== $data['slug']) {
                    $this->redirects->recordRename('service', $locked->slug, $data['slug'], (int) $locked->id);
                } else {
                    $this->redirects->assertSlugAvailable('service', $locked->slug, (int) $locked->id);
                }
                $locked->fill($data);
                $locked->save();
                return $locked;
            });
        } catch (SlugRedirectConflict $exception) {
            return $this->error($exception->getMessage(), 'SLUG_REDIRECT_CONFLICT', 409);
        }

        return $this->privateJson(['success' => true, 'data' => $this->adminItem($service->fresh('category'))]);
    }

    public function publish(string $id): JsonResponse
    {
        $service = Service::query()->findOrFail($id);
        if ($service->status === 'archived') return $this->error('Archived services cannot be published.', 'CONFLICT', 409);
        if (trim($service->title) === '' || trim($service->slug) === '' || trim((string) $service->summary) === '' || trim($service->description) === '') {
            return $this->error('A service needs title, slug, summary and description before publication.', 'VALIDATION_ERROR', 422);
        }

        $service->status = 'published';
        $service->published_at = $service->published_at ?? now();
        $service->save();

        return $this->privateJson(['success' => true, 'data' => [
            'id' => (string) $service->id,
            'status' => $service->status,
            'published_at' => $service->published_at->toISOString(),
        ]]);
    }

    public function unpublish(string $id): JsonResponse
    {
        $service = Service::query()->findOrFail($id);
        if ($service->status === 'archived') return $this->error('Archived services cannot be unpublished.', 'CONFLICT', 409);
        $service->status = 'draft';
        $service->published_at = null;
        $service->save();

        return $this->privateJson(['success' => true, 'data' => [
            'id' => (string) $service->id,
            'status' => $service->status,
            'published_at' => null,
        ]]);
    }

    public function archive(string $id): JsonResponse
    {
        $service = Service::query()->findOrFail($id);
        $service->status = 'archived';
        $service->is_active = false;
        $service->save();

        return $this->privateJson(['success' => true, 'data' => [
            'id' => (string) $service->id,
            'status' => $service->status,
            'published_at' => $service->published_at?->toISOString(),
        ]]);
    }

    public function activation(Request $request, string $id): JsonResponse
    {
        $unknown = array_values(array_diff(array_keys($request->json()->all()), ['is_active']));
        if ($unknown !== []) return $this->error('Unsupported request field.', 'VALIDATION_ERROR', 422);
        $validated = $request->validate(['is_active' => ['required', 'boolean']]);
        $service = Service::query()->findOrFail($id);

        if ($service->status === 'archived' && (bool) $validated['is_active']) {
            return $this->error('Archived services cannot be activated.', 'CONFLICT', 409);
        }

        $service->is_active = (bool) $validated['is_active'];
        $service->save();

        return $this->privateJson(['success' => true, 'data' => $this->adminItem($service->fresh('category'))]);
    }

    private function validateListQuery(Request $request, array $allowed, array $sortValues): array
    {
        $query = $request->query();
        if (array_diff(array_keys($query), $allowed) !== []) {
            abort(response()->json(['success' => false, 'message' => 'Unsupported query parameter.', 'code' => 'INVALID_QUERY_PARAMETER'], 422));
        }

        return Validator::make($query, [
            'page' => ['sometimes', 'integer', 'min:1'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
            'search' => ['sometimes', 'string'],
            'sort_by' => ['sometimes', Rule::in($sortValues)],
            'sort_direction' => ['sometimes', Rule::in(['asc', 'desc'])],
        ])->validate();
    }

    private function validatedWrite(Request $request, ?int $ignoreId = null): array|JsonResponse
    {
        $allowed = ['title', 'slug', 'category_id', 'summary', 'description', 'featured_media_id', 'display_order', 'seo_title', 'seo_description'];
        if (array_diff(array_keys($request->json()->all()), $allowed) !== []) {
            return $this->error('Unsupported request field.', 'VALIDATION_ERROR', 422);
        }

        $data = Validator::make($request->json()->all(), [
            'title' => ['required', 'string', 'min:1', 'max:255'],
            'slug' => ['required', 'string', 'min:1', 'max:255', Rule::unique('services', 'slug')->ignore($ignoreId)],
            'category_id' => ['sometimes', 'nullable', 'integer', 'exists:service_categories,id'],
            'summary' => ['sometimes', 'nullable', 'string'],
            'description' => ['required', 'string'],
            'featured_media_id' => ['sometimes', 'nullable', 'integer'],
            'display_order' => ['sometimes', 'integer', 'min:0'],
            'seo_title' => ['sometimes', 'nullable', 'string'],
            'seo_description' => ['sometimes', 'nullable', 'string'],
        ])->validate();

        if (isset($data['featured_media_id'])) {
            return $this->error('Content media is not available until its storage and validation gates are complete.', 'SERVICE_UNAVAILABLE', 503);
        }

        $normalized = [
            'title' => trim($data['title']),
            'slug' => trim($data['slug']),
            'description' => $data['description'],
        ];

        $optionalDefaults = [
            'category_id' => null,
            'summary' => null,
            'featured_media_id' => null,
            'display_order' => 0,
            'seo_title' => null,
            'seo_description' => null,
        ];

        foreach ($optionalDefaults as $field => $default) {
            if (array_key_exists($field, $data)) {
                $normalized[$field] = $data[$field] === null ? null : $data[$field];
            } elseif ($ignoreId === null) {
                $normalized[$field] = $default;
            }
        }

        if (array_key_exists('summary', $normalized) && is_string($normalized['summary'])) {
            $normalized['summary'] = trim($normalized['summary']);
        }

        return $normalized;
    }

    private function sanitizeWrite(array $data): array|JsonResponse
    {
        $data['description'] = $this->sanitizer->sanitize($data['description']);
        if ($data['description'] === '') {
            return $this->error('Description contains no permitted rich-text content.', 'VALIDATION_ERROR', 422);
        }
        return $data;
    }

    private function publicItem(Service $service): array
    {
        return [
            'slug' => $service->slug,
            'title' => $service->title,
            'summary' => $service->summary ?? '',
            'description' => $service->description,
            'category' => $service->category === null || ! $service->category->is_active ? null : ['name' => $service->category->name, 'slug' => $service->category->slug],
            'featured_media' => null,
            'display_order' => (int) $service->display_order,
            'seo_title' => $service->seo_title,
            'seo_description' => $service->seo_description,
        ];
    }

    private function adminItem(Service $service): array
    {
        return [
            'id' => (string) $service->id,
            'title' => $service->title,
            'slug' => $service->slug,
            'category_id' => $service->category_id === null ? null : (string) $service->category_id,
            'category' => $service->category === null ? null : [
                'id' => (string) $service->category->id,
                'name' => $service->category->name,
                'slug' => $service->category->slug,
            ],
            'summary' => $service->summary,
            'description' => $service->description,
            'featured_media_id' => null,
            'featured_media' => null,
            'status' => $service->status,
            'is_active' => (bool) $service->is_active,
            'display_order' => (int) $service->display_order,
            'seo_title' => $service->seo_title,
            'seo_description' => $service->seo_description,
            'published_at' => $service->published_at?->toISOString(),
            'created_at' => $service->created_at->toISOString(),
            'updated_at' => $service->updated_at->toISOString(),
        ];
    }

    private function privateJson(array $payload, int $status = 200): JsonResponse
    {
        return response()->json($payload, $status)->header('Cache-Control', 'private, no-store');
    }

    private function error(string $message, string $code, int $status): JsonResponse
    {
        return $this->privateJson(['success' => false, 'message' => $message, 'code' => $code], $status);
    }
}
