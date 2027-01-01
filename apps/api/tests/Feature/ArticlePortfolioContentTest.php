<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Article;
use App\Models\ArticleCategory;
use App\Models\ArticleTechnicalReviewer;
use App\Models\PortfolioProject;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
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

        $this->publishArticleThroughReview($admin, Article::query()->findOrFail($id));

        $this->getJson('/api/v1/articles/sample-article')
            ->assertOk()->assertJsonPath('data.slug', 'sample-article')
            ->assertJsonPath('data.category.slug', 'news')
            ->assertJsonPath('data.summary', 'خلاصه مقاله');
    }


    public function test_public_article_read_re_sanitizes_legacy_persisted_rich_text(): void
    {
        $admin = $this->admin();
        $article = Article::query()->create([
            'title' => 'محتوای قدیمی', 'slug' => 'legacy-rich-text', 'summary' => 'خلاصه',
            'content' => '<p onclick="alert(1)">متن <strong>مجاز</strong><script>alert(1)</script><a href="javascript:alert(1)">پیوند</a></p>',
            'status' => 'published', 'published_at' => now(),
        ]);

        $this->publishArticleThroughReview($admin, $article);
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
        $article = Article::query()->create([
            'title' => 'عنوان', 'slug' => 'old-slug', 'summary' => 'خلاصه',
            'content' => '<p>متن</p>', 'status' => 'published', 'published_at' => now(),
        ]);

        $this->publishArticleThroughReview($admin, $article);
        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/articles/'.$article->id, [
            'title' => 'عنوان جدید', 'slug' => 'new-slug',
        ])->assertOk()->assertJsonPath('data.slug', 'new-slug');

        $this->assertDatabaseHas('slug_redirects', [
            'resource_type' => 'article', 'old_slug' => 'old-slug', 'target_id' => $article->id,
        ]);
        $this->publishArticleThroughReview($admin, $article->fresh());

        $this->getJson('/api/v1/articles/old-slug')
            ->assertStatus(301)->assertHeader('Location', '/api/v1/articles/new-slug');
    }

    public function test_public_article_listing_excludes_drafts_and_future_publications(): void
    {
        $admin = $this->admin();
        $published = Article::query()->create([
            'title' => 'منتشر', 'slug' => 'published-now', 'summary' => 'خلاصه', 'content' => '<p>متن</p>',
            'status' => 'draft',
        ]);
        $this->publishArticleThroughReview($admin, $published);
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

        $admin = $this->admin();
        $visibleArticle = Article::query()->create([
            'title' => 'منتشر', 'slug' => 'public-article', 'summary' => 'خلاصه', 'content' => '<p>متن</p>',
            'category_id' => $visible->id, 'status' => 'published', 'published_at' => now(),
        ]);
        $this->publishArticleThroughReview($admin, $visibleArticle);
        Article::query()->create([
            'title' => 'منتشر اما دسته غیرفعال', 'slug' => 'hidden-category-article', 'summary' => 'خلاصه',
            'content' => '<p>متن</p>', 'category_id' => $hidden->id, 'status' => 'published', 'published_at' => now(),
        ]);

        $this->getJson('/api/v1/article-categories')->assertOk()
            ->assertJsonCount(1, 'data')->assertJsonPath('data.0.slug', 'visible');
    }

    private function publishArticleThroughReview(User $editor, Article $article): void
    {
        $reviewer = User::query()->create([
            'name' => 'Technical Reviewer',
            'email' => 'technical-reviewer-'.Str::uuid().'@example.test',
            'password' => Hash::make('test-password'),
            'role' => 'admin',
            'is_active' => true,
        ]);
        ArticleTechnicalReviewer::query()->create([
            'user_id' => $reviewer->id,
            'qualification_name' => 'Owner-approved technical reviewer',
            'evidence_reference' => 'qualification-evidence:article-'.$article->id,
            'qualification_policy_version' => 'article-review-v1',
            'owner_approval_reference' => 'owner-approval:article-'.$article->id,
            'approved_by_user_id' => $editor->id,
            'approved_at' => now(),
            'is_active' => true,
        ]);

        $this->actingAs($editor, 'sanctum')
            ->postJson('/api/v1/admin/articles/'.$article->id.'/submit-for-technical-review')
            ->assertOk();
        $this->actingAs($reviewer, 'sanctum')
            ->postJson('/api/v1/admin/articles/'.$article->id.'/technical-reviews', [
                'outcome' => 'approved',
                'decision_notes' => 'Technical claims and supporting evidence reviewed.',
            ])->assertOk();
        $this->actingAs($editor, 'sanctum')
            ->postJson('/api/v1/admin/articles/'.$article->id.'/editorial-approval')
            ->assertOk();
        $this->postJson('/api/v1/admin/articles/'.$article->id.'/publish')
            ->assertOk()->assertJsonPath('data.status', 'published');
    }

    private function admin(): User
    {
        return User::query()->create([
            'name' => 'مدیر', 'email' => 'cms-admin@example.test', 'password' => Hash::make('test-password'),
            'role' => 'admin', 'is_active' => true,
        ]);
    }
}
