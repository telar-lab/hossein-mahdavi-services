<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Domain\Content\ArticleContentRevision;
use App\Models\Article;
use App\Models\ArticleCategory;
use App\Models\PortfolioProject;
use App\Models\Service;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class ArticlePortfolioContentTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_article_create_publish_and_public_read(): void
    {
        $admin = $this->admin();
        $category = ArticleCategory::query()->create([
            'name' => 'اخبار', 'slug' => 'news', 'is_active' => true, 'display_order' => 1,
        ]);

        $created = $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles', [
            'title' => 'مقاله آزمایشی',
            'slug' => 'sample-article',
            'summary' => 'خلاصه مقاله',
            'content' => '<p>متن <strong>مقاله</strong><script>alert(1)</script></p>',
            'category_id' => (string) $category->id,
        ])->assertCreated()->assertJsonPath('data.status', 'draft');

        $id = (int) $created->json('data.id');
        $this->assertDatabaseHas('articles', ['id' => $id, 'status' => 'draft']);
        $this->assertStringNotContainsString('script', Article::query()->findOrFail($id)->content);

        $reviewer = $this->admin('technical-reviewer@example.test');
        $this->configureReviewers($reviewer, $admin);
        config(['content_review.editorial_approver_user_ids' => [$admin->id, $reviewer->id]]);
        $this->actingAs($reviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$id.'/technical-review', [
            'outcome' => 'approved',
            'reviewer_qualification' => 'Test fixture qualification statement for the isolated approval workflow.',
            'notes' => 'Technical claims checked against source material.',
        ])->assertCreated()->assertJsonPath('data.outcome', 'approved');
        $this->actingAs($reviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$id.'/editorial-approval', ['outcome' => 'approved'])
            ->assertStatus(409)->assertJsonPath('code', 'SEPARATE_EDITORIAL_APPROVER_REQUIRED');
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$id.'/publish')
            ->assertStatus(409)->assertJsonPath('code', 'PUBLICATION_APPROVAL_REQUIRED');
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$id.'/editorial-approval', [
            'outcome' => 'approved',
            'notes' => 'Editorial content and publication rights approved.',
        ])->assertCreated()->assertJsonPath('data.outcome', 'approved');
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$id.'/publish')
            ->assertOk()->assertJsonPath('data.status', 'published');
        $this->assertDatabaseCount('article_publication_reviews', 2);

        $this->getJson('/api/v1/articles/sample-article')
            ->assertOk()->assertJsonPath('data.slug', 'sample-article')
            ->assertJsonPath('data.category.slug', 'news')
            ->assertJsonPath('data.summary', 'خلاصه مقاله');
    }


    public function test_public_article_read_re_sanitizes_legacy_persisted_rich_text(): void
    {
        $article = Article::query()->create([
            'title' => 'محتوای قدیمی', 'slug' => 'legacy-rich-text', 'summary' => 'خلاصه',
            'content' => '<p onclick="alert(1)">متن <strong>مجاز</strong><script>alert(1)</script><a href="javascript:alert(1)">پیوند</a></p>',
            'status' => 'published', 'published_at' => now(),
        ]);
        $this->approveArticleForPublicRead($article);

        $response = $this->getJson('/api/v1/articles/legacy-rich-text')->assertOk();
        $content = (string) $response->json('data.content');

        $this->assertStringContainsString('<strong>مجاز</strong>', $content);
        $this->assertStringNotContainsString('script', strtolower($content));
        $this->assertStringNotContainsString('onclick', strtolower($content));
        $this->assertStringNotContainsString('javascript:', strtolower($content));
    }

    public function test_article_slug_change_records_redirect_and_old_slug_redirects(): void
    {
        $admin = $this->admin();
        $reviewer = $this->admin('technical-reviewer-slug@example.test');
        $this->configureReviewers($reviewer, $admin);
        $article = Article::query()->create([
            'title' => 'عنوان', 'slug' => 'old-slug', 'summary' => 'خلاصه',
            'content' => '<p>متن</p>', 'status' => 'draft',
        ]);
        $this->actingAs($reviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/technical-review', [
            'outcome' => 'approved',
            'reviewer_qualification' => 'Test fixture qualification statement for the isolated approval workflow.',
        ])->assertCreated();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/editorial-approval', [
            'outcome' => 'approved',
        ])->assertCreated();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/publish')->assertOk();

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/articles/'.$article->id, [
            'title' => 'عنوان جدید', 'slug' => 'new-slug',
        ])->assertOk()->assertJsonPath('data.slug', 'new-slug')
            ->assertJsonPath('data.status', 'draft');

        $this->actingAs($reviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/technical-review', [
            'outcome' => 'approved',
            'reviewer_qualification' => 'Test fixture qualification statement for the isolated approval workflow.',
        ])->assertCreated();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/editorial-approval', [
            'outcome' => 'approved',
        ])->assertCreated();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/publish')->assertOk();

        $this->assertDatabaseHas('slug_redirects', [
            'resource_type' => 'article', 'old_slug' => 'old-slug', 'target_id' => $article->id,
        ]);

        $this->getJson('/api/v1/articles/old-slug')
            ->assertStatus(301)->assertHeader('Location', '/api/v1/articles/new-slug');
    }

    public function test_public_article_listing_excludes_drafts_and_future_publications(): void
    {
        $published = Article::query()->create([
            'title' => 'منتشر', 'slug' => 'published-now', 'summary' => 'خلاصه', 'content' => '<p>متن</p>',
            'status' => 'published', 'published_at' => now()->subMinute(),
        ]);
        $this->approveArticleForPublicRead($published);
        Article::query()->create([
            'title' => 'پیش‌نویس', 'slug' => 'draft-article', 'summary' => 'خلاصه', 'content' => '<p>متن</p>',
            'status' => 'draft',
        ]);
        Article::query()->create([
            'title' => 'آینده', 'slug' => 'future-article', 'summary' => 'خلاصه', 'content' => '<p>متن</p>',
            'status' => 'published', 'published_at' => now()->addDay(),
        ]);

        $this->getJson('/api/v1/articles')->assertOk()->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', 'published-now');
        $this->getJson('/api/v1/articles/draft-article')->assertNotFound();
        $this->getJson('/api/v1/articles/future-article')->assertNotFound();
    }

    public function test_admin_portfolio_lifecycle_and_publication(): void
    {
        $admin = $this->admin();

        $created = $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/portfolio', [
            'title' => 'پروژه آزمایشی',
            'slug' => 'sample-project',
            'summary' => 'خلاصه پروژه',
            'description' => '<p>شرح پروژه <script>alert(1)</script></p>',
            'project_date' => '2026-10-10',
        ])->assertCreated()->assertJsonPath('data.status', 'draft');

        $id = (int) $created->json('data.id');
        $this->assertStringNotContainsString('script', PortfolioProject::query()->findOrFail($id)->description);

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/portfolio/'.$id.'/publish')
            ->assertOk()->assertJsonPath('data.status', 'published');

        $this->getJson('/api/v1/portfolio/sample-project')->assertOk()
            ->assertJsonPath('data.slug', 'sample-project')
            ->assertJsonPath('data.project_date', '2026-10-10')
            ->assertJsonCount(0, 'data.images');
    }

    public function test_portfolio_media_mutation_fails_closed_until_shared_media_pipeline_exists(): void
    {
        $admin = $this->admin();
        $project = PortfolioProject::query()->create([
            'title' => 'پروژه', 'slug' => 'project', 'summary' => 'خلاصه',
            'description' => '<p>شرح</p>', 'status' => 'draft',
        ]);

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/portfolio/'.$project->id.'/images', [
            'media_id' => '1', 'alt_text' => 'تصویر', 'display_order' => 0,
        ])->assertStatus(503)->assertJsonPath('code', 'SERVICE_UNAVAILABLE');
    }

    public function test_article_categories_only_expose_active_categories_with_published_articles(): void
    {
        $visible = ArticleCategory::query()->create(['name' => 'نمایش', 'slug' => 'visible', 'is_active' => true]);
        $hidden = ArticleCategory::query()->create(['name' => 'پنهان', 'slug' => 'hidden', 'is_active' => false]);

        $visibleArticle = Article::query()->create([
            'title' => 'منتشر', 'slug' => 'public-article', 'summary' => 'خلاصه', 'content' => '<p>متن</p>',
            'category_id' => $visible->id, 'status' => 'published', 'published_at' => now(),
        ]);
        $this->approveArticleForPublicRead($visibleArticle);
        Article::query()->create([
            'title' => 'منتشر اما دسته غیرفعال', 'slug' => 'hidden-category-article', 'summary' => 'خلاصه',
            'content' => '<p>متن</p>', 'category_id' => $hidden->id, 'status' => 'published', 'published_at' => now(),
        ]);

        $this->getJson('/api/v1/article-categories')->assertOk()
            ->assertJsonCount(1, 'data')->assertJsonPath('data.0.slug', 'visible');
    }


    public function test_legacy_published_article_without_current_approvals_is_not_public(): void
    {
        config(['content_review.public_articles_enabled' => true]);
        Article::query()->create([
            'title' => 'مقاله قدیمی بدون تأیید', 'slug' => 'legacy-unapproved',
            'summary' => 'خلاصه', 'content' => '<p>متن</p>',
            'status' => 'published', 'published_at' => now(),
        ]);

        $this->getJson('/api/v1/articles')->assertOk()->assertJsonCount(0, 'data');
        $this->getJson('/api/v1/articles/legacy-unapproved')->assertNotFound();
    }

    public function test_public_cms_api_is_disabled_by_default_even_for_approved_records(): void
    {
        config(['content_review.public_articles_enabled' => false]);
        $article = Article::query()->create([
            'title' => 'مقاله تأییدشده', 'slug' => 'cms-disabled',
            'summary' => 'خلاصه', 'content' => '<p>متن</p>',
            'status' => 'published', 'published_at' => now(),
        ]);
        $revision = ArticleContentRevision::hash($article->only(ArticleContentRevision::FIELDS));
        $article->forceFill([
            'content_revision_hash' => $revision,
            'technical_review_approved_revision_hash' => $revision,
            'editorial_approved_revision_hash' => $revision,
        ])->save();

        $this->getJson('/api/v1/articles')->assertOk()->assertJsonCount(0, 'data');
        $this->getJson('/api/v1/articles/cms-disabled')->assertNotFound();
    }

    public function test_review_policy_fails_closed_when_no_technical_reviewer_is_configured(): void
    {
        $admin = $this->admin();
        $article = Article::query()->create([
            'title' => 'مقاله', 'slug' => 'review-policy-empty', 'summary' => 'خلاصه',
            'content' => '<p>متن</p>', 'status' => 'draft',
        ]);
        config(['content_review.technical_reviewer_user_ids' => []]);

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/technical-review', [
            'outcome' => 'approved',
            'reviewer_qualification' => 'This qualification text must not bypass an empty policy.',
        ])->assertStatus(503)->assertJsonPath('code', 'REVIEW_POLICY_NOT_CONFIGURED');
    }

    public function test_material_content_edit_invalidates_approvals_and_unpublishes_article(): void
    {
        $admin = $this->admin();
        $reviewer = $this->admin('technical-reviewer-revision@example.test');
        $this->configureReviewers($reviewer, $admin);
        $article = Article::query()->create([
            'title' => 'عنوان اولیه', 'slug' => 'revision-change', 'summary' => 'خلاصه',
            'content' => '<p>متن</p>', 'status' => 'draft',
        ]);
        $this->actingAs($reviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/technical-review', [
            'outcome' => 'approved',
            'reviewer_qualification' => 'Test fixture qualification statement for the isolated approval workflow.',
        ])->assertCreated();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/editorial-approval', [
            'outcome' => 'approved',
        ])->assertCreated();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/publish')->assertOk();

        $oldRevision = $article->fresh()->content_revision_hash;
        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/articles/'.$article->id, [
            'title' => 'عنوان ویرایش‌شده',
            'slug' => 'revision-change',
        ])->assertOk()->assertJsonPath('data.status', 'draft');

        $updated = $article->fresh();
        $this->assertNotSame($oldRevision, $updated->content_revision_hash);
        $this->assertSame($oldRevision, $updated->technical_review_approved_revision_hash);
        $this->assertSame($oldRevision, $updated->editorial_approved_revision_hash);
        $this->getJson('/api/v1/articles/revision-change')->assertNotFound();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/publish')
            ->assertStatus(409)->assertJsonPath('code', 'PUBLICATION_APPROVAL_REQUIRED');
    }

    public function test_editorial_rejection_revokes_publication_and_hides_article(): void
    {
        $admin = $this->admin();
        $reviewer = $this->admin('technical-reviewer-editorial@example.test');
        $this->configureReviewers($reviewer, $admin);
        $article = Article::query()->create([
            'title' => 'مقاله تأییدشده', 'slug' => 'editorial-rejected',
            'summary' => 'خلاصه', 'content' => '<p>متن</p>', 'status' => 'draft',
        ]);

        $this->actingAs($reviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/technical-review', [
            'outcome' => 'approved',
            'reviewer_qualification' => 'Test fixture qualification statement for the isolated approval workflow.',
        ])->assertCreated();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/editorial-approval', [
            'outcome' => 'approved',
        ])->assertCreated();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/publish')->assertOk();

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/editorial-approval', [
            'outcome' => 'rejected',
            'notes' => 'Client confirmation is still pending.',
        ])->assertCreated();

        $this->assertSame('draft', $article->fresh()->status);
        $this->assertNull($article->fresh()->published_at);
        $this->getJson('/api/v1/articles/editorial-rejected')->assertNotFound();
    }

    public function test_new_technical_decision_invalidates_previous_editorial_approval(): void
    {
        $editor = $this->admin('editor-refresh@example.test');
        $reviewer = $this->admin('reviewer-refresh@example.test');
        $this->configureReviewers($reviewer, $editor);
        $article = Article::query()->create([
            'title' => 'مقاله برای بازبینی مجدد', 'slug' => 'review-refresh',
            'summary' => 'خلاصه', 'content' => '<p>متن</p>', 'status' => 'draft',
        ]);

        $this->actingAs($reviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/technical-review', [
            'outcome' => 'approved',
            'reviewer_qualification' => 'Test fixture qualification statement for the isolated approval workflow.',
        ])->assertCreated();
        $this->actingAs($editor, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/editorial-approval', [
            'outcome' => 'approved',
        ])->assertCreated();
        $this->assertNotNull($article->fresh()->editorial_approved_revision_hash);

        $this->actingAs($reviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/technical-review', [
            'outcome' => 'changes_required',
            'reviewer_qualification' => 'Test fixture qualification statement for the isolated approval workflow.',
            'notes' => 'A technical claim needs more evidence.',
        ])->assertCreated();

        $this->assertNull($article->fresh()->technical_review_approved_revision_hash);
        $this->assertNull($article->fresh()->editorial_approved_revision_hash);
        $this->actingAs($editor, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/publish')
            ->assertStatus(409)->assertJsonPath('code', 'PUBLICATION_APPROVAL_REQUIRED');
    }

    public function test_technical_review_is_append_only_and_only_issuing_reviewer_can_withdraw(): void
    {
        $reviewer = $this->admin();
        $otherReviewer = User::query()->create([
            'name' => 'بازبین دوم', 'email' => 'reviewer-two@example.test',
            'password' => Hash::make('test-password'), 'role' => 'admin', 'is_active' => true,
        ]);
        config(['content_review.technical_reviewer_user_ids' => [$reviewer->id, $otherReviewer->id]]);
        $article = Article::query()->create([
            'title' => 'مقاله', 'slug' => 'withdraw-review', 'summary' => 'خلاصه',
            'content' => '<p>متن</p>', 'status' => 'draft',
        ]);

        $created = $this->actingAs($reviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/technical-review', [
            'outcome' => 'approved',
            'reviewer_qualification' => 'Test fixture qualification statement for the isolated approval workflow.',
        ])->assertCreated();
        $reviewId = (string) $created->json('data.id');

        $this->actingAs($otherReviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/technical-review/'.$reviewId.'/withdraw')
            ->assertForbidden();
        $this->actingAs($reviewer, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/technical-review/'.$reviewId.'/withdraw', [
            'notes' => 'Approval withdrawn for reassessment.',
        ])->assertCreated()->assertJsonPath('data.outcome', 'withdrawn');

        $this->assertDatabaseCount('article_publication_reviews', 2);
        $this->assertNull($article->fresh()->technical_review_approved_revision_hash);
    }

    public function test_service_slug_rename_is_atomic_and_old_slug_resolves_only_while_target_is_public(): void
    {
        $admin = $this->admin();
        $service = Service::query()->create([
            'title' => 'خدمت نمونه', 'slug' => 'service-old', 'summary' => 'خلاصه',
            'description' => 'شرح خدمت', 'status' => 'published', 'is_active' => true,
            'display_order' => 1, 'published_at' => now(),
        ]);

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/services/'.$service->id, [
            'title' => 'خدمت نمونه', 'slug' => 'service-new',
            'summary' => 'خلاصه', 'description' => 'شرح خدمت',
        ])->assertOk()->assertJsonPath('data.slug', 'service-new');

        $this->assertDatabaseHas('slug_redirects', [
            'resource_type' => 'service', 'old_slug' => 'service-old', 'target_id' => $service->id,
        ]);
        $serviceRedirect = $this->getJson('/api/v1/services/service-old');
        $serviceRedirect->assertStatus(301)
            ->assertHeader('Location', '/api/v1/services/service-new')
            ->assertJsonPath('data.redirect_to', 'service-new');
        $this->assertStringContainsString('no-store', (string) $serviceRedirect->headers->get('Cache-Control'));

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/services/'.$service->id.'/unpublish')->assertOk();
        $serviceNotFound = $this->getJson('/api/v1/services/service-old');
        $serviceNotFound->assertNotFound();
        $this->assertStringContainsString('no-store', (string) $serviceNotFound->headers->get('Cache-Control'));
    }

    public function test_portfolio_slug_rename_creates_a_direct_public_redirect(): void
    {
        $admin = $this->admin();
        $project = PortfolioProject::query()->create([
            'title' => 'پروژه نمونه', 'slug' => 'project-old', 'summary' => 'خلاصه',
            'description' => 'شرح پروژه', 'service_id' => null, 'project_date' => '2026-12-01',
            'display_order' => 1, 'status' => 'published', 'published_at' => now(),
        ]);

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/portfolio/'.$project->id, [
            'title' => 'پروژه نمونه', 'slug' => 'project-new', 'summary' => 'خلاصه',
            'description' => 'شرح پروژه', 'service_id' => null, 'project_date' => '2026-12-01',
            'display_order' => 1,
        ])->assertOk()->assertJsonPath('data.slug', 'project-new');

        $this->assertDatabaseHas('slug_redirects', [
            'resource_type' => 'portfolio', 'old_slug' => 'project-old', 'target_id' => $project->id,
        ]);
        $portfolioRedirect = $this->getJson('/api/v1/portfolio/project-old');
        $portfolioRedirect->assertStatus(301)
            ->assertHeader('Location', '/api/v1/portfolio/project-new')
            ->assertJsonPath('data.redirect_to', 'project-new');
        $this->assertStringContainsString('no-store', (string) $portfolioRedirect->headers->get('Cache-Control'));

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/portfolio/'.$project->id.'/unpublish')->assertOk();
        $portfolioNotFound = $this->getJson('/api/v1/portfolio/project-old');
        $portfolioNotFound->assertNotFound();
        $this->assertStringContainsString('no-store', (string) $portfolioNotFound->headers->get('Cache-Control'));
    }

    public function test_article_redirect_requires_current_approval_and_is_not_cacheable(): void
    {
        $admin = $this->admin();
        $article = Article::query()->create([
            'title' => 'مقاله نمونه', 'slug' => 'article-old', 'summary' => 'خلاصه',
            'content' => '<p>متن اولیه</p>', 'status' => 'draft',
        ]);
        $this->approveArticleForPublicRead($article);
        $article->forceFill(['status' => 'published', 'published_at' => now()])->save();

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/articles/'.$article->id, [
            'title' => 'مقاله نمونه', 'slug' => 'article-new', 'summary' => 'خلاصه',
            'content' => '<p>متن اولیه</p>',
        ])->assertOk()->assertJsonPath('data.slug', 'article-new');
        $articleNotFound = $this->getJson('/api/v1/articles/article-old');
        $articleNotFound->assertNotFound();
        $this->assertStringContainsString('no-store', (string) $articleNotFound->headers->get('Cache-Control'));

        $article = $article->fresh();
        $this->approveArticleForPublicRead($article);
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/articles/'.$article->id.'/publish')
            ->assertOk()->assertJsonPath('data.status', 'published');
        $articleRedirect = $this->getJson('/api/v1/articles/article-old');
        $articleRedirect->assertStatus(301)
            ->assertHeader('Location', '/api/v1/articles/article-new');
        $this->assertStringContainsString('no-store', (string) $articleRedirect->headers->get('Cache-Control'));

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/articles/'.$article->id, [
            'title' => 'مقاله نمونه', 'slug' => 'article-new', 'summary' => 'خلاصه',
            'content' => '<p>متن اصلاح‌شده</p>',
        ])->assertOk();
        $articleNotFound = $this->getJson('/api/v1/articles/article-old');
        $articleNotFound->assertNotFound();
        $this->assertStringContainsString('no-store', (string) $articleNotFound->headers->get('Cache-Control'));
    }

    public function test_redirect_slug_collision_rolls_back_new_service_creation(): void
    {
        $admin = $this->admin();
        $service = Service::query()->create([
            'title' => 'خدمت اول', 'slug' => 'reserved-old', 'summary' => 'خلاصه',
            'description' => 'شرح', 'status' => 'published', 'is_active' => true,
            'display_order' => 1, 'published_at' => now(),
        ]);
        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/services/'.$service->id, [
            'title' => 'خدمت اول', 'slug' => 'reserved-new', 'summary' => 'خلاصه', 'description' => 'شرح',
        ])->assertOk();

        $countBefore = Service::query()->count();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/services', [
            'title' => 'خدمت دوم', 'slug' => 'reserved-old', 'summary' => 'خلاصه', 'description' => 'شرح',
        ])->assertStatus(409)->assertJsonPath('code', 'SLUG_REDIRECT_CONFLICT');

        $this->assertSame($countBefore, Service::query()->count());
        $this->assertDatabaseHas('services', ['id' => $service->id, 'slug' => 'reserved-new']);
        $this->assertDatabaseHas('slug_redirects', [
            'resource_type' => 'service', 'old_slug' => 'reserved-old', 'target_id' => $service->id,
        ]);
    }

    public function test_resource_can_reclaim_its_own_old_slug_without_creating_a_redirect_cycle(): void
    {
        $admin = $this->admin();
        $service = Service::query()->create([
            'title' => 'خدمت نمونه', 'slug' => 'reclaim-old', 'summary' => 'خلاصه',
            'description' => 'شرح', 'status' => 'published', 'is_active' => true,
            'display_order' => 1, 'published_at' => now(),
        ]);

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/services/'.$service->id, [
            'title' => 'خدمت نمونه', 'slug' => 'reclaim-new', 'summary' => 'خلاصه', 'description' => 'شرح',
        ])->assertOk();
        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/services/'.$service->id, [
            'title' => 'خدمت نمونه', 'slug' => 'reclaim-old', 'summary' => 'خلاصه', 'description' => 'شرح',
        ])->assertOk();

        $this->assertDatabaseMissing('slug_redirects', [
            'resource_type' => 'service', 'old_slug' => 'reclaim-old',
        ]);
        $this->assertDatabaseHas('slug_redirects', [
            'resource_type' => 'service', 'old_slug' => 'reclaim-new', 'target_id' => $service->id,
        ]);
        $this->getJson('/api/v1/services/reclaim-old')->assertOk()->assertJsonPath('data.slug', 'reclaim-old');
        $this->getJson('/api/v1/services/reclaim-new')
            ->assertStatus(301)
            ->assertHeader('Location', '/api/v1/services/reclaim-old');
    }

    private function configureReviewers(User $technicalReviewer, User $editorialApprover): void
    {
        config([
            'content_review.public_articles_enabled' => true,
            'content_review.technical_reviewer_user_ids' => [$technicalReviewer->id],
            'content_review.editorial_approver_user_ids' => [$editorialApprover->id],
        ]);
    }

    private function approveArticleForPublicRead(Article $article): void
    {
        config(['content_review.public_articles_enabled' => true]);
        $revision = ArticleContentRevision::hash($article->only(ArticleContentRevision::FIELDS));
        $article->forceFill([
            'content_revision_hash' => $revision,
            'technical_review_approved_revision_hash' => $revision,
            'technical_review_approved_at' => now(),
            'editorial_approved_revision_hash' => $revision,
            'editorial_approved_at' => now(),
        ])->save();
    }

    private function admin(string $email = 'cms-admin@example.test'): User
    {
        return User::query()->create([
            'name' => 'مدیر', 'email' => $email, 'password' => Hash::make('test-password'),
            'role' => 'admin', 'is_active' => true,
        ]);
    }
}
