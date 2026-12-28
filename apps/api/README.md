# Dama Gostar API

Laravel 13 / PHP 8.3+ API package for HM-SERVICE-001. The approved architecture remains a modular monolith with Next.js as the frontend, Laravel as the API authority, MySQL 8 as the relational store, and Sanctum browser-session authentication.

## Current implementation slice

The first source slice establishes framework-independent request-domain primitives:

- Canonical request status enum and owner-authorized transition graph.
- Fixed-width 22-character Base58 opaque request reference generator from 128 random bits.
- Versioned HMAC-SHA-256 payload fingerprinting and SHA-256 idempotency-key hashing.
- Unit tests for allowed/forbidden transitions, terminal states, reference format/uniqueness, canonicalization, and key separation.

These are domain primitives only. They do not yet provide HTTP endpoints, database transactions, migrations, Sanctum runtime, queue workers, SMS delivery, or Production readiness.

## Local verification

From this directory:

```bash
composer install
composer test
```

PHP 8.3+ is required. CI currently resolves the declared Composer constraints to execute the initial tests. A committed, reviewed `composer.lock` and clean `composer install --locked` verification are mandatory before this package can be merged or released; CI dependency resolution is not a substitute for a lockfile.

## Security boundaries

- Never commit environment files, credentials, provider tokens, private data, or production exports.
- The request reference is not authorization and no public lookup operation is permitted.
- Never store the raw Idempotency-Key or HMAC secret.
- Customer request-image attachments remain excluded from Phase 1.
- Request creation, initial history, and notification outbox intent must later be committed atomically.
- Retention/deletion automation, provider activation, and production session/origin settings remain blocked by Issue #42 evidence gates.
