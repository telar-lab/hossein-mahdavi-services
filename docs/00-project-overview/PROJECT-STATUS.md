# Project Status and Baseline

**Version:** 2.8.0  
**Status:** Main contains documentation and verified Documentation CI; public frontend remains in open Draft PRs #45/#48; application CI is being re-enabled on private runners; G4 and Issue #42 remain blockers  
**Last reviewed:** 2026-12-24  
**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otragh Lab



> **Live-evidence note — 2026-12-24:** This document previously contained dated snapshots that predate the current implementation branches and CI recovery. Read the current-state checkpoint in Section 14 first. Historical statements in Sections 6, 7, 11 and 12 are not live repository state and are superseded where they conflict with Section 14.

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

## 14. Current repository, implementation and release checkpoint — 2026-12-24

### 14.1 Main and CI

- Current `main`: `a03d92bcb0641ef04a9918cb415603df199d483a`.
- Main remains documentation-first; it does not contain the Next.js application source.
- PR #61 merged to main at the current SHA. Documentation Quality exact-head run #50778828916 passed on MSI WSL runner ID 21. Main's Documentation quality workflow now targets `self-hosted`, `linux-ci`, `hossein-mahdavi-services`. A post-merge run was not returned in the latest check.
- The Vercel check failure on PR #61 was a separate team-membership/deployment-access error, not a Documentation Quality failure. No Vercel settings or deployment were changed.
- Main branch-protection details could not be read through the connected GitHub integration (403). The last recorded observation on 2026-12-12 was `protected=false`; current enforcement is NOT VERIFIED. Continue manual PR, review and exact-SHA gates.

### 14.2 Frontend branches and evidence

| Item | Current state | Evidence / boundary |
|---|---|---|
| PR #45 — application foundation | Draft/open/unmerged; head `863a42e79ab88b879759bb9e8ba09314cf3de989`; base `7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe`; 4 commits behind current main | Contains Next.js source, `package-lock.json`, Web/Browser workflows and source tests. Exact-head Web #49017972479, Browser #49017972514 and Docs #49017972486 all failed before executable steps; jobs report `steps=null`. NOT VERIFIED, not app test failures or PASS. |
| PR #48 — premium public UX | Draft/open/unmerged; head `92b0a9fe5dc2e72c7080ada5ae991b9e0e6a04bb`; base PR #45 head `863a42e79ab88b879759bb9e8ba09314cf3de989` | G4 remains BLOCKED. Art Direction V2 is a proposal, not accepted handoff. Exact-head Web #49282362567, Browser #49282362508 and Docs #49282362536 failed before executable steps; jobs report `steps=null`. No visual/owner acceptance is claimed. |
| PR #63 — private runner CI recovery | Draft/open; head `61f8f20091df18829186f544322fc0a267c726a1`; stacked on PR #48 | Web #51615139151, Docs #51615139170 and Browser #51615139537 are queued. No exact-head test result is available yet. Browser workflow retains Chromium/Firefox/WebKit and the full suite; OS libraries must be provisioned on the non-sudo runner. |
| PR #58 — POL-20 local adoption | Open/unmerged; head `cf6423f6d2ca104be1386ac9ec787ff532cde9d4`; synchronized with current main | No workflow run returned for the exact head. Local POL-20 adoption is pending; central policy is followed for this work but is not yet merged into project main. |

PR #45's current branch includes a lockfile; older statements that it has no lockfile are superseded. The application checks are not currently verified because the exact-head workflows failed before steps. A previous green run on an earlier SHA does not validate the current head.

### 14.3 Client content and design gates

- Brand asset PR #32, business-hours PR #34 and primary-phone PR #41 remain open/unmerged. Their records are not yet canonical on main. Do not treat these unmerged branches as Production publication approval.
- Issue #35 / PR #48: the owner rejected the previous visual outcome. Art Direction V2 and the three-direction exploration are not a final accepted visual handoff. G4 remains BLOCKED until the complete visual direction, responsive page compositions, states, asset provenance, rendered QA and owner acceptance are recorded.
- No material UI implementation is authorized by this status refresh. No customer-facing content, project proof, credentials, service claims or portfolio items may be invented.

### 14.4 API, database, security and operations

- Approved architecture remains Modular Monolith: Next.js App Router + TypeScript, Laravel 13 + PHP 8.4, MySQL 8, REST `/api/v1`, and Laravel Sanctum. The target hosting direction is AzarOnline cPanel; the exact purchased plan/runtime is not verified.
- Issue #42 remains OPEN and blocks Laravel/API/database/migrations/Sanctum/admin authentication/request persistence/private-upload implementation.
- PR #43 (contract decision register) remains Draft/open; head `acf63ae91afed299b08b7caea6aed92278a2b8c9`, based on a main SHA four commits behind current main. PRs #53, #54 and #56 remain stacked documentation proposals; no exact-head CI run was returned for their latest heads.
- PR #56's media contract correction now distinguishes admin staged content media from request attachments and removes unsupported persisted-purpose assumptions. It is documentation-only.
- PR #60 is a Draft contract-record proposal; the exact DOCX/PDF artifact and signature/execution status are not verified. It is not proof of an executed agreement or client approval authority.
- Purchased hosting plan, domain/DNS, Sanctum topology, retention/deletion, upload policy, incident ownership, backups/restore and support ownership remain unresolved.
- A prior R3 finding records a Production-target Vercel deployment from a feature branch with approval/configuration unverified (DEP-018). This refresh does not revalidate or alter it. Do not pause, rollback, promote, reassign aliases or change Production settings without exact authorization.
- No Staging or Production release, database migration, DNS change, purchase, Vercel setting change or client communication occurred.

### 14.5 Next safe sequence

1. Inspect the exact-head results for PR #63 once the queued workflows complete; fix runner provisioning or workflow issues without skipping tests.
2. Keep PR #63 stacked on PR #48; do not merge the UI branch or claim G4 until visual handoff and owner acceptance close.
3. Continue Issue #42 technical contract reconciliation and record owner/host decisions as blockers; do not begin backend implementation.
4. Reconcile stale branches with current main only through explicit merge commits/PRs, preserving stacked provenance.
5. Refresh this status, the dependency/control registers and handoff after each material merge or verified check.


## Exact-head private-runner execution update — 2026-12-24 19:02 UTC

The latest observed PR #63 runs on exact head `61f8f20091df18829186f544322fc0a267c726a1` are no longer all queued:

| Workflow | Run / job | Observed state | Executed evidence |
|---|---|---|---|
| Web Quality | #51615139151 / #159536894126 | Completed — cancelled | Only job setup was exposed; no application install, lint, typecheck, build, audit or source-test step is evidenced. |
| Documentation Quality | #51615139170 / #159536894903 | Completed — cancelled | Job setup and checkout succeeded; Python setup was cancelled; validator and repository documentation steps were skipped. |
| Browser Quality | #51615139537 / #159536895673 | In progress at 19:02 UTC | Checkout and Node setup succeeded; `npm ci` was still in progress. Playwright installation, browser installation, E2E, axe and screenshot steps had not started. |

A log retrieval attempt for the active Browser job returned BlobNotFound/404. No root cause is established for the cancelled jobs or the prolonged dependency-install step. These outcomes are NOT VERIFIED, not application test failures, and not PASS. The exact PR #63 head remains without a completed application-quality result.

Do not start duplicate runs while Browser Quality is active. After it concludes, inspect the final step/log evidence, determine whether runner/network/dependency provisioning needs correction, then retry only cancelled checks if justified. Preserve Chromium, Firefox, WebKit and the complete test suite; do not skip or weaken checks.


## Final status of PR #63 runner experiment — 2026-12-24 19:05 UTC

The previously active Browser Quality job has now also completed as **cancelled**. All three PR #63 runs on exact head `61f8f20091df18829186f544322fc0a267c726a1` are cancelled; none reached application validation:

| Workflow | Run / job | Last observed execution before cancellation |
|---|---|---|
| Web Quality | #51615139151 / #159536894126 | GitHub reports completed/cancelled. The job exposed only setup; log retrieval returned BlobNotFound/404. No application steps are evidenced. |
| Documentation Quality | #51615139170 / #159536894903 | Checkout succeeded. Python 3.12.16 setup began but the log records `The operation was canceled` at 17:58:03 UTC. Documentation validator steps were skipped. |
| Browser Quality | #51615139537 / #159536895673 | Node 22.24.0 setup succeeded. `npm ci --no-audit --no-fund` started at 18:47:40 UTC and the log records `The operation was canceled` at 19:03:40 UTC. Playwright/browser installation, E2E, axe and screenshots were skipped; no artifact was produced. |

The logs and run metadata do not identify who initiated cancellation or why. Do not attribute this to npm, Python, the application, runner allocation, or a code defect without further evidence. These are cancelled/incomplete executions, not test failures and not PASS. Application CI remains NOT VERIFIED.

Do not automatically rerun these jobs until the cancellation source and runner state are checked; a deliberate human cancellation must not be overridden. Once that is established, run the three existing workflows on the exact current source SHA without reducing browser coverage.


## Public repository, runner security and release recheck — 2026-12-24 19:10 UTC

- Repository visibility is Public. Issue #68 tracks the public-fork/self-hosted runner security boundary.
- Draft PR #69 routes fork PRs to standard GitHub-hosted `ubuntu-24.04` and trusted same-repository events to the MSI labels; exact head `f4bfca8910f80cd43cd239d29d78eba61601174a`. Documentation Quality #51649693681 is queued; no PASS.
- Draft PR #63 applies the same routing to Documentation, Web and Browser workflows and records runner name/OS/architecture. Exact head `f02612702000071fbbef6e96d90ebbc17d959702`. Latest Web #51649681004 and Docs #51649680933 are queued; Browser #51649680864 is in progress. It has passed setup, checkout, runner identity and Node setup; `npm ci` is in progress. Playwright/browser/axe steps have not started; no application-quality PASS.
- Previous PR #63 runs on SHA `61f8f20091df18829186f544322fc0a267c726a1` were cancelled before application validation. No root cause was inferred.
- PR #67 exact head `3abccb6ddf7f8acaa267f17ab50b3b144e4b6d8e` passed Documentation Quality #51649469872. This is documentation validation only, not OpenAPI or executable API tests.
- Main SHA `a03d92bcb0641ef04a9918cb415603df199d483a` is unprotected; branch API reports `protected=false`, rulesets list is empty. GitHub documents protected branches/rulesets as available on public repositories with Free. The connected integration receives 403 for branch-protection administration and exposes no write action; configuration remains outstanding.
- Vercel recheck: existing READY Production-target deployment `dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ` is sourced from `feat/44-phase1-application-foundation` at SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a`, with alias `hossein-mahdavi-services.vercel.app`. Project SSO protection is `all_except_custom_domains`, password protection is off, and the project domain is verified; public reachability is not verified. Latest main Production-target deployment `dpl_GS5X7H3jAUSEMJqSJYDDiknURnzw` failed with `missing_root_layout` because main is docs-only and lacks app source. PR #63 has a READY Preview deployment `dpl_HrcQpGjSWzUeC2ifDSUuKP3KgjoR` on SHA `f02612702000071fbbef6e96d90ebbc17d959702`.
- No host, runner permissions, secrets, Vercel settings, aliases, DNS, deployment, Production or client data changed. G4 remains blocked and Issue #42 still blocks backend/API/DB/auth/request persistence/private uploads.

## Non-visual content and accessibility correction branch — 2026-12-24 19:18 UTC

A focused correction branch was prepared from PR #63's exact base head `61f8f20091df18829186f544322fc0a267c726a1`:

- Branch: `fix/phase1-content-integrity-mobile-nav`
- Latest commit: `22031f4a84299a9918534b4ec1d9a46c7c57b614`
- About: removed unapproved tagline and unapproved company-history/positioning copy; page remains noindex and clearly pending approved content.
- Home and Services: retained only recorded broad service domains; removed detailed task/acceptance claims pending final client service-catalogue approval.
- Mobile navigation: aligned CSS with the current button-based markup, explicitly hides the panel when its `hidden` attribute is set, and styles the real `header-call` class.
- Accessibility/typography: labelled Services disclaimer and inactive request sections; removed negative letter spacing from the Persian home heading while preserving the Latin DG mark treatment.
- Regression checks: updated `tests/public-foundation.test.mjs` to reflect current approved content boundaries and actual empty-state copy.

A source-level harness executed the 25 assertions in that test file against the exact branch files: **25/25 passed**, and the test source parsed successfully. The referenced logo/font/license assets were verified to exist. This is not a full Node test-runner or `npm test` execution; no install, build, Playwright, axe, screenshot or rendered visual QA was run. No CI PASS is claimed.

The branch has not yet been opened as a PR and has not been merged or deployed. This avoids starting another workflow while the preceding PR #63 runs were cancelled and their initiator/cause remains unknown. G4 visual handoff remains blocked; no visual direction or major layout redesign was approved or implemented. Issue #42 and backend/API/privacy gates remain open.


## Superseding execution checkpoint — 2026-12-24 19:15 UTC

This section supersedes earlier notes that the content/accessibility correction branch had not been opened as a PR and that no CI was started.

- [Draft PR #70](https://github.com/telar-lab/hossein-mahdavi-services/pull/70) now exists, stacked on PR #63 at base SHA `f02612702000071fbbef6e96d90ebbc17d959702`; exact head `e8a6e9d1604b82bd8d6dd99017f6cd6fde50fc3d`.
- PR #70 contains six source/test files only: About unapproved-copy removal, Home/Services detailed claim removal, labelled inactive request state, mobile menu accessibility/hidden-state styling, and regression assertions.
- Exact-head PR #70 runs: Web #51650873757 queued; Browser #51650873787 queued; Docs #51650873735 queued. No test PASS yet.
- Vercel Preview for PR #70 exact head is READY: `dpl_jVv4ymuTB5bAcLwHcoVuESueKBVx`. This is build/Preview evidence only, not Browser QA, G4 acceptance or Production.
- The original `fix/phase1-content-integrity-mobile-nav` branch is preserved. Its 25/25 source-level harness assertion result is historical supplemental evidence only; it is not npm test, build, Playwright, axe or rendered QA.
- PR #63 exact head `f02612702000071fbbef6e96d90ebbc17d959702`: Browser #51649680864 is in progress at `npm ci` after setup/checkout/runner-identity/Node steps; Web #51649681004 and Docs #51649680933 queued. PR #69 exact head `f4bfca8910f80cd43cd239d29d78eba61601174a`, Docs #51649693681 queued.
- PR #64 current head before this update was `bf5557ad374917bfc39c5746f9178a10c2f97646`; Docs #51650643400 queued. This update creates a new exact head and requires a fresh Docs run.
- Vercel auto-created multiple failed Preview builds for docs-only commits on this branch because main has no app root/source (`missing_root_layout`). These are expected docs-branch build failures, not application test failures. Do not change Vercel project settings without owner approval.
- Vercel env inventory with decryption disabled returned `envs=[]`, `hiddenProductionEnvCount=0`; no `PUBLIC_INDEXING_ENABLED` override exists. Source defaults keep public indexing disabled unless explicitly enabled with a valid canonical origin.
- Main protection is currently absent: `protected=false`, rulesets empty. Public GitHub Free supports branch protection/rulesets, but this integration cannot administer them (403).

G4 and Issue #42 remain blocked. No merge, backend, migration, auth, request persistence, private upload, Staging/Production, DNS, alias, domain, Vercel setting, secret or client communication was performed.

## Superseding runner identity correction — 2026-12-24 19:30 UTC

Earlier sections describing the trusted same-repository runner as MSI are superseded by exact job-log evidence:
- PR #69 exact-head Documentation Quality run #51649693681 completed SUCCESS.
- Its `Record runner identity` step reports `runner_name=telar-private-ci-dama`, `runner_os=Linux`, `runner_arch=X64`.
- The workflow's repository-scoped labels are `self-hosted`, `linux-ci`, `hossein-mahdavi-services`.
- This establishes the runner identity used by the job, but does not establish the underlying physical host. Do not call it MSI or Mac, and do not infer that it is the same host as the Otragh runner without independent host evidence.
- Trusted same-repository Web/Docs jobs use this runner. Browser Quality is now GitHub-hosted Ubuntu for all events.
- PR #63 exact head `1c92c8caae1ebb99846dce84cf4e790e68e179fa`: Browser #51652643904 on hosted Ubuntu, browser installation in progress; Web #51652644175 and Docs #51652643974 queued.
- PR #70 exact head `9b24613c0f0c3dc62650834d61bf95c38cb56369`: Browser #51652833514 in progress on hosted Ubuntu; Web #51652833457 and Docs #51652833446 queued.
- PR #69 exact head `f4bfca8910f80cd43cd239d29d78eba61601174a`: Docs #51649693681 SUCCESS on `telar-private-ci-dama`.
- No runner host, permissions or services were changed.

## Live repository and CI reconciliation — 2026-12-24 19:47 UTC

- Live inventory: 47 branches; 44 PRs (23 open, 21 closed, 20 merged); 26 Issues (11 open). `main` is public at `a03d92bcb0641ef04a9918cb415603df199d483a`; branch API reports `protected=false`, rulesets empty, required checks unenforced.
- Active source chain: PR #45 → #48 → #63 → #70. PR #70 head `fd17ddde56afa591fe60d9cf8f09f357490c1e1c` compares 5 ahead / 1 behind PR #63 after parent runner-policy correction; merge checks must use the current merge ref and branch reconciliation is required before merge.
- PR #70: previous Web #51654972658 had 0 npm audit vulnerabilities and 39/39 source tests passed; lint failed on state reset in pathname effect, fixed in `fd17ddd` using a `popstate` listener. Current Web #51655247680 queued, Browser #51655247671 in progress, Docs #51655247690 pending. No exact-head PASS yet.
- PR #70 Browser previously exposed About/Home contrast defects. Light-surface labels now use darker `#586b79`; dark-section labels remain light. Axe rules and tests were not weakened. Latest Browser scan still in progress.
- PR #63 head `481ddcfdb15b2c0ba59ad9f18a28f09e14d5ca97`: Browser #51655070231 in progress; Web #51655070178 and Docs #51655070252 queued. Trusted same-repository Web/Docs use the repo-scoped self-hosted runner; forks use hosted Ubuntu; Browser always hosted.
- PR #69 exact-head Docs #51649693681 succeeded, but PR #69 remains Draft/unmerged and no actual fork PR test was run. Main retains the old self-hosted docs workflow until safely integrated.
- PR #64 previous head `4ac9eb3a335edea791c966796dbe987f818c59ea` passed Documentation Quality #51653134485. This commit updates evidence; new docs CI is required.
- Vercel free daily deployment cap (>100 deployments/day) has been reached. Avoid repeated preview builds. No Production, DNS, domain, Vercel setting, runner permission, secret, or customer-data change. G4 and Issue #42 remain blocked.


## Parent feature validation complete — 2026-12-24 20:00 UTC

- PR #70 was merged into parent PR #63 only via `cbbc419dc801c7a9dbbc760ea0f114b8eef6ae22`; no main/Production change.
- PR #63 exact head `cbbc419dc801c7a9dbbc760ea0f114b8eef6ae22` passed Web #51657134948 (39 tests, audit, lint, typecheck, production build), Browser #51657134888 (20 passed, 4 skipped, all route axe checks and artifacts), and Docs #51657135009 (validator and repo docs).
- PR #63 remains Draft, 21 ahead / 0 behind PR #48. G4 and Issue #42 remain blocked.
- Inventory: 47 branches; 44 PRs, 22 open, 22 closed, 21 merged; 26 Issues, 11 open.
- PR #62 exact-head Docs retry #51297345083 passed. PR #64 previous head Docs #51655589522 passed; this update needs a fresh Docs run.
- Main remains unprotected; PR #69 Draft/unmerged and main's current Docs workflow remains unsafe for public forks. Do not accept untrusted fork PRs on main until the security fix is integrated. Vercel free daily deployment cap reached. No Production or irreversible change.
