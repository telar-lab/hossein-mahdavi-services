<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Models\NotificationConfiguration;
use App\Models\NotificationOutbox;
use App\Models\NotificationRecipient;
use App\Models\NotificationTemplate;
use App\Models\ServiceRequest;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

final class NotificationController
{
    private const EVENT_MAP = [
        'customer_request_accepted' => 'request.accepted.customer',
        'customer_contact_needed' => 'request.contact_needed.customer',
        'customer_in_progress' => 'request.in_progress.customer',
        'customer_completed' => 'request.completed.customer',
        'customer_cancelled' => 'request.cancelled.customer',
        'internal_new_request' => 'request.created.internal',
    ];

    public function settings(): JsonResponse
    {
        $configuration = NotificationConfiguration::query()->first();

        return $this->privateJson(['success' => true, 'data' => [
            'provider' => $configuration?->provider_key,
            'connection_state' => $configuration?->connection_state ?? 'not_configured',
            'sender_line_masked' => $configuration?->sender_line_masked,
            'balance' => $configuration?->balance === null ? null : (float) $configuration->balance,
            'balance_checked_at' => $configuration?->balance_checked_at?->toISOString(),
            'global_enabled' => (bool) ($configuration?->global_enabled ?? false),
            'event_rules' => $configuration?->event_rules ?? [],
            'last_successful_test_at' => $configuration?->last_successful_test_at?->toISOString(),
            'environment' => $configuration?->environment ?? 'unavailable',
        ]]);
    }

    public function updateSettings(Request $request): JsonResponse
    {
        $input = $request->json()->all();
        if ($input === [] || array_diff(array_keys($input), ['global_enabled', 'event_rules']) !== []) {
            return $this->error('Unsupported notification settings fields.', 'VALIDATION_ERROR', 422);
        }

        $validated = Validator::make($input, [
            'global_enabled' => ['sometimes', 'boolean'],
            'event_rules' => ['sometimes', 'array'],
            'event_rules.*.event_key' => ['required', Rule::in(array_keys(self::EVENT_MAP))],
            'event_rules.*.enabled' => ['required', 'boolean'],
            'event_rules.*.template_key' => ['required', 'string', 'min:1', 'max:100'],
            'event_rules.*.provider_template_id' => ['sometimes', 'nullable', 'string', 'max:255'],
        ])->validate();

        if (($validated['global_enabled'] ?? false) === true) {
            return $this->error('Notification delivery remains paused until provider credentials, sender line, approved templates and operational gates are verified.', 'SERVICE_UNAVAILABLE', 503);
        }

        foreach (($validated['event_rules'] ?? []) as $rule) {
            if ($rule['enabled'] || ! empty($rule['provider_template_id'])) {
                return $this->error('Enabled event rules and provider mappings require verified provider configuration and approved templates.', 'SERVICE_UNAVAILABLE', 503);
            }
        }

        $configuration = NotificationConfiguration::query()->firstOrNew(['id' => 1]);
        if (array_key_exists('global_enabled', $validated)) $configuration->global_enabled = (bool) $validated['global_enabled'];
        if (array_key_exists('event_rules', $validated)) {
            $configuration->event_rules = array_map(fn (array $rule): array => [
                'event_key' => $rule['event_key'],
                'enabled' => false,
                'template_key' => $rule['template_key'],
                'provider_template_id' => null,
                'approval_state' => 'not_configured',
            ], $validated['event_rules']);
        }
        $configuration->connection_state = 'not_configured';
        $configuration->environment = 'unavailable';
        $configuration->save();

        return $this->settings();
    }

    public function testConnection(): JsonResponse
    {
        return $this->privateJson(['success' => true, 'data' => [
            'connected' => false,
            'connection_state' => 'not_configured',
            'sender_line_masked' => null,
            'checked_at' => now()->toISOString(),
            'safe_error_code' => 'PROVIDER_NOT_CONFIGURED',
        ]]);
    }

    public function templates(): JsonResponse
    {
        $templates = NotificationTemplate::query()
            ->orderBy('event_key')->orderBy('channel')->orderBy('locale')->orderBy('version', 'desc')
            ->get();

        return $this->privateJson(['success' => true, 'data' => $templates->map(fn (NotificationTemplate $template): array => [
            'template_key' => $template->template_key,
            'event_key' => $this->apiEventKey($template->event_key),
            'version' => $template->version,
            'text_fa' => $template->body,
            'variables' => $template->variables ?? [],
            'provider_template_id' => $template->provider_template_id,
            'approval_state' => match ($template->status) {
                'approved' => 'approved',
                'rejected' => 'rejected',
                'pending' => 'pending',
                default => 'not_configured',
            },
        ])->values()]);
    }

    public function recipients(): JsonResponse
    {
        $recipients = NotificationRecipient::query()->orderBy('id')->get();
        return $this->privateJson(['success' => true, 'data' => $recipients->map(fn (NotificationRecipient $recipient): array => $this->recipientItem($recipient))->values()]);
    }

    public function createRecipient(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'label' => ['required', 'string', 'min:1', 'max:100'],
            'phone' => ['required', 'string', 'min:1', 'max:255'],
        ]);

        $phone = trim($validated['phone']);
        if ($phone === '') return $this->error('A phone number is required.', 'VALIDATION_ERROR', 422);
        $appKey = (string) config('app.key');
        if ($appKey === '') return $this->error('Recipient encryption is not configured.', 'SERVICE_UNAVAILABLE', 503);
        $phoneHash = hash_hmac('sha256', $phone, $appKey);

        if (NotificationRecipient::query()->where('phone_hash', $phoneHash)->exists()) {
            return $this->error('This recipient already exists.', 'CONFLICT', 409);
        }

        $recipient = NotificationRecipient::query()->create([
            'label' => trim($validated['label']),
            'phone_encrypted' => Crypt::encryptString($phone),
            'phone_hash' => $phoneHash,
            'masked_phone' => $this->maskPhone($phone),
            'verified' => false,
            'verified_at' => null,
            'enabled' => false,
            'event_keys' => [],
        ]);

        return $this->privateJson(['success' => true, 'data' => $this->recipientItem($recipient)], 201);
    }

    public function verifyRecipient(Request $request, string $id): JsonResponse
    {
        NotificationRecipient::query()->findOrFail($id);
        $request->validate(['verification_code' => ['required', 'string', 'min:1', 'max:32']]);

        return $this->error('Recipient verification cannot start until the SMS provider and sender line are configured and verified.', 'SERVICE_UNAVAILABLE', 503);
    }

    public function updateRecipient(Request $request, string $id): JsonResponse
    {
        $recipient = NotificationRecipient::query()->findOrFail($id);
        $input = $request->json()->all();
        if ($input === [] || array_diff(array_keys($input), ['enabled', 'event_keys']) !== []) {
            return $this->error('Unsupported recipient fields.', 'VALIDATION_ERROR', 422);
        }

        $validated = Validator::make($input, [
            'enabled' => ['sometimes', 'boolean'],
            'event_keys' => ['sometimes', 'array'],
            'event_keys.*' => ['string', 'in:internal_new_request', 'distinct'],
        ])->validate();

        $eventKeys = $validated['event_keys'] ?? $recipient->event_keys ?? [];
        $enabled = (bool) ($validated['enabled'] ?? $recipient->enabled);

        if ($enabled && ! $recipient->verified) {
            return $this->error('An internal recipient must be verified before activation.', 'CONFLICT', 409);
        }
        if ($enabled && $eventKeys === []) {
            return $this->error('At least one internal alert event must be selected.', 'VALIDATION_ERROR', 422);
        }

        if (array_key_exists('event_keys', $validated)) $recipient->event_keys = $eventKeys;
        if (array_key_exists('enabled', $validated)) $recipient->enabled = $enabled;
        $recipient->save();

        return $this->privateJson(['success' => true, 'data' => $this->recipientItem($recipient)]);
    }

    public function notifications(Request $request): JsonResponse
    {
        $query = $request->query();
        $allowed = ['page', 'per_page', 'event_key', 'status', 'request_reference', 'created_from', 'created_to'];
        if (array_diff(array_keys($query), $allowed) !== []) return $this->error('Unsupported query parameter.', 'INVALID_QUERY_PARAMETER', 422);

        $validated = Validator::make($query, [
            'page' => ['sometimes', 'integer', 'min:1'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
            'event_key' => ['sometimes', Rule::in(array_keys(self::EVENT_MAP))],
            'status' => ['sometimes', Rule::in(['pending', 'processing', 'submitted', 'delivered', 'retryable_failure', 'permanent_failure', 'suppressed', 'cancelled'])],
            'request_reference' => ['sometimes', 'string', 'size:22'],
            'created_from' => ['sometimes', 'date'],
            'created_to' => ['sometimes', 'date', 'after:created_from'],
        ])->validate();

        $builder = NotificationOutbox::query()->withCount('attempts')
            ->where('aggregate_type', 'service_request')
            ->whereIn('aggregate_id', ServiceRequest::withTrashed()->select('id'));

        if (isset($validated['event_key'])) $builder->where('event_key', self::EVENT_MAP[$validated['event_key']]);
        if (isset($validated['status'])) $builder->where('status', $validated['status']);
        if (isset($validated['request_reference'])) {
            $requestId = ServiceRequest::withTrashed()->where('request_reference', $validated['request_reference'])->value('id');
            $builder->where('aggregate_id', $requestId ?? 0);
        }
        if (isset($validated['created_from'])) $builder->where('created_at', '>=', $validated['created_from']);
        if (isset($validated['created_to'])) $builder->where('created_at', '<', $validated['created_to']);

        $page = $builder->orderBy('created_at', 'desc')->orderBy('id', 'desc')
            ->paginate((int) ($validated['per_page'] ?? 10), ['*'], 'page', (int) ($validated['page'] ?? 1));

        return $this->privateJson([
            'success' => true,
            'data' => $page->getCollection()->map(fn (NotificationOutbox $notification): array => $this->notificationItem($notification))->values(),
            'meta' => ['pagination' => ['page' => $page->currentPage(), 'per_page' => $page->perPage(), 'total' => $page->total(), 'last_page' => $page->lastPage()]],
        ]);
    }

    public function notification(string $id): JsonResponse
    {
        $notification = NotificationOutbox::query()->withCount('attempts')->findOrFail($id);
        $attempts = $notification->attempts()->orderBy('attempt_number')->get()->map(fn ($attempt): array => [
            'attempt_number' => $attempt->attempt_number,
            'status' => $attempt->status,
            'provider_message_id' => $attempt->provider_message_id,
            'safe_result_code' => $attempt->safe_result_code,
            'next_retry_at' => $attempt->next_retry_at?->toISOString(),
            'created_at' => $attempt->created_at->toISOString(),
        ])->values()->all();

        return $this->privateJson(['success' => true, 'data' => [
            ...$this->notificationItem($notification),
            'attempts' => $attempts,
        ]]);
    }

    public function retry(Request $request, string $id): JsonResponse
    {
        $notification = NotificationOutbox::query()->findOrFail($id);
        $request->validate(['reason' => ['required', 'string', 'min:1', 'max:1000'], 'confirm' => ['required', 'accepted']]);

        if (! in_array($notification->status, ['retryable_failure', 'permanent_failure'], true)) {
            return $this->error('Only failed notifications can be retried; delivered messages cannot be retried.', 'CONFLICT', 409);
        }

        return $this->error('Retry execution is unavailable until provider configuration, worker execution and delivery controls are verified.', 'SERVICE_UNAVAILABLE', 503);
    }

    public function resend(Request $request, string $id): JsonResponse
    {
        $notification = NotificationOutbox::query()->findOrFail($id);
        $request->validate(['reason' => ['required', 'string', 'min:1', 'max:1000'], 'confirm' => ['required', 'accepted']]);

        if ($notification->status !== 'delivered') {
            return $this->error('Explicit resend is reserved for previously delivered notifications.', 'CONFLICT', 409);
        }

        return $this->error('Resend execution is unavailable until provider configuration, worker execution and delivery controls are verified.', 'SERVICE_UNAVAILABLE', 503);
    }

    public function testSend(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'template_key' => ['required', 'string', 'min:1', 'max:100'],
            'recipient_id' => ['required', 'integer', 'exists:notification_recipients,id'],
            'confirm' => ['required', 'accepted'],
        ]);
        $recipient = NotificationRecipient::query()->findOrFail($validated['recipient_id']);

        if (! $recipient->verified || ! $recipient->enabled) {
            return $this->error('Test delivery requires a verified and enabled administrator-controlled recipient.', 'CONFLICT', 409);
        }

        return $this->error('Test delivery is unavailable until provider configuration, approved templates and worker execution are verified.', 'SERVICE_UNAVAILABLE', 503);
    }

    private function notificationItem(NotificationOutbox $notification): array
    {
        $request = ServiceRequest::withTrashed()->find($notification->aggregate_id);
        abort_unless($request !== null, 404);
        $event = $this->apiEventKey($notification->event_key);
        $template = $notification->template_version_id === null
            ? null
            : NotificationTemplate::query()->find($notification->template_version_id);

        return [
            'id' => (string) $notification->id,
            'event_key' => $event,
            'request_reference' => $request?->request_reference ?? '0000000000000000000000',
            'recipient_masked' => $this->maskEncryptedRecipient($notification->recipient_ref_encrypted),
            'template_key' => $template?->template_key ?? $event,
            'template_version' => $template?->version,
            'provider' => $notification->attempts()->orderByDesc('attempt_number')->value('provider_key'),
            'status' => $notification->status,
            'attempt_count' => (int) ($notification->attempts_count ?? $notification->attempts()->count()),
            'segment_count' => null,
            'cost' => null,
            'created_at' => $notification->created_at->toISOString(),
            'updated_at' => $notification->updated_at->toISOString(),
        ];
    }

    private function recipientItem(NotificationRecipient $recipient): array
    {
        return [
            'id' => (string) $recipient->id,
            'label' => $recipient->label,
            'masked_phone' => $recipient->masked_phone,
            'verified' => (bool) $recipient->verified,
            'verified_at' => $recipient->verified_at?->toISOString(),
            'enabled' => (bool) $recipient->enabled,
            'event_keys' => $recipient->event_keys ?? [],
        ];
    }

    private function apiEventKey(string $eventKey): string
    {
        $mapped = array_search($eventKey, self::EVENT_MAP, true);
        abort_if($mapped === false, 500, 'Unsupported notification event key.');
        return $mapped;
    }

    private function maskEncryptedRecipient(string $encrypted): string
    {
        try {
            return $this->maskPhone(Crypt::decryptString($encrypted));
        } catch (\Throwable) {
            return '***';
        }
    }

    private function maskPhone(string $phone): string
    {
        $digits = preg_replace('/\D+/', '', $phone) ?? '';
        return '***'.substr($digits, -4);
    }

    private function privateJson(array $payload, int $status = 200): JsonResponse
    {
        return response()->json($payload, $status)->header('Cache-Control', 'private, no-store');
    }

    private function error(string $message, string $code, int $status): JsonResponse
    {
        return $this->privateJson(['success' => false, 'message' => $message, 'code' => $code], $status);
    }
}
