# Phase 1 Backend Implementation Plan — HM-SERVICE-001

**Status:** Backend Phase 1 implementation is substantially implemented on Draft PR #86; exact-head PHP 8.4, SQLite and MySQL 8 CI are green.  
**Architecture authority:** ADR-0001 (Laravel 13, PHP 8.4, MySQL 8, Sanctum, REST /api/v1).  
**Scope authority:** PROJECT_RULES.md v1.1.0 and approved Phase 1 API/OpenAPI contract.

## 1. Implemented slices

1. **Domain foundation:** six canonical request states, owner-authorized transition policy, 128-bit opaque Base58 request reference, versioned HMAC idempotency fingerprint.
2. **Persistence foundation:** Laravel migration/models for administrators and sessions, service categories/services, service requests, immutable status history, notification templates, transactional outbox and delivery-attempt ledger.
3. **Request workflows:** public intake, allowlisted validation, active/published service check, idempotent replay/conflict, atomic request + initial history + encrypted receipt outbox, admin list/detail/history/status and dashboard.
4. **Session foundation:** Sanctum SPA/session middleware, CSRF bootstrap, generic admin login errors, session regeneration/invalidation, active-admin authorization, private/no-store identity responses. Login fails closed while approved numeric rate-limit settings are absent.

## 2. Next implementation slices

5. **Content modules — implemented:** service/category reads and service CRUD/lifecycle; article and portfolio CRUD/publication lifecycle; canonical slug redirects; typed settings with public visibility allowlist. Admin endpoints are backed by Laravel persistence and feature tests.
6. **Content media — gated:** upload and gallery mutations deliberately fail closed (503). Private staging, MIME/size/dimension policy, server-side content inspection and safe delivery require owner-approved policy and verified private storage/host limits.
7. **Notifications — admin controls implemented, delivery gated:** notification settings/templates/recipients/history and masked recipient views exist; recipient verification, retry, resend and test-send fail closed. Outbox intent is transactional and encrypted; worker leasing, provider adapter, SMS.ir credentials/line/template approval and actual delivery remain unimplemented/unapproved.
8. **Operational hardening:** reviewed committed composer.lock/locked install, security/static analysis, approved rate-limit policy, retention/legal-hold policy, backups/restore, runtime/host isolation and staging evidence.

## 3. Current limits and hard gates

- Exact-head CI is the source of truth. PR #86 head `201dd71acbb3537d918401270109b6179837dd47`: Backend Quality #52470912867 and Documentation Quality #52470912805 succeeded. PHP 8.4 suite: 67 tests / 2,272 assertions passed against both SQLite and MySQL 8.0 service container; Composer audit found no advisories for the resolved CI dependency set. This is not host-specific, production-load, concurrency, backup/restore or Production evidence.
- CI currently resolves Composer constraints per run. A committed, reviewed `composer.lock` and clean `composer install --locked` verification are mandatory before merge/release.
- HMAC key provisioning/rotation, canonical payload version lifecycle, phone normalization contract and numeric abuse thresholds must be finalized before Production.
- Outbox records persist the approved `request.accepted.customer` event intent and encrypted recipient/payload snapshot. No worker/provider send is enabled; `template_version_id` remains null until an approved template version is created.
- Internal staff notifications are not enqueued until staff recipients are verified and enabled. SMS provider credentials, line, template approval and cost controls remain client-owned operational dependencies.
- Privacy/legal retention, legal hold, backup expiry, RPO/RTO, host Node/Passenger/worker capability, and Dama/Otragh process/filesystem isolation remain Issue #42 gates.
- Customer request attachments, public reference lookup, marketing/bulk SMS and Production deployment remain excluded/prohibited.


## 9. Article technical-review gate — Issue #108 (implementation candidate)

The article publication workflow now includes a fail-closed technical-review eligibility register, append-only revision-bound review history, separate editorial approval and publish guard. Reviewer decisions are permitted only when a reviewer eligibility row includes qualification/evidence, policy version and owner-approval reference. No reviewer is preconfigured. Material edits reset the article to draft and invalidate the previous revision hash and editorial approval. Public API listing, detail, category and redirect target queries exclude legacy/unapproved articles without a current matching technical review and editorial approval.

The implementation candidate is on Draft PR #TBD, stacked on PR #86. CI and independent review are required before this slice can be considered accepted. The eight existing educational articles remain non-public. This work does not enable the public CMS or close Issue #42.
