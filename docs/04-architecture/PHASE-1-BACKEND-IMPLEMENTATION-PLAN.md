# Phase 1 Backend Implementation Plan — HM-SERVICE-001

**Status:** Implementation started; first request-domain slice committed on an isolated feature branch.  
**Architecture authority:** ADR-0001 (Laravel 13, PHP 8.4, MySQL 8, Sanctum, REST /api/v1).  
**Scope authority:** PROJECT_RULES.md v1.1.0 and approved Phase 1 API/OpenAPI contract.

## 1. Delivery sequence

1. **Domain foundation:** canonical request status enum, transition policy, opaque request reference, versioned HMAC idempotency fingerprint.
2. **Persistence foundation:** administrator, service/category, service-request, immutable history, and notification-outbox migrations/models.
3. **Request workflows:** public intake with atomic request/history/outbox, replay/conflict handling, admin list/detail/history/status and dashboard.
4. **Authentication/security:** Sanctum SPA sessions, CSRF, admin-only authorization, account deactivation/session revocation, generic login errors.
5. **Content modules:** services, portfolio, articles, categories, typed settings, publication lifecycle and slug redirects.
6. **Content media:** private staging, server-side content inspection, association/publication rules and safe delivery only after approved host/media limits.
7. **Notifications:** provider-neutral outbox/worker/attempt model, SMS.ir adapter and polling only after client-owned provider credentials/line/sandbox approval.
8. **Operational hardening:** rate-limit values, retention/legal-hold policy, audit controls, backups/restore, runtime/host isolation and staging evidence.

## 2. First source slice

The request-domain foundation is in `apps/api`:

- `RequestStatus`: canonical six wire/database states.
- `RequestTransitionPolicy`: exact owner-authorized transition graph; completed/cancelled terminal; no-op and reopen rejected.
- `RequestReferenceGenerator`: 16 cryptographically random bytes represented as a fixed-width 22-character Base58 string. The value is not authorization.
- `IdempotencyFingerprint`: SHA-256 key digest and canonicalized HMAC-SHA-256 request fingerprint with explicit version. Raw idempotency keys and HMAC secrets are not stored.

## 3. Current limits and hard gates

- The current slice is domain-only: no HTTP endpoint, migration, transaction, model, session, worker or provider delivery is claimed.
- CI currently resolves Composer constraints to execute tests. A committed, reviewed `composer.lock` and clean `composer install --locked` verification are mandatory before this package can be merged or released.
- HMAC key provisioning/rotation, canonical payload version lifecycle, phone normalization contract and numeric abuse thresholds must be finalized before Production.
- Privacy/legal retention, legal hold, backup expiry, RPO/RTO, host Node/Passenger/worker capability, and Dama/Otragh process/filesystem isolation remain Issue #42 gates.
- Customer request attachments, public reference lookup, marketing/bulk SMS and Production deployment remain excluded/prohibited.
