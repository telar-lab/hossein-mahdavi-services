<?php

declare(strict_types=1);

namespace App\Services\Notifications;

use App\Contracts\Notifications\NotificationDeliveryGuard;
use App\Contracts\Notifications\NotificationProvider;
use App\Exceptions\Notifications\NotificationProviderException;
use App\Models\NotificationAttempt;
use App\Models\NotificationConfiguration;
use App\Models\NotificationOutbox;
use App\Models\NotificationTemplate;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use InvalidArgumentException;
use JsonException;
use Throwable;

final class NotificationOutboxProcessor
{
    private const MAX_ATTEMPTS = 4;
    private const LEASE_MINUTES = 5;
    private const BACKOFF_SECONDS = [60, 300, 900];

    private const EVENT_RULE_KEYS = [
        'request.accepted.customer' => 'customer_request_accepted',
        'request.contact_needed.customer' => 'customer_contact_needed',
        'request.in_progress.customer' => 'customer_in_progress',
        'request.completed.customer' => 'customer_completed',
        'request.cancelled.customer' => 'customer_cancelled',
        'request.created.internal' => 'internal_new_request',
    ];

    public function __construct(
        private readonly NotificationProviderRegistry $providers,
        private readonly NotificationTemplateRenderer $renderer,
        private readonly NotificationDeliveryGuard $deliveryGuard,
    ) {}

    /**
     * Process a bounded batch. No row is claimed unless every activation gate is
     * satisfied: global enablement, selected provider, registered idempotent adapter,
     * enabled/approved event rule and approved template mapping.
     *
     * @return array{claimed:int,submitted:int,retryable_failure:int,permanent_failure:int,reason:string}
     */
    public function process(int $limit = 25): array
    {
        $limit = max(1, min(100, $limit));
        $configuration = NotificationConfiguration::query()->first();

        $this->recoverExpiredLeases();

        if ($configuration === null || ! $configuration->global_enabled) {
            return $this->report('global_delivery_disabled');
        }

        $providerKey = (string) ($configuration->provider_key ?? '');
        if ($providerKey === '') {
            return $this->report('provider_not_selected');
        }

        $provider = $this->providers->get($providerKey);
        if ($provider === null) {
            return $this->report('provider_adapter_not_registered');
        }
        if (! $provider->supportsIdempotency()) {
            return $this->report('provider_idempotency_not_supported');
        }
        $connectionState = (string) $configuration->connection_state;
        $environment = (string) $configuration->environment;
        $connected = ($connectionState === 'sandbox_connected' && $environment === 'sandbox')
            || ($connectionState === 'production_connected' && $environment === 'production');
        if (! $connected || trim((string) $configuration->sender_line_masked) === '') {
            return $this->report('provider_connection_not_verified');
        }

        $jobs = $this->claimEligible($configuration, $provider, $limit);
        $counts = ['submitted' => 0, 'retryable_failure' => 0, 'permanent_failure' => 0];

        foreach ($jobs as $job) {
            $status = $this->dispatch($job, $provider);
            if (isset($counts[$status])) $counts[$status]++;
        }

        return [
            'claimed' => count($jobs),
            ...$counts,
            'reason' => $jobs === [] ? 'no_eligible_notifications' : 'processed',
        ];
    }

    private function recoverExpiredLeases(): void
    {
        DB::transaction(function (): void {
            $now = now();
            $expiredQuery = NotificationOutbox::query()
                ->where('status', 'processing')
                ->whereNotNull('lease_expires_at')
                ->where('lease_expires_at', '<=', $now)
                ->orderBy('lease_expires_at')
                ->limit(100);

            if (DB::getDriverName() === 'mysql') {
                $expiredQuery->lock('FOR UPDATE SKIP LOCKED');
            } else {
                $expiredQuery->lockForUpdate();
            }

            $expired = $expiredQuery->get();

            foreach ($expired as $notification) {
                $notification->attempts()
                    ->where('status', 'processing')
                    ->whereNull('completed_at')
                    ->update([
                        'status' => 'retryable_failure',
                        'safe_result_code' => 'LEASE_EXPIRED',
                        'completed_at' => $now,
                        'next_retry_at' => $now,
                    ]);
                $notification->status = 'pending';
                $notification->available_at = $now;
                $notification->lease_expires_at = null;
                $notification->save();
            }
        });
    }

    /**
     * @return list<array{notification_id:int,attempt_id:int,attempt_number:int}>
     */
    private function claimEligible(NotificationConfiguration $configuration, NotificationProvider $provider, int $limit): array
    {
        return DB::transaction(function () use ($configuration, $provider, $limit): array {
            $now = now();
            $query = NotificationOutbox::query()
                ->where('status', 'pending')
                ->where('available_at', '<=', $now)
                ->whereNotNull('template_version_id')
                ->where(function ($query) use ($now): void {
                    $query->whereNull('lease_expires_at')->orWhere('lease_expires_at', '<=', $now);
                })
                ->orderBy('id')
                ->limit($limit * 10);

            if (DB::getDriverName() === 'mysql') {
                $query->lock('FOR UPDATE SKIP LOCKED');
            } else {
                $query->lockForUpdate();
            }

            $claimed = [];
            foreach ($query->get() as $notification) {
                $template = NotificationTemplate::query()->find($notification->template_version_id);
                if (! $template || ! $this->eventRuleAllows($configuration, $notification, $template)) {
                    continue;
                }

                try {
                    $destination = Crypt::decryptString($notification->recipient_ref_encrypted);
                    $payload = json_decode(Crypt::decryptString($notification->payload_snapshot_encrypted), true, 32, JSON_THROW_ON_ERROR);
                } catch (Throwable) {
                    continue;
                }
                if (! is_array($payload) || $this->deliveryGuard->denialCode($notification, $destination, $payload) !== null) {
                    continue;
                }

                $attemptNumber = (int) $notification->attempts()->max('attempt_number') + 1;
                if ($attemptNumber > self::MAX_ATTEMPTS) {
                    $notification->status = 'permanent_failure';
                    $notification->lease_expires_at = null;
                    $notification->save();
                    continue;
                }

                $notification->status = 'processing';
                $notification->lease_expires_at = $now->copy()->addMinutes(self::LEASE_MINUTES);
                $notification->save();

                $attempt = NotificationAttempt::query()->create([
                    'notification_id' => $notification->id,
                    'attempt_number' => $attemptNumber,
                    'provider_key' => $provider->key(),
                    'status' => 'processing',
                    'created_at' => $now,
                ]);

                $claimed[] = [
                    'notification_id' => (int) $notification->id,
                    'attempt_id' => (int) $attempt->id,
                    'attempt_number' => $attemptNumber,
                ];
                if (count($claimed) >= $limit) break;
            }

            return $claimed;
        });
    }

    private function eventRuleAllows(NotificationConfiguration $configuration, NotificationOutbox $notification, NotificationTemplate $template): bool
    {
        if ($template->status !== 'approved' || $template->event_key !== $notification->event_key || trim((string) $template->provider_template_id) === '') {
            return false;
        }

        $apiEventKey = self::EVENT_RULE_KEYS[$notification->event_key] ?? null;
        if ($apiEventKey === null) return false;

        foreach ($configuration->event_rules ?? [] as $rule) {
            if (
                ($rule['event_key'] ?? null) === $apiEventKey
                && ($rule['enabled'] ?? false) === true
                && ($rule['approval_state'] ?? null) === 'approved'
                && ($rule['template_key'] ?? null) === $template->template_key
                && ($rule['provider_template_id'] ?? null) === $template->provider_template_id
            ) {
                return true;
            }
        }

        return false;
    }

    /**
     * @param array{notification_id:int,attempt_id:int,attempt_number:int} $job
     */
    private function dispatch(array $job, NotificationProvider $provider): string
    {
        $notification = NotificationOutbox::query()->find($job['notification_id']);
        $attempt = NotificationAttempt::query()->find($job['attempt_id']);
        if (! $notification || ! $attempt) return 'permanent_failure';

        try {
            $template = NotificationTemplate::query()->findOrFail($notification->template_version_id);
            $destination = Crypt::decryptString($notification->recipient_ref_encrypted);
            $payload = json_decode(Crypt::decryptString($notification->payload_snapshot_encrypted), true, 32, JSON_THROW_ON_ERROR);
            if (! is_array($payload)) throw new JsonException('Invalid notification payload.');
            $body = $this->renderer->render($template, $payload);

            $result = $provider->send($destination, $body, $notification->notification_key_hash);
            $completed = DB::transaction(function () use ($notification, $attempt, $result): bool {
                $now = now();
                $current = NotificationOutbox::query()->lockForUpdate()->find($notification->id);
                $currentAttempt = NotificationAttempt::query()->lockForUpdate()->find($attempt->id);

                if (
                    $current === null
                    || $currentAttempt === null
                    || $current->status !== 'processing'
                    || $current->lease_expires_at === null
                    || $current->lease_expires_at->lessThanOrEqualTo($now)
                    || (int) $current->attempts()->max('attempt_number') !== (int) $currentAttempt->attempt_number
                    || $currentAttempt->status !== 'processing'
                ) {
                    return false;
                }

                $currentAttempt->status = 'submitted';
                $currentAttempt->provider_message_id = $result->providerMessageId;
                $currentAttempt->safe_result_code = $result->safeResultCode;
                $currentAttempt->submitted_at = $now;
                $currentAttempt->completed_at = $now;
                $currentAttempt->save();

                $current->status = 'submitted';
                $current->lease_expires_at = null;
                $current->save();

                return true;
            });

            return $completed ? 'submitted' : 'stale';
        } catch (NotificationProviderException $exception) {
            return $this->finishFailure($notification, $attempt, $exception->safeResultCode, $exception->retryable);
        } catch (InvalidArgumentException) {
            return $this->finishFailure($notification, $attempt, 'TEMPLATE_RENDER_FAILED', false);
        } catch (Throwable) {
            return $this->finishFailure($notification, $attempt, 'WORKER_SAFE_FAILURE', true);
        }
    }

    private function finishFailure(NotificationOutbox $notification, NotificationAttempt $attempt, string $safeCode, bool $retryable): string
    {
        return DB::transaction(function () use ($notification, $attempt, $safeCode, $retryable): string {
            $now = now();
            $current = NotificationOutbox::query()->lockForUpdate()->find($notification->id);
            $currentAttempt = NotificationAttempt::query()->lockForUpdate()->find($attempt->id);

            if (
                $current === null
                || $currentAttempt === null
                || $current->status !== 'processing'
                || $current->lease_expires_at === null
                || $current->lease_expires_at->lessThanOrEqualTo($now)
                || (int) $current->attempts()->max('attempt_number') !== (int) $currentAttempt->attempt_number
                || $currentAttempt->status !== 'processing'
            ) {
                return 'stale';
            }

            $canRetry = $retryable && $currentAttempt->attempt_number < self::MAX_ATTEMPTS;
            $nextRetry = $canRetry
                ? $now->copy()->addSeconds(self::BACKOFF_SECONDS[$currentAttempt->attempt_number - 1] ?? 900)
                : null;

            $currentAttempt->status = $canRetry ? 'retryable_failure' : 'permanent_failure';
            $currentAttempt->safe_result_code = $safeCode;
            $currentAttempt->completed_at = $now;
            $currentAttempt->next_retry_at = $nextRetry;
            $currentAttempt->save();

            $current->status = $canRetry ? 'pending' : 'permanent_failure';
            if ($nextRetry !== null) $current->available_at = $nextRetry;
            $current->lease_expires_at = null;
            $current->save();

            return $canRetry ? 'retryable_failure' : 'permanent_failure';
        });
    }

    /**
     * @return array{claimed:int,submitted:int,retryable_failure:int,permanent_failure:int,reason:string}
     */
    private function report(string $reason): array
    {
        return [
            'claimed' => 0,
            'submitted' => 0,
            'retryable_failure' => 0,
            'permanent_failure' => 0,
            'reason' => $reason,
        ];
    }
}
