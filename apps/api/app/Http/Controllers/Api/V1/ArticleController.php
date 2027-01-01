<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Domain\Content\ArticleContentRevision;
use App\Domain\Content\RichTextSanitizer;
use App\Domain\Content\SlugRedirectConflict;
use App\Domain\Content\SlugRedirectManager;
use App\Models\Article;
use App\Models\ArticleCategory;
use App\Models\ArticlePublicationReview;
use App\Models\SlugRedirect;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

final class ArticleController
{
    public function __construct(private readonly RichTextSanitizer $sanitizer, private readonly SlugRedirectManager $redirects) {}

    public function publicIndex(Request $request): JsonResponse
    {
        if (! config('content_review.public_articles_enabled', false)) {
            return response()->json([
                'success' => true,
                'data' => [],
                'meta' => ['pagination' => ['page' => 1, 'per_page' => 10, 'total' => 0, 'last_page' => 1]],
            ])->header('Cache-Control', 'no-store');
        }

        $validated = $this->query($request, ['page', 'per_page', 'search', 'sort_by', 'sort_direction', 'category_id', 'published_from', 'published_to'], ['published_at', 'title', 'updated_at']);
        $builder = Article::query()->with('category')
            ->where('status', 'published')
            ->whereNotNull('published_at')->where('published_at', '<=', now())
            ->whereNotNull('content_revision_hash')
            ->whereColumn('technical_review_approved_revision_hash', 'content_revision_hash')
            ->whereColumn('editorial_approved_revision_hash', 'content_revision_hash');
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
        if (! config('content_review.public_articles_enabled', false)) {
            return $this->error('Article not found.', 'NOT_FOUND', 404, false);
        }

        $article = Article::query()->with('category')->where('slug', $slug)
            ->where('status', 'published')->whereNotNull('published_at')->where('published_at', '<=', now())
            ->whereNotNull('content_revision_hash')
            ->whereColumn('technical_review_approved_revision_hash', 'content_revision_hash')
            ->whereColumn('editorial_approved_revision_hash', 'content_revision_hash')
            ->first();

        if ($article === null) {
            $redirect = SlugRedirect::query()->where('resource_type', 'article')->where('old_slug', $slug)->first();
            if ($redirect !== null) {
                $target = Article::query()->whereKey($redirect->target_id)
                    ->where('status', 'published')->whereNotNull('published_at')->where('published_at', '<=', now())
                    ->whereNotNull('content_revision_hash')
                    ->whereColumn('technical_review_approved_revision_hash', 'content_revision_hash')
                    ->whereColumn('editorial_approved_revision_hash', 'content_revision_hash')
                    ->first();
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
        if (! config('content_review.public_articles_enabled', false)) {
            return response()->json(['success' => true, 'data' => []])->header('Cache-Control', 'no-store');
        }

        $categories = ArticleCategory::query()->where('is_active', true)
            ->whereHas('articles', fn (Builder $query) => $query->where('status', 'published')
                ->whereNotNull('published_at')->where('published_at', '<=', now())
                ->whereNotNull('content_revision_hash')
                ->whereColumn('technical_review_approved_revision_hash', 'content_revision_hash')
                ->whereColumn('editorial_approved_revision_hash', 'content_revision_hash'))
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

        try {
            $article = DB::transaction(function () use ($data): Article {
                $article = Article::query()->create([
                    ...$data,
                    'content_revision_hash' => ArticleContentRevision::hash($data),
                    'status' => 'draft',
                    'published_at' => null,
                ]);
                $this->redirects->assertSlugAvailable('article', $article->slug, (int) $article->id);
                return $article;
            });
        } catch (SlugRedirectConflict $exception) {
            return $this->error($exception->getMessage(), 'SLUG_REDIRECT_CONFLICT', 409);
        }
        return $this->privateJson(['success' => true, 'data' => $this->adminItem($article->load('category'))], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $article = Article::query()->findOrFail($id);
        $data = $this->writeData($request, $article->id);
        if ($data instanceof JsonResponse) return $data;
        $data = $this->sanitizeData($data);
        if ($data instanceof JsonResponse) return $data;

        try {
            $article = DB::transaction(function () use ($article, $data): Article {
                $locked = Article::query()->lockForUpdate()->findOrFail($article->id);
                $previousSlug = $locked->slug;
                $revision = ArticleContentRevision::hash(array_merge(
                    $locked->only(ArticleContentRevision::FIELDS),
                    $data,
                ));

                $locked->fill($data);
                if ($locked->content_revision_hash !== $revision) {
                    $locked->content_revision_hash = $revision;
                    if ($locked->status === 'published') {
                        $locked->status = 'draft';
                        $locked->published_at = null;
                    }
                }

                if ($previousSlug !== $locked->slug) {
                    $this->redirects->recordRename('article', $previousSlug, $locked->slug, (int) $locked->id);
                } else {
                    $this->redirects->assertSlugAvailable('article', $locked->slug, (int) $locked->id);
                }

                $locked->save();
                return $locked;
            });
        } catch (SlugRedirectConflict $exception) {
            return $this->error($exception->getMessage(), 'SLUG_REDIRECT_CONFLICT', 409);
        }

        return $this->privateJson(['success' => true, 'data' => $this->adminItem($article->fresh('category'))]);
    }


