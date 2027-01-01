# Dependency and Blocker Register — HM-SERVICE-001

Repository: telar-lab/hossein-mahdavi-services
Owner: Project Lead / Technical Lead to be confirmed
Last reviewed: 2026-12-25 (PR dependency chain, exact-head CI and Production routing reverified)
Overall: Eight-article candidate is technically validated on PR #79; Production publication remains BLOCKED by mainline integration, main build failure, missing Production environment/indexing settings, hosting/staging evidence, and governance/review gates. Issue #42 continues to block backend/CMS/persistence/media.

| ID | Dependency / blocker | Category | Affected scope | Owner | Status | Impact / risk | Unblock condition | Evidence |
|---|---|---|---|---|---|---|---|---|
| DEP-001 | Client decision authority and project role map not verified against signed agreement | Customer / Governance | All client acceptance, content publication, data and release decisions | Company Owner + Client | Open | High governance / contractual uncertainty | Verify signed agreement and record named business owner, approver, technical owner, data owner and support contact | Project Profile; Issue #42 |
| DEP-002 | Visual design handoff and UX audit remain open | Design / PR | Final visual tokens, component states, responsive/accessibility acceptance | Product + Design Owner | In Progress | Medium; frontend visual system provisional | Review and complete Issue #35 and PR #38; resolve palette, typography/license and contrast findings | Issue #35; PR #38 |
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

## Current release blocker register — 2026-12-25

| ID | Dependency / blocker | Current evidence | Status / exit condition |
|---|---|---|---|
| DEP-016 | Consolidated PR ancestry and mainline integration | PR #79 now targets `main`, is GitHub-mergeable, and contains main as an ancestor; 108 files in the consolidated diff | Candidate aligned; keep Draft until independent review and merge authorization |
| DEP-017 | Exact-head CI | PR #79 SHA `b215275c22d69cf217b081a06bad1e0d777dea3d`: Web #51839755488, Docs #51839755405, Browser #51839755431 all SUCCESS | Resolved for this exact SHA; rerun after any source/docs commit |
| DEP-018 | Human technical review and publication approval for educational articles | Technical references and automated checks recorded; no named human reviewer or publication-approval record found | OPEN; record reviewer, review outcome and publication approval |
| DEP-019 | Production build and public alias routing | Main Production deployment `dpl_GS5X7H3jAUSEMJqSJYDDiknURnzw` ERROR (`missing_root_layout`); alias remains on old feature deployment | BLOCKED; deploy only after authorized mainline integration and successful exact Production build |
| DEP-020 | Production canonical origin and indexing | Project environment lookup returned no variables; `NEXT_PUBLIC_SITE_URL` and `PUBLIC_INDEXING_ENABLED=true` are absent | OPEN; configure only after authorized origin/domain is verified; then test canonical, robots and sitemap |
| DEP-021 | Authorized hosting and operations | AzarOnline cPanel is the target direction; purchased plan/runtime, domain/DNS, staging, backup/restore, rollback and handoff are unverified | OPEN; obtain plan/runtime evidence and demonstrate Staging/restore/rollback |
| DEP-022 | Governance and independent review | PR #79 Draft; no formal independent review; rulesets API empty; branch-protection endpoint unavailable to integration; Issue #33 remains open | OPEN; independent review and owner/admin enforcement evidence required |
| DEP-023 | Backend/CMS/admin/persistence/media | Issue #42 remains open for client/host/API/data/privacy/security decisions | BLOCKED by Issue #42; not part of the static article increment |

Do not conflate Preview with Staging or Production. The current article candidate is technically validated but not released.


## Editorial and scope dependencies — 2026-12-25

| ID | Dependency / control | Current evidence | Status / exit condition |
|---|---|---|---|
| DEP-024 | Dama Gostar domain boundary and adjacent-topic classification | Editorial Governance v1.0.0 and eight-article register define core building-mechanical/HVAC scope, adjacent education, unconfirmed plumbing scope, and explicit separation from Sania Elevator and industrial/process HVAC | BASELINED; maintain this boundary in future content/service changes |
| DEP-025 | Iranian regulatory applicability for technical articles | Research identified Mبحث ۱۴ (accessible 1396 edition), Mبحث ۱۷ (fifth edition 1403), and Mبحث ۱۹ (fourth 1399 / fifth 1404 concurrent-use extension through end of 1405). Current applicable clauses/editions have not been independently reviewed by a qualified local reviewer for each article | OPEN for any local compliance claim; no current article may imply foreign DOE/EPA/GSA guidance is Iranian law |
| DEP-026 | Per-article technical approval | All eight current articles are L2; Articles 03 and 07 need heightened safety-language review; no named qualified reviewer or exact-version approval record exists | OPEN; complete the review register before marking editorial completion |


## DEP-027 — Vercel deployment approval and automatic Preview suppression — 2026-12-26

- **Dependency/control:** prevent unapproved Vercel Preview/Production deployments and deployment-triggering Git pushes.
- **Evidence:** root instructions and docs/engineering/VERCEL-DEPLOYMENT-APPROVAL-POLICY.md; owner-approved project update request for previewDeploymentsDisabled=true.
- **Status:** policy implemented; platform flag read-back unavailable through current project-read response. Do not assume suppression until independently verified. Git pushes remain gated if deployment suppression cannot be established.
- **Exit condition:** read-only evidence confirms Preview suppression, then verify a permitted branch push creates no Vercel deployment; do not run this test unless the owner explicitly authorizes the push and test action. Production deployment remains separately approval-gated.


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


## Dependency recheck — 2026-12-29

- DEP-003 remains OPEN/BLOCKING for legal/privacy/retention, numeric abuse limits/session recovery and final runtime/security evidence; it does not prevent the already owner-delegated non-production code candidates from remaining in Draft PRs.
- DEP-005/009/013: PR #79, #86 and #87 have exact-head CI evidence as recorded in Project Status v2.9.6. PR #88's CMS integration CI is pending; do not extend earlier PASS evidence to its head.
- DEP-007: shared AzarOnline cPanel is owner-confirmed; Node.js/Passenger/Next.js SSR, storage/worker feasibility and resource/process isolation remain unverified. Domain/DNS are deferred to final release, not current development blockers.
- DEP-011: Laravel session auth and admin UI source are implemented in PR #86/#87, but live host integration, private media access and Staging evidence remain open.
- DEP-012: backup/restore, monitoring, incident ownership and RPO/RTO remain open.
- New content governance dependency: the eight existing L2 articles remain Pending Technical Review; the CMS has no separate technical-review approval record. PUBLIC_CMS_CONTENT_ENABLED remains default-off until that gap and exact content approval are resolved.
- New integration candidate: PR #88 connects public services/articles/portfolio to Laravel public endpoints server-side; exact-head CI is pending. No content is exposed while the flag is false.


## Exact branch-chain recheck — 2026-12-29 (latest)

- PR #79 head a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b: Web, Browser and Docs SUCCESS.
- PR #85 head c921b228abe0b6d0024f0e9e45775ed8a99cd1ee: Documentation Integrity SUCCESS; provider schema nullable.
- PR #86 head e060a1ded5363154f65425bb74b0a9e9c377cbc3: PHP 8.4 job SUCCESS; MySQL 8 integration is running after a two-parent base-sync commit. Previous exact head 94ebab61090fb8c54d2dabe3d895726b064134be passed 68 tests / 2,277 assertions on PHP 8.4.29 and MySQL 8.0.46; do not extend that result to the synchronized head.
- PR #87 head c93f36ac1c4b08940fd1365947953bffda6f407e: Web and Docs SUCCESS; Browser running.
- PR #88 is stacked on PR #87; current head is 39c735be31492f590dd38accc106ff2c63f3bfc0 after branch sync and documentation refresh. Exact-head checks are pending. Previous head a72299209e662d3b649f3b6129297886bf3baf6b passed Web Quality (59 tests, zero dependency vulnerabilities, lint/typecheck/build success) and Documentation Integrity; Browser was cancelled by subsequent base synchronization and is not final evidence.

The backend notification provider is now nullable and not selected. SMS.ir remains a preferred candidate only; client account, sender line, plan, templates and owner approval remain absent. The admin UI displays «انتخاب نشده». No live send is permitted.

Company Skills v2 PR #42 remains Draft/open/unmerged at caea7a23b4b7f8e1c84561516a280fcc038fa35c (50 Skills). Issue #54: Level A/B1/B2 PASS; Level C NOT RUN/BLOCKED, specialist review and fresh owner approval outstanding. Dama's nine project-local pilot Skills remain pinned; no v2 adoption.

Issue #42 remains OPEN/BLOCKING for legal/privacy/retention, rate limits/session recovery, AzarOnline Node/Passenger/SSR and process/filesystem isolation, private media, worker/provider, Composer Lock/locked install, backup/restore, Staging, manual G4 and release approval.


## Final code-head verification — 2026-12-29

- PR #86 code head a7c0466e6f847b1041734198e624dcc8d822da14: PHP 8.4.29 and MySQL 8.0.46 both passed 68 tests / 2,278 assertions; Documentation Integrity passed.
- PR #87 code head c93f36ac1c4b08940fd1365947953bffda6f407e: Web 53 tests passed; Browser 59 passed / 4 expected skips; Docs passed.
- PR #88 code head 67211d314cb6bc01f8b6dbae80ccb282223fb7e7: Web 61 tests passed, zero dependency vulnerabilities, lint/typecheck/build passed; Browser 59 passed / 4 expected skips; Docs passed. Chromium axe WCAG 2.2 AA passed.
- PR #88's later branch commits are documentation-only. Documentation-only head 7c0851ff1a3d0dbe5ef2f1ed2250d83b40a6b20a passed Web, Browser and Documentation Integrity. No product code changed after the verified code head.
- CMS API runtime integration remains unverified because the public flag is false and no API_BASE_URL is configured in CI. Live API/Staging evidence remains required.
- Estimated technical implementation is now approximately 75–80%; release readiness remains materially lower. Issue #42 stays OPEN/BLOCKING.


## Consolidated worker/privacy/host checkpoint — 2026-12-29

- PR #89 verified product-code head 50da136c9b332c7ebdb4f32ed864db071447c8e5: PHP 8.4.29 and MySQL 8.0.34 each passed 75 tests / 2,313 assertions; Documentation Integrity passed on docs-only head 45c5760a7f3c92bf13cb50cda3ec7474e4f781b5.
- MySQL 8.0.34 is pinned to match the recorded AzarOnline host version. The worker remains manual and fail-closed; provider registry empty, delivery guard denies all sends, no cron/persistent worker.
- PR #88 current docs head ba2cc87e9574ac5a40b985d01e0ae7eb72ab1b83 passed Web, Browser and Documentation Integrity; code head remains 67211d314cb6bc01f8b6dbae80ccb282223fb7e7.
- New privacy, private-media and host-capability registers document actual data and remaining controls. Service-request identity/contact fields are ordinary DB columns; application-level field encryption is not evidenced.
- Host dossier: cPanel 136.0.28, PHP 8.4, MySQL 8.0.34, memory_limit 128 MB, no usable SSH/Terminal, cPanel Git HTTPS, File Manager, full/partial backups, one-minute cron minimum. Dama-specific cron, SSR, private storage, upload limits, restore and isolation remain unverified.


## 2026-12-30 — frontend/backend integration and UX dependency update

- Frontend chain: PR #79 → #87 → #88 → #91/#102; current Sprint 1 responsive work is PR #106 based on PR #102.
- Backend/contract chain: PR #85 → #86 → #89, with first-admin bootstrap PR #93 as a separate backend continuation.
- The two chains remain separate and unmerged. Do not treat API client code or backend feature tests as an integrated end-to-end journey.
- CMS flag and public request-intake flag remain disabled by default. A verified API base URL, isolated non-production Laravel runtime, matching Sanctum origin/session/CSRF configuration and DB migrations are prerequisites for integration testing.
- PR #106 corrects the reproducible 320×360 mobile menu overflow; exact-head Browser/Web checks are pending. Manual visual/device review and the owner's exact horizontal-overflow evidence remain separate.
- Article technical-review approval is not enforced by the CMS; all eight articles remain Pending Technical Review. Track a dedicated approval gate before publication.
- Redirect lifecycle remains incomplete under Issue #55. Issue #42 continues to block runtime/host/privacy/security/media/provider/Staging/release acceptance.


## 2026-12-30 — latest CI and content approval dependencies

- PR #106 head `5230777409807522e8e4222fb89b87c91820ecb4`: Web Quality #52784630901 SUCCESS; Browser Quality #52784630832 still in progress. The preceding Browser run established the 320×360 defect; CSS fix and lint cleanup are in the current branch.
- Do not close Issue #104 until exact-head Browser Quality passes and manual device/screenshot review covers the owner's reported horizontal issue.
- Issue #108 is the publication gate dependency for all eight Pending Technical Review articles; it requires a revision-bound technical review approval and separate editorial approval before publish.
- Issue #108 does not authorize public CMS activation; CMS remains disabled by default.


## Latest all-route CI dependency — 2026-12-30

- PR #106 current head `c02d13785ff0a5b7d5837d0861d82e612ff26a21`: all public/admin route reflow checks expanded to 14 widths; Web Quality SUCCESS, Browser Quality still running.
- The 320×360 short-height fix already passed on the preceding intermediate head; exact all-route Browser result remains the final automation dependency before manual visual/device review.
- PR #103 is closed as superseded. Keep PR #106 Draft until the latest Browser run and remaining visual acceptance gates are resolved.


## 2026-12-30 — responsive test runtime balance

- PR #106 head `06daad36442dc189718a328da34e20b9a32a9d7b`: Web Quality SUCCESS; Browser Quality still running.
- All public/admin routes now use seven representative widths; public menu item geometry retains 10 widths and admin navigation geometry retains 12 widths.
- The earlier 14-width per-route loop timed out at the Playwright test limit due to navigation volume, not a reported layout assertion. Do not increase test timeout to mask the issue; keep the balanced matrix and rerun.


## PR #106 per-route responsive validation — 2026-12-30

- Current head `388da5eef845d45a4f39e09d534a6a25acdf105e`: Web Quality SUCCESS; Browser Quality running.
- The combined admin route loop exceeded its per-test timeout in Firefox; it is now split into one test per admin route while preserving seven representative widths.
- The 320×360 short-height CSS correction passed on an intermediate head; exact latest Browser validation remains required.


## Responsive screenshot evidence dependency — 2026-12-30

- PR #106 validated head `388da5eef845d45a4f39e09d534a6a25acdf105e`: Web and Browser Quality passed; Browser 95 passed / 4 expected skips.
- Current head `15e87d6495f9c0300c482293ed05ec22fd4b4940` adds explicit screenshots for open public navigation at 360px, short-height public navigation at 320×360, and admin navigation at 360px. Web Quality passed; Browser Quality remains in progress.
- Remaining human gate: visual inspection of those open-menu states, real iOS Safari/Android Chrome and owner-device reproduction. Keep Issue #104 open.


## Open-navigation visual evidence — 2026-12-30

- PR #106 current head `15e87d6495f9c0300c482293ed05ec22fd4b4940`: Web + Browser Quality SUCCESS; Browser 95 passed / 4 expected skips.
- Artifact #18256133459 provides public menu (360px), short-height public menu (320×360), and admin navigation (360px) captures in Chromium, Firefox and WebKit.
- Selected screenshots visually inspected; all tested items/actions remain within panel bounds. Lower short-height content is internally scrollable; close remains at the top.
- Still outstanding: reproduce the exact owner-device report; real iOS Safari/Android Chrome; 200% zoom/reflow; manual G4.


## Dependency register update — 2026-12-31

| Dependency | Current verified state | Unblock condition |
|---|---|---|
| Frontend request/admin candidate (#110) | Exact head `8fac79f9598d9cff0b2b4dfb9e2f05e515ebec63`; Web/Browser/Docs all PASS. UI browser tests use API interception, not live integration. | Independent source/API review, integrated Laravel/MySQL/Sanctum browser/persistence evidence, manual UX/accessibility and G4. |
| Backend candidate (#86) | Exact head `a7c0466e6f847b1041734198e624dcc8d822da14`; PHP 8.4/MySQL 8 suite 68 tests / 2,278 assertions; Backend/Docs PASS. No committed composer.lock. | Commit reviewed lockfile; require `composer install --locked`; rerun exact-head checks and review. |
| Article publication gate (#108) | P1/open; eight articles Pending Technical Review; no revision-bound approval guard or approved reviewer qualification policy. | Owner-approved reviewer qualification/authority policy; technical review + separate editorial approval records; tests and public-route exclusion. |
| Redirect lifecycle (RED-005/006) | Article/Portfolio read redirects exist; Service redirect absent; atomic mutation and collision/loop protections not evidenced. | Contract-aligned implementation and feature tests across all three resource types. |
| Runtime/privacy/hosting (#42) | Open/blocking; AzarOnline Node/Passenger/SSR, storage/worker, auth/session, privacy/retention, backups/restore and monitoring unverified. | Evidence and owner/client decisions per Issue #42; no inferred host capability. |

Release guard: no Staging activation without explicit owner approval. Production requires successful Staging tests and separate explicit approval.


## Content publication and redirect candidate dependency graph — 2026-12-31

| Candidate | Depends on | Current exact head / checks | Integration boundary |
|---|---|---|---|
| PR #113 revision-bound article publication | PR #86 backend foundation | `084921ff18e88e92757d16d51bf4a34c59fa29c4`; Backend + Docs PASS | Draft/unmerged; allowlists and PUBLIC_ARTICLES_ENABLED remain false. |
| PR #114 remove public draft preview | PR #110 frontend request/admin branch | `3460501a7b947eeb41fd5ff2c338de51b91dfb7c`; Web + Browser + Docs PASS | Draft/unmerged; no private preview UI is introduced. |
| PR #115 admin publication review UI | PR #114 and PR #113 API contract | `bab6b9ae9d6c0ff68b73584208a136565bdb9bc2`; latest exact-head checks queued/pending | Draft/unmerged; integrated backend session/CSRF test still required. |
| PR #116 atomic slug redirect lifecycle | PR #113 | `30f6388f08a1825251a007f792cb6fce1fb74c20`; Backend + Docs PASS | Draft/unmerged; independent review and merge sequencing required. |

Release remains blocked by PR #86 composer.lock, Issue #42 runtime/security/operations gates, manual G4 and owner-approved publication authority. No Staging or Production action.


## Superseding authoritative execution checkpoint — 2027-01-01

### Current canonical article workflow
- PR #113 backend exact head `057d2233b3294ff9950854b5fdb9eefdfd31c18c`: PHP 8.4 and MySQL 8 each passed **75 tests / 2,334 assertions** (Backend Quality #53156482578); Docs #53156482605 passed. Composer lock is committed and installed with `composer install`; locked audit is clear. Technical/editorial allowlists are separate and empty by default; editorial approval must be by a different user; every technical decision/withdrawal clears prior editorial approval.
- PR #115 admin UI exact head `c27c5abbd15444e47633b54fc0903b6976349a0d`: Web #52955157322 PASS; Browser #52955157249 PASS (**106 passed / 4 skipped** across Chromium/Firefox/WebKit); Docs #52955157245 PASS. These are mocked API tests, not live session/CSRF integration.
- PR #114 preview hardening exact head `3460501a7b947eeb41fd5ff2c338de51b91dfb7c`: Web/Browser/Docs PASS; Browser **104 passed / 4 skipped**.
- PR #88 public CMS integration exact head `786db6628325e3f1b8415b148fce91ec7b8c2aaa`: Web/Browser/Docs PASS; Browser **59 passed / 4 skipped**. Sitemap derives only from filtered public API. Frontend and backend public flags remain false.
- PR #116 redirect lifecycle exact head `30f6388f08a1825251a007f792cb6fce1fb74c20`: Backend PHP/MySQL each **78 tests / 2,355 assertions**, Docs PASS. It is based on older PR #113 head `084921ff18e88e92757d16d51bf4a34c59fa29c4` and must be rebased/reconciled onto current PR #113 before integration.
- PR #106 responsive exact head `15e87d6495f9c0300c482293ed05ec22fd4b4940`: Web/Browser PASS (**95 passed / 4 skipped**); exact owner-device clipping remains unresolved.
- PR #110 current head `314022d859983034087092a9921782656149638b` has documentation commits without fresh exact-head CI. Earlier green checks on `b08598d0eba8ea508993136eeb94bc51d60ab4ea` do not validate the current head.
- PR #117 and PR #118 are closed as superseded duplicates. Canonical Issue #108 path is PR #113 + PR #115.

### Release and acceptance boundary
- Issue #42 remains P0 blocking: privacy/retention, auth/session/CSRF/CORS, rate limits, sanitizer/media/storage, AzarOnline runtime/isolation, workers/providers, backup/restore, monitoring and rollback are not evidenced.
- All eight educational articles remain non-public; no reviewer identity/qualification is assumed. Both `PUBLIC_ARTICLES_ENABLED=false` and `PUBLIC_CMS_CONTENT_ENABLED=false` remain off.
- No live API integration, public content activation, Staging or Production deployment is claimed. Staging is delegated once Issue #42 preconditions are evidenced, using isolated synthetic data. Production branch merge/release requires successful Staging acceptance and explicit owner approval.
- Issue #105 remains open; 28-row traceability is not acceptance and no completion percentage is published until each row is reconciled with exact evidence.


## Superseding ACDP-01 dependency state — 2027-01-01 20:41 +03:30

| Dependency | Current evidence | Remaining condition |
|---|---|---|
| Frontend request/admin (#110) | Exact head 54679100003e7db00b96a32b145d2e205eff5d48; Web/Browser/Docs PASS (66 source tests; 107 passed / 4 skipped) | Independent review, live Laravel/Sanctum integration and manual G4. |
| Backend foundation (#86) | Exact head ab7fe13a5f031403a9dcd3722b57fd2440bc2471; Composer lock committed; PHP/MySQL 68 tests / 2,278 assertions; Backend/Docs PASS | Independent review, runtime/security/host evidence and integrated frontend validation. |
| Article publication (#113/#115) | Backend 75 tests / 2,334 assertions per PHP/MySQL; frontend review UI 106 passed / 4 skipped; exact-head checks green | Owner-approved reviewer qualification policy; empty allowlists remain empty; integrated auth/session/CSRF; all eight articles remain non-public. |
| Slug redirects (#119) | Current PR #113 base; PHP/MySQL 80 tests / 2,384 assertions; Docs PASS | Independent review and frontend/live API redirect integration. PR #116 superseded. |
| Service route redirect/editorial preview (#124) | Web/Browser/Docs PASS; 66 source tests, 107 passed / 4 skipped; preview flag defaults false | Independent review; never enable draft preview without authenticated access control. |
| First administrator bootstrap (#126) | PHP/MySQL 79 tests / 2,351 assertions; Docs PASS; default-off, non-Production only | Independent security review and Issue #42 prerequisites; no live account creation. |
| Runtime/privacy/hosting (#42) | OPEN/P0; shared host direction confirmed, runtime/isolation/privacy controls not evidenced | Owner/client/host evidence for privacy/retention, Node/Passenger/SSR, Dama/Otragh isolation, session/CSRF/CORS/rate limits, private media, workers/providers, backups/restore, monitoring and rollback. |
| Owner-device responsive (#104) | Automated PR #106 Browser 95 passed / 4 skipped | Exact device/browser/orientation/screenshot reproduction, iOS/Android and 200% zoom/reflow/manual G4. |

No dependency above is accepted solely because a PR exists or CI is green. No Staging or Production state is inferred.


## Production admin session security candidate — 2027-01-01

PR #127 (Issue #42) exact head 285ca0a80b08be4ed94e8a19614618357d0873ba, based on PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471:
- Backend Quality #53173326273 PASS: PHP 8.4 72 tests / 2,286 assertions; MySQL 8 72 tests / 2,286 assertions.
- Documentation Quality #53173326289 PASS; Composer lock install and locked audit succeeded with no advisories.
- Production admin CSRF/login/logout/identity/protected routes fail closed until HTTPS APP_URL, non-empty APP_KEY, APP_DEBUG=false, database-backed encrypted sessions, Secure cookie, explicit SameSite and positive explicit lifetime, exact HTTPS CORS origins, and explicit non-local Sanctum stateful domains are configured. Wildcard/path-bearing CORS origins and wildcard/localhost stateful domains are rejected.
- The guard does not choose topology-dependent values. No host/env/database/account/deployment was changed. This is source-level behavior only; Issue #42 remains OPEN/P0 pending actual-host and privacy/isolation/operations evidence.
- PR #127 remains Draft/open/unmerged pending independent security review.


## Production admin session security guard — 2027-01-01

PR #127 exact head 285ca0a80b08be4ed94e8a19614618357d0873ba, based on PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471:
- Backend Quality #53173326273 PASS: PHP 8.4 72 tests / 2,286 assertions; MySQL 8 72 tests / 2,286 assertions.
- Documentation Quality #53173326289 PASS; Composer lock install and locked audit succeeded with no advisories.
- Production administrator CSRF/login/logout/identity/protected routes fail closed until explicit secure session, HTTPS APP_URL, exact HTTPS CORS origins, non-local Sanctum stateful domains and explicit SameSite/lifetime settings are valid. No topology-dependent values are selected by code.
- PR #127 remains Draft/open/unmerged pending independent security review. No host/env/database/account/deployment was changed. Issue #42 remains OPEN/P0; source-level guard is not actual-host evidence.


PR #127 final exact head 6395c847af0abc7ad4f4e5e8c6bd27f4c1a0daea passed Backend Quality #53174008510 (PHP 8.4/MySQL 8 each 74 tests / 2,290 assertions) and Docs #53174008506. Added regressions reject path-bearing CORS origins and localhost Sanctum stateful domains. Draft/open/unmerged pending independent review; source-level guard only, Issue #42 remains OPEN/P0.


PR #124 service slug route now uses permanentRedirect() for the backend 301 redirect metadata, producing a permanent 308 rather than temporary 307. Exact head 90d8e0d2c6210ebb63021daf67da5a44a015ef15: Web #53174121914, Browser #53174121869 (107 passed / 4 skipped), Docs #53174121935 all PASS. Live API/Staging integration remains open.
