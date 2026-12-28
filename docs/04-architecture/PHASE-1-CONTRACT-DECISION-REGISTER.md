# Phase 1 Contract Decision Register — HM-SERVICE-001

**Version:** 1.3.2  
**Status:** Audit and decision register; not an implementation authorization  
**Related:** Issue #42; ADR-0001; `DATABASE-DESIGN.md`; `API-CONTRACT.md`; `AUTHENTICATION-AND-SECURITY.md`  
**Reviewed against:** current main and open PR heads fetched on 2026-12-25; exact-head evidence recorded in §18

## 1. Purpose and scope

This register reconciles the current Phase 1 database, API, privacy, and security baselines. It separates:
- facts already established by the repository and owner approvals;
- technical defaults that can be specified and tested without changing product policy;
- business, privacy, or operational decisions that require explicit owner/client approval;
- deployment facts that cannot be resolved until the actual AzarOnline plan and domain are known.

This document does not replace the source specifications, approve unconfirmed customer-facing behavior, or authorize Production operations.

## 2. Verified baseline

- Project: HM-SERVICE-001 — دما گستر.
- Approved architecture: Modular Monolith; Next.js App Router + TypeScript; Laravel 13 + PHP 8.4 target; MySQL 8; REST `/api/v1`; Laravel Sanctum.
- Target Production host direction: AzarOnline cPanel, exact plan not yet verified.
- Public phone: `09054945338`.
- Business hours: 08:00–20:00 Asia/Tehran, working days excluding holidays.
- Main remains documentation-first and does not yet contain the frontend application source. PR #45 contains the first executable Next.js/TypeScript frontend foundation on its feature branch; its current exact head is `4676b33f0aabbeacb82118ca68beee6a45ae6b87`. Do not describe the application as merged or deployed. Backend source, migrations, application API integration, and Staging remain absent.
- PR #37 (head `801d4fe87345cf8c6966e64db3c01c8072e3dd01`) is merged. ADR-0001 and the documentation-integrity workflow are now part of main; the exact-head documentation-quality run succeeded. This validates documentation only; it is not application build/test coverage.
- PR #40 (current head `766e18dc8a8eb8cef75a03b5780c5631f678a50b`) remains open and contains implementation backlog/readiness reconciliation; it is not yet part of main.
- PR #32 (`302ef305...`), PR #34 (`feea6d9...`), PR #38 (`7c1501f...`), PR #40 (`766e18d...`), PR #41 (`b6cccaa...`), and PR #43 (before this reconciliation, `f3d93e1...`) remain open and unmerged. PR #43 is a documentation-only contract register; its current branch must be synchronized with main and validated before it can be considered review-ready. Absence of a workflow run is not a pass.
- PR #41 is stacked on PR #34 (base `docs/confirm-dama-gostar-hours`); both remain open. The content/approval changes in those branches are not yet merged into `main`.
- The current main Project Status (v2.7.0, last reviewed 2026-12-11) and Document Transfer Register (v2.7.0, last reviewed 2026-12-08) are stale relative to later application and content decisions. They still describe the frontend implementation as not started and retain outdated statements about client approvals. PR #45 now contains the frontend foundation on its feature branch, while PRs #32/#34/#41 remain open and unmerged. These distinctions must remain explicit until the relevant PRs merge.
- The GitHub integration cannot read branch-protection settings because the connected integration lacks repository-administration permission. Do not treat protection as enabled until the owner verifies it.
- Vercel account context is available, but the inspected account currently reports a Hobby personal team with no linked Git projects. Account setup alone does not establish a GitHub-linked project or a successful Preview deployment.
- Public UX specifications for stages 10.1–10.8 and the Admin UX screens are present on main, including About, Contact, Shared Shell, and the admin Login/Dashboard/Requests/Services/Portfolio/Blog/Settings specifications. PR #38 remains open and adds a more detailed visual handoff for Portfolio and Blog; it is not a replacement for the existing page specifications.
- The Design System files are present on `main` under `docs/03-design-system/`. The final brand palette remains provisional pending exact sampling from canonical source assets and rendered contrast verification. PR #38's visual handoff also remains unmerged; its reported contrast findings must be preserved, including the 4.4963:1 neutral text/surface pair as a failure rather than rounded to a pass.
- The approved brand asset originals are recorded in PR #32. Owner approval permits public use and adaptation; originals must remain unchanged and derivatives must be stored separately with provenance. The promotional banner must not be represented as a completed client project without separate evidence.
- Owner-confirmed business hours are 08:00–20:00 Asia/Tehran on working days excluding holidays. The corrected public phone number is `09054945338`. These approvals are recorded in the open content PRs and must be reconciled into the canonical main-branch status and content baseline.

## 3. Current contract gaps

### 3.1 Database

| ID | Gap | Current evidence | Required resolution |
|---|---|---|---|
| DB-01 | Preferred contact representation | PRD means one optional preferred-contact time; owner has authorized fixed callback windows | Resolved: optional enum 08:00–12:00, 12:00–16:00, 16:00–20:00 Asia/Tehran; null means no preference; not an appointment. |
| DB-02 | Request status vocabulary | Six PRD machine values and owner-authorized transition graph are recorded | Resolved: new→reviewing/cancelled; reviewing→contact_needed/in_progress/cancelled; contact_needed→reviewing/in_progress/cancelled; in_progress→contact_needed/completed/cancelled; completed/cancelled terminal; no reopen. |
| DB-03 | Initial history event and actor model | Initial `new` history row is required but actor representation is not frozen | Define explicit actor type/identity. System-vs-admin attribution for the initial event remains open; preserve historical readability after administrator deactivation. Do not infer that nullable `changed_by_user_id` alone is sufficient. Timestamp is server-generated. |
| DB-04 | History immutability | History is described as immutable, but enforcement and correction process are unspecified | Application exposes append-only history; no update/delete endpoint. Corrections use a separately audited compensating event if ever required. |
| DB-05 | Foreign-key/delete behavior | General preservation rules exist; exact FK actions are not mapped per relation | Produce a relation-by-relation FK matrix before migrations. Historical requests/history must not cascade-delete with content. |
| DB-06 | Customer request-attachment scope | Customer request-image uploads are excluded from Phase 1 as the delivery team's product/engineering decision | No request-attachment field, relation/table, endpoint, UI control, storage object or migration. Any future reintroduction requires a formal phase/scope change, verified host/private-storage evidence and a separate reviewed contract. |
| DB-07 | Preferred contact timezone | Fixed callback windows are selected, not absolute datetimes | Resolved: store timezone-independent enum values representing Asia/Tehran windows; do not convert to UTC timestamps. |

### 3.2 API

| ID | Gap | Current evidence | Required resolution |
|---|---|---|---|
| API-01 | OpenAPI | OpenAPI 3.1 scoped working contract added at `docs/06-api/openapi.yaml` for public request intake and notification administration; remaining Phase 1 resources are not yet represented | Expand the specification to all inventoried operations after DTO/query/auth reconciliation; validate OpenAPI 3.1 in CI. |
| API-02 | Exact envelope | Success/error fields are described, but nullability and status-specific payloads are not frozen | Define reusable JSON schemas and contract tests. |
| API-03 | Error code catalogue | API Contract now proposes stable machine identifiers and initial HTTP mapping | Freeze reusable OpenAPI response schemas and test endpoint-specific code/status mappings; do not expose framework exception names. |
| API-04 | Pagination | Engineering default is page/per_page, default 10, min 1, max 100, deterministic unique tie-breaker | Proposed technical default; encode in OpenAPI and tests. No cursor pagination needed for Phase 1 unless measured scale justifies it. |
| API-05 | Sorting/filtering | Allowlisting is required but fields and semantics are not enumerated | Publish per-endpoint allowlists; reject unknown sort/filter keys rather than silently accepting them. |
| API-06 | Request retries/idempotency | API Contract proposes UUID Idempotency-Key, unique SHA-256 key hash and versioned HMAC-SHA-256 fingerprint of the canonical normalized allowlisted payload using a server-side secret | Insert request, key hash, payload fingerprint/version and exactly one initial history event atomically. Same key/same fingerprint replays; different fingerprint returns 409. Concurrent same-key submissions converge on one request/history event. Key lifetime follows request retention; post-purge protection requires a separately approved minimal tombstone policy. |
| API-07 | Customer request-image upload protocol | Excluded from Phase 1 | No request upload schema, transport, limits, endpoint, table or migration. Any future phase change requires host/proxy/PHP/private-storage evidence and a separate contract. |
| API-08 | Conditional upload response/private access | If request-image uploads are owner-approved, metadata must use opaque references and per-request authorization; no public URL | Define field-level schemas and private-access tests only after upload scope and host capabilities are approved; otherwise no request-attachment response schema or endpoint. |
| API-09 | Rate limits | Named buckets proposed for public request creation/reads and admin login/reads/writes | Numeric thresholds, headers and retry guidance remain for abuse/load and host-capacity review; test 429 behavior. |
| API-10 | Cache/revalidation | Public cache rules and protected revalidation are only conceptual | Public published content may be cached; admin, request, auth, and private media responses must be `private, no-store`. Revalidation endpoint requires authenticated signature, timestamp/replay protection, and allowlisted paths/tags. |

### 3.3 Security and privacy

| ID | Gap | Current evidence | Required resolution |
|---|---|---|---|
| SEC-01 | Sanctum topology | Frontend/API origin is not selected | Decide same-origin or cross-subdomain only after domain and host evidence; then freeze stateful domains, CORS, CSRF, cookie and proxy settings. |
| SEC-02 | Session expiry | Idle and absolute expiry are required but unspecified | Choose explicit durations before Production; document session invalidation and test it. |
| SEC-03 | Admin recovery | Secure recovery is required but no recovery channel is verified | Do not implement email/SMS recovery until a monitored channel is confirmed; define controlled owner-operated recovery for initial release if no verified channel exists. |
| SEC-04 | Admin/content-media upload limits | Customer request-image uploads are excluded from Phase 1; JPEG/PNG/WebP, 5 MB/image and max 3 remain historical unapproved proposals | Only admin/content-media upload policy remains to be finalized against verified host/proxy/PHP/storage limits. Customer request uploads require a future formal phase/scope change and separate security contract. |
| SEC-05 | Retention/deletion | Request-data retention and deletion/anonymization are explicitly unresolved | Owner/client must approve retention period, deletion triggers, legal holds, backup expiry and handling of attachments. No duration may be invented. |
| SEC-06 | Log retention | Log classes are defined; retention periods and access owners are not | Define per-log retention and access roles before Production; never include passwords, tokens, cookies, or unnecessary request PII. |
| SEC-07 | Backup/RPO/RTO | Requirements listed but values and runbook are absent | Owner sets business recovery expectations; hosting plan determines achievable backup/restore. Verify with a restore rehearsal. |
| SEC-08 | Incident responsibilities | Response process is conceptual | Assign named operational responsibility and client notification path before Production. |

## 4. Proposed technical defaults for review

### Contract consistency correction — 2026-12-26

- Customer request-image uploads are excluded from Phase 1. The relation/table, request fields, upload endpoint, storage objects and migrations must be omitted. Any future reintroduction is a formal phase/scope change and requires verified host/private-storage evidence.
- Preferred contact is now resolved by owner delegation: optional Select with stable enum values `morning`, `midday`, `afternoon` for fixed Asia/Tehran windows; null means no preference.
- Generate and persist `request_reference` for every accepted request as a unique CSPRNG-generated 22-character Base58 opaque value encoding at least 128 bits of entropy, independent of internal `id`. Generation and customer disclosure are resolved: return the reference to the submitting customer in the accepted response/success screen/receipt SMS; no public lookup endpoint, and the reference alone is not authorization.
- Request creation plus exactly one initial `new` history event is atomic. Each approved status transition plus exactly one immutable event is atomic; failure to write history rolls back the state change. Stale concurrent updates must not overwrite newer state.
- History actor semantics are now resolved by owner delegation: `actor_type` system/admin, initial event system, nullable admin FK with SET NULL and immutable non-PII role-label snapshot; deactivation revokes sessions but preserves the user row/history.
- Admin request paths are relative to `/api/v1`; the canonical full paths are `/api/v1/admin/service-requests`, `/api/v1/admin/service-requests/{id}`, `/api/v1/admin/service-requests/{id}/status`, `/api/v1/admin/service-requests/{id}/history`. Public create is represented in the scoped OpenAPI 3.1 file; full request administration remains to be added.


These are engineering contracts; the request/notification subset is now encoded in a scoped OpenAPI 3.1 file, while remaining resource DTOs and runtime behavior are not yet frozen:

1. **Identifiers:** public tracking references must be cryptographically random and independent of database primary keys. Do not expose sequential IDs as public secrets.
2. **History:** request status and history insertion occur in one database transaction. History rows are append-only at the application/API layer.
3. **Ordering:** paginated admin lists use deterministic ordering with a unique tie-breaker to prevent duplicate/missing records between pages.
4. **Validation:** reject unknown sort/filter parameters and invalid state transitions with stable 4xx error codes.
5. **Caching:** authenticated/admin/request/private attachment responses are never shared-cacheable. Public published content may use bounded cache/revalidation.
6. **Uploads:** customer request-image uploads are excluded from Phase 1. Any future reintroduction requires a formal phase/scope change and verified host/private-storage evidence. Admin content-media is separate and its limits/retention remain host-gated.
7. **Secrets:** environment-specific secrets remain outside Git and are never exposed to browser bundles or build logs.
8. **Time:** persist absolute timestamps in UTC; use Asia/Tehran for display. Do not convert a time-of-day preference into a UTC timestamp without an owner-approved meaning.
9. **Database:** use explicit FK constraints and transactions; avoid cascading deletion of service requests, status history, or audit evidence.
10. **Testing:** migrations must run against a disposable MySQL-compatible test database; API schema, authorization, privacy, retry, pagination and status-history behavior must have automated tests. Upload tests apply only to separately approved and enabled upload operations.

## 5. Owner/client decisions required

The following cannot be safely invented by engineering:

- Exact request status labels and permitted transitions.
- Whether preferred contact time is represented as an absolute date/time or a defined time window; it is not a call/channel preference.
- Whether request tracking is exposed to customers and what information it may reveal.
- Customer request-image uploads are excluded from Phase 1; no customer decision is pending. Any future reintroduction is a formal phase/scope change with verified host/private-storage evidence.
- Request-data retention, deletion, anonymization and attachment retention policy.
- Whether an email or SMS channel is monitored and approved for administrator recovery or notifications.
- Business recovery expectations (RPO/RTO) and acceptable downtime.
- Named operational owner for security incidents and client notification.
- Final public service catalogue and any customer-facing content still awaiting approval.

These decisions must be recorded with approver and date before the relevant implementation/release gate.

## 6. Host-dependent decisions

Do not lock these until the exact AzarOnline product/plan and domain are available:

- PHP 8.4 and Composer versions.
- MySQL 8 compatibility/version and connection limits.
- Persistent Node.js process support for Next.js SSR.
- SSH, process manager, queue worker, scheduler/cron and rewrite/reverse-proxy support.
- File storage permissions and upload limits.
- TLS, subdomains, DNS, trusted proxy behavior and backup/restore capabilities.
- Same-origin vs cross-subdomain Sanctum configuration.

The host verification is an operational gate; it does not silently authorize changing ADR-0001.

## 7. Implementation gate sequence

1. Obtain owner/client decisions in Section 5.
2. Resolve host/domain evidence in Section 6 when available.
3. Freeze database relationship/FK/status matrix and OpenAPI schemas.
4. Add contract validation to CI.
5. Scaffold the approved monorepo and environment templates.
6. Implement auth, request intake, private uploads and status history as the first end-to-end vertical slice.
7. Add public content and admin CRUD slices.
8. Run Staging, security, accessibility, backup-restore and client acceptance gates.
9. Production only after explicit owner authorization.

## 8. Out of scope

This register does not authorize CRM, customer accounts, scheduling, dispatch, work orders, accounting, inventory, ecommerce/payments, SMS automation, WhatsApp integration, mobile applications, AI automation, or multi-admin role management in Phase 1.

## 9. Review checklist

- [ ] Owner/client decisions are captured with approver and date.
- [ ] Database/API/security specs are reconciled to this register.
- [ ] OpenAPI validates in CI.
- [ ] Contract and security tests pass on exact PR head.
- [ ] Host and domain gates are evidenced.
- [ ] No privacy/retention policy has been invented.
- [ ] No architecture change has been made without a new ADR and owner approval.
- [ ] No Staging/Production deployment is claimed without evidence.


## 10. Review evidence and immediate reconciliation

At the 2026-12-12 reconciliation, PR #37 is merged; PRs #32, #34, #38, #40, #41, #43, and #45 remain open and unmerged. PR #45 is a Draft frontend foundation with exact-head Web Quality success on `4676b33f0aabbeacb82118ca68beee6a45ae6b87` (run #48950483920). This run covers source tests, lint, typecheck, and production build for that PR head only; it does not establish browser, accessibility, Staging, or Production readiness.

The next repository work must:
1. Keep this contract register synchronized with the current main baseline and all relevant open PR heads; do not copy stale main-branch status into a newer branch.
2. Keep Issue #42 open until the DB/API/privacy/security decisions, OpenAPI schemas, contract tests, and exact-head CI evidence satisfy its acceptance criteria.
3. Preserve the approved ADR-0001 architecture. The hosting plan/domain remains an operational evidence gate, not permission to change the stack.
4. Keep PR #45 separate from main until its lockfile, reproducible dependency installation, exact-head CI, design integration, and applicable UX QA are complete.
5. Do not start migrations, backend request persistence, admin authentication, or private upload implementation until the corresponding contract and host/security gates are closed.
6. Do not claim Staging or Production readiness without actual environment and acceptance evidence.

## 11. Cross-document contract conflicts — 2026-12-13

Endpoint-level reconciliation against the PRD and Admin UX found material conflicts that were not explicit in the prior gap tables:

| ID | Conflict | Evidence | Required decision |
|---|---|---|---|
| CON-01 | Request status vocabulary | PRD §5 defines six canonical values; DB/API/Admin UX drafts now use those values | Machine vocabulary and transition graph RESOLVED under owner delegation: six canonical values, approved transition edges, completed/cancelled terminal and no Phase 1 reopen. Persian labels remain presentation copy. |
| CON-02 | Service selection requiredness | PRD §4 requires service; DB/API now require non-null service_id and exclude generic requests | Requiredness RESOLVED against PRD. Only active/published services selectable; approved catalogue remains client-dependent. |
| CON-03 | Blog vs articles API naming | Public `/blog` and `/blog/[slug]`; admin `/admin/blog` routes per merged PR #25; API resource `/api/v1/articles` | Route/resource mapping RESOLVED. No public `/articles` route; keep UI and API presentation/resource names distinct. |
| CON-04 | Preferred-contact meaning | PRD, DB and API define one optional preferred-contact time; no preferred channel | Meaning and representation RESOLVED under owner delegation: optional stable enum `morning`, `midday`, `afternoon` for fixed Asia/Tehran windows; null means no preference and is not an appointment. |
| CON-05 | Upload policy and transport | Customer request-image uploads are excluded from Phase 1; admin/content-media is separate | No request-image transport, fields, endpoint or file limits exist in Phase 1. Historical JPEG/PNG/WebP, 5 MB/image and max-three values are unapproved proposals only. Admin/content-media limits, total body size, retention and host evidence remain open. |
| CON-06 | Admin notes semantics | Current DB/API/field-level baseline excludes general mutable `admin_notes`; the optional status-history note remains event-scoped and append-only | RESOLVED for the Phase 1 baseline: general mutable admin notes are excluded. Reintroduction requires a formal owner-approved scope/data-model change. |

The endpoint-level coverage and remaining conflict analysis is maintained in `docs/06-api/OPENAPI-CONTRACT-COVERAGE.md`. Owner-delegated product decisions are resolved; legal/privacy and host-dependent evidence remains open. Issue #42 remains open.


## 12. Superseding cross-document reconciliation — 2026-12-14

See [CONTRACT-CONFLICT-RECONCILIATION-2026-12-14.md](CONTRACT-CONFLICT-RECONCILIATION-2026-12-14.md). This addendum supersedes the earlier blanket “all six unresolved” wording in §11 where the PRD already provides a canonical answer:

- CON-01 status vocabulary, transition graph and terminal/reopen behavior are resolved under owner delegation; Persian labels remain presentation copy.
- CON-02 service is required for every submitted request; generic/no-service requests are excluded from the current baseline. DB/API must be non-null; approved active/published catalogue remains client-dependent.
- CON-03 public routes remain /blog and /blog/[slug]; /admin/blog (and its existing new/edit routes) is the admin route per merged PR #25; API articles is a resource mapping, not a public route conflict.
- CON-04 preferred contact is an optional time-window Select with stable enum values `morning`, `midday`, `afternoon`; exact mapping is in PRD/API/DB/OpenAPI.
- CON-05: customer request-image uploads are excluded from Phase 1. No request-upload transport or fields are part of this phase. Admin/content-media limits and host/private-storage evidence remain open.
- CON-06 is resolved for the Phase 1 baseline: general mutable admin notes are excluded; only the optional append-only event-scoped status-history note remains. Reintroduction requires a formal owner-approved scope/data-model change.

Contract freeze remains BLOCKED. No backend, migrations, auth, request persistence or private-upload implementation is authorized. Exact-head quality evidence remains NOT VERIFIED.


## 13. Source-document alignment checkpoint — 2026-12-14



Database Design and API Contract have now been updated on this branch to implement the PRD-based semantic reconciliation: service is required, the six PRD status values are canonical, preferred contact is time-only in meaning, article route/resource mapping is explicit, and general mutable admin notes are excluded from the Phase 1 baseline. This is documentation-level alignment, not an OpenAPI freeze or implementation authorization. Status transition graph and preferred-time representation are resolved; remaining gates are legal/privacy retention, admin-media host limits, auth/session topology, rate limits, backup/restore and operational evidence.

## 14. Technical contract proposals and remaining owner gates — 2026-12-14

API Contract and OpenAPI Coverage propose: UUID `Idempotency-Key` with SHA-256 hash stored uniquely with request; same-payload replay and 409 conflict on key reuse with a different payload; key lifetime follows request retention; page/per_page pagination default 10/max 100/min 1 with deterministic ordering; stable machine error catalogue; named rate-limit buckets; and status-history notes scoped to one immutable event. Customer request-image uploads are excluded from Phase 1; only admin/content-media remains host-gated. Historical file type/count/size values remain proposals only. These are engineering proposals, not a frozen OpenAPI schema.

Still owner/client/legal/host-dependent: request/attachment retention and deletion/anonymization; total upload request-body limit and host transport feasibility; Sanctum origin topology; jurisdiction-specific privacy/telecom review; numeric rate limits; backup/restore, RPO/RTO and incident ownership. General mutable admin notes are not a pending Phase 1 decision; they are excluded from the baseline, and reintroduction requires formal scope/data-model change. No backend, migrations, auth, request persistence or private-upload implementation is authorized until these gates and executable exact-head contract tests pass.



## 15. Owner/client decision collection pack — 2026-12-14

A draft, unsent decision request pack is available at `docs/04-architecture/PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md`. It presents the proposed status-transition graph and Persian labels, preferred-time options, the default exclusion of customer request-image uploads and the formal scope-change path, Phase 1 general-admin-notes exclusion boundary and formal change-control condition, retention/deletion decisions, tracking-reference choices and the non-secret hosting evidence checklist. It is not sent and contains no approvals. Record each approved decision in this register and the corresponding API/DB/Security contract before implementation.


## 16. Hosting procurement status correction — 2026-12-14

Owner context confirmed on 2026-12-11: the hosting/server/domain had not yet been purchased. AzarOnline with cPanel is the intended provider/direction only; the exact hosting plan was to be supplied later. No plan-specific technical evidence exists yet. All runtime, PHP/MySQL version, SSH/Composer, cron/worker, storage/private-file, upload/proxy limits, SSL/DNS and backup/restore capabilities remain UNVERIFIED. Do not treat the provider preference as a purchased service or as proof of platform capability. Host-dependent API, upload and Sanctum topology decisions remain blocked until a plan is selected and non-secret evidence is inspected.


## Prior owner preferences — clarification, not client approval

A prior project-owner discussion recorded two preferences that should not be re-asked as unknowns:

1. **Preferred contact time — superseded/resolved:** optional Select with stable values `morning`, `midday`, `afternoon`, representing fixed Asia/Tehran windows; null means no preference and is not an appointment.
2. **Request reference — superseded/resolved:** every accepted request receives a 22-character Base58 CSPRNG reference with at least 128 bits of entropy. Return it to the submitting customer in the accepted response/success screen/receipt SMS. No public lookup endpoint; the reference alone is never authorization.

The project owner explicitly delegated product and technical decisions. These behaviors are delivery-team product/engineering baselines, not pending customer approvals. Keep Issue #42 open only for the remaining legal/privacy, host, provider, security and operational evidence gates.

## 18. Current delivery and exact-head evidence — 2026-12-25

### 18.1 Current product and release posture
- The one-week delivery target has been withdrawn by the owner. Active delivery is governed by Issue #76 (quality-first, evidence-gated milestones); no fixed Production date is set. The earlier 18–28 working-day figure remains a planning estimate only and does not override acceptance gates or authorize a forced release.
- Main remains documentation-first; frontend source exists on the PR #63/PR #77 feature branches, not on main. PR #77 is the current Draft integration candidate based on PR #63. It does not include backend, DB migrations, API persistence, admin authentication, private upload implementation or Staging.
- PR #77 exact head `9e73d467d6a3e17cfc905055232e6fab02cc20e2` passed Web #51790754352 (40/40 source tests, 0 dependency vulnerabilities, lint/typecheck/build), Browser #51790754363 (20 passed, 4 expected skips; responsive/navigation and Chromium axe WCAG 2.2 AA), and Docs #51790754398. This validates the frontend/CI candidate only.
- PR #70 was closed as superseded after its 13 changed files were verified byte-identical to PR #63 head. PR #73 and #74 were closed as superseded after their changes were included in PR #77 and all exact-head checks passed. PR #69 was closed as superseded because it retained self-hosted runners for trusted same-repository events.

### 18.2 Hosted-runner and governance status
- PR #71 updates the main Documentation Quality workflow to GitHub-hosted `ubuntu-24.04` for all events, adds runner identity and a repository-wide runner-policy regression test. Exact head `28f5a87bfb90f495a76ad03efedfe409e3f70af9`; Docs run #51791574395 passed; runner identity GitHub Actions/Linux/X64; 7 tests passed; docs validation passed. PR #71 remains Draft/unmerged.
- PR #77 is based on the hosted-only PR #63 branch and also contains the broader workflow runner-policy test. All executable project checks must remain on GitHub-hosted `ubuntu-24.04`; no local/Mac/MSI/UTM/WSL/self-hosted runner dependency is allowed.
- Issue #33 remains open: main branch protection and required-check enforcement are not enabled or verified. The GitHub integration cannot read repository-administration settings. No repository settings were changed.
- The separate Vercel status context has failed due the known daily deployment build-rate limit. This is not a GitHub Actions CI failure. No deployment was performed or authorized.

### 18.3 Contract documentation stack and blockers
- PR #67 exact head `988288a7d84ad46ed96ef1240b053f191123f0cf` passed Docs Quality #51790215376: 9 Python documentation tests and repository docs validation passed. The audit corrected inventory numbering, response/pagination consistency, endpoint table continuity, stale conflict status and duplicate disclosure wording. This is static documentation evidence only, not OpenAPI schema validation or executable API behavior.
- PR #56 latest head `dfcd4e59327a878be4c25e15323cc9fcb0c6f52e` has no matching exact-head Documentation Quality run and reports `mergeable=false` against stale PR #53 base SHA `fe249676019f1c79c6d95813b26cb8bff5c15e00`; PR #53 current head is `ca02940ecf06408430737e0f0eec296d139cf290`.
- PR #66 targets stale PR #56 head `575b35cc98611b13f4a1f209fe731178b5458bd8` while PR #56 has advanced; PR #66 reports `mergeable=false`. PR #67 is mergeable against its immediate PR #66 base but its ancestor stack is not ready to land. Reconcile PR #56 first, then PR #66, before any merge review.
- PR #53 and PR #54 currently report mergeable=true against PR #43. PR #43 itself reports mergeable=false against main; do not infer stack mergeability from child PRs.

### 18.4 Owner/client and host gates remain unchanged
- Issue #42 remains OPEN/BLOCKING. The project owner has delegated product and technical decisions. No further customer workshop is required for the status graph, terminal/reopen behavior, history actor model, callback-time enum, request-reference disclosure, request-image upload exclusion or transactional SMS scope. Remaining blockers are evidence/legal/operational: request/notification/audit retention and lawful basis, client-owned SMS.ir account/sender line/API key/template approval, host plan and worker/cron support, Sanctum origin/session/CSRF/CORS, numeric rate limits/recovery, backup restore/RPO/RTO/log retention/incident ownership, and final verified service/content/brand assets.
- Owner-delegated product behavior supersedes the earlier caution: preferred contact is an optional fixed-window Select; every accepted request returns its opaque reference to the submitting customer in the response/success screen/receipt SMS; no public lookup endpoint exists and the reference is never authorization.
- No backend, migrations, auth, request persistence, private uploads, destructive purge, staging or Production implementation is authorized until the relevant decision and acceptance gates close. Do not treat green frontend/docs CI as full product readiness.


## 19. Latest exact-head refresh — 2026-12-25

- PR #77 latest frontend integration head `921411c01ff51b68df85bf4f9c4698e3dd86e067` adds public-origin rejection for localhost, internal/private/reserved suffixes and all IP literals. Web #51792738167, Browser #51792738162 and Docs #51792738305 all passed. Web: 40/40 source tests, 0 dependency vulnerabilities, lint/type/build; Browser: 20 passed, 4 expected skips, Chromium axe WCAG 2.2 AA; Docs: success.
- PR #71 latest main hosted-only workflow head `dcdc077bebd6b7d99b6e5f1ae491d0ada39d41a9` passed Docs #51792474745; GitHub Actions/Linux/X64 runner identity, 7 tests and docs validation passed. The workflow comment states the permanent hosted-only policy.
- PR #70, #69, #73 and #74 remain closed as superseded; their changes are preserved in PR #63, PR #77 and PR #71 respectively. No PR was merged.
- The earlier PR #77 Browser failure on head `68d8d3ad37c231bca0cfc04e42dcd947eb4ef179` was due to the `.invalid` canonical-origin fixture conflicting with the new reserved-host rejection; the fixture was changed to `example.com` and the latest head passed all three workflows.
- PR #56 and PR #66 remain `mergeable=false` because of stale stacked ancestry; PR #43 remains non-mergeable against main. PR #67's immediate base is mergeable but the ancestor stack must be reconciled before merge review.
- Vercel remains separately blocked by the daily deployment build limit; no deployment was performed or authorized. Issue #33 branch-protection/required-check enforcement remains open.
- No fixed Production date; Issue #76 is the active quality-first delivery plan. Issue #42 remains open and blocks backend/API/DB/auth/request persistence/private-upload implementation pending owner/host decisions.


## 20. Request lifecycle, actor and idempotency audit — 2026-12-27

The follow-up engineering audit is recorded in [Phase 1 Lifecycle, History, Idempotency and Operations Audit](PHASE-1-LIFECYCLE-IDEMPOTENCY-AUDIT-2026-12-27.md). It proposes (not approves) a transition graph for the six existing PRD statuses, recommends explicit system/admin history actor semantics and preserved history after administrator deactivation, and identifies the idempotency payload-fingerprint/concurrency and post-retention boundary. Numeric rate limits, recovery channel, retention, log retention, backup/RPO/RTO, incident ownership and hosting topology remain owner/host gates. No implementation authorization is implied.

## PR #84 lifecycle/idempotency contract alignment — exact-head Documentation Quality SUCCESS — 2026-12-27

- PR #84 latest head: f0d6a3e53c73eba261c29228d7766240f276d3ee; base: PR #83 head b542a2f827049c6cee31b90188caa8ff9e9372a6.
- Documentation Quality run #52126481487 / job #161183137276 completed SUCCESS on GitHub-hosted Ubuntu 24.04. All 23 Python tests passed; repository documentation validation passed (required files, UTF-8 and local links); all workflow steps completed successfully.
- Cross-layer updates: Database Design now models a versioned HMAC-SHA-256 payload fingerprint (server-side secret) alongside the SHA-256 hash of the random idempotency key; API Contract/OpenAPI/Decision Register specify same-key replay, conflicting payload behavior, concurrent same-key convergence and the request-retention boundary. The HMAC secret is never stored/logged; matching verification keys must remain available for the idempotency-record lifetime. FK Matrix proposes SET NULL plus a minimal actor-label snapshot for controlled account deletion, while administrator deactivation preserves history. Current Handoff upload/admin-notes baseline was corrected.
- The transition graph and actor schema are now owner-authorized engineering baselines. Numeric rate limits, recovery channel, data/log/backup retention, RPO/RTO, incident responsibility and host/domain evidence remain open. Tracking-reference disclosure and preferred-time semantics are resolved.
- Documentation CI is not OpenAPI syntax/runtime, Laravel/API, MySQL/migration, authentication/session, host, upload-security or Production validation. PR #84 remains Draft/open/unmerged. Issue #42 remains OPEN/BLOCKING. No implementation, merge or deployment occurred.

## Security and operations reconciliation continuation — 2026-12-27

Extended the lifecycle/idempotency audit with Section 8 covering administrator authentication/deactivation, session invalidation/expiry, recovery, CSRF/CORS/trusted proxies, named rate-limit buckets, sensitive logging, backup/RPO/RTO and incident ownership. The 12-character password minimum and five-failures-per-fifteen-minutes login threshold remain proposals, not approved production settings. No email/SMS recovery channel is assumed; idle/absolute session expiry, numeric rate limits, log/backup retention and recovery targets remain open.

Cross-layer corrections in this continuation:
- API Field Contract Register now aligns with Database Design/API/OpenAPI/Decision Register on SHA-256 hash of the random idempotency key plus versioned HMAC-SHA-256 fingerprint of canonical normalized allowlisted payload. HMAC secret and fingerprint are never stored/logged; matching verification keys must remain available for the idempotency-record lifetime.
- Field Contract Register and Contract Test Matrix no longer present historical JPEG/PNG/WebP, 5 MB/image or max-three values as provisional defaults. No request-upload transport or limits are selected without a separate approved scope change and verified host/private-storage evidence.
- Test Matrix adds AUTH-009–011 for administrator deactivation/session revocation, password-reset invalidation and session expiry; OPS-007–010 for request/admin abuse buckets, sensitive idempotency diagnostics and audit-log access/retention.

This continuation is documentation and test-design only. No runtime security, authentication, rate limiting, logging, backup/restore or incident response is validated. Issue #42 remains OPEN/BLOCKING. Exact-head CI for the new continuation commits is pending. No implementation, merge or deployment occurred.

## 19. Owner-authorized transactional notifications and SMS — 2026-12-27

The project owner has explicitly delegated product/technical decisions and instructed that transactional customer/operational notifications be included, with an SMS panel integration designed as a first-class capability. This is a scope decision for the Phase 1 design, not a claim that a provider account, sender line, credentials or live templates are already available.

**Resolved product/engineering baseline:**
- Provider-neutral notification subsystem; SMS is the first channel.
- Customer receipt after accepted request; customer notices for contact-needed, in-progress, completed and cancelled transitions; internal new-request alert only to verified configured staff recipients.
- No customer SMS for internal reviewing state, no-op, invalid/rejected operations or uncommitted transactions.
- Transactional outbox is written atomically with the business event; asynchronous delivery failure never rolls back request acceptance/status.
- Provider acknowledgement is submitted, not delivered; authenticated/deduplicated delivery receipts determine delivered state.
- Bounded retry, unique logical notification key, safe timeout reconciliation, global pause switch and audited manual retry/resend.
- Request reference is included in the customer acceptance message and success screen, but never authorizes access; no public lookup API in Phase 1.
- Marketing, promotional campaigns and bulk sending are excluded. Marketing consent must be separate, affirmative and revocable in a future separately scoped feature.
- Persian provider-panel copy and variable definitions are in PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md.

**Preferred provider target selected; operational evidence remains gated:** SMS.ir is the preferred first integration target based on Otragh's documented integration and current official REST API. Verify the client's own account, billing owner, legal entity/brand, approved service sender line, API key scopes and credentials, actual template approval, and local telecom/privacy obligations before live use. SMS.ir's documented initial delivery-report path is scheduled authenticated message/pack polling; no webhook is assumed. Do not use Telar Otragh Lab's SMS credentials/account for this client. Do not create or activate live templates until a client-owned provider account and sender line are verified.

This decision adds Phase 1 notification design and eventual admin controls/API/database/test coverage. It does not authorize migrations, backend implementation, provider purchase, credentials, live sends, merge or deployment. Issue #42 remains OPEN/BLOCKING until the complete executable contract and host/security gates close.


## 20. Status-history actor model — owner-authorized engineering default — 2026-12-27

- request_status_histories.actor_type is required enum system/admin.
- Initial request creation event is actor_type=system with a non-PII role label «سامانه».
- Admin-driven transitions use actor_type=admin, nullable actor_user_id FK with ON DELETE SET NULL, and non-PII actor_label_snapshot «مدیر».
- Administrator deactivation revokes all active sessions but does not delete the account or history. If a separately authorized legal erasure removes the account row, SET NULL preserves history and the non-PII role label.
- History remains append-only; corrections use a compensating event, never mutation/deletion of an existing event.

This resolves actor type and initial system-vs-admin attribution as engineering decisions. Exact SQL type/index and migration implementation remain part of schema freeze and CI.


## 21. Scoped OpenAPI 3.1 contract — 2026-12-27

A machine-readable OpenAPI 3.1.0 working contract now exists at `docs/06-api/openapi.yaml`. The first slice covers public service-request intake and the transactional notification administration surface: safe notification settings, provider connection test, canonical templates, verified internal recipients, paginated history/detail, test-send, retry and resend.

- `openapi-spec-validator==0.7.2` is pinned in `requirements-docs.txt` and runs in Documentation Quality CI.
- Structural tests verify OpenAPI 3.1 declaration, unique operation IDs, all local references, required request fields, the callback-time enum, absence of request-upload fields and secret-bearing provider configuration, and admin session security.
- Exact-head PR #85 commit `17d3fb28998d03f353f209c54cbca8319a4349c2` passed Documentation Quality run #52144620431 / #835, job #161241212760: 36 Python tests passed, OpenAPI validator returned OK, repository documentation validation passed.
- This is a validated partial contract, not the complete Phase 1 API. Public content, dashboard, full request administration/status/history, admin content CRUD, media and redirects remain to be added after DTO/query/auth reconciliation.

The project owner has delegated product and technical decisions. The following are no longer customer decision gates: the status transition graph and terminal policy, history actor model, callback-time enum values, request-reference generation/disclosure behavior, exclusion of customer request-image uploads from Phase 1, and transactional SMS as Phase 1 scope. Remaining blockers are evidence/legal/host/operations: retention and lawful basis, client-owned SMS.ir account/sender line/credentials/template approval, queue/worker/cron feasibility, concrete auth/session origin configuration, numeric rate limits, recovery, backups/restore, RPO/RTO and incident ownership.

PR #85 remains Draft/open/unmerged and stacked on PR #84; Issue #42 remains OPEN/BLOCKING. No backend, migrations, queues/workers, admin UI, provider purchase/activation, credentials, live SMS, merge or deployment occurred.


## 22. Superseding the 2026-12-26 contract consistency note — 2026-12-27

The 2026-12-26 bullets in Section 4 are retained as historical audit context only. The project owner subsequently delegated product/technical decisions. The following items are no longer unresolved: preferred-contact values, status transition graph, history actor model, request-reference disclosure and Phase 1 transactional SMS. Current authoritative values are in PRD-BASELINE.md, API-CONTRACT.md, DATABASE-DESIGN.md and the notification architecture. Customer request-image uploads remain excluded from Phase 1. The scoped OpenAPI 3.1 artifact exists and validates; complete Phase 1 API coverage remains open.


## 23. Full Phase 1 content API and media/redirect decisions — 2026-12-27

The owner delegated product and technical decisions to the delivery team. The authorized Phase 1 HTTP API inventory is now represented in OpenAPI 3.1 with 62 unique operationIds across 52 paths. Public content, admin service/portfolio/article/settings CRUD and lifecycle, category lookups, portfolio gallery relation operations, and shared content-media upload are no longer missing OpenAPI families.

Resolved engineering baseline:
- Services: draft/published/archived plus independent is_active; only published+active is public/selectable.
- Portfolio: real owner-approved projects only; gallery relation metadata is distinct from shared media; detach never purges a file.
- Articles: one optional category_id; multi-category, tags, comments, author accounts and auto-posting excluded.
- Settings: typed allowlist; secrets and client-writable verification flags excluded; public fields only when verified/approved, address only with explicit public visibility.
- Rich text: strict semantic allowlist; no scripts, inline event handlers, unsafe protocols, arbitrary embeds/iframes or raw HTML.
- Shared media: admin-only multipart upload, private by default, decoded-content inspection, safe metadata only; no request attachment upload or delivery.
- Redirects: published slug changes persist redirects atomically; Next.js resolves; no manual redirect CRUD.
- Lists: bounded page/per_page, title/slug-only search, allowlisted sort/filter; unknown query keys 422; public DTOs omit internal IDs/storage metadata.

Still-open evidence/implementation gates (not customer product questions):
1. Actual service catalogue, brand assets, portfolio permissions, final public copy and verified contact/settings values.
2. Rich-text sanitizer implementation, allowlist parser choice and adversarial security tests.
3. Slug normalization/reserved-word policy and DB uniqueness/collision tests.
4. Content-media MIME/decoder allowlist, byte/dimension/body limits, storage provider, cleanup/retention, CDN/public URL policy after host evidence.
5. Actual AzarOnline plan/runtime capabilities, domain/origin topology, Node/PHP/MySQL, SSH/Composer, cron/worker, private storage, proxy/PHP request limits and SSL/DNS.
6. Legal basis, privacy notice, request/notification/audit retention, deletion/anonymization, legal hold and log retention.
7. Client-owned SMS.ir account, approved sender line, plan/API key and live templates; no Telar/Otragh credentials.
8. Sanctum cookies/session expiry/recovery, CORS/CSRF/trusted proxy, numeric rate limits, backup/restore, RPO/RTO and incident ownership.
9. Runtime backend/DB/browser/accessibility/SEO/security tests and staging/client acceptance.

This completes the authorized Phase 1 HTTP API contract documentation, not the application implementation or Production gates. Issue #42 remains OPEN/BLOCKING until the evidence/implementation gates are closed and separately validated.


## 24. Data lifecycle and privacy decision decomposition — 2026-12-28

The broad SEC-05/SEC-06/SEC-07/SEC-08 gaps are now decomposed into a dedicated engineering control matrix: [Data Lifecycle and Privacy Controls](../07-security/DATA-LIFECYCLE-AND-PRIVACY-CONTROLS.md).

The matrix identifies the data sets, purpose, classification, access boundary, retention trigger, deletion behavior and accountable approver without inventing policy values. Open decisions include controller identity/jurisdiction, lawful basis, privacy notice, request/history/idempotency retention, notification/provider receipt retention, legal holds, audit/log retention, backup expiry/RPO/RTO/restore reconciliation, admin session expiry/recovery, numeric abuse limits and content-media policy.

This is a documentation refinement, not closure of those decisions. Engineering may implement minimization, access boundaries, safe DTOs and log redaction; it must not implement destructive retention/deletion schedulers or assert legal compliance until client/controller and appropriate legal approvals are recorded. Issue #42 remains OPEN/BLOCKING.
