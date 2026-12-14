# Current Engineering Handoff — HM-SERVICE-001

Project: Dama Gostar Service Platform
Repository: https://github.com/telar-lab/hossein-mahdavi-services
Default branch: main
Main SHA at handoff update: 2ef150310348c7b585989d79f9edb0cfd68868ef
Current working branch: docs/engineering-system-adoption-hm-service-001
Central approved baseline: v1.0.0 — 66d6cc02784a8145c165dcae26908dd74da2dedc (Approved baseline — untagged)
Handoff date: 2026-12-12
Prepared by: Engineering reviewer

## Current approved scope and lifecycle gate

Phase 1 is the Dama Gostar public service website, single-admin panel, service-request intake and content management. Explicit exclusions are in PROJECT_RULES.md and docs/project-profile.md.

Lifecycle: G4 Build has started only for the public frontend foundation on Draft PR #45. Project-local Engineering System adoption records were merged through PR #46; conformance remains PARTIAL. Backend/API/database/auth implementation remains blocked by Issue #42 / PR #43 and the design/UX work in Issue #35 / PR #38. No Staging or Production action is authorized by this handoff.

## Current Issues / PRs / ADRs and dependency order

| Item | State | Next condition |
|---|---|---|
| PR #37 / ADR-0001 | Merged | Architecture and documentation CI baseline available on main |
| Issue #36 | Open | Documentation CI is now active; assess remaining enforcement/app-layer criteria and keep branch-protection gap in #33 |
| Issue #33 | Open | Main branch protection remains disabled; manual gate only |
| PR #32 | Open | Brand asset originals and approved usage recorded; review exact head before merge |
| PR #34 | Open | Confirmed business hours and asset-use approval; review before merge |
| PR #41 | Open, stacked on #34 | Primary phone approval; merge only after #34 |
| Issue #35 / PR #38 | Open | Complete UX/design audit; palette/font/contrast remain provisional |
| Issue #42 / PR #43 | Open / Draft | Resolve database/API/privacy/security contract decisions; no backend build before completion |
| Issue #39 / PR #40 | Open | Reconcile implementation backlog and status after dependencies |
| Issue #44 / PR #45 | Open / Draft | Frontend foundation; exact-head Web Quality run #48950483920 passed; lockfile and browser QA remain outstanding |

## Checks actually run

| Check | Exact SHA | Environment | Result | Evidence |
|---|---|---|---|---|
| Documentation quality | 801d4fe87345cf8c6966e64db3c01c8072e3dd01 | GitHub Actions | PASS | Run #48833900582 |
| Post-merge documentation quality | 1220bf834439c275330ee4f72526fd88bbd9048a | GitHub Actions | PASS | Run #48964568665 |
| Web Quality | 4676b33f0aabbeacb82118ca68beee6a45ae6b87 | GitHub Actions / PR #45 | PASS | Run #48950483920 |
| Browser / responsive / keyboard / screen-reader QA | N/A | Not run | NOT RUN | No evidence supplied |

## Risks, blockers and decisions

See docs/engineering/dependencies.md and docs/engineering/control-register.md. Key blockers: client approval authority, unresolved DB/API/privacy/security decisions, UX audit, missing deterministic lockfile, hosting plan, branch protection, operations readiness.

## Known limitations

- Project-local adoption documents are merged through PR #46; conformance remains PARTIAL and controls are not all verified.
- GitHub main.protected=false; manual PR/review/CI process is not platform enforcement.
- Documentation CI does not validate application behavior.
- Web Quality is currently on unmerged PR #45 only; no frontend CI workflow is on main yet.
- No backend source, migrations, Staging or Production environment is evidenced.
- No Production release, data migration, DNS change, purchase, access change or external customer communication is authorized.

## Next safe action

1. Complete the independent baseline audit follow-up and keep the control register current.
2. PR #45 has an updated CI status; add package-lock.json, switch to npm ci, and rerun exact-head Web Quality before accepting the frontend foundation.
3. Continue the design audit and contract decisions in #35/#42, with client-dependent choices explicitly pending until authorized.
4. Reconcile client content PRs #32/#34/#41 in dependency order after exact-head validation.
5. Refresh the Project Status, Document Transfer Register and handoff after those dependency PRs merge.

Separate human approval remains required for Production, DNS, spend, access/secrets, destructive data operations, client communications and contract/policy decisions reserved to the client.


## Execution refresh — 2026-12-13: API contract decomposition

- Active contract PR: [#43](https://github.com/telar-lab/hossein-mahdavi-services/pull/43), branch `docs/42-phase1-contract-decision-register`, base `main`. Latest branch SHA after this documentation refresh is recorded by the PR metadata; PR remains Draft/open/unmerged.
- Added `docs/06-api/OPENAPI-CONTRACT-COVERAGE.md` (commit `cfa225326c6f19645065caaacd1167aa2745ad6a`) to decompose the existing API baseline into public, request-intake, auth, admin and content-management operations; reusable schema inventory; error mapping; technical defaults; owner/host blockers; and OpenAPI/contract-test exit criteria.
- Cross-checked the matrix against `docs/05-database/DATABASE-DESIGN.md`, `docs/06-api/API-CONTRACT.md`, `docs/07-security/AUTHENTICATION-AND-SECURITY.md` and Issue #42. The matrix intentionally does not invent the preferred-contact representation, request-status lifecycle, tracking behavior, retention policy, final upload limits, recovery channel, or Sanctum origin topology.
- Updated `docs/engineering/event-log.md` with the work and evidence boundary. No machine-readable OpenAPI file, application/API code, migrations, auth, private upload implementation, CI PASS, or test PASS is claimed.
- GitHub Actions runner allocation/log visibility remains unresolved. The new documentation has not been validated by an executed CI job; mark exact-head docs validation NOT VERIFIED until a run exposes executed steps and a successful result.
- Next safe work: reconcile endpoint inventory with the approved PRD/admin UX, add a machine-readable OpenAPI 3.1 document only for contract fields that are stable, and implement local/CI OpenAPI validation plus contract tests. Keep Issue #42 open until all acceptance criteria and owner/host gates are satisfied.
- No merge, Production, DNS/domain, billing, backend, database, credential, or external-client action was performed.


## Contract conflict audit — 2026-12-13

- Updated `docs/04-architecture/PHASE-1-CONTRACT-DECISION-REGISTER.md` to v1.2.1 and added six cross-document conflicts, backed by the PRD, database/API/security baselines and Admin Panel UX specification.
- Added the same conflicts to `docs/06-api/OPENAPI-CONTRACT-COVERAGE.md`: (1) three competing request-status vocabularies, (2) required service in PRD versus nullable/generic request in DB/API, (3) `/blog` UI routes versus `/articles` API resources, (4) unresolved preferred-contact representation, (5) provisional upload limits and transport, and (6) undefined admin-note semantics.
- These are now explicit blockers rather than hidden assumptions. No schema or endpoint behavior has been chosen on behalf of the owner/client. No machine-readable OpenAPI contract or backend implementation is claimed.
- Documentation validation has not been executed in this session; exact-head CI remains NOT VERIFIED until workflow steps run successfully. PR #43 remains Draft/open/unmerged.


## Database referential-integrity proposal — 2026-12-13

- Added `docs/05-database/FOREIGN-KEY-AND-DELETE-MATRIX.md` with a relation-by-relation proposed FK action matrix for services, categories, requests, attachments, status history, portfolio, articles, media and administrator references.
- Proposed preservation defaults: RESTRICT for request/history/media references; SET NULL only where the child remains independently meaningful; soft-delete/archive instead of ordinary hard delete; storage-object cleanup is separate from relational deletion and requires an approved lifecycle.
- Linked the matrix from DB-05 in `docs/04-architecture/PHASE-1-CONTRACT-DECISION-REGISTER.md` v1.2.2. This is a technical proposal, not a migration specification or authorization.
- Retention/anonymization, attachment cleanup, business-settings media representation, attribution snapshots and exact host database compatibility remain open. No migrations, data changes or DB test PASS are claimed.


## Exact-head documentation CI result — 2026-12-13

- Latest PR #43 head at verification: `ad02e0b2ef65e473e6af6e1030ea59ccbc0bef9b`.
- Documentation Quality run #49140563655 / job #151164262372 completed as failure before any steps. Jobs API returned `runner_id=0`, empty runner identity and `steps=[]`. This indicates no documentation validator/test command is evidenced as executed; do not classify it as a content/test failure or a PASS.
- Root cause is still not exposed by the connected GitHub API. CI remains NOT VERIFIED / BLOCKED. No paid runner, billing, plan or permission changes attempted.


### Latest exact-head CI recheck — 2026-12-13

- After the FK matrix and handoff updates, latest branch SHA `a5859cb2f1f8d45a92191b6a81748c003ed32e1d` triggered Documentation Quality run #49140605220 / job #151164397013.
- It again failed before steps with `runner_id=0`, empty runner name and `steps=[]`. No documentation validator command is evidenced as executed. This is not a content-test failure and not a PASS; CI remains NOT VERIFIED / BLOCKED.


## Contract conflict reconciliation — 2026-12-14

- Added docs/04-architecture/CONTRACT-CONFLICT-RECONCILIATION-2026-12-14.md on the PR #43 branch.
- Resolved semantic contradictions by applying PRD v1.0.0 as the product baseline: six canonical request statuses; service required for every submitted request; public /blog routes mapped to admin /admin/blog and API articles; preferred contact is optional time, not a channel.
- Still open: status transition graph/reopen rules, Persian labels, preferred-time representation, upload limits/total body limit/retention, admin-note inclusion and semantics, host/runtime/storage evidence, and OpenAPI contract validation.
- No application source, migrations, API implementation, auth, request persistence, private uploads, deployment, merge or Production action was performed.
- Contract freeze remains BLOCKED. PR #43 remains Draft/open/unmerged. Exact-head CI and application QA remain NOT VERIFIED.


## Database/API source alignment — 2026-12-14



- Updated Database Design and API Contract on the PR #43 branch to reflect the PRD decisions: service_id required, no generic requests, canonical six statuses, optional preferred-contact time (representation still open), explicit /blog ↔ /admin/blog ↔ API articles mapping, and admin notes excluded pending approval.

- These remain documentation contracts, not migrations or a frozen OpenAPI specification. No endpoint or application code was implemented and no tests were run.

## API/DB technical-default proposal — 2026-12-14

- API Contract now proposes an `Idempotency-Key` UUID per logical request submission, SHA-256 hash stored uniquely with the request, same-payload replay, 409 conflict on key reuse with a different payload, and key lifetime tied to request retention.
- Database Design includes the unique key hash and clarifies that `request_status_histories.note` is an optional append-only event-scoped note, not a general `admin_notes` field.
- OpenAPI Coverage now proposes page/per_page pagination (default 10, max 100), stable error codes, named rate-limit buckets, direct multipart as preferred transport, and shared provisional JPEG/PNG/WebP 5 MB/image max 3 limits.
- Remaining owner/client/host gates: status transition graph/reopen behavior/Persian labels; preferred-time representation; request/attachment retention and deletion; general admin-note approval; total request-body limit and host feasibility; Sanctum origin topology; public tracking-reference disclosure. No OpenAPI freeze or implementation authorization.

Decision collection: `docs/04-architecture/PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md` is an unsent draft and is not an approval record.


## Hosting procurement status correction — 2026-12-14

- Owner context (2026-12-11): hosting/server/domain had not yet been purchased. AzarOnline with cPanel is the intended provider/direction only; the exact plan was to be supplied later.
- There is no verified purchased plan or host capability evidence. Node/Next.js process support, PHP 8.4, MySQL 8, SSH/Composer, cron/queue/worker, private storage, upload/request limits, SSL/DNS and backup/restore remain UNVERIFIED.
- Do not infer technical compatibility from the cPanel/provider preference. Keep upload transport/body limit, Sanctum topology and deployment design blocked until the actual plan is selected and inspected. No credentials are requested or stored.


## Exact-head quality evidence after hosting-status correction — 2026-12-14

- PR #43 branch head at this check: `c079ec0f12e9f4953a0e9c5024daa287228fefb7`.
- Documentation Quality #460 / run `49282696578` completed with failure. Job `151629335697` returned `steps=null` and `logs_url=null`; no documentation validator execution is evidenced. Mark NOT VERIFIED / BLOCKED, not PASS and not proof of a documentation defect.
- Vercel combined status reports build-rate-limit failure. PR #43 is documentation-only; no app deployment is required to validate these contract docs.
- No blind rerun, workflow weakening, paid runner/plan change, backend or infrastructure operation was performed.
