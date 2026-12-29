<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Domain\Content\RichTextSanitizer;
use App\Models\Article;
use App\Models\ArticleCategory;
use App\Models\SlugRedirect;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

final class ArticleController
{
    public function __construct(private readonly RichTextSanitizer $sanitizer) {}

    public function publicIndex(Request $request): JsonResponse
    {
        $validated = $this->query($request, ['page', 'per_page', 'search', 'sort_by', 'sort_direction', 'category_id', 'published_from', 'published_to'], ['published_at', 'title', 'updated_at']);
        $builder = Article::query()->with('category')->where('status', 'published')->whereNotNull('published_at')->where('published_at', '<=', now());
        $this->applyFilters($builder, $validated, true);

        $page = $builder->orderBy($validated['sort_by'] ?? 'published_at', $validated['sort_direction'] ?? 'desc')
            ->orderBy('id', 'desc')
            ->paginate((int) ($validated['per_page'] ?? 10), ['*'], 'page', (int) ($validated['page'] ?? 1));

        return response()->json([
            'success' => true,
            'data' => $page->getCollection()->map(fn (Article $article): array => $this->publicItem($article))->values(),
            'meta' => ['pagination' => ['page' => $page->currentPage(), 'per_page' => $page->perPage(), 'total' => $page->total(), 'last_page' => $page->lastPage()]],
        ]);
    }

    public function publicShow(string $slug): JsonResponse
    {
        $article = Article::query()->with('category')->where('slug', $slug)
            ->where('status', 'published')->whereNotNull('published_at')->where('published_at', '<=', now())->first();

        if ($article === null) {
            $redirect = SlugRedirect::query()->where('resource_type', 'article')->where('old_slug', $slug)->first();
            if ($redirect !== null) {
                $target = Article::query()->whereKey($redirect->target_id)->where('status', 'published')->whereNotNull('published_at')->where('published_at', '<=', now())->first();
                if ($target !== null) {
                    return response()->json(['success' => true, 'data' => ['redirect_to' => $target->slug]], 301)
                        ->header('Location', '/api/v1/articles/'.$target->slug);
                }
            }
            return $this->error('Article not found.', 'NOT_FOUND', 404, false);
        }

        return response()->json(['success' => true, 'data' => $this->publicItem($article)]);
    }

    public function publicCategories(): JsonResponse
    {
        $categories = ArticleCategory::query()->where('is_active', true)
            ->whereHas('articles', fn (Builder $query) => $query->where('status', 'published')->whereNotNull('published_at')->where('published_at', '<=', now()))
            ->orderBy('display_order')->orderBy('name')->get(['name', 'slug']);

        return response()->json(['success' => true, 'data' => $categories->values()]);
    }

    public function adminIndex(Request $request): JsonResponse
    {
        $validated = $this->query($request, ['page', 'per_page', 'search', 'sort_by', 'sort_direction', 'status', 'category_id', 'published_from', 'published_to'], ['published_at', 'title', 'updated_at']);
        $builder = Article::query()->with('category');
        $this->applyFilters($builder, $validated, false);
        if (isset($validated['status'])) $builder->where('status', $validated['status']);

        $page = $builder->orderBy($validated['sort_by'] ?? 'updated_at', $validated['sort_direction'] ?? 'desc')
            ->orderBy('id', 'desc')
            ->paginate((int) ($validated['per_page'] ?? 10), ['*'], 'page', (int) ($validated['page'] ?? 1));

        return $this->privateJson([
            'success' => true,
            'data' => $page->getCollection()->map(fn (Article $article): array => $this->adminItem($article))->values(),
            'meta' => ['pagination' => ['page' => $page->currentPage(), 'per_page' => $page->perPage(), 'total' => $page->total(), 'last_page' => $page->lastPage()]],
        ]);
    }

    public function adminCategories(): JsonResponse
    {
        $categories = ArticleCategory::query()->where('is_active', true)->orderBy('display_order')->orderBy('name')->get(['id', 'name', 'slug']);
        return $this->privateJson(['success' => true, 'data' => $categories->map(fn (ArticleCategory $category): array => [
            'id' => (string) $category->id, 'name' => $category->name, 'slug' => $category->slug,
        ])->values()]);
    }

    public function adminShow(string $id): JsonResponse
    {
        return $this->privateJson(['success' => true, 'data' => $this->adminItem(Article::query()->with('category')->findOrFail($id))]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->writeData($request);
        if ($data instanceof JsonResponse) return $data;
        $data = $this->sanitizeData($data);
        if ($data instanceof JsonResponse) return $data;

        $article = Article::query()->create([...$data, 'status' => 'draft', 'published_at' => null]);
        return $this->privateJson(['success' => true, 'data' => $this->adminItem($article->load('category'))], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $article = Article::query()->findOrFail($id);
        $data = $this->writeData($request, $article->id);
        if ($data instanceof JsonResponse) return $data;
        $data = $this->sanitizeData($data);
        if ($data instanceof JsonResponse) return $data;

        if ($article->slug !== $data['slug']) {
            SlugRedirect::query()->updateOrCreate(
                ['resource_type' => 'article', 'old_slug' => $article->slug],
                ['target_id' => $article->id, 'created_at' => now()],
            );
        }

        $article->fill($data);
        $article->save();
        return $this->privateJson(['success' => true, 'data' => $this->adminItem($article->fresh('category'))]);
    }

    public function publish(string $id): JsonResponse
    {
        $article = Article::query()->findOrFail($id);
        if ($article->status === 'archived') return $this->error('Archived articles cannot be published.', 'CONFLICT', 409);
        if (trim($article->title) === '' || trim($article->slug) === '' || trim((string) $article->summary) === '' || trim((string) $article->content) === '') {
            return $this->error('Title, slug, summary and sanitized content are required for publication.', 'VALIDATION_ERROR', 422);
        }
        $article->status = 'published';
        $article->published_at = $article->published_at ?? now();
        $article->save();
        return $this->privateJson(['success' => true, 'data' => ['id' => (string) $article->id, 'status' => $article->status, 'published_at' => $article->published_at->toISOString()]]);
    }

    public function unpublish(string $id): JsonResponse
    {
        $article = Article::query()->findOrFail($id);
        if ($article->status === 'archived') return $this->error('Archived articles cannot be unpublished.', 'CONFLICT', 409);
        $article->status = 'draft';
        $article->published_at = null;
        $article->save();
        return $this->privateJson(['success' => true, 'data' => ['id' => (string) $article->id, 'status' => 'draft', 'published_at' => null]]);
    }

    public function archive(string $id): JsonResponse
    {
        $article = Article::query()->findOrFail($id);
        $article->status = 'archived';
        $article->save();
        return $this->privateJson(['success' => true, 'data' => ['id' => (string) $article->id, 'status' => 'archived', 'published_at' => $article->published_at?->toISOString()]]);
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
            'category_id' => ['sometimes', 'integer', 'min:1'],
            'published_from' => ['sometimes', 'date'],
            'published_to' => ['sometimes', 'date', 'after_or_equal:published_from'],
        ])->validate();
    }

    private function applyFilters(Builder $builder, array $data, bool $public): void
    {
        if (isset($data['search']) && trim($data['search']) !== '') {
            $term = trim($data['search']);
            $builder->where(fn (Builder $query) => $query->where('title', 'like', '%'.$term.'%')->orWhere('summary', 'like', '%'.$term.'%'));
        }
        if (isset($data['category_id'])) $builder->where('category_id', $data['category_id']);
        if (isset($data['published_from'])) $builder->whereDate('published_at', '>=', $data['published_from']);
        if (isset($data['published_to'])) $builder->whereDate('published_at', '<=', $data['published_to']);
    }

    private function writeData(Request $request, ?int $ignoreId = null): array|JsonResponse
    {
        $allowed = ['title', 'slug', 'summary', 'content', 'category_id', 'featured_media_id', 'seo_title', 'seo_description'];
        if (array_diff(array_keys($request->json()->all()), $allowed) !== []) return $this->error('Unsupported request field.', 'VALIDATION_ERROR', 422);

        $data = Validator::make($request->json()->all(), [
            'title' => ['required', 'string', 'min:1', 'max:255'],
            'slug' => ['required', 'string', 'min:1', 'max:255', Rule::unique('articles', 'slug')->ignore($ignoreId)],
            'summary' => ['sometimes', 'nullable', 'string'],
            'content' => ['sometimes', 'nullable', 'string'],
            'category_id' => ['sometimes', 'nullable', 'integer', 'exists:article_categories,id'],
            'featured_media_id' => ['sometimes', 'nullable', 'integer'],
            'seo_title' => ['sometimes', 'nullable', 'string'],
            'seo_description' => ['sometimes', 'nullable', 'string'],
        ])->validate();

        if (isset($data['featured_media_id'])) return $this->error('Content media is not available until its storage and validation gates are complete.', 'SERVICE_UNAVAILABLE', 503);

        $result = ['title' => trim($data['title']), 'slug' => trim($data['slug'])];
        foreach (['summary', 'content', 'category_id', 'featured_media_id', 'seo_title', 'seo_description'] as $field) {
            if (array_key_exists($field, $data)) $result[$field] = is_string($data[$field]) ? trim($data[$field]) : $data[$field];
            elseif ($ignoreId === null) $result[$field] = null;
        }
        return $result;
    }

    private function sanitizeData(array $data): array|JsonResponse
    {
        if (isset($data['content']) && $data['content'] !== null) {
            $data['content'] = $this->sanitizer->sanitize($data['content']);
        }
        return $data;
    }

    private function publicItem(Article $article): array
    {
        return [
            'slug' => $article->slug, 'title' => $article->title, 'summary' => $article->summary ?? '',
            'content' => $this->sanitizer->sanitize($article->content ?? ''),
            'category' => $article->category !== null && $article->category->is_active ? ['name' => $article->category->name, 'slug' => $article->category->slug] : null,
            'featured_media' => null, 'seo_title' => $article->seo_title, 'seo_description' => $article->seo_description,
            'published_at' => $article->published_at?->toISOString(),
        ];
    }

    private function adminItem(Article $article): array
    {
        return [
            'id' => (string) $article->id, 'title' => $article->title, 'slug' => $article->slug,
            'summary' => $article->summary, 'content' => $article->content,
            'category_id' => $article->category_id === null ? null : (string) $article->category_id,
            'category' => $article->category === null ? null : ['id' => (string) $article->category->id, 'name' => $article->category->name, 'slug' => $article->category->slug],
            'featured_media_id' => null, 'featured_media' => null, 'status' => $article->status,
            'seo_title' => $article->seo_title, 'seo_description' => $article->seo_description,
            'published_at' => $article->published_at?->toISOString(),
            'created_at' => $article->created_at->toISOString(), 'updated_at' => $article->updated_at->toISOString(),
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
