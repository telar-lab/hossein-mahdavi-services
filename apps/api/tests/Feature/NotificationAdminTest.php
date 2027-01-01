<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Enums\RequestStatus;
use App\Models\NotificationOutbox;
use App\Models\NotificationRecipient;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\ServiceRequest;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class NotificationAdminTest extends TestCase
{
    use RefreshDatabase;

    public function test_notification_settings_default_to_paused_and_provider_unconfigured(): void
    {
        $this->actingAs($this->admin(), 'sanctum')->getJson('/api/v1/admin/notification-settings')
            ->assertOk()
            ->assertJsonPath('data.provider', null)
            ->assertJsonPath('data.connection_state', 'not_configured')
            ->assertJsonPath('data.global_enabled', false)
            ->assertJsonPath('data.environment', 'unavailable')
            ->assertJsonPath('data.event_rules', []);
    }

    public function test_notification_settings_cannot_enable_delivery_before_provider_gates(): void
    {
        $admin = $this->admin();
        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/notification-settings', [
            'global_enabled' => true,
        ])->assertStatus(503)->assertJsonPath('code', 'SERVICE_UNAVAILABLE');

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/notification-settings', [
            'global_enabled' => false,
            'event_rules' => [[
                'event_key' => 'customer_request_accepted',
                'enabled' => false,
                'template_key' => 'customer_request_accepted',
            ]],
        ])->assertOk()->assertJsonPath('data.global_enabled', false)
            ->assertJsonPath('data.event_rules.0.approval_state', 'not_configured');
    }

    public function test_provider_connection_test_is_safe_and_does_not_send_messages(): void
    {
        $this->actingAs($this->admin(), 'sanctum')->postJson('/api/v1/admin/notification-settings/test-connection')
            ->assertOk()
            ->assertJsonPath('data.connected', false)
            ->assertJsonPath('data.connection_state', 'not_configured')
            ->assertJsonPath('data.safe_error_code', 'PROVIDER_NOT_CONFIGURED');
    }

    public function test_template_list_returns_only_approved_source_records(): void
    {
        $this->actingAs($this->admin(), 'sanctum')->getJson('/api/v1/admin/notification-templates')
            ->assertOk()->assertJsonCount(0, 'data');
    }

    public function test_recipient_phone_is_encrypted_and_only_masked_value_is_returned(): void
    {
        $response = $this->actingAs($this->admin(), 'sanctum')->postJson('/api/v1/admin/notification-recipients', [
            'label' => 'مدیر شیفت',
            'phone' => '+989121234567',
        ])->assertCreated()
            ->assertJsonPath('data.masked_phone', '***4567')
            ->assertJsonPath('data.verified', false)
            ->assertJsonPath('data.enabled', false);

        $recipient = NotificationRecipient::query()->findOrFail((int) $response->json('data.id'));
        self::assertNotSame('+989121234567', $recipient->phone_encrypted);
        self::assertSame('+989121234567', Crypt::decryptString($recipient->phone_encrypted));
        self::assertStringNotContainsString('+989121234567', $response->getContent());
    }

    public function test_unverified_recipient_cannot_be_enabled_and_verification_is_provider_gated(): void
    {
        $admin = $this->admin();
        $created = $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/notification-recipients', [
            'label' => 'مدیر', 'phone' => '+989121234567',
        ])->assertCreated();
        $id = $created->json('data.id');

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/notification-recipients/'.$id, [
            'enabled' => true,
            'event_keys' => ['internal_new_request'],
        ])->assertStatus(409)->assertJsonPath('code', 'CONFLICT');

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/notification-recipients/'.$id.'/verify', [
            'verification_code' => '123456',
        ])->assertStatus(503)->assertJsonPath('code', 'SERVICE_UNAVAILABLE');
    }

    public function test_notification_history_masks_destination_and_exposes_safe_detail(): void
    {
        $admin = $this->admin();
        $request = $this->serviceRequest();
        NotificationOutbox::query()->create([
            'event_key' => 'request.accepted.customer',
            'aggregate_type' => 'service_request',
            'aggregate_id' => $request->id,
            'notification_key_hash' => hash('sha256', 'request.accepted.customer|service_request|'.$request->id),
            'recipient_type' => 'customer',
            'recipient_ref_encrypted' => Crypt::encryptString('+989121234567'),
            'template_version_id' => null,
            'payload_snapshot_encrypted' => Crypt::encryptString(json_encode(['request_reference' => $request->request_reference], JSON_THROW_ON_ERROR)),
            'status' => 'pending',
            'available_at' => now(),
        ]);

        $list = $this->actingAs($admin, 'sanctum')->getJson('/api/v1/admin/notifications?event_key=customer_request_accepted')
            ->assertOk()->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.request_reference', $request->request_reference)
            ->assertJsonPath('data.0.recipient_masked', '***4567')
            ->assertJsonPath('data.0.template_version', null)
            ->assertJsonPath('data.0.provider', null);

        self::assertStringNotContainsString('+989121234567', $list->getContent());

        $this->actingAs($admin, 'sanctum')->getJson('/api/v1/admin/notifications/1')
            ->assertOk()->assertJsonPath('data.attempts', []);
    }

    public function test_retry_resend_and_test_send_fail_closed_without_provider_and_worker(): void
    {
        $admin = $this->admin();
        $request = $this->serviceRequest();
        $notification = NotificationOutbox::query()->create([
            'event_key' => 'request.accepted.customer',
            'aggregate_type' => 'service_request',
            'aggregate_id' => $request->id,
            'notification_key_hash' => hash('sha256', 'retry|'.$request->id),
            'recipient_type' => 'customer',
            'recipient_ref_encrypted' => Crypt::encryptString('+989121234567'),
            'template_version_id' => null,
            'payload_snapshot_encrypted' => Crypt::encryptString('{}'),
            'status' => 'retryable_failure',
            'available_at' => now(),
        ]);

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/notifications/'.$notification->id.'/retry', [
            'reason' => 'بررسی مجدد', 'confirm' => true,
        ])->assertStatus(503);

        $notification->status = 'delivered';
        $notification->save();
        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/notifications/'.$notification->id.'/resend', [
            'reason' => 'ارسال مجدد با تأیید', 'confirm' => true,
        ])->assertStatus(503);

        $recipient = NotificationRecipient::query()->create([
            'label' => 'مدیر', 'phone_encrypted' => Crypt::encryptString('+989121234567'),
            'phone_hash' => hash_hmac('sha256', '+989121234567', (string) config('app.key')),
            'masked_phone' => '***4567', 'verified' => true, 'verified_at' => now(),
            'enabled' => true, 'event_keys' => ['internal_new_request'],
        ]);

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/notifications/test', [
            'template_key' => 'internal_new_request', 'recipient_id' => (string) $recipient->id, 'confirm' => true,
        ])->assertStatus(503);
    }

    private function admin(): User
    {
        return User::query()->create([
            'name' => 'مدیر اعلان', 'email' => 'notifications-admin@example.test',
            'password' => Hash::make('test-password'), 'role' => 'admin', 'is_active' => true,
        ]);
    }

    private function serviceRequest(): ServiceRequest
    {
        $category = ServiceCategory::query()->create(['name' => 'خدمات', 'slug' => 'notifications-services', 'is_active' => true]);
        $service = Service::query()->create([
            'category_id' => $category->id, 'title' => 'خدمت', 'slug' => 'notifications-service',
            'summary' => 'خلاصه', 'description' => '<p>شرح</p>', 'status' => 'published',
            'is_active' => true, 'published_at' => now(),
        ]);

        return ServiceRequest::query()->create([
            'request_reference' => '2222222222222222222222',
            'full_name' => 'کاربر', 'normalized_phone' => '+989121234567',
            'service_id' => $service->id, 'service_title_snapshot' => $service->title,
            'city' => 'ساری', 'area' => 'مرکز',
            'idempotency_key_hash' => hash('sha256', 'notifications-idempotency'),
            'idempotency_payload_fingerprint' => hash('sha256', 'notifications-payload'),
            'idempotency_fingerprint_version' => 'canonical-v1',
            'status' => RequestStatus::New,
        ]);
    }
}
