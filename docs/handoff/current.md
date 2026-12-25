# Current Engineering Handoff — HM-SERVICE-001

**Project:** Dama Gostar Service Platform  
**Repository:** https://github.com/telar-lab/hossein-mahdavi-services  
**Project ID:** HM-SERVICE-001  
**Handoff date:** 2026-12-14  
**Canonical brand:** «دما گستر»  
**Central Engineering System baseline:** v1.0.0 — 66d6cc02784a8145c165dcae26908dd74da2dedc (approved immutable baseline)  
**Project-local Skills:** provisional pilot pinned to central PR #27 commit 75b163b47a2a2ab358ecffee4de447a2992a29cb; not central-approved/released.

## 1. Current repository work

- **PR #48** — https://github.com/telar-lab/hossein-mahdavi-services/pull/48 — public frontend UX implementation, branch feat/35-premium-public-ux, Draft/open/unmerged. Public frontend source exists on this branch. G4 design handoff remains BLOCKED; no application UI/CSS changes are permitted outside accepted design handoff. Browser visual QA and exact-head CI are NOT VERIFIED.
- **PR #43** — https://github.com/telar-lab/hossein-mahdavi-services/pull/43 — documentation-only Phase 1 database/API/privacy/security contract reconciliation, branch docs/42-phase1-contract-decision-register, Draft/open/unmerged. Current branch files include the reconciliation, decision request pack, DB/API updates, FK matrix, OpenAPI coverage, Event Log and handoff.
- **Issue #42** — https://github.com/telar-lab/hossein-mahdavi-services/issues/42 — remains OPEN. Contract freeze and implementation gates are not closed.
- Do not infer a current exact branch SHA from historical comments; re-fetch PR metadata/workflow evidence before making an exact-head claim. The latest reported Docs run failed before executable steps/logs (steps=null, logs_url=null): validation NOT VERIFIED, not PASS.

## 2. Phase 1 product boundary

Phase 1 includes a public service website, one protected administrator, website-submitted service requests, request lifecycle operations, and content management for services, portfolio, blog and business settings. It excludes full CRM, customer portal, dispatch/work orders, scheduling, accounting, inventory, ecommerce/payments, automated SMS/WhatsApp capture, mobile apps and AI automation.

Actual delivery remains PARTIAL:
- Public Home, About, Services, Contact, Blog, Portfolio and Request-related public routes are represented in the frontend branch with content/activation gates as documented.
- Service-detail routes remain disabled/noindex pending approved exact service catalogue.
- Request submission remains inactive; no live request persistence.
- Backend/API, database migrations, admin authentication, admin dashboard/request workflow and CMS are NOT implemented.
- Portfolio and Blog are static empty states; no approved case studies/articles or CMS.
- No Staging or Production release is evidenced.

## 3. Canonical contract decisions reconciled to PRD

1. Request status machine values: new, reviewing, contact_needed, in_progress, completed, cancelled. Transition graph, terminal/reopen behavior and final Persian labels remain open for owner/client approval.
2. Service is required for every submitted request; generic/no-service requests are excluded. Only active/published approved services may be selected.
3. Public routes are /blog and /blog/[slug]; admin routes are /admin/blog, /admin/blog/new, /admin/blog/[id]/edit; API resource is /api/v1/articles. No public /articles route is implied.
4. Preferred contact means optional preferred **time**, not a channel. Exact representation (time window vs absolute datetime vs omission) remains owner/client decision.
5. Customer image upload proposal (JPEG/PNG/WebP, 5 MB/image, max 3) is provisional, not approved. Direct multipart is preferred only if host request-size constraints support it.
6. General mutable admin notes are excluded pending approval. Optional request_status_histories.note is event-scoped, actor/time-bound and append-only; it is not a general notes module.

## 4. Remaining owner/client decisions

- Status transitions, terminal states/reopening and Persian labels.
- Preferred contact time representation.
- Upload policy approval; total request-body limit after host verification.
- Request/attachment retention, deletion/anonymization, legal hold and backup-expiry policy.
- General admin-note inclusion and, if included, edit/delete/audit/export policy.
- Whether a customer-facing tracking reference is shown and its disclosure rules.
- Final service catalogue and verified public content.
- Monitored administrator recovery/notification channel, recovery expectations and incident responsibilities.

The decision request at docs/04-architecture/PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md is an UNSENT draft. It is not approval evidence.

## 5. Hosting and architecture

ADR-0001 remains the approved architecture baseline: Modular Monolith, Next.js App Router + TypeScript, Laravel 13 + PHP 8.4 target, MySQL 8, REST /api/v1, Laravel Sanctum. Do not change it without a new ADR and explicit approval.

Owner context confirms hosting/server/domain had NOT been purchased as of 2026-12-11. AzarOnline with cPanel is intended direction only. Node/Next.js process support, PHP 8.4, MySQL 8, SSH/Composer, cron/queue workers, private storage, upload/request limits, SSL/DNS and backup/restore remain UNVERIFIED. Do not implement backend or freeze topology/upload transport until evidence exists.

## 6. Required sequence

1. Obtain owner/client decisions and verified service/public-content facts.
2. Verify actual host plan and runtime capabilities when purchased.
3. Close Issue #42: DB/API/privacy/security contracts, machine-readable OpenAPI 3.1, error/pagination/upload/idempotency/private-media schemas and contract tests.
4. Complete accepted G4 design handoff before any further application UI/CSS work.
5. Implement backend/admin authentication and end-to-end request persistence only after gates close.
6. Implement admin request lifecycle and CMS, then integrate public content/request UI.
7. Run exact-head CI, integration/security/E2E/accessibility/SEO QA, Staging, backup/restore and client acceptance.
8. Production only with explicit owner authorization.

## 7. Governance and validation boundaries

- No merge of PR #43 or #48, no Production deployment, DNS/domain, billing, backend/API/database/auth or infrastructure changes without explicit approval.
- Do not weaken workflows or tests to obtain a green check.
- GitHub Actions runner failures before executable steps are infrastructure/runner evidence, not application test failure and not PASS. Current validation status remains NOT VERIFIED until executable steps and exact-head success are visible.
- Vercel Preview rate-limit errors do not establish application build correctness. Do not buy/upgrade or change billing.
- G4 remains BLOCKED. No browser visual QA, accessibility, responsive or screen-reader pass is claimed.
- Keep this handoff, Project Status, Document Transfer Register, Event Log, PR comments and Notion synchronized after material work.

## 8. Canonical working documents

- Product audit: docs/01-product/PRD-CONFORMANCE-AUDIT-2026-12-14.md
- Contract reconciliation: docs/04-architecture/CONTRACT-CONFLICT-RECONCILIATION-2026-12-14.md
- Decision register: docs/04-architecture/PHASE-1-CONTRACT-DECISION-REGISTER.md
- Owner/client decision request (unsent): docs/04-architecture/PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md
- DB design and FK matrix: docs/05-database/DATABASE-DESIGN.md, docs/05-database/FOREIGN-KEY-AND-DELETE-MATRIX.md
- API contract/coverage: docs/06-api/API-CONTRACT.md, docs/06-api/OPENAPI-CONTRACT-COVERAGE.md
- UX/G4: docs/02-ux/UX-FOUNDATION-AND-DESIGN-GATE-RECONCILIATION.md, docs/02-ux/DAMA-GOSTAR-ART-DIRECTION-V2.md
- Event Log: docs/engineering/event-log.md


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


## 15. Database query/index plan — 2026-12-14

- **PR #54** — https://github.com/telar-lab/hossein-mahdavi-services/pull/54 — Draft/open/unmerged; branch `docs/54-phase1-database-query-index-plan`, based on PR #43 contract branch at `acf63ae91afed299b08b7caea6aed92278a2b8c9`.
- Added `docs/05-database/ADMIN-QUERY-AND-INDEX-PLAN.md`: Phase 1 request list/search/filter/detail/history/attachment query patterns, content publication queries, candidate single/composite indexes, FK/unique-index overlap, deterministic pagination, and EXPLAIN/ANALYZE evidence requirements.
- Search semantics are deliberately not invented: exact/prefix vs substring matching for Persian names/phones remains an API/UX decision; arbitrary substring search is not claimed to be B-tree efficient.
- All indexes are candidates only. No MySQL host/DB was provisioned, no migrations or app queries changed, and no EXPLAIN/ANALYZE or performance test ran.
- Issue #42 remains OPEN; host plan/version, owner decisions, retention/privacy, upload and Sanctum topology, OpenAPI and exact-head validation gates remain.


## 17. Featured-media FK index reconciliation — 2026-12-14

- Updated `docs/05-database/ADMIN-QUERY-AND-INDEX-PLAN.md` on PR #54 with candidate index coverage for `services.featured_media_id`, `portfolio_projects.featured_media_id` and `articles.featured_media_id` (IDX-23–IDX-25).
- The FK/Delete Matrix already defined those media references, but the original query/index candidate table omitted the child-side FK columns.
- The business-settings logo/media relation remains structurally undefined; no column name or index is invented. Add coverage only after the settings relation is specified.
- Candidates are not migrations: verify engine-created FK indexes and existing composite coverage to avoid duplicates. No database, migrations, EXPLAIN or performance test was run.


## Index candidate count reconciliation — 2026-12-24

- PR #54 index plan contains 25 candidate rows, IDX-01–IDX-25; a stale sentence said 22. The plan now correctly states 25 and clarifies that candidate count does not mean all candidates should become physical indexes.
- No database or migration work was performed. Engine FK auto-index behavior, composite left-prefix coverage, duplicate indexes and query plans remain unverified until the exact MySQL-compatible host/engine is available.
- PR #54 remains Draft/open/unmerged; Issue #42 remains open.


## Query/index branch consistency correction — 2026-12-25

- Cross-branch review of PR #54 found that its copy of the Admin API Operation Inventory retained stale wording for general admin notes, even though its Database Design and API Contract already exclude general mutable admin notes from Phase 1.
- Corrected the inventory on PR #54's branch: the legacy Requests wireframe section is stale; no general notes field/table/UI/API is in scope. Only an optional append-only note attached to an individual status-history event remains. Reintroduction requires a formal owner-approved scope/data-model change.
- PR #54 query/index proposal remains candidate-only: 25 candidate index rows, no migrations or MySQL EXPLAIN/ANALYZE. Its prior Documentation Quality run #51625688527 failed before any executable steps (runner_id=0, empty steps); that is NOT VERIFIED, not a content failure or PASS. New exact-head CI is pending.


## Query/index candidate register completeness — 2026-12-25

- Further review found that §5 of `ADMIN-QUERY-AND-INDEX-PLAN.md` described conditional query indexes not yet represented in the §8 candidate register. Added IDX-26–IDX-32 for active category lookups, conditional service/portfolio/category filters, the single portfolio list-order alternative, and the conditional unique admin email lookup.
- The candidate register now contains 32 rows (IDX-01–IDX-32). Conditional candidates are not instructions to create indexes: omit when the query is not in the frozen contract or an equivalent FK/left-prefix index already exists. For portfolio ordering, choose only one strategy after UX ordering is frozen.
- No database, migrations, MySQL EXPLAIN/ANALYZE, or performance tests were run. Exact-head Docs CI is pending for the updated PR #54 branch.


## Foreign-key index verification register — 2026-12-25

- Added §8.2 to `ADMIN-QUERY-AND-INDEX-PLAN.md` to map every FK/Delete Matrix relation to its child-side column and candidate index or engine-generated-index verification requirement.
- The FK matrix has **15 defined child-side FK columns plus one unresolved business-settings media relation** (16 rows total). The unresolved settings relation is not treated as an implemented FK and cannot receive an index candidate until its column is defined.
- This is a verification register, not a physical index prescription. Exact MySQL engine/version, auto-created FK indexes, composite left-prefix coverage and write cost must be inspected before migrations. No DB provisioning, migration or EXPLAIN/ANALYZE was run.
