# Dama Gostar API

Laravel 13 / PHP 8.3+ API package for HM-SERVICE-001. The approved architecture remains a modular monolith with Next.js as the frontend, Laravel as the API authority, MySQL 8 as the relational store, and Sanctum browser-session authentication.

## Implemented source slices

- Canonical six-state request enum and owner-authorized transition graph; completed/cancelled are terminal.
- 128-bit cryptographically random, fixed-width 22-character Base58 request reference generator.
- Versioned HMAC-SHA-256 payload fingerprint and SHA-256 digest of the Idempotency-Key; raw keys and secrets are never persisted.
- Laravel 13 application bootstrap, Sanctum session middleware, active-admin authorization, explicit CORS/session/security configuration.
- MySQL-compatible migrations/models for administrators and sessions, service categories/services, service requests, immutable status history, notification templates, transactional outbox and delivery-attempt ledger.
- Public request intake with allowlisted validation, active/published service check, idempotent replay/conflict behavior. Request, initial history and encrypted customer-receipt outbox intent are written in one transaction.
- Admin request list/detail/history, status transition and dashboard endpoints. Status writes use row locking and atomic history; private responses are no-store.
- Admin CSRF bootstrap, login/logout/session identity endpoints. Login fails closed until an explicit environment rate-limit policy is supplied; credential failures are generic.

## Local verification

From this directory:

```bash
composer install
composer test
```

PHP 8.3+ is required. Latest exact-head CI: 35 tests / 2,108 assertions passed on PHP 8.4; Composer audit reported no security advisories for the resolved CI dependency set. CI currently resolves Composer constraints per run. A committed, reviewed `composer.lock` and clean `composer install --locked` verification remain mandatory before merge/release.

## Deliberate non-claims and gates

- No worker, provider adapter, SMS delivery, template approval UI, content CRUD, media upload/delivery, backup/restore or Production runtime is implemented yet.
- Outbox records are durable intent only. Provider delivery is not activated; a missing approved template version leaves the item pending.
- Numeric login thresholds are deliberately unset in `.env.example`; sign-in returns 503 until the owner-approved values are configured.
- Host process/filesystem isolation, Node/Passenger/worker feasibility, private storage, legal basis, retention/legal hold, RPO/RTO and restore evidence remain Issue #42 gates.
- Customer request-image attachments, public reference lookup, marketing/bulk SMS and Production deployment remain excluded/prohibited.
