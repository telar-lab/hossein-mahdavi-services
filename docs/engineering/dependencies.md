# Dependency and Blocker Register — HM-SERVICE-001

Repository: telar-lab/hossein-mahdavi-services
Owner: Project Lead / Technical Lead to be confirmed
Last reviewed: 2026-12-25 (owner baseline and implementation coverage reverified)
Overall: Material blockers remain; no Production readiness claim. Latest Actions runner-allocation failure is tracked as DEP-015.

| ID | Dependency / blocker | Category | Affected scope | Owner | Status | Impact / risk | Unblock condition | Evidence |
|---|---|---|---|---|---|---|---|---|
| DEP-001 | Client decision authority and project role map not verified against signed agreement | Customer / Governance | All client acceptance, content publication, data and release decisions | Company Owner + Client | Open | High governance / contractual uncertainty | Verify signed agreement and record named business owner, approver, technical owner, data owner and support contact | Project Profile; Issue #42 |
| DEP-002 | Customer-reviewed homepage visual baseline accepted; full page-template handoff and rendered QA remain open | Design / PR | Complete Phase 1 public page templates, shared tokens/components, responsive/RTL/accessibility acceptance | Product + Design Owner | In Progress | Medium; preserve accepted homepage and avoid unapproved redesign | Extract actual source tokens/components, map approved wireframes 10.1–10.8, complete page-specific templates and rendered QA; correct only evidence-backed defects | Issue #35; PR #48; docs/02-ux/OWNER-ACCEPTED-HOMEPAGE-BASELINE.md |
| DEP-003 | DB/API/privacy/security contracts contain unresolved decisions | API / Data / Security / Customer | Request status, preferred contact, uploads, auth topology, retention, OpenAPI and operational controls | Product Owner + Technical Owner + Client | Open / Blocking | R2; blocks backend, migrations, auth and live intake | Complete Issue #42 and review PR #43; obtain explicit owner/client decisions for policy-dependent items | Issue #42; PR #43 |
| DEP-004 | Client content/asset approvals are recorded in open PRs, not yet canonical on main | Customer Content / PR | Published phone, hours, service areas, brand assets and content | Client approver + Product Owner | In Progress | Medium; avoid publishing from unmerged branches | Review and merge PR #32, #34 and stacked PR #41 in dependency order after exact-head checks | PR #32, #34, #41 |
| DEP-005 | Frontend foundation PR #45 remains Draft/open; app lockfile is now committed and npm ci passes; manual UX/review gates remain | Code / Dependency / CI | Public website application foundation | Frontend Owner | In Progress | Medium; app dependencies are locked, but browser test tooling is not pinned and independent review/manual UX remain open | Pin Playwright/axe test-tool versions into devDependencies + lockfile or exact install versions; complete manual UX review and independent PR review; keep PR unmerged until gates close | Issue #44; PR #45; Web #129; Browser #43 |
| DEP-006 | GitHub main branch protection is disabled | Access / Platform | Merge enforcement | Repository Admin / Company Owner | Open | High governance risk; checks do not block merges technically | Verify plan/permissions and configure available ruleset/protection; GitHub branch API confirms main.protected=false; branch-protection detail endpoint is not readable by the connected app. Follow manual PR/review/exact-SHA CI gate | Issue #33; main.protected=false |
| DEP-007 | Purchased AzarOnline hosting plan and exact runtime capabilities unverified | Hosting / Runtime | Deployment, Next.js runtime, Laravel/PHP, DB, uploads, workers, cron, storage | Client / Operations Owner | Open / Blocking for deployment | High deployment risk | Obtain plan name/specs or control-panel/provider evidence; verify Node/PHP/MySQL/extensions/process model/SSH/Composer/storage/SSL/backup/cron | Implementation readiness doc |
| DEP-008 | Domain, DNS, SSL and ownership not verified | Access / DNS | Public staging/production origin and Sanctum topology | Client / Domain Owner | Open | High for deployment and auth-origin design | Verify domain registrant/account ownership, DNS access and TLS control; no DNS changes without exact approval | Issue #42 |
| DEP-009 | Application CI is not fully integrated on main | CI / PR | Frontend, backend, database, API and security validation | Technical Owner | In Progress | Medium/high; only docs CI is on main | After approved frontend PR is merged, ensure Web Quality runs on main; add Laravel/PHP/MySQL/API/security tests when backend source is introduced | PR #37; PR #45 |
| DEP-010 | Main Project Status and Document Transfer Register are not yet fully reconciled with all current open approvals and implementation evidence | Documentation | Portfolio/project status and handoff | Documentation Owner | In Progress | Medium; stale statements may mislead agents | Reconcile after dependency PRs land; keep dated snapshots and avoid claiming unmerged changes as canonical | PR #37; PR #40; PR #45 |
| DEP-011 | Admin authentication, private attachment access and operational security are not implemented | Security / Application | Admin and request workflow | Technical Owner | Blocked by DEP-003 | R2 | Complete contracts, threat review, implementation, tests and Staging evidence | Issue #42 / PR #43 |
| DEP-012 | Backup, restore, monitoring, incident and support ownership are not established | Operations | Staging/Production operation | System Owner / Client | Open | High before release | Name owners, define RPO/RTO only if agreed, configure monitoring/backups and run a restore exercise before Production | Engineering delivery baseline |
| DEP-013 | Browser test tooling is now pinned in workflow; exact-head CI verification is pending | Test Infrastructure / Supply Chain | Reproducibility of Browser Quality | Technical Owner | In Progress | Medium until a successful Browser Quality run confirms the pinned versions install and tests execute | Exact workflow pins: @playwright/test@1.66.0 and @axe-core/playwright@4.14.1; retain npm ci for application dependencies and verify Browser Quality on exact code SHA | .github/workflows/browser-quality.yml at f44fdccf113e3d1061e6bb15b695727b46afadf9; npm package version references; Browser Quality run #81 currently failed before runner allocation |
| DEP-014 | Confirm SSO access for reviewers; Vercel app Preview and exact code SHA deployment are verified | Hosting / CI / Platform | Preview access and browser acceptance | Project Lead / Vercel Team Owner | In Progress | Medium; valid app Preview exists but SSO protection is enabled for deployments; reviewer access must be authorized | Confirm intended reviewers can authenticate to Vercel SSO and open the exact deployment; perform route/visual QA without changing protection settings | Vercel project hossein-mahdavi-services; deployment dpl_3rSje2uPuerUSnr5teVVCWyLHh4u READY; exact code SHA f44fdccf113e3d1061e6bb15b695727b46afadf9; build entrypoint "."; linked Git repo telar-lab/hossein-mahdavi-services; SSO protection enabled |

| DEP-015 | GitHub Actions jobs fail before runner allocation on current PR head | CI / Platform | Exact-SHA verification for PR #45 | Repository Admin / GitHub Account Owner | Open / Reproduced | High for evidence integrity; current Web #180, Docs #204 and Browser #94 failed with no executable steps/logs; repeated reruns on prior heads show the same pattern | Verify Actions availability, account billing/usage, repository/org Actions policy, hosted-runner access and GitHub service status; then rerun all required workflows on current exact head and retain logs | PR #45 head 79c8f8cda229eca856bfccad4db2ba7933eccb07; runs #49017886706, #49017886768, #49017886703; job metadata steps=null, logs unavailable |
| DEP-016 | Legacy content/design/backlog PR branches require synchronization with current main | Branch / Change Control | PR #32, #34, #38, #40 and #41 | Repository Admin / PR Authors | Open | Medium; these branches are 3 commits behind current main; PR #34 and #40 are non-mergeable; PR #41 is stacked on PR #34 | Update/rebase each branch against current main 7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe, resolve conflicts, rerun exact-head checks and review in dependency order; do not merge stale branches | GitHub compare current main vs PR heads: #32 4 ahead/3 behind; #34 13/3 (mergeable=false); #38 7/3; #40 12/3 (mergeable=false); #41 16/3 (stacked on #34) |

| DEP-017 | Vercel build Node version differs from GitHub Actions validation runtime | Runtime / CI parity | Build reproducibility and supported runtime assurance | Technical Owner | Needs Verification | Low/Medium; Vercel project reports Node 26.x while Web/Browser workflows configure Node 22; current Vercel build succeeds but runtime parity is not demonstrated | Decide and document the supported Node LTS baseline; align Vercel and CI where supported, then rerun exact-head checks. Do not change project settings without verifying compatibility | Vercel get_project reports nodeVersion=26.x; GitHub workflow setup-node uses Node 22; deployment build dpl_Fa3EMpXnvKDBVPAjvH4yeDpx96BB READY |

| DEP-018 | Production-target deployment exists from feature branch; approval and production-branch configuration are unverified | Release / Governance / Hosting | R3 approval and production target verification | Project Owner / Vercel Team Owner | BLOCKED / Owner verification required | Critical governance and public-exposure risk; deployment target=production, production domain aliases assigned, branch is not GitHub default main; available evidence does not establish exact approval or whether the default Vercel domain is publicly accessible | Verify whether the deployment was intentionally approved for Production, inspect Vercel Git > Production Branch and domain routing, and document exact approver/target/SHA/rollback. Do not pause, rollback, promote, reassign aliases, change domains or production settings without exact human approval | Vercel deployment dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ READY, target=production, branch feat/44-phase1-application-foundation, SHA 69a95392e4fd07682d9f1ea4fb06a7ff6999724a; aliases include hossein-mahdavi-services.vercel.app and hossein-mahdavi-services-mohammad-goli-talari.vercel.app; Vercel domain record verified; GitHub repo default branch=main | 

## Operating rules

- Acknowledgement is not resolution. Verify the unblock condition and retain evidence.
- Do not put credentials, tokens, customer records or restricted data in this register.
- A dependency may be resolved only when its stated condition is evidenced.
- Reassess affected risk classes when any blocker changes.



## Execution addendum — 2026-12-12 20:12 UTC

- Owner-confirmed acceptance: Phase 1 must achieve best-in-class premium UI/UX quality comparable to leading large HVAC/building-systems/technical-services websites. A generic or merely functional interface is not acceptable. The durable acceptance standard is `docs/02-ux/PHASE1-PREMIUM-QUALITY-ACCEPTANCE.md`; Issue #35 records the owner decision.
- Implementation branch: `feat/35-premium-public-ux`; Draft PR #48 targets `feat/44-phase1-application-foundation` (PR #45 base SHA `863a42e79ab88b879759bb9e8ba09314cf3de989`). PR #48 head at this snapshot: `04ebbdf91e4a0b9c2c0b1166ed8ed3d7a1f73286`.
- Code changes: consolidated semantic/responsive RTL design tokens and shared page styles; re-composed Home and refined Services, About, Contact, Blog, Portfolio, Request and shared header. Detailed service/About content remains gated; Portfolio/Blog remain honest empty states; request submission remains inactive pending Issue #42.
- Vercel Preview: deployment `dpl_FKAmpKenpuHJeLonaDASvBMkUFca` is READY for the exact PR #48 head SHA, project `hossein-mahdavi-services`, Next.js, repository root, `target=null` (Preview, not Production). Preview URL: https://hossein-mahdavi-services-git-feat-3-960560-mohammad-goli-talari.vercel.app. Existing Vercel SSO protection applies; reviewer access must be authorized.
- Exact-head GitHub Actions: Web Quality run `49020667933`, Documentation Quality run `49020667941`, and Browser Quality run `49020667969` initially failed before executable steps; each job reports `steps=null` and no logs. Failed-job reruns were accepted and are currently queued; no PASS is claimed until their actual results are observed.
- Visual acceptance remains open: full screenshot review, manual responsive review, screen-reader, 200% zoom/reflow, rendered contrast, cross-browser QA, final source-color sampling and owner visual sign-off have not been completed for this new implementation.
- Production remains untouched. The separate R3 deployment from SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a` remains blocked pending owner approval and Production Branch verification. No merge, promotion, domain, DNS, access or production-setting change was performed.


## Final checkpoint for this work session — 2026-12-12 20:16 UTC

- Current implementation branch: `feat/35-premium-public-ux`; Draft PR #48 targets `feat/44-phase1-application-foundation` (PR #45 head/base SHA `863a42e79ab88b879759bb9e8ba09314cf3de989`). PR #48 remains open, Draft, and unmerged.
- Current branch head: `0a8a3728c4e3cda309691624754732886158942f`.
- Exact-head Preview: Vercel deployment `dpl_BgJd317uHdC2xfttCp8pMcu7jVcC` is READY, `target=preview`, Next.js, root `.`. URL: https://hossein-mahdavi-services-3rpvq55m5-mohammad-goli-talari.vercel.app. SSO protection remains enabled. Build logs confirm successful compilation, TypeScript completion, 11 generated routes, and completed deployment.
- Exact-head Actions: Web Quality #195 / run `49021231523`; Documentation Quality #219 / run `49021231555`; Browser Quality #109 / run `49021231516`. All failed before executable steps; each job reports `steps=null` and no logs. Failed-job reruns were requested again and still did not produce executable steps. No test PASS is claimed; this is a runner-allocation blocker, not evidence of code-test failure.
- Latest code refinements: removed unapproved tagline from public hero; removed negative letter-spacing on Persian text; replaced static request-page live status semantics with a labelled section; labelled the pending services section; aligned regression assertions with approved page states.
- Current public UI increment includes shared design tokens/layout and Home, Services, About, Contact, Blog, Portfolio, Request and shared header. No backend, API, database, admin authentication, form persistence, merge, Production, DNS, domain or Vercel setting changes.
- Visual acceptance is still open: inspect the latest Preview, verify all routes at responsive widths, review actual screenshots, keyboard/screen-reader behavior, 200% zoom/reflow, rendered contrast, cross-browser behavior, exact brand-color sampling, and owner visual sign-off. Provisional palette remains provisional.
- The service catalogue and About copy remain gated by client approval; Portfolio/Blog remain empty until approved content exists; online request submission remains inactive pending Issue #42 contracts.
- The separate Production-target deployment from SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a` remains a BLOCKED R3 finding. No Production operation was performed.


## Follow-up implementation checkpoint — 2026-12-12 20:24 UTC

- Additional navigation UX/accessibility refinement committed on this branch: current route is exposed through `aria-current="page"` in desktop and mobile navigation; mobile navigation disclosure closes after selecting a route and when the pathname changes; current-page mobile item has a distinct selected state.
- Regression coverage added to `tests/public-foundation.test.mjs` for current-route semantics, mobile disclosure dismissal, and selected-state styling.
- Current branch head: `fdbc8855e2a0bb692d537195d1192b07edef51a0`.
- Exact-head Vercel Preview: deployment `dpl_GLLkhNsW2bPess7yRDzn2KMZCNPg`, READY, target=null (Preview), Next.js, repository root. Preview URL: https://hossein-mahdavi-services-git-feat-3-960560-mohammad-goli-talari.vercel.app. Build logs confirm successful Next.js compilation, TypeScript completion, 11/11 static page generation, and deployment completion. This does not constitute visual or accessibility acceptance.
- Exact-head GitHub Actions: Web Quality run `49021878488` (#201), Documentation Quality run `49021878576` (#225), Browser Quality run `49021878532` (#115). All failed before executable steps; jobs report `steps=null`, `logs_url=null`. Failed-job reruns were accepted and again failed without steps/logs. No test PASS is claimed. Runner allocation remains a blocker; the exact underlying account/runner cause is not exposed by available job evidence.
- PR #48 remains Draft/open/unmerged and stacked on PR #45. No Production, DNS, domain, Vercel configuration, backend or persistence change was made.
- Remaining acceptance gates: manual screenshot review at all specified widths, keyboard and screen-reader testing, 200% zoom/reflow, rendered contrast, Chromium/Firefox/WebKit verification, exact source-brand color sampling and owner sign-off. Admin experience and backend/API remain future implementation work.


## Editorial layout refinement — 2026-12-12 21:10 UTC

- Code commit: `f276fe9193a14525aa1b2c90451677f4cc0d5973` — replaced repeated activity-card grids on Home and Services with distinct editorial list compositions. The Home section now pairs its activity introduction with numbered, ruled rows; Services uses a separate three-column editorial list with responsive collapse rules.
- Regression coverage added in `tests/editorial-activity-layout.test.mjs` to assert the two route-specific layouts and preservation of the approved pending-service state.
- Content boundaries unchanged: the three broad activity categories are the only published scope; no detailed services, credentials, case studies, service-area or outcome claims were added.
- Exact-code Preview: Vercel deployment `dpl_4XCQowgHkVnNvTTETt65G65joRw4`, READY, target=null (Preview), branch `feat/35-premium-public-ux`, SHA `f276fe9193a14525aa1b2c90451677f4cc0d5973`; alias URL: https://hossein-mahdavi-services-git-feat-3-960560-mohammad-goli-talari.vercel.app. Deployment API confirms READY; this is build/deploy evidence only, not screenshot review or final visual acceptance. SSO protection remains applicable.
- Exact-head GitHub Actions for SHA `f276fe9193a14525aa1b2c90451677f4cc0d5973`: Web Quality #205 / run `49026548807`; Browser Quality #119 / run `49026548797`; Documentation Quality #229 / run `49026548877`. All failed before any executable step; job payloads show `steps=null` and `logs_url=null`. No tests executed and no PASS is claimed. Runner allocation remains a blocker of unknown underlying cause.
- PR #48 remains Draft/open/unmerged, stacked on PR #45. Manual rendered visual review, viewport matrix, keyboard/screen-reader, 200% zoom/reflow, contrast, Firefox/WebKit and owner sign-off remain open.
- No Production, DNS, domain, Vercel settings, backend, API, database, request persistence or admin-auth changes were made.


## Latest exact-head synchronization — 2026-12-12 21:11 UTC

- Latest branch / PR #48 head: `d46037776fafee689541c02cb786e5bb212c1ecb` (documentation-only commit after code SHA `f276fe9193a14525aa1b2c90451677f4cc0d5973)).
- The code-bearing Vercel Preview remains deployment `dpl_4XCQowgHkVnNvTTETt65G65joRw4`, READY, target=preview, exact code SHA `f276fe9193a14525aa1b2c90451677f4cc0d5973`; branch alias: https://hossein-mahdavi-services-git-feat-3-960560-mohammad-goli-talari.vercel.app. The docs-only commit does not change application code. READY is not visual acceptance.
- Exact latest PR-head Actions on docs head `d46037776fafee689541c02cb786e5bb212c1ecb`: Web Quality #206 / run `49026681359`; Browser Quality #120 / run `49026681320`; Documentation Quality #230 / run `49026684117`. All failed before executable steps; all three job payloads show `steps=null` and `logs_url=null`. No tests executed; no PASS is claimed. Runner allocation remains a blocker with unknown underlying cause.
- PR #48 remains Draft/open/unmerged and stacked on PR #45. Manual visual/accessibility/owner acceptance remains open. Production and DNS remain untouched.


## Header and footer redesign — 2026-12-12 21:22 UTC

- Owner feedback: current header/footer, especially mobile, was not acceptable; previous iteration must not be represented as best-in-class or final.
- Code commit: `51663b232ad7d918d32b4f05c7fad5f6634c9c3b`; follow-up accessibility fix: `beb04fb087effa74c70bb5f7096bbb59b4858f36`.
- Header: replaced the text-based `<details>` menu with a controlled mobile navigation disclosure, icon menu toggle, visible close control, active-route state, Escape dismissal, stable `aria-controls` target, direct call action, compact brand lockup, and sticky translucent shared bar. Desktop retains full primary navigation.
- Footer: replaced simple stacked columns with a clearer brand/contact block, prominent verified phone action, navigation links, hours, and responsive tablet/mobile hierarchy. Only confirmed phone and hours are shown; no WhatsApp/social channel or unsupported address is implied.
- Added/updated automated source regression assertions for menu semantics, active route, mobile disclosure, and footer hierarchy. These assertions are not a substitute for executed tests or rendered visual review.
- GitHub Actions exact-head runs for `beb04fb087effa74c70bb5f7096bbb59b4858f36`: Web Quality #209 / `49027721496`; Documentation Quality #233 / `49027721508`; Browser Quality #123 / `49027721471`. All failed before executable steps; each job reports `steps=null` and `logs_url=null`. No tests or build checks ran; no PASS is claimed.
- Vercel Preview deployment for the new exact SHA was not created. Vercel API returned HTTP 402 `api-deployments-free-per-day`, rate limit exceeded (>100/day), retry after 24 hours. No settings or billing changes were made. The last known READY Preview remains code SHA `f276fe9193a14525aa1b2c90451677f4cc0d5973` and therefore does NOT contain this header/footer redesign.
- PR #48 remains Draft/open/unmerged. Manual review at 360/390/640/768/900/1024/1280/1440, keyboard and screen-reader review, 200% zoom/reflow, contrast, Firefox/WebKit, rendered Preview review, and owner visual approval remain open.
- No Production, DNS, domain, Vercel project settings, API, database, or admin-auth changes were made.


## Latest exact-head CI refresh — 2026-12-12 21:23 UTC

- Documentation head before this update: `4cbd627696f904b9a15f656c186fb0c1ee8c29f0`.
- Exact-head Web Quality #210 / run `49027870381`, Browser Quality #124 / run `49027870304`, and Documentation Quality #234 / run `49027870287`: all failed before executable steps; every job reports `steps=null` and `logs_url=null`. No tests ran; no PASS is claimed.
- Header/footer code remains `beb04fb087effa74c70bb5f7096bbb59b4858f36`; this docs-only synchronization does not change application code.
- Preview creation remains blocked by Vercel API HTTP 402 daily deployment quota (>100 deployments/day; retryAfter 86400 seconds). Last known READY Preview is older code SHA `f276fe9193a14525aa1b2c90451677f4cc0d5973`, not the current header/footer.


## Dependency refresh — 2026-12-13

- GitHub Actions runner allocation remains blocked on exact-head Web #212, Docs #236 and Browser #126. All three jobs failed before steps/logs were created. Root cause is unknown; do not classify this as an application test failure.
- Vercel free daily deployment API quota (>100/day) rejected a fresh Preview for test-only commit `8d2aadb34588f3adf789b6953241700791cda3f0` with HTTP 402 and 86400-second retry guidance. Existing READY Preview for `2156930` remains available; this commit changes tests only.
- Manual rendered visual/accessibility QA and owner approval remain outstanding.

## Dependency and verification addendum — 2026-12-13

- Added focus restoration for Escape/close on the mobile navigation and regression assertions.
- GitHub Actions runner/startup failure persists on current head `456960e`; job records contain no steps or downloadable logs. Root cause remains unproven.
- Existing READY Preview predates the focus-restoration code. New Preview remains subject to Vercel daily deployment quota; no settings/billing changes.

## CI coverage statement correction — 2026-12-13

- Inspected all three workflow definitions and found the Documentation Quality workflow still echoed an obsolete statement that the repository had no application source and that frontend/browser checks were not yet present.
- Corrected `.github/workflows/docs-quality.yml` to accurately assign frontend checks/builds to Web Quality, browser/responsive/accessibility checks to Browser Quality, and reserve backend/database/API checks for when those layers are implemented.
- Workflow fix commit: `3c55712bff2cbe016f01189449bf57ebd6c0e2e2`.
- Current PR #48 remains Draft/open/unmerged. Latest known exact-code CI (before this docs-only workflow wording fix): Web #215, Docs #239, Browser #129 all failed before executable steps; no logs and no tests ran.
- No conclusion about root cause of GitHub runner failures.

## Seven-day release dependency decision — 2026-12-25

- [Issue #75](https://github.com/telar-lab/hossein-mahdavi-services/issues/75) is now the seven-day delivery tracker through 2027-01-01.
- Full Phase 1 Production depends on Issue #42 decisions plus implementation of backend, database, auth, admin, request lifecycle and private media. These are not compressible into a safe one-week promise from the current state.
- A limited public-site release candidate additionally depends on G4 acceptance (#35), approved/verified content and brand assets, main protection/hosted-only workflow integration (#33/#71), exact-head CI, domain/hosting/environment, staging/rollback and explicit Production approval.
- Any unresolved dependency forces a no-go for Production; report BLOCKED or NOT VERIFIED rather than infer a decision or skip a control.
- All execution remains GitHub Actions on GitHub-hosted runners only.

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


## Exact-head retry and dependency-ancestry reconciliation — 2026-12-25

- PR #43 current branch head `acf63ae91afed299b08b7caea6aed92278a2b8c9`: Documentation Quality run #49314067366 succeeded after a targeted rerun. Job #160147889977 completed checkout, Python setup, 4 documentation-validator tests and repository documentation validation. This is documentation-only evidence; it does not resolve the stale base.
- PR #66 current branch head `55baa2725782bac614b882a54331fc6babd8c893`: Documentation Quality run #51618613678 succeeded after a targeted rerun. Job #160147895732 completed checkout, Python setup, 4 documentation-validator tests and repository documentation validation. This is documentation-only evidence; it does not resolve the stale base.
- PR #56 current head `dfcd4e59327a878be4c25e15323cc9fcb0c6f52e` still has no exact-head Documentation Quality run and remains NOT VERIFIED. Its earlier PASS applies only to SHA `575b35cc98611b13f4a1f209fe731178b5458bd8`.
- GitHub compare evidence: PR #43 branch is diverged from current main (103 commits ahead / 4 behind; merge base `7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe`). PR #56 is diverged from current PR #53 (35 ahead / 5 behind; merge base `fe249676019f1c79c6d95813b26cb8bff5c15e00`). PR #66 is diverged from current PR #56 (16 ahead / 8 behind; merge base `575b35cc98611b13f4a1f209fe731178b5458bd8`). PR #67 is 39 commits ahead of PR #66 with no behind commits, so its immediate ancestry is aligned to the current PR #66 head.
- PR #67 exact head `da46f48526d1fac8e63eeda35f3a492c0efdfa9f` remains Documentation Quality SUCCESS (#51793191479); PR #72 exact head `9d261c68ebdf3d1a191dee5db6b36f0391b7e0f7` remains Documentation Quality SUCCESS (#51793153343).
- PR #77 exact head `921411c01ff51b68df85bf4f9c4698e3dd86e067` retains Web #51792738167, Browser #51792738162 and Docs #51792738305 SUCCESS. PR #71 exact head `dcdc077bebd6b7d99b6e5f1ae491d0ada39d41a9` retains Docs #51792474745 SUCCESS.
- Required next engineering action is ancestry reconciliation from the root outward: PR #43 against current main, then PR #56 against current PR #53, then PR #66 against the reconciled PR #56. Do not retarget bases or rewrite branch history blindly; inspect overlapping file changes and preserve each PR's unique work before updating ancestry.
- G4 / Issue #35, Issue #42 owner/client and host decisions, and Issue #33 main protection remain open. No merge, deployment, DNS, host purchase, secret/access change or Production authorization is implied.


## Root and media-contract ancestry reconciliation — 2026-12-25

- PR #43 root contract branch was merged with current `main` through merge commit `5edc7ec0ebadf8f04b4b7a750d0c284ca65f6581`. Its current head is 104 commits ahead / 0 behind `main`; GitHub reports mergeable. Exact-head Documentation Quality run #51802766429 SUCCESS; job #160149569687 completed 4 validator tests and repository documentation validation.
- PR #56 media/redirect contract branch was merged with current PR #53 through merge commit `cbfe3cfc8a42c7166de21bf199de8d0c2cadffbe`. Its current head is 36 commits ahead / 0 behind PR #53; GitHub reports mergeable. The API operation inventory now records general mutable `admin_notes` as excluded from Phase 1, with only the optional append-only status-history event note retained. Exact-head Documentation Quality run #51803095158 SUCCESS; job #160150615268 completed 4 validator tests and repository documentation validation.
- PR #66 remains the next stale ancestor: current PR #56 versus PR #66 compares as diverged, 16 commits ahead / 14 behind from merge base `575b35cc98611b13f4a1f209fe731178b5458bd8`; GitHub reports PR #66 `mergeable=false`. PR #67 remains a child of PR #66 and must not be considered independently ready to land.
- PR #56 and PR #43 remain Draft/open/unmerged. These CI results validate documentation integrity only; they do not validate OpenAPI, executable APIs, backend, database, migrations, auth, private uploads, host capabilities or Production.
- Next sequence: reconcile PR #66 with the now-current PR #56, preserving the admin-operation test coverage and the newer media/redirect coverage; then re-evaluate PR #67 ancestry. Do not blindly retarget or force-push.
- G4 / Issue #35, Issue #42 owner/client and host decisions, and Issue #33 main protection remain open. No merge, deployment, DNS, purchase, secret/access change or Production authorization.


## Phase 1 contract PR ancestry synchronized — exact-head validation — 2026-12-25

The documentation-only contract stack is now ancestry-aligned from the root through traceability. All four PRs remain Draft/open/unmerged; mergeability is not release or merge authorization.

- PR #43 root contract branch: head `5edc7ec0ebadf8f04b4b7a750d0c284ca65f6581`, 104 ahead / 0 behind `main`, GitHub mergeable. Exact-head Docs run #51802766429 SUCCESS; 4 validator tests and repository docs validation passed.
- PR #56 media/redirect coverage: head `cbfe3cfc8a42c7166de21bf199de8d0c2cadffbe`, 36 ahead / 0 behind PR #53, GitHub mergeable. Exact-head Docs run #51803095158 SUCCESS; 4 validator tests and repository docs validation passed.
- PR #66 admin-operation test coverage: head `7046344ed38f6ea5f8fa2371b8d07f6c0e5403b1`, 17 ahead / 0 behind PR #56, GitHub mergeable. Exact-head Docs run #51803685847 SUCCESS; 4 validator tests and repository docs validation passed.
- PR #67 contract traceability reconciliation: head `d113fcb9c28aff58e66993c24a8d49b610d7b1db`, 40 ahead / 0 behind PR #66, GitHub mergeable. Exact-head Docs run #51803864874 SUCCESS; 9 validator tests and repository docs validation passed.
- The ancestry updates preserve each PR's unique work through two-parent merge commits; no force-push or base retarget was used. PR #67 retains the operation-to-test correction and current media/redirect supplement.
- PR #72 continuity docs exact head `4adea29163ba1544a2e94ded5aa1af249b477ccf` passed Docs #51803330913 (6 validator tests + repository docs validation). This next documentation refresh will require its own exact-head validation.
- PR #77 remains Draft with exact-head Web/Browser/Docs PASS; PR #71 remains Draft with hosted-only Docs PASS. No PR was merged or deployed.
- Remaining release/product gates: G4 / Issue #35 design acceptance; Issue #42 owner/client and host decisions before backend/API/DB/auth/persistence/private-upload implementation; Issue #33 main protection/required checks; staging, backup/restore, rollback, security and Production acceptance. No fixed Production date.


## Phase 1 admin-notes scope correction — 2026-12-25

- PR #67 Contract Decision Register is now v1.3.2 at exact head `c69defa4f5b905e1cbdd0a6501f0ce1d75d6c1d2`; Documentation Quality run #51804402617 SUCCESS, job #160154781307: 10 Python validator tests passed and repository documentation validation passed.
- General mutable `admin_notes` are excluded from the Phase 1 baseline. Only the optional append-only note attached to a specific status-history event remains. The legacy Requests wireframe section is stale and is not implementation authority. Reintroduction requires a separate owner-approved scope/data-model change; it is not a pending Phase 1 client decision.
- The Client Decision Request, Contract Conflict Reconciliation, OpenAPI Coverage, API Contract and Database Design were aligned. Regression coverage now ensures this resolved boundary is not reintroduced as an unresolved decision.
- Prior owner preferences are preserved and must not be re-asked as unknowns: preferred contact time uses an optional Select (options and persisted representation remain client-dependent); every accepted request gets a non-guessable reference (customer disclosure/public lookup remains pending privacy/client approval).
- Remaining Issue #42 gates: status-transition graph/reopen/Persian labels; preferred-time options/representation; upload policy and host body/storage limits; request/attachment retention/deletion; tracking-reference disclosure/lookup; actual hosting-plan evidence; Sanctum/session/CSRF/CORS, rate limits/recovery, log/backup retention and incident responsibilities. No backend/API/DB/auth/persistence/private-upload implementation is authorized until required decisions, host evidence, OpenAPI and executable security/contract tests are complete.
- Contract PR stack remains ancestry-aligned: PR #43 Docs #51802766429 PASS; PR #56 Docs #51803095158 PASS; PR #66 Docs #51803685847 PASS; PR #67 current Docs #51804402617 PASS. All remain Draft/open/unmerged. No Production date is fixed; no merge or deployment occurred.


## Current G4 and repository-governance state — 2026-12-25

### G4 — customer-reviewed homepage baseline accepted; page handoff and QA in progress
The owner confirms the current homepage/template has already been presented to and liked by the client. It is the accepted public visual baseline. Preserve its composition; do not recompose it to satisfy exploratory A/B/C concepts. The A/B/C owner-selection gate is superseded and is not an outstanding decision.

G4 now covers source/render inspection of the accepted homepage, extraction and verification of its actual tokens/components, mapping the existing public wireframes 10.1–10.8 to page-specific templates, consistent use of the shared public shell, RTL/mixed-direction behavior, responsive and interaction states, accessibility and rendered visual QA. The source-derived values and route matrix are in docs/02-ux/OWNER-ACCEPTED-HOMEPAGE-BASELINE.md. Material UI work may proceed within this accepted baseline and existing page wireframes; any homepage change must be a bounded correction supported by a concrete defect. G4 is IN PROGRESS, not blocked on choosing a new art direction. Final rendered visual acceptance remains open.

### Main protection — owner/admin configuration required
- Repository is Public; default branch is `main`; repository rulesets read returned empty array (`[]`).
- Branch-protection read returned HTTP 403 `Resource not accessible by integration`; the connected GitHub integration cannot configure or verify protection. Last recorded state was `protected=false`, but it could not be independently re-read in this session. No repository setting changed.
- PR #71 current head `dcdc077bebd6b7d99b6e5f1ae491d0ada39d41a9` Docs run #51792474745 PASS; PR #71 remains Draft/unmerged. Hosted-only workflow is not integrated into main and no check is required until owner/admin configuration is completed.
- Issue #33 remains OPEN for PR-only protection, force-push/deletion restrictions, review policy and exact observed required checks.

### Issue #42 — known owner preferences and open client/host decisions
Do not re-ask known preferences: preferred-time UI is an optional Select (options/representation remain client-dependent); each accepted request gets a non-guessable reference (disclosure/public lookup remains pending). General mutable admin notes are excluded from Phase 1; only the event-scoped append-only status-history note remains. Open gates are status transitions/reopen/Persian labels, preferred-time options/representation, upload policy and host limits, retention/deletion, tracking disclosure/lookup, purchased hosting evidence, Sanctum/session/CSRF/CORS, rate limits/recovery, log/backup retention and incident responsibilities.

No PR was merged; no deployment, DNS, purchase, secrets/access or Production action occurred. Quality-first delivery remains without a fixed Production date.


## Design dependency correction — 2026-12-25

The prior A/B/C owner-selection gate is superseded. The owner confirmed the current homepage/template was presented to and liked by the client. The accepted homepage is the visual baseline; implementation should preserve its composition and extend its visual language to the documented Phase 1 public pages with page-specific layouts. G4 is now a baseline extraction, design-system/page-template handoff and rendered QA task—not an unresolved art-direction selection. See Issue #35, PR #48 and docs/02-ux/OWNER-ACCEPTED-HOMEPAGE-BASELINE.md. Issue #42 backend and hosting blockers remain unchanged.


## Implementation coverage audit — PR #77 source head 921411c — 2026-12-25

Compared the current frontend integration candidate with the approved Phase 1 PRD and sitemap. Present public modules: Home, About, Services listing, Service Detail route (intentionally returns 404 pending client-approved service catalogue), Contact, Portfolio listing, Blog listing and Request Service (intentionally inactive until secure intake exists). Portfolio Detail and Article Detail have no explicit page modules yet; no approved portfolio/article entries exist. The functional single-admin UI routes are absent from this candidate. About remains a safe placeholder pending approved copy; Portfolio and Blog correctly show empty states rather than fabricated records.

This candidate is not the complete Phase 1 product. Remaining public work includes the full page-specific templates/route behavior and final content/SEO/accessibility acceptance. Admin login/shell/dashboard/request management/content management/settings remain Phase 1 deliverables; functional auth/API/data integration is gated by Issue #42. Admin design preparation may proceed from the approved wireframes and customer-reviewed homepage visual language, but must not be represented as functional before secure integration.

PR #77 exact-head checks: Web #51792738167 SUCCESS (40/40 source tests, 0 dependency vulnerabilities, lint/type/build); Browser #51792738162 SUCCESS (20 passed, 4 expected skips; Chromium axe WCAG 2.2 AA and responsive/navigation); Docs #51792738305 SUCCESS. These checks do not cover the missing admin/backend vertical slices or establish full Phase 1 acceptance.
