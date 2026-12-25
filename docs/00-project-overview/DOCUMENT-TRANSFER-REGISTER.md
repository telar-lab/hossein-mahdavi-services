# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 2.20.0  
**Status:** Public/Admin UX baseline established; frontend foundation on Draft PR #45; last fully green code-bearing SHA 165ab6; latest code-bearing workflow-hardening SHA f44fdccf113e3d1061e6bb15b695727b46afadf9 pins browser tooling; last audited docs-only branch snapshot 79c8f8cda229eca856bfccad4db2ba7933eccb07 has a READY SSO-protected Preview; Web #180, Docs #204 and Browser #94 fail before executable steps; existing Vercel target=production deployment from feature branch is a BLOCKED R3 governance finding; Phase 1 contract register on Draft PR #43; manual UX, client-content, contract and independent-review gates remain open  
**Last reviewed:** 2026-12-12

## 1. Purpose and provenance

The original source texts for documents 1–9 were supplied by the user in the project conversation. Repository files are reconciled project baselines prepared from those source texts and subsequent evidence checks. They are not represented as byte-for-byte or verbatim archival transcripts unless explicitly stated.

The repository is the canonical source for approved requirements, decisions, design specifications, code, tests, and release records.

## 2. Source document register

| # | Source document | Original source text received | Current repository baseline | Status |
|---|---|---|---|---|
| 1 | Project Charter v1.0 | Yes | 01-product/PROJECT-CHARTER.md | Reconciled |
| 2 | PRD v1.0 | Yes | 01-product/PRD-BASELINE.md | Reconciled; field requirements aligned |
| 3 | Sitemap & User Flow v1.0 | Yes | 01-product/SITEMAP-AND-USER-FLOWS.md | Route/flow baseline retained |
| 4 | Technical Architecture v1.0 | Yes | 04-architecture/TECHNICAL-ARCHITECTURE.md; OTRAGH-STACK-VERIFICATION.md | Reconciled; host-dependent decisions open |
| 5 | Database Design v1.0 | Yes | 05-database/DATABASE-DESIGN.md | Logical model reconciled; migrations not approved |
| 6 | API Contract v1.0 | Yes | 06-api/API-CONTRACT.md | Reconciled; OpenAPI and implementation schemas pending |
| 7 | Authentication & Security v1.0 | Yes | 07-security/AUTHENTICATION-AND-SECURITY.md | Reconciled; origin/host details open |
| 8 | UI/UX Design Specification v1.0 | Yes | 02-ux/UI-UX-SPECIFICATION.md | Reconciled |
| 9 | Design System Specification v1.0 | Yes | 03-design-system/DESIGN-SYSTEM-SPECIFICATION.md | Reconciled; final visual values pending brand review |
| 10 | Dama Gostar initial client content and brand assets | Received 2026-12-08; usage/adaptation approval recorded 2026-12-11 | 01-product/DAMA-GOSTAR-CONTENT-BASELINE.md; source assets in PR #32 | Phone, working hours/day rule, and brand-image usage confirmed in open PRs #32/#34/#41; service-area list received but coverage/publication approval and remaining copy approvals pending |
| 11 | Approved Phase 1 architecture (ADR-0001) | Approved and merged through PR #37 | 04-architecture/ADR-0001-approved-phase-1-architecture.md | Approved baseline on main |
| 12 | Phase 1 contract decision register v1.2.0 | Reconciled 2026-12-12 | 04-architecture/PHASE-1-CONTRACT-DECISION-REGISTER.md in PR #43 | Draft/open; Documentation quality exact-head run #48969277961 passed; Issue #42 remains open |
| 13 | Frontend application foundation | Implemented on feature branch | src/, public/brand/dama-gostar-emblem.jpeg, public/fonts/, package.json, package-lock.json, tests/ and e2e/ in PR #45 | Draft/open; last audited PR branch snapshot 79c8f8cda229eca856bfccad4db2ba7933eccb07; resolve live tip from PR #45 metadata; last fully green code-bearing head 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e; latest Web #180, Docs #204 and Browser #94 failed before executable steps with steps=null/no logs. Latest code-bearing workflow change f44 pins Playwright 1.66.0 and axe Playwright 4.14.1; CI verification pending due runner allocation. About/service catalogue remain withheld pending client approval; service-detail slugs return 404; manual screen-reader/contrast/design review remains open. Vercel Preview dpl_HCHD5D2DiZLprGZh6rwi9rr5FATn READY for exact branch head, root ".", SSO-protected. Existing Production-target deployment dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ from feature branch is a BLOCKED R3 governance finding pending exact owner approval and Production Branch inspection. |

## 3. Public wireframe register

| Stage | Artifact | Repository evidence | Actual status |
|---|---|---|---|
| 10.1 | Home page | Existing project specification/history | Prepared textual baseline; visual artifact not independently verified in this register |
| 10.2 | Service Request Form | Existing project specification/history | Prepared textual baseline; visual artifact not independently verified in this register |
| 10.3 | Services Listing and Service Detail | Existing project specification/history | Prepared textual baseline; visual artifact not independently verified in this register |
| 10.4 | Portfolio Listing and Portfolio Detail | WIREFRAME-10-4-PORTFOLIO.md v2.0.0 | Merged in PR #8 |
| 10.5 | Blog Listing and Article Detail | WIREFRAME-10-5-BLOG.md v2.0.0 | Merged in PR #9 |
| 10.6 | About | WIREFRAME-10-6-ABOUT.md v1.0.0 | Merged in PR #11 |
| 10.7 | Contact | WIREFRAME-10-7-CONTACT.md v1.0.0 | Merged in PR #13 |
| 10.8 | Shared public shell and global states | WIREFRAME-10-8-SHARED-SHELL.md v1.0.0 | Merged in PR #15 |

## 4. Admin UX register

| Area | Artifact | Repository evidence | Actual status |
|---|---|---|---|
| Admin UX roadmap | ADMIN-UX-ROADMAP.md v1.0.0 | PR #17 | Merged |
| Admin Login | WIREFRAME-ADMIN-LOGIN.md v1.0.0 | PR #17 | Merged |
| Admin Shared Shell | WIREFRAME-ADMIN-SHELL.md v1.0.0 | PR #17 | Merged |
| Admin Dashboard | WIREFRAME-ADMIN-DASHBOARD.md v1.0.0 | PR #17 | Merged |
| Requests list/detail/status workflow | WIREFRAME-ADMIN-REQUESTS.md v1.0.0 | PR #19 | Merged |
| Services management | WIREFRAME-ADMIN-SERVICES.md v1.0.0 | PR #21 | Merged |
| Portfolio management | WIREFRAME-ADMIN-PORTFOLIO.md v1.0.0 | PR #23 | Merged |
| Blog management | WIREFRAME-ADMIN-BLOG.md v1.0.0 | PR #25 | Merged |
| General Settings | WIREFRAME-ADMIN-SETTINGS.md v1.0.0 | PR #27 | Merged |

Wireframe documents are textual design specifications, not Figma source files or exported high-fidelity mockups. Do not infer the existence of image exports or editable design files unless exact repository artifacts are verified.

## 5. Architecture and implementation readiness

| Artifact | Repository evidence | Status |
|---|---|---|
| Engineering Delivery Baseline | docs/04-architecture/ENGINEERING-DELIVERY-BASELINE.md | Merged baseline |
| Implementation Readiness and Hosting Gates | docs/04-architecture/IMPLEMENTATION-READINESS-AND-HOSTING-GATES.md | Merged in PR #29 |

## 6. Repository implementation evidence

- PR #37 merged ADR-0001 and the documentation-integrity workflow to main.
- PR #45 contains the first executable Next.js/TypeScript frontend foundation on its feature branch; it remains Draft/open and unmerged. Historical exact-head Web Quality #48970035813 and Documentation quality #48970035797 passed on `8197681c5307653961cf05f8af05b77f68249e08`; these do not validate later commits.
- The frontend includes initial public routes, shared service catalog, RTL shell, SEO handlers, source-level tests, approved emblem and banner assets, self-hosted licensed Vazirmatn variable font, mobile disclosure navigation, contact-first conversion paths, and Playwright/axe browser quality with screenshot artifacts. Breadcrumbs use semantic ordered-list navigation; unconfirmed service-area claims are withheld from all public routes and the shared footer.
- A deterministic package-lock.json (lockfileVersion 3) is committed on PR #45 and the Web Quality workflow uses npm ci. Application-code commit `612f167a4306351b0527598135c9d9c9b1e2a1f2` passed Web Quality #48980490828, Documentation Quality #48980490810, and Browser Quality #48980490817. The latest PR head including documentation, `983e0f6f5d2ac2d6d11eac3903f4a1fc5b94641d`, independently passed Web Quality #48981671451, Documentation Quality #48981671535, and Browser Quality #48981671456. Browser Quality route rendering, responsive overflow, and keyboard navigation passed in Chromium, Firefox, and WebKit; axe and screenshot capture ran in Chromium. Latest exact-head browser run: https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/48981671456.
- The connected Vercel context on 2026-12-12 lists no accessible project linked to this repository. A historical Vercel bot comment reports a Ready project named hossein-mahdavi-services-tests with rootDirectory=tests; that is not the Next.js app at repository root and cannot be used for app visual acceptance. Project/deployment API lookups return 404. A valid app Preview remains unverified; import must use rootDirectory=. and the intended feature branch, without promoting it to Production. Competitive UX benchmark and quality gates are recorded in `docs/02-ux/COMPETITIVE-UX-QUALITY-BENCHMARK.md`. ESLint 9.39.5 remains pinned as an explicit EOL compatibility exception because the currently resolved Next.js lint plugins declare peer ranges only through ESLint 9; see Issue #44 discussion.
- Breadcrumbs use semantic ordered-list navigation, the current page is marked with `aria-current="page"`, and keyboard focus is visible. The benchmark includes qualitative reference research plus Chromium screenshots and automated responsive/keyboard/axe checks. Manual screen-reader testing, rendered contrast sampling, final brand palette approval, and full design sign-off remain open. Automated Firefox/WebKit coverage passed on the latest exact head; manual browser and assistive-technology review remains necessary.
- Backend/API integration, migrations, admin authentication, request persistence, Staging, and Production are not evidenced.

This register distinguishes branch implementation from merged main content and must be refreshed when PRs merge or new evidence is produced.

## 7. Rules

- Owner-confirmed brand-image usage/adaptation, phone, service areas, and business hours are recorded in the open content PRs; do not treat unmerged PR content as canonical main content or publish unapproved copy.

- Never label reconstructed/reconciled files as verbatim originals.
- User-supplied source text is the requirements source of truth, subject to recorded conflict resolution.
- Record provenance, version, status, and unresolved decisions.
- Do not turn logical database design into migrations until the API, privacy, retention, security, and host-dependent decisions are sufficiently settled.
- The approved frontend architecture is Next.js App Router + TypeScript; verify target-host capabilities before finalizing runtime/deployment topology.
- Keep the public design sequence 10.4 -> 10.5 -> 10.6 -> 10.7 -> 10.8, then Admin UX.
- Update this register when a document is recovered, reconciled, approved, superseded, or split.


## Current branch validation note — 2026-12-12

The last fully green code-bearing SHA 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e passed Web #129, Docs #153 and Browser #43. UI cleanup SHA 04dc passed Web #131 and Docs #155; Browser #45 was cancelled. Code-bearing head f44fdccf113e3d1061e6bb15b695727b46afadf9 failed Web #167, Docs #191 and Browser #81 before executable steps. Reruns were attempted and again failed with steps=null/no logs. No current-head tests executed; classify as Actions runner-allocation failure of unknown cause, not code-test failure or PASS.

## Production deployment governance — R3 blocker

Existing Vercel deployment `dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ` is READY with target=production, branch `feat/44-phase1-application-foundation`, SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a`, and production-domain aliases. GitHub default branch is `main`; exact owner approval and Vercel Production Branch configuration are not verified. No production controls or aliases were changed. Do not treat this deployment as an approved release; owner confirmation and exact approval evidence are required before any R3 follow-up.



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


## Document transfer checkpoint — 2026-12-13

Synced current execution evidence to PR #48 and the two Dama Gostar Notion governance pages.

- Current PR head: `8d2aadb34588f3adf789b6953241700791cda3f0`.
- Test file: `tests/public-foundation.test.mjs`; corrected stale homepage-copy and mobile CTA selector assertions.
- Exact-head CI #212/#236/#126 did not execute steps; no test result is claimed.
- READY Preview `dpl_9G6UcDAMwLDHquNY7tbYpJLiAeR7` is on prior head `2156930`, which has identical app runtime but predates the test-only change.
- New Preview attempt for `8d2aadb` blocked by Vercel daily quota.
- Human visual/accessibility review and owner sign-off remain open.

## Document transfer addendum — 2026-12-13

Synced latest mobile-navigation keyboard-accessibility refinement and CI evidence to project governance records.

- Component commit `7c011ec`; test commit/current PR head `456960e`.
- Escape and explicit close now restore focus to the menu toggle; regression assertions added.
- Exact-head Web #215 / Docs #239 / Browser #129 failed before steps/logs. No test result claimed.
- Existing READY Preview is older than this change; current-head Preview and owner visual sign-off remain outstanding.

## CI coverage statement correction — 2026-12-13

- Inspected all three workflow definitions and found the Documentation Quality workflow still echoed an obsolete statement that the repository had no application source and that frontend/browser checks were not yet present.
- Corrected `.github/workflows/docs-quality.yml` to accurately assign frontend checks/builds to Web Quality, browser/responsive/accessibility checks to Browser Quality, and reserve backend/database/API checks for when those layers are implemented.
- Workflow fix commit: `3c55712bff2cbe016f01189449bf57ebd6c0e2e2`.
- Current PR #48 remains Draft/open/unmerged. Latest known exact-code CI (before this docs-only workflow wording fix): Web #215, Docs #239, Browser #129 all failed before executable steps; no logs and no tests ran.
- No conclusion about root cause of GitHub runner failures.

## Exact-head execution refresh — 2026-12-13

- Verified PR #48 implementation branch: `feat/35-premium-public-ux`; observed latest working SHA: `d1b8f1df676a1f3d0518d0d1a4b722c6aeb3663f`. PR #48 remains OPEN / DRAFT / unmerged and targets `feat/44-phase1-application-foundation`.
- Vercel Preview deployment `dpl_C5Sy6cPRa8L9q5wsBePmot9WRSpd` is **READY** for this exact SHA, with `target=null` (Preview). URL: https://hossein-mahdi-services-mehfhwv1e-mohammad-goli-talari.vercel.app. Deployment metadata confirms Next.js and Git source branch/SHA. This is build/deployment evidence only; it is not visual, functional, accessibility, reviewer-access or Production acceptance.
- Exact-head GitHub Actions runs: Documentation quality `49133539223`, Web Quality `49133539271`, Browser Quality `49133539228`. All completed with failure; the Jobs API returned `steps=null` and `logs_url=null` for all three jobs. No test/build/browser command is evidenced as executed. Mark exact-head CI **NOT VERIFIED / BLOCKED**, not application-test failure and not PASS. Root cause remains undiagnosed.
- No independent PR review submissions are present. Manual rendered review, required viewport matrix, keyboard, screen-reader, 200% zoom/reflow, rendered contrast, cross-browser QA and owner visual sign-off remain open.
- Current design gate: MagicPath A/B/C and D/D1/D2 are exploratory only. The previously recommended D direction uses the superseded green/sage/ivory/copper palette and cannot be treated as an approved implementation handoff. The owner-approved logo/banner palette is now the canonical direction, but no revised high-fidelity design has been validated against it.
- Tool constraints: MagicPath external-agent API quota is exhausted (50/50); Figma remains Starter/View-only. No paid upgrade, billing change or seat purchase is authorized. Do not retry quota-consuming design calls or claim new prototype inspection. Continue with repository-owned evidence and free/local verification only.
- Admin remains specification-only; no route, authentication/session, API, database, persistence or CRUD implementation. Issue #42 contracts remain a prerequisite. Request submission stays inactive.
- No merge, Production promotion, domain/DNS, project settings, backend, database, billing, paid tool or access changes were performed.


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


## Preview and source-to-direction audit handoff — 2026-12-14

The static implementation-to-Art Direction V2 gap audit is recorded at `docs/02-ux/IMPLEMENTATION-TO-ART-DIRECTION-V2-GAP-AUDIT-2026-12-14.md`. It includes the current READY Preview identity, seven public-route HTTP checks, source-level design/contrast findings, exact-head Actions evidence, positive content-integrity controls and explicit evidence limits. It is not a screenshot-based visual audit. No application source changed. G4 and contract freeze remain BLOCKED; PR #48/#43 remain Draft/open/unmerged.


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


## 2026-12-25 — Customer-reviewed homepage baseline confirmed

Owner confirmed the current homepage/template has already been shown to and liked by the client. Preserve its composition and extend its actual visual language to all agreed Phase 1 pages with page-specific layouts. The A/B/C exploratory visual directions are no longer an owner-selection gate; the previous G4 selection checkpoint is superseded. See [Issue #35](https://github.com/telar-lab/hossein-mahdavi-services/issues/35), [PR #48](https://github.com/telar-lab/hossein-mahdavi-services/pull/48), and the new docs/02-ux/OWNER-ACCEPTED-HOMEPAGE-BASELINE.md record.

Phase 1 includes ten public route types and the single-admin Login, Dashboard, Requests/Detail, Services, Portfolio, Blog and General Settings areas. Preserve the existing Phase 1 exclusions. Backend/API/DB/auth/request persistence/private uploads remain blocked by Issue #42 until contract decisions and actual hosting evidence are complete. No content claim, Production publication, merge or release approval is implied.


## Implementation coverage audit — PR #77 source head 921411c — 2026-12-25

Compared the current frontend integration candidate with the approved Phase 1 PRD and sitemap. Present public modules: Home, About, Services listing, Service Detail route (intentionally returns 404 pending client-approved service catalogue), Contact, Portfolio listing, Blog listing and Request Service (intentionally inactive until secure intake exists). Portfolio Detail and Article Detail have no explicit page modules yet; no approved portfolio/article entries exist. The functional single-admin UI routes are absent from this candidate. About remains a safe placeholder pending approved copy; Portfolio and Blog correctly show empty states rather than fabricated records.

This candidate is not the complete Phase 1 product. Remaining public work includes the full page-specific templates/route behavior and final content/SEO/accessibility acceptance. Admin login/shell/dashboard/request management/content management/settings remain Phase 1 deliverables; functional auth/API/data integration is gated by Issue #42. Admin design preparation may proceed from the approved wireframes and customer-reviewed homepage visual language, but must not be represented as functional before secure integration.

PR #77 exact-head checks: Web #51792738167 SUCCESS (40/40 source tests, 0 dependency vulnerabilities, lint/type/build); Browser #51792738162 SUCCESS (20 passed, 4 expected skips; Chromium axe WCAG 2.2 AA and responsive/navigation); Docs #51792738305 SUCCESS. These checks do not cover the missing admin/backend vertical slices or establish full Phase 1 acceptance.
