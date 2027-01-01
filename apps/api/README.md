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
- Public and admin service/article/portfolio reads, CRUD and publication lifecycle; service/article category selectors; canonical slug redirects.
- Typed business settings with public visibility allowlist and private cache controls.
- Notification settings/templates/recipients/history administration; recipient data is encrypted at rest and masked in responses. Verification/retry/resend/test-send remain fail-closed; no provider delivery is active.
- Transactional admin mutation audit records route, field names and outcome only, not request payload values.
- Admin CSRF bootstrap, login/logout/session identity endpoints. Login fails closed until an explicit environment rate-limit policy is supplied; credential failures are generic. Production admin auth/session routes also fail closed unless HTTPS APP_URL, secure encrypted database sessions, explicit session lifetime/SameSite, exact HTTPS CORS origins and explicit non-local Sanctum stateful domains are configured.

## Local verification

From this directory:

```bash
composer install
composer test
```

PHP 8.3+ is required. PR #86 exact head `ab7fe13a5f031403a9dcd3722b57fd2440bc2471` passed Backend Quality #52955864571 and Documentation Quality #52955864581. PHP 8.4 and MySQL 8 each passed **68 tests / 2,278 assertions**. The committed `composer.lock` is validated and CI installs from it with `composer install`; `composer audit --locked` found no advisories.

## Deliberate non-claims and gates

- No outbox worker, provider adapter or SMS delivery is implemented; media upload/delivery remains fail-closed. Backup/restore and Production runtime are not verified.
- Outbox records are durable intent only. Provider delivery is not activated; a missing approved template version leaves the item pending.
- Numeric login thresholds are deliberately unset in `.env.example`; sign-in returns 503 until the owner-approved values are configured.
- Host process/filesystem isolation, Node/Passenger/worker feasibility, private storage, legal basis, retention/legal hold, RPO/RTO and restore evidence remain Issue #42 gates.
- Customer request-image attachments, public reference lookup, marketing/bulk SMS and Production deployment remain excluded/prohibited.
