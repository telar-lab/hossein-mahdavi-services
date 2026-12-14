# Engineering Event Log — HM-SERVICE-001

Repository: telar-lab/hossein-mahdavi-services
Log owner: Project Lead / Documentation Owner to be confirmed
Timezone: UTC unless otherwise stated.

Append material events. Do not silently rewrite history; corrections must identify the superseded entry.

| Date | Actor | Event type | Issue / PR / ADR | Branch / SHA / Environment | Evidence | Outcome / follow-up |
|---|---|---|---|---|---|---|
| 2026-12-12 | Engineering reviewer | Audit | Engineering System adoption baseline | main at c9b5959aa74319f3e535bcc4b1a6d50b6081d6fa | GitHub branch API and repository tree | Confirmed documentation-first main, open PR inventory, no project-local adoption registers in the expected locations; baseline outcome PARTIAL |
| 2026-12-12 | Engineering reviewer | Merge / architecture baseline | PR #37; ADR-0001; Issue #36 | PR head 801d4fe87345cf8c6966e64db3c01c8072e3dd01; merge SHA 1220bf834439c275330ee4f72526fd88bbd9048a | Exact-head Documentation quality run #48833900582 SUCCESS; post-merge run #48964568665 SUCCESS | Approved Phase 1 architecture ADR and documentation CI are now on main; branch protection remains disabled |
| 2026-12-12 | Engineering reviewer | CI verification | PR #45 / Issue #44 | PR head 4676b33f0aabbeacb82118ca68beee6a45ae6b87 | Web Quality run #48950483920 SUCCESS | Frontend foundation validates on its exact head; PR remains Draft/open/unmerged; no package-lock, browser QA, backend, Staging or Production evidence |
| 2026-12-12 | Engineering reviewer | Adoption record | Engineering System v1.0.0 | Candidate branch docs/engineering-system-adoption-hm-service-001 | Central immutable baseline 66d6cc02784a8145c165dcae26908dd74da2dedc | Project Profile, control/dependency registers, event log and handoff prepared in this adoption PR; do not mark adopted until reviewed/merged and baseline audit refreshed |
| 2026-12-12 | Engineering reviewer | Merge / project adoption | Issue / PR #46 | PR head dd138495cc6ba16b2e920366fd503f4ff8bfbfc5; merge SHA / main 2ef150310348c7b585989d79f9edb0cfd68868ef | Exact-head Documentation integrity run #48964921908 SUCCESS; post-merge run #48965037651 SUCCESS | Project Engineering Profile, Control Register, Dependency Register, Event Log, Current Handoff and docs index merged. Adoption records are canonical; conformance remains PARTIAL and unverified controls/blockers remain open. |
| 2026-12-12 | Repository contributor / engineering reviewer | Frontend quality hardening and content-integrity correction | Issue #44 / PR #45 | feat/44-phase1-application-foundation; exact head 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e | Web Quality #129 PASS (25 source tests, npm ci, npm audit 0 vulnerabilities, ESLint, TypeScript, Production Build); Documentation Quality #153 PASS; Browser Quality #43 PASS (20 passed, 4 intentional skips); artifact #16630760872 with 18 screenshots | SEO origin/indexing logic extracted and regression-tested; browser tests assert security headers, canonical/robots/sitemap and approved-only route behavior; unapproved About/service content withheld and service-detail slugs return 404. PR remains Draft/open/unmerged. |
| 2026-12-12 | Engineering reviewer | Accessibility test-strengthening | Issue #44 / PR #45 | Commit 13d8ce66c7fc45ba2210c14b4d9e0776a53c64e9 included in later PR head | Browser Quality #34 PASS on later exact head; axe assertion now fails on all WCAG-tagged violations rather than only serious/critical; current Browser #43 PASS | Strict axe check passed on all public routes in Chromium with no reported violations; Firefox/WebKit axe skips remain intentional and manual screen-reader checks remain NOT RUN. |
| 2026-12-12 | Engineering reviewer | Vercel preview verification | PR #45 / DEP-014 | Current PR head 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e; connected team context | GitHub PR contains a Vercel bot comment naming hossein-mahdavi-services-tests; connected Vercel project list and exact-SHA lookup return no linked project/deployment | Preview identity/source remains unverified. Do not claim current PR head is deployed; verify team/project/Git source before using any preview URL. |
| 2026-12-12 | Engineering reviewer | Vercel test-root project discovery | PR #45 / DEP-014 | Vercel project hossein-mahdavi-services-tests; rootDirectory=tests | GitHub Vercel bot comment reports Ready deployment and alias hossein-mahdavi-services-tests.vercel.app; current connected Vercel project/deployment lookup returns 404 | This is not the app at repository root and is not valid visual acceptance evidence. Verify owning team and correct rootDirectory before creating/using an app Preview. |
| 2026-12-12 | Engineering reviewer | CI infrastructure investigation | PR #45 / DEP-015 | Docs-only PR head 69a95392e4fd07682d9f1ea4fb06a7ff6999724a | Web Quality #138, Documentation Quality #162 and Browser Quality #52 completed with failure; GitHub job API reports runner_id=0, empty runner_name and steps=[] for all three jobs | No test step executed and no job logs exist. Treat as CI runner-allocation failure of unknown cause, not as application-test failure or PASS. Last validated code-bearing SHA remains 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e. Verify Actions availability/policy and rerun current exact head. |
| 2026-12-12 | Engineering reviewer | CI runner allocation investigation | PR #45 / DEP-015 | Last observed docs-only failure head 69a95392e4fd07682d9f1ea4fb06a7ff6999724a | Web Quality #138, Documentation Quality #162 and Browser Quality #56; GitHub job API shows runner_id=0, empty runner_name, steps=[]; jobs completed within 1–3 seconds | Confirms no runner was assigned and no test steps ran. Cause remains unknown; inspect Actions availability/account policy and rerun current exact PR head after resolution. Later branch changes are documentation-only. |

## Data handling

Do not record secret values, access tokens, private keys, payment credentials, session cookies or unnecessary personal/customer data. Record secure reference locations and owners only.

| 2026-12-12 | Engineering reviewer | Main branch and stacked PR synchronization audit | PRs #32/#34/#38/#40/#41; PR #47 | main SHA 7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe; main.protected=false | GitHub branches/main API; compare_commits for PR heads | Corrected stale main reference: 2ef150310348c7b585989d79f9edb0cfd68868ef is PR #46 adoption head, not current main. PR #47 merge SHA is current main. Open PRs #32/#34/#38/#40/#41 are 3 commits behind main; #34/#40 non-mergeable; #41 stacked on #34. |
| 2026-12-12 | Engineering reviewer | UI-only cleanup validation | PR #45 | Code-bearing SHA 04dc6adb352c888dbca0a1328014d40c1d67351b | Web Quality #131 PASS; Documentation Quality #155 PASS; Browser Quality #45 CANCELLED | Decorative pending-state glyph removed; Web/Docs checks passed; Browser must be rerun before claiming latest code fully green. |
| 2026-12-12 | Engineering reviewer | Current PR-head runner investigation | PR #45 / DEP-015 | Current docs-only head 5d57582c8ee764681e9d75ff33331708b8a04cbc | Web #155, Docs #179, Browser #69; runner_id=0, empty runner_name, steps=null, no logs | No workflow step ran. Current PR head is NOT VERIFIED. Last full green remains 165ab; last code-bearing cleanup 04dc has Web/Docs PASS and Browser CANCELLED. |

| 2026-12-12 | Engineering reviewer | Vercel Preview verification | PR #45 / DEP-014 | feat/44-phase1-application-foundation; exact SHA a1ae275cff00d03ac770e14c8961424514e715f0; deployment dpl_Fa3EMpXnvKDBVPAjvH4yeDpx96BB | Vercel get_git_deployment_context, get_project, get_deployment and build events; linked repo telar-lab/hossein-mahdavi-services; entrypoint "."; READY | Confirmed real Next.js app Preview for exact PR head. Build completed with TypeScript and 11 static routes. SSO protection enabled; Preview is not Production (target=null; project live=false). Reviewer access remains to be verified. |
| 2026-12-12 | Engineering reviewer | Exact-head CI rerun | PR #45 / DEP-015 | PR head a1ae275cff00d03ac770e14c8961424514e715f0; Web #158, Browser #72, Docs #182 | GitHub rerun_failed_workflow_run_jobs returned success for request; subsequent job inspection shows all three attempts completed failure with steps=null and logs unavailable | Rerun did not restore runner allocation. No test steps executed; current exact-head CI remains NOT VERIFIED. Investigate GitHub Actions/account runner access; do not classify as code failure or PASS. |
| 2026-12-12 | Engineering reviewer | Runtime parity observation | PR #45 / DEP-017 | Vercel project hossein-mahdavi-services; GitHub Actions workflows | Vercel project settings report Node 26.x; GitHub workflows configure Node 22; Vercel Preview build succeeded | Record runtime mismatch for explicit Node baseline decision; no runtime setting changed. |

| 2026-12-12 | Engineering reviewer | Latest Preview and CI reconciliation | PR #45 / DEP-014 / DEP-015 | PR head a9c3c608272ad473cd2f0dfc4d74ef5f78091e16; deployment dpl_F37WyZuVtMAjBoFtajiMsteinNLT | Vercel get_deployment confirms READY for exact SHA; Vercel build logs show successful deployment; GitHub runs Web #164, Docs #188, Browser #78 and reruns show failure before steps with steps=null/no logs | Exact current assessment Preview is available but SSO-protected; no anonymous access assumed. Current-head CI remains NOT VERIFIED due repeated runner-allocation failure; no test steps ran. |

| 2026-12-12 | Engineering reviewer | Browser toolchain pinning | Issue #44 / PR #45 / DEP-013 | Code-bearing SHA f44fdccf113e3d1061e6bb15b695727b46afadf9; .github/workflows/browser-quality.yml | Exact workflow install command pins @playwright/test@1.66.0 and @axe-core/playwright@4.14.1; application dependencies continue through npm ci | Tool versions are pinned in workflow; exact-head CI verification is pending because Browser Quality #49017061357 and its rerun failed before executable steps. DEP-013 remains open pending successful execution. |
| 2026-12-12 | Engineering reviewer | Vercel Preview verification | PR #45 / DEP-014 | Code-bearing SHA f44fdccf113e3d1061e6bb15b695727b46afadf9; deployment dpl_3rSje2uPuerUSnr5teVVCWyLHh4u | Vercel get_deployment confirms READY; repository telar-lab/hossein-mahdavi-services; branch feat/44-phase1-application-foundation; project Next.js/root "." | Exact code SHA has a READY Preview. SSO protection is enabled; reviewer access remains to be confirmed. Preview is not Production. |
| 2026-12-12 | Engineering reviewer | Actions rerun investigation | PR #45 / DEP-015 | Code-bearing SHA f44fdccf113e3d1061e6bb15b695727b46afadf9; Web #167, Docs #191, Browser #81 | GitHub rerun requests accepted; Browser rerun failed again with steps=null/no logs; Web and Docs reruns queued at last check | Runner allocation remains unresolved. No current exact-head test result is claimed. |

| 2026-12-12 | Engineering reviewer | Current docs-only head CI verification | PR #45 / DEP-015 | Docs-only head 6cc853bf6e913f532661520446eb88796dfca1ec; Web #171, Docs #195, Browser #85 | GitHub job metadata: all three failed with steps=null and logs_url=null; rerun requests accepted, then all three again failed before executable steps | Confirms persistent Actions runner-allocation failure on current docs-only snapshot. No tests ran; do not report PASS or application-test failure. |
| 2026-12-12 | Engineering reviewer | Latest branch Preview verification | PR #45 / DEP-014 | Docs-only head 6cc853bf6e913f532661520446eb88796dfca1ec; deployment dpl_8ARva7uHP4tCZWvakgnLNKzeLb24 | Vercel get_deployment confirms READY for exact SHA; linked repo telar-lab/hossein-mahdavi-services, Next.js root "."; SSO protection enabled | Current branch snapshot has a READY Preview, not Production. Authorized reviewer access and manual browser QA remain outstanding. |

| 2026-12-12 | Engineering reviewer | Existing Production deployment discovered | PR #45 / DEP-018 / GOV-03 | Vercel project hossein-mahdavi-services; deployment dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ; SHA 69a95392e4fd07682d9f1ea4fb06a7ff6999724a | Vercel get_deployment reports READY, target=production, source branch feat/44-phase1-application-foundation, aliases include hossein-mahdavi-services.vercel.app and hossein-mahdavi-services-mohammad-goli-talari.vercel.app; Vercel domain record reports hossein-mahdavi-services.vercel.app verified; GitHub repository default branch=main | Exact R3 approval, Vercel Production Branch setting and public reachability are not verified. No pause/rollback/alias/domain/configuration change performed. Stop further Production operations pending owner confirmation. |

| 2026-12-12 | Engineering reviewer | Latest branch CI and Preview snapshot | PR #45 / DEP-014 / DEP-015 | Docs-only head 79c8f8cda229eca856bfccad4db2ba7933eccb07; Preview deployment dpl_HCHD5D2DiZLprGZh6rwi9rr5FATn | GitHub Web #180, Docs #204 and Browser #94 failed before executable steps with steps=null/no logs; Vercel get_deployment confirms READY for exact SHA | Current branch snapshot has READY SSO-protected Preview; CI remains NOT VERIFIED due repeated runner-allocation failures. Existing Production-target deployment from feature branch remains a separate BLOCKED R3 finding. |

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


## Event — 2026-12-13: test assertion alignment and exact-head verification

- Inspected current `site-header.tsx`, `site-footer.tsx`, homepage and public foundation tests.
- Found two stale source assertions: outdated homepage copy and retired `.header-cta` CSS selector. Updated them to the current approved copy and `.header-call` selector.
- Commit: `8d2aadb34588f3adf789b6953241700791cda3f0`.
- Exact-head Web #212 (`49028745196`), Docs #236 (`49028745232`), Browser #126 (`49028745258`) all failed before executable steps; no tests ran.
- Preview `dpl_9G6UcDAMwLDHquNY7tbYpJLiAeR7` is READY on prior head `2156930`; it includes the same application runtime code but not the test-only commit.
- Fresh Preview for `8d2aadb` blocked by HTTP 402 daily quota. No visual acceptance or merge.

## Event — 2026-12-13: mobile navigation focus restoration

- Identified keyboard-focus loss when Escape or the close button hid the mobile menu.
- Added `useRef<HTMLButtonElement>` for the toggle and focus restoration in both close paths.
- Added regression assertions in `tests/public-foundation.test.mjs`.
- Commits: `7c011ec` (component), `456960e` (test).
- Exact-head Web #215, Docs #239, Browser #129 failed before steps/logs; no tests executed.
- Preview and human visual/accessibility acceptance remain pending.

## CI coverage statement correction — 2026-12-13

- Inspected all three workflow definitions and found the Documentation Quality workflow still echoed an obsolete statement that the repository had no application source and that frontend/browser checks were not yet present.
- Corrected `.github/workflows/docs-quality.yml` to accurately assign frontend checks/builds to Web Quality, browser/responsive/accessibility checks to Browser Quality, and reserve backend/database/API checks for when those layers are implemented.
- Workflow fix commit: `3c55712bff2cbe016f01189449bf57ebd6c0e2e2`.
- Current PR #48 remains Draft/open/unmerged. Latest known exact-code CI (before this docs-only workflow wording fix): Web #215, Docs #239, Browser #129 all failed before executable steps; no logs and no tests ran.
- No conclusion about root cause of GitHub runner failures.

## Event — 2026-12-13: research-led design reset and autonomous execution protocol

- Owner confirmed that the prior visual design process was not professional or methodologically sound and directed a full restart of the design path.
- Decision: previous Figma file, palette, components, tokens and artboards are exploratory only; not approved for implementation or design-to-code.
- Added preliminary category-specific competitive UX research: `docs/02-ux/COMPETITIVE-UX-RESEARCH-BASELINE.md`. Findings are explicitly bounded as secondary research; no controlled conversion claims or fabricated competitor/customer facts.
- Updated `UI-UX-SPECIFICATION.md` and `DAMA-GOSTAR-DESIGN-SYSTEM-V1.md` to supersede the prior Figma implementation direction and define the research → UX architecture → three visual concepts → selected direction → design system → complete responsive prototype → design-to-code sequence.
- Added `docs/engineering/AUTONOMOUS-EXECUTION-PROTOCOL.md`: orient → choose → execute → verify → correct → record → continue. Routine next-step approval is not required; material business decisions, missing client facts, irreversible actions and permission boundaries remain approval gates.
- Figma MCP Starter call quota currently blocks further file inspection/editing. No claim is made that the previous Figma file has been re-audited or that new concepts have been created.
- PR #48 remains Draft/open/unmerged. No code, merge, Preview, Production, DNS, backend, persistence or admin-auth change is authorized by this design reset.


## Event — 2026-12-13: UX architecture baseline drafted

- Created `docs/02-ux/UX-ARCHITECTURE-AND-JOURNEYS.md`.
- Defined four audience-intent models, five core journeys, proposed public sitemap, service detail/page composition rules, request-form field hierarchy, admin operational journeys, responsive matrix, accessibility requirements, and a content-evidence matrix.
- Explicitly separated confirmed project scope from client facts still requiring verification; no invented portfolio, testimonials, credentials, coverage, emergency availability, booking, or scheduling claims.
- This is a proposed architecture baseline, not a final client content approval or visual design sign-off.


## Event — 2026-12-13: direct HVAC reference teardown

- Inspected live page structure and public content for Guin Service, Hargrave Heating, Lozier Heating & Cooling, Taunton Trades, and Evergreen Home Heating & Energy.
- Recorded the comparison, transferable patterns and non-transferable proof claims in `docs/02-ux/COMPETITIVE-UX-RESEARCH-BASELINE.md`.
- Key findings: dedicated service pathways, clear request actions, residential/commercial segmentation where operationally meaningful, evidence-backed trust sections, and genuine project proof.
- Explicit boundary: competitor claims (24/7 service, ratings, years, credentials, partners, guarantees, rebates, etc.) must not be copied to Dama Gostar without client evidence. Phase 1 request intake is not live appointment booking.
- This is a structural/content teardown, not a viewport screenshot, interaction or accessibility audit.


| 2026-12-13 | Engineering reviewer | Alternative design-tool production / three visual directions | PR #48 / design exploration | MagicPath project 482790104532922368; components 482812153548640256 / 482812161438126080 / 482812168727830528 | Three independent RTL Persian React components built successfully; MagicPath build status completed for revisions 482812153548640257, 482812161438126081, 482812168727830529; each rendered preview opened and visually inspected | Figma quota was not treated as a blocker. Three visual hypotheses produced: A Editorial Architecture, B Human Service Documentary, C Technical Precision. Preview renders are concept exploration only; no client approval, content verification, mobile/keyboard/screen-reader/contrast QA, production implementation or deployment. Existing application repo code, Vercel, DNS, backend, and production were not changed. |


| 2026-12-13 | Engineering reviewer | Source audit of concepts A/B/C and synthesis concept D | MagicPath project 482790104532922368 | Components 482812153548640256 / 482812161438126080 / 482812168727830528 reviewed from source + rendered preview; new D component 482813757270147072 revision 482813757270147073 | Found A/B dead #work/#journal anchors, A/B/C fabricated 01100000000 telephone links, and no request forms. Built D Human Engineering Hybrid; MagicPath build completed; preview opened and visually inspected. Static checks: all D anchors resolve; no phone placeholder; form present; explicit non-persistence disclosure; focus styles, skip link and mobile-menu semantics present. | D is recommended working direction, not client-approved. Responsive breakpoints exist in source but no actual viewport browser test; keyboard/screen-reader/contrast QA incomplete. Form is demo-only, not connected to backend. No application repo code, Vercel, DNS, domain, backend, persistence or Production changed. |


| 2026-12-13 | Engineering reviewer | Public page-template expansion | MagicPath project 482790104532922368 | D1 service-detail component 482816300855476224 / revision 482816300855476225; D2 portfolio+journal component 482816309827080192 / revision 482816309827080193 | Both components built successfully with TypeScript/Vite. D1 covers service hero/details/process/FAQ/request CTA; D2 covers portfolio listing/filter and journal listing/tab. | Preview inspection was blocked by MagicPath quota exhaustion (50/50); no rendered visual QA. Placeholder links and editorial/demo content still require review. No app repo, backend, database, Vercel, DNS, domain or Production changes. |


| 2026-12-13 | Engineering reviewer | Exact-head CI status audit | PR #48 / head a83fe77c805fb5a84f13a69411116acec8c0f61f | GitHub Actions runs 49101292055 Documentation quality, 49101292060 Browser Quality, 49101292086 Web Quality | All three runs report completed/failure for the inspected head. Combined commit status separately reports Vercel success. | Job-log download and run-artifact listing returned 404/empty results, so the failing step/root cause cannot be established from available evidence. Vercel success is not a substitute for application checks. No CI retry could be started (GitHub returned 404). Do not label these checks as application failures or runner failures without logs; status remains FAIL/UNDIAGNOSED. PR remains open, Draft, unmerged. |


## CI retry follow-up — 2026-12-13

Correction to the earlier retry note: the first retry request used an incorrectly spelled repository slug and returned 404; this was an invocation error, not evidence that GitHub Actions write access was unavailable. The three jobs were subsequently retried against the correct repository and GitHub accepted all three retry requests. New job IDs: Web Quality 151042418393, Browser Quality 151042424145, Documentation integrity 151042431813. All three retry jobs again concluded failure, with the Jobs API returning empty step arrays and no logs URL; log downloads returned BlobNotFound/404. This is consistent with a pre-step job failure but does not prove its cause. Root cause remains undiagnosed; no source changes were made to guess at a fix.

| 2026-12-13 | Product/UX | Phase 1 admin panel specification | docs/02-ux/ADMIN-PANEL-UX-SPECIFICATION.md | Defined one-admin route map, shared shell, login, dashboard, request inbox/detail, request status lifecycle, content management, general settings, responsive/accessibility/security acceptance, and out-of-scope guardrails. | Read existing architecture, API and security baselines. Confirmed no admin route entrypoints currently exist in inspected application paths. Specification only; no admin UI, backend, database, or authentication implementation added. |



| 2026-12-13 | Delivery/Vercel | Preview alias and deployment-volume audit | Vercel project `hossein-mahdavi-services`; PR #48 | Verified correct current PR Preview alias: `hossein-mahdavi-services-git-feat-3-960560-mohammad-goli-talari.vercel.app`, latest deployment READY at SHA `fa7bb61ebf4d5f9e5719580264dc61425a88ea7e`. The previously surfaced `...git-feat-4-c878c9...` alias resolves to a Production deployment built from base branch `feat/44-phase1-application-foundation` at SHA `863a42e79ab88b879759bb9e8ba09314cf3de989`; project root production domain resolves to SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a` on that same base branch. PR #48 remains open/Draft/unmerged. | Audited Vercel project, deployment history filtered to PR branch, exact deployment metadata, aliases, PR diff. 77 unique commit deployments returned: 51 READY, 26 CANCELED. Every commit SHA generated its own deployment record; numerous sequential docs/handoff commits caused the volume. Latest commits are docs-only, so they do not produce visible UI changes. PR diff has 29 files, including public page/CSS/component/test changes; MagicPath D/D1/D2 remain prototypes and are not integrated in app source. No alias, production domain, Vercel project setting, or Production deployment was changed. |
| 2026-12-13 | Engineering agent | Skills adoption pilot | Central Engineering System PR #27; Dama Gostar PR #48 | Project branch `feat/35-premium-public-ux`; source snapshot central SHA `75b163b47a2a2ab358ecffee4de447a2992a29cb`; project parent before adoption `af4537e6ee668d9906604280726316186ba851da` | Nine central Skills copied into `.agents/skills/`; `AGENTS.md`, project status, handoff and adoption record updated | Provisional Codex repository-local pilot only. Central PR #27 remains Draft and Actions runner allocation is blocked; no central release or Skill validation is claimed. No application source or design assets changed. Figma View seat remains an edit blocker. |
| 2026-12-13 | Engineering agent | Exact-head CI refresh | PR #48 / provisional Skills pilot | `ddf5410b30f77c5627e562a767c0a385b6846ecc` | Web #254 run 49113710123; Docs #278 run 49113710129; Browser #168 run 49113710128; Jobs API returns `steps=null` for all three | All workflows failed before steps were exposed. No tests ran and no PASS is claimed; root cause remains unknown. User account Billing/Actions and repository Actions policy review is required. |
| 2026-12-13 | Engineering agent | Free-tier constraints and exact-head CI diagnosis | PR #48 / Dama Gostar Skills pilot | `933c1c832088fa49c115dbc7652e72e39e6044fd` | Owner supplied GitHub Billing view: GitHub Free $0, gross metered usage $12, included usage $12, next payment due blank; repo usage Otragh $8.84, hossein-mahdavi-services $2.05, engineering-system $1.11. Exact-head Web #257 (49113863035), Docs #281 (49113862990), Browser #171 (49113862976) all failed; job step arrays empty; log downloads BlobNotFound/404. | Included usage appears fully consumed for this period, but billing view does not prove root cause. No checks ran; no application failure or PASS inferred. No paid plan/seat/runner/payment changes. Continue with free/local checks and preserve all test gates; Figma remains free-tier/View-only until available editing capability can be used without purchase. |


## Exact-head execution refresh — 2026-12-13

- Verified PR #48 implementation branch: `feat/35-premium-public-ux`; observed latest working SHA: `d1b8f1df676a1f3d0518d0d1a4b722c6aeb3663f`. PR #48 remains OPEN / DRAFT / unmerged and targets `feat/44-phase1-application-foundation`.
- Vercel Preview deployment `dpl_C5Sy6cPRa8L9q5wsBePmot9WRSpd` is **READY** for this exact SHA, with `target=null` (Preview). URL: https://hossein-mahdi-services-mehfhwv1e-mohammad-goli-talari.vercel.app. Deployment metadata confirms Next.js and Git source branch/SHA. This is build/deployment evidence only; it is not visual, functional, accessibility, reviewer-access or Production acceptance.
- Exact-head GitHub Actions runs: Documentation quality `49133539223`, Web Quality `49133539271`, Browser Quality `49133539228`. All completed with failure; the Jobs API returned `steps=null` and `logs_url=null` for all three jobs. No test/build/browser command is evidenced as executed. Mark exact-head CI **NOT VERIFIED / BLOCKED**, not application-test failure and not PASS. Root cause remains undiagnosed.
- No independent PR review submissions are present. Manual rendered review, required viewport matrix, keyboard, screen-reader, 200% zoom/reflow, rendered contrast, cross-browser QA and owner visual sign-off remain open.
- Current design gate: MagicPath A/B/C and D/D1/D2 are exploratory only. The previously recommended D direction uses the superseded green/sage/ivory/copper palette and cannot be treated as an approved implementation handoff. The owner-approved logo/banner palette is now the canonical direction, but no revised high-fidelity design has been validated against it.
- Tool constraints: MagicPath external-agent API quota is exhausted (50/50); Figma remains Starter/View-only. No paid upgrade, billing change or seat purchase is authorized. Do not retry quota-consuming design calls or claim new prototype inspection. Continue with repository-owned evidence and free/local verification only.
- Admin remains specification-only; no route, authentication/session, API, database, persistence or CRUD implementation. Issue #42 contracts remain a prerequisite. Request submission stays inactive.
- No merge, Production promotion, domain/DNS, project settings, backend, database, billing, paid tool or access changes were performed.

| 2026-12-13 | Project owner / engineering reviewer | Direction-level visual rejection and art-direction reset | PR #48 / Issue #35 | `feat/35-premium-public-ux`; observed PR head `4c83375a3d6365e9f4b0fafa14e5f296e15828c9` | Owner feedback; source-level review; `OWNER-FEEDBACK-VISUAL-DIRECTION-RESET-2026-12-13.md`; `DAMA-GOSTAR-ART-DIRECTION-V2.md` | Previous visual outcome rejected, not eligible for polish-only acceptance. v2 composition blueprint documented; v1 green palette marked superseded. No application redesign, merge, Production, DNS or asset mutation claimed. Next: implement the new composition using canonical assets and complete rendered visual QA. |

| 2026-12-13 | Engineering reviewer | Home visual implementation | PR #48 / Issue #35 | `feat/35-premium-public-ux`; code checkpoint `b44838178b8b181ec2822f0f3a0d6d8f04a32cbc` | `src/app/page.tsx`, `src/app/globals.css`, `tests/editorial-activity-layout.test.mjs`; Actions runs 49145082565 / 49145082530 / 49145082534; Vercel combined status | Implemented first asymmetric Art Direction v2 Home cover, canonical emblem plate, responsive layout, labelled cooling/heating cues, reduced-motion-aware transitions, accessible focus token and source-level regression assertions. All three Actions jobs failed before executable steps (`steps=null`); Vercel reported build-rate limit. No tests/build/browser execution or visual QA is evidenced. PR remains Draft/open/unmerged. |

| 2026-12-13 | Engineering reviewer | Remaining public route composition | PR #48 / Issue #35 | `feat/35-premium-public-ux` | `src/app/services/page.tsx`, `about/page.tsx`, `contact/page.tsx`, `portfolio/page.tsx`, `blog/page.tsx`, `request-service/page.tsx`, `src/app/globals.css`, `tests/editorial-activity-layout.test.mjs` | Re-composed all remaining Phase 1 public routes with distinct v2 editorial structures and responsive styles. Preserved verified-only content: no invented history, credentials, projects, testimonials, articles, contact channels or form success. Updated regression assertions and removed an unused import. Latest observed CI/Vercel failures remain pre-step/build-rate-limit; later code has not been built or browser-verified. PR #48 remains Draft/open/unmerged. |

| 2026-12-13 | Engineering reviewer | Exact-head verification checkpoint | PR #48 / Issue #35 | `271c4613aebee286959fc3cc7a411d2df44db6d9` | Actions runs 49146122643 / 49146122946 / 49146122654; Vercel status | All three jobs failed before executable steps (`steps=null`, `logs_url=null`); Vercel status failure. No tests/build/browser QA can be claimed as executed. PR remains Draft/open/unmerged. |


## Vercel Preview and exact-source build verification — 2026-12-13

- Fresh PR metadata: #48 remains OPEN / DRAFT / unmerged; branch `feat/35-premium-public-ux`; current PR head `4689986ed2cc084a1dfaf21fb30d0eb7d9b05b70`; base `feat/44-phase1-application-foundation`.
- Vercel Hobby team/project were confirmed: `mohammad-goli-talari` / `hossein-mahdavi-services`. No plan, billing, project settings, aliases or domain configuration was changed.
- A READY Preview was found for this branch: deployment `dpl_2TZE3ofEP8DnegFArSBMA3MzpK5z`, URL https://hossein-mahdavi-services-ki4g2kc9l-mohammad-goli-talari.vercel.app. Branch alias: https://hossein-mahdavi-services-git-feat-3-960560-mohammad-goli-talari.vercel.app.
- Deployment source SHA is `cd5af7cbd5ad6d913e7ee0ce228a4422318a0319`. GitHub comparison confirms current PR head is exactly 3 commits ahead, with only documentation files changed: `PROJECT-STATUS.md`, `event-log.md`, and `current.md`. No application source files changed between the deployed SHA and current PR head; therefore the deployed build validates the same application source tree, but not the newer documentation commits.
- Vercel build logs confirm: Next.js 16.5.1; `npm run build` / `next build`; compilation succeeded; TypeScript completed; all 11 static/SSG routes generated; build completed and deployment reached READY. This is successful build/deployment evidence for the unchanged application source tree, not visual, functional, accessibility or owner acceptance.
- Exact-current-head GitHub Actions runs: Web Quality `49146193138`, Browser Quality `49146193187`, Documentation quality `49146193104`; all concluded failure before steps were exposed. Their jobs (`151182307400`, `151182307399`, `151182306799`) report `steps=null` and `logs_url=null`; log download returned BlobNotFound/404. No test, browser or documentation workflow command is evidenced as executed. Root cause remains undiagnosed.
- The combined GitHub status for exact PR head still reports Vercel failure, while the latest branch deployment is independently confirmed READY on the code-identical ancestor. Preserve both facts; do not mislabel Actions as an application test failure or infer CI PASS from the Vercel build.
- Browser screenshot/manual QA remains NOT RUN: no rendered screenshot evidence has been captured. Project SSO protection is enabled for non-custom domains; if the Preview prompts for authentication, access may require the authorized Vercel session. No SSO/protection settings were changed.
- Next: use the READY Preview to inspect each public route at mobile/tablet/desktop, then perform keyboard, screen-reader, zoom/reflow, contrast and interaction checks; record actual evidence and defects. PR #48 remains Draft/open/unmerged. No Production, merge, DNS/domain, backend/API/database/auth or canonical artwork changes.


## Post-documentation-sync Actions checkpoint — 2026-12-13

- Current PR head after the documentation sync: `0606c97e6247f6bcbaaf9ceecfde803a64339b4b`.
- GitHub compare from the READY Preview source SHA `cd5af7cbd5ad6d913e7ee0ce228a4422318a0319` to this head shows seven commits and only four documentation paths changed: Project Status, Art Direction v2, Event Log and Current Handoff. No application source files changed; the successful Vercel build remains applicable to the current application source tree.
- New exact-head Actions: Browser Quality run `49147692164` (job `151187111476`), Documentation quality run `49147692151` (job `151187111069`), Web Quality run `49147692152` (job `151187111106`). All completed with failure before executable steps; each job reports `steps=null` and `logs_url=null`. No workflow checks are evidenced as executed. Root cause remains undiagnosed.
- Keep the distinctions explicit: Vercel Preview is READY and its build succeeded for the unchanged application source; GitHub Actions remain BLOCKED / NOT VERIFIED; rendered browser and accessibility QA remain NOT RUN.
- PR #48 remains Draft/open/unmerged. No merge, Production, domain/DNS, Vercel configuration, billing, backend/API/database/auth or canonical artwork change.


## Accessibility source correction — nested main landmark — 2026-12-13

- Static source review found that the root layout already provides the document's single `<main id="main-content">`, while six public route components also rendered nested `<main>` elements. This created invalid nested main landmarks and a screen-reader landmark issue.
- Corrected Services, About, Contact, Portfolio, Blog and Request Service page wrappers to use non-landmark `<div>` containers; the root layout remains the sole main landmark.
- Added a regression test to `tests/editorial-activity-layout.test.mjs` asserting that the root main landmark exists and none of those six route files introduce another main landmark. The assertion regex was checked and corrected.
- Application-source correction and regression test are committed through `805ad4e8ddca124df08626732dc1330d417324dc` (current source checkpoint). The source edits are present in PR #48; no local test command was executed in this environment.
- Exact-source GitHub Actions on this commit: Web `49147898725`, Documentation `49147898730`, Browser `49147898729`; all completed with failure before steps. Jobs `151187769171`, `151187769455`, `151187769397` each report `steps=null` and `logs_url=null`; no tests or browser checks are evidenced as executed.
- Vercel combined status for this code SHA remains failure with the previously observed build-rate-limit/upgrade target. No deployment was found for this exact source SHA. The latest READY Preview predates this source correction and must not be used as evidence that this fix was built or rendered.
- Continue with free-tier paths only. Do not upgrade or create a billable Vercel Sandbox. PR #48 remains Draft/open/unmerged. No Production, DNS/domain, Vercel settings, billing, backend/API/database/auth or canonical artwork changes.


## Owner clarified premium full-company website direction — 2026-12-14

The owner explicitly clarified that the target is not a simple/minimal corporate brochure or a set of service cards. References: Pure Air Cooling & Heating (https://www.pureair-coolingheating.com/), KONE (https://www.kone.com/), and Schindler (https://www.schindler.com/en.html). These are quality/experience references, not templates to copy.

Required outcome: a complete, visually compelling, credible company experience where visitors immediately understand Dama Gostar's offering, identify the solution relevant to their need, find important information easily, and reach a clear contact/request path. Visual impact, usability, findability and accessibility are equally important; the site must be rich without clutter and distinctive without imitation.

Reference lessons recorded in Art Direction v2 §12: Pure Air's practical service-to-action journeys; KONE's brand confidence, editorial storytelling and breadth; Schindler's clear product taxonomy and audience-aware pathways. The website must support need-based journeys (new system/equipment, repair/maintenance, building mechanical project, planning/specification, company/project evaluation, fast contact), only where client-confirmed services permit.

This supersedes any sparse/minimal interpretation of the prior direction. Do not continue isolated visual fixes or further page coding until the team has completed: full sitemap and audience/task matrix; confirmed service taxonomy/content model; Home page storyboard; two materially distinct visual composition directions; reusable page/component system; desktop and mobile compositions; asset/content gap analysis. Then implement the selected direction and review rendered desktop/mobile output with the owner.

No unsupported company claims, fake projects, testimonials, photography or performance metrics. No merge, Production, domain/DNS, backend activation or paid tooling authorized. PR #48 remains Draft/open/unmerged. Full requirements are in `docs/02-ux/DAMA-GOSTAR-ART-DIRECTION-V2.md` §12.


## Content, SEO and visual-system design package — 2026-12-14

Owner requested a richer, image-led, content-led website with purposeful scroll motion and reusable UI components. Repository audit was completed before drafting. The current content baseline identifies its initial business information as supplied by Amirhossein Mahdavi and relayed by the project owner; do not misattribute it as a direct client quotation.

New documentation committed on this branch:
- docs/02-ux/DAMA-GOSTAR-CONTENT-AND-SEO-PLAYBOOK-V1.md — audience/task model, public sitemap and index gates, homepage storyboard and Persian copy, proposed cooling/heating/building-systems/maintenance page drafts, About and Contact copy, FAQ candidates, article roadmap, technical SEO checklist, image provenance and approval queue.
- docs/02-ux/DAMA-GOSTAR-MOTION-AND-COMPONENT-SPEC-V1.md — scroll-reveal behavior, timing tokens, reduced-motion rules, page motion storyboards, reusable component inventory, header/footer requirements, image component contract, accessibility/performance acceptance and shadcn/ui adoption guidance.
- docs/02-ux/DAMA-GOSTAR-VISUAL-DIRECTIONS-V1.md — two materially different directions: Architectural Cinema and Editorial Engineering Journal, with trade-offs and selection criteria.

Important content facts reconciled:
- Primary phone 09054945338 and hours 08:00–20:00 on working days excluding holidays are confirmed for public contact.
- Service areas (Sari, Qaemshahr, Neka, Behshahr, Babol, Juybar and nearby areas) were received but their coverage and public-display approval remain pending; do not publish them.
- WhatsApp, email, public street address, social URLs, detailed final service catalogue, projects, testimonials, credentials, warranties and performance metrics are not verified; omit them.
- The About/service copy and detailed service routes remain editorial drafts pending client approval. Service details must not become indexable until exact scope is confirmed.
- Request submission remains inactive until API, privacy, upload, retention and security contracts are implemented.

Technology note: package.json currently contains Next.js/React only; shadcn/ui, Tailwind, Radix and Framer Motion are not installed. The component spec recommends adopting accessible shadcn-style patterns selectively, not pretending the library already exists or introducing a broad dependency migration for visual effect.

Visual assets: a generated industrial-mechanical-room image was created as an illustrative visual candidate. It is not a Dama Gostar project photograph or evidence of work, and it has not yet been committed into the repository. Any generated imagery used publicly must be clearly non-evidentiary and must not depict fake staff, project proof, logos or claims.

The two visual directions are proposals, not owner selection. No application code was changed in this increment. PR #48 remains Draft/open/unmerged. Exact-head build, CI, rendered screenshot, responsive, keyboard, screen-reader, reduced-motion and visual acceptance must be rechecked after these documentation commits. No merge, Production, DNS/domain, backend/API/database/auth or paid tooling changes.


## Recommended design execution direction — 2026-12-14

The delivery recommendation is a hybrid: Architectural Cinema for the Home brand entrance and major service features, with the Editorial Engineering Journal layout for service detail pages and Insights. This balances the requested high-impact imagery and smooth section reveals with the content depth, readability and crawlable explanatory copy required for SEO. It is the recommended implementation baseline following the owner's delegation to devise the experience; it does not approve unverified business claims or assets. See DAMA-GOSTAR-VISUAL-DIRECTIONS-V1.md.


## Home desktop/mobile composition completed — 2026-12-14

Added docs/02-ux/DAMA-GOSTAR-HOME-COMPOSITION-V1.md with a full 10-section desktop sequence and separately art-directed 390px mobile composition, responsive image rules, section-specific motion mapping, content dependencies and acceptance review. Recommended execution remains Architectural Cinema for the Home entrance/features with Editorial Engineering Journal for long-form service and Insights content. This completes the current design-handoff documentation set; it does not mean the application has been reimplemented or visually accepted.


## Owner clarification and public-site implementation update — 2026-12-14

Owner clarified that the original introduction supplied by Hossein in the initial project conversation is the content source. The original draft used the provisional name «کرماکستر»; current public brand is «دما گستر». Hossein is approximately 20 and has around 2–3 years of practical experience. The business is building-services focused, not industrial. Do not publish age without approval, inflate company scale/history, or imply industrial contracting, large teams or credentials.

The content baseline and SEO playbook were corrected to preserve the original source/provenance and reflect the practical building-service scope: installation, servicing and repair of air conditioners, heating packages and cooling/heating equipment, plumbing and building installations. Detailed scope remains subject to client approval.

Application changes on this branch:
- Reworked the Home page into a service-led sequence: brand cover, four need paths, cooling, heating, building installations, a clear start-process, preparation checklist and direct contact.
- Added progressively enhanced scroll reveal with IntersectionObserver; content remains visible without JavaScript and respects prefers-reduced-motion.
- Reworked the Services page with anchorable sections for cooling, heating, building installations, and maintenance/repair; these pages remain noindex pending final approval.
- Rewrote About with the supplied introduction and truthful building-services positioning; remains noindex pending final client approval.
- Updated shared site description, navigation labels and appended responsive visual styles.

Visual note: current cooling/heating panels are CSS-built editorial illustrations, not photographs or evidence of work. The generated residential AC image is only a candidate asset and has not been committed. Approved emblem/banner sources are recorded in PR #32; preserve canonical originals and do not imply they depict completed projects.

Exact-head CI, build, screenshot rendering, responsive QA, keyboard/screen-reader review, and visual acceptance remain to be checked. No merge, Production, domain/DNS, backend/API/database/auth or paid tooling changes.


## Source provenance correction and owner service-scope clarification — 2026-12-14

The original business introduction was supplied by Hossein Mahdavi in the initial project conversation and is preserved verbatim in docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md §2. An earlier PR comment incorrectly attributed it to Amirhossein; that attribution is withdrawn and superseded. The original draft name «کرماکستر» is provisional; the current public brand is «دما گستر».

Owner clarified that Hossein is about 20 years old with 2–3 years of practical experience, and that the work is residential/building services, not industrial. The content plan and Home composition were corrected to focus on split AC installation/service/repair, heating packages/boilers, heating/cooling systems, building plumbing and only confirmed building installations. Do not publish age, exaggerate experience, or claim industrial/large-scale engineering capability. Approved logo/banner artwork in public/brand/ should be prioritized; banner art is not project evidence. The revised content playbook and Home composition record this correction.


## Owner clarification incorporated and first visual implementation — 2026-12-14

Correct source: the original Persian introduction in docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md §2 was supplied by Hossein in the initial project conversation. Earlier notes attributing it to Amirhossein are superseded. The owner clarified that the work is residential/building services, not industrial; Hossein is about 20 with 2–3 years of practical experience (internal context only, not for publication). Public positioning is now grounded in split AC, heating packages/boilers, heating/cooling equipment, plumbing and building installations, without claims of industrial work, large engineering scale or long company history.

Visual asset audit found that the standalone emblem is usable as a symbol, but the promotional banner appears to contain the wordmark «گرماگستر» and «شرکت فنی و مهندسی» with broad engineering service claims. The banner is withheld from public UI pending reconciliation; source file remains unchanged.

Implemented on the feature branch:
- Added four original SVG explanatory illustrations in public/images/ for residential building systems, cooling, heating and plumbing. These are illustrative diagrams, not real project photographs or proof.
- Replaced homepage decorative visual placeholders with these assets and Persian alt text.
- Updated the About copy and shared site description to reflect the actual building-services scope.
- Updated header/footer descriptor from mechanical-systems phrasing to building-services wording.
- Changed social preview image to the standalone emblem rather than the mismatched banner.
- Updated homepage/layout CSS for responsive image treatment and reduced-motion behavior.
- Updated UI/content tests to match the actual current page structure and keep unapproved service detail routes disabled.

No production deployment, merge, DNS/domain, API/database/auth, paid tooling or public service catalogue activation. Tests have been edited but not yet run; CI/build/rendered visual QA must be checked on the current head.


## Latest CI observation — 2026-12-14

After the owner-scope and image implementation commits, the latest PR head was 67c642a59653ae7a4a0c3bb3e3d09ad471ce327d. GitHub Actions created runs 49180834540 (Documentation integrity), 49180834537 (Browser Quality) and 49180834530 (Web Quality); all completed as failure, but each job returned zero steps. The job-step endpoints were empty and log download returned BlobNotFound/404. This indicates the jobs did not expose a test/build step or actionable diagnostic; it is not evidence that the new tests failed. Vercel status also reported failure. Runtime build, test execution and rendered QA remain unverified. A source-level assertion review confirmed the new page references and service labels are present, but that is not a substitute for running the suite.

 
| 2026-12-14 | Project owner / engineering execution | Brand decision and Home UX implementation | PR #48 | feat/35-premium-public-ux; Home implementation commits 389db7e, 4e90587, test commit 5093be5 | Owner confirmed canonical public name «دما گستر»; Home symptom-led service discovery section, responsive styles and source-level assertions added; three UX/content documents and Notion Project Profile updated | Brand spelling is no longer pending. PR remains Draft/open/unmerged. Exact-head CI/build and manual rendered QA remain required; no Production/DNS/backend/billing action. |

 
| 2026-12-14 | Engineering reviewer | Exact-head CI and rerun audit | PR #48 / DEP-015 | feat/35-premium-public-ux; exact assessed SHA 1c24b9bff55bf9208b4b25b1f7ef4abc657cc978 | Documentation quality #386, Web Quality #349, Browser Quality #263 all failed; reruns requested; latest jobs again expose steps=null and logs_url=null | No test/build/browser steps are evidenced. Exact-head CI remains NOT VERIFIED; this is not evidence of application-test failure or PASS. Manual rendered QA remains NOT RUN. |


| 2026-12-14 | Engineering execution | Service overview editorial journey | PR #48 | feat/35-premium-public-ux; commits 1af85ef, d113957, 20d8374 | Reworked Services overview with image-led sections, quick anchors, call-preparation guidance, explicit scope and non-diagnostic disclaimers; added responsive styles and source-level assertions | Services overview remains noindex; detail routes remain disabled pending client catalogue approval. Tests, build, rendered visual and accessibility QA not yet verified. No deployment or merge. |


| 2026-12-14 | Engineering execution | Exact-head Vercel build verification | PR #48 | feat/35-premium-public-ux; SHA bd098fc6a2d46c77393758b250af0faa426af8a8 | Exact SHA deployment dpl_GFK781CLpQ2rPxEDLyr3xJo8jtSQ reached READY; Next.js compile, TypeScript and generation of 11 static/SSG routes completed | GitHub Actions lookup returned no runs for pull_request or push; no test command executed by agent. Browser/screenshot QA remains NOT RUN; preview could not be opened through available retrieval path. PR remains Draft/unmerged. |


| 2026-12-14 | Quality maintenance | Editorial regression assertions | PR #48 | feat/35-premium-public-ux; SHA c954a0bfe4cecfedec5d62c35ddc8b3882135b94 | Replaced stale assertions from old Services/About markup; added checks for current editorial structure, SEO allow-list and publication guardrails. Exact-SHA Vercel Preview READY; Next build and TypeScript passed. | Node test suite not executed; no GitHub Actions runs found for push/PR; browser/screenshot QA unavailable. PR remains Draft/unmerged. |


| 2026-12-14 | Engineering execution | Mobile navigation hidden-state regression fix | PR #48 | feat/35-premium-public-ux; CSS fix d2ce16306717e572c19ef335804cb7c1c0b411e6; regression test e19da9627989cc9a37ca87de65cf64ca06a9f80d | Root cause: author CSS display:grid overrode the native hidden presentation on the mobile menu panel. Added explicit .mobile-menu-panel[hidden]{display:none!important} and source-level regression assertions for closed state, aria-expanded, toggle and close control. PR comment and Notion Project Profile updated. | Test assertions authored but not executed; rendered mobile browser QA NOT RUN. PR #48 remains Draft/open/unmerged. No Production/DNS/backend/billing action. |


| 2026-12-14 | Engineering execution | Homepage editorial sequence consistency | PR #48 | feat/35-premium-public-ux; Home fix f88e124f9e1d1df4c385aadc4248f14a6edf74aa; regression test bc3b0a48393dc00a853f0ca1761773dad8b79655 | Corrected duplicate /06 sequence marker: symptom section remains /06 and final contact section is now /07; added source-level assertion. | Tests not executed; rendered visual QA NOT RUN. PR remains Draft/open/unmerged; no Production or infrastructure changes. |
