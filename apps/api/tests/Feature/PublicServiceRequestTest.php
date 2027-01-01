<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Service;
use App\Models\ServiceCategory;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Crypt;
use Tests\TestCase;

final class PublicServiceRequestTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config(['services.idempotency_fingerprint_key' => str_repeat('k', 32)]);
        config(['services.idempotency_fingerprint_version' => 'canonical-v1']);
    }

    public function test_request_creation_commits_request_history_and_outbox_together(): void
    {
        $service = $this->publishedService();
        $response = $this->withHeader('Idempotency-Key', '6ba7b810-9dad-41d1-80b4-00c04fd430c8')
            ->postJson('/api/v1/service-requests', $this->validPayload($service->id));

        $response->assertCreated()->assertJsonPath('success', true)->assertJsonPath('data.status', 'new');
        $this->assertDatabaseCount('service_requests', 1);
        $this->assertDatabaseCount('request_status_histories', 1);
        $this->assertDatabaseCount('notification_outbox', 1);
        $this->assertDatabaseHas('request_status_histories', ['actor_type' => 'system', 'actor_label_snapshot' => 'سامانه', 'new_status' => 'new']);

        $outbox = \App\Models\NotificationOutbox::query()->firstOrFail();
        self::assertSame('request.accepted.customer', $outbox->event_key);
        self::assertSame('+989121234567', Crypt::decryptString($outbox->recipient_ref_encrypted));
        self::assertNull($outbox->template_version_id);
        self::assertStringNotContainsString('+989121234567', $outbox->payload_snapshot_encrypted);
    }

    public function test_same_key_and_payload_replays_original_acceptance_without_duplicate_side_effects(): void
    {
        $service = $this->publishedService();
        $payload = $this->validPayload($service->id);
        $key = '6ba7b810-9dad-41d1-80b4-00c04fd430c8';
        $first = $this->withHeader('Idempotency-Key', $key)->postJson('/api/v1/service-requests', $payload);
        $first->assertCreated();
        $reference = $first->json('data.request_reference');

        $this->withHeader('Idempotency-Key', $key)->postJson('/api/v1/service-requests', $payload)
            ->assertOk()->assertJsonPath('data.request_reference', $reference);

        $this->assertDatabaseCount('service_requests', 1);
        $this->assertDatabaseCount('request_status_histories', 1);
        $this->assertDatabaseCount('notification_outbox', 1);
    }

    public function test_same_key_with_changed_payload_returns_conflict(): void
    {
        $service = $this->publishedService();
        $key = '6ba7b810-9dad-41d1-80b4-00c04fd430c8';
        $this->withHeader('Idempotency-Key', $key)->postJson('/api/v1/service-requests', $this->validPayload($service->id))->assertCreated();

        $changed = $this->validPayload($service->id);
        $changed['full_name'] = 'نام متفاوت';
        $this->withHeader('Idempotency-Key', $key)->postJson('/api/v1/service-requests', $changed)
            ->assertStatus(409)->assertJsonPath('code', 'IDEMPOTENCY_CONFLICT');

        $this->assertDatabaseCount('service_requests', 1);
    }

    public function test_request_attachments_and_unknown_fields_are_rejected(): void
    {
        $service = $this->publishedService();
        $payload = $this->validPayload($service->id);
        $payload['attachments'] = [];

        $this->withHeader('Idempotency-Key', '6ba7b810-9dad-41d1-80b4-00c04fd430c8')
            ->postJson('/api/v1/service-requests', $payload)
            ->assertStatus(422)->assertJsonPath('code', 'VALIDATION_ERROR');

        $this->assertDatabaseCount('service_requests', 0);
    }

    public function test_unpublished_or_inactive_service_cannot_receive_requests(): void
    {
        $category = ServiceCategory::query()->create(['name' => 'دسته آزمایشی', 'slug' => 'test-category', 'is_active' => true]);
        $service = Service::query()->create([
            'category_id' => $category->id, 'title' => 'خدمت آزمایشی', 'slug' => 'test-service',
            'description' => 'توضیح', 'status' => 'draft', 'is_active' => false,
        ]);

        $this->withHeader('Idempotency-Key', '6ba7b810-9dad-41d1-80b4-00c04fd430c8')
            ->postJson('/api/v1/service-requests', $this->validPayload($service->id))
            ->assertStatus(422)->assertJsonPath('errors.service_id.0', 'Select an active and published service.');

        $this->assertDatabaseCount('service_requests', 0);
    }

    private function publishedService(): Service
    {
        $category = ServiceCategory::query()->create(['name' => 'دسته آزمایشی', 'slug' => 'test-category', 'is_active' => true]);
        return Service::query()->create([
            'category_id' => $category->id, 'title' => 'خدمت آزمایشی', 'slug' => 'test-service',
            'description' => 'توضیح', 'status' => 'published', 'is_active' => true, 'published_at' => now(),
        ]);
    }

    private function validPayload(int $serviceId): array
    {
        return [
            'full_name' => 'کاربر آزمایشی', 'phone' => '+989121234567', 'service_id' => $serviceId,
            'city' => 'ساری', 'area' => 'مرکز', 'address' => null, 'description' => 'درخواست آزمایشی',
            'preferred_contact_time' => 'morning',
        ];
    }
}
