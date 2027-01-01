# Authentication and Security Specification — HM-SERVICE-001

**Version:** 1.0.0 — reconciled baseline  
**Status:** Security baseline; implementation details depend on final host/origin architecture.

## 1. Scope and roles

Phase 1 has one Administrator account for Hossein. Public visitors do not authenticate and do not have customer accounts. No public registration. Future roles may be added only through separately scoped work.

## 2. Administrator account lifecycle

Create the first administrator through a secure deployment command or controlled administrative process. Do not expose public signup and do not ship a fixed default password. Require a strong unique password. Account recovery must use a secure verified process; never reveal whether an account identifier exists.

Optional MFA is strongly recommended for the administrator and should be assessed before Production.

## 3. Session authentication

Preferred integration: Laravel Sanctum SPA/session authentication, pending final origin/host design.

Cookies:
- HttpOnly
- Secure in Production
- SameSite chosen for the actual origin topology
- Narrowest appropriate domain/path
- Server-side session invalidation on logout
- Session ID rotation after authentication to prevent fixation

Define idle and absolute session expiry. Disabled accounts must lose access and all active sessions must be revoked. Password changes should revoke other sessions. Never store privileged session tokens in localStorage.

### 3.1 Machine-readable browser-session contract — 2026-12-27

The Phase 1 OpenAPI contract specifies:
- CSRF bootstrap at `GET /api/v1/auth/csrf-cookie` (204, no body); this initializes the framework-managed browser CSRF/session context but does not authenticate.
- Login at `POST /api/v1/auth/admin/login` with `identifier` (configured email or phone) and password, plus CSRF header. Invalid credentials return a generic 401 and never reveal whether the identifier exists. Successful login rotates the server-side session and establishes the HttpOnly cookie session.
- Current identity at `GET /api/v1/auth/me`, returning only internal decimal-string id, name, email and the single Phase 1 admin role; response is private/no-store.
- Logout at `POST /api/v1/auth/logout`, requiring session + CSRF and invalidating the server-side session with 204/no body.

No bearer token, session secret or password hash is returned. Cookie names and attributes, Secure/SameSite/domain settings, stateful domains, CORS allowlist and trusted-proxy configuration are not frozen until the actual deployment origins and host are verified. Numeric login thresholds, idle/absolute session expiry and recovery channel remain unresolved security gates; proposed historical numeric values are not production defaults. OpenAPI coverage does not validate runtime Sanctum, browser cookie, CSRF, CORS or session behavior.

## 4. Passwords and login protection

Use Argon2id or a supported secure password hash. Enforce a strong minimum length (proposed 12 characters) and reject common/compromised passwords where feasible. Rate-limit login by identifier and IP. A proposed initial threshold is 5 failures per 15 minutes, tuned to reduce brute force without enabling easy denial of service through account lockout.

Use generic login errors and avoid account enumeration.

## 5. Authorization

Protect admin routes and every admin API endpoint server-side. Frontend route guards are only UX controls. Test direct object references and cross-record access to prevent IDOR/BOLA. Return 401 for unauthenticated and 403 for authenticated but unauthorized users.

## 6. CSRF, CORS, and origins

Cookie-authenticated state-changing requests require CSRF protection. CORS must use an explicit origin allowlist; never combine wildcard origins with credentials. Define local, staging, and production origins and Sanctum stateful domains explicitly. Validate proxy headers and trusted proxy configuration; do not trust spoofable client IP headers.

## 7. Input and output

Validate all input server-side. Use parameterized ORM/query operations. Escape output by default. If rich text is allowed, sanitize against a strict HTML allowlist. Prevent SQL injection, XSS, mass assignment, unsafe redirects, and path traversal.

## 8. File and media security

### 8.1 Customer request attachments — excluded from Phase 1

Customer image uploads are **excluded from Phase 1**. The public request form/API has no attachment control, field, endpoint, table, storage object or migration. A future formal scope/phase change would require verified host/private-storage evidence before defining a separate contract. Until such a future change is authorized:
- Do not accept attachment fields in public request submission.
- Do not create request-attachment tables, migrations, upload endpoints, storage objects or UI upload controls.
- Do not expose provisional file formats, per-file limits or image counts as product promises.

If request attachments are considered in a future phase, define a separate request-scoped private-media contract. Verify reverse-proxy, PHP and total-body limits and private storage first. Every read must enforce authorization for the owning request; private objects must never receive public URLs. Define MIME/signature validation, size/count limits, random names, retention, deletion, orphan cleanup and backup expiry before implementation.

### 8.2 Administrator content media — separate capability

Content media for approved services, portfolio entries, articles and settings is a distinct admin operation, not a request attachment. It remains subject to the approved media-operation inventory and the unresolved MIME, size, storage, staging, publication-association, retention and host-capability decisions. A media visibility flag alone is not authorization. Public delivery must be relation/publication-aware; draft or unattached staged media must not be exposed. Do not reuse a content-media endpoint for private request attachments.

## 9. Abuse controls

Apply rate limits, honeypot or equivalent low-friction anti-bot controls, duplicate/retry protection, field length limits, and monitoring. CAPTCHA may be introduced only if abuse warrants it and must remain accessible. Numeric thresholds and retry behavior must be frozen in the security/API contract; the previously suggested five-failures-per-fifteen-minutes login threshold is a proposal, not an approved production value.

## 10. Privacy and logging

Collect only data required for service follow-up. Define request retention/deletion/anonymization, legal-hold behavior, backup expiry and audit-log retention before Production. Separate:
- Application logs
- Security event logs
- Administrative audit logs

Do not log passwords, tokens, full session cookies, raw Idempotency-Key values, HMAC secrets, idempotency payload fingerprints, full request bodies or unnecessary personal data. Treat the HMAC fingerprint as sensitive pseudonymous data. Restrict log access and define retention. Protect audit history against casual alteration.

## 11. Transport and headers

HTTPS is mandatory in Production. Configure appropriate HSTS, Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, and frame-embedding protection after testing compatibility. Hide server/runtime details where practical.

## 12. Secrets and dependencies

No credentials, API keys, production exports, or private customer data in Git. Use environment variables and protected deployment secrets. Keep dependency versions reviewed and patched. CI should scan dependencies and block unresolved critical vulnerabilities unless a documented exception is approved.

## 13. Backup and recovery

Backups must be access-controlled and encrypted where supported. Define backup frequency, retention, recovery point objective (RPO), recovery time objective (RTO), offsite copy where feasible, and a restore runbook. Test restore before Production acceptance. RPO/RTO, backup expiry and incident ownership require owner/host evidence; do not invent targets.

## 14. Incident response

Define severity levels, containment steps, credential/session revocation, evidence preservation, recovery, and client notification responsibilities before go-live. Security incidents must be recorded and reviewed.

## 15. Security acceptance

- HTTPS and security headers verified.
- No public registration or default credentials.
- Login/session/CSRF/CORS behavior tested against the actual origin topology.
- All admin API actions enforce server authorization.
- IDOR/BOLA tests cover private request data and any approved private attachments.
- Content-media publication/delivery boundaries and any approved private-media delivery are tested.
- Rate limits and abuse controls verified against approved numeric policy.
- Secrets absent from repository/build/logs.
- Backup restore procedure tested.
- Retention, deletion/anonymization and incident responsibilities approved and implemented.
- Critical dependency/security findings resolved or formally accepted.

## 16. Contract alignment checkpoint — 2026-12-27

This section is aligned with Issue #42 and PR #82 head `acc8d86247dea02b8686b294ab2dcf28d0fec18e`:
- Customer request-image attachments are excluded from Phase 1; historical formats/limits are not approved and no request-upload capability is authorized.
- Admin content media remains a separate capability with its own operation, visibility and publication rules; it is not a request attachment.
- Preferred contact remains an optional Select, with option values and persisted representation unresolved.
- Sanctum origin/session/CSRF/CORS/cookie/trusted-proxy settings remain dependent on verified domain and host topology.
- Numeric rate limits, recovery channel, retention/deletion/anonymization, backup/log retention, RPO/RTO and incident ownership remain open decisions/evidence.
- This document is a security baseline, not a frozen security configuration, runtime proof, implementation authorization or Production approval. Issue #42 remains OPEN/BLOCKING.


## 17. Transactional SMS and notification security

The provider-neutral notification architecture is defined in docs/04-architecture/PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md.

- Provider API credentials and webhook secrets are server-side secrets only; never put them in the frontend, database plaintext, source control, Notion, support screenshots, logs or API responses.
- Use least-privilege provider scopes for sending, template reads and reporting where supported. Rotate/revoke credentials and audit configuration changes.
- Verify provider callbacks using the provider's documented signature/authentication mechanism, timestamp/replay window and event deduplication. IP allowlisting is defense-in-depth only when provider ranges are documented and maintained.
- Never trust an unauthenticated callback to mark a message delivered. Map provider states conservatively; acknowledgement means submitted, not delivered.
- Mask destination numbers in admin lists; restrict full destination access to the minimum operational role. Do not log full phone numbers, rendered SMS bodies, request payloads, template variables containing PII, provider tokens or raw callback bodies.
- Minimize and encrypt recipient/payload snapshots where supported. Do not persist rendered SMS bodies by default. Apply request deletion/anonymization and retention policy consistently to notification metadata, provider receipts and backups.
- Transactional service notices and marketing are separate purposes. Phase 1 has no marketing/bulk send operation; never infer marketing consent from the service-request phone field.
- Rate-limit admin test/retry/resend actions and provider webhook processing. Use an outbox, unique logical notification keys, bounded retries and safe reconciliation to prevent duplicate sends and SMS cost abuse.
- SMS failure must not block request acceptance or mutate the service-request lifecycle. Show notification state separately in the admin UI.
- Provide a global provider pause switch and alert on queue backlog, repeated failure, abnormal volume and low balance. Do not send provider-failure alerts through the same failing channel by default.


## 18. Owner-delegated Phase 1 security/product decisions — 2026-12-27

The owner delegated product/technical decisions. The following product defaults are resolved: request-reference disclosure to the submitting customer in the accepted response/success screen/receipt SMS (no public lookup); fixed callback-time enum windows 08:00–12:00, 12:00–16:00 and 16:00–20:00 Asia/Tehran; approved status transition graph with terminal completed/cancelled and no reopen; transactional SMS notices as specified in the notification architecture. These do not resolve jurisdiction-specific legal basis/telecom rules, data retention, provider account/line, host/worker capability, auth origin topology, numeric rate limits, backup/RPO/RTO or incident ownership. Those remain evidence gates before Production, not routine client preference questions.


## 12. Content API and shared-media security reconciliation — 2026-12-27

All administrator content mutations are protected by the cookie session and CSRF header; object reads and writes must still enforce server-side resource authorization. Public endpoints return only published/eligible resources. Draft, inactive, archived, staged or unapproved media/content must not be publicly retrievable. Public DTOs omit internal database IDs, uploader identities, storage paths, private URLs, verification metadata and secret fields.

Rich-text service descriptions and article content require strict server-side sanitization: semantic headings/paragraphs/lists/links/blockquote and supported tables/media only; reject scripts, inline event handlers, unsafe protocols, arbitrary iframes/embeds and raw untrusted HTML. Runtime tests must include stored and reflected XSS payloads, malformed nesting, URL protocol bypasses, SVG/script payloads, pasted HTML and sanitizer round-trip behavior.

Shared content-media upload at POST /api/v1/admin/media is authenticated + CSRF-protected and private by default. Server must inspect actual decoded content, generate random storage names and return safe metadata only. Client cannot set visibility. Media relation writes validate content-media class, compatibility and authorization transactionally. Public eligibility is derived from an approved published content relation. Gallery detach never deletes a shared file.

No customer request-image uploads, request attachment table/route/storage/UI or private attachment read operation exists in Phase 1. MIME allowlist, byte/dimension/body limits, storage provider, cleanup/retention, CDN/public URL policy and malware/decoder processing require approved media policy and verified host/proxy/PHP evidence. No numeric upload limit is assumed.

Published slug changes persist redirect records in the same DB transaction as content changes. Reject collisions, self-loops and prohibited cycles/chains. Next.js resolves same-site paths; no external destination or manual redirect CRUD is permitted. Cache revalidation happens after commit.

These are security contract requirements, not implemented middleware, sanitizer, storage, redirect runtime or browser evidence.


## 19. Data lifecycle and privacy control matrix — 2026-12-28

The detailed Phase 1 inventory, purpose limitations, data classification, retention/deletion matrix, legal-hold controls, backup/restore deletion consistency, controller/legal evidence checklist and PRIV test gates are maintained in [Data Lifecycle and Privacy Controls](./DATA-LIFECYCLE-AND-PRIVACY-CONTROLS.md). That document is an engineering control design only; it does not assert a lawful basis, applicable jurisdiction, privacy notice approval or retention duration. No destructive retention/deletion scheduler may be implemented until the corresponding values and triggers are approved. Issue #42 remains OPEN/BLOCKING.


## 20. Phase 1 threat model — 2026-12-28

The preliminary STRIDE-oriented threat register is maintained in [Phase 1 Threat Model](./PHASE-1-THREAT-MODEL.md). It covers public intake, admin session/CSRF/authorization, PII/logging, rich-text XSS, content-media, redirects, idempotency, SMS abuse/provider reports, CI/supply chain, backups, runtime availability and the owner-confirmed shared cPanel boundary between Dama and Otragh.

**Priority finding:** separate database names/users and document roots do not by themselves prove cross-project isolation if both apps execute under the same Unix/cPanel identity. Obtain non-secret evidence of process/filesystem/DB/cron isolation before Production. If adequate isolation cannot be demonstrated, fail closed and require another approved hosting boundary before Production. This is a risk gate, not a claim that the current host is compromised or that isolation has been verified.


## Production administrator session configuration gate — 2027-01-01

The API now applies a fail-closed guard to administrator CSRF bootstrap, login, logout, identity and protected admin routes. In Production these routes return a generic 503 until all of the following are explicitly configured and valid:

- APP_KEY is present, APP_DEBUG is false, and APP_URL is HTTPS.
- SESSION_DRIVER is database; SESSION_ENCRYPT and SESSION_SECURE_COOKIE are true.
- SESSION_SAME_SITE is explicitly one of lax, strict or none; SESSION_LIFETIME is explicitly a positive integer.
- CORS_ALLOWED_ORIGINS is an explicit list of exact HTTPS origins; wildcard origins, credentials and path-bearing origins are rejected.
- SANCTUM_STATEFUL_DOMAINS is explicitly supplied with exact non-local hostnames; wildcard and localhost entries are rejected.

The guard does not choose the actual origin/domain, SameSite mode or session lifetime. Those values depend on the verified frontend/backend deployment topology and owner-approved session policy; unset values keep Production administrator authentication unavailable. Non-Production development/test flows are unchanged. This source guard is not evidence that the actual AzarOnline host has been configured or verified; Issue #42 remains open until deployment evidence exists.
