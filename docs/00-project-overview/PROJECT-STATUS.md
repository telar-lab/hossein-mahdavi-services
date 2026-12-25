# Project Status and Baseline

**Version:** 2.7.0  
**Status:** Public/Admin textual UX specifications established; quality-gate CI introduced in PR #37; visual design and application implementation remain in progress  
**Last reviewed:** 2026-12-11  
**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otagh Lab

## 1. Purpose

Build a Persian, RTL, responsive website for the Dama Gostar service brand, with a basic admin panel for service-request intake and public content management.

## 2. Client and business context

Content source: Amirhossein Mahdavi (provided the initial business information). The client/brand owner and final publication approver remain as defined in the project agreement.

Public brand/display name: «دما گستر»; tagline: «مهندسی دمای مطلوب، آسایش پایدار». Use the supplied logo/banner artwork unchanged; wording embedded in the images is not to be edited in this phase. The internal project ID HM-SERVICE-001 and repository name remain unchanged.

Client-supplied About copy describes building mechanical installations, HVAC, cooling/heating systems, installation/commissioning, servicing, troubleshooting, and specialized repair of air conditioners, heating packages, and related equipment. Edited draft and source provenance are recorded in docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md.

Service areas received: Sari, Qaemshahr, Neka, Behshahr, Babol, Juybar, and areas near Sari. Working hours and the all-working-days-except-holidays rule are confirmed in open PR #34; public use/adaptation permission for the two supplied brand images is also recorded in #34, with source assets in PR #32. Primary business phone is recorded in open PR #41, stacked on #34. These client-content changes are not yet merged to main. WhatsApp enablement, email, public address, social links, exact service catalogue, and final copy approval remain pending.

Target audiences: household and commercial customers.

## 3. Commercial baseline

- Phase 1 development agreement: 30,000,000 toman.
- Domain, hosting/server, and third-party service charges are separate.
- Estimated Phase 1 duration: 18–28 working days, dependent on timely client inputs and approvals.
- Technical warranty: 60 days after handover, limited to defects in agreed and delivered functionality.
- Optional monthly support was discussed at 1,200,000 toman with limited scope; binding only if present in the final agreement.
- Production setup/deployment work is part of Phase 1; domain and hosting purchases are separate.
- Future phases require separate discovery, scope, and pricing.
- Do not record payment collection arrangements in client-facing documents.
- The signed/final agreement takes precedence over this project summary.

## 4. Phase 1 scope

Included: public Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, Service Request; admin Login, Dashboard, Requests/Details, Services, Portfolio, Blog, General Settings; server-validated request intake; content management; basic technical SEO; responsive implementation; Production deployment.

Request fields: full name, phone, service, city, and area required; exact address, description, image, and preferred contact time optional.

Initial statuses: New, Reviewing, Contact Needed, In Progress, Completed, Cancelled.

Excluded: full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp/call capture, mobile app, AI/advanced automation, ongoing SEO services, monthly content production, and advertising.

Calls and WhatsApp conversations are not automatically captured. Only website-submitted requests are stored.

## 5. Document baseline

Original source texts 1–9 were supplied in the project conversation. Reconciled repository baselines are present. See DOCUMENT-TRANSFER-REGISTER.md and BASELINE-RECONCILIATION-REPORT.md. Reconciled documents are not represented as verbatim transcripts.

## 6. Verified technical evidence and unresolved decisions

Otragh repository inspection confirms Laravel 13.8, Sanctum 4.3, PHP constraint ^8.3, Composer platform PHP 8.4.1, MySQL selected in its environment template, and a React 19/Vite 6/Tailwind 4 SPA frontend.

Laravel + Sanctum + MySQL remains a preferred backend direction, not a final implementation decision. Next.js with server rendering/static generation remains a frontend candidate because public SEO pages must be crawlable. Neither choice is approved for implementation until target-host capabilities and deployment constraints are verified.

Open gates:
- Verify target hosting PHP/MySQL/Node capabilities, SSH/Composer, cron, storage, rewrites, SSL, backups, and resource limits.
- Select SEO-capable frontend rendering/deployment based on host evidence.
- Finalize frontend/API cookie domain, CORS, CSRF, and Sanctum stateful-domain behavior.
- Finalize private file serving, session policy, request retention/deletion, and preferred-contact-time representation.
- Define production monitoring, log retention, backup/restore ownership, and incident/rollback procedure.

## 7. Client information pending

Confirm exact «دما گستر» spelling and tagline; approve edited About copy; verify service areas and working days/hours; provide actual logo/banner files and usage rights; supply verified phone/WhatsApp/email/public address/social links if they should be public; confirm service catalogue, brands/equipment/credentials, portfolio permissions, domain/hosting details. See DAMA-GOSTAR-CONTENT-BASELINE.md.

No unconfirmed content may reach Production.

## 8. Public UX design progress

| Stage | Area | Actual status |
|---|---|---|
| 10.1 | Home | Existing structural/textual specification; prior acceptance is recorded in project history |
| 10.2 | Service Request Form | Existing structural/textual specification aligned with PRD |
| 10.3 | Services Listing and Detail | Existing structural/textual specification |
| 10.4 | Portfolio Listing and Detail | Implementation-ready UX specification merged in PR #8 |
| 10.5 | Blog Listing and Article Detail | Implementation-ready UX specification merged in PR #9 |
| 10.6 | About | Implementation-ready UX specification merged in PR #11 |
| 10.7 | Contact | Implementation-ready UX specification merged in PR #13 |
| 10.8 | Shared public shell and global states | Implementation-ready UX specification merged in PR #15 |

Textual specifications are not Figma source files, deployed UI, or proof of application implementation. The owner does not require separate visual previews in chat; implementation-ready design decisions are recorded in the specifications.

## 9. Admin UX design progress

- Admin Login, shared Admin Shell, and Dashboard: specifications merged in PR #17.
- Requests list/detail/status workflow: specification merged in PR #19.
- Services list/create/edit: specification merged in PR #21.
- Portfolio list/create/edit: specification merged in PR #23.
- Blog list/create/edit: specification merged in PR #25.
- General Settings: specification merged in PR #27.

Phase 1 has one administrator account. No public registration, customer accounts, multi-user role matrix, technician accounts, or full CRM are included.

## 10. Engineering delivery model

The project is led through explicit product, architecture, implementation, QA, CI, and DevOps gates. See `docs/04-architecture/ENGINEERING-DELIVERY-BASELINE.md`.

Required controls:
- Issue-first scope and acceptance criteria.
- Separate feature/fix branches and pull requests; no direct development on `main`.
- Diff review and security review for sensitive changes.
- Automated CI on the exact PR head commit; failed required checks block merge.
- Unit, integration, end-to-end, accessibility, SEO/rendering, security, and manual QA as applicable.
- Staging before Production; explicit owner authorization for Production.
- Backups, tested restore procedure, monitoring, logs, rollback, and release records.
- Documentation, implementation, tests, and project status updated together.

## 11. Current implementation and CI state

The inspected default branch contains project documentation and no confirmed application source tree or runnable application package manifests. No application feature implementation is confirmed.

PR #37 introduces a documentation-integrity GitHub Actions workflow and unit tests for its validator. The workflow's successful run proves only validator unit tests and documentation checks passed, not application build/test coverage. Exact-head status must be verified on the current PR head before merge. Frontend, backend, database, API, browser, accessibility, SEO, and application security checks are not yet executable because application source/manifests are not present. No Staging or Production deployment is evidenced. GitHub branch protection for `main` was observed disabled; required checks are therefore not yet enforced as a repository merge gate.

## 12. Immediate next actions

1. Complete PR #37 review and verify CI on its final exact head SHA.
2. Reconcile all architecture, API, database, and security specifications with ADR-0001.
3. Complete the visual design handoff for Portfolio listing/detail and Blog listing/article detail using the supplied artwork unchanged.
4. Implement in small, reviewable increments with real frontend/backend tests, Staging, and explicit Production authorization.

## 13. Release and truthfulness rules

Every change needs an Issue, testable acceptance criteria, appropriate tests, review, and documentation updates. Never delete, skip, weaken, or bypass tests to make CI green. Failed tests/CI block completion until investigated, fixed, and rerun. Report only tests actually executed and inspected. Production requires explicit project-owner authorization.


## Contract and delivery reconciliation — 2026-12-14 (PR #43 branch)

- PR #43 (docs/42-phase1-contract-decision-register) contains a documentation-only reconciliation. PRD-based semantics now align across the contract reconciliation, Decision Register, Database Design, API Contract and OpenAPI Coverage: canonical statuses are new, reviewing, contact_needed, in_progress, completed, cancelled; service is mandatory for each submitted request; public /blog maps to admin /admin/blog and API resource /api/v1/articles; preferred contact is optional time, not a channel.
- Still OPEN: status transition graph/terminal reopening/Persian labels; preferred-time representation; owner approval of provisional image type/count/size; total request-body limit and host feasibility; request/attachment retention and deletion; general admin-note policy; customer tracking-reference disclosure; Sanctum origin topology; OpenAPI schemas and executable contract tests.
- Clarification: optional request_status_histories.note is event-scoped and append-only; it is not a general mutable admin_notes field. General admin notes remain excluded pending approval.
- Client decision request docs/04-architecture/PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md is an UNSENT draft, not client approval.
- Hosting/server/domain were confirmed not purchased as of 2026-12-11. AzarOnline/cPanel is only the intended direction. Node runtime, PHP 8.4, MySQL 8, SSH/Composer, cron/workers, private storage, upload limits, SSL/DNS and backup/restore remain UNVERIFIED.
- Contract freeze remains BLOCKED. No backend, migrations, auth, request persistence, private uploads, merge or Production action is authorized by this reconciliation.
- Exact-head documentation validation remains NOT VERIFIED: the latest reported Docs run on PR #43 failed before executable steps/logs (steps=null, logs_url=null). No validator/test PASS is claimed.
- PR #43 and PR #48 remain Draft/open/unmerged. The current source reconciliation is not client acceptance and does not authorize implementation.


## API test-design readiness — 2026-12-14

- Added `docs/06-api/PHASE-1-CONTRACT-TEST-MATRIX.md` (v0.1.0) with traceable scenarios for public request intake, idempotency, private uploads/media, status/history, authentication, public content, pagination/errors and operational privacy lifecycle.
- This is a test-design artifact only. It creates no executable tests, OpenAPI schema, endpoint, migration or application code. It does not imply tests passed.
- The matrix separates stable invariants from owner/client, host and implementation gates. CMS/admin CRUD endpoint decomposition remains incomplete.
- PR #43 current head at this check: `1bf65a370dd5ceec3831eadaddf8e1eed692cf08`. Exact-head Documentation Quality run #49310000280 failed; job #151724710095 returned `steps=null`, `logs_url=null`. No validator execution or content failure is evidenced. Validation remains NOT VERIFIED.
- Issue #42 remains OPEN; contract freeze remains BLOCKED. PR #43 and #48 remain Draft/open/unmerged. Backend, migrations, auth, persistence, private uploads, merge and Production remain unauthorized.


## Admin API resource decomposition — 2026-12-14

- Added `docs/06-api/PHASE-1-ADMIN-API-RESOURCE-DECOMPOSITION.md` (v0.1.0), commit `1550c83eec3c3537f16c64b1e12293498fad35f6`. It decomposes request operations, services/categories, portfolio/images, articles/categories, media, business settings and conditional redirects into candidate resource-level API capabilities.
- Candidate routes/methods are proposals only. No endpoint paths, field schemas, PUT/PATCH semantics, deletion/archival policy, preview mechanism or upload behavior is frozen by this artifact.
- Admin UX Roadmap confirms service request, service, portfolio, blog and settings management. Standalone category/media/redirect screen scope still requires reconciliation against detailed UX specifications.
- The API test matrix contains 54 scenarios across request intake, media, status/history, auth, public content and operations/privacy. This is test design only; no automated tests have been created or executed.
- Machine-readable OpenAPI remains gated. CMS field allowlists, publication/archive lifecycle, rich-text sanitization, media lifecycle, cache revalidation and host-dependent auth/upload details remain open.
- PR #43 remains Draft/open/unmerged; Issue #42 remains open. No backend, migrations, auth, persistence, private uploads, merge or Production action was performed or authorized.


## Latest exact-head CI evidence — 2026-12-14

PR #43 head `43e170f84e19374c0cb8d81f2e6e8aac70c2fd09` was checked after the API test matrix and Admin API decomposition documentation commits. Documentation Quality run #49311756027 completed with failure; job #151730898310 returned `steps=null` and `logs_url=null`. No executable validator step or content failure is evidenced. Exact-head documentation validation remains NOT VERIFIED / BLOCKED. Do not retry blindly or weaken workflow/tests.


## UX-reconciled Admin API operation inventory — 2026-12-14

- Added `docs/06-api/PHASE-1-ADMIN-API-OPERATION-INVENTORY.md` (commit `f2d44e8b537144b697bdedcba96cc52a253169e1`). It reconciles the Admin UX Roadmap and detailed Requests, Services, Portfolio, Blog and Settings specifications into the Phase 1 operation inventory, with candidate operation IDs, canonical `/api/v1` prefix, auth classification and test/gate links.
- Scope corrected: standalone CRUD screens for categories, media library and redirects are not present in the Admin UX route inventory. Only embedded category lookups, media upload/attach/detach and supporting redirect behavior are proposed. Do not create standalone management modules without approved scope change.
- Real cross-document conflict recorded: Requests UX describes general internal admin notes, while current DB Design/API Contract exclude them. They remain excluded from implementation until owner decision. Event-scoped status-history note is not equivalent to general notes.
- Article UX permits multi-select only if supported by DB; current DB has nullable single `category_id` and no junction table. Current contract therefore one optional category per article. Multi-category requires an explicit change.
- Portfolio publication requires approved real work and normally a featured image; text-only exception needs owner approval. Settings address visibility defaults private; public settings must be an allowlist.
- Candidate action routes and operation IDs are not frozen OpenAPI. No endpoint, schema, migration, test or application code created. Contract/host/G4 gates remain.


## CMS contract-test coverage extension — 2026-12-14

- Extended `docs/06-api/PHASE-1-CONTRACT-TEST-MATRIX.md` in commit `89ee59df52fe634cb2fec81547fe0517578bc827`.
- Added test-design suites for service draft/activation/publication separation and historical relations; portfolio owner approval, featured image, gallery and redirects; article sanitization, single optional category and publication lifecycle; settings public-field allowlist/address privacy; shared media ownership/retention; redirect atomicity and loop prevention.
- The extension exposes rather than hides UX/data conflicts: general admin notes remain excluded pending owner decision; current DB supports one optional article category; category/media/redirect standalone admin screens are not in Phase 1 UX.
- These are written acceptance scenarios, not executable tests. No test suite or OpenAPI validation was executed. Contract freeze remains blocked by owner/host/security/design gates.


## Latest exact-head CI evidence — 2026-12-14

PR #43 exact head `87ee3f723676baa47e715d3a9c749c2bb6121d36` triggered Documentation Quality run #49312688739, which completed with failure. Job #151734226340 returned `steps=null` and `logs_url=null`. No executable validator step or content failure is evidenced. Exact-head validation remains NOT VERIFIED / BLOCKED. Do not retry blindly or weaken workflows.


## Mandatory future-phase readiness principle — 2026-12-14

- Added `docs/04-architecture/ARCHITECTURE-EVOLUTION-AND-FUTURE-PHASE-READINESS.md` (commit `bc9d955105d245f88ef69938469ac504d57e024a`).
- This makes explicit that Phase 1 must be useful independently while preserving a safe additive evolution path for later approved phases already documented in project roadmap/reports. Avoid future core rewrites, destructive data migrations, duplicated business rules and unstable interfaces.
- It does **not** authorize speculative modules/tables/screens, microservices, queues, integrations or future workflows. It requires modular-monolith boundaries, stable/versioned contracts, data/history preservation, migration compatibility, centralized authorization, provider adapters when needed, and an evolution checklist for every material Phase 1 design.
- Database Design principles now explicitly require future-phase-safe schema evolution (commit `f8781fa0be98032e1fead8346fd52b29e33906b0`).
- This is a design standard, not evidence that the current application already conforms. Backend implementation remains blocked by contract, hosting, security/privacy, G4 and CI evidence gates.


## Phase 1 / future capability compatibility matrix — 2026-12-14

- Added `docs/04-architecture/PHASE-1-FUTURE-CAPABILITY-COMPATIBILITY-MATRIX.md`, commit `1f317836943e481bcdcb5b1956d2e7ed6c2b85ae`.
- Maps Phase 1 identity, catalogue, requests, portfolio, articles, media, settings, audit/history and API boundaries to future concepts already named in Database Design (customers, technicians, appointments, work orders, invoices/payments, products/inventory, expenses, notifications and integrations).
- Explicitly preserves key domain distinctions: request ≠ customer/work order/appointment/invoice; service definition ≠ service execution; media file ≠ attachment; request history ≠ generic event bus; public content/settings ≠ operational truth.
- This is a review checklist, not proof of source-code conformance. No schema/code/future module changed or implemented.


## Database query/index plan — 2026-12-14 (Draft PR #54)

- Added `docs/05-database/ADMIN-QUERY-AND-INDEX-PLAN.md` in PR #54, based on PR #43 contract branch.
- Defines candidate Phase 1 query patterns/indexes for requests, history, attachments, public content, slugs and redirects; includes composite-index tradeoffs and exact/prefix vs substring search constraints.
- No migrations, application query changes, DB provisioning, EXPLAIN/ANALYZE, or performance validation were performed. Index list is not an instruction to create every candidate.
- PR #54 is Draft/open/unmerged. Issue #42 remains OPEN; backend implementation is still blocked by unresolved contracts and missing host evidence.


## Featured-media FK index reconciliation — 2026-12-14

- PR #54's query/index plan now includes candidate IDX-23–IDX-25 for the featured-media FK columns on services, portfolio projects and articles.
- The settings media relation remains undefined in the FK matrix; no speculative field/index was added.
- This is a documentation coverage correction only. Verify engine-generated FK index and composite coverage before any migration. No database, EXPLAIN or performance test was executed.


## Index candidate count reconciliation — 2026-12-24

- Cross-document audit found the index register contains 25 entries (IDX-01–IDX-25), while its closing note still referred to 22 indexes. PR #54 corrects the note to 25 listed candidates and explicitly states this is an inventory count, not a physical-index target.
- No migration, database, EXPLAIN/ANALYZE or performance validation was performed. PR #54 remains Draft/open/unmerged; Issue #42 remains open.


## PR #54 cross-branch contract correction — 2026-12-25

- Corrected stale general admin-notes wording in the PR #54 branch copy of the Admin API Operation Inventory. The Phase 1 baseline excludes general mutable admin notes; only the optional append-only status-history event note remains. Legacy Requests wireframe wording is stale until formally revised. Reintroduction requires a formal owner-approved scope/data-model change.
- PR #54 still contains a candidate query/index plan with 25 candidate index rows. No MySQL database, migrations, EXPLAIN/ANALYZE or performance validation was run. Candidate indexes are not approved schema.
- Previous exact-head Documentation Quality run #51625688527 failed before executable steps were exposed (runner_id=0, steps=[]). Treat as NOT VERIFIED, not content failure. A new exact-head run is pending after this correction.


## PR #54 index candidate register completeness — 2026-12-25

- Reconciled §5 query candidates with §8 index register in `ADMIN-QUERY-AND-INDEX-PLAN.md`. Added IDX-26–IDX-32 for category lookup, conditional service/portfolio/article category filters, one portfolio list-order alternative, and conditional unique admin email lookup.
- Current candidate register count is 32 (IDX-01–IDX-32). These are conditional/provisional; no index should be created without exact query/engine/FK/left-prefix/EXPLAIN evidence. No MySQL or performance validation was performed.
- PR #54 remains Draft/unmerged; exact-head Documentation Quality CI is pending.


## PR #54 FK index coverage map — 2026-12-25

- Added §8.2 in `ADMIN-QUERY-AND-INDEX-PLAN.md`, mapping all 15 defined child-side FK columns plus one unresolved business-settings media relation (16 FK-matrix rows) to candidate index coverage or explicit engine-generated-index verification.
- The unresolved business-settings media relation is not treated as an implemented FK. No index is invented until the settings schema defines the relation.
- This remains a proposal. Exact MySQL engine/version, FK auto-index behavior, composite left-prefix coverage and write cost are unverified; no DB, migrations, EXPLAIN/ANALYZE or performance tests were run. Exact-head Docs CI pending.
