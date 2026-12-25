# Dama Gostar — Delivery Roadmap, Sprint Plan & Regression Strategy

**Project:** HM-SERVICE-001 — Dama Gostar  
**Baseline date:** 2026-12-25  
**Planning method:** Company Engineering System Kanban with weekly planning and two-week delivery increments  
**Execution platform:** GitHub Actions on GitHub-hosted standard runners only (`ubuntu-24.04`)  
**Status:** Planning baseline; task status must be refreshed from live GitHub evidence before each sprint review.

> This document consolidates the currently visible project tracker, the dependency-ordered Phase 1 backlog recorded by Issue #39 / PR #40, the live implementation and contract branches, and the company-wide POL-19 v1.1.0 decision. It does not replace the client contract, ADR-0001, Issue #42, or exact-head CI evidence.

## 1. Product outcome and Phase 1 boundary

Deliver a premium, trustworthy, Persian RTL public website and a single-admin content/request-management experience for Dama Gostar, with a secure service-request intake path. Phase 1 includes:

- Public website: Home, About, Services, Portfolio, Blog, Contact, Service Request, shared navigation/footer and not-found.
- Service details only after the client confirms the exact service catalogue and content.
- Single-admin experience: login, shell/dashboard, request inbox/detail/status workflow, service/portfolio/article content management and general settings, subject to approved contracts.
- Search visibility, metadata, structured content, sitemap/robots/canonical behavior and accessible responsive rendering.
- Laravel API, MySQL persistence and secure admin authentication only after Issue #42 gates and ADR dependencies are closed.
- Staging and release preparation only after hosting/domain capabilities and operational policies are evidenced.

Explicit Phase 1 exclusions: CRM expansion, customer accounts, scheduling, dispatch, inventory, accounting, payment/e-commerce, SMS automation, AI automation, public customer tracking, general mutable admin notes, standalone media/category/redirect management screens, and any unapproved service/portfolio/testimonial/credential claims.

## 2. Live baseline — 2026-12-25

### 2.1 Verified implementation and quality evidence

| Area | Evidence-based status | Meaning |
|---|---|---|
| Next.js App Router + TypeScript foundation | Implemented on PR #45 branch | Not merged to main or release-ready |
| Premium public UI refinement | PR #48 open/Draft | Source changes exist; G4 visual acceptance remains open |
| Application quality workflows | PR #63 exact head `9d053ddd99a6ffaf4d9735cf9394b6106a18650c` | Web, Browser and Docs all passed on GitHub-hosted Ubuntu 24.04 |
| Web checks on PR #63 | Run #51703951741 | 39/39 source tests, npm audit 0 vulnerabilities, ESLint, TypeScript and Next.js production build passed |
| Browser checks on PR #63 | Run #51703951857 | 20 passed / 4 intentional skips; Chromium axe WCAG 2.2 A/AA and evidence upload passed |
| Documentation checks on PR #63 | Run #51703951715 | Documentation validator and Python tests passed |
| Main Docs hosted-runner change | PR #71 exact head `21cb8a24090f735fbff114ce386a9e3703caff72` | Docs run #51704599574 passed; PR is still Draft/unmerged |
| Current PR #48 exact-head state | Head `92b0a9fe5dc2e72c7080ada5ae991b9e0e6a04bb`; runs #49282362508, #49282362567, #49282362536 failed | Latest PR #48 head is NOT VERIFIED; inspect failure cause and rerun after hosted workflows are inherited |
| API operation traceability | PR #67 head `bed38a8610635edb35b3c31d4c371c8bef3640d0`, Docs #51778515380 passed | 50 operation rows, 155 unique test IDs, no duplicate IDs, all rows resolve; documentation/static analysis only |
| Database query/index proposal | PR #54 head `13d6d560e02cfa35d25157bd601166f47fa1d652`, Docs #51779188129 passed | 32 candidate index IDs; proposal only, no MySQL execution or performance evidence |
| Media/redirect operation design | PR #56 | Earlier Docs pass is for SHA `575b35cc98611b13f4a1f209fe731178b5458bd8`; current head `4af910700d36022a72233d43097fbc07b8cd658d` has no matching run observed; NOT VERIFIED |
| G4 visual direction/manual QA | Issue #35 / PR #48 | OPEN / BLOCKED; automated accessibility is not visual sign-off |
| Backend/API/DB/auth | Issue #42 | BLOCKED pending contract and owner/host decisions |
| Main protection | Issue #33 | Not verified enabled; required checks are not enforced |
| Production governance | DEP-018 in project records | BLOCKED R3; no Production action is authorized |

### 2.2 Live work inventory

| Tracker item | Current role | State |
|---|---|---|
| #33 | Main branch protection and required-check governance | Open; owner/admin configuration and read-back required |
| #35 | UX/UI audit and G4 acceptance | Open; manual visual acceptance incomplete |
| #36 | Enforceable quality gates and Regression policy | Open |
| #39 / PR #40 | Dependency-ordered Phase 1 implementation backlog | Open tracker; existing backlog is the source baseline |
| #42 / PR #43 | DB/API/privacy/security decision gate | Open; blocks backend and persistence |
| #44 / PR #45 | Application foundation | Open; Draft implementation branch |
| #51 / PR #52 | Project Engineering System adoption | Open; documentation alignment work |
| #55 / PR #56 | Media upload and redirect operation coverage | Open; latest exact-head Docs evidence missing |
| #59 / PR #60 | Commercial contract record and reusable baseline | Open; documentation record |
| #65 / PR #66 / PR #67 | API operation-to-test traceability and response/error reconciliation | Open; PR #67 Docs exact-head passed |
| #68 / PR #71 | Hosted-only runner policy and main Docs workflow | Open; PR #71 exact-head Docs passed |
| PR #48 | Public UX implementation | Draft/open; G4 and latest-head CI unresolved |
| PR #63 | GitHub-hosted Docs/Web/Browser workflows | Draft/open; exact-head checks green; stacked on PR #48 |
| PR #64 | Project status and evidence refresh | Draft/open; evidence-only; latest-head check must be verified before acceptance |
| PR #53 | API field-level contract register | Draft/open; exact-head Docs #51778357638 passed |
| PR #54 | DB query/index plan | Draft/open; exact-head Docs #51779188129 passed |
| PR #58 | POL-20 project adoption | Open, non-Draft |
| PR #62 | Official company-name standardization | Open, non-Draft |
| PR #32 / #34 / #41 | Brand source assets, confirmed business hours and primary phone | Open, non-Draft records; retain source provenance and review merge readiness |

## 3. Complete Phase 1 work breakdown

The following is the consolidated delivery inventory. Existing issue numbers are retained; proposed subtask IDs are stable planning identifiers and must be mapped to existing Issues or created as individual Issues before implementation when they become sprint-ready.

### EPIC A — Governance, project control and GitHub execution

- **A-01 — POL-20 and project startup rules:** verify documentation-first startup, task handoff, no-repeat questions and authority boundaries. Existing: #51 / PR #52, PR #58.
- **A-02 — Hosted-only CI baseline:** make every active Docs/Web/Browser/Backend/API/DB/Security/Packaging workflow use GitHub-hosted runners; remove/retire every self-hosted, Mac/MSI/UTM/WSL/local-service dependency. Existing: #68, PR #63, PR #71.
- **A-03 — Main protection:** require PRs, prevent force-push/deletion, configure review policy and exact observed required checks, then read back the effective configuration. Existing: #33. Requires authorized repository administration.
- **A-04 — Issue/PR traceability:** every task links requirement → Issue → branch → PR → exact SHA → CI evidence → docs/handoff.
- **A-05 — Project controls and dependencies:** keep Control Register, Dependency Register, Event Log, Transfer Register, Project Status and Current Handoff consistent. Existing: PR #64.
- **A-06 — Repository visibility:** keep current public development state until the owner decides otherwise; never change visibility automatically.

### EPIC B — Discovery, content provenance and visual system

- **B-01 — Client contract baseline:** verify signed/approved commercial scope, phase deliverables, exclusions, payment and external-cost boundaries. Existing: #59 / PR #60.
- **B-02 — Brand source integrity:** preserve canonical logo/banner originals; derivatives must be traceable and never replace originals. Existing: #32.
- **B-03 — Confirmed business facts:** maintain provenance for primary phone, business hours, service area, address, email, WhatsApp and public claims. Existing: #34 and #41; unknown facts stay unpublished.
- **B-04 — Service catalogue approval:** obtain exact service names, descriptions, coverage and operational limits before publishing service detail pages. Existing gate: #35 / #42.
- **B-05 — Portfolio and editorial evidence:** obtain real project images, descriptions, permissions and article authorship; no fabricated portfolio, testimonial, credential or result.
- **B-06 — Competitor and audience research:** reconcile the local Sari scan and HVAC reference teardown with customer intents, differentiation and evidence limitations. Existing: #35.
- **B-07 — Final art direction:** settle one visual direction against supplied brand assets, contrast and content constraints. Existing: #35 / PR #48.
- **B-08 — Design system:** finalize tokens, typography, spacing, components, responsive rules, interaction states and component reuse. Existing: #38 / #35.
- **B-09 — G4 visual acceptance:** inspect rendered screenshots and journeys across mobile/tablet/desktop; record deviations, keyboard, screen reader, 200% zoom/reflow, contrast and reduced-motion results; obtain owner sign-off. Existing: #35.

### EPIC C — Public website and content experience

- **C-01 — App foundation:** Next.js App Router, TypeScript, RTL shell, semantic landmarks, metadata, typography, responsive navigation and not-found. Existing: #44 / PR #45.
- **C-02 — Shared public shell:** header, navigation, mobile menu, footer, breadcrumbs, CTA and accessible focus/active states.
- **C-03 — Home page:** approved positioning, service pathways, process, trust evidence, CTA and responsive composition.
- **C-04 — About page:** only confirmed company story, team and credentials; unknown content omitted.
- **C-05 — Services index:** approved service taxonomy and clear service-intent routing; pending approval states until catalogue is confirmed.
- **C-06 — Service detail template:** content sections, process, FAQs, eligibility caveats and request CTA; enable only approved slugs.
- **C-07 — Portfolio index/detail:** real approved projects only; categories and gallery behavior without inventing work.
- **C-08 — Blog index/article:** editorial structure, author/date metadata, categories and related content; no placeholder content in public output.
- **C-09 — Contact page:** confirmed contact channels and business hours; no inferred address or WhatsApp.
- **C-10 — Service request UI:** accessible validation, privacy explanation and error/success states; submission remains inactive until approved secure persistence exists.
- **C-11 — SEO foundation:** metadata, canonical, Open Graph, sitemap, robots, structured data and indexing policy; verify rendered SSR/SSG/ISR output and noindex private routes.
- **C-12 — Performance and resilience:** image optimization, font loading, caching/revalidation and graceful missing-content behavior.
- **C-13 — Content governance:** source/provenance and approval checks for every public fact and media asset.

### EPIC D — Admin UX and content operations

- **D-01 — Admin information architecture:** confirm routes, roles and task flows against the approved single-admin Phase 1 scope.
- **D-02 — Login and recovery UX:** design only until Sanctum/session/CSRF/origin and recovery contracts are approved.
- **D-03 — Admin shell/dashboard:** navigation, overview and useful empty/loading/error/permission states.
- **D-04 — Request inbox:** search, filter, pagination, status and priority presentation.
- **D-05 — Request detail:** contact details, service/location context, attachment access, immutable status history and permitted actions.
- **D-06 — Status lifecycle UX:** render only approved transition matrix; prevent illegal transitions and explain unavailable actions.
- **D-07 — Services management:** list/create/edit/publish/archive only for approved service fields and media rules.
- **D-08 — Portfolio management:** project metadata, gallery relation, publication and slug lifecycle.
- **D-09 — Article management:** editor, category selection, SEO fields, media and publication states.
- **D-10 — General settings:** business identity, contact channels, hours, logo and approved public settings.
- **D-11 — Admin responsive/accessibility QA:** keyboard, focus, contrast, screen-reader semantics, zoom and safe touch targets.
- **D-12 — No out-of-scope admin modules:** no general CRM, finance, dispatch, scheduling, standalone media/category/redirect CRUD or mutable admin notes.

### EPIC E — API, database and contract closure

- **E-01 — Decision register reconciliation:** keep owner/client decisions, technical defaults and host-dependent facts separate. Existing: #42 / PR #43.
- **E-02 — Field-level DTO contracts:** request/response field names, types, nullability, constraints, privacy, cache and error mapping. Existing: #53.
- **E-03 — Logical data model:** entities, ownership, relations, status history and delete semantics.
- **E-04 — Query/index plan:** admin request query patterns, pagination and candidate indexes; no migration until approved. Existing: #54.
- **E-05 — Media and redirect operations:** upload/create, resource binding, public/private visibility, ownership, orphan cleanup and atomic slug redirect behavior. Existing: #55 / PR #56.
- **E-06 — Operation-to-test matrix:** every candidate API operation maps to stable unique contract test IDs. Existing: #65 / PRs #66–#67.
- **E-07 — OpenAPI 3.x:** schemas, operation IDs, auth/CSRF/rate-limit metadata, error envelope and validation; validate in hosted CI.
- **E-08 — Request idempotency/retry:** duplicate submission and retry semantics, subject to approved business behavior.
- **E-09 — Response/error contract:** stable envelope, error codes, HTTP mapping, pagination and allowlists.
- **E-10 — Rate-limit and cache policy:** public/admin limits, cache-control and revalidation semantics.
- **E-11 — Hosting-dependent contract confirmation:** only finalize upload limits, origin topology, trusted proxy, cookies and storage after purchased-plan evidence.
- **E-12 — Contract consistency audit:** reconcile PRD, ADR, UX, DB, API, Security, OpenAPI and test matrix; close #42 only when all gates have evidence.

### EPIC F — Backend and persistence (blocked until Issue #42 closes)

- **F-01 — Laravel 13 / PHP 8.4 service foundation** within approved Modular Monolith.
- **F-02 — MySQL 8 schema and reversible migrations** from the approved data model.
- **F-03 — Sanctum SPA/session authentication**, CSRF, CORS, cookies, origin and recovery.
- **F-04 — Public content read APIs** with validation, caching and publication filtering.
- **F-05 — Public request intake API** with idempotency, rate limits, privacy and safe error behavior.
- **F-06 — Admin request APIs** with record-level authorization, filters and pagination.
- **F-07 — Status transition service** with immutable history and transaction integrity.
- **F-08 — Content management APIs** for services, portfolio, articles and settings.
- **F-09 — Media storage and delivery** with separate public content media and private request attachments.
- **F-10 — Redirect lifecycle** with collision/loop rejection and atomic slug updates.
- **F-11 — Audit events and operational logs** with approved retention and access controls.
- **F-12 — Frontend/API integration** with typed client, error states, loading states and session expiry behavior.

### EPIC G — Security, privacy, reliability and operations

- **G-01 — Threat model and data inventory** for public forms, admin, media and logs.
- **G-02 — Input validation and output encoding** across frontend/API/content.
- **G-03 — Authorization negative tests** for every admin and private attachment operation.
- **G-04 — Upload security** (type/content validation, size limits, ownership, storage, access and orphan handling) based on verified host capability.
- **G-05 — Privacy retention/deletion/anonymization** approved by owner/client before Production.
- **G-06 — Session/CSRF/CORS/cookie/proxy hardening** after topology is verified.
- **G-07 — Rate limits, abuse protection and idempotency** with negative tests.
- **G-08 — Dependency/security scanning** for npm and Composer; secrets and permissions checks.
- **G-09 — Backup/restore policy:** RPO/RTO, backup retention, restore test, responsibilities and incident plan.
- **G-10 — Observability:** health checks, structured logs, error tracking and safe redaction.
- **G-11 — Hosting/domain readiness:** exact purchased cPanel plan, PHP/Node/SSH/cron/storage/SSL/DB limits, DNS ownership and deployment constraints.
- **G-12 — Production approval:** explicit action/target/environment/version authorization and rollback plan; no agent self-approval.

### EPIC H — Regression, acceptance and release

- **H-01 — Regression inventory:** map every critical public/admin journey to tests and evidence.
- **H-02 — Unit/component regression:** validation, navigation, formatting, content state and reusable UI.
- **H-03 — Browser E2E regression:** all public routes and approved admin journeys across Chromium/Firefox/WebKit where supported.
- **H-04 — Accessibility regression:** WCAG 2.2 A/AA automated scan plus manual keyboard, screen reader, zoom and contrast review.
- **H-05 — SEO regression:** metadata, canonical, sitemap, robots, structured data, 404/redirect and noindex checks.
- **H-06 — API contract regression:** OpenAPI validation, success/error/validation/auth/authorization/conflict/rate-limit/idempotency cases.
- **H-07 — Database integration regression:** GitHub Actions ephemeral MySQL 8 service container, migrations, FK/delete, transactions and query behavior.
- **H-08 — Security regression:** dependency audit, secret scan, auth bypass, IDOR, private media, CSRF/CORS and upload abuse.
- **H-09 — Performance regression:** representative Core Web Vitals and API/query baselines after realistic content/data are defined.
- **H-10 — Staging smoke and UAT:** exact candidate SHA, environment evidence, business walkthrough and client acceptance.
- **H-11 — Release readiness:** known issues, rollback, backup/restore, monitoring, support and explicit approval.
- **H-12 — Handover:** admin guide, operations runbook, credentials transfer through approved secure channel, training and acceptance record.

## 4. Sprint plan

The company lifecycle standard uses weekly planning and two-week delivery increments. Sprint dates below are planning windows, not external commitments. Capacity is intentionally limited to one major initiative at a time; scope is re-forecast after evidence and blockers are reviewed.

### Sprint 0 — Baseline and recovery

**Window:** 2026-12-25  
**Goal:** establish one truthful project plan, current task inventory and regression baseline.

- [x] Refresh live issues and open PR inventory.
- [x] Reconcile the current GitHub-hosted-only policy and central POL-19 v1.1.0.
- [x] Record exact-head evidence for PR #63 and PR #71.
- [x] Identify the stale/missing exact-head validation for PR #48 and PR #56.
- [x] Separate G4, Issue #42, Main protection and Production as distinct blockers.
- [ ] Publish this roadmap through a reviewed documentation PR and synchronize the Notion project profile.
- [ ] Refresh every active workflow and branch head before starting implementation work.

**Exit:** one approved tracker map, one current sprint backlog, and no local runner dependency.

### Sprint 1 — G4 + CI integration + contract closure

**Window:** 2026-12-26 to 2027-01-08  
**Sprint goal:** produce an independently reviewable public UX candidate with current hosted CI evidence, while closing only those contract documents that do not require owner/client/host decisions.

**P0 — Sprint commitments**
1. **S1-01:** review PR #71 for workflow scope, deployment trigger implications and diff safety; obtain exact-head Docs evidence; keep it unmerged until its integration path is safe.
2. **S1-02:** reconcile PR #63 and PR #48 branch lineage; ensure all active workflows in the candidate branch use GitHub-hosted Ubuntu and read-only permissions.
3. **S1-03:** run Web, Browser and Docs on the latest exact candidate SHA; diagnose any pre-step failure from logs and distinguish infrastructure failure from product failure.
4. **S1-04:** complete G4 evidence: screenshots for all public routes at mobile/tablet/desktop, rendered contrast, keyboard, 200% zoom/reflow, reduced motion and screen-reader walkthrough; document defects and owner visual decision.
5. **S1-05:** bring PR #56 to exact-head Docs validation; reconcile media/redirect operation definitions with #53/#54/#67.
6. **S1-06:** finish operation-to-test traceability and cross-document consistency for #42; do not mark unresolved owner/host decisions as complete.
7. **S1-07:** audit all active workflow YAML and repository scripts for self-hosted/local-machine dependencies and add regression coverage.
8. **S1-08:** refresh Project Status, Control/Dependency Registers, Event Log, Transfer Register, Handoff and Notion.

**P1 — Pull only if P0 is not blocked**
- S1-09: refine public content/SEO and page-state defects supported by approved facts.
- S1-10: implement small, isolated frontend improvements with source and browser regression tests.
- S1-11: prepare admin UI acceptance matrix; do not add backend behavior or fake data persistence.

**Sprint exit criteria**
- Current candidate SHA has all applicable hosted workflows green.
- No active workflow depends on self-hosted/local infrastructure.
- G4 has evidence and explicit acceptance or a prioritized defect list with unresolved approval clearly marked.
- PR #56 current head is validated or remains explicitly NOT VERIFIED with reason.
- Issue #42 has a complete decision ledger and no hidden assumptions.
- No unapproved merge, Production, DNS, access, secret, billing or client communication.

### Sprint 2 — Public experience completion and contract freeze

**Window:** 2027-01-09 to 2027-01-22  
**Goal:** complete the approved public website experience and freeze implementable Phase 1 API/DB contracts, if all required owner/client decisions are available.

- **S2-01:** close G4 defects and finalize visual system and reusable components.
- **S2-02:** complete all public routes and approved content states; keep unknown claims unpublished.
- **S2-03:** complete SEO/metadata/structured-data and noindex regression.
- **S2-04:** complete request-form UX and privacy copy; submission remains disabled until secure backend exists.
- **S2-05:** finish Admin UX specification and frontend shell/page states without claiming persistence/auth.
- **S2-06:** publish OpenAPI 3.x and align DTOs, error envelope, status matrix, media, redirects and test IDs.
- **S2-07:** close Issue #42 only if owner/client/host decisions and exact-head schema/contract/security checks are all evidenced.
- **S2-08:** complete GitHub-hosted PHP/Composer, MySQL 8 service-container and API test workflows as gated preparation; no migrations or deploy before contract approval.
- **S2-09:** update docs and handoff with exact SHA and evidence.

**Exit:** public experience accepted; contract gate closed or explicitly remains blocked by named decisions; no fabricated readiness.

### Sprint 3 — Backend vertical slices (conditional)

**Window:** 2027-01-23 to 2027-02-05  
**Entry gate:** Issue #42 closed, approved ADR dependencies present on the integration base, and hosting/data/security decisions sufficient for implementation.

- **S3-01:** Laravel 13 / PHP 8.4 app foundation and GitHub-hosted Composer quality workflow.
- **S3-02:** MySQL 8 schema and reversible migrations; test with ephemeral service container.
- **S3-03:** Sanctum auth/session/CSRF/CORS and negative authorization tests.
- **S3-04:** public content API vertical slice.
- **S3-05:** public request intake with idempotency/rate limit/privacy tests.
- **S3-06:** admin request inbox/detail/status history with immutable transition tests.
- **S3-07:** content-management vertical slices for services, portfolio, articles and settings.
- **S3-08:** media upload/delivery and redirect lifecycle with security tests.
- **S3-09:** typed frontend/API integration and full end-to-end regression.
- **S3-10:** staging deployment design only after host capability evidence and explicit staging target approval.

If the entry gate is not closed, Sprint 3 does not begin backend coding; it continues safe public UX, test automation and contract/decision closure.

### Sprint 4 — Staging, acceptance and release preparation (conditional)

**Window:** 2027-02-06 to 2027-02-19  
**Entry gate:** integrated vertical slices pass CI, security, accessibility and staging readiness checks.

- **S4-01:** verify actual hosting plan and deployment topology.
- **S4-02:** configure staging only with exact environment and explicit authorization.
- **S4-03:** run database migration, API, browser, accessibility, SEO and security regression on the candidate SHA.
- **S4-04:** perform backup/restore rehearsal and record RPO/RTO evidence.
- **S4-05:** client UAT for public and admin workflows.
- **S4-06:** resolve Critical/High defects and record residual risks.
- **S4-07:** prepare release record, rollback plan, runbook, monitoring and handover.
- **S4-08:** Production remains blocked until exact human authorization names target, environment, SHA, action and recovery plan.

## 5. Regression strategy and gate matrix

### 5.1 Required GitHub Actions workflows

Every workflow must run on GitHub-hosted standard runners. No `self-hosted`, custom runner, Mac, MSI, UTM, WSL, local database or external CI dependency is permitted. Use ephemeral GitHub Actions service containers for disposable services. Use least-privilege token permissions, normally `contents: read`, and do not expose secrets to untrusted PRs.

| Workflow | Trigger | Required coverage | Current status |
|---|---|---|---|
| Documentation Quality | PR/push | Markdown/link/content validation, project docs invariants, policy regression tests | Hosted on PR #63 and PR #71; main integration pending |
| Web Quality | PR/push | npm ci, audit, unit/source tests, ESLint, TypeScript, production build | Green on PR #63 exact head |
| Browser Quality | PR/push | Playwright route/viewport/navigation/security/SEO checks, axe scan, artifacts | Green on PR #63 exact head |
| Workflow Policy Regression | Every workflow change | Reject self-hosted/local labels, verify permissions and trigger boundaries | Tests present on PR #63/#71; ensure full active-workflow coverage |
| Backend Quality | When Laravel source exists | Composer validate/audit, PHPUnit, static analysis, formatting | Planned; no backend implementation |
| Database Integration | When schema/migrations exist | MySQL 8 service container, migration up/down, FK/delete/transaction/query tests | Planned; no live DB |
| API Contract | When OpenAPI/API exists | OpenAPI validation, schema compatibility, contract tests, error mapping | Planned; docs traceability exists |
| Security Quality | Every security-relevant change | Dependency audit, secret scan, auth/IDOR/CSRF/CORS/upload tests | Partial via npm audit and browser security checks; expanded suite planned |
| Release/Smoke | Explicit staging dispatch only | Exact SHA, environment guard, health/smoke, artifact and rollback evidence | Not implemented/authorized |

### 5.2 Critical journey regression catalog

| ID | Journey | Minimum assertions |
|---|---|---|
| REG-PUB-01 | Home → Services → Contact/Request | Route integrity, approved copy, CTA destinations, responsive rendering |
| REG-PUB-02 | Mobile navigation | Keyboard open/close, focus return, Escape, aria state, no overflow |
| REG-PUB-03 | Service detail | Only approved slugs resolve; unapproved slugs return 404 |
| REG-PUB-04 | Portfolio/Blog | Empty state is honest; no fabricated project/article; metadata is correct |
| REG-PUB-05 | Contact details | Only confirmed phone/hours/channels render |
| REG-REQ-01 | Request form validation | Labels, required fields, Persian/Latin inputs, validation errors and privacy explanation |
| REG-REQ-02 | Request submission | Must remain inactive until secure API/persistence and policy gates are approved |
| REG-SEO-01 | Public indexing | Canonical, sitemap, robots, metadata, structured data and status codes |
| REG-SEO-02 | Private/admin indexing | noindex and no public sitemap exposure |
| REG-ADM-01 | Admin login/session | Auth, CSRF, session expiry, recovery and negative authorization tests |
| REG-ADM-02 | Request inbox/detail | Search/filter/pagination, per-record authorization, private attachment controls |
| REG-ADM-03 | Status lifecycle | Only approved transitions; immutable history; transaction/rollback behavior |
| REG-CMS-01 | Content management | Validation, draft/publish/archive, slug collision and redirect behavior |
| REG-MED-01 | Public media | Type/content validation, ownership, resource binding and publication-aware delivery |
| REG-MED-02 | Private request attachments | No public access; authorization on every read; retention/deletion policy |
| REG-SEC-01 | Cross-user/object access | IDOR/authorization denial for every admin/private resource |
| REG-SEC-02 | Abuse/idempotency | Rate limits, duplicate retry and replay behavior |
| REG-OPS-01 | Migration/restore | Reversible migrations, backup integrity and restore evidence |
| REG-REL-01 | Staging release | Exact SHA, environment guard, health/smoke and rollback evidence |

### 5.3 Status vocabulary

- **PASS:** all required checks ran and passed on the exact candidate SHA.
- **FAIL:** an executed required test or gate failed; defect or gate must be resolved.
- **BLOCKED:** required decision, permission, dependency or environment is missing.
- **NOT RUN:** not executed.
- **NOT VERIFIED:** evidence is missing, stale or tied to a different SHA.
- **NOT APPLICABLE:** only with a documented reason.

A green Docs workflow does not mean app tests passed. A green Web workflow does not mean Browser/G4 passed. A Preview deployment does not mean production readiness. An earlier SHA's PASS never carries forward to a changed SHA.

## 6. Definition of Ready / Done for each task

### Ready
- Requirement, user outcome, scope and non-goals are explicit.
- Client/owner facts are sourced; assumptions are labeled.
- Dependencies and risk class are known.
- Acceptance criteria are observable and testable.
- Design/API/DB/security decisions are available for the relevant risk level.
- Regression tests are identified before implementation.
- Issue has a branch/PR plan and evidence requirements.

### Done
- Acceptance criteria satisfied on the intended scope.
- Diff independently reviewed; no unapproved scope expansion.
- Exact-head GitHub-hosted CI passes all applicable gates.
- Regression tests cover the changed and impacted journeys.
- Security/privacy and accessibility checks are completed proportionate to risk.
- Docs, Event Log, Project Status, registers and handoff are updated.
- Known limitations and residual risks are recorded.
- Merge, staging, Production and client acceptance remain separate lifecycle decisions.

## 7. Blockers and explicit decision register

The following must not be silently inferred or invented:

1. Client-approved service catalogue, service descriptions and coverage.
2. Real portfolio projects, testimonials, credentials, warranties and publication permissions.
3. Request preferred-contact-time representation and duplicate/idempotency business behavior.
4. Request status transition/reopen matrix and initial immutable status-history event.
5. Request attachment retention, deletion/anonymization and private access policy.
6. Customer tracking reference disclosure and whether any tracking read endpoint is in scope.
7. Upload limits, accepted formats, storage model and host capabilities.
8. Purchased hosting plan evidence: PHP/Node/runtime, SSH, cron, storage, DB, SSL, proxy and deployment constraints.
9. Sanctum origin topology, CSRF/CORS/cookie/session/trusted-proxy configuration and admin recovery.
10. Public/admin rate limits, pagination/sort/filter limits and cache/revalidation.
11. Log/audit retention, backup retention, RPO/RTO, restore and incident responsibilities.
12. Main branch protection, review rule and exact required-check enforcement.
13. G4 visual direction and owner approval.
14. R3 Production target/approval discrepancy and exact release authorization.

## 8. Operating cadence and reporting

- Daily: update task status from actual commits, PRs and workflow runs; surface only material blockers.
- Weekly: plan/re-plan based on capacity, dependencies, risk and exact-head evidence.
- Every two weeks: sprint review with accepted outcomes, regression summary, escaped defects, blocked decisions and next sprint.
- Every PR: report exact branch, base, head SHA, workflow run IDs, tests run/pass/fail/skip and artifacts.
- Every material status update: synchronize GitHub project records and the Dama Gostar Notion Engineering Profile.
- WIP: one major product initiative at a time; do not start backend while Issue #42 is open.

## 9. Immediate next actions

1. Reconcile current branch and workflow state; do not trigger any workflow that routes to a self-hosted runner.
2. Complete hosted-only integration review for PR #71 and PR #63 without merging into main until deployment impact and check requirements are safe.
3. Re-run latest exact-head Web/Browser/Docs for the public UI candidate on the hosted workflow branch; inspect logs for the existing PR #48 failures.
4. Complete G4 screenshot/manual QA and record owner visual decision.
5. Revalidate PR #56 on its current head and reconcile contract artifacts.
6. Keep Issue #42 open until every owner/client/host gate is evidenced.
7. Update status, event log, registers, handoff and Notion after each meaningful checkpoint.

**Non-authorizations:** this plan does not authorize PR merges, Production or Staging deployment, DNS/domain changes, hosting purchases, secrets/access changes, billing, repository visibility changes, destructive migrations, or client communication.


## 10. Execution delta — 2026-12-25

### Sprint 1 tracker
The Sprint 1 execution container is now tracked as [Issue #75](https://github.com/telar-lab/hossein-mahdavi-services/issues/75), covering 2026-12-26 through 2027-01-08. It links the hosted CI, G4, contract closure and documentation synchronization commitments.

### Hosted-only regression expansion
[Draft PR #73](https://github.com/telar-lab/hossein-mahdavi-services/pull/73) replaces the fixed workflow-path list with dynamic discovery of every `.yml` and `.yaml` file under `.github/workflows/`. It requires every declared job runner to be exactly `ubuntu-24.04`, rejects self-hosted/custom labels and verifies `contents: read`.

- Exact head: `4a1a3bcff99a3148e39c1ed1c9c738854d984041`.
- Documentation Quality #51785981075: SUCCESS; 7 Python tests passed, including all 3 runner-policy regression tests; repository documentation validation passed.
- Web Quality #51785981141: SUCCESS; npm audit 0 vulnerabilities, 39/39 source tests, ESLint, TypeScript and Next.js production build passed.
- Runner log confirms GitHub-hosted Ubuntu 24.04 and `contents: read`.
- All 3 currently present workflow files were discovered and checked. PR #73 remains Draft/open/unmerged.

### SEO metadata correction discovered by CI
The prior successful Web build exposed a Next.js warning: relative Open Graph/Twitter image URLs with no verified `NEXT_PUBLIC_SITE_URL` caused a fallback to `http://localhost:3000`. [Draft PR #74](https://github.com/telar-lab/hossein-mahdavi-services/pull/74) adds a fail-closed social image URL resolver, omits social images without a verified HTTPS origin, and adds regression tests. It does not hardcode a production origin or enable indexing.

- Exact head: `bab89c6627285caeb42b3398e8949f6014bae68c`.
- Web Quality #51786248970: SUCCESS; npm audit 0 vulnerabilities, 40/40 source tests, ESLint, TypeScript and Next.js production build passed.
- Documentation Quality #51786248977: SUCCESS.
- The Web build log no longer contains the `metadataBase` / localhost fallback warning.
- Browser Quality #51786248934 is still in progress at the time of this update; no Browser PASS is claimed until it completes.

### PR #48 evidence interpretation
The three workflow jobs associated with PR #48's exact head `92b0a9fe5dc2e72c7080ada5ae991b9e0e6a04bb` failed with `steps=null` and unavailable logs. This establishes no executed test failure and no PASS for those runs. The application source from PR #48 is included in the child hosted-runner branch PR #63, whose exact-head Web/Browser/Docs checks passed at `9d053ddd99a6ffaf4d9735cf9394b6106a18650c`. G4 manual visual direction/acceptance remains independently BLOCKED.

### Current non-closures
PR #71 remains Draft/unmerged; main's Docs workflow integration and public-fork exposure remain open. Issue #33 Main protection is not verified. Issue #42 remains open and blocks backend/API/DB/auth/request persistence/private uploads. No Staging or Production action is authorized.


## 11. G4 decision-history clarification — 2026-12-25

Issue #35's owner decision history is more specific than a generic screenshot/axe checklist:

- The earlier exploratory visual direction was rejected. The later Art Direction V2 in PR #48 is a proposal, not an accepted handoff or selected direction.
- The project requires comparison of three materially distinct visual directions, followed by complete responsive compositions and interaction states for the chosen direction.
- The final handoff must reconcile approved brand source assets and derivatives, palette/token provenance, typography, component states, public and admin journey coverage, and accessibility requirements.
- Rendered review must cover mobile, tablet, desktop and intermediate widths, with keyboard/focus, reduced motion, screen reader, 200% zoom/reflow, rendered contrast and cross-browser evidence.
- Automated axe and successful build/test runs are necessary evidence but do not constitute G4 or owner acceptance.
- Until a complete direction and handoff are accepted, do not add material UI redesign/feature work. Safe non-visual bug fixes, security/content-integrity corrections and test automation may continue when separately evidenced.

This clarification follows Issue #35 comments dated 2026-12-14 and 2026-12-24. It does not record an owner approval or select a direction on the owner's behalf.


## 12. Reconciliation against the approved backlog and source-code audit

The original dependency-ordered backlog in `docs/04-architecture/PHASE-1-IMPLEMENTATION-BACKLOG.md` and the source audit in `docs/04-architecture/PHASE-1-SOURCE-CODE-ARCHITECTURE-AUDIT-2026-12-14.md` add the following explicit acceptance requirements to EPIC A–H.

### 12.1 Foundation and repository structure
- Establish the approved repository/monorepo structure for the public Next.js application and the Laravel API under ADR-0001; preserve lockfiles, pinned runtimes, safe environment examples, health/readiness endpoints and reproducible GitHub-hosted CI.
- Implement the Laravel 13 / PHP 8.4 / MySQL 8 Modular Monolith with explicit bounded areas and REST API versioning. Do not introduce microservices, queues, brokers, Redis or a new stack without an evidence-backed ADR.
- Keep CI coverage layered: docs, frontend source/build, browser/accessibility, PHP/Composer/static analysis, MySQL migrations/integration, OpenAPI/contract, security/dependency and staging smoke. Add backend/database workflows only when those source layers exist and Issue #42 permits implementation.

### 12.2 Operations and observability
- Add structured logs, correlation/request IDs, safe redaction, health/readiness endpoints and error-reporting/alerting design.
- Define backup/restore ownership, RPO/RTO only from an approved operational policy, log/audit retention, incident escalation, rollback and support runbooks.
- Demonstrate a restore rehearsal before Production; no operational readiness is claimed from a written checklist alone.

### 12.3 Required vertical-slice order
1. Foundation and shared public/admin route boundaries, typography/tokens, navigation, errors/404 and health checks.
2. Public Home and Services using only approved service catalogue data, publication/activation rules and crawlable metadata.
3. End-to-end service request: form, server validation, privacy/consent boundary, idempotency, approved tracking-reference policy, persistence, private attachments, initial status/history and admin inbox/detail/status workflow.
4. Admin Services management and its effect on public/service-request eligibility.
5. Portfolio with approved real projects, media ownership, publication and redirects.
6. Blog with approved articles, safe rich text, category cardinality, media and SEO.
7. About, Contact and General Settings using verified public facts and explicit private/public allowlists.
8. SEO and release hardening: sitemap, robots, canonical, structured data, redirects, performance, accessibility, security, backups, monitoring and rollback.

Every slice includes UI, API, database, validation, authorization, automated tests, responsive/RTL/accessibility QA, SEO/cache behavior, documentation and acceptance evidence. The order does not authorize implementation before its relevant gates close.

### 12.4 Current source truth — not a complete Phase 1 product
- The Next.js public application exists on the PR #45 → #48 → #63 branch lineage; it is not integrated into `main`.
- Public route source exists for Home, About, Services, service-detail placeholder, Portfolio, Blog, Contact, Service Request and not-found.
- The service catalogue source remains intentionally empty; illustrative service groupings are not an approved catalogue and must not be used as seed data. Service detail routes remain disabled until exact client approval.
- The service-request page explicitly does not collect or persist submissions. No success state may be claimed until the secure request lifecycle is implemented.
- Portfolio and Blog remain empty editorial states, not CMS implementations. Static public contact configuration is not the admin-managed settings module.
- Laravel app/bootstrap, MySQL migrations, API/OpenAPI implementation, Sanctum auth/authorization, admin application, request persistence/status history, upload pipeline and private attachment authorization are absent from the reviewed source branch.
- Therefore current frontend checks prove a public presentation layer only; they do not prove the operational Phase 1 platform or Modular Monolith conformance.

### 12.5 Future-phase compatibility acceptance
For each domain/schema/API PR, record module ownership, historical-reference behavior, authorization, additive migration path, API compatibility and tests for the relevant invariants. Preserve the documented additive path for future customer/account, technician, appointment, work-order, invoice/payment, product/inventory, equipment, expense, notification and integration concepts without creating their tables, screens or workflows in Phase 1. Their existence in the compatibility standard is not authorization to implement them.


## 13. Seven-day delivery constraint and production feasibility — 2026-12-25

The user-set delivery window is now seven calendar days: 2026-12-26 through 2027-01-01. The two-week Sprint 1 assumption is superseded for the immediate delivery target by [Issue #75](https://github.com/telar-lab/hossein-mahdavi-services/issues/75).

**Assessment:** a full operational Phase 1 product is not a credible one-week commitment from the current source state. A limited public website release candidate may be achievable only if G4, verified content, domain/hosting, security, mainline/CI, staging, rollback and explicit Production approval gates close immediately. A green Frontend pipeline is not full product readiness.

Issue #75 now contains the seven-day critical path, daily work sequence, two separate release tracks, non-negotiable blockers and go/no-go criteria. Full Phase 1 remains gated on Issue #42 and the absent backend/database/auth/admin/request/upload work. No deadline pressure overrides privacy, security, truthful content, G4, exact-head CI or release authorization.

The target date is a decision point, not an instruction to force deployment. If gates do not pass, deliver a verified release candidate plus a precise blocker report rather than an unsafe Production release.

## Quality-first delivery reset — 2026-12-25

Owner decision: the one-week deadline is withdrawn. Quality, completeness, security, accessibility, maintainability and operational readiness take precedence over a calendar target. There is no fixed Production date. Active execution is governed by [Issue #76](https://github.com/telar-lab/hossein-mahdavi-services/issues/76); historical feasibility evidence remains in closed [Issue #75](https://github.com/telar-lab/hossein-mahdavi-services/issues/75).

Delivery is organized into evidence-gated milestones: M0 baseline/governance; M1 G4 design acceptance; M2 product/content and DB/API/privacy/security contract freeze; M3 public frontend completion; M4 Laravel/MySQL/API/auth foundation; M5 end-to-end Phase 1 vertical slices; M6 security/operations/release readiness; M7 independent acceptance and explicitly authorized release.

Non-negotiable constraints remain unchanged: approved Modular Monolith architecture; Phase 1 scope exclusions; GitHub Actions on GitHub-hosted ubuntu-24.04 only; no Mac/MSI/UTM/WSL/local/self-hosted runner; no fabricated client content; no implementation beyond Issue #42 gates; no merge, deployment, DNS, hosting purchase, secrets/access/billing/visibility change or destructive migration without applicable approval and evidence.

Evidence checkpoint 2026-12-25: PR #72 documentation head `82c1831c8be9485c0f40120ad34d3c1903f30ed3` passed Documentation Quality run #51788064703. This validates only that exact documentation head. PR #63 hosted Web/Browser/Docs runs #51703951741, #51703951857 and #51703951715 passed on its exact head `9d053ddd99a6ffaf4d9735cf9394b6106a18650c`. PR #56 latest documented head `4af910700d36022a72233d43097fbc07b8cd658d` has no matching workflow run returned by the exact-SHA lookup and remains NOT VERIFIED.

Open gates: G4 / Issue #35 is not accepted; Issue #42 database/API/privacy/security decisions remain open and block backend implementation; Issue #33 main protection remains disabled/unverified; PR #71 main Docs hosted-runner integration remains Draft/unmerged. The main branch and project status headers contain older baseline data and must not be mistaken for the current feature-branch implementation. No merge or release readiness is implied.

Next execution order: refresh current PR/branch/check state; reconcile hosted-only main workflow and exact-head Docs validation; progress non-client-dependent contract and test traceability work without implementing blocked behavior; prepare G4 decision package and request only actual owner/client decisions; keep Notion, Issue #76, roadmap, status, handoff, dependency/control registers and event log synchronized.

## Latest contract and workflow checkpoint — 2026-12-25

Exact-head checkpoint:
- PR #72 documentation and governance-policy head `da408c7d618fd511fc22e0ad2f7a9f14cd725d3b` passed Documentation Quality run #51789949678 on GitHub-hosted `ubuntu-24.04`; runner identity, validator unit tests and repository docs validation all succeeded. This validates only that exact docs head.
- PR #67 cross-document audit changes and regression guard are on head `c4a4ec15a49abff694775f7a3ee2dee9f99e76e8`; no exact-head Docs run is yet observed. Earlier failed runs exposed test assertion defects and a table-continuity defect; those have been corrected in subsequent commits. Do not infer a PASS until a run for the current SHA completes.
- PR #56 latest head `dfcd4e59327a878be4c25e15323cc9fcb0c6f52e` has no matching Documentation Quality run; its earlier PASS applies only to SHA `575b35cc98611b13f4a1f209fe731178b5458bd8`. PR metadata reports `mergeable=false` because the PR still targets older PR #53 base SHA `fe249676019f1c79c6d95813b26cb8bff5c15e00` while PR #53 has advanced to `ca02940ecf06408430737e0f0eec296d139cf290`. Reconcile/rebase before merge.
- The Vercel status context is a separate failure caused by the known daily deployment build-rate limit. It is not a GitHub-hosted Docs workflow failure and no deployment is authorized.

PR #67 changes remain documentation/test-design only. PR #56 remains documentation/contract proposal only. Issue #42 remains open and blocks backend/API/database/auth/request persistence/private uploads pending owner and host decisions. Active quality-first delivery remains Issue #76; no fixed Production date.

## Frontend integration candidate — PR #77 — 2026-12-25

PR #70 was closed as superseded after a direct byte-for-byte comparison showed all 13 files in its diff are already present in PR #63 head `9d053ddd99a6ffaf4d9735cf9394b6106a18650c`. PR #63 exact-head Web #51703951741, Browser #51703951857 and Docs #51703951715 all passed.

A clean integration branch `integration/phase1-hosted-quality-and-seo-2026-12-25` was created from PR #63 exact head and PR #77 opened as Draft against that base. It combines only the independently validated PR #73 runner-policy regression test and PR #74 safe public-origin/social metadata changes; four files changed. PR #77 exact head: `9e73d467d6a3e17cfc905055232e6fab02cc20e2`.

PR #77 current exact-head evidence: Web Quality #51790754352 SUCCESS (dependency audit found 0 vulnerabilities; source tests, lint, type check and production build succeeded); Documentation Quality #51790754398 SUCCESS; Browser Quality #51790754363 is still running at the last checkpoint. No merge or deployment is authorized. PR #73 and #74 remain open until the combined candidate completes Browser validation.

This integration candidate remains frontend/CI work only. G4 design acceptance and Issue #42 product/API/DB/privacy/security decisions remain open; the candidate does not make the product Production-ready.

## PR #77 final exact-head validation and duplicate-PR disposition — 2026-12-25

PR #77 exact head `9e73d467d6a3e17cfc905055232e6fab02cc20e2` completed all three GitHub-hosted workflows successfully:
- Web Quality #51790754352: 40/40 source tests passed, dependency audit 0 vulnerabilities, lint, TypeScript and production build passed.
- Browser Quality #51790754363: 20 passed / 4 expected skips; responsive/navigation checks and Chromium axe WCAG 2.2 AA passed; screenshots/traces artifact upload succeeded.
- Documentation Quality #51790754398: documentation validator tests and repository docs validation passed.

PR #70 was closed as superseded after all 13 files were verified byte-identical to PR #63 head. PR #73 and #74 were closed as superseded after their changes were included in PR #77 and all exact-head checks passed. None of PR #70/#73/#74 was merged. PR #77 remains Draft/unmerged; no deployment occurred.

These results validate the frontend/CI integration candidate only. They do not close G4, Issue #42, backend/API/DB/auth/request persistence/private-upload/security/operations gates or Production authorization.

## Main-branch hosted-only workflow gate — PR #71 — 2026-12-25

PR #71 updates the main branch Documentation Quality workflow to GitHub-hosted `ubuntu-24.04` for all events, adds runner identity logging and strengthens the repository-wide runner-policy test to discover every active workflow and reject self-hosted/custom labels.

Exact PR #71 head `28f5a87bfb90f495a76ad03efedfe409e3f70af9`; Documentation Quality run #51791574395 SUCCESS. Runner identity: GitHub Actions / Linux / X64; 7 Python tests passed; repository documentation validation passed.

PR #69 was closed as superseded because it retained self-hosted runners for trusted same-repository events, contrary to the project-wide hosted-only requirement. PR #71 remains Draft/open/unmerged. Main branch protection and required-check enforcement remain unverified under Issue #33; no merge or release authorization is implied.

## Latest exact-head refresh — PR #77 origin hardening and PR #71 policy — 2026-12-25

PR #77 latest public-origin hardening head `921411c01ff51b68df85bf4f9c4698e3dd86e067` rejects localhost/localhost subdomains, single-label/internal hosts, `.local`/`.internal`/`.test`/`.invalid`/`.example` suffixes and all IP-literal hosts; HTTPS, no credentials and bare-origin validation remain required. Playwright fixture uses `https://example.com`.
- Web #51792738167 SUCCESS: 40/40 source tests; 0 dependency vulnerabilities; lint, TypeScript and production build passed.
- Browser #51792738162 SUCCESS: 20 passed / 4 expected skips; responsive/navigation checks and Chromium axe WCAG 2.2 AA passed; evidence uploaded.
- Docs #51792738305 SUCCESS.

PR #71 latest head `dcdc077bebd6b7d99b6e5f1ae491d0ada39d41a9` passed Docs #51792474745; runner identity GitHub Actions/Linux/X64, 7 tests and repository docs validation passed. Its workflow comment now states the permanent hosted-only project policy.

PR #67 latest contract-register head `3676682af064c98063ceec38784881a8433f0208` passed Docs #51791977212 (9 tests + repository docs validator). PR #56 and PR #66 remain non-mergeable due stale stacked ancestry; PR #43 also reports non-mergeable against main.

The earlier PR #77 Browser failure on head `68d8d3ad37c231bca0cfc04e42dcd947eb4ef179` was caused by the stale `.invalid` canonical-origin fixture; the fixture was updated and all three workflows now pass on `921411c01ff51b68df85bf4f9c4698e3dd86e067`. Vercel remains separately blocked by the daily deployment build limit; no deployment is authorized.
