# Dependency and Blocker Register — HM-SERVICE-001

Repository: telar-lab/hossein-mahdavi-services
Owner: Project Lead / Technical Lead to be confirmed
Last reviewed: 2026-12-12
Overall: Material blockers remain; no Production readiness claim.

| ID | Dependency / blocker | Category | Affected scope | Owner | Status | Impact / risk | Unblock condition | Evidence |
|---|---|---|---|---|---|---|---|---|
| DEP-001 | Client decision authority and project role map not verified against signed agreement | Customer / Governance | All client acceptance, content publication, data and release decisions | Company Owner + Client | Open | High governance / contractual uncertainty | Verify signed agreement and record named business owner, approver, technical owner, data owner and support contact | Project Profile; Issue #42 |
| DEP-002 | Visual design handoff and UX audit remain open | Design / PR | Final visual tokens, component states, responsive/accessibility acceptance | Product + Design Owner | In Progress | Medium; frontend visual system provisional | Review and complete Issue #35 and PR #38; resolve palette, typography/license and contrast findings | Issue #35; PR #38 |
| DEP-003 | DB/API/privacy/security contracts contain unresolved decisions | API / Data / Security / Customer | Request status, preferred contact, uploads, auth topology, retention, OpenAPI and operational controls | Product Owner + Technical Owner + Client | Open / Blocking | R2; blocks backend, migrations, auth and live intake | Complete Issue #42 and review PR #43; obtain explicit owner/client decisions for policy-dependent items | Issue #42; PR #43 |
| DEP-004 | Client content/asset approvals are recorded in open PRs, not yet canonical on main | Customer Content / PR | Published phone, hours, service areas, brand assets and content | Client approver + Product Owner | In Progress | Medium; avoid publishing from unmerged branches | Review and merge PR #32, #34 and stacked PR #41 in dependency order after exact-head checks | PR #32, #34, #41 |
| DEP-005 | Frontend foundation PR #45 is Draft/open and lacks lockfile | Code / Dependency / CI | Public website application foundation | Frontend Owner | In Progress | Medium; dependency install is not deterministic | Correct stale PR validation report; generate and commit package-lock.json; use npm ci; rerun exact-head Web Quality; complete required UX QA | Issue #44; PR #45 |
| DEP-006 | GitHub main branch protection is disabled | Access / Platform | Merge enforcement | Repository Admin / Company Owner | Open | High governance risk; checks do not block merges technically | Verify plan/permissions and configure available ruleset/protection; re-read GitHub API and record actual enforcement. Until then follow manual PR/review/exact-SHA CI gate | Issue #33; main.protected=false |
| DEP-007 | Purchased AzarOnline hosting plan and exact runtime capabilities unverified | Hosting / Runtime | Deployment, Next.js runtime, Laravel/PHP, DB, uploads, workers, cron, storage | Client / Operations Owner | Open / Blocking for deployment | High deployment risk | Obtain plan name/specs or control-panel/provider evidence; verify Node/PHP/MySQL/extensions/process model/SSH/Composer/storage/SSL/backup/cron | Implementation readiness doc |
| DEP-008 | Domain, DNS, SSL and ownership not verified | Access / DNS | Public staging/production origin and Sanctum topology | Client / Domain Owner | Open | High for deployment and auth-origin design | Verify domain registrant/account ownership, DNS access and TLS control; no DNS changes without exact approval | Issue #42 |
| DEP-009 | Application CI is not fully integrated on main | CI / PR | Frontend, backend, database, API and security validation | Technical Owner | In Progress | Medium/high; only docs CI is on main | After approved frontend PR is merged, ensure Web Quality runs on main; add Laravel/PHP/MySQL/API/security tests when backend source is introduced | PR #37; PR #45 |
| DEP-010 | Main Project Status and Document Transfer Register are not yet fully reconciled with all current open approvals and implementation evidence | Documentation | Portfolio/project status and handoff | Documentation Owner | In Progress | Medium; stale statements may mislead agents | Reconcile after dependency PRs land; keep dated snapshots and avoid claiming unmerged changes as canonical | PR #37; PR #40; PR #45 |
| DEP-011 | Admin authentication, private attachment access and operational security are not implemented | Security / Application | Admin and request workflow | Technical Owner | Blocked by DEP-003 | R2 | Complete contracts, threat review, implementation, tests and Staging evidence | Issue #42 / PR #43 |
| DEP-012 | Backup, restore, monitoring, incident and support ownership are not established | Operations | Staging/Production operation | System Owner / Client | Open | High before release | Name owners, define RPO/RTO only if agreed, configure monitoring/backups and run a restore exercise before Production | Engineering delivery baseline |

| DEP-020 | Phase 1 API operation-to-test mapping is proposed but not yet executable | API / QA / Contract | OpenAPI, admin/public API implementation and contract CI | Technical Owner | In Progress | Medium/high; operation inventory is now mapped to test IDs but schemas and tests are not frozen/executed | Review PR #66, close owner/host gates, freeze OpenAPI 3.1, then implement and execute contract/security tests on exact heads | Issue #65; PR #66; Issue #42 |

## Operating rules

- Acknowledgement is not resolution. Verify the unblock condition and retain evidence.
- Do not put credentials, tokens, customer records or restricted data in this register.
- A dependency may be resolved only when its stated condition is evidenced.
- Reassess affected risk classes when any blocker changes.


## Live dependency reconciliation — 2026-12-27

- DEP-003 / DEP-011 remain OPEN / BLOCKING. PR #82 (acc8d86247dea02b8686b294ab2dcf28d0fec18e) aligns conditional request attachments, request_reference, history actor uncertainty, canonical request paths and atomicity/concurrency invariants. Exact Documentation Quality run #52001574645 passed 12 tests and docs validation. It does not freeze OpenAPI, settle owner/client/host decisions, or authorize backend/auth/persistence/admin implementation.
- DEP-007 / DEP-008 remain OPEN / BLOCKING for release and auth topology. Purchased AzarOnline plan/runtime evidence, Node/PHP/MySQL versions/extensions, process model, SSH/Composer, storage, cron, backup, domain ownership, DNS and TLS controls have not been verified. No plan purchase or DNS action is authorized.
- DEP-006 remains OPEN. Issue #33 still lacks independently verified main protection, PR-only enforcement, review requirement and exact required checks. Last known API read was empty rulesets and a branch-protection 403; do not claim a current verified setting.
- DEP-012 remains OPEN / BLOCKING for Production. Backup/restore, RPO/RTO, log retention, monitoring, incident response and named operational support ownership lack evidence.
- Public frontend evidence: PR #79 head b9ce469666ff21ff11d2f5a12a0df7a45ebc1b62 passed Web #52116953007, Browser #52116952995 and Docs #52116952994; artifact #17979271661. This does not resolve any backend or release dependency.
- Admin status: UX documents exist; functional admin source/auth/API/persistence are absent. Do not downgrade DEP-011 based on wireframes or visual concepts.

## Upload transport contract update — 2026-12-27

- DEP-003 / Issue #42 remain OPEN/BLOCKING. The OpenAPI coverage matrix no longer describes multipart as a generic default: it is scoped to explicitly approved upload operations, with admin/content-media separated from customer request attachments.
- Customer request-image uploads remain excluded absent explicit owner approval and verified host/private-storage evidence. Historical file type/count/size values remain proposals only. Exact documentation commit `8a219cd914ceea5ae8cdad93f8d981737cc525be` passed Documentation Quality #52121471150 / job #161167105120; this does not validate OpenAPI syntax, runtime/API behavior, storage security or host limits.


## Upload decision-register alignment — 2026-12-27

- CON-05 now matches API/OpenAPI: customer request-image uploads excluded absent explicit owner approval; no transport/file limits selected before verified host/private-storage evidence. Historical type/count/size values are proposals only.
- Database Design acceptance criteria condition private attachment protection on separate owner approval. Regression test added; exact final continuity-head Documentation Quality evidence pending.
- Issue #42 remains OPEN/BLOCKING; no implementation authorization follows from this documentation correction.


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

## 2026-12-27 — lifecycle/idempotency contract audit

Added the lifecycle, history actor, idempotency concurrency/retention and operational-security audit as a follow-up dependency of PR #83. Owner decisions remain required for transition edges/terminal reopening, retention and tracking disclosure; host evidence remains required for auth topology and operational capability. The new documentation stack must pass exact-head CI before integration review. Issue #42 remains OPEN/BLOCKING.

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

## Owner-delegated product decisions and SMS dependency update — 2026-12-27

Resolved by explicit owner delegation (not pending customer questions):
- Adopt the recommended Phase 1 request status transition graph; completed/cancelled are terminal and reopening is excluded.
- Preferred callback time is an optional fixed Asia/Tehran window Select (08:00–12:00, 12:00–16:00, 16:00–20:00); null means no preference, not a booking.
- Request reference is disclosed in accepted response/success screen/customer receipt SMS; no public lookup endpoint.
- Phase 1 includes transactional SMS and admin notification controls; marketing/bulk/inbound SMS/WhatsApp remain excluded.

New dependency:
- DEP-021 — Client-owned SMS provider account, sender line, plan and credentials are not yet verified. Preferred first target is SMS.ir due to the documented Otragh integration and current official service-template/report/Sandbox API. Before live send: verify client account ownership, approved sender line/service route, current pricing/segments, API key scopes, sandbox behavior, provider delivery report semantics, local telecom/privacy requirements and secure secret provisioning. Keep provider adapter replaceable; do not reuse Otragh/Telar credentials. Status: Open / blocks live SMS only; does not block documentation design.

Issue #42 remains OPEN/BLOCKING for host/worker/queue capability, OpenAPI schemas, retention/legal review, auth/session topology, numeric rate limits, backup/restore, RPO/RTO and incident ownership. PR #85 is documentation-only; no runtime or provider activation evidence.

## Documentation validation checkpoint — 2026-12-27

PR #85 exact head e74fec2bde68ec5457576984c3eea4488bf633ef passed Documentation Quality run #52143041223 / #821: 30 Python tests and repository documentation validation succeeded. This is static documentation evidence only. Re-run exact-head CI after any subsequent branch changes; no runtime/provider/host/Production evidence is implied.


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


## 2026-12-27 — full Phase 1 HTTP OpenAPI coverage and delivery snapshot

The authorized Phase 1 HTTP operation inventory is now represented in docs/06-api/openapi.yaml: OpenAPI 3.1.0, 62 unique operationIds across 52 paths. Added public services/portfolio/articles/settings reads; admin services/portfolio/articles/settings CRUD and lifecycle; service/article category lookup; portfolio gallery relation attach/update/detach; shared content-media private upload. Reconciled API Contract, OpenAPI Coverage Matrix, Field Contract Register, Operation Inventory, Contract Test Matrix, PRD, Database Design, decision register, security and admin UX specs. Historical statements describing the OpenAPI file as request/notification-only are superseded by coverage Section 18 and API Contract Section 14.

Exact PR #85 head: d842ee0290c6ed2c955d5fca04443993a0b309ed. Documentation Quality run #929 / 52155914768, job 161277459917: SUCCESS. 53 Python tests passed; pinned openapi-spec-validator==0.7.2 returned docs/06-api/openapi.yaml: OK; repository documentation validation passed (required files, UTF-8 and local links); all workflow steps succeeded.

The API contract completion is documentation/schema/static-test only. No Laravel endpoint, DB migration/query/transaction, Sanctum middleware, rich-text sanitizer, media storage/delivery, redirect resolver, admin dashboard/CMS UI, notification outbox/worker or live SMS has been implemented. Request-image uploads and attachment delivery are explicitly excluded. Redirect resolution is Next.js server-layer behavior; public media delivery is host-gated server/CDN behavior; SMS.ir polling is an internal worker, not a public API route.

Public frontend candidate PR #79 remains Draft/open/unmerged at head b9ce469666ff21ff11d2f5a12a0df7a45ebc1b62. Exact-head Web Quality run #473: 46 source tests, zero dependency vulnerabilities, lint/type-check and Next.js build passed with 19 static pages; Browser Quality #386: 37 passed, 4 expected skips; Documentation Quality #754 passed. This is not main integration, Staging or Production. Public content approvals and fail-closed routes remain.

PR #84 and PR #85 remain Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING for runtime implementation and legal/privacy/host/provider/security/operational evidence. No merge, backend, migrations, live SMS or deployment occurred.

Weighted end-to-end Phase 1 estimate: 42% (discovery/architecture 90% of 10%; UX specifications 85% of 15%; public frontend 65% of 20%; backend/API/DB runtime 15% of 25%; admin/CMS 5% of 10%; transactional notifications 15% of 8%; QA/security/SEO integration 30% of 7%; hosting/release 0% of 5%). This is a conservative milestone estimate, not a measure of documents/commits; the public frontend candidate and API contract do not count as integrated runtime implementation.

Remaining gates: PR #79 independent/G4 review and safe integration; verified service catalogue/brand assets/content permissions; actual hosting/domain/runtime and worker/storage limits; legal basis/privacy notice/retention/deletion/anonymization/legal hold; Sanctum cookie/origin/CSRF/CORS/session/recovery and numeric rate limits; client-owned SMS.ir account/sender line/API key/live templates; content-media policy and sanitizer implementation; backup/restore/RPO/RTO/incident ownership; backend/DB/admin UI/worker runtime tests, Staging, client acceptance and Production authorization.


## Final content contract refinement checkpoint — 2026-12-27

OpenAPI 3.1 still contains 62 unique operationIds across 52 paths. The final refinements make content list sorting resource-specific (services: display_order/title/updated_at; portfolio: display_order/project_date/title/updated_at; articles: published_at/title/updated_at); category lookups are unpaginated and have no query parameters. Admin settings and public settings expose typed opening hours/social links with Asia/Tehran timezone. Admin media output distinguishes effective private/public visibility from the upload response, which is a separate staged-media DTO fixed to private. Service activation returns the updated AdminService DTO, including is_active.

A regression test caught and corrected a service-activation response mismatch. Exact code-bearing head cae334d60a091d794988137cca0547a1dfb2e056 then passed Documentation Quality run #944 / 52156851424: 56 Python tests passed, OpenAPI validator OK and repository documentation validation passed. Subsequent documentation-only cleanup removed superseded request-attachment candidates from the operation inventory; latest exact-head CI must be checked before release/reporting.

Current public frontend candidate remains PR #79 Draft/open/unmerged at b9ce469666ff21ff11d2f5a12a0df7a45ebc1b62: Web Quality 46/46 source tests, zero dependency vulnerabilities, lint/type-check/build and 19 static pages; Browser Quality 37 passed / 4 expected skips; Documentation Quality passed. It is not integrated to main or Production.

End-to-end Phase 1 progress estimate remains 42% on the weighted milestone model documented above. Backend/runtime endpoints, DB migrations/transactions, Sanctum, sanitizer, media storage/delivery, redirect resolver, admin dashboard/CMS UI, notification outbox/worker, live SMS, Staging and Production remain unimplemented/unverified. PR #84/#85 remain Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING.


## Exact-head final verification record — 2026-12-27

Latest synchronized PR #85 branch head: f2016be17b265bd3418a2683aff8a73d4d41db72. Documentation Quality run #947 / 52157015794, job 161280924629: SUCCESS; 56 Python tests passed; pinned OpenAPI 3.1 validator returned docs/06-api/openapi.yaml: OK; repository documentation validation passed (required files, UTF-8 and local links); all workflow steps succeeded. This is the latest exact-head evidence for the 62-operation/52-path Phase 1 HTTP contract and the continuity documents.

PR #85 remains Draft/open/unmerged and stacked on PR #84; PR #84 remains Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING. PR #79 frontend candidate remains Draft/open/unmerged with exact-head Web Quality #473, Browser Quality #386 and Documentation Quality #754 passing as recorded above. No merge, backend implementation, migrations, runtime auth, admin CMS, worker, live SMS, Staging or Production release occurred. Overall weighted Phase 1 estimate remains 42%.


## CHG-001 — Transactional notifications: scope and dependency record — 2026-12-28

The owner-authorized 2026-12-27 decision makes provider-neutral transactional notifications/SMS part of Phase 1; it supersedes the earlier blanket automated-SMS exclusion only for request receipt/status notices and restricted internal alerts.

**Critical dependencies before runtime work or activation:**
- Verified Dama-specific hosting plan and evidence of persistent DB/runtime plus cron/worker/process capability, secure secret storage, monitoring and backup/restore.
- Client-owned provider account, verified sender line, plan/API credentials and approved live templates. No Telar/Otragh credentials or account reuse.
- Approved privacy notice/lawful basis, message purpose, data minimisation and request/notification/audit retention for the actual operating jurisdiction.
- Transactional outbox and provider adapter implementation, deduplication, bounded retries, delivery report polling, provider pause control and admin-inbox fallback.
- Exact-head API/DB/integration/security tests and Staging verification before activation.

**Commercial boundary:** the recorded 30,000,000 toman amount and 18–28 working-day estimate are not amended by this technical decision. Provider account/line/plan/message usage remain separate third-party charges. No incremental fee or unchanged delivery-date promise is inferred; schedule reforecast depends on verified host/provider/legal inputs.

No runtime work, provider purchase, credentials, live send, merge or deployment is evidenced. Issue #42 remains OPEN/BLOCKING.

## Owner-confirmed hosting and deferred domain decision — 2026-12-28

**Owner confirmation:** Dama Gostar uses the exact same AzarOnline cPanel hosting account/server as Otragh. This is a confirmed infrastructure fact, not merely an intended provider direction. The non-secret capabilities and constraints recorded in the Otragh cPanel dossier are the transferable baseline for this shared host; this does not authorize reuse of Otragh application resources or secrets.

**Transferable host baseline from the shared server dossier:** cPanel 136.0.28; PHP 8.4 with Laravel-required extensions; MySQL 8.0.34; no usable Terminal/SSH; cPanel Application Manager, Cron Jobs, Git Version Control, File Manager and dashboard deployment controls; cron minimum interval one minute; PHP memory limit 128 MB; AutoSSL and custom document roots; full/partial cPanel backups; HTTPS GitHub clone works while outbound SSH port 22 is blocked. Composer and frontend compilation must run in CI, not on the host. Do not assume a persistent worker. Off-host backup retention/restore target is not approved.

**Still unverified on this shared host:** Node.js runtime availability/version, Passenger support and version, and whether this account can run Next.js SSR/standalone persistently with the required routing. cPanel Application Manager alone is not proof of working Next.js SSR. These checks remain a Gate 0 deployment-architecture dependency; do not silently change the approved Next.js + Laravel architecture.

**Resource isolation:** Dama must use its own domain when purchased, DNS records, document root/app paths, database and DB user, environment variables/secrets, deployment branch/configuration and production data. Never reuse Otragh's domain, database identifiers, credentials, repository paths, deploy configuration or data. The shared server does not mean shared application state.

**Domain decision:** The owner explicitly deferred purchasing the Dama Gostar domain until the final release/launch stage. Domain purchase, DNS mapping, final canonical origin, SSL hostname binding and production callback/origin values are therefore NOT current development blockers. Keep them as a final-release checklist. Continue implementation planning and non-domain-dependent work now; use local/CI environments and temporary non-production test origins where appropriate. Do not invent or reserve a domain.

**Execution boundary:** This correction does not itself verify the live cPanel account during this session, establish Node/Passenger capability, provision a Dama database/app, authorize credential changes, DNS changes, Staging/Production deployment, merge or release. Issue #42 remains OPEN/BLOCKING until the remaining host/runtime, privacy/legal, security, provider and operational evidence is complete.


## Privacy and data lifecycle dependencies — 2026-12-28

- **Client/controller + legal:** controller identity, operating jurisdiction, lawful basis per purpose, privacy notice/contact, privacy request process, retention periods, deletion/anonymization triggers, legal-hold authority, audit retention and telecom/provider terms. Reference: `docs/07-security/DATA-LIFECYCLE-AND-PRIVACY-CONTROLS.md`.
- **Owner + host:** backup frequency/expiry, off-host copy, RPO/RTO, restore rehearsal and deletion reconciliation after restore.
- **Security + engineering:** log class/access/retention policy, admin session expiry/recovery, numeric abuse limits and executable redaction/access tests.
- **Engineering + host + owner:** content-media allowlist/decoder, upload/body limits, private storage, orphan cleanup and publication-aware delivery.

These dependencies are not resolved by documentation. No durations, legal rules or host capabilities are assumed. Destructive retention/deletion automation remains blocked until its policy values and triggers are approved.


## Shared-host cross-project isolation dependency — 2026-12-28

- **Host/provider + owner:** prove Dama/Otragh OS/process identity or equivalent account-level isolation, filesystem read boundaries, database grants, cron/app entries, writable paths, backup separation and resource limits. Reference: `docs/07-security/PHASE-1-THREAT-MODEL.md` TH-13. Separate DB names/users and document roots alone are insufficient evidence if both applications execute under the same Unix/cPanel identity. If isolation is inadequate, Production requires another approved hosting boundary and owner review of any cost/scope impact.


## Exact-head Documentation Quality validation — 2026-12-28

PR #85 head `a0d023f4ad8d253e9e9da3664d109b2f0e2ef91d` completed Documentation Quality run #52278279414 / run #990 with **SUCCESS**. Job #161674028268 completed successfully; all 8 workflow steps passed, including documentation validator tests, OpenAPI 3.1 validation and repository documentation validation. This result is tied to this exact SHA and validates documentation/schema/static integrity only. It does not validate runtime backend, host capabilities or process/filesystem isolation, accessibility acceptance, SMS delivery, backup restore, Staging or Production. PR #85 remains Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING. No merge, deployment, DNS or hosting mutation occurred.


## 2026-12-29 — Superseding dependency and blocker update

| ID | Dependency / blocker | Status | Unblock evidence |
|---|---|---|---|
| DEP-042-01 | Public CMS reads for services/articles/portfolio | Implemented candidate; PR #88 Draft/open | Exact-head Web/Browser/Docs passed on 9274a45b8159268afcab156661b43775f15c7d5a; homepage/global public settings are now server-rendered from the public settings endpoint; live API origin/integration not tested |
| DEP-042-02 | Backend domain/API | Implemented candidate; PR #86 Draft/open | PHP/MySQL tests pass; live Sanctum session and host integration not verified |
| DEP-042-03 | Admin console | Implemented candidate; PR #87 Draft/open | Web/Browser/Docs pass with API mocks; live backend integration remains unverified |
| DEP-042-04 | Notification worker and deterministic dependencies | Implemented candidate; PR #89 Draft/open | Locked Composer install, audit and 77 tests/2,324 assertions pass on PHP 8.4.29 and MySQL 8.0.34; provider registry empty and guard denies all sends |
| DEP-042-05 | Admin content media pipeline | Open/blocking | Approved file byte/MIME/decoder/dimension/body limits, private storage and cleanup, malware/decoder policy, public delivery/cache, backup and host isolation evidence |
| DEP-042-06 | Legal/privacy/data lifecycle | Open/blocking | Client/legal reviewer approves lawful basis, privacy notice, consent, retention/deletion/anonymization, legal hold, processors and backup expiry |
| DEP-042-07 | Auth/session/abuse policy | Open/blocking | Exact origin topology, Sanctum cookies/CSRF/CORS, session expiry/recovery, numeric rate limits and security tests |
| DEP-042-08 | AzarOnline runtime/isolation | Open/blocking | Dama-specific Node/Passenger/SSR, cron execution, private storage/symlinks, resource limits, backup restore and Dama/Otragh process/filesystem/backup isolation evidence |
| DEP-042-09 | SMS provider activation | Open/blocking | Client-owned SMS.ir account/plan/line/credentials/template approval, verified recipients, explicit consent/legal review, provider adapter, sandbox verification and exact authorization |
| DEP-042-10 | Release operations | Open/blocking | Composer locked install now done; Staging, backup/restore, rollback, monitoring, manual G4, independent review, client acceptance and exact Production authorization remain |

No dependency is considered closed merely because a document or mock test exists. No production action is authorized by this update.
