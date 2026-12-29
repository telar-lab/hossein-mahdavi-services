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
- Admin CSRF bootstrap, login/logout/session identity endpoints. Login fails closed until an explicit environment rate-limit policy is supplied; credential failures are generic.
- Interactive first-administrator provisioning via `php artisan admin:create-first`. It is non-production only and disabled unless `ADMIN_BOOTSTRAP_ENABLED=true` is explicitly set. It refuses to run in Production even if the flag is accidentally enabled, refuses to run when an administrator already exists, accepts exactly one unique email/phone identifier, reads and confirms the password without echo, and requires at least 12 characters and rejects whitespace-only input. Disable the flag immediately after a successful one-time bootstrap. This command does not create an account unless an operator deliberately runs it against a configured database.

## First administrator bootstrap

Only run this on the intended, verified non-production database after the Laravel runtime, session policy and approved login-rate-limit settings are configured.

1. Temporarily set `ADMIN_BOOTSTRAP_ENABLED=true` in the protected environment for the intended API deployment.
2. Run `php artisan admin:create-first` from `apps/api` using an authorized server-side console.
3. Enter a display name and exactly one login identifier (email or phone). Enter the password only at the hidden interactive prompt and confirm it.
4. Verify the command reports success; it never prints the password.
5. Immediately set `ADMIN_BOOTSTRAP_ENABLED=false` and refresh the application's configuration cache using the host's approved deployment procedure.
6. Verify login only through the approved non-production frontend/API origin. Never reuse the test password in Production.

The command does not reset or replace an existing administrator, and it does not expose a public registration route. MySQL serializes the first-admin precondition with a named database lock; the command rechecks the precondition inside its transaction before inserting.

## Local verification

From this directory:

```bash
composer install
composer test
```

PHP 8.3+ is required. Exact-head PR #86 CI at `201dd71acbb3537d918401270109b6179837dd47`: **67 tests / 2,272 assertions passed** on PHP 8.4 against both SQLite and MySQL 8.0; Composer audit reported no security advisories for the resolved CI dependency set. CI currently resolves Composer constraints per run. A committed, reviewed `composer.lock` and clean `composer install --locked` verification remain mandatory before merge/release.

## Deliberate non-claims and gates

- No outbox worker, provider adapter or SMS delivery is implemented; media upload/delivery remains fail-closed. Backup/restore and Production runtime are not verified.
- Outbox records are durable intent only. Provider delivery is not activated; a missing approved template version leaves the item pending.
- Numeric login thresholds are deliberately unset in `.env.example`; sign-in returns 503 until the owner-approved values are configured.
- The Vercel Preview is not a Laravel Staging environment. No backend origin or account credentials are configured there; this bootstrap command has not been run against any live database.
- Host process/filesystem isolation, Node/Passenger/worker feasibility, private storage, legal basis, retention/legal hold, RPO/RTO and restore evidence remain Issue #42 gates.
- Customer request-image attachments, public reference lookup, marketing/bulk SMS and Production deployment remain excluded/prohibited.
