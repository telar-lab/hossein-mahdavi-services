# Current Engineering Handoff — HM-SERVICE-001

Project: Dama Gostar Service Platform
Repository: https://github.com/telar-lab/hossein-mahdavi-services
Default branch: main
Current main HEAD verified by GitHub branch API: 7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe (main.protected=false); this is also PR #45 base. Commit 2ef150310348c7b585989d79f9edb0cfd68868ef is the PR #46 adoption head, not current main.
Current working branch: feat/44-phase1-application-foundation
Last fully green code-bearing PR head: 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e
Last assessed PR branch head: 79c8f8cda229eca856bfccad4db2ba7933eccb07 (docs-only after the code-bearing workflow-hardening SHA f44fdccf113e3d1061e6bb15b695727b46afadf9); latest code-bearing workflow-hardening SHA f44fdccf113e3d1061e6bb15b695727b46afadf9 (pins Playwright/axe); prior UI-cleanup SHA 04dc6adb352c888dbca0a1328014d40c1d67351b; PR #45 remains Draft/open/unmerged. Resolve live branch tip from PR #45 metadata.
Central approved baseline: v1.0.0 — 66d6cc02784a8145c165dcae26908dd74da2dedc (Approved baseline — untagged)
Handoff date: 2026-12-12 (refreshed against PR branch head 79c8f8cda229eca856bfccad4db2ba7933eccb07)
Prepared by: Engineering reviewer

## Current approved scope and lifecycle gate

Phase 1 is the Dama Gostar public service website, single-admin panel, service-request intake and content management. Explicit exclusions are in PROJECT_RULES.md and docs/project-profile.md.

Lifecycle: G4 Build is limited to the public frontend foundation on Draft PR #45. Project-local Engineering System adoption records are merged through PR #46; conformance remains PARTIAL. Backend/API/database/auth implementation remains blocked by Issue #42 / PR #43 and the design/UX work in Issue #35 / PR #38. No Staging or Production action is authorized by this handoff. An existing Production-target deployment was discovered and is recorded as a BLOCKED R3 governance finding; do not pause, rollback or change settings without exact owner approval.

## Current Issues / PRs / ADRs and dependency order

| Item | State | Next condition |
|---|---|---|
| PR #37 / ADR-0001 | Merged | Approved architecture and documentation CI baseline available on main |
| Issue #36 | Open | Assess remaining enforcement/app-layer criteria; branch-protection gap remains in #33 |
| Issue #33 | Open | Previously observed main.protected=false; current protection API read returned 403, so enforcement is unverified; manual gate only until Admin confirmation |
| PR #32 | Open | Brand asset originals and approved usage recorded; review exact head before merge |
| PR #34 | Open | Confirmed business hours and asset-use approval; review before merge |
| PR #41 | Open, stacked on #34 | Primary phone approval; merge only after #34 |
| Issue #35 / PR #38 | Open | Complete UX/design audit; exact palette sampling, typography, contrast and visual handoff remain provisional |
| Issue #42 / PR #43 | Open / Draft | Resolve database/API/privacy/security contract decisions; no backend build before completion |
| Issue #39 / PR #40 | Open | Reconcile implementation backlog and status after dependencies |
| Issue #44 / PR #45 | Open / Draft | Assessed head a9c3c608272ad473cd2f0dfc4d74ef5f78091e16; last fully green code-bearing SHA 165ab; Web #164, Docs #188, Browser #78 and reruns fail before executable steps; Vercel Preview READY for assessed SHA but SSO-protected; manual UX and independent review remain |

## Exact-head quality evidence — PR #45

Last validated code-bearing PR head: 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e.

| Check | Exact SHA | Result | Evidence |
|---|---|---|---|
| Web Quality #129 | 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e | PASS | npm ci; 25 source tests; ESLint; TypeScript; Production Build; npm audit --audit-level=high found 0 vulnerabilities |
| Documentation Quality #153 | 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e | PASS | Repository documentation integrity workflow |
| Browser Quality #43 | 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e | PASS | 20 passed / 4 intentional skips across Chromium, Firefox and WebKit |

Browser coverage: all public routes render without runtime errors; responsive overflow checked at 360/390/768/1024/1280/1440px; mobile navigation keyboard-operable; baseline HTTP security headers checked; canonical, robots, sitemap and unapproved service-detail 404 behavior checked. Chromium runs axe against WCAG 2.2 A/AA tags and fails on any tagged violation; zero violations were reported. Axe and screenshot capture run only once in Chromium, hence the four intentional skips under Firefox/WebKit.

Screenshot artifact: dama-gostar-browser-evidence, artifact ID 16630760872, 18 images across six routes and mobile/tablet/desktop classes. Artifact expires 2026-12-26 17:52 UTC. Latest desktop/mobile screenshots were sampled manually; this is not final design sign-off or screen-reader QA.

## Current PR branch validation boundary

After the last fully green code-bearing SHA 165ab6, UI cleanup SHA 04dc passed Web #131 and Docs #155; Browser #45 was cancelled. At code-bearing SHA f44fdccf113e3d1061e6bb15b695727b46afadf9, Web #167, Docs #191 and Browser #81 failed before executable steps; reruns also failed before steps. The subsequent docs-only branch snapshot 6cc853bf6e913f532661520446eb88796dfca1ec produced Web #171, Docs #195 and Browser #85, all failing with steps=null/no logs; reruns again failed before steps. This is persistent GitHub Actions runner-allocation failure, not application-test evidence or PASS. This is a reproduced Actions runner-allocation failure of unknown cause, not evidence that application tests failed and not a PASS. Current exact-head CI is NOT VERIFIED.

## Current implementation truth

- Frontend exists on PR #45 only; it is not merged to main.
- Public About copy and detailed service catalogue remain withheld pending client approval. Service-detail slugs are not publicly routable (404). Portfolio and Blog remain empty; no fabricated content is shown.
- Request form is intentionally inactive; primary CTAs use confirmed direct contact.
- package-lock.json is committed and application dependencies install with npm ci.
- Browser workflow pins @playwright/test@1.66.0 and @axe-core/playwright@4.14.1 in its install command; exact-head CI verification remains pending due runner allocation (DEP-013).
- No backend source, migrations, live API, admin authentication, request persistence, Staging, Production deployment or merge is evidenced.
- Independent human review is absent; the GitHub PR has no review submissions.
- GitHub branch protection was last observed disabled; no protection-setting change was made in this work.

## Production target — blocked pending owner verification

An existing Vercel deployment was found with `target=production`: `dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ`, READY, branch `feat/44-phase1-application-foundation`, SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a`. Aliases include `hossein-mahdavi-services.vercel.app` and `hossein-mahdavi-services-mohammad-goli-talari.vercel.app`; the first domain is verified. GitHub repository default branch is `main`. Vercel's project read reports `live=false`, but this does not negate the explicit production target/alias. The exact approval record and Vercel Git > Production Branch setting remain unverified. No Production setting, domain, alias, pause, rollback or deployment action was changed. Treat this as an R3 gate and do not proceed with Production operations until exact owner approval is confirmed.

## Vercel Preview — verified, access-gated

Vercel project hossein-mahdavi-services is linked to telar-lab/hossein-mahdavi-services, uses Next.js, and builds from root ".". READY deployment dpl_3rSje2uPuerUSnr5teVVCWyLHh4u corresponds exactly to code-bearing SHA f44fdccf113e3d1061e6bb15b695727b46afadf9 on feat/44-phase1-application-foundation. Preview alias: https://hossein-mahdavi-services-git-feat-4-c878c9-mohammad-goli-talari.vercel.app. Build logs confirm TypeScript, 11 generated routes, and successful deployment. SSO protection is enabled for deployments except custom domains; reviewer access must be verified. Project live=false and deployment target=null: this is Preview, not Production.

## Risks, blockers and decisions

Branch synchronization check against current main 7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe: PRs #32/#34/#38/#40/#41 are 3 commits behind; #34 and #40 are non-mergeable; #41 is stacked on #34. Update/rebase and rerun exact-head checks before any merge.


See docs/engineering/dependencies.md and docs/engineering/control-register.md. Key blockers: client approval authority, unresolved DB/API/privacy/security decisions, UX audit, unpinned browser-test tools, Vercel project identity, hosting plan, domain/DNS, branch protection, backups/restore, monitoring and support ownership.

## Next safe actions

1. Obtain independent human review for PR #45 and keep it Draft until review and manual UX gates are complete.
2. Complete Issue #35 / PR #38: final brand palette sampling/approval, typography, rendered contrast, keyboard/200% zoom and screen-reader testing.
3. Browser tool versions are now pinned in the workflow; verify successful exact-head Browser Quality execution (DEP-013).
4. Confirm authorized reviewers can access the exact-SHA Vercel Preview through team SSO; perform manual route/visual review without changing deployment protection (DEP-014).
5. Complete Issue #42 / PR #43 contracts and verify hosting/domain before backend implementation.
6. Reconcile client content PRs #32/#34/#41 in dependency order after exact-head validation.
7. Refresh Project Status, Document Transfer Register, Notion project profile and central portfolio record after this evidence update.

Separate human approval remains required for Production, DNS, spend, access/secrets, destructive data operations, client communications and contract/policy decisions reserved to the client.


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


## Current handoff — 2026-12-13

1. PR #48 head is `8d2aadb34588f3adf789b6953241700791cda3f0`, Draft/open/unmerged.
2. Open the READY Preview at https://hossein-mahdi-services-bvy0nzhn0-mohammad-goli-talari.vercel.app (SSO protected). It is deployed from `2156930757c576cda5eafae026c405b466120e05`; the later `8d2aadb` change is test-only and does not change the rendered app.
3. Manual review remains required at 360/390/640/768/900/1024/1280/1440 widths, keyboard navigation, screen reader semantics, 200% zoom/reflow, contrast, Firefox/WebKit and owner visual sign-off.
4. Exact-head Web #212 / Docs #236 / Browser #126 did not execute any steps. Runner allocation remains unresolved; no CI PASS.
5. Vercel fresh deployment of `8d2aadb` is blocked by HTTP 402 daily quota; wait at least the stated 24-hour cooldown before retry.
6. Keep PR Draft. No merge, Production, DNS, domain, backend/API/database/admin-auth changes.

## Handoff update — 2026-12-13

- Current PR #48 head: `456960eb0826a48ac30e44171d28c041d92f3b4f`; Draft/open/unmerged.
- Mobile navigation now returns keyboard focus to its toggle when closed with Escape or the explicit close button.
- A source-level regression assertion covers this behavior.
- Exact-head CI: Web #215, Docs #239 and Browser #129 failed before any steps; no logs and no test results.
- Existing Preview is older than this code change. Do not treat it as proof of the current head.
- Next: wait for Vercel quota reset, deploy exact head, complete browser-based responsive/keyboard/screen-reader/zoom/contrast checks and obtain owner visual acceptance.

## CI coverage statement correction — 2026-12-13

- Inspected all three workflow definitions and found the Documentation Quality workflow still echoed an obsolete statement that the repository had no application source and that frontend/browser checks were not yet present.
- Corrected `.github/workflows/docs-quality.yml` to accurately assign frontend checks/builds to Web Quality, browser/responsive/accessibility checks to Browser Quality, and reserve backend/database/API checks for when those layers are implemented.
- Workflow fix commit: `3c55712bff2cbe016f01189449bf57ebd6c0e2e2`.
- Current PR #48 remains Draft/open/unmerged. Latest known exact-code CI (before this docs-only workflow wording fix): Web #215, Docs #239, Browser #129 all failed before executable steps; no logs and no tests ran.
- No conclusion about root cause of GitHub runner failures.

## Current handoff — 2026-12-13: design reset

- Current PR #48 remains Draft/open/unmerged. Do not merge or deploy.
- Existing Figma source is exploratory only and must not be used as the design-to-code source.
- Preliminary research baseline is recorded at `docs/02-ux/COMPETITIVE-UX-RESEARCH-BASELINE.md`.
- Follow the new autonomous execution protocol at `docs/engineering/AUTONOMOUS-EXECUTION-PROTOCOL.md`.
- Next unblocked work: deepen direct competitor review, define customer intents and journey map, build sitemap/page architecture and content evidence matrix, then prepare three differentiated design concepts.
- Figma MCP Starter quota is currently exhausted; further Figma work is blocked until the tool quota resets or access changes. Do not create mock completion claims.
- The owner should only be interrupted for material creative direction selection after the three concepts exist, client-only facts/assets/approvals, or actions requiring explicit authorization.
- Application code remains untouched by this design reset. Existing CI runner-allocation and Preview quota blockers remain as last verified; recheck before relying on old deployment/CI status.


## Handoff addition — UX architecture baseline

- Proposed audience journeys, public sitemap, request form UX, admin journeys, responsive/accessibility matrix and content evidence matrix are recorded in `docs/02-ux/UX-ARCHITECTURE-AND-JOURNEYS.md`.
- Next unblocked step: direct desktop/mobile teardown of the selected HVAC reference sites and regional service-provider sites; convert findings into a comparative evidence matrix, then draft three materially different visual directions.
- Do not implement from the prior Figma frames. Figma MCP quota remains an active constraint; recheck availability before any Figma edit.


## Handoff addition — direct reference teardown

- Direct content/IA teardown completed for Guin Service, Hargrave Heating, Lozier Heating & Cooling, Taunton Trades, and Evergreen Home Heating & Energy; findings are in the competitive research baseline.
- Structural teardown only: no pixel-level screenshot or responsive interaction audit is claimed.
- Next: translate findings into a scored-but-not-ranked comparison matrix against Dama Gostar requirements, define three distinct visual territories (editorial/architectural, human-service/documentary, and technical/diagrammatic as initial exploration hypotheses), then create actual visual concepts when Figma access is available.
- Figma MCP Starter quota remains the current visual-production blocker.


## Handoff addition — MagicPath visual directions — 2026-12-13

- Figma was bypassed rather than treated as a blocker. Created private MagicPath project **Dama Gostar — Visual Directions** (project ID: `482790104532922368`).
- Three independently built Persian RTL React concepts are available in the MagicPath project:
  - A — Editorial Architecture: component `482812153548640256`, revision `482812153548640257`.
  - B — Human Service Documentary: component `482812161438126080`, revision `482812161438126081`.
  - C — Technical Precision: component `482812168727830528`, revision `482812168727830529`.
- All three MagicPath builds completed successfully and their rendered previews were opened and visually inspected. They are explorations, not accepted final design.
- The concepts use illustrative vector/CSS artwork and placeholder contact details (011-000-0000); do not publish those details or represent the graphics as real staff, projects, equipment or client evidence.
- No source code in the Hossein Mahdavi Services repository was changed by this visual exploration. No Vercel deployment, Production, DNS, domain, backend or persistence operation was performed.
- Next: comparative scoring against the agreed premium UX criteria; verify concept behavior at mobile/tablet/desktop widths, keyboard and screen-reader semantics, contrast and content integrity; reconcile with client-owned logo/colors/photos and confirmed contact details. Only then choose a direction and create the complete page system.
- MagicPath quota snapshot after creation/build: 49 of 50 weekly API calls remaining at the time checked; reset timestamp reported as 2026-12-20T09:12:01.657Z. Quota may change with further calls.
- PR #48 remains Draft/open/unmerged. Do not copy concept code into the application or deploy without the design and implementation acceptance gates.


## Handoff update — comparative concept review and Direction D — 2026-12-13

- Reopened and checked original concepts A/B/C at source and preview level.
- A has dead `#work` and `#journal` anchors; B has a dead `#work` anchor. All A/B/C contain fabricated `tel:01100000000` and no request form.
- Built **Direction D — Human Engineering Hybrid** in the existing MagicPath project: component `482813757270147072`, revision `482813757270147073`, generated name `finely-earth-6342`. Build completed; rendered preview opened and visually inspected.
- D synthesizes B's approachable language, C's service/process information architecture and A's restrained warm/green editorial palette.
- D source checks: every in-page anchor has a target; no placeholder phone number; request form includes required name/phone/service/city/area and optional description; submission explicitly discloses that data is not sent/stored; semantic labels, skip link, visible focus styles and accessible mobile-menu state are present.
- D includes mobile/tablet CSS breakpoints, but no real browser viewport capture has been performed. Keyboard, screen-reader, zoom/reflow, contrast and automated accessibility checks remain open.
- **Recommended working direction: D**, subject to QA and client brand/content validation. This is not client approval.
- D form is prototype-only; no backend, persistence, uploads, SMS, live booking or admin workflow is connected.
- No application repository source code, Vercel, Production, DNS, domain, backend or database changed. PR #48 remains Draft/open/unmerged.


## Handoff update — service detail and listing templates — 2026-12-13

- Created D1 **Service Detail Page Template**: MagicPath component 482816300855476224, revision 482816300855476225; build completed.
- Created D2 **Portfolio & Journal Listing Templates**: component 482816309827080192, revision 482816309827080193; build completed.
- D1 structure: breadcrumb, service hero, service overview, process steps, FAQ and request CTA.
- D2 structure: portfolio/journal tab switch, portfolio category filter, project cards explicitly marked as sample structures, and editorial article cards whose copy is placeholder content.
- Build success is not visual acceptance. The MagicPath preview tool could not be called because the external-agent quota reached 50/50. No viewport screenshots or responsive/accessibility QA were completed for D1/D2.
- Source review flags placeholder href="#" destinations. Replace with real routes/anchors or remove before any implementation. Do not publish placeholder projects/articles or unconfirmed service descriptions.
- Continue using D as the working visual direction, not client-approved brand. No application source, backend, database, Vercel, DNS, domain or Production changed. PR #48 status must be rechecked before any further branch operation.


## Exact-head CI audit — 2026-12-13

Inspected PR #48 head a83fe77c805fb5a84f13a69411116acec8c0f61f. GitHub Actions reports Documentation quality run 49101292055 = failure, Browser Quality run 49101292060 = failure, and Web Quality run 49101292086 = failure. The separate combined commit status reports Vercel = success; this does not prove tests/build/browser quality passed. Job log retrieval returned 404 and no workflow artifacts were available. A retry request also returned 404. Therefore the exact failing steps and root cause remain undiagnosed; do not assume runner allocation or application defect. Next operator must obtain actionable run logs or trigger fresh exact-head checks after confirming GitHub Actions access. PR #48 remains open/Draft/unmerged. No merge or Production action taken.


## CI retry follow-up — 2026-12-13

Correction to the earlier retry note: the first retry request used an incorrectly spelled repository slug and returned 404; this was an invocation error, not evidence that GitHub Actions write access was unavailable. The three jobs were subsequently retried against the correct repository and GitHub accepted all three retry requests. New job IDs: Web Quality 151042418393, Browser Quality 151042424145, Documentation integrity 151042431813. All three retry jobs again concluded failure, with the Jobs API returning empty step arrays and no logs URL; log downloads returned BlobNotFound/404. This is consistent with a pre-step job failure but does not prove its cause. Root cause remains undiagnosed; no source changes were made to guess at a fix.

## Admin panel UX baseline — 2026-12-13

Created `docs/02-ux/ADMIN-PANEL-UX-SPECIFICATION.md` as the Phase 1 design/acceptance baseline. It covers the single-admin route map, shared shell, login, dashboard, request inbox/detail, proposed request status lifecycle, services/portfolio/articles management, general settings, responsive/accessibility behavior, and security constraints. Existing architecture/API/security documents were reconciled before writing. Inspected likely admin route entrypoints (`src/app/admin/**`) are currently absent; this is a specification, not implemented functionality. No backend, database, auth, or production changes.

## 2026-12-13 — Product Design Skills pilot handoff

- Active public UI PR: [#48](https://github.com/telar-lab/hossein-mahdavi-services/pull/48), branch `feat/35-premium-public-ux`, verified head before this Skills commit: `af4537e6ee668d9906604280726316186ba851da`, base `feat/44-phase1-application-foundation`. PR remains Draft/open/unmerged.
- Central Skills source: [engineering-system PR #27](https://github.com/telar-lab/engineering-system/pull/27), pinned source SHA `75b163b47a2a2ab358ecffee4de447a2992a29cb`. Project copies under `.agents/skills/` are provisional until central release.
- Read `docs/engineering/SKILLS-ADOPTION.md` before using or synchronizing local Skills.
- Design status: previous Figma/MagicPath directions are exploratory, not approved. Preserve canonical logo/banner; derive the interface palette from those exact brand assets. Do not treat the current forest/teal/ivory/copper palette as final.
- User action pending: restore GitHub Actions runner allocation; current job records show `runner_id=0`, empty runner name and no steps. Inspect account Billing/Actions usage and repository Actions policy; report the exact GitHub annotation if shown. Do not change billing or permissions without review.
- User action pending: Figma account currently reports Starter + View seat. A Full/Edit seat and available MCP quota are required before Figma edits; no Figma changes have been made.
- No production, DNS, domain, backend, database, request persistence or admin-auth changes are authorized by this handoff.

## Exact-head CI refresh — 2026-12-13

Project PR #48 exact head `ddf5410b30f77c5627e562a767c0a385b6846ecc` triggered Web Quality run [#254](https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/49113710123), Documentation Quality run [#278](https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/49113710129), and Browser Quality run [#168](https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/49113710128). All three concluded failure before exposing executable steps; GitHub Jobs API returned `steps=null` for each. No test/build/browser command is evidenced as executed and no PASS is claimed. The exact rejection reason is not available in the connected API response. Investigate account Billing/Actions usage and repository Actions policy; do not infer a code defect or change billing/permissions without the exact message.

## 2026-12-13 — Free-tier constraints and revised handoff

The owner reviewed the GitHub Billing page and confirmed that paid GitHub plans, paid runner usage, Figma seat upgrades, and other paid subscriptions are not feasible. This supersedes earlier handoff wording that implied the owner should obtain a Full/Edit Figma seat. Do not request or initiate any paid upgrade.

GitHub account usage for December 2026 shows $12 gross metered usage and $12 included usage discounts, with no next payment due displayed. Repository breakdown: Otragh $8.84, hossein-mahdavi-services $2.05, engineering-system $1.11. Included usage appears consumed, but exact Actions root cause remains unproven.

Current exact project head at diagnosis: `933c1c832088fa49c115dbc7652e72e39e6044fd`. Web Quality #257, Documentation quality #281 and Browser Quality #171 failed before any steps were exposed; Jobs API step arrays were empty and log download returned BlobNotFound/404. No tests/build/browser checks are evidenced as executed. Keep CI status NOT VERIFIED/BLOCKED, not PASS.

Continue with free/local source and documentation checks. Preserve tests and quality gates; never bypass or weaken them. Use only currently available free Figma/browser/preview capabilities. If visual/browser evidence cannot be captured, report that gate as BLOCKED and do not claim a visual audit. No application, Figma, Vercel, DNS, backend, database, or Production change is authorized by this operational note.


## Brand palette correction — 2026-12-13

- Owner decision: use the actual colors of the supplied canonical Dama Gostar logo and banner, not the exploratory forest/sage/ivory/copper palette.
- PR #48 working branch commit: `86a486c93975a1d5ce312509e8c05f2155e0cf24` implements navy `#101923`, technical blue `#1768a8`, artwork orange `#f39a4a`, and silver `#aab9c5` semantic tokens; removes the green Direction D override; adds a regression assertion and `docs/02-ux/BRAND-COLOR-IMPLEMENTATION.md`.
- Follow-up contrast refinement: use deep orange `#b85b16` for focus indication and navy foreground on orange selected marks. The lighter artwork orange is retained only for accents.
- Automated GitHub Actions remain constrained by the previously recorded included-usage exhaustion; no paid runner, subscription, plan upgrade or billing change is authorized. No new Actions PASS is claimed.
- Manual rendered contrast, Preview screenshots, responsive/browser review, screen-reader/zoom and independent owner acceptance remain open. No Production, domain, DNS, backend, database or Vercel configuration change.


## Execution handoff refresh — 2026-12-13

- Current PR #48 head: `a869dcd5d43f0f2cbadf361c9a6d3c55184a3f0c`; state OPEN / DRAFT; base `feat/44-phase1-application-foundation`; not merged. The latest commit implements owner-approved canonical artwork palette tokens, accessible orange companion, regression assertion, brand implementation note, and handoff addendum.
- Vercel reports a successful READY deployment status for this exact SHA; this is deployment status only and does not establish screenshot review, accessibility acceptance, or production authorization. Preview reviewer access and rendered QA remain to be verified.
- The current exact SHA has no observed GitHub Actions workflow runs for the push event; this is NOT equivalent to passing checks. Earlier runner-allocation failures remain the latest known CI limitation.
- The experimental green/sage/ivory/copper palette is superseded across public and admin design specifications. Canonical source artwork: `public/brand/dama-gostar-banner.jpeg` and `public/brand/dama-gostar-emblem.jpeg`; use `docs/02-ux/BRAND-COLOR-IMPLEMENTATION.md` as the implementation source of truth.
- Admin visual design specifications exist, but no admin route, authentication, session, API persistence, or CRUD implementation is claimed. Admin implementation remains gated by Issue #42 contracts and integration readiness.
- No merge, Production operation, DNS/domain change, backend activation, purchase, or paid CI action was performed.


## Latest documentation synchronization — 2026-12-13

- Latest PR #48 head: `705cea7bee5093fed2d369deee7975b78a52d2db`; branch remains OPEN / DRAFT and based on `feat/44-phase1-application-foundation`.
- Canonical logo/banner palette supersession is now recorded in the public UI specification, admin UX specification, admin roadmap, premium acceptance standard, and design-system baseline. The canonical token reference is `docs/02-ux/BRAND-COLOR-IMPLEMENTATION.md`.
- Vercel status for this latest SHA was observed as PENDING at check time; deployment is not yet verified READY. No GitHub Actions push workflows were returned for this SHA. Exact-head quality remains NOT VERIFIED.
- Admin work remains design/specification only; authentication, persistence, API and backend work remain blocked pending Issue #42 contracts and integration prerequisites.
- No merge, Production, domain/DNS, backend, paid service or billing action was performed.


## Exact-head execution refresh — 2026-12-13

- Verified PR #48 implementation branch: `feat/35-premium-public-ux`; observed latest working SHA: `d1b8f1df676a1f3d0518d0d1a4b722c6aeb3663f`. PR #48 remains OPEN / DRAFT / unmerged and targets `feat/44-phase1-application-foundation`.
- Vercel Preview deployment `dpl_C5Sy6cPRa8L9q5wsBePmot9WRSpd` is **READY** for this exact SHA, with `target=null` (Preview). URL: https://hossein-mahdi-services-mehfhwv1e-mohammad-goli-talari.vercel.app. Deployment metadata confirms Next.js and Git source branch/SHA. This is build/deployment evidence only; it is not visual, functional, accessibility, reviewer-access or Production acceptance.
- Exact-head GitHub Actions runs: Documentation quality `49133539223`, Web Quality `49133539271`, Browser Quality `49133539228`. All completed with failure; the Jobs API returned `steps=null` and `logs_url=null` for all three jobs. No test/build/browser command is evidenced as executed. Mark exact-head CI **NOT VERIFIED / BLOCKED**, not application-test failure and not PASS. Root cause remains undiagnosed.
- No independent PR review submissions are present. Manual rendered review, required viewport matrix, keyboard, screen-reader, 200% zoom/reflow, rendered contrast, cross-browser QA and owner visual sign-off remain open.
- Current design gate: MagicPath A/B/C and D/D1/D2 are exploratory only. The previously recommended D direction uses the superseded green/sage/ivory/copper palette and cannot be treated as an approved implementation handoff. The owner-approved logo/banner palette is now the canonical direction, but no revised high-fidelity design has been validated against it.
- Tool constraints: MagicPath external-agent API quota is exhausted (50/50); Figma remains Starter/View-only. No paid upgrade, billing change or seat purchase is authorized. Do not retry quota-consuming design calls or claim new prototype inspection. Continue with repository-owned evidence and free/local verification only.
- Admin remains specification-only; no route, authentication/session, API, database, persistence or CRUD implementation. Issue #42 contracts remain a prerequisite. Request submission stays inactive.
- No merge, Production promotion, domain/DNS, project settings, backend, database, billing, paid tool or access changes were performed.


## Current Dama Gostar visual handoff — 2026-12-13 (supersedes older visual-direction notes above)

- Active public-experience PR: [#48](https://github.com/telar-lab/hossein-mahdavi-services/pull/48), branch `feat/35-premium-public-ux`, Draft/open/unmerged.
- At the owner-feedback reset, the PR head was `4c83375a3d6365e9f4b0fafa14e5f296e15828c9`; subsequent commits in this documentation sync are docs-only. Latest code-bearing SHA in the PR description remains `d1b8f1df676a1f3d0518d0d1a4b722c6aeb3663f`.
- The owner rejected the previous overall visual direction. Do not continue with polish-only changes or treat the old Figma/MagicPath concepts as accepted.
- Read `docs/02-ux/OWNER-FEEDBACK-VISUAL-DIRECTION-RESET-2026-12-13.md` first, then `docs/02-ux/DAMA-GOSTAR-ART-DIRECTION-V2.md` and `docs/02-ux/BRAND-COLOR-IMPLEMENTATION.md` before implementing.
- `DAMA-GOSTAR-DESIGN-SYSTEM-V1.md` is now historical/superseded; do not use its forest/sage/ivory/copper palette.
- Canonical logo/banner sources must remain unchanged. The banner's embedded wordmark must be checked before prominent use. Do not invent or use unapproved project/service photography.
- The code SHA `d1b8f1d` has a READY Preview; that evidence does not establish visual acceptance and does not apply automatically to the current docs-only head. Hosted Actions failed before executable steps on that code SHA; no tests are claimed as run on the current head.
- Remaining gates: implement the new visual composition, capture every public route at mobile/tablet/desktop, verify interaction and accessibility, obtain independent review and owner visual approval. No merge, Production, domain/DNS or backend/API/database/auth changes.


## Home Art Direction v2 — implementation checkpoint 2026-12-13

- First implementation increment is on PR #48: Home route and its dedicated responsive hero styles were re-composed in `src/app/page.tsx` and `src/app/globals.css`.
- The new cover uses the canonical emblem as a framed identity plate, not the former emblem-in-concentric-rings motif. The banner remains unused pending embedded-wordmark verification.
- Cooling/heating labels are explicit and use restrained blue/orange signals. No fabricated photography, project examples, credentials or metrics were introduced.
- The Home contact feature now routes to Contact rather than repeating the phone CTA.
- Regression assertions were added in `tests/editorial-activity-layout.test.mjs`; focus indicator token is `#b85b16`.
- Code checkpoint: `b44838178b8b181ec2822f0f3a0d6d8f04a32cbc`.
- Verification is blocked: Browser #190, Docs #311 and Web #276 failed before steps (`steps=null`); Vercel combined status returned a build-rate-limit failure. No tests/build/browser execution or visual screenshot review is evidenced for this head.
- Do not claim visual acceptance. Next: restore a free Preview/browser review path, inspect the Home at the full viewport matrix, then continue route-by-route re-composition. PR #48 remains Draft/open/unmerged.


## All Phase 1 public routes — Art Direction v2 — 2026-12-13

Second implementation increment completed in source on `feat/35-premium-public-ux`:
- `/services`: numbered editorial catalogue with explicit service-information boundary.
- `/about`: approach-led page and principles without invented history or credentials.
- `/contact`: call-first contact page using confirmed phone and hours only.
- `/portfolio`: designed empty archive, no fake project proof.
- `/blog`: publication-style empty state, no invented posts or metadata.
- `/request-service`: inactive-state notice; no user data is accepted or stored.
- Page-specific responsive CSS and source-level regression tests updated. Existing services test was updated to the new v2 selectors; unused import removed.

**Do not claim verification:** Actions observed at code checkpoint `4c01566f8378717d6000e5f2085903d50744c956` failed before executable steps; Vercel build-rate-limit failure persists. Later page commits have no successful build or rendered screenshot evidence yet. All route screenshot QA, responsive/accessibility testing, independent review and owner visual approval remain open.

Next: resolve a free Preview/browser verification path, inspect every route at desktop/tablet/mobile, fix any rendered defects, then request owner visual review. No merge or Production action.


## Latest exact-head verification checkpoint — 2026-12-13

- Branch head: `271c4613aebee286959fc3cc7a411d2df44db6d9`.
- Latest change aligns the Services and Portfolio regression assertions with the v2 copy/layout; no application runtime behavior changed in this correction.
- Exact-head Web Quality #190 (run `49146122643`), Browser Quality #276 (run `49146122946`) and Documentation Quality #311 (run `49146122654`) all failed before executable steps. Each job returned `steps=null` and `logs_url=null`; therefore none of the tests, build, documentation checks or browser checks can be claimed as executed.
- Vercel combined status is `failure`; the previously observed build-rate-limit limitation remains unresolved. No Preview or rendered screenshot is available.
- Source changes are present, but implementation is not build-verified or visually accepted. PR #48 remains Draft/open/unmerged.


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

 
## Execution addendum — 2026-12-14 (brand confirmation and Home UX continuation)

- Project owner confirmed the exact public brand spelling and spacing: **«دما گستر»**. This supersedes earlier pending-confirmation entries. Canonical public name is now confirmed; do not use «گرماگستر» or «کرماکستر» as public-facing alternatives.
- Updated the content baseline, Content & SEO Playbook, and Home Composition document to record the brand decision.
- Added a symptom-led service discovery section to the Home page, with responsive styling and explicit copy that symptoms alone do not establish a fault cause.
- Added source-level test assertions for the new Home section and its non-diagnostic language.
- PR #48 received a formal brand-decision comment; Notion Project Profile was updated.
- Current branch: `feat/35-premium-public-ux`. PR #48 remains Draft/open/unmerged. No Production, DNS, domain, backend, database, authentication, billing or paid-tooling action was taken.
- Exact-head test/build status must be refreshed after the latest code and test commits. Previous runner-allocation failures had zero steps and do not establish application test failure or success. No manual browser or screenshot QA has been completed for this new section.

 
## Exact-head quality refresh — 2026-12-14 (Home symptom-discovery update)

Latest assessed PR #48 branch head after documentation synchronization: `1c24b9bff55bf9208b4b25b1f7ef4abc657cc978`.

GitHub Actions runs on this exact SHA:
- Documentation quality #386 — failure before steps.
- Web Quality #349 — failure before steps.
- Browser Quality #263 — failure before steps.

A rerun was requested for all three failed workflows. The resulting jobs again returned `steps=null` and `logs_url=null`; no test, lint, typecheck, build or browser step is evidenced. Treat exact-head CI as **NOT VERIFIED**, not application failure and not PASS. Cause remains unknown.

The source-level change set adds the symptom-led Home section, responsive CSS and assertions in `tests/editorial-activity-layout.test.mjs`. These assertions have not been executed in a runner. Manual browser/screenshot QA remains NOT RUN. The last known Preview evidence must not be presented as a deployment of this new exact head.


## Service overview editorial implementation — 2026-12-14

- Updated src/app/services/page.tsx to an image-led editorial overview with four broad service entry points, anchor navigation, call preparation guidance, and transparent scope/diagnosis copy.
- Added responsive layouts for the service visuals, editorial content, quick index, preparation panel and scope disclaimer in src/app/globals.css.
- Updated tests/services-catalog.test.mjs to cover the overview's key content and the existing publication gates. The assertions are source-level only until executed by a working test runner.
- Illustrations are conceptual SVG assets, not project evidence. The overview remains noindex; detailed service routes remain disabled pending client confirmation of the exact catalogue.
- Latest implementation commits: 1af85ef (service page), d113957 (service catalogue assertions), 20d8374 (responsive editorial styling).
- No deployment, merge, production, DNS/domain, backend/API/database/auth, billing or paid-tooling action was taken. Manual browser/screenshot QA remains outstanding.


## Exact-head Vercel build verification — 2026-12-14

- Exact PR branch head: `bd098fc6a2d46c77393758b250af0faa426af8a8` (`feat/35-premium-public-ux`).
- Vercel Preview deployment `dpl_GFK781CLpQ2rPxEDLyr3xJo8jtSQ` reached READY. Preview URL: https://hossein-mahdavi-services-ak5vnzgoy-mohammad-goli-talari.vercel.app . Deployment metadata confirms the exact branch and SHA.
- Build log confirms `npm run build` / `next build` completed: Next.js 16.5.1 compiled successfully, TypeScript completed, all 11 static/SSG routes generated, and deployment completed.
- GitHub Actions workflow-run lookup returned no runs for this exact SHA on either pull_request or push event. Do not claim Actions tests ran or passed. The source-level assertions were checked for expected markers, but no `npm test` command was executed by this agent.
- Rendered browser/screenshot QA remains NOT RUN. Attempt to open the preview route through the available browser retrieval path was not accessible; READY deployment and successful build are not visual acceptance.
- PR #48 remains Draft/open/unmerged. No Production, DNS/domain, billing, backend/API/database/auth or paid-tooling action.


## Editorial regression-test maintenance — 2026-12-14

A review of the existing editorial layout tests found stale assertions left over from an earlier Services page structure (`dg-service-row`) and an obsolete About-page phrase. Updated `tests/editorial-activity-layout.test.mjs` to assert the current `dg-services-feature` structure, current About copy, all editorial page templates, non-invention guardrails, single main landmark, and the explicit SEO publication allow-list. The test file change is committed as `c954a0bfe4cecfedec5d62c35ddc8b3882135b94`.

A fresh Vercel Preview for that exact SHA reached READY (`dpl_3v4GMH22Svv2GoJt8BpruUv6Eig5`). Build logs confirm successful Next.js 16.5.1 compilation, TypeScript completion, and generation of 11 static/SSG routes. This does not execute the Node test suite. GitHub Actions lookup for this SHA returned no runs for either `push` or `pull_request`; tests remain NOT EXECUTED. Browser/screenshot QA remains NOT RUN; the preview URL is not accessible through the available browser retrieval tool.

The SEO publication boundary remains intentional: only `/` and `/contact` are allow-listed in the sitemap when public indexing is enabled; `/services`, `/about`, `/portfolio`, `/blog`, and `/request-service` remain noindex. PR #48 remains Draft/open/unmerged. No production deployment or infrastructure/billing changes.


## Mobile navigation hidden-state fix — 2026-12-14

- Current working branch for PR #48: `feat/35-premium-public-ux`. The mobile header component uses React state initialized to closed and passes `hidden={!menuOpen}` to the panel. CSS assigned `display:grid` to `.mobile-menu-panel`, overriding the browser's default hidden presentation and causing the panel to remain visible while closed.
- Corrected with `.mobile-menu-panel[hidden]{display:none!important}` in `src/app/globals.css`.
- Added regression assertions in `tests/editorial-activity-layout.test.mjs` for closed initial state, `aria-expanded`, toggle, close control and hidden-state CSS.
- Fix commits: `d2ce16306717e572c19ef335804cb7c1c0b411e6`; regression test: `e19da9627989cc9a37ca87de65cf64ca06a9f80d`.
- Assertions are authored but not executed. Rendered mobile browser/screenshot QA remains NOT RUN. PR #48 remains Draft/open/unmerged. No Production, DNS/domain, backend/API/database/auth, billing or paid-tooling action.


## Homepage editorial consistency refinement — 2026-12-14

- Source review found the final direct-contact section reused the `/06` sequence label already assigned to the symptom-led service section. Updated the final section to `/07` so the homepage's editorial sequence is unique and ordered.
- Added a source-level regression assertion for the final section number in `tests/editorial-activity-layout.test.mjs`.
- Commits: `f88e124f9e1d1df4c385aadc4248f14a6edf74aa` (Home correction); `bc3b0a48393dc00a853f0ca1761773dad8b79655` (test assertion).
- Test execution and rendered screenshot QA remain NOT RUN. PR #48 remains Draft/open/unmerged; no Production or infrastructure action.
