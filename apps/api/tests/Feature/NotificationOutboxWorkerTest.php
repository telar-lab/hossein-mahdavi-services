<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Contracts\Notifications\NotificationDeliveryGuard;
use App\Contracts\Notifications\NotificationProvider;
use App\Data\Notifications\NotificationSendResult;
use App\Exceptions\Notifications\NotificationProviderException;
use App\Models\NotificationAttempt;
use App\Models\NotificationConfiguration;
use App\Models\NotificationOutbox;
use App\Models\NotificationTemplate;
use App\Services\Notifications\FailClosedNotificationDeliveryGuard;
use App\Services\Notifications\NotificationOutboxProcessor;
use App\Services\Notifications\NotificationProviderRegistry;
use App\Services\Notifications\NotificationTemplateRenderer;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Crypt;
use Tests\TestCase;

final class NotificationOutboxWorkerTest extends TestCase
{
    use RefreshDatabase;

    public function test_production_container_has_no_provider_adapter_and_uses_fail_closed_guard(): void
    {
        $this->assertInstanceOf(FailClosedNotificationDeliveryGuard::class, app(NotificationDeliveryGuard::class));
        $this->assertNull(app(NotificationProviderRegistry::class)->get('fake'));
        $this->assertInstanceOf(NotificationOutboxProcessor::class, app(NotificationOutboxProcessor::class));
    }

    public function test_worker_does_not_claim_outbox_when_provider_is_not_selected(): void
    {
        $this->configuredOutbox(providerKey: null);
        $provider = new FakeNotificationProvider();

        $result = $this->processor([$provider], new AllowNotificationDeliveryGuard())->process();

        $this->assertSame('provider_not_selected', $result['reason']);
        $this->assertSame('pending', NotificationOutbox::query()->firstOrFail()->status);
        $this->assertSame(0, NotificationAttempt::query()->count());
        $this->assertSame([], $provider->messages);
    }

    public function test_worker_does_not_claim_when_provider_adapter_is_not_registered(): void
    {
        $this->configuredOutbox(providerKey: 'fake');

        $processor = $this->processor([], new AllowNotificationDeliveryGuard());
        $result = $processor->process();

        $this->assertSame('provider_adapter_not_registered', $result['reason']);
        $this->assertSame('pending', NotificationOutbox::query()->firstOrFail()->status);
        $this->assertSame(0, NotificationAttempt::query()->count());
    }

    public function test_worker_refuses_a_template_bound_to_a_different_event(): void
    {
        $this->configuredOutbox(providerKey: 'fake');
        $template = NotificationTemplate::query()->firstOrFail();
        $template->event_key = 'request.completed.customer';
        $template->save();

        $provider = new FakeNotificationProvider();
        $result = $this->processor([$provider], new AllowNotificationDeliveryGuard())->process();

        $this->assertSame(0, $result['claimed']);
        $this->assertSame('pending', NotificationOutbox::query()->firstOrFail()->status);
        $this->assertSame(0, NotificationAttempt::query()->count());
        $this->assertSame([], $provider->messages);
    }

    public function test_default_delivery_guard_keeps_real_outbox_items_pending(): void
    {
        $this->configuredOutbox(providerKey: 'fake');
        $provider = new FakeNotificationProvider();

        $processor = new NotificationOutboxProcessor(
            new NotificationProviderRegistry([$provider]),
            new NotificationTemplateRenderer(),
            new \App\Services\Notifications\FailClosedNotificationDeliveryGuard(),
        );

        $result = $processor->process();

        $this->assertSame(0, $result['claimed']);
        $this->assertSame('pending', NotificationOutbox::query()->firstOrFail()->status);
        $this->assertSame(0, NotificationAttempt::query()->count());
        $this->assertSame([], $provider->messages);
    }

    public function test_worker_dispatches_only_with_explicit_test_provider_and_approved_gates(): void
    {
        $this->configuredOutbox(providerKey: 'fake');
        $provider = new FakeNotificationProvider();

        $result = $this->processor([$provider], new AllowNotificationDeliveryGuard())->process();

        $notification = NotificationOutbox::query()->firstOrFail();
        $attempt = NotificationAttempt::query()->firstOrFail();

        $this->assertSame('processed', $result['reason']);
        $this->assertSame(1, $result['submitted']);
        $this->assertSame('submitted', $notification->status);
        $this->assertNull($notification->lease_expires_at);
        $this->assertSame('submitted', $attempt->status);
        $this->assertSame('fake', $attempt->provider_key);
        $this->assertSame('fake-message-1', $attempt->provider_message_id);
        $this->assertCount(1, $provider->messages);
        $this->assertSame('09xxxxxxxxx', $provider->messages[0]['destination']);
        $this->assertSame('کد پیگیری: ABC123', $provider->messages[0]['body']);
        $this->assertSame($notification->notification_key_hash, $provider->messages[0]['idempotency_key']);
    }

    public function test_retryable_provider_failure_uses_bounded_backoff_without_logging_raw_payload(): void
    {
        $this->configuredOutbox(providerKey: 'fake');
        $provider = new FakeNotificationProvider();
        $provider->failure = new NotificationProviderException('TEMPORARY_UNAVAILABLE', true);

        $result = $this->processor([$provider], new AllowNotificationDeliveryGuard())->process();

        $notification = NotificationOutbox::query()->firstOrFail();
        $attempt = NotificationAttempt::query()->firstOrFail();

        $this->assertSame(1, $result['retryable_failure']);
        $this->assertSame('pending', $notification->status);
        $this->assertTrue($notification->available_at->isFuture());
        $this->assertSame('retryable_failure', $attempt->status);
        $this->assertSame('TEMPORARY_UNAVAILABLE', $attempt->safe_result_code);
        $this->assertStringNotContainsString('09xxxxxxxxx', (string) $attempt->safe_result_code);
    }

    public function test_worker_stops_after_four_total_attempts_with_three_bounded_backoffs(): void
    {
        $this->configuredOutbox(providerKey: 'fake');
        $provider = new FakeNotificationProvider();
        $provider->failure = new NotificationProviderException('TEMPORARY_UNAVAILABLE', true);
        $processor = $this->processor([$provider], new AllowNotificationDeliveryGuard());

        $first = $processor->process();
        $this->assertSame(1, $first['retryable_failure']);
        $this->travel(61)->seconds();

        $second = $processor->process();
        $this->assertSame(1, $second['retryable_failure']);
        $this->travel(301)->seconds();

        $third = $processor->process();
        $this->assertSame(1, $third['retryable_failure']);
        $this->travel(901)->seconds();

        $fourth = $processor->process();

        $this->assertSame(1, $fourth['permanent_failure']);
        $this->assertSame('permanent_failure', NotificationOutbox::query()->firstOrFail()->status);
        $this->assertSame(4, NotificationAttempt::query()->count());
        $this->assertSame('permanent_failure', NotificationAttempt::query()->orderByDesc('attempt_number')->firstOrFail()->status);
    }

    public function test_stale_worker_cannot_overwrite_a_newer_lease_completion(): void
    {
        $this->configuredOutbox(providerKey: 'fake');
        $provider = new FakeNotificationProvider();
        $provider->duringSend = function (): void {
            $notification = NotificationOutbox::query()->firstOrFail();
            $notification->lease_expires_at = now()->addMinutes(5);
            $notification->save();

            NotificationAttempt::query()->create([
                'notification_id' => $notification->id,
                'attempt_number' => 2,
                'provider_key' => 'fake',
                'status' => 'processing',
                'created_at' => now(),
            ]);
        };

        $result = $this->processor([$provider], new AllowNotificationDeliveryGuard())->process();

        $notification = NotificationOutbox::query()->firstOrFail();
        $this->assertSame(1, $result['claimed']);
        $this->assertSame('processing', $notification->status);
        $this->assertSame(2, (int) $notification->attempts()->max('attempt_number'));
        $this->assertSame('processing', $notification->attempts()->orderByDesc('attempt_number')->firstOrFail()->status);
    }

    private function configuredOutbox(?string $providerKey): void
    {
        NotificationConfiguration::query()->create([
            'global_enabled' => true,
            'provider_key' => $providerKey,
            'connection_state' => 'sandbox_connected',
            'sender_line_masked' => '***1234',
            'environment' => 'sandbox',
            'event_rules' => [[
                'event_key' => 'customer_request_accepted',
                'enabled' => true,
                'template_key' => 'customer_request_accepted',
                'provider_template_id' => 'fake-template-001',
                'approval_state' => 'approved',
            ]],
        ]);

        $template = NotificationTemplate::query()->create([
            'template_key' => 'customer_request_accepted',
            'event_key' => 'request.accepted.customer',
            'channel' => 'sms',
            'locale' => 'fa-IR',
            'version' => 1,
            'body' => 'کد پیگیری: {reference}',
            'variables' => ['reference'],
            'provider_template_id' => 'fake-template-001',
            'status' => 'approved',
        ]);

        NotificationOutbox::query()->create([
            'event_key' => 'request.accepted.customer',
            'aggregate_type' => 'service_request',
            'aggregate_id' => 1,
            'notification_key_hash' => hash('sha256', 'worker-test-001'),
            'recipient_type' => 'customer',
            'recipient_ref_encrypted' => Crypt::encryptString('09xxxxxxxxx'),
            'template_version_id' => $template->id,
            'payload_snapshot_encrypted' => Crypt::encryptString(json_encode([
                'request_reference' => 'ABC123',
                'sms_consent' => true,
                'sms_consent_recorded_at' => '2026-12-29T10:00:00Z',
                'sms_consent_source' => 'test-only-explicit-opt-in',
            ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE)),
            'status' => 'pending',
            'available_at' => now(),
        ]);
    }

    private function processor(array $providers, NotificationDeliveryGuard $guard): NotificationOutboxProcessor
    {
        return new NotificationOutboxProcessor(
            new NotificationProviderRegistry($providers),
            new NotificationTemplateRenderer(),
            $guard,
        );
    }
}

final class FakeNotificationProvider implements NotificationProvider
{
    /** @var list<array{destination:string,body:string,idempotency_key:string}> */
    public array $messages = [];

    public ?NotificationProviderException $failure = null;

    /** @var null|callable():void */
    public $duringSend = null;

    public function key(): string
    {
        return 'fake';
    }

    public function supportsIdempotency(): bool
    {
        return true;
    }

    public function send(string $destination, string $body, string $idempotencyKey): NotificationSendResult
    {
        $this->messages[] = [
            'destination' => $destination,
            'body' => $body,
            'idempotency_key' => $idempotencyKey,
        ];

        if ($this->duringSend !== null) ($this->duringSend)();
        if ($this->failure !== null) throw $this->failure;

        return new NotificationSendResult('fake-message-1', 'ACCEPTED');
    }
}

final class AllowNotificationDeliveryGuard implements NotificationDeliveryGuard
{
    public function denialCode(NotificationOutbox $notification, string $destination, array $payload): ?string
    {
        return null;
    }
}
