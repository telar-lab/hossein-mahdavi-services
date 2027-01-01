## AUTHORITATIVE PROJECT CHECKPOINT — 2026-12-31 (latest detached candidate)

**Current pushed branch:** `feat/109-admin-request-detail-history-filters`  
**Exact pushed HEAD:** `4e2d32d1da4d9693e1ad59e0453392537f95b293`  
**PR #110:** OPEN / DRAFT / UNMERGED; base `fix/94-admin-module-heading-regressions`.  
**Sprint #94:** OPEN / NOT ACCEPTED.  
**Latest detached candidate:** `d3f11774b081063e713fcb88f1d38357f0b229aa` (parent `ecc919f8727e3f1eee26dceaadf438ac9028422c`); NOT pushed.  
**No merge, Preview/Production deployment, DNS/domain/alias change, host mutation or operational activation occurred.**

### Exact-head CI — pushed SHA `4e2d32d1da4d9693e1ad59e0453392537f95b293`
| Workflow | Run | Result |
|---|---:|---|
| Documentation Quality | #52853803641 | PASS |
| Browser Quality | #52853803582 | PASS |
| Web Quality | #52853803606 | FAIL — 65 source tests passed; ESLint `react-hooks/set-state-in-effect` at `src/app/admin/page.tsx:83`; TypeScript and production build skipped |

### Detached P0 remediation candidate — NOT CI-VERIFIED
- Dashboard initial fetch is moved to deferred Promise continuations; explicit refresh/retry keeps loading/error resets; request-version and unmount guards prevent stale writes. No lint suppression.
- Dependency graph: nested `minimatch@11.0.31`, `@isaacs/nonrecursive-glob-match@1.1.14`, and nested `brace-expansion@5.1.6`; dependency ranges in minimatch are `^1.1.14` and `^5.1.6`. Root `minimatch@3.1.5` is unchanged. A source regression test checks all versions and ranges.
- Source commit: `a222a91e432509892e139ee40b0df665acaceb77`; lock correction: `d3f11774b081063e713fcb88f1d38357f0b229aa`; prior docs sync in chain: `ecc919f8727e3f1eee26dceaadf438ac9028422c`.
- Candidate has no local npm ci, lint, typecheck, build, Playwright, or GitHub Actions result. JSON parsing and static lockfile/reference checks only.
- Do not push until exact-SHA approval is obtained and Vercel Preview-suppression is independently verified. Vercel project readback does not expose `previewDeploymentsDisabled`.

### Other active work
- #109/#111 remain open pending Web Quality, source review and independent acceptance; browser mocks are not live Laravel/MySQL/Sanctum integration.
- #104 remains open pending owner iPhone 13 Pro browser/version, orientation, viewport and screenshot evidence.
- #112 public/admin conformance and manual G4 remain open.
- #42 is P0 release blocker for privacy/security/runtime/host/isolation/private-media/worker/backup/Staging evidence.
- #105 requires evidence-level review of the 28-row traceability matrix.
- #108 eight L2 articles remain non-public pending qualified, revision-bound technical review.

Provisional development maturity remains approximately **64%**; release readiness remains **25%**. These are management estimates, not accepted feature coverage or release readiness.

### Ordered next actions
1. Obtain exact-SHA push approval for the final candidate and independently verify Vercel Preview suppression.
2. Run Web, Browser and Documentation Quality on the exact candidate SHA; require lint, typecheck, production build and complete Playwright results.
3. Review CI artifacts and full dependency audit; fix any new failures in a fresh detached candidate.
4. Continue #109/#111 independent review and acceptance; then #104/#112/#42/#105/#108 in priority order.
5. Keep PR #110 Draft and Sprint #94 open until all applicable acceptance, review and integration gates pass.


# Current Engineering Handoff — HM-SERVICE-001

**Project:** Dama Gostar Service Platform  
**Repository:** https://github.com/telar-lab/hossein-mahdavi-services  
**Project ID:** HM-SERVICE-001  
**Handoff date:** 2026-12-29  
**Canonical brand:** «دما گستر»  
**Central Engineering System baseline:** v1.0.0 — 66d6cc02784a8145c165dcae26908dd74da2dedc (approved immutable baseline)  
**Project-local Skills:** nine-skill provisional pilot pinned to central PR #27 commit 75b163b47a2a2ab358ecffee4de447a2992a29cb; not central-approved/released. Company Skills v2 candidate PR #42 contains 50 Skills but remains Draft/unapproved; no project adoption.

## 1. Current repository and PR state — 2026-12-29

All six implementation/contract PRs remain Draft/open/unmerged. All branches are clean/mergeable. No PR was merged, and no Staging/Production deployment, DNS mutation or provider activation occurred.

| PR | Branch | Verified code head | Exact-head checks |
|---|---|---|---|
| #79 | feature/79-original-blog-library | a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b | Web, Browser, Docs SUCCESS |
| #85 | docs/phase-1-customer-notification-sms-architecture | c921b228abe0b6d0024f0e9e45775ed8a99cd1ee | Documentation Integrity SUCCESS |
| #86 | feat/phase1-laravel-request-domain | a7c0466e6f847b1041734198e624dcc8d822da14 | PHP 8.4 and MySQL 8: 68 tests / 2,278 assertions PASS; Docs PASS |
| #87 | feat/phase1-admin-console | c93f36ac1c4b08940fd1365947953bffda6f407e | Web: 53 tests PASS; Browser: 59 PASS / 4 expected skips; Docs PASS |
| #88 | feat/88-public-cms-integration | code 67211d314cb6bc01f8b6dbae80ccb282223fb7e7; docs ba2cc87e9574ac5a40b985d01e0ae7eb72ab1b83 | Web: 61 tests PASS, 0 dependency vulnerabilities, lint/typecheck/build PASS; Browser: 59 PASS / 4 expected skips; Docs PASS |
| #89 | feat/89-notification-worker-core | code 50da136c9b332c7ebdb4f32ed864db071447c8e5; docs 45c5760a7f3c92bf13cb50cda3ec7474e4f781b5 | PHP 8.4.29 + MySQL 8.0.34: 75 tests / 2,313 assertions PASS on both; Docs PASS |

PR #88's code head 67211d314cb6bc01f8b6dbae80ccb282223fb7e7 is fully verified. Current documentation-only head ba2cc87e9574ac5a40b985d01e0ae7eb72ab1b83 passed Web, Browser and Documentation Integrity. No product code changed after the verified code head.

### Current implementation facts

- Backend PR #86: 68 tests / 2,278 assertions passed on PHP 8.4.29 and MySQL 8.0.46. Public article HTML is sanitized again at the API read boundary, with legacy persisted unsafe-HTML regression coverage.
- Admin PR #87: authenticated admin console, request lifecycle, CMS CRUD/publication, settings and notification views are implemented. The provider UI displays «انتخاب نشده» while provider is unselected.
- Public CMS PR #88: server-only no-store reads for services/articles/portfolio; dynamic sitemap; neutral empty/unavailable states; safe slug validation/redirects. PUBLIC_CMS_CONTENT_ENABLED defaults false; no public CMS records are fetched while off. Web/Browser/Docs checks passed on the verified code head.
- Public request intake remains disabled by default (NEXT_PUBLIC_REQUEST_INTAKE_ENABLED=false). No real customer information is being collected by this code candidate.
- PR #89 adds a provider-neutral worker core with bounded claims, SKIP LOCKED, leases, retry/backoff and idempotency. Production provider registry is empty and the default delivery guard denies all real sends; no schedule or persistent worker is registered.
- Privacy register confirms service-request identity/contact fields are ordinary DB columns; application-level field encryption is not evidenced and DB encryption at rest is unverified. SMS consent is not collected. No retention/legal values are assumed.
- Private media security and AzarOnline host capability registers are added. Media upload/delivery remains unavailable.
- The eight source-controlled educational articles remain Pending Technical Review. The CMS does not yet enforce a separate qualified technical-review approval record; no public article publication is authorized.
- SMS provider is not selected. SMS.ir is only a preferred candidate/reference; API returns provider=null and the UI says «انتخاب نشده». No account, line, credentials, approved templates or real sends.
- Worker core is implemented in PR #89 but remains fail-closed; provider delivery is gated. Media upload/delivery, gallery image serving, backup/restore and host runtime remain gated.

### Host capability snapshot

Recorded AzarOnline cPanel 136.0.28, PHP 8.4, MySQL 8.0.34, PHP memory_limit 128 MB, no usable SSH/Terminal, cPanel Git HTTPS, File Manager, full/partial backups and a one-minute cron minimum. Dama-specific cron execution, Node/Passenger/Next SSR, private storage/symlinks, upload limits, image processing, backup restore, disk quota and Dama/Otragh isolation remain unverified. See the host capability register for the full evidence/gap matrix.

### Branch dependencies and synchronization

PR #88 is stacked on PR #87; its branch was synchronized with the current PR #87 head through a two-parent branch-sync commit (not a PR merge). PR #86 was similarly synchronized with PR #85's current contract base. PR #89 is stacked on PR #86 and adds the provider-neutral worker foundation. The PRs remain separate and unmerged. PR #85 contract uses nullable provider fields; PR #86 backend and PR #87 admin UI follow that contract.

### Company Skills governance

The central Company Skills v2 candidate is PR #42 at caea7a23b4b7f8e1c84561516a280fcc038fa35c (50 Skills). Issue #54 records Level A/B1/B2 PASS; Level C model behavior remains BLOCKED/NOT RUN, and specialist review plus fresh exact-snapshot owner approval remain outstanding. Dama continues to use its nine pinned project-local pilot Skills; v2 was inspected as reference only, not adopted.

### Current next actions

1. Keep PR #89 worker core fail-closed; do not register a provider or schedule cron until consent/privacy/rate-limit and Dama-specific host execution gates pass.
2. Implement private media only after private path, scan/processing, size/dimension policy, backup and restore capabilities are verified.
3. Complete legal/privacy/retention, field-level encryption, deletion and data-subject workflow decisions.
4. Verify Node/Passenger/Next SSR, Dama/Otragh isolation, Composer Lock, backup/restore, Staging/rollback and manual G4 before any release.

## 2. Phase 1 product boundary

Phase 1 includes a Persian public service website, one protected administrator, website-submitted service requests and their lifecycle, CMS for services/portfolio/articles/business settings, and provider-neutral transactional notifications with SMS as the first channel.

Explicit exclusions: full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce/payments, marketing/bulk SMS, inbound SMS capture, WhatsApp automation, mobile app, AI automation, customer request-image uploads/attachments, media-library purge UI, standalone category CRUD and manual redirect CRUD.

Canonical content and service data must be real and approved. Empty portfolio/article collections are valid. No fabricated client logos, customers, projects, dates, credentials, warranties, performance claims, service coverage or testimonials may be published.

## 3. Canonical product and technical decisions

1. Request status values: new, reviewing, contact_needed, in_progress, completed, cancelled. Owner-authorized graph: new→reviewing/cancelled; reviewing→contact_needed/in_progress/cancelled; contact_needed→reviewing/in_progress/cancelled; in_progress→contact_needed/completed/cancelled. completed/cancelled are terminal; Phase 1 has no reopen.
2. Service is required for every submitted request. Only active + published approved services may be selected. Service activation is independent from publication.
3. Preferred contact means optional time window, not a channel: morning/midday/afternoon for Asia/Tehran windows 08:00–12:00, 12:00–16:00, 16:00–20:00. Null means no preference and is not an appointment.
4. Every accepted request receives a unique 22-character Base58 CSPRNG reference with at least 128-bit entropy, independent of DB ID. It is returned to the submitter/success screen/receipt SMS. No public reference lookup; reference alone is not authorization.
5. History actor model: system/admin, nullable administrator FK with SET NULL and immutable non-PII role-label snapshot. General mutable admin notes are excluded; only optional event-scoped status-history note remains.
6. Customer request-image uploads and attachment delivery are excluded. No field/table/relation/endpoint/storage/UI/migration or admin attachment-read route.
7. Transactional SMS is in Phase 1. SMS.ir is the preferred first target; the client must supply its own account, sender line, plan/API key and approved live templates. No Otragh/Telar credential reuse. Polling provider reports is the baseline; no webhook assumed.
8. Services: draft/published/archived + is_active; only published+active is public. Portfolio: real owner-approved projects only; gallery relation detach never purges shared media. Articles: one optional category_id; no many-to-many. Settings: typed allowlist; secrets and client-writable verification flags excluded.
9. Rich text must be server-sanitized against a strict semantic allowlist. Shared content media is private by default and public only through approved published relations. Published slug changes persist redirect records atomically; Next.js resolves them after commit.

## 4. API contract status

OpenAPI 3.1 at docs/06-api/openapi.yaml contains **62 unique operationIds across 52 paths**. It covers public service requests, public service/portfolio/article/settings reads, admin request lifecycle, browser session/authentication, dashboard, admin service/portfolio/article/settings CRUD and lifecycle, portfolio gallery relation operations, shared content-media upload and transactional notification administration.

API contract files synchronized: API Contract, OpenAPI Coverage Matrix, Field Contract Register, Admin API Operation Inventory, Contract Test Matrix, PRD, Database Design, Security, relevant admin UX specs, decision register, Project Status and this handoff.

This is a documentation/schema achievement only. It does not mean Laravel endpoints, DB migrations/transactions, Sanctum middleware, rich-text sanitizer, media storage/delivery, redirect resolver, admin dashboard/CMS UI, notification outbox/worker or real SMS exist.

## 5. Remaining legal, client, host and operational evidence gates

- Actual service catalogue, confirmed service areas/hours, final public copy, brand asset source/rights, portfolio permissions and editorial approval/reviewer.
- Purchased AzarOnline/actual hosting plan and evidence for Node/Next.js, PHP 8.4, MySQL 8, SSH/Composer, cron/worker, private storage, proxy/PHP request limits, SSL/DNS and backups.
- Domain ownership/DNS, public canonical origin, frontend/API origin topology and final Sanctum cookie/session/CSRF/CORS/stateful-domain/trusted-proxy configuration.
- Lawful basis/privacy notice, request/notification/audit retention, deletion/anonymization, legal hold and log retention.
- Client-owned SMS.ir account, approved sender line, commercial plan/API credentials and live template approval.
- Approved content-media MIME/decoder allowlist, file/dimension/body limits, processing, orphan cleanup, storage provider, CDN/public URL policy after host evidence.
- Numeric rate limits, admin recovery path, session expiry, backup/restore test, RPO/RTO, incident ownership and rollback/monitoring.
- Runtime implementation and tests: API auth/policies, DB query/transactions, idempotency/concurrency, sanitizer, media security, redirect loops/cache, public settings privacy, browser/E2E/accessibility/SEO, Staging and client acceptance.

No product decision already delegated to the delivery team should be re-asked. The historical client decision pack is SUPERSEDED / DO NOT SEND.

## 6. Required sequence

1. Review PR #79 against current G4/independent design, accessibility, content and release controls; resolve its open comments and merge dependencies without bypassing checks.
2. Verify actual host/domain capabilities and close legal/privacy/security/operations gates.
3. Implement backend schema/migrations and runtime endpoints against the 62-operation OpenAPI contract; run DB/API/auth/idempotency/concurrency tests.
4. Implement rich-text sanitizer, shared media upload/storage/delivery, transactional slug redirects and cache revalidation.
5. Implement admin login/session, dashboard, requests, CMS/settings and notification admin UI.
6. Implement outbox/worker, SMS.ir adapter/polling and client-owned live provider setup only after credentials/line/templates are approved.
7. Integrate frontend with real APIs; verify empty/approved content states, forms, SEO, privacy and security.
8. Run exact-head CI, runtime integration/security/E2E/accessibility tests, Staging, backup/restore and client acceptance.
9. Production only with explicit owner authorization and verified rollback/monitoring.

## 7. Governance and validation boundaries

- No merge, Production deployment, DNS/domain, billing, provider purchase/activation, destructive data operation or secret provisioning without applicable owner authorization.
- PR #79, #84 and #85 remain Draft/open/unmerged. Issue #42 remains OPEN/BLOCKING.
- Do not weaken workflows or tests to obtain a green check. Report CI against the exact head only.
- Frontend CI success is not backend/API/runtime validation. Documentation/OpenAPI CI is not runtime endpoint validation. A Preview is not Staging or Production.
- Keep Project Status, Event Log, Dependencies, Control Register, PR/Issue comments, Notion and this handoff synchronized after material work.

## 8. Canonical working documents

- PRD: docs/01-product/PRD-BASELINE.md
- Project Status: docs/00-project-overview/PROJECT-STATUS.md
- Decision Register: docs/04-architecture/PHASE-1-CONTRACT-DECISION-REGISTER.md
- Database Design: docs/05-database/DATABASE-DESIGN.md
- API Contract/OpenAPI: docs/06-api/API-CONTRACT.md, docs/06-api/openapi.yaml
- OpenAPI Coverage: docs/06-api/OPENAPI-CONTRACT-COVERAGE.md
- Field Register: docs/06-api/PHASE-1-API-FIELD-CONTRACT-REGISTER.md
- Operation Inventory: docs/06-api/PHASE-1-ADMIN-API-OPERATION-INVENTORY.md
- Contract Test Matrix: docs/06-api/PHASE-1-CONTRACT-TEST-MATRIX.md
- Security: docs/07-security/AUTHENTICATION-AND-SECURITY.md
- Media/Redirect boundary: docs/06-api/PHASE-1-MEDIA-AND-REDIRECT-OPERATION-COVERAGE.md
- Event Log: docs/engineering/event-log.md
- Dependencies: docs/engineering/dependencies.md
- Control Register: docs/engineering/control-register.md

## 9. API test-design continuation — 2026-12-14

- Added `docs/06-api/PHASE-1-CONTRACT-TEST-MATRIX.md` (v0.1.0), commit `880d37fa4d18eadd97fb58c3bbb69f5edb21b93a`. It defines test scenarios for public request intake, idempotency, attachments/private media, status/history, auth/session security, public content, pagination/errors and privacy/operations.
- The matrix is planning only: no automated tests or OpenAPI schema were created/executed. CMS/admin CRUD endpoint-level decomposition is still required.
- Current PR #43 head observed before this docs commit: `1bf65a370dd5ceec3831eadaddf8e1eed692cf08`; exact-head Docs run #49310000280 failed before executable steps/logs (job #151724710095, `steps=null`, `logs_url=null`). The new matrix commit itself has not yet been validated.
- Next safe work: decompose CMS/admin CRUD contracts; reconcile API matrix and test IDs; preserve all owner/host blockers; then prepare machine-readable OpenAPI only when schemas are stable. Do not start backend/migrations/auth/request persistence/private uploads until gates close.


## 10. Admin API decomposition — 2026-12-14

- Added `docs/06-api/PHASE-1-ADMIN-API-RESOURCE-DECOMPOSITION.md` (v0.1.0), commit `1550c83eec3c3537f16c64b1e12293498fad35f6`. It decomposes requests, services/categories, portfolio/images, articles/categories, media, business settings and conditional redirects.
- Candidate routes/methods are not frozen. Detailed UX reconciliation is still needed for category/media/redirect standalone scope, content field allowlists, publication/archive lifecycle, rich-text sanitization, media handling, preview, cache revalidation and delete/restore policy.
- Contract test matrix currently defines 54 scenarios; it remains a test-design document only, not executable tests.
- Next: reconcile endpoint inventory to detailed UX specs; add operation IDs and map test IDs; then freeze stable OpenAPI schemas after owner/host decisions. No backend implementation until contract, host, design and security gates close.


## Latest exact-head CI evidence — 2026-12-14

PR #43 head `43e170f84e19374c0cb8d81f2e6e8aac70c2fd09` was checked after the API test matrix and Admin API decomposition documentation commits. Documentation Quality run #49311756027 completed with failure; job #151730898310 returned `steps=null` and `logs_url=null`. No executable validator step or content failure is evidenced. Exact-head documentation validation remains NOT VERIFIED / BLOCKED. Do not retry blindly or weaken workflow/tests.


## 11. UX-reconciled admin API inventory — 2026-12-14

- Added `docs/06-api/PHASE-1-ADMIN-API-OPERATION-INVENTORY.md`, commit `f2d44e8b537144b697bdedcba96cc52a253169e1`. Reconciles Admin UX Roadmap and detailed Requests/Services/Portfolio/Blog/Settings specs.
- Canonical API path prefix is `/api/v1`; browser admin routes remain `/admin/*`. Candidate operation IDs and methods are not frozen OpenAPI.
- Phase 1 does not establish standalone category CRUD, media-library CRUD or redirect-management UI. Category lookups and embedded media/redirect support only.
- Open conflict: Requests UX specifies general internal admin notes while DB Design/API Contract exclude them. Keep excluded pending explicit owner decision. Status-history event note is not a substitute.
- Article category model currently supports one optional category_id; multi-select would require explicit schema change.
- Portfolio content requires real owner-approved work; settings public address defaults private. No content invention.
- New document is a design inventory only. No code, API, schema, migration or automated test was created/executed.
- Next: update test matrix with operation-specific CMS/settings/media/slug lifecycle criteria; then finalize remaining owner/host decisions and OpenAPI schemas. Backend remains gated.


## 12. CMS contract test coverage extension — 2026-12-14

- Extended `PHASE-1-CONTRACT-TEST-MATRIX.md` (commit `89ee59df52fe634cb2fec81547fe0517578bc827`) with service lifecycle, portfolio approval/gallery, article sanitization/category/publication, business settings privacy, media ownership and redirect safety scenarios.
- Current article model remains one optional category; multi-category needs explicit schema change. General admin notes conflict between Requests UX and DB/API; remain excluded pending owner decision. No standalone category/media/redirect admin screens are defined by current Phase 1 UX.
- The matrix remains design-only. Automated tests created/executed: none. OpenAPI validation: none.
- Next: consolidate owner/client decision list and host evidence requirements; then produce a decision pack that can be sent without ambiguity. Backend remains gated.


## Latest exact-head CI evidence — 2026-12-14

PR #43 exact head `87ee3f723676baa47e715d3a9c749c2bb6121d36` triggered Documentation Quality run #49312688739, which completed with failure. Job #151734226340 returned `steps=null` and `logs_url=null`. No executable validator step or content failure is evidenced. Exact-head validation remains NOT VERIFIED / BLOCKED. Do not retry blindly or weaken workflows.


## 13. Mandatory future-phase readiness principle — 2026-12-14

- New controlling project design constraint: `docs/04-architecture/ARCHITECTURE-EVOLUTION-AND-FUTURE-PHASE-READINESS.md`, commit `bc9d955105d245f88ef69938469ac504d57e024a`.
- Phase 1 must be a complete useful release while preserving safe additive evolution for later approved roadmap phases. Avoid core rewrites, destructive data migrations, duplicated rules and breaking contracts.
- This is not permission to implement speculative features. No future-only tables/screens, microservices, queues or integrations until separately scoped and justified.
- Database Design updated in commit `f8781fa0be98032e1fead8346fd52b29e33906b0`.
- Standard is prospective; no claim that current code conforms. Next safe work: map every Phase 1 module/data/API decision against future capability pressure and the new checklist, then resolve contract/host/security/G4/CI gates before implementation.


## 14. Phase 1 future capability compatibility review — 2026-12-14

- Added `docs/04-architecture/PHASE-1-FUTURE-CAPABILITY-COMPATIBILITY-MATRIX.md`, commit `1f317836943e481bcdcb5b1956d2e7ed6c2b85ae`.
- Maps each Phase 1 bounded area to later capabilities already named in Database Design and sets concrete safeguards. Important distinctions: request/customer/work order/appointment/invoice remain separate concepts; media file and attachment relation have separate lifecycles; request history is not a generic event bus; public settings/content remain separate from operational truth.
- This is a design review baseline. Actual source conformance audit remains outstanding; no future feature, schema or application code was implemented.
- Next: use both future-phase readiness documents as mandatory review criteria during Phase 1 contract closure and later implementation PRs.


## 15. API field-level contract workstream — 2026-12-14

- **Issue #53 / PR #53** — https://github.com/telar-lab/hossein-mahdavi-services/pull/53 — Draft/open/unmerged; branch `docs/53-phase1-api-field-contract-register`, based on PR #43 contract branch at `acf63ae91afed299b08b7caea6aed92278a2b8c9`.
- Added `docs/06-api/PHASE-1-API-FIELD-CONTRACT-REGISTER.md` to reconcile public/admin field allowlists and resource lifecycle semantics before machine-readable OpenAPI 3.1.
- The register explicitly resolves the legacy `admin_notes` reference in favor of event-scoped status-history notes only, and the article category model as one optional category under the current DB design.
- Existing ART-001–008, SET-001–005, RED-001–004 and other test IDs were checked against the current contract matrix; this is test-design traceability, not execution.
- Remaining Issue #42 gates are unchanged: owner/client status transition and preferred-time decisions; upload approval and host limits; retention/deletion/anonymization; tracking-reference disclosure; verified host/domain/Sanctum topology; rate-limit/recovery details; executable OpenAPI and contract/security validation.
- No backend, migrations, auth, persistence, private uploads, client communication, hosting/DNS, merge or Production action was performed or authorized.
- PR #53 exact-head CI/review must be checked before any completion claim. The field register is not frozen OpenAPI and does not close Issue #42.

 
### PR #53 exact-head validation checkpoint — 2026-12-14

- Checked head: `0e90fc998fd292e328fd86423c3177aea97398db`; Documentation quality run #49349762549; job #151867468375.
- Run concluded failure, but the job exposed `steps=null`, the steps endpoint returned no steps, and log download returned BlobNotFound/404.
- Therefore the documentation validator's execution is **NOT VERIFIED**. This is not a content failure and not a PASS. Do not retry blindly or weaken workflow checks.
- Any subsequent documentation commit changes the exact head and requires a fresh evidence check; the current branch remains Draft/open/unmerged.


## 16. Media and redirect operation coverage — 2026-12-14

- Issue #55 / PR #56 adds `docs/06-api/PHASE-1-MEDIA-AND-REDIRECT-OPERATION-COVERAGE.md`, stacked on PR #53 field-level contract head `fe249676019f1c79c6d95813b26cb8bff5c15e00`.
- Found a contract gap: media references for service/article/portfolio/settings content did not have a complete shared upload/create operation in the API inventory.
- Candidate `adminMediaUpload` uses admin session + CSRF for shared content media only; upload remains private until attached to a compatible resource. The current DB model has no persisted purpose/staging-state field; staged is derived from a private media row with no content relation. Public delivery is publication/relation-aware. Request attachments remain a separate private class and must not use this endpoint.
- Published slug changes create redirects atomically with the resource update; public resolution remains a Next.js server-layer concern. Detach never means physical file deletion.
- Added candidate contract-test scenarios MED-014–024 and RED-005–008; these are not executable tests.
- No endpoints, migrations, tests, OpenAPI, host/storage configuration or deployment were created. Owner upload/retention decisions and host limits remain unresolved. Issue #42 remains open.


## 18. Media contract consistency correction — 2026-12-24

- Reconciled `PHASE-1-CONTRACT-TEST-MATRIX.md` against `DATABASE-DESIGN.md`, `FOREIGN-KEY-AND-DELETE-MATRIX.md` and the media/redirect coverage proposal.
- Corrected MED-015 to test unsupported MIME/signature, and MED-016 to test request-attachment cross-class rejection. The current schema has no persisted purpose/staging-state column.
- Clarified the relation-derived lifecycle: admin content upload may create a private unreferenced media row (staged); request intake must persist request + `service_request_attachments` atomically, with compensating storage cleanup if persistence fails.
- No schema, endpoint, migration or executable test was changed/created. PR #56 remains Draft/open/unmerged; exact-head validation is not verified.


## 19. Phase 1 operation-to-test traceability — 2026-12-24

- Issue #65 / Draft PR #66 adds operation-level acceptance scenarios and maps the candidate operation inventory to stable test IDs.
- New test IDs: REQ-015/016, DASH-001, ST-009, SVC-009–018, PORT-008–017, ART-009–016, SET-006–011, PUB-010/011.
- The API Contract and OpenAPI Coverage Matrix now defer to the UX-reconciled Admin API Operation Inventory: category endpoints are lookup-only; media endpoints are scoped; redirects are supporting slug behavior, not standalone CRUD.
- Static cross-document audit found 145 unique test ID definitions and no undefined IDs in the operation inventory. This is not executable test or OpenAPI validation.
- PR #66 is stacked on PR #56, current head `55baa2725782bac614b882a54331fc6babd8c893`, base `575b35cc98611b13f4a1f209fe731178b5458bd8`.
- Exact-head Documentation Quality run #51616664977 completed with failure; job #159541973036 returned `steps=null` and `logs_url=null`. No validator execution is evidenced. Exact-head validation is **NOT VERIFIED**, not PASS or an evidenced content defect. No blind retry or workflow weakening.
- Issue #42 remains open; no backend, API endpoint, migration, auth, request persistence or private upload implementation is authorized.


## 20. Shared response and query contract reconciliation — 2026-12-24

- Follow-up work on branch `docs/42-contract-traceability-reconciliation`, based on PR #66 head `55baa2725782bac614b882a54331fc6babd8c893`, reconciles stale matrix language with the completed 50-operation traceability inventory.
- The earlier matrix statement that CMS/admin operation decomposition was still outstanding is superseded. The remaining work is field-level DTO/query allowlists, response/error schemas, owner/host decisions, OpenAPI 3.1 and executable tests.
- API Contract, Field-Level Contract Register and OpenAPI Coverage now agree on body-bearing 200/201 envelopes, bodyless 204, `meta.pagination`, `MALFORMED_REQUEST`/400, `INVALID_QUERY_PARAMETER`/422, `VALIDATION_ERROR`/422 and endpoint-specific conflict/upload/rate-limit mappings.
- Added shared acceptance-design cases API-001–010. Static test-ID definitions now total 155, subject to the validation recorded in the PR; these are not executable tests.
- No backend, endpoint, migration, auth, persistence, upload implementation, client decision, hosting change or deployment was performed. Issue #42 remains open and implementation-blocking.

## 21. Database query/index plan branch reconciliation — 2026-12-24

- PR #54 (`docs/54-phase1-database-query-index-plan`) is a sibling Draft PR based on PR #43 head `acf63ae91afed299b08b7caea6aed92278a2b8c9`; its live head is `a2d6c3cdeb42247a257f9ae855a7d53922109a13`.
- PR #54 is not an ancestor of PR #56/#66 and `docs/05-database/ADMIN-QUERY-AND-INDEX-PLAN.md` is therefore absent from the PR #66 base tree. Do not describe the query/index plan as merged or assume it is included in the operation-to-test branch.
- The sibling plan is a useful candidate-only artifact. Its unresolved points include exact/prefix/substring name/phone search semantics, date-filter timezone/boundaries, allowed sort fields, history ordering/pagination, public content ordering, admin login identifier, and actual MySQL/host/index-plan evidence.
- No DB was provisioned, no migrations or application queries were created, and no EXPLAIN/ANALYZE or performance test was executed. Keep candidate indexes distinct from approved schema.
- Preserve PR #54's separate lineage. Reconcile its query contract into the main contract sequence only after reviewing its exact current head and resolving the remaining query semantics; do not silently merge or copy sibling branch history.

## 22. Exact-head Documentation Quality evidence — 2026-12-24

- PR #67 head `6b90e3ccce79fe33f9a940fa426d0975ace45f1f`: Documentation Quality run #51639628976 (run 553) completed with failure. Job #159618813881 returned `steps=null` and `logs_url=null`; the steps endpoint returned an empty array and log retrieval returned BlobNotFound/404. No validator step is evidenced. This is **NOT VERIFIED**, not a content failure and not PASS.
- Sibling PR #54 head `a2d6c3cdeb42247a257f9ae855a7d53922109a13`: Documentation Quality run #51625688527 (run 551) has the same pre-step failure shape; job #159572245255 returned `steps=null`, the steps endpoint was empty and logs returned BlobNotFound/404. Its validation is also **NOT VERIFIED**.
- Do not retry blindly or weaken workflow/tests. The failures do not establish that the documentation validator ran or that document content failed.
- The evidence above applies only to the exact SHAs named. Any later documentation commit requires a fresh exact-head check; Issue #42 remains open and no backend implementation is authorized.

## 17. Issue #65 contract consistency correction — 2026-12-25

- Cross-document review found the 50-operation inventory still labelled the legacy general admin-notes reference as an unresolved conflict, despite the current Database Design, API Contract and Field-Level Contract Register already excluding general mutable admin notes from Phase 1.
- PR #67 branch now aligns §4.1 and the remaining-gates list: the legacy Requests wireframe section is stale; no general notes field/table/UI/API is in scope. Only an optional append-only note on an individual status-history event remains. Reintroduction requires a formal owner-approved scope/data-model change.
- Change is on Draft PR #67, branch `docs/42-contract-traceability-reconciliation`; exact new head is recorded in GitHub. No OpenAPI freeze, executable API tests, implementation, client approval, merge or deployment is implied. Issue #42 remains open.

## PR #67 cross-document audit and exact-head Docs validation — 2026-12-25

Completed a bounded cross-document consistency pass across the Phase 1 operation inventory, field-level contract register, API Contract, OpenAPI Coverage and contract-test matrix.
- Removed the orphaned duplicate numbered contract gate from the operation inventory.
- Aligned OpenAPI coverage with the required typed success data, pagination metadata/defaults and the canonical 400/422 error-code semantics.
- Repaired the Markdown endpoint table so supplemental media/redirect rows remain part of the same table; removed duplicated private-data disclosure wording.
- Reconciled the stale claim that all CON-01–06 remain unresolved with the current partial resolutions and still-open owner/host decisions.
- Added `tests/docs/test_api_contract_consistency.py`; the exact-head workflow executed 9 Python documentation tests, all passed.

PR #67 exact head `c4a4ec15a49abff694775f7a3ee2dee9f99e76e8`; Documentation Quality run #51790052954 completed SUCCESS. The job executed the documentation-validator unit tests and repository documentation validation successfully. This is documentation integrity and static consistency evidence only; it is not OpenAPI schema validation, executable API/backend/database/security tests or implementation authorization.

Issue #42 remains OPEN/BLOCKING until owner/host decisions, final schemas, executable contract/security tests and exact-head evidence satisfy its exit criteria. No backend, migrations, auth, request persistence, private uploads, merge or deployment is authorized by this documentation work.


## PR #56 exact-head Documentation Quality evidence — 2026-12-25

- PR #56 head `575b35cc98611b13f4a1f209fe731178b5458bd8` was revalidated after its first Documentation Quality attempt failed before executable steps were exposed.
- Targeted rerun: run #51615449462, attempt 2; job #160075008832 — SUCCESS on GitHub-hosted `ubuntu-24.04`. Checkout, Python setup, validator unit tests and repository documentation validation all passed.
- This is documentation integrity only, not OpenAPI validation, executable API tests, backend/database/storage/upload security, host verification or deployment. PR #56 remains Draft/open/unmerged; parent Issue #42 remains open.

## Quality-first delivery and exact-head reconciliation — 2026-12-25

Owner decision: the one-week delivery target is withdrawn. Active project delivery now follows the quality-first, evidence-gated milestones in [Issue #76](https://github.com/telar-lab/hossein-mahdavi-services/issues/76); historical [Issue #75](https://github.com/telar-lab/hossein-mahdavi-services/issues/75) is closed as superseded. There is no fixed Production date.

PR #56 remains a documentation/contract proposal only. Issue #42 is still open and blocks backend, API, database migrations, authentication, request persistence and private-upload implementation until the applicable contracts and owner/host decisions are accepted.

Exact-head reconciliation: commit `4af910700d36022a72233d43097fbc07b8cd658d` changes only `docs/00-project-overview/DOCUMENT-TRANSFER-REGISTER.md`; the Event Log, Current Handoff and Project Status on this branch did not contain that commit's validation addendum. The earlier Documentation Quality PASS #51615449462 attempt 2 / job #160075008832 applies to SHA `575b35cc98611b13f4a1f209fe731178b5458bd8` only. No workflow run was returned for `4af910700d36022a72233d43097fbc07b8cd658d`; it remains NOT VERIFIED.

After this reconciliation, the branch requires fresh exact-head Documentation Quality validation. A passing documentation workflow will not validate OpenAPI, executable API tests, backend, database, storage, upload security, host capabilities or deployment.

All project records must remain consistent with the fixed Modular Monolith architecture and Phase 1 exclusions. GitHub-hosted Actions on `ubuntu-24.04` only; no local/self-hosted runner. No fabricated business facts, merge, deployment, DNS, hosting purchase, secrets/access/billing/visibility change or destructive migration without the applicable approval.


## PR #53 contract reconciliation incorporated — 2026-12-25

Current PR #53 field-level contract register head `ca02940ecf06408430737e0f0eec296d139cf290` is now an explicit parent of this PR #56 branch. Its correction is carried into this branch's API operation inventory: general mutable `admin_notes` are excluded from Phase 1; only the optional append-only status-history event note remains. This is a documentation reconciliation, not client approval or implementation authorization. PR #53 exact-head Documentation Quality run #51778357638 passed (validator and repository docs validation). Issue #42 remains open.


## Current handoff — contract consistency branch — 2026-12-26

Active documentation work is on `docs/42-contract-conditional-attachments-atomicity`, created from PR #67 head `c69defa4f5b905e1cbdd0a6501f0ce1d75d6c1d2`.

Completed in this branch:
- Database Design: customer request attachments are excluded from Phase 1; `request_reference` is separate from internal ID; actor identity/type was unresolved at that historical checkpoint and is now owner-authorized; request/status history atomicity and stale-write protection are stated.
- API Contract: multipart is not a default request transport; request-image upload scope is conditional; optional preferred contact is a Select; atomic create/status-history invariants and canonical `/api/v1` request paths clarified.
- OpenAPI Coverage and Field Contract Register: customer request attachment fields are excluded from Phase 1; admin/content-media remains a separate host-gated capability; request reference terminology is aligned.
- Contract Test Matrix: attachment tests are gated; initial actor is not asserted as system; added ST-010 for stale concurrent status updates.
- Decision Register: updated DB-03, DB-06, API-06–08 and SEC-04; recorded unresolved actor, client and host decisions.
- Added documentation regression tests for attachment gating and history/atomicity semantics.

Latest branch commit after these edits: `8f84c75c3667335876c5407d3ee550ea40203df8`. GitHub Actions has not yet been checked on this exact final head. Next: inspect all changed docs and tests, run the exact-head Documentation Quality workflow on GitHub-hosted `ubuntu-24.04`, inspect job steps/logs, then open/update the Draft PR and record evidence. Do not merge or deploy. Issue #42 remains OPEN/BLOCKING; no backend, migrations, auth, persistence or private-upload implementation until all gates close.


## PR #82 validation evidence — 2026-12-26

- PR #82 head `2075dafdb9cadc3a2eb3ed9d74925816c84458bf`.
- Documentation quality run #52001034051 / job #160781078877: SUCCESS on GitHub-hosted `ubuntu-24.04`.
- Workflow checked out merge ref `4b0b94a5d62c2829d086400ba7f581078bda2e87` (PR head + base). All 12 Python tests passed; repository documentation validation passed.
- New regression tests for conditional customer request attachments and history actor/atomic concurrency semantics passed.
- Scope remains documentation only. No OpenAPI schema validation, API/backend/DB/security test, host verification, migration, merge or deployment. PR #82 is open/unmerged; Issue #42 remains OPEN/BLOCKING.


## Latest PR #82 validation — 2026-12-26

PR #82 head `368c961ff5210623a1a151e9dff11862d2427d4a` passed Documentation quality run #52001161268 / job #160781520677 on GitHub-hosted `ubuntu-24.04`. All 12 Python tests passed and repository documentation validation passed. This is documentation integrity only; no API/OpenAPI schema, backend, database, upload security or host behavior is validated. Issue #42 remains OPEN/BLOCKING.


## Post-validation correction and next checkpoint — 2026-12-26

A final consistency pass after the previously validated head corrected ST-010 Markdown table formatting, removed the last system-actor assumption and stale `tracking_code` naming, and completed the OpenAPI status-mutation atomicity/rollback/stale-write description. The earlier run #52001161268 is evidence for its prior head only. Re-run/inspect Documentation Quality on the new exact PR head before declaring the branch validation current.


## Request-upload test suite boundary — 2026-12-26

MED-001–009 now explicitly apply only if customer request-image uploads receive owner approval and host/private-storage gates close; otherwise these cases remain out of Phase 1. MED-010 onward covers separate admin/content media. Prior head `ed4ccfc437341b63ceaf70a241e2a1af5fd6d06b` passed run #52001375540 / job #160782202973 (12 tests + docs validation, Ubuntu 24.04); the latest boundary clarification was committed afterward and awaits final CI.


## PR #82 final contract-scope CI — 2026-12-26

Head `5f027f9f1a83a906568fe2f1bc3471f301880449` passed Documentation quality run #52001484127 / job #160782543429 on GitHub-hosted `ubuntu-24.04`; 12 Python tests and repository documentation validation passed. No OpenAPI schema/runtime API/backend/DB/security/host behavior is validated. The evidence-record update itself will be covered by the final PR workflow run.


## Current execution checkpoint — 2026-12-27

### Public source / CI
- PR #79 branch head: b9ce469666ff21ff11d2f5a12a0df7a45ebc1b62.
- Exact-head Web #52116953007 SUCCESS, Browser #52116952995 SUCCESS, Documentation #52116952994 SUCCESS.
- Browser evidence artifact #17979271661. The three workflows validate the public frontend candidate only; they do not establish admin/backend/API/database/security or Production readiness.
- Issue #80 is closed after the bounded Home/Services scope correction and shared-label/accessibility fixes. No unapproved plumbing/building-installation service claim remains in the approved commercial catalogue boundary.

### Contract and security documentation
- PR #82 head: acc8d86247dea02b8686b294ab2dcf28d0fec18e; Documentation Quality #52001574645 SUCCESS (12 Python tests + repository docs validation). PR #82 remains unmerged and stacked.
- Security baseline alignment commit d92e0f3f65c95c9c29fefc1fd0e3d4edeb56dede separates excluded customer request attachments from admin content media and removes provisional upload/rate/retention values as implied approvals. Exact-head validation for this new commit is pending.

### Product gates
- M1/G4 remains IN PROGRESS: manual screen-reader, 200% zoom/reflow, remaining keyboard/interaction states, original client screenshot comparison (source unavailable), and owner/client rendered acceptance remain open.
- M2 / Issue #42 remains OPEN/BLOCKING. Do not start backend, migrations, auth, persistence, uploads or functional admin integration until the owner/client/host decisions, canonical OpenAPI and executable contract/security test gates close.
- Admin UX roadmap and detailed wireframes exist, but no operational admin routes/auth/API are present in PR #79. No mock success, fake records or localStorage-based auth is acceptable.
- Issue #33 remains OPEN; main branch protection and required-check enforcement are not independently verified.
- No merge, deployment, DNS/alias/environment change or Production release. No Vercel action was taken; explicit deployment approval remains required.

### Next safe sequence
1. Validate the security-baseline alignment commit on PR #82 and reconcile any genuine documentation/test defects.
2. Reconcile all remaining Issue #42 contracts and list each unresolved owner/client/host decision with evidence/owner.
3. Complete the remaining G4 evidence that can be obtained without claiming unavailable human/client checks.
4. Keep public implementation work on a non-Vercel-triggering branch until preview suppression/readback is confirmed; then complete only content/UX work supported by approved sources.
5. Begin functional admin/backend vertical slices only after M2 closes; keep future phases out of Phase 1.

## PR #82 security-baseline alignment validation — 2026-12-27

Branch head e6b4cea00c7fb862767ea44a34ec76f7739609d0 passed Documentation Integrity run #52118383044 / job #161157253637 on GitHub-hosted Ubuntu 24.04. Steps verified: exact commit checkout, Python setup, 12 documentation/contract tests, and repository documentation validation. All succeeded. The run checked PR merge ref 4c1fcc5c8c27659eeff63e2de13ac191abd92f45 (PR head plus base). This is documentation-only evidence; it does not validate OpenAPI schema, runtime API, Laravel, MySQL, Sanctum, media handling, or hosting. The following handoff/evidence commit needs a new exact-head PR run.

## 2026-12-27 — upload transport wording correction and exact-head validation

- Reconciled `docs/06-api/OPENAPI-CONTRACT-COVERAGE.md`: removed generic wording that made multipart/form-data appear to be the default preferred upload transport. Multipart is now scoped to explicitly approved upload operations; admin/content-media is separate from customer request attachments.
- Customer request-image transport is not selected unless owner approval and verified host/private-storage evidence exist. Historical JPEG/PNG/WebP, 5 MB/image and max-three values are proposals only, not approved production limits.
- Added regression coverage in `tests/docs/test_api_contract_consistency.py` to reject the former ambiguous wording and assert the distinct admin-media scope.
- Exact commit `8a219cd914ceea5ae8cdad93f8d981737cc525be` passed Documentation quality run #52121471150 / job #161167105120. All workflow steps succeeded, including documentation/contract tests and repository documentation validation.
- This is documentation-only validation, not OpenAPI schema/runtime API/backend/DB/upload-security/host evidence. PR #82 remains open/unmerged; Issue #42 remains OPEN/BLOCKING. No implementation, merge, deployment, DNS or hosting mutation occurred.


## 2026-12-27 — stale upload assumptions removed from decision register and DB acceptance

- Updated `docs/04-architecture/PHASE-1-CONTRACT-DECISION-REGISTER.md`: CON-05 and historical summaries no longer imply direct multipart as a preferred/default request-image transport. Customer request-image uploads remain excluded absent explicit owner approval; no transport or file limits are selected before verified host/private-storage evidence. Historical file type/count/size values are proposals only.
- Updated `docs/05-database/DATABASE-DESIGN.md`: private-attachment protection is now a conditional acceptance criterion only if private request attachments are separately owner-approved.
- Added `test_upload_decision_register_and_database_acceptance_do_not_assume_uploads` in `tests/docs/test_api_contract_consistency.py` to guard both boundaries and reject stale preference wording.
- Test-change commit: `eca1680e93091f2fe578ea3b8c22d3aba3e6f7ad`. Documentation Quality run for the final continuity head must be checked before claiming validation.
- Documentation-only correction. No schema, API, backend, migration, authentication, persistence, upload implementation, merge, deployment, DNS or hosting mutation occurred. Issue #42 remains OPEN/BLOCKING.


## 2026-12-27 — second-pass API/OpenAPI upload-boundary correction

- A second cross-document audit found stale assumptions in OpenAPI Coverage: an old CON-05 table row still said the API preferred direct multipart and a legacy conflict row still implied shared JPEG/PNG/WebP, 5 MB/image and max-three values. Replaced these with the current rule: customer request-image uploads are excluded from Phase 1; any future reintroduction requires a formal phase/scope change and verified host/private-storage evidence. Historical values remain unapproved proposals only.
- Updated API Contract's operation-boundary summary to state that private request-attachment operations are excluded from Phase 1; future reintroduction requires a formal phase/scope change and host/private-storage evidence. Scoped content-media upload/delivery remains a separate capability.
- Added regression test `test_openapi_and_api_contract_have_no_stale_request_upload_defaults` to prevent those old assumptions from returning.
- Relevant commits: OpenAPI Coverage `a1566f964edb41dfbc2416f52effb61df4471ef0`; API Contract `8a6ba1249c0f3300d3b9a87d9f520186e34817ab`; regression test `8fb765dfc12b63a4b6462c6651d10b46a02d95d9`.
- Latest PR #82 head is `8fb765dfc12b63a4b6462c6651d10b46a02d95d9`; exact-head Documentation Quality run has not yet appeared. Validation is pending, not PASS.
- PR #82 remains open/unmerged and Issue #42 remains OPEN/BLOCKING. Documentation-only; no backend, schema, migration, authentication, persistence, uploads, merge or deployment was performed.


## 2026-12-27 — documentation CI failure analysis and regression-test correction

- Exact PR #82 head `0cb65611ec2e0847214407b4ed87f99e8284a6a0` triggered Documentation Quality run #52123893107. The job checked out PR merge ref `d55c4e56abf5aaaf43f64cbc89c498fb9de8a4b1`; 13 of 15 Python tests passed and two upload-boundary assertions failed because the regression tests expected wording that had intentionally been normalized in the contract docs. No documentation-validator or repository-content defect was evidenced by those two failures.
- Corrected the assertions to test the canonical wording rather than the retired phrase. Test correction commit: `8b44350147d59deb47571a49e185ef67bd365e62`.
- Latest PR head after the correction: `8b44350147d59deb47571a49e185ef67bd365e62`. Fresh exact-head Documentation Quality run is pending; do not report PASS until its job steps and logs are checked.
- PR #82 remains open/unmerged and mergeable. Issue #42 remains OPEN/BLOCKING. Documentation-only; no backend, schema, migration, authentication, persistence, uploads, merge or deployment.


## PR #82 second-pass upload-boundary correction — exact-head Documentation Quality evidence

- Latest PR #82 head: `359395b0c589709d4d08b8222e08b7f5d1fe7a0d`.
- Documentation Quality run #52124066204 / job #161175397033: SUCCESS on GitHub-hosted Ubuntu 24.04. Workflow checked out PR merge ref `f71a035` (merge of the stated head into base `c69defa4f5b905e1cbdd0a6501f0ce1d75d6c1d2)); all 15 Python tests passed, including the two new upload-boundary assertions, and repository documentation validation passed (required files, UTF-8 and local links).
- This is documentation-integrity/static-consistency evidence only; it does not validate OpenAPI syntax, Laravel/API behavior, database, authentication, upload security, host capabilities or Production readiness.
- PR #82 remains open/unmerged and currently mergeable against stacked PR #67. Issue #42 remains OPEN/BLOCKING. No implementation, merge or deployment occurred.


## Latest continuity head after successful upload-boundary validation

- The successful Documentation Quality evidence above applies to PR #82 head `359395b0c589709d4d08b8222e08b7f5d1fe7a0d` and merge ref `f71a035` only.
- Five continuity records have since been refreshed with that evidence. Latest PR #82 head is now `48d9e5b1d844885f372e379a324b839360fec1ed`; GitHub Actions Documentation Quality run #52124193843 is QUEUED. Do not extend the earlier PASS to this newer head until the exact-head run completes and its job steps/logs are inspected.
- PR #82 remains open/unmerged and currently mergeable against stacked PR #67. Issue #42 remains OPEN/BLOCKING.


## 2026-12-27 — client decision pack upload-scope correction

- A deeper review found the unsent client decision request still contained a stale §3 upload proposal (JPEG/PNG/WebP, 5 MB/image, max 3, private storage, and direct multipart as preferred transport), contradicting the current API/OpenAPI/Security baseline.
- Rewrote §3 to state customer request-image uploads are excluded by default in Phase 1; admin/content-media remains separate. The client can retain the baseline, request a formal scope change, or defer the capability. Historical type/count/size values are explicitly unapproved proposals; no transport is preferred. Host/proxy/PHP/private-storage evidence and a separate approved executable contract are prerequisites after any scope change.
- Approval table now records request-image uploads as excluded by default; the request pack remains DRAFT / NOT SENT and no client approval is implied.
- Added regression test `test_client_decision_pack_does_not_present_stale_upload_proposal`.
- Commits: decision pack `2168b2877c9deb987907273e5229d6c06d2b2586`; regression test `64c04eb0971f1320a60fbddeecbe320ba2cbc8cb`.
- PR #82 is open/unmerged. Issue #42 remains OPEN/BLOCKING. Exact-head validation for subsequent continuity commits is pending. No client communication was sent; no backend, schema, migration, authentication, persistence, uploads, merge or deployment occurred.


## Exact-head validation of client decision pack correction

- PR #82 head `5750349092f35056454a4291a7df8df49f50c758` passed Documentation Quality run #52124642495 / job #161177282332 on GitHub-hosted Ubuntu 24.04. The workflow checked out merge ref `a843427` (PR head merged into stacked base `c69defa4f5b905e1cbdd0a6501f0ce1d75d6c1d2`); all 16 Python tests passed, including the new client decision-pack upload wording regression, and repository documentation validation passed (required files, UTF-8, local links).
- This validates documentation integrity/static consistency only, not OpenAPI schema/runtime, Laravel/API, DB, auth, upload security or host capability.


## 2026-12-27 — second-pass conditional-upload boundary audit

A follow-up audit of the latest PR #82 contract branch found two stale documentation implications after the request-upload exclusion had already been adopted: the Contract Decision Register still described a shared provisional customer-upload policy and listed confirmation of provisional upload limits as a client decision; OpenAPI Coverage listed upload-content/private-storage tests without restating the approval/enablement gate.

Corrections on `docs/42-upload-conditional-boundary-audit`:
- Decision Register now states customer request-image uploads are excluded from Phase 1; any future reintroduction is a formal phase/scope change requiring verified host/private-storage evidence and a separate contract. Admin content-media remains separate.
- Upload security/validation tests are conditional on separately approved and enabled upload operations. The stale “shared provisional upload policy” and provisional-limit confirmation wording were removed.
- Added regression tests `test_decision_register_does_not_reintroduce_request_upload_defaults` and `test_openapi_upload_tests_are_conditional_on_approved_enabled_operations`.

This is documentation/test-scope correction only. It does not approve uploads, select transport/limits, validate OpenAPI or runtime security, close Issue #42, or authorize backend, migrations, auth, persistence, merge or deployment. PR #82 remains the parent stack and Issue #42 remains OPEN/BLOCKING; the new follow-up requires exact-head CI before any integration decision.

## 2026-12-27 — lifecycle, history and idempotency audit continuation

Created docs/04-architecture/PHASE-1-LIFECYCLE-IDEMPOTENCY-AUDIT-2026-12-27.md on branch docs/42-lifecycle-idempotency-audit. The audit records a proposed (unapproved) transition graph for the six PRD statuses; explicit actor-type and administrator-deactivation preservation recommendations; concurrent idempotency behavior using a normalized-payload fingerprint; and the consequence that idempotency protection ends when its linked request record is purged unless an owner-approved minimal tombstone policy is adopted. It also separates engineering defaults from owner/host gates for rate limits, recovery, log/backup retention, RPO/RTO and incident ownership.

The API Contract was corrected to remove unapproved customer-request upload limits/transport from its contract text and to specify payload-fingerprint and concurrent same-key handling. Regression tests were added. PR #83 remains the parent documentation PR; this follow-up is not merged and requires exact-head CI. Issue #42 remains OPEN/BLOCKING. No client decision, backend, migration, authentication, persistence, upload, merge or deployment occurred.

## PR #84 lifecycle/idempotency contract alignment — exact-head Documentation Quality SUCCESS — 2026-12-27

- PR #84 latest head: f0d6a3e53c73eba261c29228d7766240f276d3ee; base: PR #83 head b542a2f827049c6cee31b90188caa8ff9e9372a6.
- Documentation Quality run #52126481487 / job #161183137276 completed SUCCESS on GitHub-hosted Ubuntu 24.04. All 23 Python tests passed; repository documentation validation passed (required files, UTF-8 and local links); all workflow steps completed successfully.
- Cross-layer updates: Database Design now models a versioned HMAC-SHA-256 payload fingerprint (server-side secret) alongside the SHA-256 hash of the random idempotency key; API Contract/OpenAPI/Decision Register specify same-key replay, conflicting payload behavior, concurrent same-key convergence and the request-retention boundary. The HMAC secret is never stored/logged; matching verification keys must remain available for the idempotency-record lifetime. FK Matrix proposes SET NULL plus a minimal actor-label snapshot for controlled account deletion, while administrator deactivation preserves history. Current Handoff upload/admin-notes baseline was corrected.
- The transition graph and actor schema remain recommendations, not owner approvals. Numeric rate limits, recovery channel, data/log/backup retention, RPO/RTO, incident responsibility, tracking disclosure, preferred-time semantics and host/domain evidence remain open.
- Documentation CI is not OpenAPI syntax/runtime, Laravel/API, MySQL/migration, authentication/session, host, upload-security or Production validation. PR #84 remains Draft/open/unmerged. Issue #42 remains OPEN/BLOCKING. No implementation, merge or deployment occurred.

## Security and operations reconciliation continuation — 2026-12-27

Extended the lifecycle/idempotency audit with Section 8 covering administrator authentication/deactivation, session invalidation/expiry, recovery, CSRF/CORS/trusted proxies, named rate-limit buckets, sensitive logging, backup/RPO/RTO and incident ownership. The 12-character password minimum and five-failures-per-fifteen-minutes login threshold remain proposals, not approved production settings. No email/SMS recovery channel is assumed; idle/absolute session expiry, numeric rate limits, log/backup retention and recovery targets remain open.

Cross-layer corrections in this continuation:
- API Field Contract Register now aligns with Database Design/API/OpenAPI/Decision Register on SHA-256 hash of the random idempotency key plus versioned HMAC-SHA-256 fingerprint of canonical normalized allowlisted payload. HMAC secret and fingerprint are never stored/logged; matching verification keys must remain available for the idempotency-record lifetime.
- Field Contract Register and Contract Test Matrix no longer present historical JPEG/PNG/WebP, 5 MB/image or max-three values as provisional defaults. No request-upload transport or limits are selected without a separate approved scope change and verified host/private-storage evidence.
- Test Matrix adds AUTH-009–011 for administrator deactivation/session revocation, password-reset invalidation and session expiry; OPS-007–010 for request/admin abuse buckets, sensitive idempotency diagnostics and audit-log access/retention.

This continuation is documentation and test-design only. No runtime security, authentication, rate limiting, logging, backup/restore or incident response is validated. Issue #42 remains OPEN/BLOCKING. Exact-head CI for the new continuation commits is pending. No implementation, merge or deployment occurred.

## Request-reference decision reconciliation — 2026-12-27

A previously resolved requirement is now made explicit across Database Design, API Contract, OpenAPI Coverage, API Field Contract Register, Decision Register and Test Matrix: **every accepted request must receive a server-generated, unique, cryptographically random non-guessable request_reference with at least 128 bits of entropy, independent of the internal database primary key, persisted atomically with the request and initial history.** This is not a new client decision. The owner/client decision remains limited to whether the reference is disclosed in the public success response and whether any public lookup exists, including its data/access policy. Until approval, omit the reference from public responses and provide no public lookup; the reference alone is never authorization. Added REQ-015/016 test-design coverage and a documentation regression test. Exact-head CI for the latest continuation is pending.

## Request-reference cross-layer audit — exact-head Documentation Quality SUCCESS — 2026-12-27

- Every accepted request now has a resolved engineering requirement: generate and persist a unique CSPRNG non-guessable request_reference with at least 128 bits of entropy, independent of the internal primary key, atomically with the request and initial history.
- Customer-facing disclosure and any public lookup/data-access policy remain owner/client decisions. Until approval, the reference is omitted from public success responses and no lookup endpoint exists; the reference alone is never authorization.
- Aligned Database Design, API Contract, OpenAPI Coverage, API Field Contract Register, Decision Register and Test Matrix; added REQ-015/016 and a regression test.
- Latest PR #84 head 6379364f6013114343f00023d40963f1276e99de passed Documentation Quality run #52127273541 / job #161185627809 on GitHub-hosted Ubuntu 24.04. All 26 Python tests passed; repository documentation validation passed; all workflow steps succeeded.
- This remains documentation/static test evidence only. PR #84 remains Draft/open/unmerged. Issue #42 remains OPEN/BLOCKING. No backend, migrations, auth implementation, request persistence, private uploads, merge or deployment occurred.

## Owner-authorized product and SMS decisions — 2026-12-27

This addendum supersedes older handoff statements that treated all SMS notifications as excluded. Phase 1 now includes outbound transactional SMS notifications and an admin notification centre; inbound SMS capture, WhatsApp automation, marketing and bulk campaigns remain excluded.

- New accepted request: return and display its opaque request reference, and enqueue a customer receipt SMS. Reference alone never grants access; no public lookup API.
- Customer status notices: contact_needed, in_progress, completed and cancelled only. Internal reviewing, no-op and rejected transitions do not notify.
- Status transitions are owner-authorized with terminal completed/cancelled states and no reopening in Phase 1.
- Preferred callback time is an optional fixed Asia/Tehran Select: 08:00–12:00, 12:00–16:00, 16:00–20:00; null means no preference and is not an appointment.
- SMS provider architecture is provider-neutral; SMS.ir is the preferred first target based on Otragh's documented integration and current official service-template/report/Sandbox documentation. No client account, sender line, plan or credentials are verified. Do not reuse Otragh/Telar credentials.
- Outbox, asynchronous provider delivery, status polling when callbacks are unavailable, bounded retry, admin test/retry/resend and global pause are designed.
- Persian panel templates DG-SMS-001–007 are ready in the architecture document; they have not been created or approved in a live provider panel.
- Admin UX controls are specified in docs/02-ux/ADMIN-NOTIFICATIONS-SMS-UX-SPECIFICATION.md.

PR #85 is the documentation-only continuation for this addition. Issue #42 remains OPEN/BLOCKING. Backend, migrations, queues/workers, provider purchase/activation, API credentials, frontend admin controls, live SMS, merge and deployment remain unperformed.

## PR #85 documentation validation checkpoint — 2026-12-27

- Exact tested head at this checkpoint: e74fec2bde68ec5457576984c3eea4488bf633ef.
- GitHub Actions Documentation Quality run #52143041223 (run #821), job #161236203490: SUCCESS.
- All 30 Python tests passed; repository documentation validation passed (required files, UTF-8 and local links); all workflow steps succeeded.
- Scope of evidence: documentation integrity and static contract consistency only. It does not validate OpenAPI syntax/runtime, Laravel/API behavior, MySQL migrations, queues/workers, SMS.ir account/line, carrier delivery, admin UI, hosting or Production readiness.
- PR #85 remains Draft/open/unmerged and stacked on PR #84. A subsequent handoff synchronization commit may change the head and must receive its own exact-head CI check before review/merge.


## OpenAPI 3.1 contract slice — exact-head validation SUCCESS — 2026-12-27

- Added `docs/06-api/openapi.yaml`, a deliberately scoped OpenAPI 3.1.0 working contract for public service-request intake and the transactional notification/SMS admin surface.
- Represented operations include public request creation; notification settings read/update; provider connection test; canonical templates; verified internal recipients create/verify/update; paginated notification history/detail; test-send; distinct retry and resend actions.
- The contract explicitly excludes customer request-image fields, forbids arbitrary message composition and secret-bearing provider configuration, requires cookie-session security and CSRF on admin mutations, masks recipients and distinguishes submitted from delivered.
- SMS.ir initial delivery-state integration is scheduled message/pack report polling; no public provider callback route is assumed.
- Callback-time enum values are frozen as `morning`, `midday`, `afternoon` for Asia/Tehran windows 08:00–12:00, 12:00–16:00 and 16:00–20:00.
- PR #85 exact tested head: `17d3fb28998d03f353f209c54cbca8319a4349c2`.
- Documentation Quality run #52144620431 (run #835), job #161241212760: SUCCESS. 36 Python tests passed; pinned `openapi-spec-validator==0.7.2` reported `docs/06-api/openapi.yaml: OK`; repository documentation validation passed (required files, UTF-8 and local links); all workflow steps succeeded.
- Evidence boundary: this validates the represented OpenAPI subset and documentation integrity only. It does not validate runtime API, Laravel, MySQL/migrations, queues/workers, actual SMS.ir account/line, carrier delivery, admin UI, host or Production.
- This OpenAPI artifact is partial, not the complete Phase 1 API. Public content, dashboard, full request administration/status/history, admin content CRUD, media and redirects remain in the operation inventory/coverage matrix.
- PR #85 remains Draft/open/unmerged and stacked on PR #84. Issue #42 remains OPEN/BLOCKING for complete API coverage, legal/privacy retention, provider account/line, host/worker feasibility, auth/session topology, rate limits, backup/restore and Production security evidence.
- No backend, migrations, queues/workers, admin UI, provider purchase/activation, credentials, live templates, real SMS, merge or deployment occurred.


## Latest continuity synchronization — 2026-12-27

After syncing the OpenAPI 3.1 slice, operation inventory, owner-decision register and current handoff, the exact latest PR #85 head `9eb3ce6a94ad90c96e58a439365371223ea9234a` passed Documentation Quality run #52145035152 / #842, job #161242556501. All 36 Python tests passed; `openapi-spec-validator==0.7.2` returned `docs/06-api/openapi.yaml: OK`; repository documentation validation passed (required files, UTF-8 and local links); all workflow steps succeeded.

This is the latest exact-head evidence for the current branch checkpoint. It validates documentation and the represented OpenAPI subset only, not the complete Phase 1 API, runtime endpoints, backend, migrations, queues/workers, SMS provider account/line, carrier delivery, host or Production. PR #85 remains Draft/open/unmerged and stacked on PR #84; Issue #42 remains OPEN/BLOCKING. No implementation, provider activation, live SMS, merge or deployment occurred.


## Latest owner-delegated request/SMS/OpenAPI handoff — 2026-12-27

- Customer request-image uploads are excluded from Phase 1; do not create request attachment fields, relation/table, endpoint, storage object, UI control or migration. Any future reintroduction is a formal phase/scope change, not a pending customer decision.
- General mutable admin notes are resolved as excluded from Phase 1. Only the optional append-only status-history event note remains.
- Request reference: every accepted request receives a 22-character Base58 CSPRNG reference encoding at least 128 bits; return it to the submitting customer in accepted response/success screen/receipt SMS; no public lookup endpoint; reference alone is never authorization.
- Preferred callback time: optional Select with stable enum morning/midday/afternoon for fixed Asia/Tehran windows.
- Transactional SMS is part of Phase 1. SMS.ir is the preferred first target, pending the client's own account/sender-line/plan/API-key/template approval. No Telar/Otragh credentials may be reused. Initial delivery state is polled from message/pack reports; no webhook is assumed.
- OpenAPI 3.1 scoped artifact: docs/06-api/openapi.yaml. It covers request creation and notification admin only; full Phase 1 API coverage remains incomplete.
- PR #85 exact tested head 2e3854f893ce6c5a24e1323f263ee1669fb99e5a passed run #845/job #161242977841: 36 Python tests, OpenAPI validator OK and repository docs validation. The latest continuity synchronization head is separately tracked in the final checkpoint below.
- PR #85 remains Draft/open/unmerged and stacked on PR #84; Issue #42 remains OPEN/BLOCKING. No backend, migrations, queues/workers, admin UI, provider activation, credentials, live SMS, merge or deployment.


## Final exact-head validation after delegated-scope reconciliation — 2026-12-27

- Latest PR #85 branch head: `3499147ea549877bdf336ccd1ea3bf718edd157b`.
- Documentation Quality run #52146040340 / #859, job #161245784275: SUCCESS.
- All 36 Python documentation/contract tests passed.
- `openapi-spec-validator==0.7.2` returned `docs/06-api/openapi.yaml: OK`.
- Repository documentation validation passed (required files, UTF-8 and local links); all workflow steps succeeded.
- This exact-head evidence includes the final reconciliation that customer request-image uploads are excluded from Phase 1 (not a pending owner approval), the old client decision pack is marked SUPERSEDED / DO NOT SEND, and lifecycle/reference/actor/callback-time/SMS decisions are owner-delegated baselines.
- Evidence boundary: documentation and the represented OpenAPI subset only; not complete Phase 1 API coverage, runtime endpoints, backend, migrations, queues/workers, actual SMS provider account/line, carrier delivery, admin UI, host or Production.
- PR #85 remains Draft/open/unmerged and stacked on PR #84; PR #84 remains Draft/open/unmerged. Issue #42 remains OPEN/BLOCKING for full API coverage and remaining legal/privacy/host/security/operational evidence.
- No backend, migrations, queues/workers, admin UI, provider activation, credentials, live templates, real SMS, merge or deployment occurred.


## Admin request lifecycle OpenAPI increment — 2026-12-27

A new documentation-only increment extends `docs/06-api/openapi.yaml` with four authenticated admin request operations: list/search/filter/paginate, private detail, status transition, and separately paginated immutable history. The operation IDs are `listAdminServiceRequests`, `getAdminServiceRequest`, `changeAdminServiceRequestStatus`, and `listAdminServiceRequestHistory`.

The request list now has a frozen allowlisted query contract (`page`, `per_page`, `search`, `status`, `service_id`, `created_from`, `created_to`, `sort_by`, `sort_direction`), UTC inclusive/exclusive date bounds, deterministic `created_at desc, id desc` default ordering, and name/normalized-phone-only search. Internal unsigned BIGINT identifiers are serialized as decimal strings. Private responses are no-store. Status mutation validates the owner-authorized transition graph and commits the status plus exactly one immutable history event atomically; invalid/stale transitions map to 409.

The Field Contract Register, API Contract, OpenAPI Coverage Matrix and Operation Inventory are synchronized. Five additional OpenAPI tests cover operation presence, auth/CSRF/cache behavior, privacy DTO boundaries, query allowlists, read-only history, canonical status values and cross-document traceability. Exact-head CI is pending; do not report this increment validated until its own run succeeds.

Scope remains documentation/schema/test-design only. No Laravel endpoint, MySQL migration/transaction, authorization policy, runtime query, rate limiter, worker, admin UI, provider activation, merge or deployment was implemented. The full Phase 1 API remains partial: public content, dashboard/auth bootstrap, admin content CRUD, media and redirects are not yet represented. Issue #42 remains OPEN/BLOCKING for full contract coverage and legal/privacy/host/security/operational evidence.


## Exact-head admin request lifecycle OpenAPI validation — 2026-12-27

Final PR #85 head for this increment: `63721e678003a0508eb3086938a6be1c2e5b7f6b`.

Documentation Quality run #875 / run ID `52148983981`, job `161255228948`: SUCCESS.
- All 42 Python documentation/contract tests passed.
- Pinned `openapi-spec-validator==0.7.2` returned `docs/06-api/openapi.yaml: OK`.
- Repository documentation validation passed (required files, UTF-8 and local links).
- All workflow steps succeeded.

A first intermediate run (#871) failed at YAML parsing because of a malformed schema-block insertion; the logs identified the exact parser location. The schema block was reconstructed safely, run #872 passed, the explicit allowed transition graph and normalized graph assertions were then added, and this final exact-head run #875 passed. No failure was hidden or treated as a pass.

The final validated contract includes four admin request operations (list, detail, status transition, paginated history), decimal-string internal BIGINT IDs, allowlisted query semantics, private/no-store responses, CSRF on mutation, the complete owner-authorized transition graph, atomic history requirements and stable 409 handling. The related API Contract, Field Contract Register, Operation Inventory, Coverage Matrix and regression tests are synchronized.

Evidence boundary: documentation, static contract tests and OpenAPI schema validation only. No Laravel endpoint, MySQL transaction/migration, authorization policy, runtime query/pagination, rate limiter, worker, admin UI, provider activation, real SMS, merge or deployment was implemented or validated. PR #85 remains Draft/open/unmerged and stacked on PR #84; both remain Draft/open/unmerged. Issue #42 remains OPEN/BLOCKING for the remaining Phase 1 API families and legal/privacy/host/security/operational evidence.


## Admin session and CSRF OpenAPI increment — 2026-12-27

The machine-readable OpenAPI contract now includes all four Phase 1 browser-session operations:
- `GET /api/v1/auth/csrf-cookie` — framework-managed CSRF/session bootstrap, 204/no body; does not authenticate.
- `POST /api/v1/auth/admin/login` — email-or-phone `identifier` + password, CSRF header, generic 401 without account enumeration, session rotation on success.
- `GET /api/v1/auth/me` — minimal private/no-store identity (`id`, `name`, `email`, `role=admin`).
- `POST /api/v1/auth/logout` — session + CSRF, server-side invalidation, 204/no body.

The API Contract, Authentication/Security specification, Operation Inventory, OpenAPI Coverage Matrix and Contract Test Matrix are synchronized. Regression tests verify CSRF/session declarations, no bearer token or signup path, generic failure, minimal identity and cross-document traceability.

Exact PR #85 code-bearing head for this auth slice: `a03f5b3fb78ddd29d80abee0510ed282ba2d21ab`. Documentation Quality run #889 / `52149655358`, job `161257348240`: SUCCESS; 46 Python tests passed; pinned OpenAPI validator returned `docs/06-api/openapi.yaml: OK`; repository documentation validation passed (required files, UTF-8 and local links).

Evidence is OpenAPI/schema/static-test only. Actual Sanctum/browser cookie/CSRF/CORS/origin behavior, trusted proxies, numeric login thresholds, session expiry/revocation and recovery are not runtime-validated and remain host/security gates. No backend, migrations, runtime auth, worker, admin UI, provider activation, live SMS, merge or deployment occurred. Issue #42 remains OPEN/BLOCKING and full Phase 1 API coverage remains incomplete.


## Admin dashboard OpenAPI increment — 2026-12-27

The Phase 1 dashboard now has a typed OpenAPI 3.1 operation: `GET /api/v1/admin/dashboard` (`getAdminDashboard`). It returns real non-deleted request counts for total/new/reviewing/in-progress/completed, up to ten newest minimized request rows, and a server-generated UTC `generated_at`. Total includes all statuses; cancelled/contact-needed are not extra KPI cards. Zero counts and an empty recent list are valid. No charts, revenue, trends, caller-controlled limits or auto-refresh are included. The UX open decisions for recent limit, freshness, KPI filter links and timezone are reconciled.

The API Contract, Field Contract Register, Operation Inventory, OpenAPI Coverage Matrix, Dashboard UX specification and Contract Test Matrix are synchronized. Exact code-bearing head `344fbc7a2ac1673752d0516c78c4a8905353a0ca` passed Documentation Quality run #902 / `52150117606`, job `161258842875`: 48 Python tests passed; pinned OpenAPI validator returned `docs/06-api/openapi.yaml: OK`; repository documentation validation passed (required files, UTF-8 and local links).

Evidence is OpenAPI/schema/static-test only. No dashboard SQL/query snapshot, authorization middleware, query-plan optimization, runtime API or dashboard UI has been implemented or tested. No backend, migrations, worker, provider activation, live SMS, merge or deployment occurred. Issue #42 remains OPEN/BLOCKING; public content, admin content CRUD, content-media and redirects remain outside the current machine-readable slice.


## Final content contract refinement checkpoint — 2026-12-27

OpenAPI 3.1 still contains 62 unique operationIds across 52 paths. The final refinements make content list sorting resource-specific (services: display_order/title/updated_at; portfolio: display_order/project_date/title/updated_at; articles: published_at/title/updated_at); category lookups are unpaginated and have no query parameters. Admin settings and public settings expose typed opening hours/social links with Asia/Tehran timezone. Admin media output distinguishes effective private/public visibility from the upload response, which is a separate staged-media DTO fixed to private. Service activation returns the updated AdminService DTO, including is_active.

A regression test caught and corrected a service-activation response mismatch. Exact code-bearing head cae334d60a091d794988137cca0547a1dfb2e056 then passed Documentation Quality run #944 / 52156851424: 56 Python tests passed, OpenAPI validator OK and repository documentation validation passed. Subsequent documentation-only cleanup removed superseded request-attachment candidates from the operation inventory; latest exact-head CI must be checked before release/reporting.

Current public frontend candidate remains PR #79 Draft/open/unmerged at b9ce469666ff21ff11d2f5a12a0df7a45ebc1b62: Web Quality 46/46 source tests, zero dependency vulnerabilities, lint/type-check/build and 19 static pages; Browser Quality 37 passed / 4 expected skips; Documentation Quality passed. It is not integrated to main or Production.

End-to-end Phase 1 progress estimate remains 42% on the weighted milestone model documented above. Backend/runtime endpoints, DB migrations/transactions, Sanctum, sanitizer, media storage/delivery, redirect resolver, admin dashboard/CMS UI, notification outbox/worker, live SMS, Staging and Production remain unimplemented/unverified. PR #84/#85 remain Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING.


## Exact-head final verification record — 2026-12-27

Latest synchronized PR #85 branch head: f2016be17b265bd3418a2683aff8a73d4d41db72. Documentation Quality run #947 / 52157015794, job 161280924629: SUCCESS; 56 Python tests passed; pinned OpenAPI 3.1 validator returned docs/06-api/openapi.yaml: OK; repository documentation validation passed (required files, UTF-8 and local links); all workflow steps succeeded. This is the latest exact-head evidence for the 62-operation/52-path Phase 1 HTTP contract and the continuity documents.

PR #85 remains Draft/open/unmerged and stacked on PR #84; PR #84 remains Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING. PR #79 frontend candidate remains Draft/open/unmerged with exact-head Web Quality #473, Browser Quality #386 and Documentation Quality #754 passing as recorded above. No merge, backend implementation, migrations, runtime auth, admin CMS, worker, live SMS, Staging or Production release occurred. Overall weighted Phase 1 estimate remains 42%.

 
## Current handoff — 2026-12-28 exact-head update

- Public frontend PR #79 remains Draft/open/unmerged at `18bec060496a00a011261c17d426b1487b19be28`.
- Web Quality #52266272022: SUCCESS (46/46 source tests, zero dependency vulnerabilities, lint, type-check, production build, 19 static pages).
- Browser Quality #52266271961: SUCCESS (38 passed / 4 documented skips); keyboard skip-link test passed in Chromium, Firefox and WebKit with no flaky retry. Artifact #18036573964.
- Documentation Quality #52266272072: SUCCESS.
- WebKit correction: focus-visible reveal is explicit; E2E asserts full in-viewport visibility rather than exact transform serialization.
- Vercel deployment history shows zero deployments since 2026-12-28 00:00 UTC, including after these commits. No Preview URL is asserted for the exact head; no merge, DNS/alias or Production action occurred.
- G4 is still IN PROGRESS pending manual screen-reader, 200% zoom/reflow, independent design review and client/owner acceptance. Editorial/public content approvals also remain.
- Shared AzarOnline cPanel account/server is owner-confirmed (same as Otragh); use its transferable non-secret dossier baseline. Node.js/Passenger/Next.js SSR, persistent worker and off-host restore remain unverified. Dama domain purchase/DNS are deferred to final release, not current development blockers.
- No backend implementation is evidenced or claimed. Issue #42 remains OPEN/BLOCKING for host, legal/privacy, runtime security, provider and operational evidence.
- Weighted Phase 1 estimate remains 42.3% (≈42%); this quality fix does not justify inflating the end-to-end estimate.

 
## Latest handoff — 2026-12-28 (supersedes earlier frontend checkpoint)

- PR #79: Draft/open/unmerged, exact head `c670e9d9c2456cfd6cbfaaceb9fa00948e4a9861`.
- Contact CTA wording now describes form activation availability, not request-status lookup. Shared header omits active-request CTA while intake is disabled. Both states have Playwright regression tests.
- Responsive overflow/reflow coverage includes 320, 360, 390, 768, 1024, 1280 and 1440 CSS px.
- Exact-head Web Quality #52268556471: SUCCESS (46/46 source tests, zero dependency vulnerabilities, lint/type-check/build, 19 static pages).
- Exact-head Browser Quality #52268556443: SUCCESS (44 passed / 4 documented skips, Chromium/Firefox/WebKit, no flaky retries).
- Exact-head Documentation Quality #52268556448: SUCCESS. Artifact #18038482956.
- Dama's PROJECT_RULES require authoritative CI on GitHub-hosted ubuntu-24.04; the current runs comply. Do not switch this repo to self-hosted/MSI.
- Vercel history shows zero deployments since 2026-12-28 00:00 UTC after branch pushes. No merge, alias/DNS, Preview URL or Production release is claimed.
- Owner confirmed Dama uses the exact same AzarOnline cPanel account/server as Otragh. Its non-secret host capabilities/constraints are transferable; Otragh domains, DBs, paths, credentials and data remain isolated. Node.js/Passenger/Next.js SSR remain unverified; domain/DNS are final-release tasks.
- G4 remains IN PROGRESS pending manual screen-reader/real 200% zoom, independent review and owner/client acceptance. Issue #42 remains OPEN/BLOCKING.
- Weighted Phase 1 progress remains 42.3% (≈42%); no backend/runtime, migrations, CMS, live SMS or Staging/Production work is claimed.


## Phase 1 scope and governance reconciliation — 2026-12-28

The owner-authorized 2026-12-27 transactional-notification decision is now reconciled across project governance:
- PROJECT_RULES.md v1.1.0 formally supersedes the earlier blanket automated-SMS exclusion with CHG-001.
- Phase 1 includes provider-neutral transactional customer receipt/status SMS and restricted internal operational alerts only. Marketing/promotional/bulk SMS, inbound capture, SMS login/recovery, public lookup and arbitrary bulk sending remain excluded.
- Customer request-image uploads/attachments remain excluded. Shared admin content-media is a distinct approved capability, still host/security-gated.
- OWNER-ACCEPTED-HOMEPAGE-BASELINE.md on PR #79 references the later scope decision; the customer-approved visual baseline is unchanged.
- The recorded 30,000,000 toman and 18–28 working-day commercial baselines are not amended; no extra fee or unchanged delivery-date promise is inferred. Provider/line/usage charges remain separate.
- Provider account/line/plan/templates, privacy/legal approval, actual host/worker, security, backups and runtime implementation remain blocked by Issue #42.

PR #79 current code/doc head at this checkpoint: a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b; Web Quality #52272415486 SUCCESS and Documentation Quality #52272415424 SUCCESS. Browser Quality #52272415400 was still running when this entry was drafted, so no Browser result is claimed here.

PR #85 documentation branch had passed Documentation Quality #52272726360 / job #161653438912 on head 048dfc4b1900366aadea5050911c69c1b19b9dfa. This checkpoint does not claim that subsequent continuity commits, if any, have been tested until their exact-head run is inspected.

No backend, migrations, runtime auth, admin UI, worker, provider procurement/activation, live SMS, merge, Vercel deployment, Staging, Production, alias/DNS or billing action occurred. Issue #42 remains OPEN/BLOCKING.


## Latest exact-head frontend and governance handoff — 2026-12-28

- PR #79: Draft/open/unmerged, exact head `a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b`. The only new change since `c670e9d` is a documentation-only amendment to the owner-accepted homepage baseline, reflecting CHG-001 transactional SMS scope; no application code changed.
- Web Quality #52272415486: SUCCESS.
- Browser Quality #52272415400: SUCCESS; Chromium, Firefox and WebKit workflow completed, including responsive/accessibility checks and evidence upload.
- Documentation Quality #52272415424: SUCCESS.
- Browser artifact #18041591075; SHA-256 `18e7649fd0f3d562c0eacf73cef529faee0d74eb0084edb32891fafe52903cf3`.
- PR #85 documentation branch exact head at this checkpoint: `0aedb0ee83eacc0f7788a4f227fe8081fb8c162b`; Documentation Quality #52272926850: SUCCESS.
- Root PROJECT_RULES.md is v1.1.0 with CHG-001: transactional request/customer-status SMS and restricted internal alerts are in Phase 1; marketing/promotional/bulk and inbound SMS remain excluded. Customer request attachments remain excluded; shared admin content-media is separate.
- Recorded commercial baseline remains 30,000,000 toman and 18–28 working days; no extra fee or unchanged schedule promise is inferred. Provider charges remain separate.
- Hosting evidence remains missing and Dama-specific. No Otragh hosting material is reused.
- G4 remains IN PROGRESS pending manual screen-reader/200% zoom, interaction-state/focus review, independent review and client/owner acceptance. Issue #42 remains OPEN/BLOCKING.
- No backend/runtime, migrations, admin UI, worker, provider purchase/activation, live SMS, merge, Vercel deployment, Staging or Production release occurred. Weighted Phase 1 progress remains 42.3%.


## Main-branch governance readback — 2026-12-28

- GitHub `branches/main` reports `protected=false`, `protection.enabled=false`, required checks `enforcement_level=off`, and empty required contexts/checks.
- Repository rulesets endpoint returns `[]`.
- Direct branch-protection endpoint is inaccessible to the connected integration (403); the branch resource response independently confirms protection is disabled.
- Issue #33 now records the evidence and remains OPEN for owner/admin configuration and read-back.
- No repository setting, visibility or billing change was made. No paid-plan upgrade is proposed.
- PR #79 and #85 remain Draft/open/unmerged. Their exact-head CI success is not a substitute for enforced merge protection.

## Owner-confirmed hosting and deferred domain decision — 2026-12-28

**Owner confirmation:** Dama Gostar uses the exact same AzarOnline cPanel hosting account/server as Otragh. This is a confirmed infrastructure fact, not merely an intended provider direction. The non-secret capabilities and constraints recorded in the Otragh cPanel dossier are the transferable baseline for this shared host; this does not authorize reuse of Otragh application resources or secrets.

**Transferable host baseline from the shared server dossier:** cPanel 136.0.28; PHP 8.4 with Laravel-required extensions; MySQL 8.0.34; no usable Terminal/SSH; cPanel Application Manager, Cron Jobs, Git Version Control, File Manager and dashboard deployment controls; cron minimum interval one minute; PHP memory limit 128 MB; AutoSSL and custom document roots; full/partial cPanel backups; HTTPS GitHub clone works while outbound SSH port 22 is blocked. Composer and frontend compilation must run in CI, not on the host. Do not assume a persistent worker. Off-host backup retention/restore target is not approved.

**Still unverified on this shared host:** Node.js runtime availability/version, Passenger support and version, and whether this account can run Next.js SSR/standalone persistently with the required routing. cPanel Application Manager alone is not proof of working Next.js SSR. These checks remain a Gate 0 deployment-architecture dependency; do not silently change the approved Next.js + Laravel architecture.

**Resource isolation:** Dama must use its own domain when purchased, DNS records, document root/app paths, database and DB user, environment variables/secrets, deployment branch/configuration and production data. Never reuse Otragh's domain, database identifiers, credentials, repository paths, deploy configuration or data. The shared server does not mean shared application state.

**Domain decision:** The owner explicitly deferred purchasing the Dama Gostar domain until the final release/launch stage. Domain purchase, DNS mapping, final canonical origin, SSL hostname binding and production callback/origin values are therefore NOT current development blockers. Keep them as a final-release checklist. Continue implementation planning and non-domain-dependent work now; use local/CI environments and temporary non-production test origins where appropriate. Do not invent or reserve a domain.

**Execution boundary:** This correction does not itself verify the live cPanel account during this session, establish Node/Passenger capability, provision a Dama database/app, authorize credential changes, DNS changes, Staging/Production deployment, merge or release. Issue #42 remains OPEN/BLOCKING until the remaining host/runtime, privacy/legal, security, provider and operational evidence is complete.


## Latest continuation checkpoint — privacy/data lifecycle controls — 2026-12-28

The next implementation-blocking area was decomposed into Data Lifecycle and Privacy Controls. It maps request data, status history, idempotency metadata, admin sessions, transactional notifications/provider attempts, internal recipients, content media, logs and backups to purpose, classification, access and unresolved retention/deletion rules. Contract Test Matrix PRIV-001–PRIV-011 records executable acceptance expectations.

No legal basis, jurisdiction, privacy notice, retention duration, legal-hold authority, backup expiry, RPO/RTO or incident deadline was inferred. No destructive retention scheduler or deletion job was implemented. The client/controller and appropriate legal reviewer remain accountable for legal/business approvals; engineering owns implementation and evidence once approved. Issue #42 remains OPEN/BLOCKING. The shared AzarOnline host remains owner-confirmed; Dama domain purchase remains deferred to final release.


## Latest continuation checkpoint — threat model and privacy validation — 2026-12-28

The Phase 1 data-lifecycle control matrix and preliminary STRIDE threat model are now in `docs/07-security/`; they are linked from Security, Implementation Readiness, Dependencies, Control Register and Documentation Map. Contract Test Matrix PRIV-001–PRIV-011 covers privacy/lifecycle acceptance; the threat model records 18 risks and makes shared cPanel cross-project isolation a Production gate.

Exact PR #85 head `9e8cb337e4de1508dcea84a876a4f416e6784e85` passed Documentation Quality #52277946663 / run #986, job #161670773689: 66 tests passed, OpenAPI 3.1 valid, repository docs validation passed. This is static documentation/contract evidence only. No runtime, backend, penetration test, host isolation or Production behavior is verified.

Current boundary: shared AzarOnline host/server is owner-confirmed; Dama domain/DNS are deferred to final release. Node.js/Passenger/Next.js SSR, private storage, worker feasibility, Dama/Otragh process/filesystem isolation and backup restore remain host gates. Legal basis/jurisdiction, privacy notice, retention/legal hold, RPO/RTO, admin session/recovery and numeric abuse limits remain unresolved. No destructive cleanup, backend runtime, merge or deployment occurred. Issue #42 remains OPEN/BLOCKING.


## Exact-head Documentation Quality validation — 2026-12-28

PR #85 head `a0d023f4ad8d253e9e9da3664d109b2f0e2ef91d` completed Documentation Quality run #52278279414 / run #990 with **SUCCESS**. Job #161674028268 completed successfully; all 8 workflow steps passed, including documentation validator tests, OpenAPI 3.1 validation and repository documentation validation. This result is tied to this exact SHA and validates documentation/schema/static integrity only. It does not validate runtime backend, host capabilities or process/filesystem isolation, accessibility acceptance, SMS delivery, backup restore, Staging or Production. PR #85 remains Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING. No merge, deployment, DNS or hosting mutation occurred.


## Current continuation — public CMS integration candidate — 2026-12-29

**Current branch:** feat/88-public-cms-integration  
**Base:** PR #87 head 7059fb4957698794d206f7bc43979c7008f5d0ea  
**Latest implementation commit at handoff:** 22f4c0df3785d728db15d4416609bf558c8b05ed (public CMS integration code/tests; subsequent docs commits may advance the head).

### What changed
- Added server-only public content API client in src/lib/public-content.ts.
- Added services, articles and portfolio listing/detail integration with the Laravel public API.
- Added server-side slug redirect handling for article and portfolio records.
- Added dynamic CMS-derived sitemap entries.
- Added PUBLIC_CMS_CONTENT_ENABLED=false and server-only API_BASE_URL to .env.example.
- Replaced public Blog's static local article source with CMS records. Existing eight local articles remain in source for historical/editorial review but are no longer rendered by the public Blog routes.
- Added tests/public-cms.test.mjs and updated public-foundation tests.

### Hard boundaries
- PUBLIC_CMS_CONTENT_ENABLED remains false by default; no real API call occurs while false.
- The eight educational articles remain Pending Technical Review. The CMS does not yet enforce a separate qualified-review approval record; no public publication is authorized by this code change.
- No customer intake, media upload/delivery, SMS/worker/provider, host runtime, deployment, DNS, Production indexing or merge occurred.
- No API base URL or secret was configured.

### Verification status
- CI for this branch is not yet available until PR #88 is opened. Do not claim tests, lint, typecheck or build passed before exact-head workflow evidence exists.
- Required next checks: Web Quality, Browser Quality and Documentation Quality on the exact PR #88 head. Fix failures and rerun on the resulting exact head.
- Manual G4, screen-reader/zoom, independent review, live Laravel/Sanctum integration and AzarOnline Node/Passenger/SSR/process-filesystem isolation remain separate gates.

### Dependency graph
PR #79 (public foundation) → PR #87 (admin console) → PR #88 (public CMS integration) is the frontend branch chain. PR #85 (OpenAPI/contract) → PR #86 (Laravel backend) is a separate stacked chain. Both backend and frontend candidates remain Draft/open/unmerged; PR #88's API contract mapping must be reconciled against PR #85 and PR #86 before any later integration/release.


## Continuation checkpoint — exact-head CMS verification and redirect audit — 2026-12-29

**Current public CMS branch:** `feat/88-public-cms-integration`  
**PR:** #88 — Draft/open/unmerged  
**Exact head at audit:** `9274a45b8159268afcab156661b43775f15c7d5a`  
**Base:** PR #87 head `c93f36ac1c4b08940fd1365947953bffda6f407e`

Exact-head evidence:
- Web Quality #52509249281 / job #162453319672: 63/63 source tests, 0 dependency vulnerabilities, lint, TypeScript and production build PASS.
- Browser Quality #52509249268 / job #162450596584: 59 passed / 4 expected skips; Chromium axe WCAG 2.2 AA PASS; screenshots/traces uploaded.
- Documentation Integrity #52509249487 / job #162450547531: PASS.

**Important boundary:** CMS remains default-off. CI does not configure API_BASE_URL and does not perform live Laravel-to-Next requests. No Staging integration, real host SSR, publication, customer intake, SMS, merge or deployment is evidenced.

**New cross-branch finding — RED-005 / RED-006:** Current Backend PR #86 supports public 301 redirect reads for articles and portfolio projects, but not services. Service slug updates do not persist redirects. Article and portfolio slug updates also do not yet demonstrate atomic resource+redirect persistence or the required collision/self-loop/cycle checks. Full redirect lifecycle acceptance is therefore OPEN. The finding is recorded in `docs/06-api/PUBLIC-CMS-FRONTEND-INTEGRATION.md` and must be corrected and regression-tested in the Backend/Web dependency chain before S1 can be closed.

The next safe engineering work remains contract/implementation reconciliation within the approved issue boundaries. Media upload/delivery remains blocked by owner-approved numeric policy and verified private-host storage. Issue #42 remains OPEN/BLOCKING.


## Issue #109 — admin request workflow continuation — 2026-12-30

- Frontend PR #110 adds request search/filter/sort/pagination with query-string state, private detail route, status history and server-authoritative transitions.
- Status graph mirrors backend candidate policy; 409 refreshes server detail/history. Event note is only a status-history note; no general admin notes.
- Customer request attachments remain excluded; no public tracking lookup, CRM or technician/scheduling scope.
- Backend contract endpoints exist in separate unmerged PR #86. Browser fixtures do not prove live integration/persistence.
- Detailed scope and API boundary: docs/10-roadmap/ISSUE-109-ADMIN-REQUEST-MANAGEMENT-2026-12-30.md.
- Exact-head CI pending; keep PR #110 Draft until Web/Browser/Docs pass.


## Retry acceptance remediation candidate — 2026-12-30

- Review finding on PR #110: detail and history failures had no independent in-page retry; failed older-history pagination needed to preserve already-rendered events.
- Candidate source change separates detail/history errors, adds detail retry and history retry with the failed page/append mode retained. Existing history is only replaced/appended after a successful response.
- Added Playwright cases for transient initial detail failure, transient initial history failure, and failed older-page load followed by retry while preserving the first page.
- Implementation commit `83668c10a280d17f55472b5de9f4c2cc1ceda274` is pushed to `feat/109-admin-request-detail-history-filters` and is the PR #110 head at this checkpoint.
- Exact-head Documentation Quality and Web Quality passed. Browser Quality failed because the three new retry tests used a non-unique `getByRole('alert')` locator while multiple alerts may be rendered. This is a test-selector defect to correct; retry behavior is not yet proven.
- Local test execution was unavailable in this session. PR #110 remains Draft/open/unmerged; no Preview or Production deployment was triggered. Issue #109 and Sprint #94 remain open pending exact-head CI and review.


## Exact-head retry acceptance and Preview readback — 2026-12-30

- PR #110 branch `feat/109-admin-request-detail-history-filters`, exact head `a4a0cbd276c96016c368dad31d9fc0bd3bda6cb2`.
- Documentation Quality #52809327845: PASS; Web Quality #52809327765: PASS (dependency audit, source tests, lint, TypeScript check and production build all completed); Browser Quality #52809327746: PASS.
- Browser run executed 87 tests with 3 workers: 83 passed, 4 skipped, 0 failed. The four skips are intentional project guards: WCAG 2.2 AA axe scan and reference screenshot capture execute once in Chromium, not again in Firefox/WebKit. The three retry/recovery scenarios passed in Chromium, Firefox and WebKit.
- Browser artifact #18267816931 (`dama-gostar-browser-evidence`): 4,750,979 bytes; SHA-256 `9d406661a64f0eadf878672d41a668ef4dfab47de6f77696567b14ce2609d521`; expires 2027-01-13 18:36 UTC. [Open artifact](https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/52809327746/artifacts/18267816931).
- Focused source review of `src/app/admin/requests/[id]/page.tsx` confirmed separate detail/history retry state, exact failed-page/append-mode retention, preservation of already rendered events on failed pagination, and disabled native retry buttons during requests. No additional defect was identified in these retry transitions.
- Vercel read-only queries for exact SHA and branch returned zero Preview deployments; no Preview URL exists for this candidate in current deployment records. This does not prove Preview is disabled; `previewDeploymentsDisabled` remains unverified.
- PR #110 remains OPEN / DRAFT / UNMERGED; Issue #109 and Sprint #94 remain OPEN / NOT ACCEPTED. Browser/API fixtures do not establish live Laravel/MySQL integration or Production persistence. No local test run is claimed.
- No merge, Production deployment, DNS/domain/alias change or operational activation occurred. Keep Issue #42 runtime/privacy/security/hosting/backup/Staging gates, Issue #104 owner-device iOS Safari acceptance, Issue #108 reviewer-policy gate and Issue #33 branch-protection governance open until independently evidenced.


## Continuation checkpoint — Admin dashboard conformance candidate — 2026-12-30

- New tracking issue: #111, child of Sprint #94.
- Source of truth: `docs/02-ux/WIREFRAME-ADMIN-DASHBOARD.md` and PRD dashboard requirements.
- Candidate scope: five linked KPI cards, request-detail links, Persian status mapping, Asia/Tehran date formatting, mobile request cards, zero/empty/loading/error/retry states.
- API boundary is unchanged; do not add dashboard fields absent from the current DTO.
- Current detached candidate HEAD: `8d935a241a273e4e076fe4a454249470dfee322d`, based directly on active PR #110 branch `feat/109-admin-request-detail-history-filters` at `ab560fafe1388323aa84e9ec13f5f526ed609453`.
- The rebased candidate commit is detached/unpushed pending exact-SHA approval. Hosted CI has not run. No merge, Preview/Production deployment, DNS or host mutation.
- Other public page content gates remain: About copy approval; service catalogue approval; portfolio evidence/permission and secure media; article qualified technical review under #108; service request intake under #42.


## Content proposals and review routes — 2026-12-30

- Proposed service catalogue: `docs/01-product/DAMA-GOSTAR-PROPOSED-SERVICE-CATALOGUE-2026-12-30.md`.
- Six detailed service drafts are stored in `src/lib/services.ts`.
- Service review index: `/services?review=1`; detail pages link from that index.
- Proposed About copy: `/about?review=1`.
- Eight existing articles from `src/lib/articles.ts` are rendered in review-only mode at `/blog?review=1` and `/blog/[slug]?review=1`.
- Review mode is visibly marked as draft and noindex. Normal public service/blog routes continue to use active/published CMS API records only.
- No service or article is automatically imported, activated or published. No historic article date is represented as a publication date in review mode.
- Owner/client content approval and qualified technical review under #108 remain outstanding. Gas-related work, plumbing scope and all service capability boundaries require explicit confirmation.


## Preview protection readback — 2026-12-30

Vercel project readback reports SSO protection enabled for `all_except_custom_domains` and password protection disabled. Use only the default `.vercel.app` Preview hostname for owner/client content review; do not use a custom domain for draft review. The query-based review routes are noindex and not linked from public navigation. No new Preview deployment was created for candidate `8d935a241a273e4e076fe4a454249470dfee322d`.


## Latest exact-head validation handoff — 2026-12-30

- Last pushed branch HEAD: `d1ccd30c31cfd3dca3d05ef72b6db9167f785789` on `feat/109-admin-request-detail-history-filters`.
- Documentation Quality passed; Web Quality failed with 13 stale/contract-mismatched source assertions; Browser Quality failed because all eight article `sources` arrays in `src/lib/articles.ts` were missing their closing brackets, causing a Turbopack parse error at line 26.
- Preview `dpl_Fes8fDzfxrdnhAE8Y5YFhbvxn4kP` failed its build for that parse error. Do not present it as a usable preview.
- Remediation candidate: `eac13313c36f9045588a33bfc93e3438dd9821ac` (parent chain includes the exact pushed SHA). It includes the syntax correction, explicit dynamic rendering for CMS listing/detail routes, an accessible label for the services disclaimer, and updated source tests for the current implementation.
- Candidate is unpushed and has not been tested by CI. Before pushing, obtain approval for this exact SHA. Do not merge, deploy to Production, change DNS/domains/aliases, or activate operational integrations.


## Current remediation candidate — 2026-12-31

- Latest unpushed candidate: `a07614716bc01276faf0c8386119d41bcb3a4c7a` (supersedes `3dc749b16a92aea9bd6ff14f4dcf02be66a0636d`).
- Includes the article syntax fix, explicit dynamic CMS route declarations, services disclaimer accessibility label, updated source-level contracts, robust metadata-format assertions, correct review-only About test, contact-first service-intake copy and an eight-article HTTPS-source regression test.
- Static inspection: 8/8 source arrays closed and HTTPS-backed. Compare from last pushed HEAD `ab560fafe1388323aa84e9ec13f5f526ed609453`: 11 ahead / 0 behind / 23 files.
- No local tests or exact-head CI have been run for this candidate. It remains unpushed. Obtain approval for this exact SHA before updating the branch. Keep PR #110 open/unmerged; no Production deployment or domain/alias action.


## Baseline correction — 2026-12-31

The actual last pushed feature-branch HEAD is `d1ccd30c31cfd3dca3d05ef72b6db9167f785789`, not `ab560fafe1388323aa84e9ec13f5f526ed609453`. The latter is the pre-content ancestor. The immediately prior candidate `cf2b4d7a23ed93cdb055a85b25c8b20bf4dbf242` was 9 commits ahead / 0 behind and changed 12 files relative to the actual pushed HEAD. Earlier 12-ahead / 23-file counts were calculated from the older ancestor and included already-pushed work. This correction is documentation-only; the current candidate SHA is the commit after this note. Do not push without approval for the exact latest SHA.


## Exact-head validation checkpoint — 2026-12-31

- Owner-approved candidate `3571ccf945145812d607e066418450c3e8ba8f07` was pushed to `feat/109-admin-request-detail-history-filters`; branch HEAD was verified at that exact SHA.
- Documentation Quality run #52843292072 passed.
- Web Quality run #52843292227 failed at source tests: 64/65 passed. The only failure is the newly added editorial-source URL assertion, whose regex requires `url:"` without allowing whitespace between the key and value. The eight source arrays contain HTTPS URLs; this is a brittle test matcher, not a missing source URL.
- Prepared detached follow-up candidate `3c73b57da131584f5b137d05e71756093147b61a`, changing the assertion to tolerate whitespace (`url:\\s*"`). This candidate is unpushed and has no CI result.
- Browser Quality #52843292221 was still installing Chromium/Firefox/WebKit at the latest check; its browser tests had not started. Do not claim Browser Quality passed.
- No exact-SHA Vercel Preview was found for `3571ccf...`; because Web Quality failed and the follow-up candidate is untested, no Preview was created for the new candidate.
- Last pushed HEAD remains `3571ccf945145812d607e066418450c3e8ba8f07`. Follow-up candidate `3c73b57...` is not pushed. A new exact-SHA approval is required before any push or Preview creation for it.
- PR #110 remains open/unmerged. No Production deployment, domain/DNS/alias change, merge, or operational activation.


## TypeScript detail-route correction — 2026-12-31

- Exact-head Browser Quality #52843292221 completed with failure. Playwright did not begin: its configured `npm run build` failed during TypeScript checking.
- The Vercel Preview for pushed SHA `3571ccf945145812d607e066418450c3e8ba8f07`, deployment `dpl_448x2QWpwLECxWTbjbnCTJXi72EA`, ended in ERROR (`lint_or_type_error`). The compiler identified two type-narrowing defects: article metadata treated `PublicArticle | { redirect_to: string }` as a published article after a compound conditional; service detail rendering treated `ServiceDraft | PublicService` as a draft based only on the separate `review` query flag. It also exposed narrow literal inference for editorial section arrays.
- Prepared detached code candidate `5c5e22459ae1597ae54d0b3d563a51bcf66aede2`: article metadata now branches on review mode before loading/narrowing the CMS record; editorial drafts are read through typed `getArticleBySlug` returning the shared `Article` type; service detail uses the explicit `isServiceDraft` type guard for draft-only fields and rendering.
- This candidate includes the previous source-test regex correction in its ancestry. It is not pushed and has no exact-head CI result. The Vercel error is tied only to `3571ccf...`; do not infer the new candidate is buildable until its own tests run.
- Relative to the pushed branch baseline `3571ccf...`, the current candidate is 3 commits ahead / 0 behind with 6 changed files. No push has occurred after `3571ccf...`.
- PR #110 remains open/unmerged. No Production deployment, domain/DNS/alias change, merge, or operational activation. Exact-SHA approval is required before pushing this candidate or creating its Preview.


## Follow-on service catalogue type-narrowing correction — 2026-12-31

- A complete review of the Vercel TypeScript diagnostics found a further union-narrowing defect in the Services listing: its `review` query flag was being used to infer whether each mapped item was a `ServiceDraft` or `PublicService`. The compiler correctly rejected direct access to `description` on the draft variant.
- Added an explicit structural type guard (`"description" in item`) before reading CMS-only description fields. This is included in detached code commit `48c8a9029f0c4293abd07f9e35d60a15396d5b69`.
- The current detached candidate is now `48c8a9029f0c4293abd07f9e35d60a15396d5b69`; it includes article metadata/draft type narrowing, service detail type narrowing, Services listing type narrowing, and the whitespace-tolerant editorial HTTPS test.
- Compared with pushed baseline `3571ccf945145812d607e066418450c3e8ba8f07`, this candidate is 5 commits ahead / 0 behind. Exact-head CI has not been run on this candidate; no PASS is claimed.
- The previous exact-SHA Vercel Preview for `3571ccf...` remains ERROR and is not a reviewable site. No Preview was created for the new candidate.
- Branch HEAD remains the pushed `3571ccf...`. The new candidate remains unpushed and requires explicit approval for its exact SHA before push/Preview. PR #110 remains open/unmerged; no Production, merge, DNS/domain/alias or operational activation.


## Exact-head CI follow-up and test-contract corrections — 2026-12-31

- Owner-approved SHA `61385c9dc3e9e3fb3a430c8cfa4ed4cceffc03bf` was pushed to `feat/109-admin-request-detail-history-filters`; branch HEAD was verified at that SHA.
- Documentation Quality #52846563731: SUCCESS.
- Web Quality #52846563715: FAILURE in source tests, 63/65 passed. Two assertions were stale/incorrect: (1) the HTTPS regex expected three slash characters after the scheme instead of two; corrected to match `https://` while allowing whitespace after `url:`; (2) a test prohibited `getArticleBySlug` in the detail route, conflicting with the intended explicit `review=1` noindex-only draft path. Updated the assertion to require the public CMS lookup and separately verify the review-mode draft branch.
- Dependency audit completed before the source-test failure. Lint, typecheck and production build were skipped by workflow fail-fast after the test failure; no pass is claimed for them on this SHA.
- Browser Quality #52846563655 had completed dependency installation and was still installing Chromium/Firefox/WebKit at the latest check; Playwright had not started. No Browser PASS is claimed.
- Prepared detached follow-up commit `3f10b863344cc6f75748e99e89db792c9cbda9f9` containing only the two source-test contract corrections. Static readback verifies both revised assertions. This candidate is unpushed and has no CI result.
- Compared with pushed baseline `61385c9...`: 1 commit ahead / 0 behind / 2 changed files. Latest branch HEAD remains `61385c9...`.
- No exact-SHA Preview exists for `61385c9...`; no Preview was created for the unpushed follow-up. PR #110 remains open/Draft/unmerged. No Production deployment, merge, domain/DNS/alias change or operational activation. Exact-SHA approval is required before push or Preview for the follow-up candidate.


## Current continuation checkpoint — 2026-12-31

**Pushed branch HEAD:** `e8ac960606f22a429afd8942e8f123d2410b9550`  
**Latest detached candidate:** `14007f053a3187a9e33da26c64c7122f248f65b1` (1 commit ahead / 0 behind; 2 files changed).  
**Branch:** `feat/109-admin-request-detail-history-filters`  
**PR:** [#110](https://github.com/telar-lab/hossein-mahdavi-services/pull/110) — open, Draft, unmerged.

### Exact-head CI on pushed SHA e8ac960

- Documentation Quality #52847382339: SUCCESS.
- Web Quality #52847382638: 65/65 source tests passed; dependency audit completed; ESLint failed at `src/app/admin/page.tsx:78` on `react-hooks/set-state-in-effect`. Type check and production build were skipped.
- Browser Quality #52847382283: 100 passed / 4 skipped / 3 failed / 1 flaky. Three browser failures are the same KPI badge visibility assertion across Chromium, Firefox and WebKit: the locator selected a hidden responsive variant. The flaky Firefox retry test used a generic alert locator that also matched Next.js's route announcer.

### Detached remediation candidate 14007f0

- Updated `src/app/admin/page.tsx`: initial effect path now calls a loader that does not synchronously set state before awaiting the API; explicit refresh/retry actions own the loading/error reset.
- Updated `e2e/admin-workspace.spec.mjs`: KPI badge assertion is scoped to the visible desktop table; retry assertion targets the dashboard's own error alert.
- Static readback is complete. Candidate has not been run locally or through exact-head CI. No PASS is claimed.
- Candidate remains unpushed; no Preview exists for it. Do not push or create a Preview until explicit approval of exact SHA `14007f053a3187a9e33da26c64c7122f248f65b1`.

### Continuing work and constraints

1. Re-run all three exact-head CI workflows after exact-SHA push approval; verify lint, typecheck, production build and complete Playwright results, not just source tests.
2. If new failures appear, fix them in a detached candidate and synchronize this handoff/status/event log before requesting approval for the next exact SHA.
3. Keep Issue #104 unchanged until the user supplies the required iPhone 13 Pro browser/orientation/viewport/screenshot evidence.
4. No merge, Production deployment, DNS/domain/alias change or operational activation. Preview-only remains separately approval-gated.


## Authoritative exact-head validation — 2026-12-31

- Exact pushed branch and PR #110 head: `ded84461c3d0f2b1a645a56f995b93f4c7d13553`.
- Web Quality #52858085613: SUCCESS — `npm audit --audit-level=high` found 0 vulnerabilities; 66/66 source-level tests passed; ESLint passed; TypeScript passed; Next.js production build passed.
- Browser Quality #52858085596: SUCCESS — 108 Playwright tests across Chromium, Firefox and WebKit; 104 passed, 4 expected skips, 0 failed. Chromium axe WCAG 2.2 AA passed; Firefox/WebKit axe cases were expected skips.
- Documentation Quality #52858085565: SUCCESS — 7 Python documentation/policy tests passed; required-file, UTF-8 and local-link validation passed.
- Browser evidence artifact #18285182229 (`dama-gostar-browser-evidence`) is attached to this exact SHA. It contains 18 public screenshots (About, Blog, Contact, Home, Portfolio, Services at 1440/768/360 widths); no trace files or admin screenshots. The inspected Home, Services and Contact captures show coherent RTL responsive layout. Services intentionally remains in a prepared/pending-content state; proposed service content is not public until owner/client approval.
- Non-blocking maintenance warnings: Node 20 action deprecation notices, runtime/dependency deprecations (`punycode`, `url.parse()`) and one npm cache reservation race. None failed CI.
- PR #110 remains OPEN/DRAFT/UNMERGED; Sprint #94 remains OPEN/NOT ACCEPTED. #109 is not accepted without live Laravel/MySQL/Sanctum integration and persistence evidence. #111/#112 still require manual rendered/accessibility/content review and owner/client G4. No merge or deployment.
### Next actions
1. Review the browser artifact manually; complete 200% zoom, keyboard/screen-reader and admin rendered review.
2. Review #109 source/API contract and establish live Laravel/MySQL/Sanctum integration/persistence evidence when the backend/runtime stack is available.
3. Continue #112 approved service/editor/media/redirect content gates; preserve fail-closed publication.
4. Continue #104 owner-device reproduction, #42 P0 runtime/privacy/security/hosting/isolation/media/worker/backup/Staging gates, #105 traceability and #108 technical review.
5. Keep PR #110 Draft and Sprint #94 open until independent acceptance. No merge or deployment.
- Repository docs candidate is detached/unpushed; exact SHA approval is required before branch update.



## AUTHORITATIVE EXECUTION CHECKPOINT — 2027-01-01

**Owner authorization:** ordinary engineering, non-Production branch/PR operations, GitHub-hosted CI, Preview and eligible Staging work are delegated. Explicit owner approval is reserved for Production-branch merge and Production release after Staging acceptance.

**PR #110 current branch:** `feat/109-admin-request-detail-history-filters`  
**Current branch HEAD:** `d5986a924ae9de93c0908dd12caf8f9d48eaad69`  
**PR #110:** OPEN / DRAFT / UNMERGED; base `fix/94-admin-module-heading-regressions`.  
**Sprint #94:** OPEN / NOT ACCEPTED.

### Implemented candidate increment
- Fixes stale-response race in `src/app/admin/requests/page.tsx` using request-version guards for success/error/finally and unmount invalidation.
- Adds Playwright regression that resolves the newer filtered result before the older request and asserts the visible desktop request table retains the new result.
- Updates Issue #109 roadmap and PR #110 description with current behavior, limitations and release protocol.
- Source commit: `10f3179e97a1d96a0ce85724f86e039cc026c5d5`.
- Documentation/test refinement head before governance sync: `609ad7a4393fe4a9ec19aadee099d51bd46e26bd`.
- Governance updates to Project Rules, Development Workflow and Vercel policy are now committed through `d5986a924ae9de93c0908dd12caf8f9d48eaad69`.

### Validation truth
- Previous exact-head green Web/Browser/Documentation results apply to `ded84461c3d0f2b1a645a56f995b93f4c7d13553` only.
- GitHub reported zero workflow runs and zero check-runs for `609ad7a4393fe4a9ec19aadee099d51bd46e26bd`. The governance commits are newer still; exact-head CI must be rechecked and is not presumed green.
- No local test execution is claimed for the new regression.
- PR #110 remains Draft/open/unmerged. No Staging deployment or live backend integration has occurred.

### Ordered next actions
1. Resolve why the path-filtered PR workflows did not appear for the previous candidate; verify workflow dispatch/synchronization behavior and obtain Web, Browser and Documentation results on one exact current SHA.
2. Inspect run jobs, logs and artifacts; fix any failures in a new commit and rerun all applicable checks.
3. Continue #109/#111 manual admin UX/accessibility and API DTO review; complete #104 device reproduction, #112 content/editor/redirect conformance, #105 28-row evidence matrix and #108 qualified article-review control.
4. Complete #86 committed Composer lockfile + locked-install reproducibility, then Issue #42 live API, privacy/security, host/runtime/isolation, private media, worker/provider and backup/restore controls.
5. Only after applicable pre-Staging gates are evidenced, deploy isolated Staging with synthetic data and perform behavioral regression, independent review, rollback verification and final product acceptance.
6. Present exact Production SHA and release/rollback plan for explicit owner approval. Keep the Production branch frozen until approval.

Historical completion percentages are not current measured progress. Recalculate only from Issue #105 evidence and M0–M7 acceptance gates.


## Authoritative continuation checkpoint — 2027-01-01

### Current evidence
- PR #110 `feat/109-admin-request-detail-history-filters`: code head `b08598d0eba8ea508993136eeb94bc51d60ab4ea` before this documentation synchronization. Web Quality #53145986531 SUCCESS (66/66 source tests, 0 npm audit vulnerabilities, ESLint, TypeScript and production build passed). Browser Quality #53145986435 SUCCESS: 107 passed / 4 skipped across Chromium, Firefox and WebKit; the stale-response race regression passed in all three engines. Browser evidence artifact #18403972376. Documentation Quality #53145986472 SUCCESS. PR #110 remains OPEN/DRAFT/UNMERGED; no Staging or live Laravel integration is claimed.
- PR #86 backend candidate current head `ab7fe13a5f031403a9dcd3722b57fd2440bc2471`: committed `apps/api/composer.lock` is now present. Backend Quality #52955864571 SUCCESS; PHP 8.4 exact-head job ran `composer validate`, committed-lock check, `composer install`, `composer audit --locked` and 68 tests / 2,278 assertions. MySQL 8 merge-candidate job passed 68 tests / 2,278 assertions. Documentation Quality #52955864581 SUCCESS. The earlier missing-lockfile / composer-update blocker is superseded and closed for this candidate; PR #86 remains Draft/open/unmerged.
- PR #106 Issue #104 responsive-navigation candidate head `15e87d6495f9c0300c482293ed05ec22fd4b4940`: Web Quality #52788386794 SUCCESS; Browser Quality #52788386787 SUCCESS (95 passed / 4 expected skips across Chromium, Firefox and WebKit; artifact #18256133459). Automated short-viewport/menu geometry regressions passed. Owner-device clipping report is still not reproduced without the owner's device/browser/viewport evidence; PR #106 remains Draft.

### Open gates and decisions
- Issue #42 remains OPEN/BLOCKING. The Composer reproducibility sub-gate is closed for PR #86, but legal/privacy/retention, actual AzarOnline Node/Passenger/SSR and worker/private-storage capabilities, Dama/Otragh isolation, Sanctum/CSRF/CORS/session/rate limits, media policy, SMS provider/worker, backup/restore, monitoring/rollback, Staging and final acceptance remain open.
- Issue #108 remains OPEN: eight educational articles stay non-public. A separate qualified technical-review record bound to exact content revision, eligibility policy, audit history and publication enforcement is still required. No reviewer identity or qualification is invented.
- Issue #105's 28-row requirement/evidence matrix has not yet been fully reconciled. Do not publish a project completion percentage until implementation, integration, tests, Staging and acceptance evidence are mapped row by row against M0–M7.
- PR #110, #86, #87, #88, #89 and #106 remain separate Draft/open candidates; no Production branch merge, Production deployment, domain/DNS/alias cutover, provider activation or live customer operation occurred.

### Execution order
1. Complete PR #110 and PR #106 independent/manual review without weakening tests; retain the owner-device reproduction boundary.
2. Implement Issue #108 as a fail-closed technical-review gate across API, data model, admin UI and public listing/sitemap; keep all eight articles non-public until qualified review and separate editorial approval are recorded.
3. Reconcile Issue #105's evidence matrix and M0–M7 dependencies; continue Issue #42 host/privacy/security/operations evidence in parallel.
4. Only after all applicable Issue #42 pre-Staging prerequisites are evidenced, deploy an isolated Staging candidate with synthetic data and run behavioral regression, backup/restore, rollback and independent acceptance.
5. Production branch merge/release remains frozen until Staging acceptance and explicit owner approval for the exact SHA and release plan.

This checkpoint is a documentation synchronization, not a release or acceptance declaration. The final PR branch SHA after the documentation commits must receive fresh applicable exact-head GitHub-hosted CI; prior CI results do not carry forward to that new SHA.


## Autonomous continuous development checkpoint — 2027-01-01

### Exact current PR #110 evidence
- Current branch head before this documentation commit: `314022d859983034087092a9921782656149638b` (includes the request list/detail/history, dashboard alignment for Issues #109/#111, stale-response race guard, governance and continuity updates).
- Web Quality #53150361112 — SUCCESS: source tests **66/66**, dependency audit **0 vulnerabilities**, ESLint, TypeScript and Next.js production build all passed.
- Browser Quality #53150361163 — SUCCESS: **107 passed / 4 skipped / 0 failed** across Chromium, Firefox and WebKit. Browser regression includes dashboard links/states, request list/detail/history, responsive behavior, accessibility and stale-response protection.
- Documentation Quality #53150361127 — SUCCESS.
- These runs validate the exact SHA above only. The new documentation commit will require fresh exact-head checks. PR #110 remains Draft/open/unmerged; browser tests use mocked API responses and do not establish live Laravel/MySQL/Sanctum integration.

### Reconciled active work and dependencies
- Issue #109 request management and Issue #111 dashboard have implementation candidates in PR #110; they remain open pending independent review, API contract/live integration evidence and manual G4.
- Issue #108 publication gate is implemented as a backend candidate in PR #113 (PHP 8.4/MySQL 8 each 75 tests / 2,334 assertions; Docs pass) and admin UI candidate PR #115 (Browser 106 passed / 4 skipped; Web/Docs pass). Both reviewer allowlists and both public CMS switches remain empty/false; eight educational articles remain non-public.
- PR #114 removes unauthenticated draft preview paths and passed exact-head Web/Browser/Docs; Browser 104 passed / 4 skipped.
- PR #88 public CMS integration passed exact-head Web/Browser/Docs; Browser 59 passed / 4 skipped. Public sitemap is derived from filtered API content; CMS flags remain off.
- PR #116 redirect lifecycle candidate has 5 commits / 10 files and passed PHP/MySQL (78 tests / 2,355 assertions) plus Docs on its old base. It is not rebased onto current PR #113 head `057d2233b3294ff9950854b5fdb9eefdfd31c18c`; it must be reconciled and revalidated before integration.
- PR #86 committed Composer lock and locked install/audit have passed (PHP/MySQL 68 tests / 2,278 assertions each; Docs pass); it remains open/draft and requires independent review and downstream integration.
- Issue #104 remains open because owner-device clipping cannot be reproduced without the owner's device/browser/orientation/viewport evidence; generic responsive CI is not a substitute.
- Issue #105's 28 rows are traceability only, not 28 accepted features or a defensible completion percentage. Reconcile against current source, exact-SHA tests, live integration and G4 evidence before publishing progress.

### Release boundaries
- Issue #42 remains OPEN/BLOCKING for legal basis/privacy/retention, actual AzarOnline Node/Passenger/Next SSR and worker/private-storage capability, Dama/Otragh process/filesystem/database/secrets isolation, Sanctum/CSRF/CORS/session/rate limits, private media controls, provider/worker approvals, backup/restore, RPO/RTO, monitoring, incident response and rollback.
- No Staging or Production deployment is claimed. Staging is delegated once Issue #42 pre-Staging prerequisites are evidenced, with isolated synthetic data only. Production branch merge/release remains frozen until Staging tests, manual acceptance and explicit owner approval for the exact SHA and release/rollback plan.
- All open PRs remain unmerged; no public content, real customer intake, live SMS/provider, DNS or hosting activation occurred.

### Next execution order
1. Continue independent review and API-contract reconciliation of PR #110; keep #109/#111 open until accepted.
2. Rebase/reconcile PR #116 redirect lifecycle onto current PR #113 without losing approval hardening; rerun PHP, MySQL and Documentation Quality on the exact new head.
3. Integrate the PR #113/#115/#114/#88 content flow and prove live session/CSRF, empty-allowlist denial, stale-revision invalidation, public list/detail/category/sitemap exclusion, and redirect behavior in isolated Staging after #42 gates.
4. Continue Issue #112 route-to-wireframe-to-data/API-to-test conformance and Issue #105 evidence mapping; preserve fail-closed behavior and approved scope.
5. Close remaining Issue #42 operational/security gates with evidence before requesting Staging acceptance.

This checkpoint records current evidence and does not declare Sprint #94, any PR, or the product accepted. No completion percentage is asserted because the weighted M0–M7 evidence denominator is not yet reconciled.
