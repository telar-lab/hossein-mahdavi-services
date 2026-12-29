# Project Control Register — HM-SERVICE-001

Repository: telar-lab/hossein-mahdavi-services
Profile: docs/project-profile.md
Central baseline: v1.0.0 — 66d6cc02784a8145c165dcae26908dd74da2dedc (Approved baseline — untagged)
Register version: 1.0.0
Assessment date: 2026-12-12
Overall result: PARTIAL — initial baseline; project execution evidence remains incomplete.

Status meanings: Not Assessed; Planned; Implemented; Verified; Exception. Implemented is not Verified. A document is not a technical enforcement control.

| Control ID | Requirement / application | Applicability | Status | Enforcement | Evidence / finding |
|---|---|---|---|---|---|
| GOV-01 | Project identity, scope, owners and source of truth | Applicable | Implemented | Manual | Project Profile and repo identity; client approver / technical owner still UNKNOWN |
| GOV-02 | Risk classification per change | Applicable | Planned | Manual | Baseline R2 recorded; current Issues/PRs need per-change risk labels |
| GOV-03 | Exact approval for R3 actions | Applicable | Implemented | Manual | AGENTS and project rules require explicit Production authorization; no R3 operation performed |
| GOV-04 | Time-bounded risk exceptions | Applicable | Not Assessed | Manual | No approved exception register/evidence yet |
| GOV-05 | Immutable central standard reference | Applicable | Implemented | Manual | Profile pins v1.0.0 SHA 66d6cc...; adoption PR evidence pending merge |
| GOV-06 | Capability profile and exclusions | Applicable | Implemented | Manual | Profile records corporate website, request intake, admin; ecommerce/AI/SaaS excluded |
| GOV-07 | Requirement-to-Issue/PR/SHA/check traceability | Applicable | Implemented | Manual | Issues #35/#36/#39/#42/#44 and PR #37/#38/#40/#43/#45 exist; end-to-end traceability incomplete |
| GOV-08 | Independent baseline / periodic conformance audit | Applicable | Planned | Manual | This is initial baseline review; independent follow-up audit not yet completed |
| DATA-01 | Data inventory, classification, ownership and lifecycle | Applicable | Planned | Manual | Request data fields documented; retention/deletion and exact data-owner duties pending |
| ARC-01 | Stable architecture decisions in ADR | Applicable | Verified | Repository / PR | ADR-0001 merged in PR #37; main SHA 1220bf...; exact-head docs CI run #48833900582 passed |
| ARC-02 | R2/R3 design and failure review | Applicable | Planned | Manual | Contract register PR #43 open; threat, failure, recovery and privacy decisions incomplete |
| DEV-01 | Issue → branch → PR for material changes | Applicable | Implemented | Manual | Current material changes use PRs; branch protection remains disabled |
| DEV-02 | Independent review proportionate to risk | Applicable | Planned | Manual | No independent human reviewer requirement enforced; review evidence to be recorded per PR |
| DEV-03 | Exact-SHA CI | Applicable | Verified (limited scope) | CI | Docs run #48833900582 on PR #37 exact head; post-merge #48964568665. Web Quality run #48950483920 on PR #45 exact head. No backend CI yet |
| DEV-04 | Secret and restricted-data handling | Applicable | Implemented | Manual | AGENTS / security docs prohibit committing secrets and private customer data; automated secret scan not evidenced |
| DEV-05 | Dependency audit and patching | Applicable | Not Assessed | CI / Unknown | No dependency audit evidence; PR #45 has no lockfile |
| QA-01 | Acceptance criteria and test plan | Applicable | Implemented | Manual | Issue #44 and PR #45 contain scope and acceptance; coverage remains limited |
| QA-02 | Critical regression coverage | Applicable | Implemented (limited) | CI | PR #45 has six source-level Node tests; not merged and not a substitute for browser/E2E/security tests |
| QA-03 | PASS / FAIL / BLOCKED / NOT RUN reported distinctly | Applicable | Implemented | Manual / CI | PR #45 body records failed, cancelled and successful runs; stale pending wording requires correction |
| QA-04 | Measurable NFRs and acceptance evidence | Applicable | Planned | Manual | UX/performance/accessibility criteria exist; rendered evidence not yet captured |
| SEC-01 | Data classification and access owner | Applicable | Planned | Manual | Personal request data and admin data identified; named owner and lifecycle policy pending |
| SEC-02 | Least privilege, MFA and access review | Applicable | Planned | Manual | Admin auth not implemented; no access review evidence |
| SEC-03 | Threat review for R2/R3 | Applicable | Planned | Manual | Security contract and threat review remain open under #42/#43 |
| SEC-04 | Vulnerability ownership and severity evidence | Applicable | Not Assessed | Manual | No security issue/triage evidence sampled |
| OPS-01 | Release tied to exact SHA/artifact | Applicable | Planned | Manual | No release/deployment evidence |
| OPS-02 | Backup and restore tested | Applicable | Planned | Absent | No live database or restore evidence |
| OPS-03 | Health, logs, alerts and runbook | Applicable | Planned | Absent | No Staging/Production operations evidence |
| OPS-04 | Incident timeline and postmortem process | Applicable | Planned | Manual | Incident owner, escalation path and postmortem process not yet established |
| OPS-05 | Operational readiness before release | Applicable | Planned | Manual | Hosting, backup, monitoring and support ownership unresolved |
| DOC-01 | Current context and handoff | Applicable | Implemented | Manual | Project handoff introduced in this adoption PR; update after merge |
| DOC-02 | Runbook owner and review date | Applicable | Planned | Manual | Operations runbook and named system owner pending |
| UX-01 | User roles, jobs and critical journeys | Applicable | Implemented | Manual | PRD / user-flow and UX documents exist; independent audit pending |
| UX-02 | IA, navigation and terminology | Applicable | Implemented | Manual | Sitemap and UX specifications exist; audit tracked by #35 |
| UX-03 | Form and record semantics | Applicable | Implemented | Manual | Form fields documented; DB/API status and preferred-contact semantics unresolved |
| UX-04 | Design tokens and reusable components | Applicable | Implemented (provisional) | Manual | Design System exists; PR #38 open; palette/font approval and contrast validation pending |
| UX-05 | Responsive behavior verified | Applicable | Planned | Manual | Responsive implementation in PR #45; browser/device QA not evidenced |
| UX-06 | Accessibility baseline verified | Applicable | Planned | Manual | Semantic/focus/reduced-motion foundation in PR #45; keyboard/screen-reader/contrast QA pending |
| UX-07 | Empty/loading/error/success/permission states | Applicable | Implemented (limited) | App / Tests | PR #45 has explicit empty states and disabled request submission; comprehensive state matrix pending |
| UX-08 | Design-to-code and visual regression review | Applicable | Not Assessed | Manual / CI | No visual QA or screenshot regression evidence |
| UX-09 | Critical UX defects resolved or approved exception | Applicable | Not Assessed | Manual | Issue #35 audit not complete |
| UX-10 | Design source/version/handoff owner | Applicable | Planned | Manual | No Figma handoff/source ownership evidence confirmed |
| DEL-01 | Scope and acceptance/change control | Applicable | Implemented | Manual | Project rules, charter, Issue #44 and backlog Issue #39; signed agreement still governs |
| DEL-02 | Customer handover and exit | Applicable | Planned | Manual | Handover/acceptance artifacts not yet evidenced |
| AI-01 | Agent scope, tool permissions and approval boundaries | Not Applicable to Phase 1 | Not Assessed | N/A | AI/agent capabilities are explicitly excluded from Phase 1; reassess only after approved scope change |
| AI-02 | AI evaluation, cost and latency controls | Not Applicable to Phase 1 | Not Assessed | N/A | No AI provider or AI feature is in the approved Phase 1 scope |
| AI-03 | Agent autonomy and human approval verification | Not Applicable to Phase 1 | Not Assessed | N/A | No autonomous agent or agent tool use is in the approved Phase 1 scope |

## Summary

- Controls recorded: 46 (43 Applicable; 3 Not Applicable to Phase 1)
- Verified: 2 (ARC-01 and DEV-03 within explicitly limited scope)
- Implemented but not fully verified: governance, UX and delivery controls as listed
- Planned / Not Assessed: material data, security, operations, design and release controls remain open
- Approved exceptions: none recorded
- Critical / High findings: no critical/high technical finding asserted by this documentation-only baseline; unresolved R2 data/security/hosting dependencies remain material blockers
- Overall audit outcome: PARTIAL

## Important limitations

1. This is a documentation and repository-metadata baseline, not a source-code, penetration, browser, runtime, hosting or Production audit.
2. DEV-03 does not mean all application layers have CI. Documentation CI is on main; Web Quality exists and passed only on the unmerged PR #45 head.
3. Branch protection is disabled (main.protected=false). Manual review/merge controls are not platform enforcement.
4. Do not mark planned controls Verified without current exact evidence.


## Current evidence addendum — 2026-12-27

This addendum updates evidence status without rewriting the historical baseline above:

- DEV / public frontend: PR #79 exact head b9ce469666ff21ff11d2f5a12a0df7a45ebc1b62 passed Web #52116953007, Browser #52116952995 and Docs #52116952994. Browser evidence artifact #17979271661. This verifies the public frontend candidate only.
- UX-05 / responsive automation: current Browser workflow passed responsive/reflow checks on the exact public head; manual device/browser and 200% zoom review remain NOT VERIFIED.
- UX-06 / accessibility automation: Chromium axe WCAG 2.2 AA and automated keyboard checks are part of the current browser suite; manual screen-reader and remaining focus/interaction review remain NOT VERIFIED.
- UX-08 / UX-09 / G4: source-derived handoff and screenshots exist, but original client screenshot comparison and explicit rendered owner/client acceptance remain open. Do not mark visual QA complete.
- SEC-01–SEC-03: request personal-data lifecycle, admin identity/authentication, session/CSRF/CORS/origin and threat review remain NOT VERIFIED / BLOCKED by Issue #42 decisions and host evidence.
- OPS-01–OPS-05: no Staging/Production, backup/restore, monitoring, rollback, incident or support evidence exists; remain Planned/Not Verified.
- DEL-02: client handover and exit acceptance remain Planned.
- Governance: Issue #33 remains OPEN; connected integration cannot independently verify branch-protection/required-check enforcement. Do not assert the current setting beyond last-known evidence.

The security specification alignment commit d92e0f3f65c95c9c29fefc1fd0e3d4edeb56dede is documentation-only and awaits exact-head CI. No control is marked Verified by this addendum unless a current artifact explicitly proves it.

## Evidence addendum — upload transport wording — 2026-12-27

The OpenAPI coverage wording that implied generic multipart upload preference has been corrected. Multipart is scoped to explicitly approved upload operations; customer request attachments remain excluded unless owner-approved and supported by verified host/private-storage evidence. A regression test protects this boundary. Documentation Quality run #52121471150 / job #161167105120 passed on commit `8a219cd914ceea5ae8cdad93f8d981737cc525be`. This is documentation-only evidence and does not verify upload security, OpenAPI schema, backend or hosting. Issue #42 remains OPEN/BLOCKING; no security or implementation control is marked Verified by this change.


## Evidence addendum — upload assumptions in decision register and DB acceptance — 2026-12-27

CON-05 stale direct-multipart preference and historical upload summaries were corrected; Database Design private-attachment acceptance is conditional on separate owner approval. Regression test added to reject stale wording and unconditional attachment acceptance. Final continuity-head CI evidence pending. No security control is newly marked Verified; Issue #42 remains OPEN/BLOCKING.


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

## 2026-12-27 — lifecycle/idempotency audit

The continuation branch adds docs/04-architecture/PHASE-1-LIFECYCLE-IDEMPOTENCY-AUDIT-2026-12-27.md, updates the API contract and test-design matrix, and refreshes handoff/status/event records. It is a documentation-only proposal. PR #83 is the parent stack; exact-head CI for this branch is pending. No implementation, merge or deployment is authorized.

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

## Transactional SMS control additions — 2026-12-27

| Control ID | Requirement / application | Applicability | Status | Enforcement | Evidence / finding |
|---|---|---|---|---|---|
| NOTIF-01 | Transactional outbox is atomic with request/status events; delivery is asynchronous | Applicable | Planned | Application + database | Architecture and test matrix defined; no runtime implementation |
| NOTIF-02 | Provider credentials and callback secrets remain server-side and least-privilege | Applicable | Planned | Secrets manager / environment + review | SMS.ir preferred target; no client key/line provisioned |
| NOTIF-03 | Provider status is verified by authenticated callback or scheduled report polling; submitted is not delivered | Applicable | Planned | Adapter + scheduled worker | SMS.ir official docs show message/pack reports; webhook not assumed |
| NOTIF-04 | Customer SMS contains only approved event copy and opaque reference; marketing is separate/excluded | Applicable | Planned | Template registry + tests | Persian template pack DG-SMS-001–007 drafted; not provider-approved |
| NOTIF-05 | Retry/resend/test-send and global pause are authorized, bounded and audited | Applicable | Planned | Admin API + audit | UX and contract acceptance criteria documented; no admin UI yet |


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


## CHG-001 — Owner-authorized transactional notifications — 2026-12-28

- **Authority:** owner-delegated product/technical decision recorded in docs/04-architecture/PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md.
- **Scope:** Phase 1 includes provider-neutral transactional customer request receipt/status SMS and restricted internal new-request alerts. Marketing/promotional/bulk, inbound SMS, SMS login/recovery, public lookup and arbitrary bulk composer remain excluded.
- **Supersedes:** earlier blanket automated-SMS exclusion in Project Rules v1.0.0 and the 2026-12-25 homepage-baseline scope statement. Project Rules v1.1.0 and the PR #79 homepage-baseline amendment now reflect the later decision.
- **Commercial:** recorded 30,000,000 toman and 18–28 working-day baseline retained; no additional fee or unchanged schedule promise is authorized. Provider charges remain separate; reforecast pending host/provider/legal evidence.
- **Blocking controls:** client-owned provider account/line/plan/credentials/templates; privacy/lawful basis/retention; verified host, worker, secret storage, backups, monitoring and rollback. Issue #42 remains OPEN/BLOCKING.
- **Acceptance:** durable request unaffected by SMS failure; atomic outbox; deduplication; allowlisted events/verified recipients; minimal approved templates; auditable bounded retries; pause/fallback; authorized test sends only.
- **Current disposition:** documentation/governance alignment only. No provider purchase, runtime backend/worker, live SMS, merge, deployment, DNS or billing change.


## Main branch protection — confirmed disabled — 2026-12-28

- **Observed:** GitHub branch resource for `main` reports `protected=false`, `protection.enabled=false`, required status checks `enforcement_level=off`, empty contexts/checks.
- **Observed:** repository rulesets return `[]`.
- **Access limitation:** direct branch-protection endpoint returns 403 to the connected integration; no repository settings were changed.
- **Risk:** green PR CI is not enforced against direct pushes or merge while main is unprotected.
- **Control owner/action:** repository owner/admin must configure PR-only integration, force-push/deletion restrictions, review policy and exact observed required checks, then read back the result. Issue #33 remains OPEN.
- **Boundary:** no paid-plan upgrade, repository visibility change, setting mutation, merge or deployment was performed. PR #79/#85 remain Draft/open/unmerged.

## Owner-confirmed hosting and deferred domain decision — 2026-12-28

**Owner confirmation:** Dama Gostar uses the exact same AzarOnline cPanel hosting account/server as Otragh. This is a confirmed infrastructure fact, not merely an intended provider direction. The non-secret capabilities and constraints recorded in the Otragh cPanel dossier are the transferable baseline for this shared host; this does not authorize reuse of Otragh application resources or secrets.

**Transferable host baseline from the shared server dossier:** cPanel 136.0.28; PHP 8.4 with Laravel-required extensions; MySQL 8.0.34; no usable Terminal/SSH; cPanel Application Manager, Cron Jobs, Git Version Control, File Manager and dashboard deployment controls; cron minimum interval one minute; PHP memory limit 128 MB; AutoSSL and custom document roots; full/partial cPanel backups; HTTPS GitHub clone works while outbound SSH port 22 is blocked. Composer and frontend compilation must run in CI, not on the host. Do not assume a persistent worker. Off-host backup retention/restore target is not approved.

**Still unverified on this shared host:** Node.js runtime availability/version, Passenger support and version, and whether this account can run Next.js SSR/standalone persistently with the required routing. cPanel Application Manager alone is not proof of working Next.js SSR. These checks remain a Gate 0 deployment-architecture dependency; do not silently change the approved Next.js + Laravel architecture.

**Resource isolation:** Dama must use its own domain when purchased, DNS records, document root/app paths, database and DB user, environment variables/secrets, deployment branch/configuration and production data. Never reuse Otragh's domain, database identifiers, credentials, repository paths, deploy configuration or data. The shared server does not mean shared application state.

**Domain decision:** The owner explicitly deferred purchasing the Dama Gostar domain until the final release/launch stage. Domain purchase, DNS mapping, final canonical origin, SSL hostname binding and production callback/origin values are therefore NOT current development blockers. Keep them as a final-release checklist. Continue implementation planning and non-domain-dependent work now; use local/CI environments and temporary non-production test origins where appropriate. Do not invent or reserve a domain.

**Execution boundary:** This correction does not itself verify the live cPanel account during this session, establish Node/Passenger capability, provision a Dama database/app, authorize credential changes, DNS changes, Staging/Production deployment, merge or release. Issue #42 remains OPEN/BLOCKING until the remaining host/runtime, privacy/legal, security, provider and operational evidence is complete.


## Data lifecycle and privacy controls — 2026-12-28

- Added `docs/07-security/DATA-LIFECYCLE-AND-PRIVACY-CONTROLS.md` as the Phase 1 data inventory, classification, purpose/access boundary, retention/deletion matrix, legal-hold, backup/restore consistency and controller/legal evidence register.
- Added PRIV-001–PRIV-011 to the API Contract Test Matrix for DTO minimization, transactional-only messaging, deletion/anonymization, legal hold, retention automation, backup restore, notification lifecycle, log redaction, admin revocation, media cleanup and privacy requests.
- This is design and test planning only. No lawful basis, jurisdiction, privacy notice, retention duration, legal-hold authority, RPO/RTO or incident deadline was invented. No destructive deletion/retention scheduler or runtime control was implemented.
- Issue #42 remains OPEN/BLOCKING. The exact-head Documentation Quality workflow must validate the updated branch before these documents are treated as CI-validated.


## Phase 1 threat model — 2026-12-28

- Added `docs/07-security/PHASE-1-THREAT-MODEL.md`, a preliminary STRIDE-oriented threat register covering 18 threats across public intake, admin auth/authorization, PII, XSS, media, redirects, idempotency, SMS/provider, shared-host isolation, CI/supply chain, backups and runtime availability.
- The key newly explicit risk is shared cPanel cross-project lateral access: separate DB names/users and document roots do not prove process/filesystem isolation if apps share a Unix/cPanel identity. Provider evidence is required before Production; if inadequate, another approved hosting boundary is required.
- This is design assessment only, not a penetration test or runtime proof. Issue #42 remains OPEN/BLOCKING.


## Exact-head privacy/threat-model validation — 2026-12-28

- PR #85 head `9e8cb337e4de1508dcea84a876a4f416e6784e85`; Documentation Quality #52277946663 / run #986 / job #161670773689: SUCCESS.
- 66 documentation tests passed, including new privacy inventory/lifecycle and 18-item threat-register checks. OpenAPI 3.1 validation returned OK; repository documentation validation passed (required files, UTF-8 and local links).
- Evidence is documentation/OpenAPI/static-test only; no runtime backend, host isolation, penetration test, Node/Passenger, SMS, backup restore, Staging or Production behavior is verified.
- Issue #42 remains OPEN/BLOCKING; no merge or deployment was performed.


## Exact-head Documentation Quality validation — 2026-12-28

PR #85 head `a0d023f4ad8d253e9e9da3664d109b2f0e2ef91d` completed Documentation Quality run #52278279414 / run #990 with **SUCCESS**. Job #161674028268 completed successfully; all 8 workflow steps passed, including documentation validator tests, OpenAPI 3.1 validation and repository documentation validation. This result is tied to this exact SHA and validates documentation/schema/static integrity only. It does not validate runtime backend, host capabilities or process/filesystem isolation, accessibility acceptance, SMS delivery, backup restore, Staging or Production. PR #85 remains Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING. No merge, deployment, DNS or hosting mutation occurred.


## 2026-12-29 — Current evidence reassessment

| Control | Updated status | Evidence / remaining limitation |
|---|---|---|
| DEV-03 Exact-SHA CI | Verified (candidate branches) | PR #79 Web/Browser/Docs; PR #86 PHP/MySQL/Docs; PR #87 Web/Browser/Docs; PR #88 Web/Browser/Docs on earlier code head; PR #89 PHP/MySQL/Docs. All remain unmerged. |
| DEV-05 Dependency integrity | Verified (candidate branches) | PR #79 npm lockfile and dependency audit; PR #88 dependency audit; PR #89 Composer lock committed, composer install and composer audit --locked with no advisories. |
| QA-02 Critical regression coverage | Verified (automated candidate coverage) | Backend 77 tests / 2,324 assertions on PHP 8.4.29 and MySQL 8.0.34 for PR #89; browser suites on #79/#87/#88. Live integration and manual G4 remain open. |
| SEC-01 Data lifecycle | Partial | Privacy register inventories data and unresolved lawful basis, retention, encryption, consent and deletion decisions. |
| SEC-02 Admin auth/session | Partial | Backend/admin auth candidate and tests exist; actual origin, Sanctum cookies, CSRF/CORS, session expiry/recovery and numeric limits remain unverified. |
| SEC-03 Threat review | Partial | Threat model and private media/host registers exist; mitigations, independent review and host evidence remain incomplete. |
| OPS-01 Release provenance | Partial | Exact-head CI and lockfile evidence exist; no Staging/Production release candidate, approval or deployment. |
| OPS-02 Backup/restore | Planned / blocked | cPanel backup capability is recorded; Dama restore and integrity test not performed. |
| OPS-03 Monitoring/runbook | Planned / blocked | Host/runtime and operational telemetry not verified; support/incident owner remains unconfirmed. |
| OPS-05 Operational readiness | Blocked | Node/Passenger/SSR, cron execution, private storage, Dama/Otragh isolation, backup restore and Staging remain unverified. |

Overall project conformance remains PARTIAL. A successful CI workflow or documentation artifact does not close an operational/security control unless the control itself is tested and evidenced.
