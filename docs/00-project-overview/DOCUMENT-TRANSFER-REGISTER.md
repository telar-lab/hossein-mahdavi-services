# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 2.8.0  
**Status:** Public/Admin UX design baseline merged; Dama Gostar client content baseline added in PR #31; implementation readiness gates in PR #29  
**Last reviewed:** 2026-12-30

## 1. Purpose and provenance

The original source texts for documents 1–9 were supplied by the user in the project conversation. Repository files are reconciled project baselines prepared from those source texts and subsequent evidence checks. They are not represented as byte-for-byte or verbatim archival transcripts unless explicitly stated.

The repository is the canonical source for approved requirements, decisions, design specifications, code, tests, and release records.

## 2. Source document register

| # | Source document | Original source text received | Current repository baseline | Status |
|---|---|---|---|---|
| 1 | Project Charter v1.0 | Yes | 01-product/PROJECT-CHARTER.md | Reconciled |
| 2 | PRD v1.0 | Yes | 01-product/PRD-BASELINE.md | Reconciled; field requirements aligned |
| 3 | Sitemap & User Flow v1.0 | Yes | 01-product/SITEMAP-AND-USER-FLOWS.md | Route/flow baseline retained |
| 4 | Technical Architecture v1.0 | Yes | 04-architecture/TECHNICAL-ARCHITECTURE.md; OTRAGH-STACK-VERIFICATION.md | Reconciled; host-dependent decisions open |
| 5 | Database Design v1.0 | Yes | 05-database/DATABASE-DESIGN.md | Logical model reconciled; migrations not approved |
| 6 | API Contract v1.0 | Yes | 06-api/API-CONTRACT.md | Reconciled; OpenAPI and implementation schemas pending |
| 7 | Authentication & Security v1.0 | Yes | 07-security/AUTHENTICATION-AND-SECURITY.md | Reconciled; origin/host details open |
| 8 | UI/UX Design Specification v1.0 | Yes | 02-ux/UI-UX-SPECIFICATION.md | Reconciled |
| 9 | Design System Specification v1.0 | Yes | 03-design-system/DESIGN-SYSTEM-SPECIFICATION.md | Reconciled; final visual values pending brand review |
| 10 | Dama Gostar initial client content | Received 2026-12-08 | 01-product/DAMA-GOSTAR-CONTENT-BASELINE.md | Recorded; client approval and asset intake pending |

## 3. Public wireframe register

| Stage | Artifact | Repository evidence | Actual status |
|---|---|---|---|
| 10.1 | Home page | Existing project specification/history | Prepared textual baseline; visual artifact not independently verified in this register |
| 10.2 | Service Request Form | Existing project specification/history | Prepared textual baseline; visual artifact not independently verified in this register |
| 10.3 | Services Listing and Service Detail | Existing project specification/history | Prepared textual baseline; visual artifact not independently verified in this register |
| 10.4 | Portfolio Listing and Portfolio Detail | WIREFRAME-10-4-PORTFOLIO.md v2.0.0 | Merged in PR #8 |
| 10.5 | Blog Listing and Article Detail | WIREFRAME-10-5-BLOG.md v2.0.0 | Merged in PR #9 |
| 10.6 | About | WIREFRAME-10-6-ABOUT.md v1.0.0 | Merged in PR #11 |
| 10.7 | Contact | WIREFRAME-10-7-CONTACT.md v1.0.0 | Merged in PR #13 |
| 10.8 | Shared public shell and global states | WIREFRAME-10-8-SHARED-SHELL.md v1.0.0 | Merged in PR #15 |

## 4. Admin UX register

| Area | Artifact | Repository evidence | Actual status |
|---|---|---|---|
| Admin UX roadmap | ADMIN-UX-ROADMAP.md v1.0.0 | PR #17 | Merged |
| Admin Login | WIREFRAME-ADMIN-LOGIN.md v1.0.0 | PR #17 | Merged |
| Admin Shared Shell | WIREFRAME-ADMIN-SHELL.md v1.0.0 | PR #17 | Merged |
| Admin Dashboard | WIREFRAME-ADMIN-DASHBOARD.md v1.0.0 | PR #17 | Merged |
| Requests list/detail/status workflow | WIREFRAME-ADMIN-REQUESTS.md v1.0.0 | PR #19 | Merged |
| Services management | WIREFRAME-ADMIN-SERVICES.md v1.0.0 | PR #21 | Merged |
| Portfolio management | WIREFRAME-ADMIN-PORTFOLIO.md v1.0.0 | PR #23 | Merged |
| Blog management | WIREFRAME-ADMIN-BLOG.md v1.0.0 | PR #25 | Merged |
| General Settings | WIREFRAME-ADMIN-SETTINGS.md v1.0.0 | PR #27 | Merged |

Wireframe documents are textual design specifications, not Figma source files or exported high-fidelity mockups. Do not infer the existence of image exports or editable design files unless exact repository artifacts are verified.

## 5. Architecture and implementation readiness

| Artifact | Repository evidence | Status |
|---|---|---|
| Engineering Delivery Baseline | docs/04-architecture/ENGINEERING-DELIVERY-BASELINE.md | Merged baseline |
| Implementation Readiness and Hosting Gates | docs/04-architecture/IMPLEMENTATION-READINESS-AND-HOSTING-GATES.md | Merged in PR #29 |

## 6. Repository implementation evidence

At this review, the default branch contains project documentation. No application source tree/package manifests, CI workflow, completed application tests, or deployment evidence have been confirmed. This register must be updated when these artifacts are actually added and verified.

## 7. Rules

- Client-supplied brand/content received on 2026-12-08 is recorded in DAMA-GOSTAR-CONTENT-BASELINE.md; do not treat it as Production-approved until confirmation is recorded.

- Never label reconstructed/reconciled files as verbatim originals.
- User-supplied source text is the requirements source of truth, subject to recorded conflict resolution.
- Record provenance, version, status, and unresolved decisions.
- Do not turn logical database design into migrations until architecture, retention, and API decisions are sufficiently settled.
- Do not finalize frontend rendering/deployment until target hosting capabilities are verified.
- Keep the public design sequence 10.4 -> 10.5 -> 10.6 -> 10.7 -> 10.8, then Admin UX.
- Update this register when a document is recovered, reconciled, approved, superseded, or split.
 

## Current implementation and contract handoff — 2026-12-14

The branch-level PRD conformance audit and contract reconciliation supersede older statements in this register that the application source has not started. The public Next.js frontend exists on open Draft PR #48 (branch feat/35-premium-public-ux); it is not merged, and its visual/design, exact-head CI and browser QA gates remain incomplete. Phase 1 request intake, backend/API, persistence, administrator authentication and CMS are not implemented. Do not infer completion from UX specifications or static public pages.

PR #43 branch docs/42-phase1-contract-decision-register reconciles four product semantics against the PRD: six canonical request states, mandatory service selection, public /blog + admin /admin/blog + API /api/v1/articles, and optional preferred-contact time (not channel). Remaining decisions and host/validation blockers are listed in docs/04-architecture/CONTRACT-CONFLICT-RECONCILIATION-2026-12-14.md and docs/04-architecture/PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md. The latter is unsent and is not approval evidence.

Hosting/server/domain were not purchased as of 2026-12-11; AzarOnline/cPanel is intended direction only. Contract freeze is BLOCKED; exact-head Docs validation NOT VERIFIED; no backend/migration/auth/persistence/private-upload implementation, merge or Production action is authorized. This addendum is the current transfer note; historical entries above remain preserved as dated history.


## API field-level contract handoff — 2026-12-14

- Added `docs/06-api/PHASE-1-API-FIELD-CONTRACT-REGISTER.md` in Issue #53 / Draft PR #53.
- It is a reconciliation draft for public/admin DTOs, write payloads, privacy classification, lifecycle semantics and contract-test traceability; it is not OpenAPI and not implementation authorization.
- It records the current DB baseline of one optional article category and excludes general admin notes pending formal approved scope/data-model change.
- Remaining owner/client, host, privacy and security decisions stay open under Issue #42. No tests, OpenAPI validation, backend, migration, merge or deployment are claimed.
- PR #53 is stacked on PR #43's contract branch and remains unmerged; preserve branch provenance.

 
### PR #53 validation transfer note — 2026-12-14

At head `0e90fc998fd292e328fd86423c3177aea97398db`, Documentation quality run #49349762549 failed before executable steps/logs were available (job #151867468375; steps=null; BlobNotFound/404). Treat validation as NOT VERIFIED. No validator PASS, content failure, tests, OpenAPI validation, or implementation is claimed.


## Media and redirect API coverage handoff — 2026-12-14

- Issue #55 / PR #56 introduces `PHASE-1-MEDIA-AND-REDIRECT-OPERATION-COVERAGE.md`, based on PR #53 field-level contract head `fe249676019f1c79c6d95813b26cb8bff5c15e00`.
- The proposal identifies the missing shared admin content-media upload operation and defines candidate staged/private upload, resource attachment, public eligibility, request attachment isolation and atomic redirect behavior.
- It supplements the Admin API Operation Inventory, Field-Level Contract Register and Contract Test Matrix.
- No endpoint, migration, executable test, OpenAPI, storage/host setup or deployment is claimed. Owner and host gates remain open. PR #56 is Draft/open/unmerged; Issue #42 remains open.


## Media class contract correction — 2026-12-24

- PR #56 updates the media/redirect operation coverage and contract test matrix to remove unsupported persisted-purpose assumptions.
- MED-015/016 now cover MIME/signature validation and request/content cross-class relation rejection.
- Admin staged content media and request attachments have distinct relation/transaction lifecycles. No new schema column or migration is proposed.
- No executable tests or DB validation were run.


## API operation-to-test coverage handoff — 2026-12-24

- Issue #65 / Draft PR #66 adds operation-level acceptance scenarios and maps the primary operation inventory to test IDs.
- Updated artifacts: `PHASE-1-CONTRACT-TEST-MATRIX.md`, `PHASE-1-ADMIN-API-OPERATION-INVENTORY.md`, `PHASE-1-API-FIELD-CONTRACT-REGISTER.md`, `API-CONTRACT.md` and `OPENAPI-CONTRACT-COVERAGE.md`.
- Static audit checked 145 unique test ID definitions and found no missing references from the operation inventory. No executable tests or OpenAPI validator ran.
- Current PR #66 head is `b876749a62de939eeb8eba3489ef2c50e1c143b6` (base PR #56 head `575b35cc98611b13f4a1f209fe731178b5458bd8`). Exact-head Documentation Quality run #51616664977 failed before executable steps/logs were available (job #159541973036; `steps=null`, `logs_url=null`); validation is NOT VERIFIED, not PASS.
- PR #66 is stacked on PR #56 and remains Draft/open/unmerged; Issue #42 remains open.


## Issue #65 consistency correction — 2026-12-25

- Draft PR #67 updates the 50-operation Admin API Inventory to align its admin-notes section with Database Design, API Contract and the Field-Level Contract Register.
- Phase 1 excludes general mutable admin notes; only the optional append-only status-history event note remains. Legacy Requests wireframe wording is stale until formally revised. Reintroduction requires an owner-approved scope/data-model change.
- This is documentation-only work on the unmerged PR #67 branch. No OpenAPI freeze, executable API tests, implementation, client approval or deployment is implied; Issue #42 remains open.

## PR #67 cross-document audit and exact-head Docs validation — 2026-12-25

Completed a bounded cross-document consistency pass across the Phase 1 operation inventory, field-level contract register, API Contract, OpenAPI Coverage and contract-test matrix.
- Removed the orphaned duplicate numbered contract gate from the operation inventory.
- Aligned OpenAPI coverage with the required typed success data, pagination metadata/defaults and the canonical 400/422 error-code semantics.
- Repaired the Markdown endpoint table so supplemental media/redirect rows remain part of the same table; removed duplicated private-data disclosure wording.
- Reconciled the stale claim that all CON-01–06 remain unresolved with the current partial resolutions and still-open owner/host decisions.
- Added `tests/docs/test_api_contract_consistency.py`; the exact-head workflow executed 9 Python documentation tests, all passed.

PR #67 exact head `c4a4ec15a49abff694775f7a3ee2dee9f99e76e8`; Documentation Quality run #51790052954 completed SUCCESS. The job executed the documentation-validator unit tests and repository documentation validation successfully. This is documentation integrity and static consistency evidence only; it is not OpenAPI schema validation, executable API/backend/database/security tests or implementation authorization.

Issue #42 remains OPEN/BLOCKING until owner/host decisions, final schemas, executable contract/security tests and exact-head evidence satisfy its exit criteria. No backend, migrations, auth, request persistence, private uploads, merge or deployment is authorized by this documentation work.


## PR #56 validation status correction — 2026-12-25

- Corrected the previous validation state: PR #56 exact head `575b35cc98611b13f4a1f209fe731178b5458bd8` passed Documentation Quality on targeted rerun #51615449462 attempt 2 / job #160075008832.
- Initial attempt 1 failed before executable steps were exposed; attempt 2 ran the validator unit tests and repository documentation validation successfully on GitHub-hosted Ubuntu 24.04.
- This does not establish OpenAPI, API, backend, database, storage, upload-security, hosting or deployment readiness. PR #56 remains Draft/open/unmerged; Issue #42 remains open.

## Quality-first delivery and exact-head reconciliation — 2026-12-25

Owner decision: the one-week delivery target is withdrawn. Active project delivery now follows the quality-first, evidence-gated milestones in [Issue #76](https://github.com/telar-lab/hossein-mahdavi-services/issues/76); historical [Issue #75](https://github.com/telar-lab/hossein-mahdavi-services/issues/75) is closed as superseded. There is no fixed Production date.

PR #56 remains a documentation/contract proposal only. Issue #42 is still open and blocks backend, API, database migrations, authentication, request persistence and private-upload implementation until the applicable contracts and owner/host decisions are accepted.

Exact-head reconciliation: commit `4af910700d36022a72233d43097fbc07b8cd658d` changes only `docs/00-project-overview/DOCUMENT-TRANSFER-REGISTER.md`; the Event Log, Current Handoff and Project Status on this branch did not contain that commit's validation addendum. The earlier Documentation Quality PASS #51615449462 attempt 2 / job #160075008832 applies to SHA `575b35cc98611b13f4a1f209fe731178b5458bd8` only. No workflow run was returned for `4af910700d36022a72233d43097fbc07b8cd658d`; it remains NOT VERIFIED.

After this reconciliation, the branch requires fresh exact-head Documentation Quality validation. A passing documentation workflow will not validate OpenAPI, executable API tests, backend, database, storage, upload security, host capabilities or deployment.

All project records must remain consistent with the fixed Modular Monolith architecture and Phase 1 exclusions. GitHub-hosted Actions on `ubuntu-24.04` only; no local/self-hosted runner. No fabricated business facts, merge, deployment, DNS, hosting purchase, secrets/access/billing/visibility change or destructive migration without the applicable approval.


## PR #53 contract reconciliation incorporated — 2026-12-25

Current PR #53 field-level contract register head `ca02940ecf06408430737e0f0eec296d139cf290` is now an explicit parent of this PR #56 branch. Its correction is carried into this branch's API operation inventory: general mutable `admin_notes` are excluded from Phase 1; only the optional append-only status-history event note remains. This is a documentation reconciliation, not client approval or implementation authorization. PR #53 exact-head Documentation Quality run #51778357638 passed (validator and repository docs validation). Issue #42 remains open.


## Contract consistency correction — 2026-12-26

Branch `docs/42-contract-conditional-attachments-atomicity` carries a cross-layer correction across Database Design, API Contract, OpenAPI Coverage, Field Contract Register, Contract Test Matrix and Decision Register. Customer request-image uploads are excluded unless explicitly owner-approved and host/private-storage evidence is verified; the preferred-contact field is an optional Select with unresolved choices/representation; `request_reference` is the proposed canonical term but physical naming/disclosure remain open. Request creation and initial history, and each approved status transition and its immutable history event, must be atomic; stale writes cannot overwrite newer state. History actor type/identity and initial system-vs-admin attribution remain unresolved. Regression tests were added, but exact-head GitHub Actions validation is pending. No implementation or release authorization is implied.


## PR #82 Documentation Quality evidence — 2026-12-26

PR #82 head `2075dafdb9cadc3a2eb3ed9d74925816c84458bf` passed Documentation quality run #52001034051, job #160781078877, on GitHub-hosted `ubuntu-24.04`. The pull-request workflow checked out merge ref `4b0b94a5d62c2829d086400ba7f581078bda2e87` (PR head + base). All 12 Python tests passed, including new contract-consistency regressions; repository documentation validation passed. Evidence is documentation-only, not OpenAPI schema, runtime/API, database, security or host validation. PR #82 remains open/unmerged; Issue #42 remains open.


## PR #82 follow-up validation — 2026-12-26

PR #82 head `368c961ff5210623a1a151e9dff11862d2427d4a` passed Documentation quality run #52001161268 / job #160781520677 on GitHub-hosted `ubuntu-24.04`; all 12 Python unit tests and repository documentation validation passed. This remains documentation-integrity evidence only, not OpenAPI schema or runtime validation.


## Post-validation contract review correction — 2026-12-26

After the recorded PR #82 validation, a final review corrected the ST-010 table formatting, removed the remaining initial-system-actor assumption and obsolete `tracking_code` reference, and aligned OpenAPI status mutation with atomicity/rollback/stale-write requirements. The earlier run #52001161268 applies to the prior head only; the new head requires fresh GitHub-hosted CI.


## PR #82 conditional test-suite scope — 2026-12-26

MED-001–009 are now explicitly conditional on owner approval and verified host/private-storage gates; MED-010 onward remains admin/content-media scope. Prior head `ed4ccfc437341b63ceaf70a241e2a1af5fd6d06b` passed Documentation quality run #52001375540 / job #160782202973 on Ubuntu 24.04 with all 12 tests and docs validation passing. The latest conditional-suite boundary addition requires fresh validation.


## PR #82 final contract-scope validation — 2026-12-26

Head `5f027f9f1a83a906568fe2f1bc3471f301880449` passed Documentation quality run #52001484127 / job #160782543429 on GitHub-hosted Ubuntu 24.04: 12 Python tests passed and repository documentation validation passed. This is documentation-only evidence; subsequent evidence-record updates require the final PR check.


## 2026-12-27 — lifecycle/idempotency audit controls

Track the following as blocking controls until resolved: owner-approved request transition graph and terminal/reopen behavior; history actor schema and deactivation preservation; idempotency payload fingerprint and post-retention guarantee; numeric rate-limit policy; verified recovery channel; request/log/backup retention; RPO/RTO and incident ownership; and actual hosting/domain evidence for Sanctum topology. Reference the lifecycle/idempotency audit and test matrix. Do not mark implementation-ready or Production-ready while these gates remain open.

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

## Transactional notification documentation transfer — 2026-12-27

- Added architecture baseline: docs/04-architecture/PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md. It defines the Phase 1 transactional SMS event catalogue, provider-neutral adapter/outbox, retry/delivery model, privacy/security boundaries and Persian provider-panel templates DG-SMS-001–007.
- Added admin UX specification: docs/02-ux/ADMIN-NOTIFICATIONS-SMS-UX-SPECIFICATION.md. Defines Settings → Notifications & SMS, buttons, states, history, test-send, retry/resend and global pause/resume.
- Reconciled PRD, Database Design, API Contract, OpenAPI Coverage, API Field Contract Register, Admin API Operation Inventory, Contract Test Matrix and Authentication/Security specification.
- Preferred first provider target: SMS.ir, based on Otragh's documented integration and current official API docs for service templates, reports and Sandbox. This is not a verified client account or live activation. No credentials, sender line or live templates were provisioned.
- All changes are documentation/contract/UX only. Issue #42 remains OPEN/BLOCKING; no migration, backend, worker, admin UI, live SMS, merge or deployment.


## Project Rules v1.1.0 — owner-authorized transactional-notification scope amendment — 2026-12-28

- Updated `PROJECT_RULES.md` from v1.0.0 to v1.1.0 to reconcile the earlier blanket automated-SMS exclusion with the later owner-authorized Phase 1 transactional notification decision dated 2026-12-27.
- The amendment explicitly includes only provider-neutral transactional request/customer-status SMS and restricted internal operational alerts; marketing/promotional/bulk SMS, inbound capture, SMS login/recovery and arbitrary bulk sending remain excluded.
- Reconciled request fields/status vocabulary: customer request-image uploads remain excluded; status machine values use the approved lifecycle vocabulary; preferred contact is an optional callback-time window, not an appointment.
- Recorded cost/schedule treatment without inventing a commercial change: the 30,000,000 toman and 18–28 working-day baselines remain recorded, but no additional fee or unchanged delivery promise is implied. Third-party provider charges remain separate; revised effort forecast is pending verified host/provider/legal dependencies.
- The owner-accepted homepage baseline on PR #79 was amended to point to the later transactional-SMS scope decision without changing the approved visual baseline.
- Provider procurement, credentials, sender-line activation, live sends, backend/worker implementation and release remain gated by Issue #42.
- This is a documentation/governance reconciliation only; no runtime implementation, purchase, live SMS, merge or deployment occurred.


## Admin first-account provisioning — PR #93 — 2026-12-29

Backend PR #93 adds the guarded interactive Artisan command `php artisan admin:create-first`, tracked by Issue #92 and stacked on PR #86.

- Requires explicit `ADMIN_BOOTSTRAP_ENABLED=true`; default is false.
- Explicitly forbidden when Laravel's detected environment is Production, even if the flag is accidentally enabled.
- Requires exactly one unique email or phone identifier.
- Password and confirmation are read through hidden interactive prompts; no password argument, environment variable, default credential or output is used. Minimum bootstrap password length is 12 characters and whitespace-only input is rejected.
- Refuses to create or alter an account if any administrator already exists. MySQL serializes the first-admin precondition using a named lock and the command rechecks inside a transaction.
- Database/query failures return a generic message without SQL/connection details.
- Authentication/security and Backend README instructions describe the one-time process and immediate disabling of the opt-in flag.

Final exact head: `326161352455c7d3f8b25afbe02d0088db084463`.
- Backend Quality run #52554503460 — SUCCESS: PHP 8.4.29 **77 tests / 2,337 assertions** and MySQL 8 **77 tests / 2,337 assertions**.
- Documentation Quality run #52554503470 — SUCCESS: documentation validator, OpenAPI 3.1 and repository documentation validation all passed.
- Composer audit found no advisories for the dependency set resolved in this CI run.

PR #93 remains Draft/open/unmerged; PR #86 remains its Draft base. This is code and CI evidence only. No account was created, reset or queried in a live database. No backend host, Vercel environment variable, database, DNS, Production deployment, or secret was changed.

**Current admin access blocker:** Vercel Preview still has no configured Laravel API origin; its `GET /api/v1/auth/csrf-cookie` returned HTTP 404. The Vercel Preview is not Laravel Staging. Login also remains fail-closed until approved login-rate-limit settings are configured. Issue #42 remains OPEN/BLOCKING for actual non-production Laravel deployment, verified Sanctum cookie/CSRF/CORS/stateful-origin topology, approved rate-limit/session/recovery policy, host/runtime/isolation, privacy/legal and operational evidence.

**Next safe sequence:** establish an approved non-production Laravel API runtime and isolated database; verify host/runtime and cookie/CSRF/CORS origin topology; approve and configure login-rate-limit values; apply migrations; then deliberately run the bootstrap command on that non-production database with the opt-in flag temporarily enabled, immediately disable it, and verify login from the matching Preview/Staging origin. No Production account operation is authorized.

## Local-first frontend execution transfer — 2026-12-30

The owner-approved development sequence now prioritizes Local frontend completion before infrastructure and domain work. Existing Next.js app inspection runs at `http://localhost:3000`; no new architecture or hosting project is required to begin. Issue #94 tracks Local startup, public/admin route inventory, browser review, responsive/accessibility regression baseline and targeted UI completion.

Sprint order: S1 Local startup + route/browser inventory; S2 public website UX; S3 admin workspace UX; S4 frontend regression/integration readiness; S5 Staging/hosting/domain/Production release as final gated stage. Exact-head PR and regression evidence, blockers and acceptance boundaries are in `docs/10-roadmap/LOCAL-FIRST-FRONTEND-EXECUTION-PLAN-2026-12-30.md`.

Manual Local inspection is pending and must not be inferred from CI. No overall weighted Phase 1 percentage is recalculated. Issue #42 remains OPEN/BLOCKING for runtime/security/privacy/host/isolation/Staging/release, but does not block independent frontend work. All PRs remain Draft/open/unmerged; no deployment, DNS, hosting, account or provider mutation is implied.
