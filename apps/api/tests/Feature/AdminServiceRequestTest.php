<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Enums\RequestStatus;
use App\Models\RequestStatusHistory;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\ServiceRequest;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class AdminServiceRequestTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_transition_request_and_history_is_atomic(): void
    {
        $admin = $this->admin();
        $record = $this->requestRecord();

        $this->actingAs($admin, 'sanctum')
            ->patchJson('/api/v1/admin/service-requests/'.$record->id.'/status', ['status' => 'reviewing', 'note' => 'تماس اولیه'])
            ->assertOk()->assertJsonPath('data.status', 'reviewing')->assertJsonPath('data.history_event.actor_type', 'admin');

        $this->assertDatabaseHas('service_requests', ['id' => $record->id, 'status' => 'reviewing']);
        $this->assertDatabaseCount('request_status_histories', 2);
    }

    public function test_terminal_and_skipped_transitions_return_conflict(): void
    {
        $admin = $this->admin();
        $record = $this->requestRecord();

        $this->actingAs($admin, 'sanctum')
            ->patchJson('/api/v1/admin/service-requests/'.$record->id.'/status', ['status' => 'completed'])
            ->assertStatus(409)->assertJsonPath('code', 'INVALID_STATUS_TRANSITION');

        $this->assertDatabaseHas('service_requests', ['id' => $record->id, 'status' => 'new']);
        $this->assertDatabaseCount('request_status_histories', 1);
    }

    public function test_admin_list_is_private_and_returns_bounded_pagination(): void
    {
        $admin = $this->admin();
        $this->requestRecord();

        $response = $this->actingAs($admin, 'sanctum')->getJson('/api/v1/admin/service-requests?per_page=10')->assertOk();
        $cacheControl = (string) $response->headers->get('Cache-Control');
        self::assertStringContainsString('private', $cacheControl);
        self::assertStringContainsString('no-store', $cacheControl);
        $response->assertJsonPath('meta.pagination.per_page', 10)->assertJsonPath('data.0.status', 'new');
    }

    public function test_unknown_query_parameter_is_rejected(): void
    {
        $this->actingAs($this->admin(), 'sanctum')->getJson('/api/v1/admin/service-requests?unexpected=1')
            ->assertStatus(422)->assertJsonPath('code', 'INVALID_QUERY_PARAMETER');
    }

    public function test_disabled_admin_is_forbidden(): void
    {
        $this->actingAs($this->admin(false), 'sanctum')->getJson('/api/v1/admin/service-requests')->assertForbidden();
    }

    public function test_dashboard_counts_and_recent_rows_are_bounded(): void
    {
        $this->requestRecord();
        $response = $this->actingAs($this->admin(), 'sanctum')->getJson('/api/v1/admin/dashboard')->assertOk();
        $cacheControl = (string) $response->headers->get('Cache-Control');
        self::assertStringContainsString('private', $cacheControl);
        self::assertStringContainsString('no-store', $cacheControl);
        $response->assertJsonPath('data.summary.total_requests', 1)
            ->assertJsonPath('data.summary.new_requests', 1)
            ->assertJsonCount(1, 'data.recent_requests');
    }

    private function admin(bool $active = true): User
    {
        return User::query()->create([
            'name' => 'مدیر آزمایشی', 'email' => 'admin@example.test', 'password' => Hash::make('a-strong-test-password'),
            'role' => 'admin', 'is_active' => $active,
        ]);
    }

    private function requestRecord(): ServiceRequest
    {
        $category = ServiceCategory::query()->create(['name' => 'دسته', 'slug' => 'category', 'is_active' => true]);
        $service = Service::query()->create([
            'category_id' => $category->id, 'title' => 'خدمت', 'slug' => 'service', 'description' => 'توضیح',
            'status' => 'published', 'is_active' => true, 'published_at' => now(),
        ]);
        $record = ServiceRequest::query()->create([
            'request_reference' => '1111111111111111111111', 'full_name' => 'کاربر', 'normalized_phone' => '+989121234567',
            'service_id' => $service->id, 'service_title_snapshot' => $service->title, 'city' => 'ساری', 'area' => 'مرکز',
            'idempotency_key_hash' => hash('sha256', 'fixture-key'),
            'idempotency_payload_fingerprint' => hash('sha256', 'fixture-payload'),
            'idempotency_fingerprint_version' => 'canonical-v1', 'status' => RequestStatus::New,
        ]);
        RequestStatusHistory::query()->create([
            'service_request_id' => $record->id, 'actor_type' => 'system', 'actor_label_snapshot' => 'سامانه',
            'old_status' => null, 'new_status' => RequestStatus::New, 'created_at' => now(),
        ]);
        return $record;
    }
}
