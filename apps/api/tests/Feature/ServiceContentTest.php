<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class ServiceContentTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_service_list_exposes_only_active_published_services(): void
    {
        $category = ServiceCategory::query()->create(['name' => 'خدمات', 'slug' => 'services', 'is_active' => true]);
        Service::query()->create([
            'category_id' => $category->id, 'title' => 'قابل نمایش', 'slug' => 'visible',
            'summary' => 'خلاصه', 'description' => '<p>شرح</p>', 'status' => 'published',
            'is_active' => true, 'published_at' => now(),
        ]);
        Service::query()->create([
            'category_id' => $category->id, 'title' => 'پیش‌نویس', 'slug' => 'draft',
            'summary' => 'خلاصه', 'description' => '<p>شرح</p>', 'status' => 'draft', 'is_active' => true,
        ]);
        Service::query()->create([
            'category_id' => $category->id, 'title' => 'غیرفعال', 'slug' => 'inactive',
            'summary' => 'خلاصه', 'description' => '<p>شرح</p>', 'status' => 'published', 'is_active' => false,
        ]);

        $this->getJson('/api/v1/services')->assertOk()->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', 'visible');
        $this->getJson('/api/v1/services/draft')->assertNotFound();
        $this->getJson('/api/v1/services/inactive')->assertNotFound();
    }

    public function test_admin_service_creation_starts_draft_and_inactive(): void
    {
        $admin = $this->admin();
        $category = ServiceCategory::query()->create(['name' => 'خدمات', 'slug' => 'services', 'is_active' => true]);

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/services', [
            'title' => 'سرویس جدید',
            'slug' => 'new-service',
            'category_id' => (string) $category->id,
            'summary' => 'خلاصه',
            'description' => '<p>شرح <strong>ایمن</strong></p>',
        ])->assertCreated()
            ->assertJsonPath('data.status', 'draft')
            ->assertJsonPath('data.is_active', false);

        $this->assertDatabaseHas('services', ['slug' => 'new-service', 'status' => 'draft', 'is_active' => 0]);
    }

    public function test_service_requires_both_publication_and_activation(): void
    {
        $admin = $this->admin();
        $service = $this->draftService();

        $this->actingAs($admin, 'sanctum')
            ->postJson('/api/v1/admin/services/'.$service->id.'/publish')
            ->assertOk()->assertJsonPath('data.status', 'published');

        $this->getJson('/api/v1/services/ready')->assertNotFound();

        $this->actingAs($admin, 'sanctum')
            ->patchJson('/api/v1/admin/services/'.$service->id.'/activation', ['is_active' => true])
            ->assertOk()->assertJsonPath('data.is_active', true);

        $this->getJson('/api/v1/services/ready')->assertOk()->assertJsonPath('data.slug', 'ready');
    }

    public function test_public_categories_only_include_categories_with_public_services(): void
    {
        $visible = ServiceCategory::query()->create(['name' => 'نمایش', 'slug' => 'visible-category', 'is_active' => true]);
        $hidden = ServiceCategory::query()->create(['name' => 'پنهان', 'slug' => 'hidden-category', 'is_active' => true]);
        Service::query()->create([
            'category_id' => $visible->id, 'title' => 'خدمت', 'slug' => 'visible-service', 'summary' => 'خلاصه',
            'description' => '<p>شرح</p>', 'status' => 'published', 'is_active' => true, 'published_at' => now(),
        ]);
        Service::query()->create([
            'category_id' => $hidden->id, 'title' => 'پیش‌نویس', 'slug' => 'hidden-service', 'summary' => 'خلاصه',
            'description' => '<p>شرح</p>', 'status' => 'draft', 'is_active' => true,
        ]);

        $this->getJson('/api/v1/service-categories')->assertOk()
            ->assertJsonCount(1, 'data')->assertJsonPath('data.0.slug', 'visible-category');
    }

    public function test_admin_service_write_rejects_untrusted_html_and_unknown_fields_are_rejected(): void
    {
        $admin = $this->admin();

        $response = $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/services', [
            'title' => 'ایمن', 'slug' => 'safe', 'description' => '<p onclick="x()">متن</p><script>alert(1)</script>',
            'unexpected' => 'x',
        ]);
        $response->assertStatus(422)->assertJsonPath('code', 'VALIDATION_ERROR');
        $this->assertDatabaseCount('services', 0);
    }

    private function admin(): User
    {
        return User::query()->create([
            'name' => 'مدیر', 'email' => 'admin@example.test', 'password' => Hash::make('test-password'),
            'role' => 'admin', 'is_active' => true,
        ]);
    }

    private function draftService(): Service
    {
        return Service::query()->create([
            'title' => 'خدمت آماده', 'slug' => 'ready', 'summary' => 'خلاصه',
            'description' => '<p>شرح</p>', 'status' => 'draft', 'is_active' => false,
        ]);
    }
}
