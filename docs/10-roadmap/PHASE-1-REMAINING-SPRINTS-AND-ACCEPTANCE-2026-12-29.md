# Phase 1 Remaining Delivery Roadmap, Sprints and Acceptance — 2026-12-29

**Project:** HM-SERVICE-001 — Dama Gostar  
**Status:** Working delivery plan; no release approval  
**Source of truth:** PRD v1.1.0, PROJECT_RULES.md, Issue #42, ADR-0001, OpenAPI 3.1, current PR/handoff evidence  
**Central standard:** Engineering System v1.0.0, immutable approved baseline `66d6cc02784a8145c165dcae26908dd74da2dedc`

## 1. Scope and delivery boundary

Phase 1 remains a Persian RTL responsive public website, one-administrator console, public service-request intake, CMS for services/articles/portfolio/settings, private admin content-media/gallery, and transactional SMS notifications.

Explicit exclusions remain: customer request-image uploads and request-attachment delivery; customer accounts; full CRM; technician dispatch/work orders; appointment scheduling; accounting/inventory/ecommerce/payment; marketing/bulk SMS; inbound SMS; WhatsApp/call ingestion; mobile app; AI/advanced automation; ongoing SEO services and advertising.

No task in this plan authorizes merge, deployment, DNS mutation, Production data migration, public publication, real SMS, or customer intake activation. Those require exact approval under project and company rules.

## 2. Current implementation baseline

| Workstream | Candidate evidence | Current status |
|---|---|---|
| Public website and SEO | PR #79, Web/Browser/Docs exact-head PASS | Implemented candidate |
| Public CMS content | PR #88, services/articles/portfolio reads, redirect handling, sitemap | Implemented candidate; CMS-backed global settings integration passed exact-head Web/Browser/Docs CI |
| Admin console | PR #87, Web/Browser/Docs exact-head PASS | Implemented candidate; tests use API mocks |
| Laravel API/domain | PR #86, PHP 8.4.29 + MySQL 8.0.46, 68 tests / 2,278 assertions | Implemented candidate |
| Notification worker | PR #89, locked Composer dependencies, PHP 8.4.29 + MySQL 8.0.34, 77 tests / 2,324 assertions | Worker core implemented; production delivery fail-closed |
| Admin content media/gallery | Media endpoint intentionally returns 503; no media schema or pipeline | Not implemented; policy/host gates open |
| Privacy/security/runtime | Registers and threat model exist; field encryption, consent, numeric limits, host SSR/isolation and restore not verified | Partial / blocking |
| Release operations | CI evidence exists; no Staging/restore/G4/acceptance | Not release-ready |

## 3. Sprint plan

### Sprint DG-P1-S1 — Public content and business settings

**Goal:** Complete the public CMS read path without exposing unapproved or stale business data.

Tasks:
1. PR #88 global public settings integration for root metadata, header/footer, home, services, contact, request-status and detail-page contact links is implemented and exact-head CI verified; retain the default-off and no-live-API gates.
2. Verify safe URL/phone handling, missing/disabled API behavior and empty states.
3. Reconcile CMS API response types against PR #85 OpenAPI and PR #86 Laravel public endpoints.
4. Keep `PUBLIC_CMS_CONTENT_ENABLED=false` by default; do not activate without content, host and privacy gates.
5. Keep all eight L2 educational articles Pending Technical Review until a named competent reviewer records exact-version findings and the content owner approves the exact final version.
6. Confirm service catalogue, service claims, portfolio evidence/permission and business settings before any public publication.

Acceptance:
- Exact-head Web, Browser and Documentation CI passes.
- No unsafe `tel:`, WhatsApp or external social URL is emitted.
- Disabled/unavailable CMS never exposes stale private or unapproved data.
- Public endpoints expose only published/active/approved fields.
- No content is published merely because CI passes.

### Sprint DG-P1-S2 — Admin content-media and gallery

**Goal:** Implement the separate Phase 1 admin shared-media pipeline; do not create customer request attachments.

Prerequisites:
- Owner-approved byte-size, pixel-dimension, MIME/decoder, request-body and upload-rate limits.
- Verified Dama private storage outside web root, permissions, symlink behavior, non-executable files, quota, backup coverage and Dama/Otragh isolation.
- Verified PHP image library and memory behavior on the actual host.
- Approved scanning or documented quarantine + human-review control; no public delivery when scanning/review is unavailable.
- Approved retention/deletion and backup-expiry rules.

Tasks:
1. Add media metadata schema and explicit state machine: quarantined → scanned_clean → review_approved → published; reject/revoke/delete/scan_unavailable fail closed.
2. Implement authenticated admin upload with content-derived MIME checks, size/dimension checks, safe generated names, checksum, decode/re-encode and metadata stripping.
3. Implement private storage, cleanup/orphan detection and audit records.
4. Implement gallery relation operations and ownership/reference checks.
5. Implement controlled public derivative delivery only when media and parent content are published and approved.
6. Add admin media/gallery UI with keyboard, responsive and screen-reader coverage.
7. Add adversarial tests for malformed/polyglot files, MIME spoofing, oversize/dimensions, path traversal, unauthorized attachment, unpublished parent, revoked media and storage failures.

Acceptance:
- All upload policy values are approved and enforced.
- Private files are never directly web-served.
- Unscanned/unreviewed/revoked media cannot be delivered.
- No request-attachment fields, routes, storage, tests or UI exist.
- Backup/restore and deletion/revocation evidence is recorded.

### Sprint DG-P1-S3 — Privacy, authentication and public-intake controls

**Goal:** Complete secure customer intake and admin session controls without activating collection before policy approval.

Tasks:
1. Approve lawful basis, purpose, Persian privacy notice and data-controller contact.
2. Decide minimal request fields and whether each optional field is necessary.
3. Approve field-level encryption scope, key custody/rotation and restore behavior; implement encrypted casts/queries and blind indexes only where approved.
4. Approve numeric retention for requests, history, sessions, outbox, attempts, logs and backups; implement deletion/anonymization and legal-hold behavior.
5. Approve explicit transactional SMS consent wording, version, timestamp, source, withdrawal and proof record; implement consent storage.
6. Approve numeric public/admin rate limits, anti-bot controls and abuse monitoring; implement and adversarially test.
7. Freeze actual public/admin origins, Sanctum stateful domains, cookie Secure/SameSite/domain, CSRF, CORS, trusted proxies, session expiry/recovery and logout invalidation.
8. Add exact-origin integration tests for browser session/authentication and request submission.
9. Keep request intake default-off until every prerequisite is evidenced.

Acceptance:
- Privacy notice and data lifecycle decisions are approved and versioned.
- Sensitive request identity/contact fields are encrypted at application level with documented key management.
- Rate-limit/session values are numeric, approved and tested.
- Explicit consent is persisted and revocable.
- API and browser tests prove authorization, CSRF/CORS, rate limits, idempotency, privacy and failure behavior.
- No live customer intake is enabled by CI or a code merge.

### Sprint DG-P1-S4 — Transactional SMS provider and worker activation

**Goal:** Complete provider integration in sandbox while keeping real delivery disabled until exact authorization.

Tasks:
1. Verify the client-selected provider's current official API contract (SMS.ir only if the client confirms it), account ownership, commercial plan, sender line, credentials and provider terms, including explicit confirmation of provider-side idempotency support and ambiguous-timeout behavior. The worker contract requires idempotent dispatch; do not assume any provider supports an idempotency key.
2. Confirm Persian template content, provider template IDs, variable restrictions and approval state.
3. Implement the SMS.ir adapter with bounded timeouts, safe error mapping, provider-side idempotency and report polling.
4. Implement verified internal recipient workflow and explicit customer consent mapping.
5. Add sandbox connection checks and test sends only to explicitly verified test recipients after exact approval.
6. Verify Dama-specific cron execution, PHP binary, environment, working directory, output, overlap and schedule behavior on Staging; do not assume persistent workers.
7. Keep provider registry empty and delivery guard deny-all until legal/privacy/rate-limit and provider gates pass.
8. Record retry/reconciliation behavior for ambiguous provider timeouts and provider report polling. If the selected provider cannot guarantee provider-side idempotency, do not register it in the current worker registry; redesign the adapter/worker policy to park ambiguous outcomes for manual reconciliation rather than blind resend.

Acceptance:
- Adapter contract, idempotency, template mapping and failure modes are tested.
- Sandbox evidence identifies exact provider API version and test environment.
- No production credentials are committed or written into Notion/Issues/PRs.
- No real customer SMS is sent without exact human approval.
- Provider activation is separate from code merge.

### Sprint DG-P1-S5 — Runtime, recovery and release acceptance

**Goal:** Prove the approved architecture and operational recovery on the actual Dama host.

Tasks:
1. Verify Node.js/Passenger and Next.js SSR on AzarOnline; if unsupported, stop and request an explicit architecture/hosting decision—do not silently change stack.
2. Prove Dama/Otragh database, app root, filesystem, process, environment, cron and backup isolation without exposing secrets.
3. Verify PHP extensions, MySQL 8.0.34 behavior, disk quota, upload limits and process/memory/time limits.
4. Complete controlled Dama database + private-file backup and restore; record integrity, RPO/RTO and owner.
5. Define Staging, deployment artifact provenance, migration preflight, smoke tests, rollback/forward-fix and monitoring.
6. Complete independent R2 review and manual G4: responsive, keyboard, screen reader, 200% zoom, visual hierarchy, form errors, loading/empty/error states, SEO and content accuracy.
7. Obtain client content approval and formal Phase 1 acceptance.
8. Prepare release candidate with exact SHA, CI evidence, security/dependency status, backup/recovery, rollback, operator, approver and monitoring.
9. Align CI runner execution with the currently approved company policy. Current exact-head evidence was produced on GitHub-hosted runners; the Dual Workstation Engineering Standard PR #45 in engineering-system was closed unmerged and is not an approved policy. If the owner confirms the Mac + MSI self-hosted path, verify Docker/MySQL/Playwright capability and identical exact-SHA suites on both workstations. Do not assume a paid GitHub plan or hosted-runner billing path.
10. Obtain exact Production authorization; domain purchase/DNS/AutoSSL finalization remains deferred to this release stage.

Acceptance:
- Approved architecture runs on the actual target host.
- CI runner policy is approved and exact-SHA Web/Backend/Browser/Docs suites are reproducible on the approved execution fleet; if dual self-hosted Mac/MSI is selected, both machines prove parity.
- Dama/Otragh isolation and restore are evidenced.
- Staging smoke and rollback pass.
- Manual G4 and client acceptance are recorded.
- All release blockers are closed or have an explicitly authorized, time-bounded exception.
- Production is deployed only after exact approval.

## 4. Dependency and task ownership

| Task group | Dependency / decision owner | Engineering execution |
|---|---|---|
| Public business data and content | Client/content owner (identity to verify in signed agreement) | Product + frontend |
| L2 article technical review | Qualified human reviewer; not yet named | Content/editorial team |
| Media policy and host storage | Client/host operator + security owner | Backend + DevOps |
| Privacy/legal/retention/consent | Client/data controller + qualified legal reviewer | Product + security/backend |
| Session/rate-limit values | Owner + security/host capacity evidence | Backend + frontend |
| SMS account/line/templates | Client-owned provider account and approval | Backend + operations |
| Host SSR/isolation/restore | AzarOnline evidence + operations owner | DevOps/SRE |
| G4/client acceptance | Authorized client approver | QA + product |

Do not invent assignees or dates where the project record has no confirmed role/availability.

## 5. Release blockers that cannot be closed by engineering inference

- Client/legal approval of lawful basis, privacy notice, retention/deletion, consent and processor terms.
- Named qualified technical reviewer and exact-version approval for L2 articles.
- Approved numeric media and rate-limit policy.
- AzarOnline Node/Passenger/SSR, private storage, cron, restore and Dama/Otragh isolation evidence.
- Client-owned SMS.ir account, sender line, plan, templates and credentials.
- Independent review, manual G4 and client acceptance.
- Exact Production deployment, DNS and public activation authorization.

## 6. Progress measurement

The final progress report must distinguish:
- **Implementation progress:** requirements implemented in code and verified in CI, with denominator stated.
- **Release readiness:** host, legal, privacy, security, provider, backup, Staging, G4 and client acceptance gates.
- **External decisions:** tasks blocked on client/provider/host/legal evidence.

A green mock-based CI suite is not proof of live backend/provider integration. A documented policy is not technical enforcement. A merged PR is not deployment or client acceptance.

### Current weighted implementation estimate

The product-code denominator is 80 points; the remaining 20 points are excluded from this percentage because they are host/legal/provider/release activation and acceptance gates, not implementation code.

| Product-code workstream | Weight | Estimated implementation | Weighted contribution |
|---|---:|---:|---:|
| Public website, CMS and global settings | 20 | 90% | 18.0 |
| Admin console and CMS workflows | 15 | 90% | 13.5 |
| Laravel API and request domain | 25 | 85% | 21.25 |
| Notification worker foundation | 10 | 70% | 7.0 |
| Admin content-media and gallery | 10 | 10% | 1.0 |
| **Total** | **80** |  | **60.75 / 80 = 75.9%** |

Rounded product-code implementation estimate: **76%**. The estimates are engineering judgement based on verified candidate scope, not a LOC/test-count ratio. They will be revised after exact-head CI and acceptance evidence. The 20 excluded points are not silently treated as complete: they remain explicit release blockers in Sprints S2–S5. Release readiness is therefore **BLOCKED**, not 76%.


## Final report link

The full current checkpoint and exact candidate evidence are in docs/10-roadmap/FINAL-CONTINUATION-REPORT-2026-12-29.md. This roadmap remains the detailed sprint/acceptance source of truth.
