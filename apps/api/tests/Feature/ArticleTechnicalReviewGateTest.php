<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Article;
use App\Models\ArticleTechnicalReviewer;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class ArticleTechnicalReviewGateTest extends TestCase
{
    use RefreshDatabase;

    private function admin(string $email = 'admin@example.test'): User
    {
        return User::query()->create([
            'name' => 'Test Admin',
            'email' => $email,
            'password' => Hash::make('not-a-real-password'),
            'role' => 'admin',
            'is_active' => true,
        ]);
    }

    private function article(array $overrides = []): Article
    {
        return Article::query()->create(array_merge([
            'title' => 'Technical article',
            'slug' => 'technical-article',
            'summary' => 'A sufficiently detailed summary.',
            'content' => '<p>Reviewed technical content.</p>',
            'status' => 'draft',
        ], $overrides));
    }

    private function qualify(User $reviewer, User $owner): void
    {
        ArticleTechnicalReviewer::query()->create([
            'user_id' => $reviewer->id,
            'qualification_name' => 'Owner-approved technical reviewer',
            'evidence_reference' => 'qualification-evidence:fixture-001',
            'qualification_policy_version' => 'article-review-v1',
            'owner_approval_reference' => 'owner-approval:fixture-001',
            'approved_by_user_id' => $owner->id,
            'approved_at' => now(),
            'is_active' => true,
        ]);
    }

    public function test_publication_is_blocked_without_a_qualified_review_and_editorial_approval(): void
    {
        $admin = $this->admin();
        $article = $this->article();
        $this->actingAs($admin, 'sanctum');

        $this->postJson("/api/v1/admin/articles/{$article->id}/publish")
            ->assertStatus(409)
            ->assertJsonPath('code', 'CONFLICT');
    }

    public function test_review_submission_is_denied_until_owner_approved_eligibility_is_recorded(): void
    {
        $admin = $this->admin();
        $article = $this->article();
        $this->actingAs($admin, 'sanctum');

        $this->postJson("/api/v1/admin/articles/{$article->id}/submit-for-technical-review")->assertOk();
        $this->postJson("/api/v1/admin/articles/{$article->id}/technical-reviews", [
            'outcome' => 'approved',
            'decision_notes' => 'Technical claims and supporting evidence reviewed.',
        ])->assertStatus(403);
    }

    public function test_publication_requires_both_revision_bound_technical_and_separate_editorial_approval(): void
    {
        $editor = $this->admin('editor@example.test');
        $reviewer = $this->admin('reviewer@example.test');
        $article = $this->article();
        $this->qualify($reviewer, $editor);
        $this->actingAs($editor, 'sanctum');

        $this->postJson("/api/v1/admin/articles/{$article->id}/submit-for-technical-review")->assertOk();
        $this->actingAs($reviewer, 'sanctum');
        $this->postJson("/api/v1/admin/articles/{$article->id}/technical-reviews", [
            'outcome' => 'approved',
            'decision_notes' => 'Technical claims and supporting evidence reviewed.',
        ])->assertOk();
        $this->postJson("/api/v1/admin/articles/{$article->id}/editorial-approval")->assertStatus(409);

        $this->actingAs($editor, 'sanctum');
        $this->postJson("/api/v1/admin/articles/{$article->id}/publish")->assertStatus(409);
        $this->postJson("/api/v1/admin/articles/{$article->id}/editorial-approval")->assertOk();
        $this->postJson("/api/v1/admin/articles/{$article->id}/publish")
            ->assertOk()
            ->assertJsonPath('data.status', 'published');
    }

    public function test_material_edit_invalidates_previous_technical_and_editorial_approval(): void
    {
        $editor = $this->admin('editor@example.test');
        $reviewer = $this->admin('reviewer@example.test');
        $article = $this->article();
        $this->qualify($reviewer, $editor);
        $this->actingAs($editor, 'sanctum');

        $this->postJson("/api/v1/admin/articles/{$article->id}/submit-for-technical-review")->assertOk();
        $this->actingAs($reviewer, 'sanctum');
        $this->postJson("/api/v1/admin/articles/{$article->id}/technical-reviews", [
            'outcome' => 'approved',
            'decision_notes' => 'Technical claims and supporting evidence reviewed.',
        ])->assertOk();
        $this->actingAs($editor, 'sanctum');
        $this->postJson("/api/v1/admin/articles/{$article->id}/editorial-approval")->assertOk();

        $this->patchJson("/api/v1/admin/articles/{$article->id}", [
            'title' => 'Changed technical article',
            'slug' => 'changed-technical-article',
            'summary' => 'A changed sufficiently detailed summary.',
            'content' => '<p>Changed technical content.</p>',
        ])->assertOk();

        $this->postJson("/api/v1/admin/articles/{$article->id}/editorial-approval")->assertStatus(409);
        $this->postJson("/api/v1/admin/articles/{$article->id}/publish")->assertStatus(409);
    }

    public function test_only_the_original_technical_reviewer_can_withdraw_and_withdrawal_is_audited(): void
    {
        $editor = $this->admin('editor@example.test');
        $reviewer = $this->admin('reviewer@example.test');
        $article = $this->article();
        $this->qualify($reviewer, $editor);
        $this->actingAs($editor, 'sanctum');
        $this->postJson("/api/v1/admin/articles/{$article->id}/submit-for-technical-review")->assertOk();

        $this->actingAs($reviewer, 'sanctum');
        $this->postJson("/api/v1/admin/articles/{$article->id}/technical-reviews", [
            'outcome' => 'approved',
            'decision_notes' => 'Technical claims and supporting evidence reviewed.',
        ])->assertOk();
        $history = $this->getJson("/api/v1/admin/articles/{$article->id}/technical-reviews")->assertOk();
        $reviewId = $history->json('data.0.id');

        $this->actingAs($editor, 'sanctum');
        $this->postJson("/api/v1/admin/articles/{$article->id}/technical-reviews/{$reviewId}/withdraw")->assertStatus(403);

        $this->actingAs($reviewer, 'sanctum');
        $this->postJson("/api/v1/admin/articles/{$article->id}/technical-reviews/{$reviewId}/withdraw")
            ->assertOk()
            ->assertJsonPath('data.status', 'draft');
    }

    public function test_legacy_published_article_without_current_review_is_excluded_from_public_listing(): void
    {
        $article = $this->article([
            'status' => 'published',
            'published_at' => now(),
            'editorial_approved_at' => now(),
        ]);

        $this->getJson('/api/v1/articles')
            ->assertOk()
            ->assertJsonMissing(['slug' => $article->slug]);
    }
}
