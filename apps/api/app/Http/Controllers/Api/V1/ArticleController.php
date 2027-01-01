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
    public function __construct(
        private readonly RichTextSanitizer $sanitizer,
        private readonly SlugRedirectManager $redirects,
    ) {}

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
            return $this->error('Article not found.', 'NOT_FOUND', 404, false)->header('Cache-Control', 'no-store');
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
                        ->header('Location', '/api/v1/articles/'.$target->slug)
                        ->header('Cache-Control', 'no-store');
                }
            }
            return $this->error('Article not found.', 'NOT_FOUND', 404, false)->header('Cache-Control', 'no-store');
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

    public function publish(string $id): JsonResponse
    {
        $result = DB::transaction(function () use ($id): Article|JsonResponse {
            $article = Article::query()->lockForUpdate()->findOrFail($id);
            if ($article->status === 'archived') return $this->error('Archived articles cannot be published.', 'CONFLICT', 409);
            if (trim($article->title) === '' || trim($article->slug) === '' || trim((string) $article->summary) === '' || trim((string) $article->content) === '') {
                return $this->error('Title, slug, summary and sanitized content are required for publication.', 'VALIDATION_ERROR', 422);
            }

            $revision = $this->ensureCurrentRevision($article);
            if ($article->technical_review_approved_revision_hash !== $revision
                || $article->editorial_approved_revision_hash !== $revision) {
                return $this->error('Current technical review and separate editorial approval are required before publication.', 'PUBLICATION_APPROVAL_REQUIRED', 409);
            }

            $article->status = 'published';
            $article->published_at = $article->published_at ?? now();
            $article->save();
            return $article;
        });

        if ($result instanceof JsonResponse) return $result;
        return $this->privateJson(['success' => true, 'data' => ['id' => (string) $result->id, 'status' => $result->status, 'published_at' => $result->published_at?->toISOString()]]);
    }

    public function publicationReviews(string $id): JsonResponse
    {
        $article = Article::query()->findOrFail($id);
        $reviews = ArticlePublicationReview::query()->where('article_id', $article->id)->orderByDesc('id')->get();

        return $this->privateJson([
            'success' => true,
            'data' => $reviews->map(fn (ArticlePublicationReview $review): array => $this->reviewItem($review))->values(),
        ]);
    }

    public function technicalReview(Request $request, string $id): JsonResponse
    {
        $reviewerId = (int) $request->user()->getAuthIdentifier();
        $allowedIds = array_values(array_unique(array_filter(array_map('intval', (array) config('content_review.technical_reviewer_user_ids', [])), fn (int $value): bool => $value > 0)));
        if ($allowedIds === []) return $this->error('Technical reviewer policy is not configured.', 'REVIEW_POLICY_NOT_CONFIGURED', 503);
        if (! in_array($reviewerId, $allowedIds, true)) return $this->error('The authenticated user is not an authorized technical reviewer.', 'FORBIDDEN', 403);

        $data = Validator::make($request->json()->all(), [
            'outcome' => ['required', Rule::in(['approved', 'changes_required'])],
            'reviewer_qualification' => ['required', 'string', 'min:20', 'max:2000'],
            'notes' => ['sometimes', 'nullable', 'string', 'max:5000'],
        ])->validate();

        $review = DB::transaction(function () use ($id, $reviewerId, $data): ArticlePublicationReview {
            $article = Article::query()->lockForUpdate()->findOrFail($id);
            $revision = $this->ensureCurrentRevision($article);
            $review = ArticlePublicationReview::query()->create([
                'article_id' => $article->id,
                'reviewer_user_id' => $reviewerId,
                'review_type' => 'technical',
                'reviewed_revision_hash' => $revision,
                'reviewer_qualification' => trim($data['reviewer_qualification']),
                'outcome' => $data['outcome'],
                'notes' => isset($data['notes']) ? trim((string) $data['notes']) : null,
            ]);

            $article->editorial_approved_revision_hash = null;
            $article->editorial_approved_at = null;
            $article->editorial_approved_by = null;
            if ($data['outcome'] === 'approved') {
                $article->technical_review_approved_revision_hash = $revision;
                $article->technical_review_approved_at = now();
                $article->technical_review_approved_by = $reviewerId;
            } else {
                $article->technical_review_approved_revision_hash = null;
                $article->technical_review_approved_at = null;
                $article->technical_review_approved_by = null;
                if ($article->status === 'published') {
                    $article->status = 'draft';
                    $article->published_at = null;
                }
            }
            $article->save();
            return $review;
        });

        return $this->privateJson(['success' => true, 'data' => $this->reviewItem($review)], 201);
    }

    public function withdrawTechnicalReview(Request $request, string $id, string $reviewId): JsonResponse
    {
        $reviewerId = (int) $request->user()->getAuthIdentifier();
        $allowedIds = array_values(array_unique(array_filter(array_map('intval', (array) config('content_review.technical_reviewer_user_ids', [])), fn (int $value): bool => $value > 0)));
        if ($allowedIds === []) return $this->error('Technical reviewer policy is not configured.', 'REVIEW_POLICY_NOT_CONFIGURED', 503);
        if (! in_array($reviewerId, $allowedIds, true)) return $this->error('The authenticated user is not an authorized technical reviewer.', 'FORBIDDEN', 403);

        $data = Validator::make($request->json()->all(), [
            'notes' => ['sometimes', 'nullable', 'string', 'max:5000'],
        ])->validate();

        $withdrawal = DB::transaction(function () use ($id, $reviewId, $reviewerId, $data): ArticlePublicationReview|JsonResponse {
            $article = Article::query()->lockForUpdate()->findOrFail($id);
            $original = ArticlePublicationReview::query()->where('article_id', $article->id)
                ->where('review_type', 'technical')->whereKey($reviewId)->lockForUpdate()->firstOrFail();

            if ($original->outcome !== 'approved' || (int) $original->reviewer_user_id !== $reviewerId) {
                return $this->error('Only the reviewer who issued this current approval may withdraw it.', 'FORBIDDEN', 403);
            }
            $latestTechnicalEvent = ArticlePublicationReview::query()->where('article_id', $article->id)
                ->where('review_type', 'technical')
                ->where('reviewed_revision_hash', $original->reviewed_revision_hash)
                ->orderByDesc('id')->first();
            if ($latestTechnicalEvent === null || (int) $latestTechnicalEvent->id !== (int) $original->id) {
                return $this->error('Only the latest technical approval event may be withdrawn.', 'CONFLICT', 409);
            }
            if ($article->technical_review_approved_revision_hash !== $original->reviewed_revision_hash) {
                return $this->error('The approval is no longer current and cannot be withdrawn.', 'CONFLICT', 409);
            }

            $event = ArticlePublicationReview::query()->create([
                'article_id' => $article->id,
                'reviewer_user_id' => $reviewerId,
                'review_type' => 'technical',
                'reviewed_revision_hash' => $original->reviewed_revision_hash,
                'reviewer_qualification' => $original->reviewer_qualification,
                'outcome' => 'withdrawn',
                'notes' => isset($data['notes']) ? trim((string) $data['notes']) : null,
            ]);
            $article->technical_review_approved_revision_hash = null;
            $article->technical_review_approved_at = null;
            $article->technical_review_approved_by = null;
            $article->editorial_approved_revision_hash = null;
            $article->editorial_approved_at = null;
            $article->editorial_approved_by = null;
            if ($article->status === 'published') {
                $article->status = 'draft';
                $article->published_at = null;
            }
            $article->save();
            return $event;
        });

        if ($withdrawal instanceof JsonResponse) return $withdrawal;
        return $this->privateJson(['success' => true, 'data' => $this->reviewItem($withdrawal)], 201);
    }

    public function editorialApproval(Request $request, string $id): JsonResponse
    {
        $approverId = (int) $request->user()->getAuthIdentifier();
        $allowedIds = array_values(array_unique(array_filter(array_map('intval', (array) config('content_review.editorial_approver_user_ids', [])), fn (int $value): bool => $value > 0)));
        if ($allowedIds === []) return $this->error('Editorial approval policy is not configured.', 'REVIEW_POLICY_NOT_CONFIGURED', 503);
        if (! in_array($approverId, $allowedIds, true)) return $this->error('The authenticated user is not an authorized editorial approver.', 'FORBIDDEN', 403);

        $data = Validator::make($request->json()->all(), [
            'outcome' => ['required', Rule::in(['approved', 'rejected'])],
            'notes' => ['sometimes', 'nullable', 'string', 'max:5000'],
        ])->validate();

        $review = DB::transaction(function () use ($id, $approverId, $data): ArticlePublicationReview|JsonResponse {
            $article = Article::query()->lockForUpdate()->findOrFail($id);
            $revision = $this->ensureCurrentRevision($article);
            if ($article->technical_review_approved_revision_hash !== $revision) {
                return $this->error('A current technical approval is required before editorial approval.', 'TECHNICAL_REVIEW_REQUIRED', 409);
            }
            if ((int) $article->technical_review_approved_by === $approverId) {
                return $this->error('Editorial approval must be recorded by a different authorized user than the technical reviewer.', 'SEPARATE_EDITORIAL_APPROVER_REQUIRED', 409);
            }
            $review = ArticlePublicationReview::query()->create([
                'article_id' => $article->id,
                'reviewer_user_id' => $approverId,
                'review_type' => 'editorial',
                'reviewed_revision_hash' => $revision,
                'reviewer_qualification' => null,
                'outcome' => $data['outcome'],
                'notes' => isset($data['notes']) ? trim((string) $data['notes']) : null,
            ]);

            if ($data['outcome'] === 'approved') {
                $article->editorial_approved_revision_hash = $revision;
                $article->editorial_approved_at = now();
                $article->editorial_approved_by = $approverId;
            } else {
                $article->editorial_approved_revision_hash = null;
                $article->editorial_approved_at = null;
                $article->editorial_approved_by = null;
                if ($article->status === 'published') {
                    $article->status = 'draft';
                    $article->published_at = null;
                }
            }
            $article->save();
            return $review;
        });

        if ($review instanceof JsonResponse) return $review;
        return $this->privateJson(['success' => true, 'data' => $this->reviewItem($review)], 201);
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

    private function ensureCurrentRevision(Article $article): string
    {
        $revision = ArticleContentRevision::hash($article->only(ArticleContentRevision::FIELDS));
        if ($article->content_revision_hash !== $revision) {
            $article->content_revision_hash = $revision;
            if ($article->status === 'published') {
                $article->status = 'draft';
                $article->published_at = null;
            }
            $article->save();
        }
        return $revision;
    }

    private function reviewItem(ArticlePublicationReview $review): array
    {
        return [
            'id' => (string) $review->id,
            'review_type' => $review->review_type,
            'reviewer_user_id' => (string) $review->reviewer_user_id,
            'reviewed_revision_hash' => $review->reviewed_revision_hash,
            'reviewer_qualification' => $review->reviewer_qualification,
            'outcome' => $review->outcome,
            'notes' => $review->notes,
            'created_at' => $review->created_at?->toISOString(),
        ];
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
            'publication_review' => [
                'revision_hash' => $article->content_revision_hash,
                'technical_approved_for_current_revision' => $article->content_revision_hash !== null && $article->technical_review_approved_revision_hash === $article->content_revision_hash,
                'editorial_approved_for_current_revision' => $article->content_revision_hash !== null && $article->editorial_approved_revision_hash === $article->content_revision_hash,
            ],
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
