<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Domain\Requests\IdempotencyFingerprint;
use App\Domain\Requests\RequestReferenceGenerator;
use App\Enums\RequestStatus;
use App\Models\NotificationOutbox;
use App\Models\RequestStatusHistory;
use App\Models\Service;
use App\Models\ServiceRequest;
use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Throwable;

final class PublicServiceRequestController
{
    public function __construct(private readonly RequestReferenceGenerator $referenceGenerator) {}

    public function store(Request $request): JsonResponse
    {
        $input = $request->json()->all();
        $allowed = ['full_name', 'phone', 'service_id', 'city', 'area', 'address', 'description', 'preferred_contact_time'];
        $unknown = array_values(array_diff(array_keys($input), $allowed));

        if ($unknown !== []) {
            return $this->error('The request contains unsupported fields.', 'VALIDATION_ERROR', 422, [
                'fields' => ['Unsupported fields: '.implode(', ', $unknown)],
            ]);
        }

        $validated = $request->validate([
            'full_name' => ['required', 'string', 'min:1', 'max:255'],
            'phone' => ['required', 'string', 'min:1', 'max:255'],
            'service_id' => ['required', 'integer', 'min:1'],
            'city' => ['required', 'string', 'min:1', 'max:255'],
            'area' => ['required', 'string', 'min:1', 'max:255'],
            'address' => ['nullable', 'string'],
            'description' => ['nullable', 'string'],
            'preferred_contact_time' => ['nullable', 'in:morning,midday,afternoon'],
        ]);

        $idempotencyKey = trim((string) $request->header('Idempotency-Key', ''));
        if (! Str::isUuid($idempotencyKey)) {
            return $this->error('A valid Idempotency-Key UUID is required.', 'VALIDATION_ERROR', 422, [
                'Idempotency-Key' => ['A valid UUID is required.'],
            ]);
        }

        $secret = config('services.idempotency_fingerprint_key');
        if (! is_string($secret) || strlen($secret) < 32) {
            return $this->error('Request intake is temporarily unavailable.', 'SERVICE_UNAVAILABLE', 503);
        }

        $fingerprintVersion = (string) config('services.idempotency_fingerprint_version', 'canonical-v1');
        $fingerprinter = new IdempotencyFingerprint($secret, $fingerprintVersion);
        $normalized = [
            'full_name' => trim($validated['full_name']),
            'phone' => trim($validated['phone']),
            'service_id' => (int) $validated['service_id'],
            'city' => trim($validated['city']),
            'area' => trim($validated['area']),
            'address' => isset($validated['address']) ? trim($validated['address']) : null,
            'description' => isset($validated['description']) ? trim($validated['description']) : null,
            'preferred_contact_time' => $validated['preferred_contact_time'] ?? null,
        ];

        foreach (['full_name', 'phone', 'city', 'area'] as $requiredField) {
            if ($normalized[$requiredField] === '') {
                return $this->error('A required field cannot contain only whitespace.', 'VALIDATION_ERROR', 422, [
                    $requiredField => ['This field is required.'],
                ]);
            }
        }

        $keyHash = $fingerprinter->hashKey($idempotencyKey);
        $payloadFingerprint = $fingerprinter->fingerprint($normalized);
        $existing = ServiceRequest::query()->where('idempotency_key_hash', $keyHash)->first();
        if ($existing !== null) return $this->resolveReplay($existing, $payloadFingerprint);

        $service = Service::query()
            ->whereKey($normalized['service_id'])
            ->where('status', 'published')
            ->where('is_active', true)
            ->first();

        if ($service === null) {
            return $this->error('The selected service is not currently available.', 'VALIDATION_ERROR', 422, [
                'service_id' => ['Select an active and published service.'],
            ]);
        }

        try {
            $record = DB::transaction(function () use ($normalized, $service, $keyHash, $payloadFingerprint, $fingerprintVersion): ServiceRequest {
                $reference = $this->referenceGenerator->generate();
                $record = ServiceRequest::query()->create([
                    'full_name' => $normalized['full_name'],
                    'normalized_phone' => $normalized['phone'],
                    'service_id' => $normalized['service_id'],
                    'service_title_snapshot' => $service->title,
                    'city' => $normalized['city'],
                    'area' => $normalized['area'],
                    'address' => $normalized['address'],
                    'description' => $normalized['description'],
                    'preferred_contact_time' => $normalized['preferred_contact_time'],
                    'request_reference' => $reference,
                    'idempotency_key_hash' => $keyHash,
                    'idempotency_payload_fingerprint' => $payloadFingerprint,
                    'idempotency_fingerprint_version' => $fingerprintVersion,
                    'status' => RequestStatus::New,
                ]);

                RequestStatusHistory::query()->create([
                    'service_request_id' => $record->id,
                    'actor_type' => 'system',
                    'actor_user_id' => null,
                    'actor_label_snapshot' => 'سامانه',
                    'old_status' => null,
                    'new_status' => RequestStatus::New,
                    'note' => null,
                    'created_at' => now(),
                ]);

                NotificationOutbox::query()->create([
                    'event_key' => 'request.accepted.customer',
                    'aggregate_type' => 'service_request',
                    'aggregate_id' => $record->id,
                    'notification_key_hash' => hash('sha256', 'request.accepted.customer|service_request|'.$record->id),
                    'recipient_type' => 'customer',
                    'recipient_ref_encrypted' => Crypt::encryptString($normalized['phone']),
                    'template_version_id' => null,
                    'payload_snapshot_encrypted' => Crypt::encryptString(json_encode([
                        'request_reference' => $reference,
                        'event_key' => 'request.accepted.customer',
                    ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE)),
                    'status' => 'pending',
                    'available_at' => now(),
                ]);

                return $record;
            });
        } catch (QueryException $exception) {
            $raced = ServiceRequest::query()->where('idempotency_key_hash', $keyHash)->first();
            if ($raced !== null) return $this->resolveReplay($raced, $payloadFingerprint);
            throw $exception;
        } catch (Throwable) {
            Log::warning('Public request transaction failed.', ['error_code' => 'REQUEST_TRANSACTION_FAILED']);
            return $this->error('Request intake is temporarily unavailable.', 'SERVICE_UNAVAILABLE', 503);
        }

        return response()->json([
            'success' => true,
            'message' => 'Your request has been received.',
            'data' => [
                'request_reference' => $record->request_reference,
                'status' => $record->status->value,
                'created_at' => $record->created_at->toISOString(),
            ],
        ], 201)->header('Cache-Control', 'private, no-store');
    }

    private function resolveReplay(ServiceRequest $existing, string $fingerprint): JsonResponse
    {
        if (! hash_equals($existing->idempotency_payload_fingerprint, $fingerprint)) {
            return $this->error('The submission key was already used for different request data.', 'IDEMPOTENCY_CONFLICT', 409);
        }

        return response()->json([
            'success' => true,
            'message' => 'This request was already received.',
            'data' => [
                'request_reference' => $existing->request_reference,
                'status' => $existing->status->value,
                'created_at' => $existing->created_at->toISOString(),
            ],
        ], 200)->header('Cache-Control', 'private, no-store');
    }

    private function error(string $message, string $code, int $status, array $errors = []): JsonResponse
    {
        $body = ['success' => false, 'message' => $message, 'code' => $code];
        if ($errors !== []) $body['errors'] = $errors;
        return response()->json($body, $status)->header('Cache-Control', 'private, no-store');
    }
}
