# Phase 1 Threat Model — HM-SERVICE-001

**Version:** 0.1.0  
**Status:** Preliminary design assessment; no runtime controls or penetration tests are claimed.  
**Method:** STRIDE-oriented threat enumeration with qualitative impact priority.  
**Related:** Issue #42; PR #85; ADR-0001; Technical Architecture; Authentication and Security; Data Lifecycle and Privacy Controls; API Contract Test Matrix.

## 1. Scope and evidence boundary

This threat model covers the Phase 1 public website, public service-request intake, Laravel API, MySQL data store, single-administrator panel, content/media management, transactional notification outbox/worker, SMS provider integration, CI/CD, shared cPanel hosting and backup/restore.

The approved architecture target is Next.js App Router + TypeScript, Laravel 13/PHP 8.4, MySQL 8 and Laravel Sanctum cookie/session authentication. The actual deployment origin topology, Node.js/Passenger capability, private storage, worker model, provider account/line, backup/restore and runtime controls remain unverified. Treat every mitigation below as a requirement until exact implementation and test evidence exist.

This is not a penetration-test report, formal risk acceptance, legal assessment, or proof that a control is implemented.

## 2. System actors and trust boundaries

### Actors

- Anonymous public visitor submitting a service request or reading published content.
- Single authorized administrator managing requests and public content.
- Application processes: Next.js web layer, Laravel API, scheduled/worker process and MySQL.
- External services: shared AzarOnline cPanel host, GitHub Actions, SMS provider (SMS.ir is preferred first target, not yet activated), and any future approved media/backup service.
- Delivery/operations personnel with limited access to source, deployment and hosting controls.

### Trust boundaries

1. **Internet → public web/API:** all request fields, query parameters, headers, cookies and uploaded content are untrusted.
2. **Browser → admin API:** session cookie and CSRF/origin validation are required; UI hiding is not authorization.
3. **Next.js → Laravel:** origin, proxy and trust configuration remain unverified; never trust client-supplied identity or forwarded headers.
4. **Laravel → MySQL:** enforce least-privilege DB credentials, parameterized ORM operations, transactions and data minimization.
5. **Application → private media:** staged media must remain private; publication-aware delivery is required.
6. **Worker → SMS provider:** credentials are server-side; provider response/report data must be authenticated and sanitized.
7. **CI/CD → hosting:** Dama uses GitHub-hosted ubuntu-24.04 workflows only. Build artifacts and secrets must be controlled; no deployment is authorized by this document.
8. **Dama ↔ Otragh on shared host:** owner confirms the same AzarOnline cPanel account/server. Application-level separation is required, but the effective OS/user/filesystem isolation boundary is not yet proven.
9. **Production → backups:** backups contain data at least as sensitive as their source and can reintroduce deleted records if restore reconciliation is absent.

## 3. Shared-host isolation risk — priority finding

The owner-confirmed shared AzarOnline cPanel account/server is a material cross-project trust boundary. Separate database names, DB users, document roots and environment files are necessary but do not by themselves prove strong isolation if both applications execute under the same Unix/cPanel identity or can read one another's files.

Before Production, obtain non-secret provider/account evidence for:

- Whether Dama and Otragh execute under distinct OS/process identities or equivalent enforced isolation.
- Whether one application's process can read the other application's source, environment files, deployment files, logs or backup files.
- Whether DB users are restricted to only their own databases and grants.
- Whether cron jobs, app manager entries, temporary directories and writable paths are isolated.
- Whether resource limits and process termination are independently enforced.

**Fail-closed rule:** if the provider cannot demonstrate adequate isolation for two applications sharing the same cPanel account identity, do not claim that separate paths/DB users provide tenant isolation. Before Production, require a separately isolated hosting identity/account or another approved deployment boundary, with the owner reviewing any cost/scope impact. Do not copy Otragh secrets, paths, database identifiers, deploy configuration or production data into Dama.

## 4. Threat register

Impact priority is preliminary and qualitative. It is not a likelihood score or formal risk acceptance. All controls are **required / not yet runtime-verified** unless evidence is linked.

| ID | STRIDE / threat | Impact priority | Required controls | Evidence / gate |
|---|---|---|---|---|
| TH-01 | Spoofing: attacker impersonates the administrator through credential theft, weak recovery or session fixation | High | No public signup/default password; secure password hashing; generic login errors; session rotation; HttpOnly/Secure cookies; verified recovery only; optional MFA assessment | AUTH-003–011; actual origin/session tests; recovery channel remains open |
| TH-02 | Tampering: unauthenticated or low-privilege caller changes request/content/notification records through missing object authorization or mass assignment | High | Server-side authorization per resource/action; allowlisted DTOs; immutable history; CSRF; transactional writes; no trust in UI guards | API authorization matrix, IDOR/BOLA tests, CSRF tests; runtime absent |
| TH-03 | Repudiation: administrator disputes a status/content/notification action | Medium | Append-only status history and administrative audit events; actor type/identity snapshot; timestamps; restricted access; tamper-evident storage strategy | Audit schema and runtime append-only/access tests; retention policy open |
| TH-04 | Information disclosure: request PII leaks through public DTOs, cache, logs, search, errors or admin notification screens | High | Field allowlists; private/no-store responses; public-only published content; mask phone destinations; log redaction; generic errors; no raw provider response or request body | PRIV-001, PRIV-008; OpenAPI/static contract exists, runtime absent |
| TH-05 | Denial of service: public request endpoint is spammed or expensive queries exhaust shared-host resources | High | Named rate-limit buckets; honeypot/low-friction bot control; field/body bounds; idempotency; bounded pagination/query allowlists; monitoring and safe 429 | OPS-004/007/008; numeric limits and host capacity open |
| TH-06 | Elevation of privilege / CSRF: attacker induces an authenticated administrator browser to perform a mutation | High | Sanctum cookie session; CSRF on mutations; explicit CORS allowlist; no wildcard credentials; SameSite selected for verified topology; origin and trusted-proxy validation | AUTH-005; exact host/origin topology and runtime tests open |
| TH-07 | Stored/reflected XSS: malicious rich text or pasted HTML executes in administrator or public browser | High | Strict server-side semantic allowlist sanitizer; reject scripts, event handlers, unsafe protocols, SVG/script payloads, arbitrary embeds and raw untrusted HTML; safe rendering | Sanitizer implementation and adversarial test suite absent |
| TH-08 | Media parser compromise or disclosure: spoofed MIME, malformed image, path traversal, oversized body, staged file exposure or orphan deletion | High | Inspect decoded bytes; allowlisted decoders; random storage keys; private-by-default; no client-controlled visibility; published-relation authorization; limits from verified host; safe orphan cleanup; remove sensitive EXIF metadata | Media policy, storage, upload limits and host/proxy evidence open; request attachments excluded |
| TH-09 | Redirect tampering/open redirect/cache poisoning after slug changes | Medium | Same-site relative destinations only; reject external URLs, loops/chains/collisions; atomic redirect persistence with content mutation; revalidate only after commit | Redirect runtime and adversarial tests absent |
| TH-10 | Replay/concurrency: same public request is accepted multiple times or idempotency metadata leaks | High | Unique hashed idempotency key; versioned HMAC payload fingerprint; atomic request/history/outbox transaction; same-key replay/conflict; no key/fingerprint logging; retention-aligned lifetime | REQ-011–014; runtime concurrency tests absent; retention policy open |
| TH-11 | SMS abuse, duplicate send or cost exhaustion through retries, resend, test-send or provider compromise | High | Source-controlled approved templates; verified internal recipients; no arbitrary composer/marketing; unique logical notification key; bounded retries; explicit resend reason; rate limits; global pause; masked destinations; server-side secrets | Notification runtime, provider account/line/templates, worker and numeric limits open |
| TH-12 | Forged delivery state or provider response injection | Medium | No assumed public webhook; scheduled authenticated provider report polling; sanitize provider payloads; deduplicate events; distinguish submitted from delivered; never trust unauthenticated status | SMS.ir account/API/report access and worker tests open |
| TH-13 | Cross-project lateral access between Dama and Otragh on the shared cPanel account | High | Separate DB/user/grants, app paths, environment/secrets, cron/app entries, writable storage and backups; verify process/OS identity isolation; no shared credentials/data | Provider evidence required; fail closed if same identity defeats isolation |
| TH-14 | Secret or supply-chain compromise in GitHub/CI/build/deploy | High | GitHub-hosted ubuntu-24.04 only; pinned actions/dependencies; secret scanning; no production secrets in repo or frontend bundle; least-privilege deployment credentials; artifact provenance | CI policy exists; backend/deploy workflows and secret controls not yet implemented |
| TH-15 | Backup theft, unapproved retention or deletion reversal after restore | High | Restricted/encrypted backups where supported; approved expiry/RPO/RTO; tested restore; deletion reconciliation after restore; provider backup lifecycle evidence | PRIV-006/008; no restore evidence or approved schedule |
| TH-16 | Availability failure from unverified Node/Passenger, 128 MB PHP memory, one-minute cron minimum or no persistent worker | High | Verify actual Node/Passenger; bounded scheduled work; queue leases/timeouts; idempotent jobs; resource/load tests; health monitoring; do not assume daemon workers | Host/runtime and worker feasibility remain unverified |
| TH-17 | Request-reference guessing or disclosure enables unauthorized lookup | Medium | 22-character Base58 CSPRNG reference with at least 128-bit entropy; no public lookup endpoint; reference is never authorization | Contract documented; generation and non-lookup runtime tests absent |
| TH-18 | Account recovery becomes an account-takeover path | High | Do not activate email/SMS reset until a monitored verified channel and secure workflow exist; use controlled owner-operated recovery for initial setup only if documented and tested | Recovery channel and session policy remain open |

## 5. Abuse cases and required fail-safe behavior

- **Public request acceptance:** request, initial status-history event and customer-receipt outbox intent commit atomically. If the database transaction fails, no success is returned and no partial request remains.
- **Notification provider outage:** service request acceptance and status transitions continue; SMS failure is visible separately and never rolls back the business transaction.
- **Worker duplicate execution:** lease expiry, retry and provider timeout must not create blind duplicate sends. Ambiguous provider outcomes require safe reconciliation before retry.
- **Admin disablement:** disabled account immediately loses access and all active sessions are revoked; historical request events remain readable only to authorized active administrators.
- **Media publication:** staged, unattached, draft, inactive or unapproved media is not publicly retrievable. Detaching a gallery relation does not purge a shared file.
- **Data deletion:** no destructive cleanup runs until the approved retention/hold policy exists; restore must not silently reintroduce completed deletions.
- **Shared host compromise:** if cross-project filesystem/process isolation is not demonstrated, Dama Production is blocked regardless of separate database names.

## 6. Required evidence before implementation/release

### Before backend security implementation
- Freeze data classes, DTO minimization, admin authorization matrix, lifecycle invariants and test IDs.
- Choose and document a rich-text sanitizer and supported semantic subset.
- Define media threat boundary and safe decoding strategy; numeric limits remain host-gated.
- Implement security tests alongside each vertical slice, not as a post-launch checklist.

### Before Staging
- Verify actual Node.js/Passenger/Next.js SSR and Laravel runtime behavior.
- Verify Dama/Otragh process and filesystem isolation on the shared account.
- Freeze actual origin/session/cookie/CSRF/CORS/trusted-proxy configuration for the non-production topology.
- Verify private storage, scheduled worker feasibility, upload/proxy limits, secret injection and monitoring.
- Verify provider test credentials and non-production send controls; no live customer messages.

### Before Production
- Approve jurisdiction, lawful basis, privacy notice, retention/deletion/legal hold and provider data terms.
- Approve numeric abuse/session controls based on capacity and risk.
- Complete adversarial XSS, authorization, CSRF, media, idempotency, redirect, SMS abuse and log-redaction tests.
- Demonstrate backup restore, deletion reconciliation, RPO/RTO, incident ownership, monitoring and rollback.
- Complete G4/manual accessibility and client content acceptance.
- Obtain explicit Production authorization and release evidence.

## 7. Current risk disposition

| Risk area | Current disposition |
|---|---|
| Shared cPanel cross-project isolation | OPEN / HIGH — provider evidence required |
| Admin auth/session/origin | OPEN / HIGH — runtime and origin topology unverified |
| Request PII and retention | OPEN / HIGH — data-lifecycle/legal decisions unresolved |
| Rich-text XSS and content media | OPEN / HIGH — sanitizer/media runtime absent |
| SMS delivery/cost/credentials | OPEN / HIGH — account, line, templates and worker absent |
| Backup/restore/deletion consistency | OPEN / HIGH — no restore evidence or approved retention |
| Next.js runtime and worker availability | OPEN / HIGH — Node/Passenger/worker not verified |
| Automated contract/documentation | PARTIAL — documentation/OpenAPI CI only; no backend runtime evidence |
| Manual UX/accessibility acceptance | OPEN — G4 human checks remain |

**Disposition:** This threat model is a preliminary design artifact. It does not claim that mitigations are implemented or tested, does not close Issue #42, and does not authorize backend runtime, hosting changes, provider activation, merge, Staging or Production.


## Article publication integrity threats — Issue #108

- Stale approval replay: technical review records bind to a SHA-256 fingerprint of material content. Material edits reset lifecycle to draft, clear editorial approval and mismatch the persisted revision hash.
- Reviewer impersonation/qualification inflation: the application denies all technical decisions unless a separate eligibility register includes qualification evidence, policy version and explicit owner-approval reference. No administrator role alone grants reviewer eligibility; no reviewer is seeded.
- Editorial/technical role conflation: publish requires both a current qualified technical decision and a separate editorial approval record.
- Legacy bypass and indexing leakage: public list/detail/category and slug redirect target queries require current review + editorial evidence; legacy published rows without those controls remain excluded.
- Audit/privacy: decision notes and qualification evidence are private/no-store and must not be copied into public DTOs or routine logs. Review history is append-only; any revocation is separately timestamped.
