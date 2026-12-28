# Phase 1 Backend Implementation Plan — HM-SERVICE-001

**Status:** Backend implementation in progress on Draft PR #86. The transactional request workflow and admin session foundation are implemented; exact-head CI is green.  
**Architecture authority:** ADR-0001 (Laravel 13, PHP 8.4, MySQL 8, Sanctum, REST /api/v1).  
**Scope authority:** PROJECT_RULES.md v1.1.0 and approved Phase 1 API/OpenAPI contract.

## 1. Implemented slices

1. **Domain foundation:** six canonical request states, owner-authorized transition policy, 128-bit opaque Base58 request reference, versioned HMAC idempotency fingerprint.
2. **Persistence foundation:** Laravel migration/models for administrators and sessions, service categories/services, service requests, immutable status history, notification templates, transactional outbox and delivery-attempt ledger.
3. **Request workflows:** public intake, allowlisted validation, active/published service check, idempotent replay/conflict, atomic request + initial history + encrypted receipt outbox, admin list/detail/history/status and dashboard.
4. **Session foundation:** Sanctum SPA/session middleware, CSRF bootstrap, generic admin login errors, session regeneration/invalidation, active-admin authorization, private/no-store identity responses. Login fails closed while approved numeric rate-limit settings are absent.

## 2. Next implementation slices

5. **Content modules:** services/category CRUD, portfolio, articles, typed settings, publication lifecycle and slug redirects.
6. **Content media:** private staging, server-side content inspection, association/publication rules and safe delivery only after approved host/media limits.
7. **Notifications:** provider-neutral template approval, worker/outbox leasing, attempt/retry state machine, SMS.ir adapter and polling only after client-owned provider credentials/line/sandbox approval.
8. **Operational hardening:** committed composer.lock, security/static analysis, rate-limit policy, retention/legal-hold policy, audit controls, backups/restore, runtime/host isolation and staging evidence.

## 3. Current limits and hard gates

- Exact-head CI is the source of truth. Latest green backend run validates 35 tests / 2,108 assertions on PHP 8.4 and Composer audit for that run; this is not MySQL 8, load, concurrency or Production evidence.
- CI currently resolves Composer constraints per run. A committed, reviewed `composer.lock` and clean `composer install --locked` verification are mandatory before merge/release.
- HMAC key provisioning/rotation, canonical payload version lifecycle, phone normalization contract and numeric abuse thresholds must be finalized before Production.
- Outbox records persist the approved `request.accepted.customer` event intent and encrypted recipient/payload snapshot. No worker/provider send is enabled; `template_version_id` remains null until an approved template version is created.
- Internal staff notifications are not enqueued until staff recipients are verified and enabled. SMS provider credentials, line, template approval and cost controls remain client-owned operational dependencies.
- Privacy/legal retention, legal hold, backup expiry, RPO/RTO, host Node/Passenger/worker capability, and Dama/Otragh process/filesystem isolation remain Issue #42 gates.
- Customer request attachments, public reference lookup, marketing/bulk SMS and Production deployment remain excluded/prohibited.
