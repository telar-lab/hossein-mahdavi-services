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


## Current continuation — requirement reconciliation and responsive navigation correction — 2026-12-30

### Requirement traceability

- New matrix: `docs/10-roadmap/PHASE-1-REQUIREMENT-IMPLEMENTATION-MATRIX-2026-12-30.md`.
- Tracking: Issue #105; draft PR #107.
- 28/28 requirement rows assessed for traceability (not completion). No Production-accepted feature or live integrated frontend-to-Laravel flow is claimed.
- Public frontend/admin and Laravel backend remain separate Draft PR chains. CMS and public intake are fail-closed by default. PR #86 is a tested Laravel candidate, not an absent backend; it remains unmerged and unintegrated.
- Transactional SMS is a later owner-authorized Phase 1 addition but still fail-closed. No provider/credentials/sender line/live send; worker PR #89 has empty provider registry and deny-all delivery guard.
- Request-image attachments are excluded. The eight articles remain Pending Technical Review and CMS lacks an enforceable qualified-review approval record. Redirect lifecycle gaps remain open.
- Historical technical estimate: approximately 75–80%; not a release-readiness metric.

### Responsive navigation — Issue #104 / PR #106

- PR #103 was a stale branch based on an earlier Sprint 1 snapshot and is not the base for new work.
- PR #106 is based on the latest PR #102 exact head `fa634367fa52053fc4ce6d32e9de144da2d89c76`.
- First Browser Quality run #52783166681 reproduced a short-height menu overflow in Chromium, Firefox and WebKit: at 320×360, panel bottom was 400px (40px outside viewport). Public item-width and admin-nav geometry checks passed.
- CSS correction on PR #106 head `703f53d8fbff119d9b1c37545642c260f26d8fa4` adds dynamic viewport max-height, internal scroll, scroll containment and sticky heading/close control.
- Corrected Browser Quality and Web Quality runs are in progress at this handoff. Do not claim the correction passed until exact-head workflows finish.
- Owner's exact horizontal overflow report remains not reproduced pending device/browser/screenshot evidence. Manual visual review, real iOS Safari/Android Chrome and 200% zoom/reflow remain open.

### Non-negotiable boundaries

No merge, release, domain/DNS change, host mutation, real SMS, public CMS/intake activation or live admin-account operation is implied. Preserve the client-reviewed Home composition. Keep PRs Draft until exact-head CI, cross-branch integration, G4 and client acceptance gates are satisfied.


## Latest exact-head update — PR #106 and content publication gate — 2026-12-30

- PR #106 current head: `5230777409807522e8e4222fb89b87c91820ecb4`.
- First Browser Quality run #52783166681 reproduced the 320×360 menu panel overflow in Chromium, Firefox and WebKit: panel bottom 400px; 71 passed / 3 failed / 4 expected skips. Item-width and admin-nav geometry assertions passed.
- CSS fix commit `703f53d8fbff119d9b1c37545642c260f26d8fa4` constrains panel height using 100dvh (100vh fallback), enables internal scrolling, contains scroll chaining and keeps the heading/close action sticky.
- Web Quality #52784630901 on current head: SUCCESS. Browser Quality #52784630832: IN PROGRESS. Do not report the corrected behavior as passed until Browser Quality finishes on this exact head.
- A lint issue in the existing admin test suite (reserved `module` variable) was corrected; current exact-head Web Quality is green.
- The owner-reported horizontal overflow on the owner's own device is still not reproduced; obtain device/browser/viewport/orientation/screenshot for final confirmation. Manual visual review, real iOS Safari/Android Chrome and 200% zoom/reflow remain open.
- PR #107 contains the 28-row Phase 1 requirement matrix; 28/28 is traceability coverage, not implementation completion.
- Issue #108 tracks the missing revision-bound qualified technical-review approval gate. All eight articles remain Pending Technical Review; keep publication blocked until qualified technical and separate editorial approvals are evidenced.
- Frontend/backend candidate chains remain separate, open and unmerged. CMS/intake default-off; no Staging/Production, DNS, live SMS or customer collection.


## All-route responsive matrix — exact head pending Browser completion

- Stale PR #103 was closed as superseded by PR #106.
- PR #106 head `c02d13785ff0a5b7d5837d0861d82e612ff26a21` expands page-level reflow checks to every public route and all eight admin routes across 14 widths (320–1920 CSS px), while retaining mobile menu item geometry, admin navigation geometry and the 320×360 short-height regression.
- Web Quality #52785306798: SUCCESS on exact head.
- Browser Quality #52785306818: IN PROGRESS at this checkpoint.
- The short-height fix passed Browser Quality on the previous intermediate head (74 passed / 4 expected skips); expanded route matrix still requires exact-head Browser completion.


## Responsive matrix runtime correction — 2026-12-30

- The 14-width/all-route run on PR #106 head `c02d13785ff0a5b7d5837d0861d82e612ff26a21` exceeded Playwright's 30-second per-test timeout due to sequential navigation volume; it did not report a layout-bound assertion failure.
- Route-level checks now cover all public routes and all eight admin routes at seven representative widths: 320, 375, 430, 768, 1024, 1440 and 1920 CSS px.
- Shared public menu item geometry remains at 10 widths; admin navigation item geometry remains at 12 widths.
- Current PR #106 head: `06daad36442dc189718a328da34e20b9a32a9d7b`. Web Quality #52786350871 SUCCESS; Browser Quality #52786350886 IN PROGRESS.
- The short-height fix passed Browser Quality on intermediate head `5230777409807522e8e4222fb89b87c91820ecb4` (74 passed / 4 expected skips). Latest balanced route matrix still needs exact-head Browser completion.


## Latest responsive continuation — 2026-12-30

- PR #106 current head `388da5eef845d45a4f39e09d534a6a25acdf105e`.
- Web Quality #52787167306: SUCCESS. Browser Quality #52787167050: IN PROGRESS.
- The combined seven-width admin route test timed out in Firefox after 73 passed / 1 failed / 4 expected skips; it failed at the 30-second test timeout during a trivial page.evaluate, not a layout assertion. Admin route checks have been split into one test per route, preserving all seven widths.
- Public route reflow tests passed in the previous balanced run; shared menu geometry remains 10 widths and admin navigation geometry 12 widths.
- Short-height CSS correction passed Browser Quality on intermediate head `5230777409807522e8e4222fb89b87c91820ecb4` (74 passed / 4 expected skips).
- Keep Issue #104 open until current exact-head Browser passes and manual device/screenshot review addresses the owner's reported horizontal clipping.


## Responsive evidence checkpoint — 2026-12-30

- PR #106 validated head `388da5eef845d45a4f39e09d534a6a25acdf105e`: Web #52787167306 SUCCESS; Browser #52787167050 SUCCESS (**95 passed / 4 expected skips** across Chromium, Firefox and WebKit).
- Artifact includes public Home, Services, About, Contact, Portfolio and Blog full-page screenshots at mobile 360, tablet 768 and desktop 1440.
- Current PR #106 head `15e87d6495f9c0300c482293ed05ec22fd4b4940` adds screenshots of open public menu at 360px, open short-height menu at 320×360 and admin navigation at 360px. Web #52788386794 SUCCESS; Browser #52788386787 IN PROGRESS at this checkpoint.
- Do not close Issue #104 until current-head Browser succeeds, open-menu screenshots receive visual review, and owner-device reproduction/manual 200% zoom/reflow are addressed.


## Final open-navigation screenshot CI — 2026-12-30

- PR #106 exact head `15e87d6495f9c0300c482293ed05ec22fd4b4940`: Web #52788386794 SUCCESS; Browser #52788386787 SUCCESS (**95 passed / 4 expected skips**).
- Artifact #18256133459 contains three open-navigation screenshot states across Chromium, Firefox and WebKit: public menu 360px, public menu 320×360, admin navigation 360px.
- Manually inspected Chromium public 360px, Chromium 320×360, Chromium admin 360px and WebKit 320×360: visible navigation items/actions remain inside panel bounds. At short height the lower contact action is reachable by internal panel scroll while the close control stays at the top.
- This is not a reproduction of the owner's exact device issue. Issue #104 remains open for owner-device/browser confirmation, real iOS Safari/Android Chrome and 200% zoom/reflow/manual G4.

## Request management frontend follow-up — 2026-12-30

- Issue #109 / PR #110 adds list search/filter/pagination, private detail, status history, event-scoped note and conflict-aware transitions.
- Frontend tests use fixtures only; backend PR #86 remains unmerged and live integration is not claimed.
- Current PR #110 head 75a88493fc0f6fbfcf00116c6bd4561e47dc08bb: Web + Docs SUCCESS; Browser IN PROGRESS. See docs/10-roadmap/ISSUE-109-ADMIN-REQUEST-MANAGEMENT-2026-12-30.md on the PR #110 branch for full contract details.


## Current exact-head handoff — 2026-12-31

**Frontend:** PR #110 head `8fac79f9598d9cff0b2b4dfb9e2f05e515ebec63`; Web #52941649839, Browser #52941649824 and Docs #52941649831 all SUCCESS on this exact SHA. Keep Draft/open/unmerged pending independent review, real Laravel integration/persistence, manual UX/accessibility and G4.

**Backend:** PR #86 head `a7c0466e6f847b1041734198e624dcc8d822da14`; Backend #52487859290 and Docs #52487859446 SUCCESS. PHP 8.4.29/MySQL 8.0.46: 68 tests / 2,278 assertions. No `apps/api/composer.lock` exists; CI uses `composer update`, so locked deterministic installation remains unresolved.

**Content:** Issue #108 is P1/open; all eight articles remain Pending Technical Review. No qualified-review policy is assumed. Require owner-approved reviewer qualification/authority, revision-bound technical approval, separate editorial approval, stale-approval invalidation and public listing/detail/sitemap exclusion before publication.

**Redirects:** RED-005/006 remain open for Service redirect creation and atomic Article/Portfolio resource+redirect mutation with collision/self-loop/cycle tests.

**Release:** Issue #42 remains blocking. Public CMS and intake stay disabled. Do not activate Staging without explicit owner approval; Production needs successful Staging tests and separate explicit approval.


## Exact-head content publication and redirect checkpoint — 2026-12-31

### Current implementation candidates (all remain Draft / unmerged)

- **Backend article publication gate — PR #113**, branch `feat/108-revision-bound-article-review`, head `084921ff18e88e92757d16d51bf4a34c59fa29c4`: Backend Quality and Documentation Quality PASS on this exact SHA. Implements SHA-256 revision-bound approval pointers, append-only technical/editorial review events, separate empty-by-default reviewer/approver allowlists, publish guard, invalidation on content edits, automatic unpublish on rejection/withdrawal, public list/detail/category filters, and backend `PUBLIC_ARTICLES_ENABLED=false` kill switch. PHP 8.4 and MySQL 8 integration suite passed. No real reviewer or approver has been designated.
- **Public draft-preview closure — PR #114**, branch `fix/108-disable-public-article-review-preview`, head `3460501a7b947eeb41fd5ff2c338de51b91dfb7c`: Web, Browser and Documentation Quality PASS. Removed unauthenticated `?review=1` draft exposure from Blog, Services and About. Public routes now use only public CMS API readers; unapproved source drafts are not rendered by these routes.
- **Admin publication-review UI — PR #115**, branch `feat/108-admin-publication-review-ui`, head `bab6b9ae9d6c0ff68b73584208a136565bdb9bc2`: separate technical/editorial forms, revision state, review history, issuer-only latest technical withdrawal, and Publish disabled until both approvals match current revision. Web and Docs passed on the prior UI head; Browser found a strict locator collision and CSRF mock omission, both corrected. Exact-head checks for this latest SHA are queued/pending; do not mark accepted yet. Depends on PR #114 and backend endpoints in PR #113.
- **Atomic slug redirects — PR #116**, branch `feat/112-atomic-slug-redirect-lifecycle`, head `30f6388f08a1825251a007f792cb6fce1fb74c20`: Backend Quality (PHP 8.4 + MySQL 8 integration) and Documentation Quality PASS. Adds shared redirect manager, atomic rename+redirect transactions for Service/Article/Portfolio, direct target-ID one-hop resolution, collision 409, same-resource slug reclaim, and Service old-slug resolution. Depends on PR #113.
- **Frontend request management — PR #110**, branch `feat/109-admin-request-detail-history-filters`, head `8fac79f9598d9cff0b2b4dfb9e2f05e515ebec63`: Web, Browser and Docs PASS. Its API fixtures are not live Laravel/MySQL/Sanctum integration.
- **Backend foundation — PR #86**, branch `feat/phase1-laravel-request-domain`, head `a7c0466e6f847b1041734198e624dcc8d822da14`: Backend and Docs PASS. `apps/api/composer.lock` remains absent and CI resolves dependencies with `composer update`; locked deterministic installation remains a blocker.

### Content publication governance

All eight educational articles remain **Pending Technical Review / non-public**. Technical and editorial allowlists remain empty. Reviewer qualification, professional authority, identity and thresholds must be explicitly owner-approved before any user ID is configured. Frontend `PUBLIC_CMS_CONTENT_ENABLED=false` and backend `PUBLIC_ARTICLES_ENABLED=false` remain off. No article has been approved or published by these candidates.

### Dependencies and release boundary

- PR #113 stacks on PR #86; PR #116 stacks on PR #113.
- PR #114 stacks on PR #110; PR #115 stacks on PR #114 and calls PR #113 APIs.
- PR #107 remains Draft/open/unmerged. The 28/28 matrix count is traceability coverage only, not implementation acceptance.
- Issue #42 remains release-blocking for privacy/retention, auth/session/CSRF/CORS, rate limits, sanitizer/media/storage, AzarOnline runtime/isolation, worker/provider, backup/restore, monitoring and rollback.
- No Staging activation occurred. Staging requires explicit owner approval; Production requires successful final Staging tests and separate approval.


## Superseding authoritative execution checkpoint — 2027-01-01

### Current canonical article workflow
- PR #113 backend exact head `057d2233b3294ff9950854b5fdb9eefdfd31c18c`: PHP 8.4 and MySQL 8 each passed **75 tests / 2,334 assertions** (Backend Quality #53156482578); Docs #53156482605 passed. Composer lock is committed and installed with `composer install`; locked audit is clear. Technical/editorial allowlists are separate and empty by default; editorial approval must be by a different user; every technical decision/withdrawal clears prior editorial approval.
- PR #115 admin UI exact head `c27c5abbd15444e47633b54fc0903b6976349a0d`: Web #52955157322 PASS; Browser #52955157249 PASS (**106 passed / 4 skipped** across Chromium/Firefox/WebKit); Docs #52955157245 PASS. These are mocked API tests, not live session/CSRF integration.
- PR #114 preview hardening exact head `3460501a7b947eeb41fd5ff2c338de51b91dfb7c`: Web/Browser/Docs PASS; Browser **104 passed / 4 skipped**.
- PR #88 public CMS integration exact head `786db6628325e3f1b8415b148fce91ec7b8c2aaa`: Web/Browser/Docs PASS; Browser **59 passed / 4 skipped**. Sitemap derives only from filtered public API. Frontend and backend public flags remain false.
- PR #116 redirect lifecycle exact head `30f6388f08a1825251a007f792cb6fce1fb74c20`: Backend PHP/MySQL each **78 tests / 2,355 assertions**, Docs PASS. It is based on older PR #113 head `084921ff18e88e92757d16d51bf4a34c59fa29c4` and must be rebased/reconciled onto current PR #113 before integration.
- PR #106 responsive exact head `15e87d6495f9c0300c482293ed05ec22fd4b4940`: Web/Browser PASS (**95 passed / 4 skipped**); exact owner-device clipping remains unresolved.
- PR #110 current head `314022d859983034087092a9921782656149638b` has documentation commits without fresh exact-head CI. Earlier green checks on `b08598d0eba8ea508993136eeb94bc51d60ab4ea` do not validate the current head.
- PR #117 and PR #118 are closed as superseded duplicates. Canonical Issue #108 path is PR #113 + PR #115.

### Release and acceptance boundary
- Issue #42 remains P0 blocking: privacy/retention, auth/session/CSRF/CORS, rate limits, sanitizer/media/storage, AzarOnline runtime/isolation, workers/providers, backup/restore, monitoring and rollback are not evidenced.
- All eight educational articles remain non-public; no reviewer identity/qualification is assumed. Both `PUBLIC_ARTICLES_ENABLED=false` and `PUBLIC_CMS_CONTENT_ENABLED=false` remain off.
- No live API integration, public content activation, Staging or Production deployment is claimed. Staging is delegated once Issue #42 preconditions are evidenced, using isolated synthetic data. Production branch merge/release requires successful Staging acceptance and explicit owner approval.
- Issue #105 remains open; 28-row traceability is not acceptance and no completion percentage is published until each row is reconciled with exact evidence.


# ACDP-01 authoritative continuation handoff — 2027-01-01 20:41 +03:30

## Current refs and evidence
- Main: 0b9c786190e78f665ab179c241b479ba5e3934c1.
- Active traceability docs PR #107 branch docs/105-phase1-requirement-implementation-matrix has received matrix/status/handoff/register synchronization; new exact head and Documentation Quality must be verified before treating this docs refresh as validated.
- Frontend PR #110 head 54679100003e7db00b96a32b145d2e205eff5d48: Web #53158933190, Browser #53158933137 (107 passed / 4 skipped), Docs #53158933209 PASS.
- Backend PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471: Backend #52955864571, Docs #52955864581 PASS; PHP 8.4/MySQL 8 68 tests / 2,278 assertions; committed lock and locked install verified.
- Article publication: PR #113 head 057d2233b3294ff9950854b5fdb9eefdfd31c18c Backend/Docs PASS (75 tests / 2,334 assertions per PHP/MySQL); PR #115 head c27c5abbd15444e47633b54fc0903b6976349a0d Web/Browser/Docs PASS (106 passed / 4 skipped); PR #114 preview closure head 3460501a7b947eeb41fd5ff2c338de51b91dfb7c Web/Browser/Docs PASS.
- Redirects: canonical PR #119 head fa5cdba7860312f83100cd8f90ac65a5b588d7a2, Backend/Docs PASS (80 tests / 2,384 assertions per PHP/MySQL), based on PR #113. PR #116 superseded.
- Service redirect + editorial preview guard: PR #124 head 061ab5b7bb0e6ff4eeb6bc20a122c8d2bd288f69, Web/Browser/Docs PASS (66 source tests; 107 passed / 4 skipped).
- First-admin provisioning: PR #126 head 019062d76675c55dfe02208e9d2e8d3addfbf94e, Backend/Docs PASS (79 tests / 2,351 assertions per PHP/MySQL); no account created.
- Public CMS integration PR #88 head 786db6628325e3f1b8415b148fce91ec7b8c2aaa, Web/Browser/Docs PASS (59 passed / 4 skipped); flags remain false.
- Responsive PR #106 head 15e87d6495f9c0300c482293ed05ec22fd4b4940, Web/Browser PASS (95 passed / 4 skipped); exact owner-device reproduction remains outstanding.

## Active blockers and exact next actions
1. Verify the new PR #107 docs commit's exact-head Documentation Quality run; refresh its PR body and Issue #105 evidence once run is green.
2. Obtain independent review on PR #110/#113/#115/#119/#124/#126 before any non-Production integration merge.
3. Continue #112 route/wireframe/API/test conformance only where approved source/contracts support it; client content and media remain blocked.
4. Continue #42 gate evidence; no Staging until actual privacy/security/runtime/isolation prerequisites are evidenced.
5. Keep #94 OPEN/NOT ACCEPTED; no progress percentage without weighted evidence.

All implementation PRs are Draft/open/unmerged. No live Laravel/Next session integration, public content activation, public intake, private media, provider activation, Staging or Production acceptance is claimed. Production branch merge/release requires successful Staging acceptance and explicit owner approval.


## Production admin session security candidate — 2027-01-01

PR #127 (Issue #42) exact head 285ca0a80b08be4ed94e8a19614618357d0873ba, based on PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471:
- Backend Quality #53173326273 PASS: PHP 8.4 72 tests / 2,286 assertions; MySQL 8 72 tests / 2,286 assertions.
- Documentation Quality #53173326289 PASS; Composer lock install and locked audit succeeded with no advisories.
- Production admin CSRF/login/logout/identity/protected routes fail closed until HTTPS APP_URL, non-empty APP_KEY, APP_DEBUG=false, database-backed encrypted sessions, Secure cookie, explicit SameSite and positive explicit lifetime, exact HTTPS CORS origins, and explicit non-local Sanctum stateful domains are configured. Wildcard/path-bearing CORS origins and wildcard/localhost stateful domains are rejected.
- The guard does not choose topology-dependent values. No host/env/database/account/deployment was changed. This is source-level behavior only; Issue #42 remains OPEN/P0 pending actual-host and privacy/isolation/operations evidence.
- PR #127 remains Draft/open/unmerged pending independent security review.


## Production admin session security guard — 2027-01-01

PR #127 exact head 285ca0a80b08be4ed94e8a19614618357d0873ba, based on PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471:
- Backend Quality #53173326273 PASS: PHP 8.4 72 tests / 2,286 assertions; MySQL 8 72 tests / 2,286 assertions.
- Documentation Quality #53173326289 PASS; Composer lock install and locked audit succeeded with no advisories.
- Production administrator CSRF/login/logout/identity/protected routes fail closed until explicit secure session, HTTPS APP_URL, exact HTTPS CORS origins, non-local Sanctum stateful domains and explicit SameSite/lifetime settings are valid. No topology-dependent values are selected by code.
- PR #127 remains Draft/open/unmerged pending independent security review. No host/env/database/account/deployment was changed. Issue #42 remains OPEN/P0; source-level guard is not actual-host evidence.


## PR #127 final exact-head update — 2027-01-01

PR #127 current head 6395c847af0abc7ad4f4e5e8c6bd27f4c1a0daea (based on PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471) passed Backend Quality #53174008510: PHP 8.4 and MySQL 8 each 74 tests / 2,290 assertions. Documentation Quality #53174008506 passed. Additional tests cover path-bearing CORS origins and localhost Sanctum stateful domains. PR #127 remains Draft/open/unmerged pending independent security review; source-level guard does not establish actual-host configuration or close Issue #42.


## PR #124 permanent service redirect — 2027-01-01

PR #124 exact head 90d8e0d2c6210ebb63021daf67da5a44a015ef15 now uses Next.js permanentRedirect() for renamed service slugs, returning a permanent 308 rather than temporary 307. Web #53174121914 PASS (66/66 source tests, 0 audit advisories, lint/typecheck/build); Browser #53174121869 PASS (107 passed / 4 skipped); Docs #53174121935 PASS. Live Laravel/API Staging redirect integration remains unverified; PR #124 is Draft/open/unmerged.
