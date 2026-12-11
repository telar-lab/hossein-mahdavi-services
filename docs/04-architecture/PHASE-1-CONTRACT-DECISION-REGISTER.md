# Phase 1 Contract Decision Register — HM-SERVICE-001

**Version:** 1.1.0  
**Status:** Audit and decision register; not an implementation authorization  
**Related:** Issue #42; ADR-0001; `DATABASE-DESIGN.md`; `API-CONTRACT.md`; `AUTHENTICATION-AND-SECURITY.md`  
**Reviewed against:** `main` and open PR heads fetched on 2026-12-12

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
- The repository default branch is documentation-first. At review time, no application source tree, package manifests, migrations, runnable application, application test suite, or Staging environment was present on `main`.
- PR #37 (head `801d4fe87345cf8c6966e64db3c01c8072e3dd01`) is open and contains ADR-0001 plus the documentation-integrity workflow. Its exact-head GitHub Actions run "Documentation quality" completed successfully. This validates documentation only; it is not application build/test coverage.
- PR #40 (head `b841ef260d6ef5de9a8ff26de5957072a55f5462`) is open and contains the implementation backlog/readiness reconciliation; it is not yet part of `main`.
- PR #32 (head `302ef30585ab89873741e665dfd66120b04788f2`), PR #34 (head `feea6d917749db613f6d3ca4fa95c595389604b4`), PR #38 (head `7c1501f0cf4e6f3549df4f1c261676aa4f1b450e`), PR #40, PR #41 (head `b6cccaae45484b460870714677f0131b37235f17`), and PR #43 (head before this update `dca8e474e3f72d323e4d737c3aa5bb1058523df5`) had no pull-request workflow run associated with their fetched exact head SHAs at this review. Do not interpret absence of a run as a pass.
- PR #41 is stacked on PR #34 (base `docs/confirm-dama-gostar-hours`); both remain open. The content/approval changes in those branches are not yet merged into `main`.
- The current `main` Project Status (v2.6.0) and Document Transfer Register (v2.7.0) are stale: they predate owner-confirmed business hours, approved brand-asset adaptations, the corrected public phone number, and the architecture decision recorded in PR #37. Their statements that architecture and client inputs remain pending must not override later owner approvals. A coordinated status/register update is required before treating `main` as the current project record.
- The GitHub integration cannot read branch-protection settings because the connected integration lacks repository-administration permission. Do not treat protection as enabled until the owner verifies it.
- Vercel account context is available, but the inspected account currently reports a Hobby personal team with no linked Git projects. Account setup alone does not establish a GitHub-linked project or a successful Preview deployment.
- Public UX specifications for stages 10.1–10.8 and the Admin UX screens are present on `main`, including About, Contact, Shared Shell, and the admin Login/Dashboard/Requests/Services/Portfolio/Blog/Settings specifications. PR #38 adds a more detailed visual handoff for Portfolio and Blog; it is not a replacement for the existing page specifications.
- The Design System files are present on `main` under `docs/03-design-system/`. The final brand palette remains provisional pending exact sampling from canonical source assets and rendered contrast verification. PR #38's visual handoff also remains unmerged; its reported contrast findings must be preserved, including the 4.4963:1 neutral text/surface pair as a failure rather than rounded to a pass.
- The approved brand asset originals are recorded in PR #32. Owner approval permits public use and adaptation; originals must remain unchanged and derivatives must be stored separately with provenance. The promotional banner must not be represented as a completed client project without separate evidence.
- Owner-confirmed business hours are 08:00–20:00 Asia/Tehran on working days excluding holidays. The corrected public phone number is `09054945338`. These approvals are recorded in the open content PRs and must be reconciled into the canonical main-branch status and content baseline.

## 3. Current contract gaps

### 3.1 Database

| ID | Gap | Current evidence | Required resolution |
|---|---|---|---|
| DB-01 | Preferred contact representation | Schema says `preferred_contact_at OR preferred_contact_period`; API says optional preferred contact time | Product owner chooses a single user-facing meaning and representation. Do not store both alternatives without a defined use case. |
| DB-02 | Request status vocabulary | Status is an unconstrained `status` field; transition rules are not enumerated | Client/owner approves the exact status values and allowed transitions before migrations. |
| DB-03 | Initial history event | Initial `New` history row is required but event name/actor/note semantics are not fully frozen | Define initial event as part of DB/API contract; system actor is nullable and timestamp is server-generated. |
| DB-04 | History immutability | History is described as immutable, but enforcement and correction process are unspecified | Application exposes append-only history; no update/delete endpoint. Corrections use a separately audited compensating event if ever required. |
| DB-05 | Foreign-key/delete behavior | General preservation rules exist; exact FK actions are not mapped per relation | Produce a relation-by-relation FK matrix before migrations. Historical requests/history must not cascade-delete with content. |
| DB-06 | Attachment lifecycle | Private attachment relation exists; retention and orphan cleanup are unresolved | Specify transactional attach/detach and orphan cleanup after owner-approved retention policy. |
| DB-07 | Preferred contact timezone | No timezone contract exists for a future datetime value | If a datetime is approved, store UTC and render in Asia/Tehran; if it is a time-of-day/period preference, store a timezone-independent enumerated value. Owner decision required first. |

### 3.2 API

| ID | Gap | Current evidence | Required resolution |
|---|---|---|---|
| API-01 | OpenAPI | OpenAPI 3.x is required but no schema file is present on `main` | Add versioned OpenAPI document and validate it in CI. |
| API-02 | Exact envelope | Success/error fields are described, but nullability and status-specific payloads are not frozen | Define reusable JSON schemas and contract tests. |
| API-03 | Error code catalogue | Categories are listed, stable identifiers are not | Define machine-readable codes and map each to HTTP status. |
| API-04 | Pagination | Default 10 and maximum 100 are proposed, not frozen | Adopt bounded page pagination initially; validate integer ranges; stable secondary ordering by unique ID. |
| API-05 | Sorting/filtering | Allowlisting is required but fields and semantics are not enumerated | Publish per-endpoint allowlists; reject unknown sort/filter keys rather than silently accepting them. |
| API-06 | Request retries/idempotency | Duplicate/retry protection is required but key lifecycle is not specified | Define an idempotency-key contract for public request creation, with bounded storage and replay semantics; exact retention duration must be approved or tied to a technical TTL decision. |
| API-07 | Upload protocol | Direct multipart and temporary upload are both left open | Prefer direct multipart for the initial bounded Phase 1 request form unless hosting/request-size evidence makes it unsuitable; temporary upload requires a separate token lifecycle. |
| API-08 | Upload response/private access | Exact schemas and download authorization contract are absent | Document upload limits, validation errors, opaque media identifiers, private download authorization, and no public URL for private files. |
| API-09 | Rate limits | Public/admin limits are not specified | Define named Laravel rate-limit buckets and test 429 responses; numeric thresholds require abuse/load review before Production. |
| API-10 | Cache/revalidation | Public cache rules and protected revalidation are only conceptual | Public published content may be cached; admin, request, auth, and private media responses must be `private, no-store`. Revalidation endpoint requires authenticated signature, timestamp/replay protection, and allowlisted paths/tags. |

### 3.3 Security and privacy

| ID | Gap | Current evidence | Required resolution |
|---|---|---|---|
| SEC-01 | Sanctum topology | Frontend/API origin is not selected | Decide same-origin or cross-subdomain only after domain and host evidence; then freeze stateful domains, CORS, CSRF, cookie and proxy settings. |
| SEC-02 | Session expiry | Idle and absolute expiry are required but unspecified | Choose explicit durations before Production; document session invalidation and test it. |
| SEC-03 | Admin recovery | Secure recovery is required but no recovery channel is verified | Do not implement email/SMS recovery until a monitored channel is confirmed; define controlled owner-operated recovery for initial release if no verified channel exists. |
| SEC-04 | Upload limits | Security proposal says JPEG/PNG/WebP, 5 MB/image, max 3 images; API/PRD consistency is not demonstrated | Treat these as provisional; confirm product need and host capacity, then use one shared contract. |
| SEC-05 | Retention/deletion | Request-data retention and deletion/anonymization are explicitly unresolved | Owner/client must approve retention period, deletion triggers, legal holds, backup expiry and handling of attachments. No duration may be invented. |
| SEC-06 | Log retention | Log classes are defined; retention periods and access owners are not | Define per-log retention and access roles before Production; never include passwords, tokens, cookies, or unnecessary request PII. |
| SEC-07 | Backup/RPO/RTO | Requirements listed but values and runbook are absent | Owner sets business recovery expectations; hosting plan determines achievable backup/restore. Verify with a restore rehearsal. |
| SEC-08 | Incident responsibilities | Response process is conceptual | Assign named operational responsibility and client notification path before Production. |

## 4. Proposed technical defaults for review

These are engineering proposals, not silent product decisions:

1. **Identifiers:** public tracking references must be cryptographically random and independent of database primary keys. Do not expose sequential IDs as public secrets.
2. **History:** request status and history insertion occur in one database transaction. History rows are append-only at the application/API layer.
3. **Ordering:** paginated admin lists use deterministic ordering with a unique tie-breaker to prevent duplicate/missing records between pages.
4. **Validation:** reject unknown sort/filter parameters and invalid state transitions with stable 4xx error codes.
5. **Caching:** authenticated/admin/request/private attachment responses are never shared-cacheable. Public published content may use bounded cache/revalidation.
6. **Uploads:** validate file signature and decoded image content, enforce request and per-file byte limits, generate random storage names, re-encode accepted images where practical, and store customer attachments outside the public web root or on a private disk.
7. **Secrets:** environment-specific secrets remain outside Git and are never exposed to browser bundles or build logs.
8. **Time:** persist absolute timestamps in UTC; use Asia/Tehran for display. Do not convert a time-of-day preference into a UTC timestamp without an owner-approved meaning.
9. **Database:** use explicit FK constraints and transactions; avoid cascading deletion of service requests, status history, or audit evidence.
10. **Testing:** migrations must run against a disposable MySQL-compatible test database; API schema, authorization, privacy, retry, upload, pagination and status-history behavior must have automated tests.

## 5. Owner/client decisions required

The following cannot be safely invented by engineering:

- Exact request status labels and permitted transitions.
- Whether preferred contact means a specific date/time, a time window, or a call preference.
- Whether request tracking is exposed to customers and what information it may reveal.
- Public confirmation of the provisional image upload limits.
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

At the 2026-12-12 review, all PRs #32, #34, #37, #38, #40, #41, and #43 remained open and unmerged; all reported mergeable as true at fetch time. No merge was performed. Exact-head workflow evidence was available only for PR #37, where Documentation quality succeeded. The other six PR heads had no associated pull-request workflow run at fetch time.

The next repository work must:
1. Reconcile `PROJECT-STATUS.md` and `DOCUMENT-TRANSFER-REGISTER.md` with owner-approved content, the ADR in PR #37, backlog in PR #40, and design/content branches without claiming those branches are merged.
2. Keep the approved architecture fixed; hosting verification for the eventual AzarOnline cPanel plan is an operational gate, not permission to change the stack.
3. Complete the DB/API/security decision matrix and corresponding OpenAPI/contract tests before migrations or application implementation.
4. Keep Issue #42 open until the acceptance criteria are supported by repository artifacts and exact-head CI evidence.
5. Do not mark the product implementation-ready: the repository still has no application source tree, executable application, application test suite, or Staging evidence on `main`.
