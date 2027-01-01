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


# Project Status and Baseline

**Version:** 3.1.0  
**Status:** Public frontend (PR #79), Laravel API backend (PR #86), authenticated admin console (PR #87), public CMS integration (PR #88) and provider-neutral notification worker core (PR #89) are implemented and exact-head automated CI validated; all remain Draft/open/unmerged. Host integration, privacy approval, private media, real SMS delivery, manual acceptance and release gates remain open.  
**Last reviewed:** 2026-12-31  
**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otragh Lab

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

Request fields: full name, phone, service, city and area required; address, description and preferred contact time optional. Customer request-image uploads are excluded from Phase 1.

Initial statuses: New, Reviewing, Contact Needed, In Progress, Completed, Cancelled.

Excluded: full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payments, marketing/bulk SMS, inbound SMS capture, WhatsApp automation, customer request-image uploads, mobile app, AI/advanced automation, ongoing SEO services, monthly content production, and advertising. Transactional SMS is included under the owner-authorized Phase 1 scope.

Calls and WhatsApp conversations are not automatically captured. Only website-submitted requests are stored.

## 5. Document baseline

Original source texts 1–9 were supplied in the project conversation. Reconciled repository baselines are present. See DOCUMENT-TRANSFER-REGISTER.md and BASELINE-RECONCILIATION-REPORT.md. Reconciled documents are not represented as verbatim transcripts.

## 6. Verified technical evidence and unresolved decisions

Otragh repository inspection confirms Laravel 13.8, Sanctum 4.3, PHP constraint ^8.3, Composer platform PHP 8.4.1, MySQL selected in its environment template, and a React 19/Vite 6/Tailwind 4 SPA frontend.

Architecture is approved by ADR-0001: Next.js App Router + TypeScript frontend, Laravel 13 / PHP 8.4 modular-monolith API, MySQL 8 and Sanctum SPA/session authentication under REST /api/v1. Public frontend candidate, backend APIs and authenticated admin console are implemented on Draft PRs #79, #86 and #87 respectively. This does not certify target-host feasibility: Node/Passenger/Next.js SSR, private storage, worker capability, cookie/CORS/CSRF/trusted-proxy settings and Dama/Otragh process/filesystem isolation remain unverified.

Open gates:
- Verify target hosting PHP/MySQL/Node capabilities, SSH/Composer, cron, storage, rewrites, SSL, backups, and resource limits.
- Select SEO-capable frontend rendering/deployment based on host evidence.
- Finalize frontend/API cookie domain, CORS, CSRF, and Sanctum stateful-domain behavior.
- Finalize shared content-media private/public delivery and approved file policy; request-image upload remains excluded. Preferred-contact-time enum is resolved.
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

The current delivery is split across Draft/open/unmerged candidates; none is on main or released:

- **PR #79 — public frontend:** latest integration candidate is still Draft/open/unmerged. Its earlier exact-head Web/Browser/Documentation checks passed; this validates the public static frontend candidate only.
- **PR #85 — API contract and governance:** OpenAPI 3.1 inventory contains 62 unique operationIds across 52 paths. Documentation Quality passed on its recorded exact heads; contract/documentation validation does not imply runtime behavior.
- **PR #86 — Laravel backend:** exact head `326c9fa1a72c21327a7b6e5c0274664d5b149646` passed Backend Quality #52471177173 and Documentation Quality #52471177184. PHP 8.4 suite: 67 tests / 2,272 assertions passed against both SQLite and MySQL 8.0 CI service container; Composer audit reported no advisories for the dependency set resolved in that run. Implemented request intake/idempotency/history/outbox intent, admin request lifecycle/dashboard, Sanctum session/CSRF/admin identity, services/categories, articles, portfolio, typed settings, notification administration and audit middleware.
- **PR #87 — authenticated admin console and gated public intake:** current exact head `7059fb4957698794d206f7bc43979c7008f5d0ea` passed Web #52474067539, Browser #52474067510 and Docs #52474067645. Web: 52 source tests, dependency audit, lint, typecheck and production build passed. Browser: 59 passed / 4 expected skips across Chromium, Firefox and WebKit; Chromium axe WCAG 2.2 AA passed. Admin login, protected dashboard, request workspace, services/articles/portfolio create/edit/publish/unpublish/archive, settings and notification surfaces have automated source/browser coverage. Public request form has active-service selection, required/optional fields, Idempotency-Key UUID and receipt reference display, with no attachments or public lookup. It is gated by `NEXT_PUBLIC_REQUEST_INTAKE_ENABLED`, default false in `.env.example`; CI enabled it only for mocked browser tests. Unpublish/archive require confirmation. Browser artifact #18124937116 contains 21 evidence files.

These are candidate CI results, not merged or deployed functionality. Admin browser tests use controlled API mocks and do not prove live backend/session integration. No host-specific AzarOnline validation, manual G4/client acceptance or Production runtime is claimed. Media upload/gallery delivery remains fail-closed; SMS worker/provider delivery is not activated. Composer.lock/locked install remains a merge/release gate.

## 12. Immediate next actions

1. Complete independent review and manual G4/owner-client acceptance for the public and admin candidates; preserve Draft state until evidence is recorded.
2. Integrate and verify the Next.js public content surfaces against the Laravel CMS/API without exposing drafts or unapproved content; keep public request intake closed until privacy/security/rate-limit and host gates are satisfied.
3. Complete remaining CMS lifecycle/category workflows and shared content-media pipeline only after private-storage, MIME/size/dimension and host policies are approved.
4. Complete transactional notification worker, provider adapter and report polling only after client-owned provider account/line/plan/templates and operational controls are approved; no live SMS before then.
5. Commit and review composer.lock; verify exact AzarOnline Node/Passenger/SSR, Sanctum/CORS/CSRF, worker, private storage and Dama/Otragh process/filesystem/resource isolation.
6. Complete privacy/legal/retention, admin session/rate-limit, backup/restore/RPO/RTO, monitoring/incident/rollback, Staging and independent security/functional QA.
7. Merge/release only after required checks and independent review are verified; Production requires explicit owner authorization. Domain/DNS remain deferred until final release.

## 13. Release and truthfulness rules

Every change needs an Issue, testable acceptance criteria, appropriate tests, review, and documentation updates. Never delete, skip, weaken, or bypass tests to make CI green. Failed tests/CI block completion until investigated, fixed, and rerun. Report only tests actually executed and inspected. Production requires explicit project-owner authorization.


## Contract and delivery reconciliation — 2026-12-14 (PR #43 branch)

- PR #43 (docs/42-phase1-contract-decision-register) contains a documentation-only reconciliation. PRD-based semantics now align across the contract reconciliation, Decision Register, Database Design, API Contract and OpenAPI Coverage: canonical statuses are new, reviewing, contact_needed, in_progress, completed, cancelled; service is mandatory for each submitted request; public /blog maps to admin /admin/blog and API resource /api/v1/articles; preferred contact is optional time, not a channel.
- Still OPEN: status transition graph/terminal reopening/Persian labels; preferred-time representation; owner approval of provisional image type/count/size; total request-body limit and host feasibility; request/attachment retention and deletion; general admin-note policy; customer tracking-reference disclosure; Sanctum origin topology; OpenAPI schemas and executable contract tests.
- Clarification: optional request_status_histories.note is event-scoped and append-only; it is not a general mutable admin_notes field. General admin notes remain excluded pending approval.
- Client decision request docs/04-architecture/PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md is an UNSENT draft, not client approval.
- Owner confirmation 2026-12-28: Dama Gostar uses the exact same AzarOnline cPanel account/server as Otragh. The non-secret Otragh host dossier baseline is transferable. PHP 8.4/MySQL 8.0.34, cPanel capabilities, Cron (minimum one minute), 128 MB PHP memory, no usable SSH/Terminal and CI-based Composer/build are recorded. Node.js/Passenger/Next.js SSR, persistent worker and off-host restore remain UNVERIFIED. Domain purchase/DNS are deferred to final release.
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


## API field-level contract update — 2026-12-14 (unmerged PR #53)

- Issue #53 / PR #53 adds a field-level API contract register at `docs/06-api/PHASE-1-API-FIELD-CONTRACT-REGISTER.md`, stacked on PR #43's contract reconciliation branch.
- The register separates public DTOs, authenticated admin DTOs, write payloads and private media references for every Phase 1 resource.
- It resolves two source inconsistencies against the current DB/API baseline: general `admin_notes` remain excluded (only event-scoped history note is retained), and articles have one optional category, not multi-category, until an approved schema change.
- Contract test IDs are linked as acceptance-design evidence only. No automated tests or OpenAPI validation were created/executed by this work.
- Issue #42 remains OPEN and contract freeze remains BLOCKED. Backend, migrations, authentication, request persistence and private upload implementation remain gated.
- PR #53 is Draft/open/unmerged; do not treat its branch-only documentation as merged canonical main.

 
### PR #53 exact-head validation checkpoint — 2026-12-14

Head `0e90fc998fd292e328fd86423c3177aea97398db` triggered Documentation quality run #49349762549. Job #151867468375 failed before exposing executable steps; steps endpoint was empty and log download returned BlobNotFound/404. Exact-head validation is NOT VERIFIED, not PASS and not an evidenced content defect. No workflow weakening or blind retry.


## Media and redirect operation coverage — 2026-12-14

- Issue #55 / Draft PR #56 adds a dedicated coverage proposal and supplements the API operation inventory, field-level contract register and contract-test matrix.
- A missing shared admin content-media upload operation was identified for featured media and settings media references. Candidate flow: authenticated shared-content-media upload, resource-specific attachment validation, publication-aware public delivery. The current media schema has no persisted purpose/staging-state column; staged is derived from a private unreferenced media row. No standalone media library is added.
- Private request attachments remain isolated from shared content media; per-request authorization and private/no-store delivery remain mandatory.
- Published resource slug changes must persist redirect records atomically with the slug update; public resolution remains in the Next.js server layer.
- Candidate test-design IDs MED-014–024 and RED-005–008 were added. No executable tests, OpenAPI, backend, migrations or storage implementation were created.
- PR #56 is stacked on PR #53 and remains Draft/open/unmerged. Issue #42 remains OPEN; owner approval, retention, media policy and hosting limits remain unresolved.


## Media contract consistency correction — 2026-12-24

- Reconciled the media upload proposal with the current logical DB model and FK/Delete Matrix.
- Corrected stale test scenarios MED-015/016 that still referred to a persisted media purpose; now they validate MIME/signature and cross-class relation rejection.
- Clarified that admin content uploads may remain private/unattached as staged content media, while request intake must create request and attachment relations atomically. No persisted purpose/staging-state column is introduced.
- Documentation-only; no endpoint, migration, DB schema or executable test changed. PR #56 remains Draft/open/unmerged; exact-head validation is not verified.


## Phase 1 API operation-to-test traceability — 2026-12-24

- Issue #65 / Draft PR #66 adds operation-level contract test design for requests/dashboard/history, services, portfolio/gallery, articles, settings and public categories.
- All 50 primary operation rows in the UX-reconciled inventory now reference test IDs or explicit owner/host gates; supplemental media/redirect operations are also mapped.
- Cross-document static audit checked 145 test ID definitions: no duplicates and no undefined operation references.
- Live PR #66 state: Draft/open/unmerged; current head `b876749a62de939eeb8eba3489ef2c50e1c143b6`, base PR #56 head `575b35cc98611b13f4a1f209fe731178b5458bd8`.
- Exact-head Documentation Quality run #51616664977 completed with failure; job #159541973036 returned `steps=null` and `logs_url=null`. No validator step is evidenced; validation is **NOT VERIFIED**, not PASS or an evidenced content failure. No blind retry or workflow weakening.
- This is documentation/test-design only. No executable tests, OpenAPI validator, endpoint, migration or backend implementation was created or run. Issue #42 remains open.


## Issue #65 consistency correction — 2026-12-25 (PR #67 branch)

- Corrected stale wording in the 50-operation Admin API Inventory that described general admin notes as an unresolved conflict.
- The current Phase 1 baseline consistently excludes general mutable `admin_notes`; only an optional append-only status-history event note is retained. The older Requests wireframe note section is stale and must not drive implementation. Reintroduction requires a formal owner-approved scope/data-model change.
- Documentation-only correction on Draft PR #67. Issue #42 remains open; no OpenAPI freeze, executable API tests, backend, migration, client approval or deployment is claimed. Exact-head CI is pending.

## PR #67 cross-document audit and exact-head Docs validation — 2026-12-25

Completed a bounded cross-document consistency pass across the Phase 1 operation inventory, field-level contract register, API Contract, OpenAPI Coverage and contract-test matrix.
- Removed the orphaned duplicate numbered contract gate from the operation inventory.
- Aligned OpenAPI coverage with the required typed success data, pagination metadata/defaults and the canonical 400/422 error-code semantics.
- Repaired the Markdown endpoint table so supplemental media/redirect rows remain part of the same table; removed duplicated private-data disclosure wording.
- Reconciled the stale claim that all CON-01–06 remain unresolved with the current partial resolutions and still-open owner/host decisions.
- Added `tests/docs/test_api_contract_consistency.py`; the exact-head workflow executed 9 Python documentation tests, all passed.

PR #67 exact head `c4a4ec15a49abff694775f7a3ee2dee9f99e76e8`; Documentation Quality run #51790052954 completed SUCCESS. The job executed the documentation-validator unit tests and repository documentation validation successfully. This is documentation integrity and static consistency evidence only; it is not OpenAPI schema validation, executable API/backend/database/security tests or implementation authorization.

Issue #42 remains OPEN/BLOCKING until owner/host decisions, final schemas, executable contract/security tests and exact-head evidence satisfy its exit criteria. No backend, migrations, auth, request persistence, private uploads, merge or deployment is authorized by this documentation work.


## PR #56 exact-head Docs CI rerun — 2026-12-25

- Current PR #56 head `575b35cc98611b13f4a1f209fe731178b5458bd8`: Documentation Quality run #51615449462 attempt 2 / job #160075008832 SUCCESS on GitHub-hosted Ubuntu 24.04.
- The first attempt failed before steps/logs were available; targeted retry executed the full documentation validator and repository documentation validation successfully.
- Scope remains documentation/contract proposal only. No OpenAPI schema validation, application/API tests, backend, database, storage, upload security, hosting or deployment is verified. PR #56 remains Draft/unmerged; Issue #42 remains open.

## Quality-first delivery and exact-head reconciliation — 2026-12-25

Owner decision: the one-week delivery target is withdrawn. Active project delivery now follows the quality-first, evidence-gated milestones in [Issue #76](https://github.com/telar-lab/hossein-mahdavi-services/issues/76); historical [Issue #75](https://github.com/telar-lab/hossein-mahdavi-services/issues/75) is closed as superseded. There is no fixed Production date.

PR #56 remains a documentation/contract proposal only. Issue #42 is still open and blocks backend, API, database migrations, authentication, request persistence and private-upload implementation until the applicable contracts and owner/host decisions are accepted.

Exact-head reconciliation: commit `4af910700d36022a72233d43097fbc07b8cd658d` changes only `docs/00-project-overview/DOCUMENT-TRANSFER-REGISTER.md`; the Event Log, Current Handoff and Project Status on this branch did not contain that commit's validation addendum. The earlier Documentation Quality PASS #51615449462 attempt 2 / job #160075008832 applies to SHA `575b35cc98611b13f4a1f209fe731178b5458bd8` only. No workflow run was returned for `4af910700d36022a72233d43097fbc07b8cd658d`; it remains NOT VERIFIED.

After this reconciliation, the branch requires fresh exact-head Documentation Quality validation. A passing documentation workflow will not validate OpenAPI, executable API tests, backend, database, storage, upload security, host capabilities or deployment.

All project records must remain consistent with the fixed Modular Monolith architecture and Phase 1 exclusions. GitHub-hosted Actions on `ubuntu-24.04` only; no local/self-hosted runner. No fabricated business facts, merge, deployment, DNS, hosting purchase, secrets/access/billing/visibility change or destructive migration without the applicable approval.


## PR #53 contract reconciliation incorporated — 2026-12-25

Current PR #53 field-level contract register head `ca02940ecf06408430737e0f0eec296d139cf290` is now an explicit parent of this PR #56 branch. Its correction is carried into this branch's API operation inventory: general mutable `admin_notes` are excluded from Phase 1; only the optional append-only status-history event note remains. This is a documentation reconciliation, not client approval or implementation authorization. PR #53 exact-head Documentation Quality run #51778357638 passed (validator and repository docs validation). Issue #42 remains open.


## Contract consistency correction — 2026-12-26

A dedicated documentation branch, `docs/42-contract-conditional-attachments-atomicity`, was created from PR #67 head `c69defa4f5b905e1cbdd0a6501f0ce1d75d6c1d2`. It reconciles the cross-layer contract rather than implementing product behavior:

- Customer request-image uploads are conditional and excluded from the Phase 1 baseline unless explicitly owner-approved. No request-attachment table, request field, upload endpoint, storage object or migration is authorized before approval and verified host/private-storage evidence.
- Preferred contact is an optional Select; its options and persisted representation remain unresolved.
- `request_reference` is the proposed canonical domain/API term for a non-guessable reference, distinct from internal `id`; physical column naming, customer disclosure and lookup remain open.
- Request creation plus exactly one initial `new` history event is atomic. Every approved status transition plus exactly one immutable event is atomic; history-write failure rolls back the state change; stale concurrent updates cannot overwrite newer state.
- History actor type/identity, initial system-vs-admin attribution and historical readability after admin deactivation remain explicit contract requirements/decisions; no nullable-user-ID-only schema is frozen.
- Canonical request paths are defined relative to `/api/v1` and explicitly listed in API Contract.

Added regression coverage in `tests/docs/test_api_contract_consistency.py` for conditional attachment scope and history/atomicity invariants. This branch has not yet been validated by GitHub Actions at its final head. Issue #42 remains OPEN/BLOCKING; no backend, migration, merge, deployment, DNS/hosting change or client communication was performed.


## PR #82 Documentation Quality validation — 2026-12-26

- PR #82 head: `2075dafdb9cadc3a2eb3ed9d74925816c84458bf`.
- GitHub Actions Documentation quality run #52001034051: SUCCESS; job #160781078877, GitHub-hosted `ubuntu-24.04`.
- The PR merge-ref checkout was `4b0b94a5d62c2829d086400ba7f581078bda2e87` (PR head merged with base for pull-request validation).
- All 12 Python unit tests passed, including the new conditional-attachment and history/atomic-concurrency regression tests. Repository documentation validation passed (required files, UTF-8 and local links).
- This is documentation/test-design validation only. It is not OpenAPI schema validation, application/API/backend/database/security testing or host evidence. PR #82 is open and no merge was performed; Issue #42 remains OPEN/BLOCKING.


## PR #82 follow-up validation — 2026-12-26

After the status/handoff evidence update, PR #82 head `368c961ff5210623a1a151e9dff11862d2427d4a` passed Documentation quality run #52001161268 / job #160781520677 on GitHub-hosted `ubuntu-24.04`. All 12 Python unit tests passed (including the new contract regressions) and repository documentation validation passed. The pull-request workflow validates its merge ref; this run is tied to the stated PR head. No application/API/OpenAPI/DB/security behavior is tested.


## Final cross-layer review correction — 2026-12-26

A post-validation source review found and corrected three remaining documentation defects: ST-010 is now a valid table row under the status-history suite; the Field Contract Register no longer asserts a system actor for the initial event and no longer retains the obsolete `tracking_code` name; OpenAPI status mutation now explicitly includes atomicity, exactly-one-event, rollback and stale-write invariants. These corrections were made after the previously recorded PR #82 head `368c961ff5210623a1a151e9dff11862d2427d4a`; therefore that run does not validate these latest edits. Fresh PR CI is pending.


## PR #82 consistency-suite boundary and validation — 2026-12-26

The request-upload test matrix now explicitly marks MED-001–009 as conditional: these customer-request attachment cases are applicable only if owner approval and host/private-storage gates close. MED-010 onward remains the separate admin/content-media suite. Before this addition, PR #82 head `ed4ccfc437341b63ceaf70a241e2a1af5fd6d06b` passed Documentation quality run #52001375540 / job #160782202973 on GitHub-hosted Ubuntu 24.04; all 12 Python tests and repository documentation validation passed. The conditional-suite clarification was committed afterward, so final validation is pending on the new head.


## PR #82 final contract-scope validation — 2026-12-26

The final contract/test-scope head `5f027f9f1a83a906568fe2f1bc3471f301880449` passed Documentation quality run #52001484127 / job #160782543429 on GitHub-hosted `ubuntu-24.04`. All 12 Python unit tests passed, including conditional attachment, history actor and atomic/concurrency regression coverage; repository documentation validation passed. This remains documentation-integrity evidence only. The following evidence-record commit will be checked by a subsequent PR run.


## Security baseline alignment and current product gate snapshot — 2026-12-27

- Updated docs/07-security/AUTHENTICATION-AND-SECURITY.md to align the security baseline with PR #82: customer request attachments are excluded unless explicitly owner-approved; admin content media is a separate capability; provisional file limits are not approved; numeric rate limits, recovery, retention, backup/RPO/RTO and incident ownership remain open.
- Contract source: PR #82 head acc8d86247dea02b8686b294ab2dcf28d0fec18e, exact Documentation Quality run #52001574645 SUCCESS (12 Python tests + repository docs validation). The security alignment commit is d92e0f3f65c95c9c29fefc1fd0e3d4edeb56dede; its own exact-head validation is pending.
- Public app source remains on PR #79 branch feature/79-original-blog-library, head b9ce469666ff21ff11d2f5a12a0df7a45ebc1b62; Web #52116953007, Browser #52116952995 and Docs #52116952994 all SUCCESS. Browser workflow evidence is artifact #17979271661. This is public frontend/source validation only; it does not prove admin, backend, OpenAPI, database, authentication or Production readiness.
- Issue #80 is closed after scope correction and accessibility regression fixes. The Home composition remains preserved; unsupported plumbing/building-installation commercial claims are removed.
- Admin implementation remains gated by Issue #42: no frozen OpenAPI/runtime API, backend, database, Sanctum/session/CSRF/origin policy, admin bootstrap, persistence or Staging evidence. Admin UX is a specification, not an implemented panel.
- G4 remains IN PROGRESS: original customer comparison image unavailable; manual screen-reader, 200% zoom/reflow, remaining interaction-state review and explicit visual acceptance remain outstanding.
- Issue #33 remains OPEN; branch-protection/required-check enforcement is not independently verified by the connected integration.
- No merge, Vercel deployment, alias/DNS, hosting mutation or Production release occurred. PR #79 and PR #82 remain unmerged; the Vercel deployment approval policy remains in force.

## Security alignment exact-head validation — 2026-12-27

Security baseline alignment and five continuity-record updates are present on PR #82 branch head e6b4cea00c7fb862767ea44a34ec76f7739609d0. GitHub Actions run #52118383044 / job #161157253637 completed SUCCESS on GitHub-hosted Ubuntu 24.04; all 12 Python documentation/contract consistency tests passed and repository documentation validation passed. The job explicitly states that this is documentation-only validation and does not establish application/API/backend/database/security runtime behavior. The final evidence-record update below requires a fresh PR workflow check.

## OpenAPI upload-transport ambiguity correction — 2026-12-27

A final contract review found that the OpenAPI coverage matrix still described multipart/form-data as the generic preferred initial upload path, despite the separate admin/content-media scope and the explicit exclusion of customer request-image uploads unless owner-approved. Corrected the matrix to scope multipart only to explicitly approved upload operations; customer request-image transport is not selected before owner approval and verified host/private-storage evidence. Historical JPEG/PNG/WebP, 5 MB/image and three-image values are explicitly proposals, not approved limits. Added a documentation regression test to prevent this ambiguity from returning.

Exact commit `8a219cd914ceea5ae8cdad93f8d981737cc525be` passed Documentation quality run #52121471150 / job #161167105120 on GitHub Actions. Exact checkout, Python setup, documentation/contract tests and repository documentation validation all succeeded. This remains documentation-integrity evidence only; it does not validate OpenAPI syntax, runtime API, backend, database, upload security or host capability. Issue #42 remains OPEN/BLOCKING.


## Decision-register and database acceptance upload-boundary correction — 2026-12-27

A further cross-document audit found stale upload assumptions in the Phase 1 Contract Decision Register (CON-05 and historical summary paragraphs) and an unconditional private-attachment acceptance phrase in Database Design. Corrected CON-05 to state that customer request-image uploads are excluded unless explicitly owner-approved; no transport or file limits are selected before owner approval and verified host/private-storage evidence. Historical JPEG/PNG/WebP, 5 MB/image and max-three values remain proposals only. Database acceptance now conditions private-attachment protection on separate owner approval. Added a regression test covering both documents and preventing stale multipart-preference language.

This supersedes earlier historical wording in the register where it implied a preferred upload transport. Exact test-change commit `eca1680e93091f2fe578ea3b8c22d3aba3e6f7ad`; exact continuity records will be validated by the resulting Documentation Quality run. Issue #42 remains OPEN/BLOCKING; no backend, migrations, auth, persistence, uploads, merge or deployment is authorized.


## 2026-12-27 — second-pass API/OpenAPI upload-boundary correction

- A second cross-document audit found stale assumptions in OpenAPI Coverage: an old CON-05 table row still said the API preferred direct multipart and a legacy conflict row still implied shared JPEG/PNG/WebP, 5 MB/image and max-three values. Replaced these with the current rule: customer request-image uploads are excluded unless explicitly owner-approved; no transport or limits are selected before approval and verified host/private-storage evidence. Historical values remain proposals only.
- Updated API Contract's operation-boundary summary to state that private request-attachment operations are excluded unless separately owner-approved and host/private-storage gates close. Scoped content-media upload/delivery remains a separate capability.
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
- Decision Register now states customer request-image uploads are excluded from the Phase 1 baseline unless explicitly owner-approved; any later scope change requires verified host/private-storage evidence and a separate contract. Admin content-media remains separate.
- Upload security/validation tests are conditional on separately approved and enabled upload operations. The stale “shared provisional upload policy” and provisional-limit confirmation wording were removed.
- Added regression tests `test_decision_register_does_not_reintroduce_request_upload_defaults` and `test_openapi_upload_tests_are_conditional_on_approved_enabled_operations`.

This is documentation/test-scope correction only. It does not approve uploads, select transport/limits, validate OpenAPI or runtime security, close Issue #42, or authorize backend, migrations, auth, persistence, merge or deployment. PR #82 remains the parent stack and Issue #42 remains OPEN/BLOCKING; the new follow-up requires exact-head CI before any integration decision.

## 2026-12-27 — current contract continuation

The next documentation stack continues from PR #83 head b542a2f827049c6cee31b90188caa8ff9e9372a6 on branch docs/42-lifecycle-idempotency-audit. It adds the lifecycle/history/idempotency audit and tightens API idempotency and upload-boundary wording. The proposed transition graph and actor schema are not approvals. Issue #42 remains OPEN/BLOCKING; backend, migrations, auth, request persistence, private uploads, merge and deployment remain gated.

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

## Owner-authorized transactional SMS scope addition — 2026-12-27

Phase 1 product scope now includes provider-neutral transactional notifications with SMS as the first channel. The design covers customer request receipt/reference, customer-relevant status notices, verified internal new-request alerts, notification outbox/delivery tracking, provider adapter, template mapping, admin controls, test-send, retry/resend and global pause. Marketing, promotional/bulk sends, inbound SMS capture and WhatsApp automation remain excluded.

Preferred first provider integration target: SMS.ir, because the Otragh project context records an existing SMS.ir integration and SMS.ir's official REST documentation describes service templates, delivery reports and a sandbox. This is a preferred target only; the client's own account, sender line, current plan, API credentials, costs and legal eligibility are not yet verified. No client credentials/account are to be shared with Otragh or Telar Otragh Lab.

Design artifacts:
- docs/04-architecture/PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md
- docs/02-ux/ADMIN-NOTIFICATIONS-SMS-UX-SPECIFICATION.md

Product decisions now resolved under owner delegation: status transition graph and terminal states, preferred callback-time Select windows, and request-reference disclosure in accepted response/success screen/SMS. No public reference lookup is included. Issue #42 remains OPEN/BLOCKING for OpenAPI freeze, privacy/retention, host/worker/webhook feasibility, auth/session topology, rate limits, backup/restore and Production security evidence. This PR remains documentation-only; no provider account, API credential, migration, backend, admin UI, live SMS or deployment has been created.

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


## 14. Current end-to-end delivery snapshot — 2026-12-27

### Verified candidate branches
- Public frontend PR #79: Draft/open/unmerged; head b9ce469666ff21ff11d2f5a12a0df7a45ebc1b62. Exact-head Web Quality run #473: 46 source tests passed, zero dependency vulnerabilities, lint/type-check and Next.js production build passed, 19 static pages generated. Browser Quality run #386: 37 passed, 4 expected skips (axe checks intentionally limited to Chromium). Documentation Quality run #754 passed. This does not imply integration to main or Production.
- Contract PR #85: Draft/open/unmerged, stacked on PR #84. Head d842ee0290c6ed2c955d5fca04443993a0b309ed; Documentation Quality run #929 / 52155914768, job 161277459917: 53 Python tests passed, OpenAPI 3.1 validator returned docs/06-api/openapi.yaml: OK, repository docs validation passed.
- OpenAPI 3.1 contains 62 unique operationIds across 52 paths. It covers the authorized Phase 1 HTTP inventory, including public content/settings, admin CMS/lifecycle, request intake/admin lifecycle, dashboard, auth/session, notifications and shared content-media upload.

### Still not implemented or released
No Laravel runtime endpoint, database migration/query/transaction, Sanctum middleware, rich-text sanitizer, media storage/delivery, redirect resolver, admin dashboard/CMS UI, notification outbox/worker, live SMS, or production hosting integration is evidenced. Public content remains gated by source/permission approval; portfolio may remain empty; service detail routes remain fail-closed until verified catalogue records exist; request submission remains inactive until backend and operational gates close. PR #79 and PR #85 are not merged; no Staging/Production release is evidenced.

### Weighted end-to-end progress estimate
The current conservative estimate is **42%** of Phase 1 delivery. This is a weighted milestone estimate, not a count of documents, commits or lines of code:

| Workstream | Weight | Completion estimate | Contribution |
|---|---:|---:|---:|
| Product discovery and architecture | 10% | 90% | 9.0% |
| UX and interaction specifications | 15% | 85% | 12.75% |
| Public frontend implementation | 20% | 65% | 13.0% |
| Backend/API/database runtime | 25% | 15% | 3.75% |
| Admin/CMS runtime | 10% | 5% | 0.5% |
| Transactional notifications | 8% | 15% | 1.2% |
| QA/security/SEO integration | 7% | 30% | 2.1% |
| Hosting, staging and release | 5% | 0% | 0% |
| **Total** | **100%** |  | **42.3% ≈ 42%** |

This estimate gives substantial credit to the validated frontend candidate and completed contract/UX design, but does not count documentation as backend implementation. It will change after actual runtime implementation and integration evidence.

### Immediate blockers
1. Safe review/integration of PR #79 and G4/independent review; public content and editorial approvals.
2. Verified AzarOnline/actual hosting plan, domain/DNS, Node/Next.js, PHP 8.4, MySQL 8, SSH/Composer, cron/worker, private storage, proxy/PHP request limits and SSL.
3. Legal basis, privacy notice, retention/deletion/anonymization/legal hold and log retention.
4. Sanctum origin/session/CSRF/CORS/trusted-proxy configuration, numeric rate limits, recovery path, backups/restore, RPO/RTO and incident ownership.
5. Approved content-media MIME/size/dimension/body/cleanup/CDN policy and rich-text sanitizer implementation/tests.
6. Client-owned SMS.ir account, sender line, plan/API key and approved live templates.
7. Backend/database/admin UI/worker implementation, integration tests, Staging, client acceptance and Production authorization.

Issue #42 remains OPEN/BLOCKING for these implementation and evidence gates. PR #84 and PR #85 remain Draft/open/unmerged. No backend, migrations, live SMS, merge or deployment occurred.


## Final content contract refinement checkpoint — 2026-12-27

OpenAPI 3.1 still contains 62 unique operationIds across 52 paths. The final refinements make content list sorting resource-specific (services: display_order/title/updated_at; portfolio: display_order/project_date/title/updated_at; articles: published_at/title/updated_at); category lookups are unpaginated and have no query parameters. Admin settings and public settings expose typed opening hours/social links with Asia/Tehran timezone. Admin media output distinguishes effective private/public visibility from the upload response, which is a separate staged-media DTO fixed to private. Service activation returns the updated AdminService DTO, including is_active.

A regression test caught and corrected a service-activation response mismatch. Exact code-bearing head cae334d60a091d794988137cca0547a1dfb2e056 then passed Documentation Quality run #944 / 52156851424: 56 Python tests passed, OpenAPI validator OK and repository documentation validation passed. Subsequent documentation-only cleanup removed superseded request-attachment candidates from the operation inventory; latest exact-head CI must be checked before release/reporting.

Current public frontend candidate remains PR #79 Draft/open/unmerged at b9ce469666ff21ff11d2f5a12a0df7a45ebc1b62: Web Quality 46/46 source tests, zero dependency vulnerabilities, lint/type-check/build and 19 static pages; Browser Quality 37 passed / 4 expected skips; Documentation Quality passed. It is not integrated to main or Production.

End-to-end Phase 1 progress estimate remains 42% on the weighted milestone model documented above. Backend/runtime endpoints, DB migrations/transactions, Sanctum, sanitizer, media storage/delivery, redirect resolver, admin dashboard/CMS UI, notification outbox/worker, live SMS, Staging and Production remain unimplemented/unverified. PR #84/#85 remain Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING.


## Exact-head final verification record — 2026-12-27

Latest synchronized PR #85 branch head: f2016be17b265bd3418a2683aff8a73d4d41db72. Documentation Quality run #947 / 52157015794, job 161280924629: SUCCESS; 56 Python tests passed; pinned OpenAPI 3.1 validator returned docs/06-api/openapi.yaml: OK; repository documentation validation passed (required files, UTF-8 and local links); all workflow steps succeeded. This is the latest exact-head evidence for the 62-operation/52-path Phase 1 HTTP contract and the continuity documents.

PR #85 remains Draft/open/unmerged and stacked on PR #84; PR #84 remains Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING. PR #79 frontend candidate remains Draft/open/unmerged with exact-head Web Quality #473, Browser Quality #386 and Documentation Quality #754 passing as recorded above. No merge, backend implementation, migrations, runtime auth, admin CMS, worker, live SMS, Staging or Production release occurred. Overall weighted Phase 1 estimate remains 42%.

 
## Exact-head public frontend accessibility fix and delivery checkpoint — 2026-12-28

PR #79 remains Draft/open/unmerged. Its current exact head is `18bec060496a00a011261c17d426b1487b19be28`. Two bounded commits address the WebKit skip-to-content finding:
- `cd2105059e1f15404a293852daa94ea686bcb78a`: explicitly reveal the skip link on `:focus-visible`.
- `18bec060496a00a011261c17d426b1487b19be28`: assert that the focused skip link is fully inside the viewport, rather than relying on browser-specific computed transform serialization. The keyboard and focus-indicator checks remain active.

All three exact-head workflows passed:
- Web Quality #52266272022 / job 161631972814: 46/46 source tests, zero dependency vulnerabilities, ESLint, TypeScript and production build; 19 static pages.
- Browser Quality #52266271961 / job 161631972516: 38 passed / 4 documented skips across Chromium, Firefox and WebKit. The skip-link test passed in WebKit on its first attempt; no flaky retry.
- Documentation Quality #52266272072 / job 161631973439: validator and repository documentation integrity checks passed.
- Browser artifact #18036573964; SHA-256 `628d026207a5e6eac134fbfafbdb74491c9aa063878ecbf4833c74cc7610acb1`.

Vercel deployment history returned zero deployments created since 2026-12-28 00:00 UTC, including after these branch commits. No Preview URL is asserted for this exact head. No merge, alias/DNS change or Production release occurred.

G4 remains IN PROGRESS: automated browser success does not replace manual screen-reader review, 200% zoom/reflow, independent design review or client/owner acceptance. Editorial and public-content approvals remain open.

### Hosting evidence recheck

Owner confirmation on 2026-12-28 supersedes the earlier search-based assumption: Dama uses the exact same AzarOnline cPanel account/server as Otragh. The non-secret shared-host baseline is documented in Implementation Readiness. Node.js/Passenger and persistent Next.js SSR remain unverified; domain purchase/DNS are intentionally deferred to final release. No cPanel provisioning, DNS, deployment or hosting mutation was performed.

No Laravel runtime manifest/entry point (`composer.json`, `artisan`, `backend/composer.json` or `apps/api/composer.json`) was found at the inspected current `main` tree paths. This is consistent with the documented runtime gap; no Backend implementation is claimed.

The weighted Phase 1 estimate remains **42.3% (≈42%)**. The accessibility correction improves verified frontend quality but does not materially change the weighted workstream completion. Backend/runtime, DB migrations, Sanctum, sanitizer, media storage/delivery, redirect resolver, admin dashboard/CMS, notification outbox/worker, live SMS, Staging and Production remain unimplemented/unverified. Issue #42 remains OPEN/BLOCKING.

 
## Final exact-head UX, reflow and hosting-evidence checkpoint — 2026-12-28

PR #79 remains Draft/open/unmerged at `c670e9d9c2456cfd6cbfaaceb9fa00948e4a9861`. Its latest bounded UX/QA changes:
- Contact page disabled-intake CTA now says `اطلاع از وضعیت فعال‌سازی فرم`, not `وضعیت درخواست آنلاین`; the latter could imply the explicitly excluded public request-reference lookup.
- Contact wireframe distinguishes the disabled availability label from the active-intake CTA `ثبت درخواست خدمات`.
- Shared-shell wireframe now shows the global request CTA only when online intake is active and can persist a request. While disabled, the header omits it and retains the verified phone action.
- Regression tests cover the disabled Contact CTA and the global header's fail-closed state.
- Responsive overflow/reflow test now includes 320 CSS px through 1440 CSS px.

Exact-head CI:
- Web Quality #52268556471 / job 161639522789: SUCCESS — 46/46 source tests, zero dependency vulnerabilities, ESLint, TypeScript, production build; 19 static pages.
- Browser Quality #52268556443 / job 161639522373: SUCCESS — 44 passed / 4 documented skips across Chromium, Firefox and WebKit. Skip-link, Contact CTA and global-header CTA tests passed; 320–1440px reflow checks passed; no flaky retry.
- Documentation Quality #52268556448 / job 161639522181: SUCCESS.
- Browser artifact #18038482956; SHA-256 `282515c76c9f3679d5be5455bf36fd51a07648e720180be2131a518ee93e09b5`.

The Dama project rules explicitly require GitHub-hosted `ubuntu-24.04` for authoritative CI and prohibit self-hosted/Mac/MSI/UTM/WSL runners for this repository. These exact-head workflows followed that project-specific policy.

Vercel deployment history returned zero deployments since 2026-12-28 00:00 UTC after the PR #79 branch commits. No Preview URL is asserted for this exact head; no merge, alias/DNS change or Production release occurred.

### Hosting evidence and project isolation

Owner confirmation on 2026-12-28 establishes that Dama uses the same AzarOnline cPanel account/server as Otragh; the non-secret technical baseline from that shared-host dossier is transferable. Keep all Otragh application resources/secrets isolated. Node.js/Passenger/Next.js SSR remain unverified. Domain purchase and DNS are deferred to final release.

G4 remains IN PROGRESS pending manual screen-reader and real 200% zoom/reflow review, independent design review and client/owner acceptance. Editorial and public-content approvals remain open. Backend/runtime, DB migrations, Sanctum, sanitizer, media delivery, Redirect runtime, admin CMS, outbox/worker, live SMS, Staging and Production remain unimplemented/unverified. Issue #42 remains OPEN/BLOCKING.

Weighted Phase 1 progress remains **42.3% (≈42%)**. The UX/accessibility corrections and 320px automated reflow coverage improve verified quality but do not close a weighted product milestone or justify inflating the estimate.


## Governance scope reconciliation — CHG-001 — 2026-12-28

The root `PROJECT_RULES.md` is now version 1.1.0. Its earlier blanket automated-SMS exclusion is superseded by the owner-authorized 2026-12-27 Phase 1 transactional-notification decision. Phase 1 includes provider-neutral transactional request/customer-status SMS and restricted internal operational alerts; marketing/promotional/bulk SMS and inbound SMS remain excluded. Customer request-image uploads remain excluded, while shared admin content-media remains a separate approved capability under host/security gates.

The amendment records cost/schedule treatment without implying a commercial change: the 30,000,000 toman and 18–28 working-day baselines remain recorded, third-party provider charges remain separate, and no additional fee or unchanged delivery promise is authorized by the technical decision. Provider/runtime/legal/security dependencies remain under Issue #42. This is documentation/governance alignment only; no provider procurement, live sends, backend/worker implementation, merge or deployment occurred.


## Latest exact-head frontend and scope-documentation checkpoint — 2026-12-28

PR #79 remains Draft/open/unmerged at `a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b`. This is a documentation-only update to `OWNER-ACCEPTED-HOMEPAGE-BASELINE.md`, reconciling the later owner-authorized transactional-notification scope decision. No application source or runtime behavior changed.

Exact-head GitHub-hosted CI:
- Web Quality #52272415486: SUCCESS.
- Browser Quality #52272415400: SUCCESS across Chromium, Firefox and WebKit; responsive/accessibility/browser checks completed and screenshot artifact uploaded.
- Documentation Quality #52272415424: SUCCESS.
- Browser evidence artifact #18041591075; SHA-256 `18e7649fd0f3d562c0eacf73cef529faee0d74eb0084edb32891fafe52903cf3`.

The amendment does not alter the accepted homepage visual baseline. G4 remains IN PROGRESS pending manual screen-reader, real browser 200% zoom/reflow, remaining interaction/focus review, independent design review and client/owner acceptance. Editorial/public-content approvals remain open. No admin UI, backend, migrations, runtime auth, worker, live SMS, merge, Vercel deployment, Staging or Production work is claimed. Weighted end-to-end Phase 1 progress remains 42.3%.


## Main-branch integration control status — 2026-12-28

A fresh read-only GitHub check confirms the default branch is currently unprotected:
- `branches/main`: `protected=false`, `protection.enabled=false`.
- Required status checks: `enforcement_level=off`, with no required contexts/checks.
- Repository rulesets endpoint: empty array (`[]`).
- Direct branch-protection endpoint: HTTP 403 to the connected integration; no settings were changed.

Issue #33 is OPEN with this evidence and requires owner/admin configuration plus read-back. Until resolved, passing PR workflows are evidence but are not an enforced merge gate. PR #79 and PR #85 remain Draft/open/unmerged. No paid-plan upgrade or repository settings mutation is proposed or performed. This governance blocker is separate from Issue #42's runtime/host/privacy/security gates.

## Owner-confirmed hosting and deferred domain decision — 2026-12-28

**Owner confirmation:** Dama Gostar uses the exact same AzarOnline cPanel hosting account/server as Otragh. This is a confirmed infrastructure fact, not merely an intended provider direction. The non-secret capabilities and constraints recorded in the Otragh cPanel dossier are the transferable baseline for this shared host; this does not authorize reuse of Otragh application resources or secrets.

**Transferable host baseline from the shared server dossier:** cPanel 136.0.28; PHP 8.4 with Laravel-required extensions; MySQL 8.0.34; no usable Terminal/SSH; cPanel Application Manager, Cron Jobs, Git Version Control, File Manager and dashboard deployment controls; cron minimum interval one minute; PHP memory limit 128 MB; AutoSSL and custom document roots; full/partial cPanel backups; HTTPS GitHub clone works while outbound SSH port 22 is blocked. Composer and frontend compilation must run in CI, not on the host. Do not assume a persistent worker. Off-host backup retention/restore target is not approved.

**Still unverified on this shared host:** Node.js runtime availability/version, Passenger support and version, and whether this account can run Next.js SSR/standalone persistently with the required routing. cPanel Application Manager alone is not proof of working Next.js SSR. These checks remain a Gate 0 deployment-architecture dependency; do not silently change the approved Next.js + Laravel architecture.

**Resource isolation:** Dama must use its own domain when purchased, DNS records, document root/app paths, database and DB user, environment variables/secrets, deployment branch/configuration and production data. Never reuse Otragh's domain, database identifiers, credentials, repository paths, deploy configuration or data. The shared server does not mean shared application state.

**Domain decision:** The owner explicitly deferred purchasing the Dama Gostar domain until the final release/launch stage. Domain purchase, DNS mapping, final canonical origin, SSL hostname binding and production callback/origin values are therefore NOT current development blockers. Keep them as a final-release checklist. Continue implementation planning and non-domain-dependent work now; use local/CI environments and temporary non-production test origins where appropriate. Do not invent or reserve a domain.

**Execution boundary:** This correction does not itself verify the live cPanel account during this session, establish Node/Passenger capability, provision a Dama database/app, authorize credential changes, DNS changes, Staging/Production deployment, merge or release. Issue #42 remains OPEN/BLOCKING until the remaining host/runtime, privacy/legal, security, provider and operational evidence is complete.


## Data lifecycle/privacy control decomposition — 2026-12-28

A dedicated Data Lifecycle and Privacy Controls document now inventories Phase 1 data classes, purposes, access boundaries, retention/deletion triggers, legal holds, backup/restore consistency and client/legal evidence requirements. The API Contract Test Matrix now defines PRIV-001–PRIV-011.

This is design/documentation progress only. Controller identity/jurisdiction, lawful basis, privacy notice, retention durations, deletion triggers, legal-hold authority, backup expiry/RPO/RTO, admin session expiry/recovery and numeric abuse limits remain unresolved. No retention values were invented and no destructive cleanup/deletion scheduler was implemented. Issue #42 remains OPEN/BLOCKING; overall weighted Phase 1 progress is unchanged by this documentation work.


## Privacy and threat-model checkpoint — exact-head validation — 2026-12-28

Added and cross-linked two security artifacts: Data Lifecycle and Privacy Controls (data inventory, classification, purpose/access boundaries, retention/deletion/legal-hold and backup/restore reconciliation) and the preliminary Phase 1 STRIDE Threat Model (18 threats). The Contract Test Matrix now includes PRIV-001–PRIV-011. The threat model highlights shared-host lateral access: separate DB names/users and document roots do not prove Dama/Otragh process/filesystem isolation if both apps share a Unix/cPanel identity; provider evidence is required before Production.

PR #85 exact head: `9e8cb337e4de1508dcea84a876a4f416e6784e85`. Documentation Quality run #52277946663 / run #986, job #161670773689: SUCCESS. All 66 documentation tests passed; OpenAPI 3.1 validator returned `docs/06-api/openapi.yaml: OK`; repository documentation validation passed (required files, UTF-8 and local links). This validates documentation, represented OpenAPI and static controls only—not runtime/backend, penetration testing, host isolation, Node/Passenger, SMS delivery, Staging or Production.

No retention durations, legal basis, jurisdiction, privacy notice, legal-hold authority or RPO/RTO were invented. No destructive retention/deletion scheduler, backend runtime, merge or deployment was implemented. Issue #42 remains OPEN/BLOCKING; overall weighted Phase 1 progress remains unchanged by this documentation work.


## Exact-head Documentation Quality validation — 2026-12-28

PR #85 head `a0d023f4ad8d253e9e9da3664d109b2f0e2ef91d` completed Documentation Quality run #52278279414 / run #990 with **SUCCESS**. Job #161674028268 completed successfully; all 8 workflow steps passed, including documentation validator tests, OpenAPI 3.1 validation and repository documentation validation. This result is tied to this exact SHA and validates documentation/schema/static integrity only. It does not validate runtime backend, host capabilities or process/filesystem isolation, accessibility acceptance, SMS delivery, backup restore, Staging or Production. PR #85 remains Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING. No merge, deployment, DNS or hosting mutation occurred.


## Backend + MySQL 8 exact-head verification — 2026-12-29

PR #86 head `201dd71acbb3537d918401270109b6179837dd47` completed Backend Quality run #52470912867 and Documentation Quality run #52470912805 with **SUCCESS**. The PHP 8.4 domain/feature suite passed **67 tests / 2,272 assertions** against both the SQLite test configuration and a real GitHub Actions MySQL 8.0 service container. Composer audit reported no security advisories for the dependency set resolved in that run. The new MySQL job executes the same feature and unit suite using the MySQL driver, including migrations and transactional workflows.

This closes the previous CI-only MySQL integration evidence gap for the test suite. It does not prove compatibility with the specific AzarOnline MySQL 8.0.34 host, production data volume/query plans, concurrent production load, host isolation, backup restore, or SMS delivery. Composer constraints are still resolved per CI run; a reviewed committed `composer.lock` and `composer install --locked` remain mandatory before merge/release. PR #86 remains Draft/open/unmerged and Issue #42 remains OPEN/BLOCKING. No deployment, hosting, DNS, merge or provider activation occurred.


## Public CMS integration — 2026-12-29 (PR #88)

The public Next.js routes now have a server-side integration candidate for the Laravel public content endpoints. PR #88 is Draft/open/unmerged and stacked on PR #87. The latest base-sync merge commit is 5963c4c5fa6635ed0e9293a5696b98d07dfffa1c; exact-head CI is pending on this synchronized head.

- Services listing/detail read only the Laravel public services endpoints (published and active records).
- Blog listing/detail read only public article endpoints; the previous local eight-article fixture is no longer used by public routes.
- Portfolio listing/detail read only published public portfolio endpoints.
- Article and portfolio slug redirects are followed by the server-rendered route layer.
- Sitemap entries are derived from public CMS records; empty content listings are noindex.
- Reads are server-only and use no-store. PUBLIC_CMS_CONTENT_ENABLED defaults to false. No API request is made while the flag is off.
- Missing API origin, network/API errors and unavailable records fail closed. Article HTML relies on the backend's explicit rich-text sanitizer allowlist; media remains unavailable until the private/public media pipeline is implemented.

**Editorial gate:** all eight existing educational articles remain Pending Technical Review in the article review register. The CMS publication lifecycle does not yet enforce a separate qualified technical-review record. Keep the public CMS flag off until approved content and the editorial gate are verified; do not treat admin publish capability as technical review or client approval. Portfolio evidence/permission and detailed service-catalogue approval remain required.

This integration does not activate customer request intake, media, SMS, worker/provider, deployment, DNS, host runtime or Production indexing. The approved homepage composition is unchanged. PR #88 is Draft/open/unmerged and has no CI PASS claim until exact-head workflows complete.


## Cross-PR contract and skills reconciliation — 2026-12-29

### Exact current branch chain

| PR | Branch head | Exact-head evidence | State |
|---|---|---|---|
| #79 | a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b | Web, Browser and Docs SUCCESS | Draft/open/unmerged |
| #85 | c921b228abe0b6d0024f0e9e45775ed8a99cd1ee | Documentation Integrity SUCCESS | Draft/open/unmerged |
| #86 | e060a1ded5363154f65425bb74b0a9e9c377cbc3 | PHP 8.4 job SUCCESS; MySQL 8 integration running after base-sync | Draft/open/unmerged |
| #87 | c93f36ac1c4b08940fd1365947953bffda6f407e | Web and Docs SUCCESS; Browser running | Draft/open/unmerged |
| #88 | 5963c4c5fa6635ed0e9293a5696b98d07dfffa1c | New synchronized head; exact-head checks pending | Draft/open/unmerged |

PR #86 security hardening before the provider-neutral correction passed PHP 8.4.29 and MySQL 8.0.46 with 68 tests / 2,277 assertions on head 94ebab61090fb8c54d2dabe3d895726b064134be. The public article response now re-sanitizes rich text at the read boundary, with a legacy persisted unsafe-HTML regression test. The provider-neutral correction makes provider=null until client selection/approval; its newest synchronized head still requires exact-head CI.

### Provider selection correction

The SMS architecture is provider-neutral. SMS.ir is a preferred candidate/reference only, not a selected Dama Gostar provider. OpenAPI provider fields are nullable; Backend returns null for settings and delivery history; Admin UI displays «انتخاب نشده». No account, line, credentials, templates or live send are configured.

### Company Skills governance

Company Skills v2 candidate PR #42 is Draft/open/unmerged at caea7a23b4b7f8e1c84561516a280fcc038fa35c and contains 50 Skills. Issue #54 records Level A, B1 and B2 PASS; Level C model behavior remains BLOCKED/NOT RUN, with specialist review and fresh owner approval outstanding. Dama continues to use its nine pinned project-local pilot Skills; no unapproved v2 adoption occurred.

### Public CMS gate

PR #88 connects server-rendered services, articles and portfolio routes to the public API, with server-only no-store reads, dynamic sitemap and neutral unavailable states. PUBLIC_CMS_CONTENT_ENABLED remains false. The eight source-controlled articles remain Pending Technical Review; the CMS has no separate technical-review approval record. No public CMS content activation is authorized.


## Final verification checkpoint — 2026-12-29

**Current technical implementation estimate: approximately 75–80%. This is not a release-readiness percentage.** Public CMS route integration has moved through automated Web, Browser and Documentation validation, but live API integration, content governance, host/runtime, media, worker/provider, privacy, backup and Staging/G4 gates remain open.

| PR | Verified head | Exact-head result | PR state |
|---|---|---|---|
| #79 | a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b | Web, Browser, Documentation SUCCESS | Draft/open/unmerged |
| #85 | c921b228abe0b6d0024f0e9e45775ed8a99cd1ee | Documentation Integrity SUCCESS; nullable provider contract | Draft/open/unmerged |
| #86 | a7c0466e6f847b1041734198e624dcc8d822da14 | PHP 8.4.29 and MySQL 8.0.46: 68 tests / 2,278 assertions PASS; Documentation Integrity SUCCESS | Draft/open/unmerged |
| #87 | c93f36ac1c4b08940fd1365947953bffda6f407e | Web: 53 tests PASS; Browser: 59 PASS / 4 expected skips; Docs PASS | Draft/open/unmerged |
| #88 | 67211d314cb6bc01f8b6dbae80ccb282223fb7e7 | Web: 61 tests PASS, 0 dependency vulnerabilities, lint/typecheck/build PASS; Browser: 59 PASS / 4 expected skips; Docs PASS | Draft/open/unmerged |

PR #88's Browser Quality run includes Chromium axe WCAG 2.2 AA success. The 4 skips are workflow-expected; Firefox/WebKit axe scans are intentionally skipped. Screenshots/traces were uploaded by CI. The CMS flag is false and API_BASE_URL is not configured in CI; this is evidence for fail-closed route behavior and browser UX, not a live Laravel-to-Next runtime integration.

### Security, content and provider boundaries

- Backend public article responses re-sanitize rich text at the read boundary; legacy unsafe persisted HTML regression coverage is included.
- SMS provider is unselected. OpenAPI provider fields are nullable; Backend returns null; Admin UI displays «انتخاب نشده». SMS.ir remains a preferred candidate/reference only.
- PUBLIC_CMS_CONTENT_ENABLED=false remains the default. No public CMS records are fetched while disabled.
- The eight educational articles remain Pending Technical Review. The CMS does not yet enforce a separate qualified-review approval record; no public publication is authorized.
- Public request intake remains disabled by default. No real customer information is being collected by this code candidate.

### Remaining release blockers

Issue #42 remains OPEN/BLOCKING for: approved lawful basis/privacy notice/retention/deletion; numeric rate limits and session-recovery policy; AzarOnline Node.js/Passenger/Next SSR compatibility and process/filesystem isolation; private media upload/delivery and gallery access; worker core and provider adapter/credentials; Composer Lock and locked install; backup/restore; Staging and rollback; manual G4, independent review and client acceptance. No deployment, DNS change, live SMS, customer intake activation or PR merge occurred.


## Documentation-only branch head verification — 2026-12-29

After the verified CMS code head 67211d314cb6bc01f8b6dbae80ccb282223fb7e, documentation-only updates advanced PR #88 to head 7c0851ff1a3d0dbe5ef2f1ed2250d83b40a6b20a. Exact-head Web Quality, Browser Quality and Documentation Integrity all passed on 7c0851ff1a3d0dbe5ef2f1ed2250d83b40a6b20a. No product code changed after the verified code head. PR #88 remains Draft/open/unmerged.


## Consolidated Phase 1 and security checkpoint — 2026-12-29

### Exact-head PR state

| PR | Verified code head | Validation | Current state |
|---|---|---|---|
| #79 | a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b | Web, Browser, Docs PASS | Draft/open/unmerged |
| #85 | c921b228abe0b6d0024f0e9e45775ed8a99cd1ee | Docs PASS | Draft/open/unmerged |
| #86 | a7c0466e6f847b1041734198e624dcc8d822da14 | PHP 8.4.29 + MySQL 8.0.46: 68 tests / 2,278 assertions PASS; Docs PASS | Draft/open/unmerged |
| #87 | c93f36ac1c4b08940fd1365947953bffda6f407e | Web 53 PASS; Browser 59 PASS / 4 expected skips; Docs PASS | Draft/open/unmerged |
| #88 | code 67211d314cb6bc01f8b6dbae80ccb282223fb7e7; docs ba2cc87e9574ac5a40b985d01e0ae7eb72ab1b83 | Web 61 PASS, zero dependency vulnerabilities, lint/typecheck/build PASS; Browser 59 PASS / 4 expected skips; Docs PASS | Draft/open/unmerged |
| #89 | code 50da136c9b332c7ebdb4f32ed864db071447c8e5; docs 45c5760a7f3c92bf13cb50cda3ec7474e4f781b5 | PHP 8.4.29 + MySQL 8.0.34: 75 tests / 2,313 assertions PASS on both; Docs PASS | Draft/open/unmerged |

PR #88's code and docs checks prove the public CMS's fail-closed behavior, SSR build, route handling, empty states and browser UX; no live Laravel-to-Next Staging integration is claimed. PR #89's MySQL CI is pinned to 8.0.34, matching the recorded AzarOnline host version.

### Notification worker boundary

PR #89 adds a provider-neutral worker core: bounded batch claims, MySQL SKIP LOCKED, five-minute leases, expired-lease recovery, three attempts and 60/300/900-second backoff. It requires a registered idempotent provider, verified connection, approved event/template mapping and delivery guard. Production registry is empty and default guard denies every real send. The command is manual; no cron entry or persistent worker is registered. No provider, credentials, sender line or live SMS.

### Privacy and media findings

- New data privacy/retention register documents actual data fields and unresolved legal basis, consent, encryption, retention, deletion, processor and backup gaps.
- Service-request identity/contact fields are ordinary database columns; application-level field encryption is not evidenced. Database encryption at rest is not verified. Do not claim these fields are encrypted.
- Public request intake remains disabled by default; SMS consent is not collected. No real customer intake is authorized.
- Private media security architecture is documented; upload/delivery remains unavailable pending private storage, scanning, review, host path and deletion evidence.
- Eight educational articles remain Pending Technical Review; the CMS does not yet enforce a separate qualified-review approval record.

### Host capability register

Recorded AzarOnline capabilities: cPanel 136.0.28, PHP 8.4, MySQL 8.0.34, PHP memory_limit 128 MB, no usable SSH/Terminal, cPanel Git over HTTPS, File Manager, full/partial backups and a one-minute minimum cron interval. Dama-specific cron execution, Node.js/Passenger/Next SSR, private storage/symlinks, upload limits, image processing, backup restore, disk quota and Dama/Otragh process/filesystem/backup isolation remain unverified. Domain purchase and DNS finalization remain deferred.

### Remaining release blockers

Issue #42 remains OPEN/BLOCKING for approved lawful basis/privacy notice/retention/deletion, field-level encryption and key management, explicit SMS consent, numeric rate limits/session recovery, host SSR and process/filesystem isolation, private media implementation, provider adapter/credentials, Composer Lock and locked install, backup/restore, Staging/rollback, manual G4, independent review and client acceptance. No PR merge, deployment, DNS mutation, SMS activation or customer intake activation occurred.

**Technical implementation estimate:** approximately 75–80%. This is not a release-readiness percentage.


## Continuation update — 2026-12-29 — CMS exact-head and redirect lifecycle audit

PR #88 current head at this checkpoint is `9274a45b8159268afcab156661b43775f15c7d5a` (Draft/open/unmerged; base PR #87 head `c93f36ac1c4b08940fd1365947953bffda6f407e`). Exact-head Web Quality #52509249281 passed 63/63 source tests with zero dependency vulnerabilities, lint/typecheck/build; Browser Quality #52509249268 passed 59 tests with 4 expected skips and Chromium axe WCAG 2.2 AA; Documentation Integrity #52509249487 passed.

A cross-branch audit against RED-005/RED-006 found that redirect lifecycle support is incomplete: Article and Portfolio have public redirect-read behavior, but Service slug changes do not create redirects; Article and Portfolio slug mutation paths do not demonstrate atomic resource+redirect transactions or complete collision/self-loop/cycle rejection. This remains an open implementation/acceptance gap, not a passed feature.

CMS remains default-off. Live Laravel-to-Next integration, AzarOnline SSR, content approval, private media, privacy/security approvals, Staging, manual G4, merge and Production remain unverified or blocked. No external service or customer data collection was activated.


## Admin request management increment — 2026-12-30

Issue #109 / PR #110 adds frontend request-list search/status/service/date filters, allowed sorting, bounded pagination and URL-restored state; private request detail; append-only status history; event-scoped notes; server-authoritative status changes; mobile cards and responsive detail/timeline. Contract and test scope: docs/10-roadmap/ISSUE-109-ADMIN-REQUEST-MANAGEMENT-2026-12-30.md. Frontend uses API contract fixtures in Playwright only. Backend PR #86 remains separate/unmerged; no live integration or Production persistence is claimed. PR #110 exact-head Web/Browser/Docs CI pending.


## Continuation checkpoint — retry test correction and progress reporting — 2026-12-30

- PR #110 implementation commit `83668c10a280d17f55472b5de9f4c2cc1ceda274` is pushed to `feat/109-admin-request-detail-history-filters`.
- Exact-head Documentation Quality and Web Quality passed; Browser Quality failed because the three new retry tests used a non-unique alert locator. The application retry behavior is not yet proven by passing browser tests.
- Follow-up candidate `b1106a4f6648c7433ca32bf6e82a8fcdbbec2b1c` scopes each retry assertion to the alert containing its expected failure text and corrects stale handoff/roadmap statements that incorrectly said the implementation commit was unpushed.
- This candidate is unreferenced and has not been pushed. Exact-head CI has not run for it; no local test execution is claimed.
- **Progress reporting:** the last explicit weighted Phase 1 estimate in this document is 42.3% (approximately 42%). It predates the latest #106/#110 frontend increments and has not been recalculated using an approved updated milestone model. Therefore 42.3% is a historical weighted baseline, not a defensible current exact percentage. The 2026-12-29 technical implementation estimate of 75–80% is a separate measure and explicitly excludes release readiness. Do not combine or present either number as current release readiness.
- Remaining critical gates include backend/runtime and DB integration, Composer lockfile reproducibility, host SSR/process isolation, privacy/security/retention approvals, media and redirect lifecycle, notification worker/provider activation, backup/restore, Staging, manual G4/client acceptance, branch protection and safe dependency-chain integration.
- PR #110 remains Draft/open/unmerged; Sprint #94 remains OPEN / NOT ACCEPTED. No merge, Production deployment, DNS/domain mutation or operational activation occurred.


## Admin request workflow — exact-head retry validation — 2026-12-30

PR #110 current exact head `a4a0cbd276c96016c368dad31d9fc0bd3bda6cb2` on `feat/109-admin-request-detail-history-filters` has passed all three GitHub Actions quality workflows:

- Documentation Quality #52809327845: SUCCESS.
- Web Quality #52809327765: SUCCESS — dependency audit, source-level tests, lint, TypeScript check and production build passed.
- Browser Quality #52809327746: SUCCESS — 87 tests executed, 83 passed, 4 intentionally skipped, 0 failed. The two Chromium-only suites (axe WCAG 2.2 AA scan and reference screenshot capture) are deliberately skipped in Firefox/WebKit; the three new retry/recovery scenarios passed in all three engines.

Browser evidence artifact #18267816931 (`dama-gostar-browser-evidence`) is 4,750,979 bytes, SHA-256 `9d406661a64f0eadf878672d41a668ef4dfab47de6f77696567b14ce2609d521`, and expires 2027-01-13 18:36 UTC. A focused source review verified independent detail/history retries and preservation of loaded events on failed older-page pagination; no additional defect was identified in the reviewed retry transitions.

Vercel read-only lookup returned zero Preview deployments for this exact SHA and branch; no Preview URL currently exists. This does not prove Preview is disabled, and `previewDeploymentsDisabled` remains unverified.

PR #110 remains OPEN / DRAFT / UNMERGED; Issue #109 and Sprint #94 remain OPEN / NOT ACCEPTED. The tests use isolated API interception and do not prove live Laravel/MySQL integration or Production persistence. No local test execution, merge, Production deployment, DNS/domain/alias mutation or operational activation is claimed. Historical 42.3% weighted and 75–80% technical estimates are not recalculated by this checkpoint and must not be presented as current exact progress or release readiness.


## Admin dashboard conformance candidate — 2026-12-30

Issue #111 records the next independently actionable increment under Sprint #94. The dashboard implementation candidate restores the five PRD KPI summaries, canonical request-list filters, request-detail links, Persian status labels, Asia/Tehran date display, explicit zero/empty/loading/error/retry behavior and a mobile card layout. It deliberately retains the current API DTO and does not add fields or backend behavior. Candidate is not pushed; exact-head hosted CI, manual visual QA and G4 remain pending. No merge, deployment, DNS or operational activation occurred.


## Content review mode and researched service proposals — 2026-12-30

- Added six service proposals based on the initial business introduction and owner clarification: split/window AC installation; AC maintenance; AC troubleshooting/repair; evaporative water-cooler maintenance; package/heating-system service; building mechanical installations/plumbing.
- Added review-only routes `/services?review=1` and service details. Normal public service routes remain CMS-only; proposed services are not automatically published or selectable in request intake.
- Added proposed About copy at `/about?review=1`; ordinary About route remains in pre-approval state.
- Connected the eight existing local article drafts to review-only routes `/blog?review=1` and `/blog/[slug]?review=1`. Review mode uses structured sections and sources and is noindex.
- Historic article date fields are not presented as publication dates in review mode.
- Source mapping includes ENERGY STAR, U.S. DOE, Daikin, EPA, ASHRAE and Iranian National Building Regulations. International sources are explanatory only.
- Exact service capability, excluded work, safety qualifications, named technical review and exact-version owner/client approval remain outstanding. No content was published to public CMS or Production.


## Active-branch candidate checkpoint — 2026-12-30

Current detached candidate HEAD: `8d935a241a273e4e076fe4a454249470dfee322d`, directly based on active PR #110 branch head `ab560fafe1388323aa84e9ec13f5f526ed609453`. It includes the dashboard conformance work, researched service proposals, review-mode About/services/eight articles, article source mapping, homepage service-link correction, and regression tests. Candidate remains unpushed; exact-head hosted CI, rendered visual QA and G4 acceptance are pending. No merge, Preview deployment, Production deployment, DNS or operational activation occurred.


## Exact-head CI and Preview outcome — 2026-12-30

- Pushed SHA `d1ccd30c31cfd3dca3d05ef72b6db9167f785789` was verified as the branch HEAD.
- Exact-head Documentation Quality passed. Web Quality failed at source-level tests (13 of 64 assertions failed); several assertions were stale against the current review-mode CMS routes and metadata shape. Browser Quality failed because `src/lib/articles.ts` had eight unclosed `sources` arrays; Next/Turbopack reported a parse error at line 26.
- Vercel Preview deployment `dpl_Fes8fDzfxrdnhAE8Y5YFhbvxn4kP` for that exact SHA ended in ERROR because `npm run build` exited 1 on the same TypeScript source parse error. It was Preview-only; no Production, merge, DNS or alias action occurred.
- A detached remediation candidate is prepared at `eac13313c36f9045588a33bfc93e3438dd9821ac`. It closes all eight article source arrays, makes CMS pages explicitly dynamic, improves the services disclaimer accessible name, and aligns source-level tests with the current implementation/review-mode boundary.
- This remediation candidate is not pushed. Exact-head CI and a fresh Preview remain pending explicit approval of this new SHA. No local tests are claimed.


## Remediation follow-up — candidate refresh 2026-12-31

- Latest detached candidate: `a07614716bc01276faf0c8386119d41bcb3a4c7a`; it supersedes the earlier unpushed remediation candidate `3dc749b16a92aea9bd6ff14f4dcf02be66a0636d`.
- Follow-up review found additional assertions that would become visible after the first failing assertion was corrected. Updated metadata assertions to tolerate formatting, made the About test verify that proposed copy is gated behind explicit review mode rather than banning the text from source, and aligned the service intake copy with the established contact-first guidance.
- Added a regression test requiring exactly eight editorial source arrays, each with a label, organization attribution and HTTPS URL. Static inspection confirms all eight arrays are closed and contain HTTPS references.
- Compare against previous pushed HEAD `ab560fafe1388323aa84e9ec13f5f526ed609453`: 11 commits ahead, 0 behind, 23 changed files. This is a detached, unpushed candidate. No local or exact-head CI result exists for it; the fixes are not yet CI-verified.
- Exact SHA approval is still required before pushing this candidate to `feat/109-admin-request-detail-history-filters`. No merge, Production deployment, DNS/domain/alias changes or operational activation.


## Baseline correction — pushed HEAD confirmed 2026-12-31

- The actual last pushed branch HEAD is `d1ccd30c31cfd3dca3d05ef72b6db9167f785789`, which was pushed after owner approval. Earlier references to `ab560fafe1388323aa84e9ec13f5f526ed609453` as the last pushed HEAD were inaccurate; that SHA is the pre-content ancestor.
- The current remediation candidate immediately before this correction, `cf2b4d7a23ed93cdb055a85b25c8b20bf4dbf242`, compares to the actual pushed HEAD as 9 commits ahead, 0 behind, with 12 changed files. The 12-ahead / 23-file comparison was relative to the older pre-content ancestor and included the three commits already pushed in `d1ccd30...`.
- This correction is documentation-only; the latest candidate SHA will change after this commit. No push to the feature branch has occurred after `d1ccd30...`.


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


## Exact-head CI remediation — 2026-12-31

- Owner-approved push SHA `e8ac960606f22a429afd8942e8f123d2410b9550` is the current branch head at the time of this checkpoint.
- Documentation Quality #52847382339: SUCCESS.
- Web Quality #52847382638: source tests 65/65 PASS and dependency audit completed; ESLint failed at `src/app/admin/page.tsx:78` because the initial dashboard effect called a loader that synchronously set loading state. Type check and production build were skipped after lint fail-fast.
- Browser Quality #52847382283: 100 passed, 4 skipped, 3 failed and 1 flaky. The repeated KPI assertion selected the hidden responsive badge variant in Chromium/Firefox/WebKit. The retry test's generic `getByRole("alert")` matched both the dashboard error and Next.js route announcer, causing a strict-mode ambiguity in Firefox.
- Prepared detached remediation commit `14007f053a3187a9e33da26c64c7122f248f65b1` (parent `e8ac960...`) with a focused fix: initial load no longer sets state synchronously before the awaited API response; explicit user refresh owns loading/error reset; KPI assertion scopes to the visible desktop table badge; retry assertion scopes to `.admin-dashboard-error[role='alert']`.
- Static code review confirms the intended call paths and selectors. No local execution or exact-head CI exists for `14007f...`; do not claim the fixes pass until rerun.
- Candidate is detached/unpushed. No Vercel Preview was created. PR #110 remains OPEN / DRAFT / UNMERGED. No merge, Production deployment, DNS/domain/alias change or operational activation. Exact-SHA approval is required before any push or deployment-triggering action.


## Authoritative exact-head validation — 2026-12-31

- Exact pushed branch and PR #110 head: `ded84461c3d0f2b1a645a56f995b93f4c7d13553`.
- Web Quality #52858085613: SUCCESS — `npm audit --audit-level=high` found 0 vulnerabilities; 66/66 source-level tests passed; ESLint passed; TypeScript passed; Next.js production build passed.
- Browser Quality #52858085596: SUCCESS — 108 Playwright tests across Chromium, Firefox and WebKit; 104 passed, 4 expected skips, 0 failed. Chromium axe WCAG 2.2 AA passed; Firefox/WebKit axe cases were expected skips.
- Documentation Quality #52858085565: SUCCESS — 7 Python documentation/policy tests passed; required-file, UTF-8 and local-link validation passed.
- Browser evidence artifact #18285182229 (`dama-gostar-browser-evidence`) is attached to this exact SHA. It contains 18 public screenshots (About, Blog, Contact, Home, Portfolio, Services at 1440/768/360 widths); no trace files or admin screenshots. The inspected Home, Services and Contact captures show coherent RTL responsive layout. Services intentionally remains in a prepared/pending-content state; proposed service content is not public until owner/client approval.
- Non-blocking maintenance warnings: Node 20 action deprecation notices, runtime/dependency deprecations (`punycode`, `url.parse()`) and one npm cache reservation race. None failed CI.
- PR #110 remains OPEN/DRAFT/UNMERGED; Sprint #94 remains OPEN/NOT ACCEPTED. #109 is not accepted without live Laravel/MySQL/Sanctum integration and persistence evidence. #111/#112 still require manual rendered/accessibility/content review and owner/client G4. No merge or deployment.
- Progress estimates remain provisional: development maturity approximately 64%; release readiness approximately 25%. Do not increase these management estimates solely because CI is green; unresolved runtime/security, content, live integration and G4 gates remain.
- Notion project profile and GitHub PR/Issue checkpoints have been synchronized. This commit is the repository continuity synchronization candidate; it is detached and unpushed pending exact-SHA approval.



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
