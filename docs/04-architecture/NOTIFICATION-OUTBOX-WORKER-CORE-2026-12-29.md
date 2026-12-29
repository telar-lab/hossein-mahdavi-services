# Notification Outbox Worker Core — 2026-12-29

## Status

Implemented as a provider-neutral worker foundation in Draft PR #89. This is not a live SMS integration and does not authorize delivery.

## Runtime entry point

- Manual command: `php artisan notifications:process-outbox --limit=25`.
- Allowed batch size: 1–100.
- No scheduler or cron registration is present. The target AzarOnline execution model must be verified before scheduling.
- The production provider registry is intentionally empty.
- The production `NotificationDeliveryGuard` intentionally denies all deliveries until the approved consent, privacy/retention and numeric rate-limit controls are implemented and independently reviewed.

## Claim and dispatch gates

An outbox row is eligible only when all gates pass:

1. Notification configuration exists and global delivery is explicitly enabled.
2. A provider key is selected.
3. Connection state is `sandbox_connected` or `production_connected`, with matching environment and a non-empty masked sender line.
4. A provider adapter is registered and declares provider-side idempotency support.
5. The event rule is enabled, approved, and maps to the same template key/provider template ID.
6. The referenced template version is approved.
7. The active delivery guard authorizes the recipient, consent, privacy/retention and numeric rate-limit policy.
8. The provider send uses the immutable `notification_key_hash` as idempotency key.

The default guard returns `DELIVERY_POLICY_NOT_APPROVED`; therefore no real customer or internal notification can be sent in this release.

## Concurrency, retries and recovery

- MySQL uses `FOR UPDATE SKIP LOCKED`; SQLite uses its supported transaction lock behavior in tests.
- Claimed rows receive a five-minute lease.
- Expired leases are recovered to pending and the interrupted attempt is marked retryable with the safe code `LEASE_EXPIRED`.
- Maximum attempts: 3. Backoff: 60, 300 and 900 seconds.
- Provider errors are represented by bounded safe result codes. Raw provider responses, phone numbers and rendered message bodies are never written to logs.
- A provider adapter must guarantee idempotency before it can be registered.

## Current limitations and release gates

- No real provider adapter or credentials exist; provider_key is nullable.
- No SMS consent capture exists in the public request flow. Existing customer outbox payloads do not include an explicit consent record and are denied by the default guard.
- No approved numeric rate-limit policy or production delivery guard exists.
- Provider template approval and sender-line configuration remain unavailable.
- Internal recipient verification and consent controls remain separate approval gates.
- No schedule/cron is registered; host process and cron capabilities remain unverified.
- No real send, test send, deployment or customer data collection occurred.

## Tests

Fake-provider tests cover provider-not-selected, adapter-not-registered, default fail-closed guard, approved test-only dispatch and retry behavior. The fake adapter is test-only; no fake adapter is registered in the production service container. Exact-head CI passed on 54139d5ddcaefb43aab944c10605df537f429e2e: PHP 8.4.29 passed 75 tests / 2,313 assertions; MySQL 8.0.46 passed 74 tests / 2,310 assertions; Documentation Integrity passed.
