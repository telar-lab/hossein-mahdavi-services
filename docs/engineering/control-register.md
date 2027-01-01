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
| DEV-03 | Exact-SHA CI | Applicable | Verified (limited scope) | CI | Docs run #48833900582 on PR #37 exact head; post-merge #48964568665. Web Quality run #48950483920 on PR #45 exact head. PR #61 routes docs CI to the private MSI runner and passed exact-head run #50778117306; PR open/unmerged. No backend CI yet |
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
5. Self-hosted documentation CI routing exists only on the open PR #61 branch at this time; `main` still uses GitHub-hosted `ubuntu-24.04`, and Mac UTM runner parity is not yet evidenced.

## Central System and UX design-gate recheck — 2026-12-14

- Central approved baseline pinned in Project Profile: v1.0.0 SHA `66d6cc02784a8145c165dcae26908dd74da2dedc`. Central PR #27 remains Draft; local design Skills are a provisional project pilot, not a released central Skill set.
- UX-01/UX-02: working audience/task matrix, IA and critical/future journeys reconciled in `docs/02-ux/UX-FOUNDATION-AND-DESIGN-GATE-RECONCILIATION.md`; hypotheses and unknowns remain explicitly gated.
- UX-03: request/admin workflows remain future/design-only until API, privacy, auth, data and security contracts are approved.
- UX-04: brand-aligned token direction exists, but final token/system handoff and rendered contrast evidence remain open.
- UX-05/UX-06: responsive, keyboard, screen-reader, zoom/reflow and accessibility evidence for current exact head NOT VERIFIED.
- UX-07: required UI states are specified in the UX foundation and existing UX specs; rendered implementation/state verification NOT RUN.
- UX-08: design-to-code review against an accepted final design source NOT COMPARABLE / BLOCKED while G4 is open.
- UX-09: no Critical/High defect exception requested; final owner/independent review remains pending.
- UX-10: design sources and versions are inventoried, but accepted visual direction and final handoff ownership/approval remain open.
- G4 remains BLOCKED. No further material UI implementation is authorized until accepted design handoff. Exact-head CI failures before steps remain BLOCKED/NOT VERIFIED, not PASS.


## Production publication and dependency reconciliation — 2026-12-25

- Current article candidate: PR #79, branch `feature/79-original-blog-library`, exact docs-synchronized head before this reconciliation `9ee713d15bcce3a4b5b1643020a260853fb7193d`.
- Direct PR ancestry: #45 (frontend foundation) → #48 (public UX) → #63 (hosted-only CI) → #77 (SEO/origin integration) → #78 (fail-closed detail routes) → #79 (eight original Persian articles).
- Exact-head GitHub Actions on PR #79 head: Web #51831493729 SUCCESS; Documentation #51831493618 SUCCESS; Browser #51831493637 SUCCESS (29 passed / 4 expected skips). Exact Preview deployment `dpl_DTyBx5WxcUo1WNj7TYDLjZQHqxXx` READY for SHA `9ee713d15bcce3a4b5b1643020a260853fb7193d`.
- PR #63, #77, #78 and #79 latest observed exact heads pass all three project workflows. PR #45 and #48 current observed heads have failed workflows with `steps=null` and unavailable job logs; no test execution is evidenced on those heads. The precise underlying failure cause is not established. Do not report these as application-test failures or PASS.
- Main is `a03d92bcb0641ef04a9918cb415603df199d483a`; it is four commits ahead of the common base `7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe`. The five changed paths were reviewed: retain the PR #79 branch's hosted-only Docs workflow, truthful About placeholder, expanded editorial regression tests and later event log; restore this register from the complete main version and retain the UX addendum below.
- PR #79 is still Draft/open/unmerged. No default-branch merge or Production promotion is claimed. No independent formal review is recorded for PR #45, #63, #77, #78 or #79; PR #48 has comments but no formal review. Main branch protection was last observed disabled (`protected=false`).
- Vercel project `hossein-mahdavi-services` currently reports `live=false`. The exact PR #79 Preview is READY and SSO-protected. The latest main Production-target deployment `dpl_GS5X7H3jAUSEMJqSJYDDiknURnzw` failed at SHA `a03d92bcb0641ef04a9918cb415603df199d483a` with `missing_root_layout` and unresolved imports in `src/app/about/page.tsx`. The public Vercel alias `hossein-mahdavi-services.vercel.app` still maps to the older READY deployment `dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ` from feature branch `feat/44-phase1-application-foundation`, SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a`.
- Vercel project environment lookup returned no environment variables and no hidden Production variables. Article indexing requires `PUBLIC_INDEXING_ENABLED=true` in Production and a valid HTTPS `NEXT_PUBLIC_SITE_URL`; neither is currently configured in the project.
- Target hosting remains AzarOnline cPanel. The purchased plan/runtime, domain ownership/DNS, staging, backup/restore, rollback and operational handoff evidence are not verified. Do not treat the Vercel Preview as Staging or Production.
- Article content is static, typed and code-managed. CMS/admin publication, database persistence and media management remain outside this increment and gated by Issue #42. This does not block the eight static educational articles themselves, but it does block claiming CMS capability or full Phase 1 completion.
- Release remains BLOCKED until mainline integration is reconciled, exact-head checks and independent review are complete, the authorized Production target and origin/indexing configuration are verified, and the required staging/rollback/release evidence and explicit Production authorization are recorded.

## Current exact-head control recheck — 2026-12-25

- DEV-01: material changes are traceable through the consolidated PR chain #45 → #48 → #63 → #77 → #78 → #79; PR #79 targets main and preserves the earlier ancestry.
- DEV-02: independent human review remains OPEN; no formal review is recorded for the consolidated PR.
- DEV-03: exact-head CI is VERIFIED for PR #79 SHA `b215275c22d69cf217b081a06bad1e0d777dea3d`: Web #51839755488, Docs #51839755405, Browser #51839755431 all SUCCESS on GitHub-hosted workflows.
- QA-04: browser evidence is VERIFIED for the recorded matrix and automated Chromium axe WCAG 2.2 AA; manual screen-reader, 200% zoom and client acceptance remain NOT VERIFIED.
- GOV-03 / OPS-01: Production authorization, authorized target, Staging, backup/restore, rollback and operational handoff remain OPEN. No Production action has been performed.
- SEO/content: technical source review and automated route checks exist; named human technical reviewer and explicit publication approval are NOT RECORDED.
- DEV-01 integration candidate is mergeable against main, but this does not replace independent review or authorize merge.


## Editorial governance controls — 2026-12-25

| Control ID | Requirement / application | Applicability | Status | Enforcement | Evidence / finding |
|---|---|---|---|---|---|
| EDT-01 | Content domain boundary: core Dama Gostar building-mechanical services vs adjacent education vs unconfirmed services | Applicable | Implemented | Manual / document review | Editorial Governance v1.0.0; excludes Sania Elevator/vertical transport and unsupported industrial/process HVAC |
| EDT-02 | Risk tier and qualified technical review for L2/L3 content | Applicable | Planned | Manual | Eight-article review register classifies all eight as L2; qualified reviewer and competence evidence not recorded |
| EDT-03 | Exact-version editorial and owner publication approval | Applicable | Planned | Manual | No exact-version approval record exists; do not infer approval from CI or Preview |
| EDT-04 | Source jurisdiction and applicable Iranian regulatory edition | Applicable | Planned | Manual | DOE/EPA/GSA are explanatory foreign sources; Mبحث ۱۴/۱۷/۱۹ references require qualified local applicability review before compliance claims |


## Vercel deployment approval control — 2026-12-26

| Control ID | Requirement / application | Applicability | Status | Enforcement | Evidence / finding |
|---|---|---|---|---|---|
| GOV-09 | Explicit owner approval for every new Vercel Preview/Production deployment and deployment-affecting Git push | Applicable | Implemented (manual policy) | Root instructions + release policy | Effective 2026-12-26; read-only inspection is allowed; pushes to connected branches require verified suppression or separate approval |
| OPS-06 | Automatic Preview deployment suppression on the connected Dama Gostar Vercel project | Applicable | Implemented — platform read-back unavailable | Vercel project setting / manual | Owner authorized the setting change; update API accepted previewDeploymentsDisabled=true; read endpoint omits the field, so independent verification remains OPEN |

No deployment was created as part of this control change. This addendum does not authorize a future deployment, alias/DNS change, merge or Production release. Overall project control outcome remains PARTIAL.


## Exact-head source/render evidence — code SHA 76c26bb — 2026-12-26

- Web Quality #51934247522 SUCCESS — 45/45 source tests, 0 high-threshold dependency vulnerabilities, ESLint, TypeScript and Next.js production build with 19 routes.
- Browser Quality #51934247526 SUCCESS — 29 passed / 4 expected skips; Chromium axe WCAG 2.2 AA; Firefox/WebKit route and responsive reflow checks.
- Documentation Quality #51934247533 SUCCESS.
- Artifact #17906562274 — 21 screenshots: Home, Services, About, Portfolio, Blog, Contact and preventive-maintenance article at 360px, 768px and 1440px.
- The previous exact-head contrast failure at SHA 042840eb was 2.91:1 for the new educational CTA on a dark section; corrected at 76c26bb to #dbe8f0, and the corrected browser run passed.
- Issue #80 implementation acceptance is met on this code SHA; public service-scope correction and regression tests are included. Keep PR #79 Draft/unmerged.
- No Vercel deployment exists for the new code SHA in the read-only deployment history. PR #79 remains Draft/unmerged. G4 manual acceptance remains open.


## Final scope/accessibility refinement — code SHA 028c7d7 — 2026-12-26

- Header subtitle, Services eyebrow and Twitter metadata now consistently use the approved cooling/heating and related building-mechanical-systems wording.
- Brand-link aria-label includes the visible subtitle; axe no longer reports label-content-name-mismatch.
- Exact-head Web #51935746570 SUCCESS — 46/46 source tests, zero high-threshold dependency vulnerabilities, ESLint, TypeScript, Next.js build (19 routes).
- Browser #51935746584 SUCCESS — 29 passed / 4 expected skips; Chromium axe WCAG 2.2 AA; Firefox/WebKit route/reflow.
- Documentation Quality #51935746588 SUCCESS.
- Screenshot artifact #17907196884 — 21 screenshots at 360/768/1440.
- Issue #80 is closed after acceptance. PR #79 remains Draft/unmerged. No Vercel deployment, merge, alias/DNS change or Production release occurred.


## Current control evidence reconciliation — 2026-12-27

This checkpoint supersedes older control statuses and runner descriptions above where they conflict with the current project state. The earlier assessment remains historical baseline evidence, not the current control state.

| Control | Current status | Evidence / remaining gap |
|---|---|---|
| DEV-01 — requirement/PR/SHA/check traceability | Implemented; current candidate identified | PR #79 head `72d18c3696c89d3d89ba1743a7f401f577ed1827`; current exact-head Web #51936153061, Browser #51936153012, Docs #51936153069 all SUCCESS. |
| DEV-02 — independent human review | OPEN | No formal independent review recorded for PR #79. |
| DEV-03 — hosted CI | Verified for current candidate | All three exact-head workflows passed on GitHub-hosted `ubuntu-24.04`; no self-hosted runner. |
| GOV-03 — explicit release authorization | Implemented as process; no release authorized | No merge/Production action performed. |
| GOV-branch — main protection | OPEN / owner-admin action | Issue #33 remains open; protection enabled/read-back not verified. |
| UX-05 — responsive verification | Automated evidence current; manual completion partial | Artifact #17907287290: 21 screenshots at 360/768/1440; manual 200% zoom/reflow remains open. |
| UX-06 — accessibility | Partial / IN PROGRESS | Automated Browser/axe checks pass; manual screen-reader and remaining keyboard/focus review open. |
| UX-08/UX-09 — design-to-code and critical UX review | Partial / IN PROGRESS | Home and Services desktop screenshots sampled; original customer screenshot unavailable; remaining route/state review and explicit visual acceptance open. |
| EDT-02/EDT-03 — technical/editorial approval | OPEN | Eight articles remain L2 / Pending Technical Review; no qualified reviewer or exact-version publication approval recorded. |
| API/DB/Privacy/Security — Issue #42 | OPEN / BLOCKING | No backend, migrations, authentication, request persistence or private uploads authorized. |
| OPS/Release — hosting, staging, backup/restore, rollback | OPEN | No verified hosting capability, Staging, backup/restore or Production release evidence. |

Current overall result remains PARTIAL. Passing automated CI is not equivalent to manual UX/accessibility acceptance, independent review, editorial approval, branch protection, hosting readiness or Production authorization.


## Automated exact-head evidence refresh — 2026-12-27

| Control | Current status | Evidence / remaining gap |
|---|---|---|
| DEV-03 — hosted CI | Verified for candidate SHA `7192f44b0d90ad13d13c9e5fcdff3b7be57ea48a` | Web #52011375856, Browser #52011375913 and Docs #52011375984 all SUCCESS on GitHub-hosted `ubuntu-24.04`. Browser: 29 passed / 4 expected skips; axe WCAG 2.2 AA Chromium and responsive reflow Chromium/Firefox/WebKit. |
| UX-05 — responsive verification | Automated evidence current; manual incomplete | Artifact #17937295095; manual 200% zoom/reflow remains open. |
| UX-06 — accessibility | Partial / IN PROGRESS | Automated axe passes; manual screen-reader and remaining keyboard/focus review remain open. |
| UX-08/UX-09 — design-to-code and critical UX | Partial / IN PROGRESS | Original client screenshot unavailable; remaining route/state review and explicit visual acceptance open. |

Overall remains PARTIAL. Passing exact-head automation is not manual G4 acceptance, independent review, editorial approval, branch protection, hosting readiness or Production authorization.


## Evidence addendum — 2026-12-29

This addendum supersedes only the dated evidence notes above; it does not mark unverified controls complete.

- DEV-03 / QA-02: PR #86 exact head e800ab0df305a25a7839db4c6ffe3127f2d990db passed Backend Quality #52474554763 and Documentation Quality #52474554716; 67 tests / 2,272 assertions passed on PHP 8.4 against SQLite and MySQL 8.0 CI. PR #87 exact head 7059fb4957698794d206f7bc43979c7008f5d0ea passed Web #52474067539, Browser #52474067510 and Docs #52474067645; 52 source tests, 59 browser tests passed / 4 expected skips.
- DEV-02: independent review remains not evidenced. Open Draft PR status is not a review approval.
- UX-05 / UX-06: automated cross-browser/axe evidence is available on PR #87; manual screen-reader, 200% zoom/reflow, contrast and G4 owner/client acceptance remain not verified.
- SEC-01 / SEC-03 / OPS-02 / OPS-03 / OPS-05: remain open for lawful basis/privacy/retention, rate limits/session recovery, shared-host process/filesystem isolation, private media, worker/provider, backup/restore, monitoring, Staging and rollback.
- PR #88 adds server-side CMS integration behind PUBLIC_CMS_CONTENT_ENABLED=false. Its exact-head CI is pending; no new control is marked Verified. Editorial review remains a content governance gate and is not yet enforced by a dedicated CMS approval record.

Overall conformance remains PARTIAL. No Production readiness claim is made.


## Exact-head control recheck — 2026-12-29

- DEV-03 / QA-02: PR #86 prior exact head 94ebab61090fb8c54d2dabe3d895726b064134be passed 68 tests / 2,277 assertions on PHP 8.4.29 and MySQL 8.0.46, including read-boundary HTML sanitization regression. Current synchronized PR #86 head e060a1ded5363154f65425bb74b0a9e9c377cbc3 has PHP 8.4 SUCCESS and MySQL 8 integration running; do not mark current head fully Verified yet.
- PR #87 current head c93f36ac1c4b08940fd1365947953bffda6f407e: Web and Docs SUCCESS; Browser running. PR #88 current head 39c735be31492f590dd38accc106ff2c63f3bfc0: exact-head checks pending. Earlier PR #88 head a72299209e662d3b649f3b6129297886bf3baf6b passed Web Quality (59 tests, zero dependency vulnerabilities, lint/typecheck/build) and Docs; Browser was cancelled after subsequent synchronization.
- SEC-01/SEC-03/OPS-02/OPS-03/OPS-05 remain open for lawful basis/privacy/retention, numeric abuse limits/session recovery, shared-host process/filesystem isolation, private media, worker/provider, backup/restore, monitoring, Staging and rollback.
- Notification provider is unselected; API provider fields are nullable and Admin UI displays «انتخاب نشده». SMS.ir is a preferred candidate only. No account/line/credentials/approved template or live delivery.
- Content governance remains open: eight L2 articles are Pending Technical Review and CMS schema has no independent qualified-review approval record. PUBLIC_CMS_CONTENT_ENABLED remains false.
- Company Skills v2 PR #42 contains 50 Skills but remains Draft; Issue #54 Level C and specialist/owner approvals remain open. Project adoption remains pinned to the nine-skill pilot.

Overall conformance remains PARTIAL. No Production readiness claim is made.


## Final code-head evidence — 2026-12-29

- DEV-03 / QA-02: PR #86 head a7c0466e6f847b1041734198e624dcc8d822da14 passed PHP 8.4.29 and MySQL 8.0.46 with 68 tests / 2,278 assertions; Documentation Integrity passed.
- UX-05 / UX-06: PR #87 head c93f36ac1c4b08940fd1365947953bffda6f407e passed Web (53 tests), Browser (59 passed / 4 expected skips) and Docs. PR #88 code head 67211d314cb6bc01f8b6dbae80ccb282223fb7e7 passed Web (61 tests), Browser (59 passed / 4 expected skips) and Docs; Chromium axe WCAG 2.2 AA passed.
- PR #88 documentation-only head 7c0851ff1a3d0dbe5ef2f1ed2250d83b40a6b20a passed Web, Browser and Documentation Integrity. No product code changed after the verified code head.
- SEC-01/SEC-03/OPS-02/OPS-03/OPS-05 remain OPEN for lawful basis/privacy/retention, numeric abuse limits/session recovery, shared-host process/filesystem isolation, private media, worker/provider, backup/restore, monitoring, Staging and rollback.
- CMS publication governance remains OPEN: eight L2 articles are Pending Technical Review and the CMS schema does not enforce a separate qualified-review approval record. PUBLIC_CMS_CONTENT_ENABLED remains false.
- Company Skills v2 PR #42 remains Draft with 50 Skills; Issue #54 Level C, specialist review and owner approval remain outstanding. Dama's nine-skill pilot remains pinned.

Overall conformance remains PARTIAL. No Production readiness claim is made.


## Worker and hosting controls — 2026-12-29

- PR #89 code head 50da136c9b332c7ebdb4f32ed864db071447c8e5 passed PHP 8.4.29 and MySQL 8.0.34 with 75 tests / 2,313 assertions each; Docs passed on docs-only head 45c5760a7f3c92bf13cb50cda3ec7474e4f781b5.
- Worker is fail-closed: empty provider registry, default deny-all delivery guard, idempotency requirement, approved event/template mapping and verified connection. No real provider or schedule.
- Privacy register identifies plaintext-at-application-level service-request identity/contact columns; field-level encryption and DB-at-rest encryption remain unverified.
- Host capability register records PHP 8.4/MySQL 8.0.34/cPanel 136.0.28, 128 MB memory, no usable SSH/Terminal, Git HTTPS, File Manager, backups and one-minute cron minimum. Dama-specific cron, SSR, private storage, upload limits, restore and Otragh isolation remain unverified.
- Private media remains unavailable until private path, scan, processing, publication, retention and restore gates pass.

SEC/PRIV/OPS controls remain PARTIAL. No release readiness claim is made.


## Admin request workflow — 2026-12-30

- ADM-REQ-01: request list search/status/service/date filters and pagination follow the API allowlist; created_to is an exclusive API boundary while the UI presents inclusive end dates.
- ADM-REQ-02: detail/history remain authenticated admin-only and private/no-store.
- ADM-REQ-03: event notes are scoped to one append-only history event; general admin notes remain excluded.
- ADM-REQ-04: status options mirror the current transition policy; server 409 remains authoritative and forces a data refresh.
- PR #110 exact-head CI pending. PR #86 backend remains unmerged; fixtures do not prove integration.


## Current control recheck — 2026-12-31

- QA/CI: Browser and Documentation pass on PR #110 exact SHA `e78a2cf21cbb3192fdf4f5925c27103fa2e2e862`; Web remains FAIL at `react-hooks/set-state-in-effect` in dashboard page. Typecheck/build skipped; no green full CI gate.
- DEPENDENCY: npm audit reports MODERATE minimatch GHSA-p9q2-3w37-w9wr; remediation pending.
- UX regression: automated viewport suite and Browser Quality pass do not equal owner-device acceptance. #104 remains open pending iPhone 13 Pro browser/orientation/viewport/screenshot.
- ADMIN: #109/#111 remain open; mocked API E2E is not live backend integration.
- PRIV/SEC/OPS: #42 remains OPEN/BLOCKING for privacy/retention, host SSR, Dama/Otragh isolation, private media, worker/provider, backup/restore, Staging, manual G4 and release approval.
- CONTENT: #108 remains open; eight L2 articles remain non-public pending revision-bound qualified technical review and editorial approval.
- Overall conformance remains PARTIAL. No merge or Production readiness claim.


## P0 quality and dependency candidate — 2026-12-31

- Current pushed PR #110 head `4e2d32d1da4d9693e1ad59e0453392537f95b293`: Docs #52853803641 PASS; Browser #52853803582 PASS; Web #52853803606 FAIL at dashboard effect lint. Typecheck/build did not run.
- Detached candidate `aa4d868f022768d6c1b5e6f2426bc92e3810b3d0` separates initial asynchronous dashboard loading from the effect's synchronous call path and adds request-version guards; no rule suppression is introduced.
- Dependency candidate pins nested minimatch 11.0.31, @isaacs/nonrecursive-glob-match 1.1.14 and brace-expansion 5.1.6; root minimatch 3.1.5 remains unchanged. This covers the identified current advisory ranges, but npm audit must verify the full tree after exact-SHA CI.
- Candidate is not pushed or CI-verified. DEV-05 remains pending exact-head audit/lint/typecheck/build. No acceptance or merge.


## Candidate lockfile correction — 2026-12-31

A final readback found that the previous detached docs synchronization tree had retained the earlier brace-expansion 5.1.4 entry despite the prior lock-correction commit in its parent chain. This has now been corrected in the new detached candidate `d3f11774b081063e713fcb88f1d38357f0b229aa`: minimatch 11.0.31 requires `@isaacs/nonrecursive-glob-match@^1.1.14` and `brace-expansion@^5.1.6`; the lockfile now pins matcher 1.1.14 and brace-expansion 5.1.6 with matching registry integrity values. Root minimatch 3.1.5 remains unchanged. The regression test now asserts both exact versions and dependency ranges. JSON/static readback confirms the candidate tree; npm ci/audit and all CI remain NOT RUN.


## Authoritative exact-head validation — 2026-12-31

- Exact pushed branch and PR #110 head: `ded84461c3d0f2b1a645a56f995b93f4c7d13553`.
- Web Quality #52858085613: SUCCESS — `npm audit --audit-level=high` found 0 vulnerabilities; 66/66 source-level tests passed; ESLint passed; TypeScript passed; Next.js production build passed.
- Browser Quality #52858085596: SUCCESS — 108 Playwright tests across Chromium, Firefox and WebKit; 104 passed, 4 expected skips, 0 failed. Chromium axe WCAG 2.2 AA passed; Firefox/WebKit axe cases were expected skips.
- Documentation Quality #52858085565: SUCCESS — 7 Python documentation/policy tests passed; required-file, UTF-8 and local-link validation passed.
- Browser evidence artifact #18285182229 (`dama-gostar-browser-evidence`) is attached to this exact SHA. It contains 18 public screenshots (About, Blog, Contact, Home, Portfolio, Services at 1440/768/360 widths); no trace files or admin screenshots. The inspected Home, Services and Contact captures show coherent RTL responsive layout. Services intentionally remains in a prepared/pending-content state; proposed service content is not public until owner/client approval.
- Non-blocking maintenance warnings: Node 20 action deprecation notices, runtime/dependency deprecations (`punycode`, `url.parse()`) and one npm cache reservation race. None failed CI.
- PR #110 remains OPEN/DRAFT/UNMERGED; Sprint #94 remains OPEN/NOT ACCEPTED. #109 is not accepted without live Laravel/MySQL/Sanctum integration and persistence evidence. #111/#112 still require manual rendered/accessibility/content review and owner/client G4. No merge or deployment.
### Control update
- Dashboard initial-load lint blocker: RESOLVED on the exact tested SHA; no rule suppression or weakening.
- Nested dependency advisory remediation: VALIDATED on the exact tested SHA; npm audit reports 0 vulnerabilities and the lockfile regression assertions passed within the source suite.
- Browser evidence: automated suite passed, but manual accessibility, 200% zoom, assistive-technology and owner/client G4 controls remain OPEN.
- Live integration: NOT PROVEN by intercepted browser fixtures; Laravel/MySQL/Sanctum and persisted state evidence remain required.
- Release/operations: #42 remains P0 BLOCKING; no Preview was found for this SHA and no Production activation occurred.



## Execution protocol adoption and current evidence — 2027-01-01

- Owner authorization now covers ordinary engineering and all non-Production branch/PR, CI, Preview and eligible Staging actions when the technical agent judges them correct and compliant. Explicit owner approval remains mandatory for Production-branch merge and Production release after successful Staging validation, defect closure, independent review and final product acceptance.
- Project Rules, Development Workflow and Vercel Deployment Policy were updated to supersede the 2026-12-26 per-SHA pre-Production push/Preview approval restriction.
- PR #110 branch current head at the governance update: `d571b868f1595895c9dc84893b258a43c60b21a5`; PR remains OPEN/DRAFT/UNMERGED and Sprint #94 remains OPEN/NOT ACCEPTED.
- New admin request-list stale-response guard and Playwright regression are included. Exact-head CI has not been observed for the new candidate chain; prior green checks belong to earlier SHA `ded84461c3d0f2b1a645a56f995b93f4c7d13553` only.
- No local test, Staging or live Laravel/MySQL/Sanctum integration result is claimed. Do not accept #109/#110 or close Sprint #94 until current exact-head CI, independent review, manual UX/accessibility and live integration evidence are complete.
- Execution path follows M0–M7: baseline/governance; frontend acceptance; backend contract/reproducibility; CMS/content; live integration; security/operations; isolated Staging and final acceptance; Production only after explicit owner approval.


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
