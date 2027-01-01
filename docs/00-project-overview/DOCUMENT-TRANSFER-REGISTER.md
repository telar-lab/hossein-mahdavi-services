# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 2.25.0  
**Status:** Phase 1 implementation candidates are tracked in Draft/open/unmerged PRs #79, #85, #86, #87, #88 and #89. Exact-head evidence and remaining gates are recorded in Project Status v3.0.0 and the current handoff. No merge or deployment has occurred.  
**Last reviewed:** 2026-12-29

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


## Editorial content launch — 2026-12-25

- Document: docs/01-product/EDITORIAL-CONTENT-LAUNCH-2026-12-25.md
- Purpose: records the owner-requested eight-article public editorial increment, article inventory, editorial safety/accuracy rules, technical sources, static route architecture, indexing gate and exact-head CI evidence.
- Source of truth: PR #79 / branch feature/79-original-blog-library; code-bearing head ba9adc1e833267076116e6524f11699347de9392.
- Validation: Web #51816273235 PASS; Browser #51816273229 PASS; Docs #51816273202 PASS. Browser evidence artifact 17860297392.
- Handoff: article content is code-managed; CMS/admin/database/media workflows remain blocked by Issue #42. PR remains Draft/unmerged; no Production deployment.


## Final exact-head CI confirmation — PR #79 — 2026-12-25

- Latest docs-synchronized SHA: `965a262c4fb60d0072a8514ad9b52c80242619a6`.
- Web Quality #51816628685 PASS; Documentation Quality #51816628684 PASS; Browser Quality #51816628675 PASS (job #160193745312, including screenshot/trace upload).
- PR #79 remains Draft/open/unmerged; content remains code-managed; CMS/admin/database/media workflows remain blocked by Issue #42. No Preview/Production deployment.


## Final article increment and Preview — 2026-12-25

- PR #79 code-bearing SHA: \`d22e40e90ea36fde62c432318ac594877c4697a7\`.
- Article inventory: eight original Persian technical guides, 8 unique slugs/titles/excerpts and 36 unique section headings; 8 topic-specific vector illustrations; DOE/EPA/GSA technical references.
- Corrected related-article ordering and added browser assertions for three unique related articles on each detail route.
- Replaced one PDF source whose accessibility could not be verified with the accessible DOE HVAC Design and Implementation Guidance page.
- Exact-head validation: Web #51823954599 PASS; Docs #51823954565 PASS; Browser #51823954580 PASS (29 passed, 4 expected skips; artifact 17863572870).
- Vercel Preview READY: \`dpl_HWjDqcFKk1ycUvwbLY3kyrae2pHs\`, https://hossein-mahdavi-services-bdyjff3da-mohammad-goli-talari.vercel.app.
- PR remains Draft/open/unmerged. No Production deployment. CMS/admin, persistence and media remain gated by Issue #42.


## Responsive article-detail visual QA — 2026-12-25

- Extended the browser screenshot evidence matrix to include the first article detail route, \`/blog/building-systems-preventive-maintenance\`, at 360px mobile, 768px tablet and 1440px desktop.
- Exact test commit: \`f57dcb07acf8f10837e3d9456ea8da4f22ddd189\`.
- Browser Quality #51830985241 — SUCCESS: 29 passed / 4 expected skips. The route matrix, responsive overflow checks, all eight article routes, related links, 404 handling, and Chromium axe WCAG 2.2 AA checks passed. Screenshot/trace artifact: \`17866531748\`.
- Manual review of the captured article detail screenshots confirmed the desktop two-column reading layout, tablet/mobile single-column reflow, article illustration, takeaways panel, source list, related links and contact band. No visible clipping or horizontal overflow was observed in the reviewed screenshots.
- Web Quality #51830985196 — SUCCESS (source tests, dependency audit, lint, TypeScript, production build).
- Documentation Integrity #51830985176 — SUCCESS.
- Vercel Preview deployment \`dpl_21i6zyogPZau6Fj8TRdun36nxP1c\` is READY for the exact test commit. URL: https://hossein-mahdavi-services-c5zn07pq1-mohammad-goli-talari.vercel.app. It is Preview only; no Production deployment.
- No application behavior changed in this increment; only responsive screenshot coverage was expanded. PR #79 remains Draft/open/unmerged and stacked on PR #78.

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

## Final transfer checkpoint — 2026-12-25

Current handoff source: `docs/handoff/current.md`; project state: `docs/00-project-overview/PROJECT-STATUS.md`; exact dependency register: `docs/engineering/dependencies.md`; control evidence: `docs/engineering/control-register.md`; article approval/implementation: `docs/01-product/EDITORIAL-CONTENT-LAUNCH-2026-12-25.md`.

Consolidated PR #79 targets `main` at `b215275c22d69cf217b081a06bad1e0d777dea3d`. Web, Docs and Browser exact-head checks all PASS; Vercel Preview is READY. PR remains Draft/unmerged. Human technical publication approval, independent review, main governance, Production build/alias, Production environment, authorized AzarOnline plan, Staging, backup/restore and rollback remain open. No Production release is claimed.


## Authoritative handoff pointer and exact-head checkpoint — 2026-12-27

Use `docs/handoff/current.md`, `docs/00-project-overview/PROJECT-STATUS.md`, `docs/engineering/event-log.md` and `docs/engineering/control-register.md` as the current status sources; older dated summaries above are historical.

- PR #79 current head `72d18c3696c89d3d89ba1743a7f401f577ed1827`, Draft/open/unmerged, base `main`.
- Exact-head Web #51936153061, Browser #51936153012 and Docs #51936153069 all SUCCESS on GitHub-hosted `ubuntu-24.04`.
- Browser artifact #17907287290: 21 screenshots, 360/768/1440; contact-sheet review and full-resolution Home/Services desktop sampling completed.
- G4 remains IN PROGRESS; manual screen-reader, 200% zoom/reflow, interaction/focus, original customer screenshot comparison and explicit visual acceptance remain open.
- Issue #42 and #33 remain open. No merge, deployment, Production, alias/DNS or hosting mutation. Article technical review and exact-version publication approval remain pending.


## Final exact-head evidence transfer — 2026-12-27

The exact-head CI evidence for `7192f44b0d90ad13d13c9e5fcdff3b7be57ea48a` is complete: Web #52011375856 SUCCESS; Browser #52011375913 SUCCESS (29 passed / 4 expected skips; axe WCAG 2.2 AA and responsive reflow checks); Docs #52011375984 SUCCESS. Artifact #17937295095 contains browser screenshots/evidence. See `docs/handoff/current.md` for the authoritative gates. G4 remains IN PROGRESS; Issue #42 and #33 remain open; PR #79 remains Draft/unmerged. No merge, backend, deployment or hosting mutation occurred.


## Implementation transfer — 2026-12-29

The historical source-document register above is retained as provenance. Its old Section 6 statement that no application source exists is superseded by the verified candidate state below.

| Artifact | Current implementation source | Evidence / status |
|---|---|---|
| Public frontend | PR #79, feature/79-original-blog-library | Draft/open/unmerged; exact-head Web, Browser and Docs evidence recorded in PR #79 |
| API contract / OpenAPI 3.1 | PR #85 | 62 operationIds / 52 paths; Draft/open/unmerged |
| Laravel backend | PR #86, feat/phase1-laravel-request-domain | Head e800ab0df305a25a7839db4c6ffe3127f2d990db; 67 tests / 2,272 assertions on PHP 8.4, SQLite and MySQL 8.0; exact-head Backend and Docs checks passed |
| Admin console | PR #87, feat/phase1-admin-console | Head 7059fb4957698794d206f7bc43979c7008f5d0ea; 52 source tests; 59 browser tests passed / 4 expected skips; Web, Browser and Docs checks passed |
| Public CMS integration | PR #88, feat/88-public-cms-integration | Server-side services/articles/portfolio reads, fail-closed default-off flag, dynamic sitemap and CMS route integration; exact-head CI pending |

The integration contract is recorded in docs/06-api/PUBLIC-CMS-FRONTEND-INTEGRATION.md. The eight existing articles remain Pending Technical Review; the CMS lifecycle does not enforce a separate qualified-review record. PUBLIC_CMS_CONTENT_ENABLED defaults to false. No customer intake, media delivery, SMS delivery, host runtime, Staging, Production, merge or DNS action is implied.

Issue #42 remains OPEN/BLOCKING for legal/privacy/retention, numeric abuse limits/session recovery, AzarOnline Node/Passenger/SSR and shared-host process/filesystem isolation, private media, worker/provider, backup/restore, manual G4, Staging and release evidence.


## Consolidated transfer checkpoint — 2026-12-29

| PR | Verified code head | Exact-head evidence |
|---|---|---|
| #79 | a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b | Web, Browser and Docs PASS |
| #85 | c921b228abe0b6d0024f0e9e45775ed8a99cd1ee | Docs PASS; nullable provider contract |
| #86 | a7c0466e6f847b1041734198e624dcc8d822da14 | PHP 8.4.29 + MySQL 8.0.46: 68 tests / 2,278 assertions PASS; Docs PASS |
| #87 | c93f36ac1c4b08940fd1365947953bffda6f407e | Web 53 PASS; Browser 59 PASS / 4 expected skips; Docs PASS |
| #88 | code 67211d314cb6bc01f8b6dbae80ccb282223fb7e7; docs ba2cc87e9574ac5a40b985d01e0ae7eb72ab1b83 | Web 61 PASS, zero dependency vulnerabilities, lint/typecheck/build PASS; Browser 59 PASS / 4 expected skips; Docs PASS |
| #89 | code 50da136c9b332c7ebdb4f32ed864db071447c8e5; docs 45c5760a7f3c92bf13cb50cda3ec7474e4f781b5 | PHP 8.4.29 + MySQL 8.0.34: 75 tests / 2,313 assertions PASS on both; Docs PASS |

### New security and operations baselines

- `docs/07-security/DATA-PRIVACY-RETENTION-REGISTER-2026-12-29.md`: actual data inventory and unresolved lawful basis, consent, encryption, retention, deletion, processor and backup gaps.
- `docs/07-security/PRIVATE-MEDIA-SECURITY-ARCHITECTURE-2026-12-29.md`: private media storage, scanning, review, controlled delivery and deletion requirements; upload/delivery remain unavailable.
- `docs/07-security/AZARONLINE-HOST-CAPABILITY-REGISTER-2026-12-29.md`: documented cPanel/PHP/MySQL/cron/backup capabilities and unverified SSR, private storage, upload, restore and isolation constraints.
- PR #89 worker core remains fail-closed: empty provider registry, default deny-all delivery guard, no real provider or schedule. No live SMS.
- Public request intake remains disabled by default. Application-level field encryption for service-request identity/contact fields is not evidenced; DB encryption at rest is unverified.
- No PR merge, deployment, DNS mutation, Staging activation or production customer intake occurred.

Issue #42 remains OPEN/BLOCKING for legal/privacy/retention, field-level encryption, SMS consent, numeric rate limits, Node/Passenger/SSR, Dama/Otragh isolation, private media, provider activation, Composer Lock, backup/restore, Staging, manual G4 and release approval.


## Continuation transfer — CMS exact-head and redirect audit — 2026-12-29

- PR #88: `feat/88-public-cms-integration`, head `9274a45b8159268afcab156661b43775f15c7d5a`, base PR #87 head `c93f36ac1c4b08940fd1365947953bffda6f407e`, Draft/open/unmerged.
- Exact-head Web #52509249281: 63/63 tests, zero dependency vulnerabilities, lint/typecheck/build PASS. Browser #52509249268: 59 PASS / 4 expected skips, Chromium axe WCAG 2.2 AA PASS. Docs #52509249487 PASS.
- Live Laravel-to-Next integration is not tested; CMS remains default-off.
- Redirect lifecycle audit found RED-005/RED-006 gaps: service slug redirects absent; article/portfolio mutation atomicity and collision/self-loop/cycle checks not evidenced. See the updated Public CMS Integration document and Current Handoff.
- No merge, deployment, DNS change, live SMS, or public customer-intake activation.


## Requirement matrix and responsive continuation transfer — 2026-12-30

- New authoritative traceability artifact: `docs/10-roadmap/PHASE-1-REQUIREMENT-IMPLEMENTATION-MATRIX-2026-12-30.md`, tracked by Issue #105 / PR #107.
- 28/28 requirement rows assessed; 0/28 evidenced as Production-accepted by this assessment. The 100% number means only that every identified requirement row has a status/evidence assessment.
- Public frontend/admin and Laravel backend are separate Draft/open/unmerged PR chains. API-client/UI tests and backend tests do not establish live integration.
- Issue #104 / PR #106: first Browser Quality run #52783166681 reproduced the short-viewport menu overflow across Chromium/Firefox/WebKit (320×360 viewport; panel bottom 400px). Fix committed at `703f53d8fbff119d9b1c37545642c260f26d8fa4`; exact-head Browser/Web validation pending.
- Preserve the accepted Home composition; manual G4 and client acceptance remain open. No merge, Staging/Production, DNS, customer intake or live SMS.


## Exact-head follow-up transfer — 2026-12-30

- PR #106 current head `5230777409807522e8e4222fb89b87c91820ecb4`: Web Quality #52784630901 SUCCESS; Browser Quality #52784630832 IN PROGRESS. The earlier Browser run reproduced 320×360 menu overflow across Chromium, Firefox and WebKit; CSS fix and lint cleanup are committed. Do not report Browser success until the current run completes.
- Issue #108 tracks the missing qualified technical-review gate for the eight Pending Technical Review articles. No publication is authorized until revision-bound technical review and separate editorial approval exist.
- PR #107 contains the 28-row traceability matrix. Assessment coverage is not feature completion or release acceptance.


## Expanded responsive matrix transfer — 2026-12-30

- PR #103 closed as superseded by PR #106.
- PR #106 current head `c02d13785ff0a5b7d5837d0861d82e612ff26a21` now tests every public route and all eight admin routes at 14 viewport widths (320–1920 CSS px), plus menu/admin item geometry and short-height scrolling.
- Web Quality #52785306798 SUCCESS; Browser Quality #52785306818 IN PROGRESS. The short-height fix passed on an intermediate head (74 passed / 4 expected skips); latest all-route Browser validation remains pending.


## Balanced responsive matrix transfer — 2026-12-30

- PR #106 current head `06daad36442dc189718a328da34e20b9a32a9d7b`: Web Quality #52786350871 SUCCESS; Browser Quality #52786350886 IN PROGRESS.
- All public/admin routes are checked at seven representative widths; shared menu/admin nav item geometry remains at 10/12 widths.
- The prior 14-width all-route loop exceeded the 30-second Playwright per-test timeout because of navigation volume, without a layout-bound assertion failure. The balanced exact-head Browser result is pending.


## Latest per-route responsive transfer — 2026-12-30

- PR #106 current head `388da5eef845d45a4f39e09d534a6a25acdf105e`: Web Quality #52787167306 SUCCESS; Browser Quality #52787167050 IN PROGRESS.
- Admin route checks are split one route per test after the combined seven-width test hit the 30-second per-test timeout in Firefox; the same seven widths are preserved.
- Previous short-height correction passed Browser Quality on intermediate head; latest exact-head Browser result remains pending.


## Responsive visual evidence handoff — 2026-12-30

- Validated PR #106 head `388da5eef845d45a4f39e09d534a6a25acdf105e`: Web + Browser Quality SUCCESS; Browser 95 passed / 4 expected skips. Artifact #18255204464 includes six public pages at mobile/tablet/desktop.
- Current PR #106 head `15e87d6495f9c0300c482293ed05ec22fd4b4940` adds explicit open-menu screenshots (public 360px, public 320×360, admin 360px). Web #52788386794 SUCCESS; Browser #52788386787 IN PROGRESS.
- Manual review and exact owner-device clipping reproduction remain outstanding; do not treat screenshot generation as visual approval.


## Open-navigation visual evidence — final 2026-12-30

- PR #106 head `15e87d6495f9c0300c482293ed05ec22fd4b4940`: Web #52788386794 and Browser #52788386787 SUCCESS; 95 passed / 4 expected skips.
- Artifact #18256133459 contains open public navigation 360px, public short-height 320×360, and admin navigation 360px screenshots across Chromium, Firefox and WebKit.
- Selected screenshots manually inspected; tested menu items/actions fit within the panel, and short-height content is internally scrollable. Owner-specific device/browser reproduction and 200% zoom/reflow remain open.


## Exact-head continuity update — 2026-12-31

Current implementation candidates and evidence:
- Frontend PR #110 head `8fac79f9598d9cff0b2b4dfb9e2f05e515ebec63`: Web #52941649839, Browser #52941649824 and Documentation #52941649831 SUCCESS.
- Backend PR #86 head `a7c0466e6f847b1041734198e624dcc8d822da14`: Backend #52487859290 and Documentation #52487859446 SUCCESS; 68 tests / 2,278 assertions on PHP 8.4.29 and MySQL 8.0.46. No committed composer.lock; locked install remains unverified.
- PR #107 matrix remains Draft/open/unmerged. The 28-row matrix is traceability, not completion.
- Issue #108 remains P1/open; all eight articles remain Pending Technical Review. No article publication is authorized until reviewer qualification/authority is owner-approved and revision-bound technical plus separate editorial approval are enforced.
- Redirect lifecycle and Issue #42 runtime/privacy/hosting gates remain open.

No Staging activation occurred. Staging requires explicit owner approval; Production requires successful Staging verification and separate approval.


## Exact-head content publication and redirect checkpoint — 2026-12-31

### Current implementation candidates (all remain Draft / unmerged)

- **Backend article publication gate — PR #113**, branch `feat/108-revision-bound-article-review`, head `084921ff18e88e92757d16d51bf4a34c59fa29c4`: Backend Quality and Documentation Quality PASS on this exact SHA. Implements SHA-256 revision-bound approval pointers, append-only technical/editorial review events, separate empty-by-default reviewer/approver allowlists, publish guard, invalidation on content edits, automatic unpublish on rejection/withdrawal, public list/detail/category filters, and backend `PUBLIC_ARTICLES_ENABLED=false` kill switch. PHP 8.4 and MySQL 8 integration suite passed. No real reviewer or approver has been designated.
- **Public draft-preview closure — PR #114**, branch `fix/108-disable-public-article-review-preview`, head `3460501a7b947eeb41fd5ff2c338de51b91dfb7c`: Web, Browser and Documentation Quality PASS. Removed unauthenticated `?review=1` draft exposure from Blog, Services and About. Public routes now use only public CMS API readers; unapproved source drafts are not rendered by these routes.
- **Admin publication-review UI — PR #115**, branch `feat/108-admin-publication-review-ui`, head `bab6b9ae9d6c0ff68b73584208a136565bdb9bc2`: separate technical/editorial forms, revision state, review history, issuer-only latest technical withdrawal, and Publish disabled until both approvals match current revision. Web and Docs passed on the prior UI head; Browser found a strict locator collision and CSRF mock omission, both corrected. Exact-head checks for this latest SHA are queued/pending; do not mark accepted yet. Depends on PR #114 and backend endpoints in PR #113.
- **Atomic slug redirects — PR #116**, branch `feat/112-atomic-slug-redirect-lifecycle`, head `30f6388f08a1825251a007f792cb6fce1fb74c20`: Backend Quality (PHP 8.4 + MySQL 8 integration) and Documentation Quality PASS. Adds shared redirect manager, atomic rename+redirect transactions for Service/Article/Portfolio, direct target-ID one-hop resolution, collision 409, same-resource slug reclaim, and Service old-slug resolution. Depends on PR #113.
- **Frontend request management — PR #110**, branch `feat/109-admin-request-detail-history-filters`, head `8fac79f9598d9cff0b2b4dfb9e2f05e515ebec63`: Web, Browser and Docs PASS. Its API fixtures are not live Laravel/MySQL/Sanctum integration.
- **Backend foundation — PR #86**, branch `feat/phase1-laravel-request-domain`, head `a7c0466e6f847b1041734198e624dcc8d822da14`: Backend and Docs PASS. `apps/api/composer.lock` remains absent and CI resolves dependencies with `composer update`; locked deterministic installation remains a blocker.

### Content publication governance

All eight educational articles remain **Pending Technical Review / non-public**. Technical and editorial allowlists remain empty. Reviewer qualification, professional authority, identity and thresholds must be explicitly owner-approved before any user ID is configured. Frontend `PUBLIC_CMS_CONTENT_ENABLED=false` and backend `PUBLIC_ARTICLES_ENABLED=false` remain off. No article has been approved or published by these candidates.

### Dependencies and release boundary

- PR #113 stacks on PR #86; PR #116 stacks on PR #113.
- PR #114 stacks on PR #110; PR #115 stacks on PR #114 and calls PR #113 APIs.
- PR #107 remains Draft/open/unmerged. The 28/28 matrix count is traceability coverage only, not implementation acceptance.
- Issue #42 remains release-blocking for privacy/retention, auth/session/CSRF/CORS, rate limits, sanitizer/media/storage, AzarOnline runtime/isolation, worker/provider, backup/restore, monitoring and rollback.
- No Staging activation occurred. Staging requires explicit owner approval; Production requires successful final Staging tests and separate approval.


## ACDP-01 synchronization — 2027-01-01

The Phase 1 matrix and continuity registers were refreshed against current PR refs and exact-head CI for #86/#110/#113/#115/#119/#124/#126. See docs/handoff/current.md and the 2027-01-01 authoritative matrix checkpoint. This is an evidence refresh, not client acceptance, Staging acceptance or Production readiness. The new documentation commit requires exact-head Documentation Quality before validation is claimed.


## Production admin session security candidate — 2027-01-01

PR #127 (Issue #42) exact head 285ca0a80b08be4ed94e8a19614618357d0873ba, based on PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471:
- Backend Quality #53173326273 PASS: PHP 8.4 72 tests / 2,286 assertions; MySQL 8 72 tests / 2,286 assertions.
- Documentation Quality #53173326289 PASS; Composer lock install and locked audit succeeded with no advisories.
- Production admin CSRF/login/logout/identity/protected routes fail closed until HTTPS APP_URL, non-empty APP_KEY, APP_DEBUG=false, database-backed encrypted sessions, Secure cookie, explicit SameSite and positive explicit lifetime, exact HTTPS CORS origins, and explicit non-local Sanctum stateful domains are configured. Wildcard/path-bearing CORS origins and wildcard/localhost stateful domains are rejected.
- The guard does not choose topology-dependent values. No host/env/database/account/deployment was changed. This is source-level behavior only; Issue #42 remains OPEN/P0 pending actual-host and privacy/isolation/operations evidence.
- PR #127 remains Draft/open/unmerged pending independent security review.


PR #127 production admin session guard final exact-head validation: 6395c847af0abc7ad4f4e5e8c6bd27f4c1a0daea; PHP 8.4 and MySQL 8 each 74 tests / 2,290 assertions; Backend and Docs Quality pass. See Current Handoff and Issue #42. This is source-level fail-closed behavior, not actual host evidence.

PR #124 permanent service redirect refinement validated on exact head 90d8e0d2c6210ebb63021daf67da5a44a015ef15: Web/Browser/Docs pass; Browser 107 passed / 4 skipped. See Current Handoff and Issue #112. Live API/Staging integration remains open.
