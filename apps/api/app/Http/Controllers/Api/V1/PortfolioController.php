<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Domain\Content\RichTextSanitizer;
use App\Domain\Content\SlugRedirectConflict;
use App\Domain\Content\SlugRedirectManager;
use App\Models\PortfolioProject;
use App\Models\Service;
use App\Models\SlugRedirect;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

final class PortfolioController
{
    public function __construct(
        private readonly RichTextSanitizer $sanitizer,
        private readonly SlugRedirectManager $redirects,
    ) {}

    public function publicIndex(Request $request): JsonResponse
    {
        $validated = $this->query($request, ['page', 'per_page', 'search', 'sort_by', 'sort_direction'], ['display_order', 'project_date', 'title', 'updated_at']);
        $builder = PortfolioProject::query()->with('service')->where('status', 'published')->whereNotNull('published_at')->where('published_at', '<=', now());
        $this->applySearch($builder, $validated);
        $page = $builder->orderBy($validated['sort_by'] ?? 'display_order', $validated['sort_direction'] ?? 'asc')
            ->orderBy('id', 'desc')->paginate((int) ($validated['per_page'] ?? 10), ['*'], 'page', (int) ($validated['page'] ?? 1));

        return response()->json([
            'success' => true,
            'data' => $page->getCollection()->map(fn (PortfolioProject $project): array => $this->publicItem($project))->values(),
            'meta' => ['pagination' => ['page' => $page->currentPage(), 'per_page' => $page->perPage(), 'total' => $page->total(), 'last_page' => $page->lastPage()]],
        ]);
    }

    public function publicShow(string $slug): JsonResponse
    {
        $project = PortfolioProject::query()->with('service')->where('slug', $slug)
            ->where('status', 'published')->whereNotNull('published_at')->where('published_at', '<=', now())->first();

        if ($project === null) {
            $redirect = SlugRedirect::query()->where('resource_type', 'portfolio')->where('old_slug', $slug)->first();
            if ($redirect !== null) {
                $target = PortfolioProject::query()->whereKey($redirect->target_id)->where('status', 'published')->whereNotNull('published_at')->where('published_at', '<=', now())->first();
                if ($target !== null) return response()->json(['success' => true, 'data' => ['redirect_to' => $target->slug]], 301)->header('Location', '/api/v1/portfolio/'.$target->slug)->header('Cache-Control', 'no-store');
            }
            return $this->error('Portfolio project not found.', 'NOT_FOUND', 404, false)->header('Cache-Control', 'no-store');
        }

        return response()->json(['success' => true, 'data' => $this->publicItem($project)]);
    }

    public function adminIndex(Request $request): JsonResponse
    {
        $validated = $this->query($request, ['page', 'per_page', 'search', 'sort_by', 'sort_direction', 'status', 'service_id'], ['display_order', 'project_date', 'title', 'updated_at']);
        $builder = PortfolioProject::query()->with('service');
        $this->applySearch($builder, $validated);
        if (isset($validated['status'])) $builder->where('status', $validated['status']);
        if (isset($validated['service_id'])) $builder->where('service_id', $validated['service_id']);

        $page = $builder->orderBy($validated['sort_by'] ?? 'updated_at', $validated['sort_direction'] ?? 'desc')
            ->orderBy('id', 'desc')->paginate((int) ($validated['per_page'] ?? 10), ['*'], 'page', (int) ($validated['page'] ?? 1));

        return $this->privateJson([
            'success' => true,
            'data' => $page->getCollection()->map(fn (PortfolioProject $project): array => $this->adminItem($project))->values(),
            'meta' => ['pagination' => ['page' => $page->currentPage(), 'per_page' => $page->perPage(), 'total' => $page->total(), 'last_page' => $page->lastPage()]],
        ]);
    }

    public function adminShow(string $id): JsonResponse
    {
        return $this->privateJson(['success' => true, 'data' => $this->adminItem(PortfolioProject::query()->with('service')->findOrFail($id))]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->writeData($request);
        if ($data instanceof JsonResponse) return $data;
        $data = $this->sanitizeData($data);
        if ($data instanceof JsonResponse) return $data;

        try {
            $project = DB::transaction(function () use ($data): PortfolioProject {
                $project = PortfolioProject::query()->create([...$data, 'status' => 'draft', 'published_at' => null]);
                $this->redirects->assertSlugAvailable('portfolio', $project->slug, (int) $project->id);
                return $project;
            });
        } catch (SlugRedirectConflict $exception) {
            return $this->error($exception->getMessage(), 'SLUG_REDIRECT_CONFLICT', 409);
        }
        return $this->privateJson(['success' => true, 'data' => $this->adminItem($project->load('service'))], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $data = $this->writeData($request, (int) $id);
        if ($data instanceof JsonResponse) return $data;
        $data = $this->sanitizeData($data);
        if ($data instanceof JsonResponse) return $data;

        try {
            $project = DB::transaction(function () use ($id, $data): PortfolioProject {
                $locked = PortfolioProject::query()->lockForUpdate()->findOrFail($id);
                if ($locked->slug !== $data['slug']) {
                    $this->redirects->recordRename('portfolio', $locked->slug, $data['slug'], (int) $locked->id);
                } else {
                    $this->redirects->assertSlugAvailable('portfolio', $locked->slug, (int) $locked->id);
                }
                $locked->fill($data);
                $locked->save();
                return $locked;
            });
        } catch (SlugRedirectConflict $exception) {
            return $this->error($exception->getMessage(), 'SLUG_REDIRECT_CONFLICT', 409);
        }
        return $this->privateJson(['success' => true, 'data' => $this->adminItem($project->fresh('service'))]);
    }

    public function publish(string $id): JsonResponse
    {
        $project = PortfolioProject::query()->findOrFail($id);
        if ($project->status === 'archived') return $this->error('Archived portfolio projects cannot be published.', 'CONFLICT', 409);
        if (trim($project->title) === '' || trim($project->slug) === '' || trim((string) $project->summary) === '' || trim((string) $project->description) === '') {
            return $this->error('Title, slug, summary and description are required for publication.', 'VALIDATION_ERROR', 422);
        }
        $project->status = 'published';
        $project->published_at = $project->published_at ?? now();
        $project->save();
        return $this->privateJson(['success' => true, 'data' => ['id' => (string) $project->id, 'status' => $project->status, 'published_at' => $project->published_at->toISOString()]]);
    }

    public function unpublish(string $id): JsonResponse
    {
        $project = PortfolioProject::query()->findOrFail($id);
        if ($project->status === 'archived') return $this->error('Archived portfolio projects cannot be unpublished.', 'CONFLICT', 409);
        $project->status = 'draft';
        $project->published_at = null;
        $project->save();
        return $this->privateJson(['success' => true, 'data' => ['id' => (string) $project->id, 'status' => 'draft', 'published_at' => null]]);
    }

    public function archive(string $id): JsonResponse
    {
        $project = PortfolioProject::query()->findOrFail($id);
        $project->status = 'archived';
        $project->save();
        return $this->privateJson(['success' => true, 'data' => ['id' => (string) $project->id, 'status' => 'archived', 'published_at' => $project->published_at?->toISOString()]]);
    }

    public function attachImage(string $id): JsonResponse
    {
        PortfolioProject::query()->findOrFail($id);
        return $this->error('Portfolio gallery attachment is blocked until the shared media pipeline is implemented and approved.', 'SERVICE_UNAVAILABLE', 503);
    }

    public function updateImage(string $id, string $imageId): JsonResponse
    {
        PortfolioProject::query()->findOrFail($id);
        return $this->error('Portfolio gallery mutation is blocked until the shared media pipeline is implemented and approved.', 'SERVICE_UNAVAILABLE', 503);
    }

    public function detachImage(string $id, string $imageId): JsonResponse
    {
        PortfolioProject::query()->findOrFail($id);
        return $this->error('Portfolio gallery mutation is blocked until the shared media pipeline is implemented and approved.', 'SERVICE_UNAVAILABLE', 503);
    }

    private function query(Request $request, array $allowed, array $sortValues): array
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
            'status' => ['sometimes', Rule::in(['draft', 'published', 'archived'])],
            'service_id' => ['sometimes', 'integer', 'min:1'],
        ])->validate();
    }

    private function applySearch(Builder $builder, array $data): void
    {
        if (isset($data['search']) && trim($data['search']) !== '') {
            $term = trim($data['search']);
            $builder->where(fn (Builder $query) => $query->where('title', 'like', '%'.$term.'%')->orWhere('summary', 'like', '%'.$term.'%'));
        }
    }

    private function writeData(Request $request, ?int $ignoreId = null): array|JsonResponse
    {
        $allowed = ['title', 'slug', 'summary', 'description', 'service_id', 'project_date', 'featured_media_id', 'display_order', 'seo_title', 'seo_description'];
        if (array_diff(array_keys($request->json()->all()), $allowed) !== []) return $this->error('Unsupported request field.', 'VALIDATION_ERROR', 422);

        $data = Validator::make($request->json()->all(), [
            'title' => ['required', 'string', 'min:1', 'max:255'],
            'slug' => ['required', 'string', 'min:1', 'max:255', Rule::unique('portfolio_projects', 'slug')->ignore($ignoreId)],
            'summary' => ['sometimes', 'nullable', 'string'],
            'description' => ['sometimes', 'nullable', 'string'],
            'service_id' => ['sometimes', 'nullable', 'integer', 'exists:services,id'],
            'project_date' => ['sometimes', 'nullable', 'date'],
            'featured_media_id' => ['sometimes', 'nullable', 'integer'],
            'display_order' => ['sometimes', 'integer', 'min:0'],
            'seo_title' => ['sometimes', 'nullable', 'string'],
            'seo_description' => ['sometimes', 'nullable', 'string'],
        ])->validate();

        if (isset($data['featured_media_id'])) return $this->error('Content media is not available until its storage and validation gates are complete.', 'SERVICE_UNAVAILABLE', 503);

        $result = ['title' => trim($data['title']), 'slug' => trim($data['slug'])];
        $defaults = ['summary' => null, 'description' => null, 'service_id' => null, 'project_date' => null, 'featured_media_id' => null, 'display_order' => 0, 'seo_title' => null, 'seo_description' => null];
        foreach ($defaults as $field => $default) {
            if (array_key_exists($field, $data)) $result[$field] = is_string($data[$field]) ? trim($data[$field]) : $data[$field];
            elseif ($ignoreId === null) $result[$field] = $default;
        }
        return $result;
    }

    private function sanitizeData(array $data): array|JsonResponse
    {
        if (isset($data['description']) && $data['description'] !== null) {
            $data['description'] = $this->sanitizer->sanitize($data['description']);
        }
        return $data;
    }

    private function publicItem(PortfolioProject $project): array
    {
        $service = $project->service !== null && $project->service->status === 'published' && $project->service->is_active
            ? ['slug' => $project->service->slug, 'title' => $project->service->title, 'summary' => $project->service->summary ?? '', 'description' => $project->service->description, 'category' => null, 'featured_media' => null, 'display_order' => $project->service->display_order, 'seo_title' => $project->service->seo_title, 'seo_description' => $project->service->seo_description]
            : null;

        return [
            'slug' => $project->slug, 'title' => $project->title, 'summary' => $project->summary ?? '',
            'description' => $project->description ?? '', 'service' => $service, 'project_date' => $project->project_date?->toDateString(),
            'featured_media' => null, 'images' => [], 'seo_title' => $project->seo_title, 'seo_description' => $project->seo_description,
        ];
    }

    private function adminItem(PortfolioProject $project): array
    {
        return [
            'id' => (string) $project->id, 'title' => $project->title, 'slug' => $project->slug,
            'summary' => $project->summary, 'description' => $project->description,
            'service_id' => $project->service_id === null ? null : (string) $project->service_id,
            'project_date' => $project->project_date?->toDateString(),
            'featured_media_id' => null, 'featured_media' => null, 'status' => $project->status,
            'display_order' => (int) $project->display_order, 'seo_title' => $project->seo_title,
            'seo_description' => $project->seo_description, 'images' => [],
            'published_at' => $project->published_at?->toISOString(),
            'created_at' => $project->created_at->toISOString(), 'updated_at' => $project->updated_at->toISOString(),
        ];
    }

    private function privateJson(array $payload, int $status = 200): JsonResponse
    {
        return response()->json($payload, $status)->header('Cache-Control', 'private, no-store');
    }

    private function error(string $message, string $code, int $status, bool $private = true): JsonResponse
    {
        $response = response()->json(['success' => false, 'message' => $message, 'code' => $code], $status);
        return $private ? $response->header('Cache-Control', 'private, no-store') : $response;
    }
}
