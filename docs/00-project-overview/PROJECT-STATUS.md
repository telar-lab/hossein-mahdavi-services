# Project Status and Baseline

**Version:** 2.25.0  
**Status:** Customer-reviewed homepage is the accepted public visual baseline. PR #77 frontend/CI candidate head 921411c has exact-head Web/Browser/Docs PASS; G4 page-template handoff and rendered visual QA remain in progress. Issue #42 still blocks functional backend, authentication, request persistence and private media. No PR merge, deployment or Production release is claimed.
**Last reviewed:** 2026-12-25  
**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otagh Lab

## 1. Purpose

Build a Persian, RTL, responsive website for the Dama Gostar service brand, with a basic admin panel for service-request intake and public content management.

## 2. Client and business context

Content source: original business introduction supplied by Hossein Mahdavi in the initial project conversation; later contact and asset approvals recorded by the project owner. Corrected source and wording are preserved in `docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md`.

Public brand/display name: «دما گستر»; tagline: «مهندسی دمای مطلوب، آسایش پایدار». Owner approval for public use and adaptation of both supplied brand images is recorded in PR #32. Preserve canonical originals unchanged; create and document derivatives separately. The approved emblem is used in the frontend.

The business is a young, hands-on building-services operation, not an industrial company. Owner clarification (2026-12-14): Hossein is approximately 20 years old with around 2–3 years of practical experience. The original client introduction describes building mechanical installations, cooling/heating systems, installation/commissioning, maintenance, troubleshooting and repair of air conditioners, heating packages and related equipment, plumbing and building installations. Do not inflate this into industrial contracting, large engineering teams, long company history or unverified qualifications. Do not publish personal age without separate approval. Edited draft and provenance are recorded in `docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md`.

Received service-area list: Sari, Qaemshahr, Neka, Behshahr, Babol, Juybar, and areas near Sari. Working hours: 08:00–20:00 Asia/Tehran on working days excluding holidays. Primary phone: 09054945338. These owner-confirmed details are recorded in open content PRs and are not yet merged to main. Public service coverage, final service catalogue and About copy remain unapproved. WhatsApp enablement, email, public address, social links, credentials, and project publication permissions remain pending.

Target audience: people responsible for homes and buildings who need installation, servicing or repair of cooling/heating equipment, packages, plumbing or building services. Commercial work must not be presented as a specialty until confirmed.

## 3. Commercial baseline

- Phase 1 development agreement: 30,000,000 toman.
- Domain, hosting/server, and third-party service charges are separate.
- Estimated Phase 1 duration: 18–28 working days, dependent on timely client inputs and approvals.
- Technical warranty: 60 days after handover, limited to defects in agreed and delivered functionality.
- Optional monthly support was discussed at 1,200,000 toman with limited scope; binding only if present in the final agreement.
- The signed/final agreement takes precedence over this project summary.

## 4. Phase 1 scope

Included scope: public Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, Service Request; admin Login, Dashboard, Requests/Details, Services, Portfolio, Blog, General Settings; server-validated request intake; content management; basic technical SEO; responsive implementation; Production deployment.

Request fields: full name, phone, service, city, and area required; exact address, description, image, and preferred contact time optional.

Initial statuses: New, Reviewing, Contact Needed, In Progress, Completed, Cancelled.

Excluded: full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp/call capture, mobile app, AI/advanced automation, ongoing SEO services, monthly content production, and advertising.

Calls and WhatsApp conversations are not automatically captured. Only website-submitted requests are stored.

## 5. Document baseline

See DOCUMENT-TRANSFER-REGISTER.md and BASELINE-RECONCILIATION-REPORT.md. Reconciled documents are not represented as verbatim transcripts.

## 6. Approved architecture and open contracts

ADR-0001 is approved and merged through PR #37. Approved Phase 1 architecture: Modular Monolith; Next.js App Router + TypeScript for public pages; Laravel 13 + PHP 8.4 target; MySQL 8; REST API under /api/v1; Laravel Sanctum for SPA/session authentication. Exact hosting plan/domain topology remain unverified and are deployment gates.

Issue #42 / PR #43 cover database, API, privacy, and security contracts. They must be resolved before backend implementation and migrations. Host-dependent cookie domain, CORS, CSRF, Sanctum stateful domains, storage, and runtime decisions require verified host/domain evidence.

## 7. Client inputs still pending

Final approval of edited About copy, exact service catalogue, public coverage of the proposed cities, verified contact channels/address/social links, brands/equipment/credentials, real portfolio evidence and publication permissions, domain and hosting details. No unconfirmed claims may reach Production.

## 8. UX and design progress

Public and Admin textual UX specifications are recorded in the repository (public sequence 10.1–10.8; Admin Login, shell, dashboard, requests, services, portfolio, blog, settings). Textual specifications are not Figma source files or high-fidelity visual artifacts. See `docs/02-ux/COMPETITIVE-UX-QUALITY-BENCHMARK.md`.

## 9. Engineering delivery controls

- Issue-first scope, acceptance criteria, feature branches, pull requests, and diff review.
- Automated CI on the exact PR head; failed required checks block merge.
- Appropriate source/unit, integration, end-to-end, accessibility, SEO/rendering, security, and manual QA.
- Staging before Production; explicit owner authorization for Production.
- Backups, tested restore, monitoring, privacy-aware logs, rollback, and release records.
- Documentation, implementation, tests, and status updated together.

## 10. Current implementation and exact-head evidence

PR #45 is the first executable Next.js/TypeScript frontend foundation. It remains Draft/open and unmerged. Last fully green code-bearing PR head: 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e; latest code-bearing UI-cleanup SHA: 04dc6adb352c888dbca0a1328014d40c1d67351b (Web #131 and Docs #155 passed; Browser #45 cancelled); current PR head a1ae275cff00d03ac770e14c8961424514e715f0 (docs-only commits continue after the latest code-bearing SHA). Current main HEAD is 7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe (main.protected=false); PR #45 base matches current main and is 0 commits behind.

All three workflows passed on that exact head:
- Web Quality run #49006120076 (run 129): npm ci; 25 source-level tests; npm audit --audit-level=high found 0 vulnerabilities; ESLint; TypeScript; Production Build.
- Documentation Quality run #49006119984 (run 153): repository documentation integrity passed.
- Browser Quality run #49006119999 (run 43): 20 passed / 4 intentional skips. Chromium, Firefox and WebKit cover public-route rendering, responsive overflow at 360/390/768/1024/1280/1440px, keyboard mobile navigation and baseline HTTP security headers. Chromium additionally runs axe against WCAG 2.2 A/AA tags (all tagged violations fail the test) and captures screenshots; Firefox/WebKit skip only these Chromium-only tasks.
- Browser evidence artifact #16630760872 contains 18 screenshots across six public routes and mobile/tablet/desktop viewport classes; it expires 2026-12-26 17:52 UTC.
- Latest screenshots were manually sampled for layout and content integrity. This does not constitute final design sign-off, full visual regression testing, manual contrast verification or screen-reader testing.

The frontend includes the RTL public shell, responsive navigation, shared contact configuration, direct-contact CTAs, self-hosted Vazirmatn variable font with SIL OFL attribution, canonical-origin validation, production/indexing gates, approval-aware robots/sitemap, baseline response security headers and regression tests.

Content-integrity correction: About copy and detailed service catalogue remain unapproved and are withheld. The homepage uses only the approved broad activity description and direct-contact path; the Services page explains that the catalogue is pending approval; service-detail slugs return 404. Portfolio/Blog remain empty; request submission is inactive. No unapproved service-area claims or fabricated case studies/articles are published.

The application package-lock is committed and application dependencies install with npm ci. The Browser Quality workflow now pins @playwright/test@1.66.0 and @axe-core/playwright@4.14.1 in its install command; exact-head CI verification remains pending due runner allocation (DEP-013).

A valid Vercel app Preview is now verified: project hossein-mahdavi-services is linked to telar-lab/hossein-mahdavi-services, Next.js, root directory ".". READY deployment dpl_3rSje2uPuerUSnr5teVVCWyLHh4u is built from code-bearing SHA f44fdccf113e3d1061e6bb15b695727b46afadf9; build logs show TypeScript success, 11 generated routes and deployment completion. SSO protection is enabled for deployments except custom domains; reviewers need authorized team access. This is a Preview only (project live=false; target=null), not Production.

At code-bearing SHA f44fdccf113e3d1061e6bb15b695727b46afadf9: Web #167, Browser #81 and Documentation #191 failed before executable steps. Browser rerun again failed with steps=null/no logs; Web/Docs reruns were queued at last check. This is runner-allocation failure, not application-test evidence. No tests ran on the current head; the last fully green code-bearing SHA remains 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e. Treat this as a reproduced GitHub Actions runner-allocation failure of unknown cause, not as application test failure or PASS.

No Laravel application, migrations, API integration, admin authentication, request persistence, Staging, Production deployment or merge has been completed. PR #45 remains Draft/open. Green CI does not equal manual design sign-off, complete accessibility conformance, full security audit or Production readiness.

## 11. Remaining release gates

- Manual screen-reader testing (including VoiceOver/NVDA), rendered contrast sampling, final brand palette sampling/approval, and full interaction-state visual review.
- Final About copy and service catalogue approval; unapproved routes remain noindex/out of sitemap.
- CSP nonce strategy; dependency/security review; full security verification.
- Resolve Issue #42 / PR #43 API, database, privacy, retention, upload, and security contracts before backend implementation.
- Verify actual hosting/domain capabilities, then staging and production security/release checks.
- Real service imagery and approved portfolio evidence; do not substitute stock imagery as company work.

## 12. Known technical exception and truthful status

ESLint 9.39.5 remains an explicitly tracked EOL compatibility exception because the currently resolved lint-plugin peer ranges stop at ESLint 9. Do not force ESLint 10 with legacy peer dependency bypasses; plan a deliberate compatible lint-stack migration.

No backend implementation, migrations, API integration, admin authentication, request persistence, valid app Preview deployment for exact PR head (SSO-protected), production deployment, or merge has been completed. PR #45 remains Draft/open. Green CI does not equal manual design sign-off, full accessibility conformance, security audit, or production readiness.

## 13. Next actions

1. Keep exact latest PR-head CI evidence synchronized in PR and transfer register.
2. Continue visual/accessibility manual review and design token approval.
3. Complete Issue #42 / PR #43 contracts and verify hosting before backend.
4. Implement backend vertical slices only after contracts; then staging and explicit Production approval.

## 14. Release and truthfulness rules

Never delete, skip, weaken, or bypass tests to make CI green. Report only tests actually executed and inspected. Production requires explicit project-owner authorization.

## Production deployment governance finding — BLOCKED (R3)

An existing Vercel deployment `dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ` is READY with `target=production`, source branch `feat/44-phase1-application-foundation`, SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a`, and aliases including `hossein-mahdavi-services.vercel.app`. GitHub repository default branch is `main`; the Vercel domain record reports the default domain verified. The exact owner approval and configured Vercel Production Branch are not established by available reads. No pause, rollback, domain/alias reassignment or production setting change was performed. Treat Production release status as BLOCKED pending exact owner confirmation.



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


## Project status refresh — 2026-12-13

- Implementation: responsive shared header/footer and navigation accessibility refinements are committed; two stale public-foundation test assertions corrected in `8d2aadb`.
- Preview: READY on SHA `2156930757c576cda5eafae026c405b466120e05` (same app runtime as current head; test-only commit not deployed). SSO protected.
- CI: NOT VERIFIED. Exact-head Web #212, Docs #236, Browser #126 failed before executable steps; no tests ran.
- Visual/accessibility QA: NOT COMPLETE; owner visual approval outstanding.
- PR #48: Draft/open/unmerged.
- Release boundary: no Production, DNS, domain, backend, API, database or admin-auth changes.

## Project status — 2026-12-13 addendum

- Latest code refinement: mobile navigation focus restoration on Escape/close, with source-level regression coverage.
- Current PR #48 head `456960e`; still Draft.
- CI remains NOT VERIFIED; exact-head runs failed before executable steps and exposed no logs.
- Current code has no new Preview yet; prior Preview does not include this change.
- Manual rendered visual/accessibility review and owner sign-off are incomplete.

## CI coverage statement correction — 2026-12-13

- Inspected all three workflow definitions and found the Documentation Quality workflow still echoed an obsolete statement that the repository had no application source and that frontend/browser checks were not yet present.
- Corrected `.github/workflows/docs-quality.yml` to accurately assign frontend checks/builds to Web Quality, browser/responsive/accessibility checks to Browser Quality, and reserve backend/database/API checks for when those layers are implemented.
- Workflow fix commit: `3c55712bff2cbe016f01189449bf57ebd6c0e2e2`.
- Current PR #48 remains Draft/open/unmerged. Latest known exact-code CI (before this docs-only workflow wording fix): Web #215, Docs #239, Browser #129 all failed before executable steps; no logs and no tests ran.
- No conclusion about root cause of GitHub runner failures.

## Verification status update — 2026-12-13

PR #48 exact inspected head: a83fe77c805fb5a84f13a69411116acec8c0f61f. GitHub Actions: Documentation quality, Browser Quality, and Web Quality each completed with failure. Vercel status check: success. Workflow logs were unavailable (404) and no artifacts were listed, so root causes are not established. Treat the three checks as failed/undignosed, not as passing and not as proven runner failures. Obtain logs and rerun exact-head verification before considering implementation acceptance. PR remains Draft/open/unmerged.


## CI retry follow-up — 2026-12-13

Correction to the earlier retry note: the first retry request used an incorrectly spelled repository slug and returned 404; this was an invocation error, not evidence that GitHub Actions write access was unavailable. The three jobs were subsequently retried against the correct repository and GitHub accepted all three retry requests. New job IDs: Web Quality 151042418393, Browser Quality 151042424145, Documentation integrity 151042431813. All three retry jobs again concluded failure, with the Jobs API returning empty step arrays and no logs URL; log downloads returned BlobNotFound/404. This is consistent with a pre-step job failure but does not prove its cause. Root cause remains undiagnosed; no source changes were made to guess at a fix.

## Admin panel design status — 2026-12-13

Phase 1 admin UX specification created at `docs/02-ux/ADMIN-PANEL-UX-SPECIFICATION.md`. It defines one administrator, protected routes, request inbox/detail/status history, content CRUD and general settings, plus responsive/accessibility/security acceptance. Application admin route files inspected at `src/app/admin/**` are not present yet. No admin implementation or backend/auth work was performed in this step.

## 11. Company Product Design Skills pilot — 2026-12-13

Project-local Codex Skills are being added under `.agents/skills/` on the active PR #48 branch. The pinned source is central Engineering System PR #27, branch `feat/26-product-design-skills-workflow`, SHA `75b163b47a2a2ab358ecffee4de447a2992a29cb`. This is a provisional pilot snapshot only: central PR #27 remains Draft and its Documentation Quality job fails before runner assignment (`runner_id=0`, no steps). The workflow is not marked released or verified.

The pilot makes the design gates explicit: preflight, evidence-based discovery, UX architecture, brand-derived design system, selected visual direction and handoff, implementation, exact-SHA/browser/accessibility/visual QA, and release readiness. Dama Gostar's canonical logo and banner remain unchanged; the old Figma/MagicPath directions and current interface palette are not approved design sources. No design or application code is changed by the Skills adoption itself.

## Exact-head CI refresh — 2026-12-13

Project PR #48 exact head `ddf5410b30f77c5627e562a767c0a385b6846ecc` triggered Web Quality run [#254](https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/49113710123), Documentation Quality run [#278](https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/49113710129), and Browser Quality run [#168](https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/49113710128). All three concluded failure before exposing executable steps; GitHub Jobs API returned `steps=null` for each. No test/build/browser command is evidenced as executed and no PASS is claimed. The exact rejection reason is not available in the connected API response. Investigate account Billing/Actions usage and repository Actions policy; do not infer a code defect or change billing/permissions without the exact message.

## 12. Free-tier operating policy and current CI diagnosis — 2026-12-13

The owner has confirmed that Telar Otagh Lab cannot purchase GitHub subscriptions, paid Figma seats, or other paid tooling. All project and company workflows must operate within free tiers or local/self-hosted execution. No paid upgrade, payment-method change, budget increase, or paid seat is authorized.

The supplied GitHub Billing view shows GitHub Free ($0/month), gross metered usage $12.00 and included usage discounts $12.00 for December 2026; next payment due is blank. Repository usage totals $12.00: Otragh $8.84, this repository $2.05, Engineering System $1.11. This suggests the included usage is exhausted for the period, but does not independently establish the Actions failure cause or a payable balance.

On current project head `933c1c832088fa49c115dbc7652e72e39e6044fd`, Web Quality #257, Documentation quality #281 and Browser Quality #171 completed with failure. The Jobs API returned empty step arrays; log downloads returned BlobNotFound/404. No checks are evidenced as having run. Exact cause remains unknown; do not describe this as an application test failure or a pass.

Policy: preserve all quality gates. Use feasible local/free checks while hosted Actions is unavailable; report BLOCKED/NOT RUN honestly. Recheck hosted Actions when included usage is available. Figma remains Starter/View-only with editing unconfirmed; do not purchase a Full/Edit seat. Use repository-owned design specs and free preview/browser capabilities where available. Do not claim visual QA without rendered evidence.


## Exact-head execution refresh — 2026-12-13

- Verified PR #48 implementation branch: `feat/35-premium-public-ux`; observed latest working SHA: `d1b8f1df676a1f3d0518d0d1a4b722c6aeb3663f`. PR #48 remains OPEN / DRAFT / unmerged and targets `feat/44-phase1-application-foundation`.
- Vercel Preview deployment `dpl_C5Sy6cPRa8L9q5wsBePmot9WRSpd` is **READY** for this exact SHA, with `target=null` (Preview). URL: https://hossein-mahdi-services-mehfhwv1e-mohammad-goli-talari.vercel.app. Deployment metadata confirms Next.js and Git source branch/SHA. This is build/deployment evidence only; it is not visual, functional, accessibility, reviewer-access or Production acceptance.
- Exact-head GitHub Actions runs: Documentation quality `49133539223`, Web Quality `49133539271`, Browser Quality `49133539228`. All completed with failure; the Jobs API returned `steps=null` and `logs_url=null` for all three jobs. No test/build/browser command is evidenced as executed. Mark exact-head CI **NOT VERIFIED / BLOCKED**, not application-test failure and not PASS. Root cause remains undiagnosed.
- No independent PR review submissions are present. Manual rendered review, required viewport matrix, keyboard, screen-reader, 200% zoom/reflow, rendered contrast, cross-browser QA and owner visual sign-off remain open.
- Current design gate: MagicPath A/B/C and D/D1/D2 are exploratory only. The previously recommended D direction uses the superseded green/sage/ivory/copper palette and cannot be treated as an approved implementation handoff. The owner-approved logo/banner palette is now the canonical direction, but no revised high-fidelity design has been validated against it.
- Tool constraints: MagicPath external-agent API quota is exhausted (50/50); Figma remains Starter/View-only. No paid upgrade, billing change or seat purchase is authorized. Do not retry quota-consuming design calls or claim new prototype inspection. Continue with repository-owned evidence and free/local verification only.
- Admin remains specification-only; no route, authentication/session, API, database, persistence or CRUD implementation. Issue #42 contracts remain a prerequisite. Request submission stays inactive.
- No merge, Production promotion, domain/DNS, project settings, backend, database, billing, paid tool or access changes were performed.


## Owner visual-direction reset — 2026-12-13

The owner rejected the overall visual outcome as insufficiently distinctive. This is a direction-level rejection, not a request for minor polish. The findings and binding asset constraints are recorded in `docs/02-ux/OWNER-FEEDBACK-VISUAL-DIRECTION-RESET-2026-12-13.md`; the replacement composition and page-level implementation blueprint are recorded in `docs/02-ux/DAMA-GOSTAR-ART-DIRECTION-V2.md`.

- Current PR #48 head at this status refresh: `4c83375a3d6365e9f4b0fafa14e5f296e15828c9` (Draft/open/unmerged).
- Latest code-bearing SHA: `d1b8f1df676a1f3d0518d0d1a4b722c6aeb3663f`; READY Preview evidence applies to that code SHA, not automatically to later documentation-only commits or the current PR head.
- The current proposed art direction uses the canonical navy/technical-blue/orange/silver system. The older forest/sage/ivory/copper concept is superseded and retained only as history.
- Preserve canonical artwork unchanged. Do not prominently use the full banner until its embedded wordmark is verified against the approved public brand name.
- No real approved service/portfolio photography is currently available; do not fabricate visual proof.
- Full-page visual captures, responsive/manual accessibility QA, exact-current-head checks and owner sign-off remain open. No merge or Production action is authorized.


## Home Art Direction v2 implementation checkpoint — 2026-12-13

The first implementation increment has been committed to PR #48:

- Home route re-composed in `src/app/page.tsx` with an asymmetric navy cover, canonical emblem plate, clear contact/service actions, labelled cooling/heating cues and an editorial activity sequence.
- Responsive desktop/tablet/mobile rules added to `src/app/globals.css`; the previous concentric-ring hero is not used by the Home route.
- The Home contact feature now directs visitors to the Contact page instead of repeating a second prominent phone CTA.
- Accessible focus orange restored to `#b85b16`.
- Source-level regression assertions added in `tests/editorial-activity-layout.test.mjs`.

### Exact-head verification boundary

- Latest code-bearing source commit: `b44838178b8b181ec2822f0f3a0d6d8f04a32cbc` (includes the Home implementation, focus-token correction and regression assertions).
- Browser Quality #190 (run `49145082565`), Documentation Quality #311 (run `49145082530`) and Web Quality #276 (run `49145082534`) all failed before executable steps. Each job returned `steps=null` and `logs_url=null`; no tests, build, documentation check or browser check are evidenced as executed.
- Combined Vercel status returned `failure` with a build-rate-limit/upgrade URL. No successful Preview for this new code head and no rendered screenshot evidence are available.
- Therefore implementation is **source-complete for this increment only**, while functional/rendered visual QA is **BLOCKED / NOT VERIFIED**. Do not claim tests passed or visual acceptance.
- PR #48 remains Draft/open/unmerged. No Production, DNS/domain, backend/API/database/auth or canonical artwork change.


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


## 15. Owner correction — business scale and service positioning (2026-12-14)

The initial client-provided introduction in the content baseline is the primary narrative source. Its original provisional brand spelling «کرماکستر» is superseded by the current display brand «دما گستر». The actual work is building-focused, not industrial. Position the site as a professional, capable, honest small service business with direct practical experience. Hossein is around 20 with 2–3 years of practical experience; do not put his age on the public website without approval and do not claim long-established corporate history or large-scale engineering credentials. The current final service list still needs owner/client sign-off before individual detail routes are indexed.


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


## Functional PRD conformance audit — 2026-12-14

The functional product audit is maintained in `docs/01-product/PRD-CONFORMANCE-AUDIT-2026-12-14.md`. Overall Phase 1 delivery is PARTIAL: public information pages are in progress; visitor contact is partial; online request intake is intentionally inactive; administrator login/dashboard/request operations/CMS and backend/API/database/auth are not implemented in the reviewed branch state. Portfolio/Blog empty states are not CMS. Shared site configuration is not admin-managed settings.

The Services overview lists specific task examples while the final service catalogue remains unapproved; treat those entries as provisional and retain publication/indexing gates until explicit client approval. Preserve the Phase 1 exclusions: full CRM, customer portal, technician dispatch, appointment scheduling, accounting, inventory, ecommerce/payments, automated SMS, automatic WhatsApp/call ingestion, mobile apps, AI automation and advanced analytics.

Open Draft PR #43 identifies six unresolved contract conflicts: request-status vocabulary, service requiredness, `/blog` vs `/articles`, preferred-contact channel/time semantics, upload policy/transport and admin-note semantics. Its endpoint matrix is planning/coverage, not a frozen OpenAPI specification. Resolve these in the canonical contract documents before backend implementation. PR #43 and PR #48 remain Draft/open/unmerged.

No application source changed in this audit. Exact-head tests and rendered browser QA remain NOT VERIFIED; no PASS is claimed. G4 design handoff remains a separate BLOCKED gate. See the PRD audit, Event Log and Current Handoff for detailed traceability and next steps.


## Contract reconciliation update — 2026-12-14



The six conflicts identified by PR #43 have been reconciled against the canonical PRD where existing product requirements already determine the answer. Status vocabulary is the PRD six-state set; service is required (no generic request); public /blog routes map to admin /admin/blog and API articles; preferred contact is optional time, not channel. The Admin UX spec now reflects the first three corrections. Remaining gates: status transition graph/reopen rules and Persian labels, preferred-time representation, provisional upload limits/transport/retention and total body limit, admin-note inclusion/semantics, host capability evidence, and frozen OpenAPI validation. Contract freeze remains BLOCKED; backend and migrations are not authorized. PR #43 and #48 remain Draft/open/unmerged; exact-head quality checks remain NOT VERIFIED.

## Preview and source-to-direction audit — 2026-12-14

- Latest READY Preview observed: [deployment dpl_25esHaZ7kbXt881FgpKjaJ2p3Duz](https://vercel.com/mohammad-goli-talari/hossein-mahdavi-services/25esHaZ7kbXt881FgpKjaJ2p3Duz), URL: https://hossein-mahdavi-services-avumyafjs-mohammad-goli-talari.vercel.app, branch `feat/35-premium-public-ux`, commit `0dca3a9afca2f63cd82a3421927f4064d4052faf`, Preview only (`target=null)).
- Live route smoke check: Home, Services, About, Portfolio, Blog, Contact and Request Service all returned HTTP 200. All remain noindex; see the linked audit for per-route robots metadata.
- Static source-to-Art Direction V2 review found unresolved Home composition mismatches (decorative orbit rings and four icon-led need cards), repeated phone CTAs, and two normal-text contrast risks: `#b66c2d` on white (4.06:1) and `#9aa8b3` on white (2.43:1). No visual fix was made because G4 is still BLOCKED.
- Portfolio/Blog empty states and the inactive request-intake disclosure remain honest; Services task examples remain provisional pending client approval. Service-detail routes and admin application modules are not yet implemented.
- Exact-head Actions on `0dca3a9...`: Browser #298, Web #384 and Docs #450 failed before executable steps; jobs returned `steps=null` and `logs_url=null`. No test/build/validator/Playwright/axe execution is evidenced. Vercel success is not a GitHub Actions PASS.
- Full screenshot-based visual review, responsive viewport acceptance, keyboard/screen-reader/200% zoom and rendered contrast verification remain NOT VERIFIED. Full evidence and limits: `docs/02-ux/IMPLEMENTATION-TO-ART-DIRECTION-V2-GAP-AUDIT-2026-12-14.md`.
- PR #48 remains Draft/open/unmerged; G4 BLOCKED; PR #43 contract freeze BLOCKED. No application, backend, infrastructure or Production changes.


## Seven-day deadline assessment — 2026-12-25

- User-set target: 2027-01-01 (seven calendar days from 2026-12-25); execution tracker: [Issue #75](https://github.com/telar-lab/hossein-mahdavi-services/issues/75).
- Full operational Phase 1 / Production is NOT FEASIBLE TO PROMISE in this window from current source state. Backend, database migrations, API/OpenAPI implementation, auth/authorization, admin app, persisted requests/status history and secure private uploads are absent or blocked by Issue #42.
- Limited public website release candidate may be feasible only if G4, verified content, domain/hosting, legal/privacy, mainline/CI, staging, rollback and explicit Production approval all pass.
- PR #73 runner-policy and PR #74 SEO metadata corrections have exact-head Docs/Web/Browser evidence as recorded in the roadmap; PRs remain Draft/unmerged.
- No full-product, staging or Production readiness is claimed. If any release gate remains open on 2027-01-01, the deliverable is a verified release candidate and blocker report, not a forced Production release.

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


## 2026-12-25 — Customer-reviewed homepage baseline confirmed

Owner confirmed the current homepage/template has already been shown to and liked by the client. Preserve its composition and extend its actual visual language to all agreed Phase 1 pages with page-specific layouts. The A/B/C exploratory visual directions are no longer an owner-selection gate; the previous G4 selection checkpoint is superseded. See [Issue #35](https://github.com/telar-lab/hossein-mahdavi-services/issues/35), [PR #48](https://github.com/telar-lab/hossein-mahdavi-services/pull/48), and the new docs/02-ux/OWNER-ACCEPTED-HOMEPAGE-BASELINE.md record.

Phase 1 includes ten public route types and the single-admin Login, Dashboard, Requests/Detail, Services, Portfolio, Blog and General Settings areas. Preserve the existing Phase 1 exclusions. Backend/API/DB/auth/request persistence/private uploads remain blocked by Issue #42 until contract decisions and actual hosting evidence are complete. No content claim, Production publication, merge or release approval is implied.


## Implementation coverage audit — PR #77 source head 921411c — 2026-12-25

Compared the current frontend integration candidate with the approved Phase 1 PRD and sitemap. Present public modules: Home, About, Services listing, Service Detail route (intentionally returns 404 pending client-approved service catalogue), Contact, Portfolio listing, Blog listing and Request Service (intentionally inactive until secure intake exists). Portfolio Detail and Article Detail have no explicit page modules yet; no approved portfolio/article entries exist. The functional single-admin UI routes are absent from this candidate. About remains a safe placeholder pending approved copy; Portfolio and Blog correctly show empty states rather than fabricated records.

This candidate is not the complete Phase 1 product. Remaining public work includes the full page-specific templates/route behavior and final content/SEO/accessibility acceptance. Admin login/shell/dashboard/request management/content management/settings remain Phase 1 deliverables; functional auth/API/data integration is gated by Issue #42. Admin design preparation may proceed from the approved wireframes and customer-reviewed homepage visual language, but must not be represented as functional before secure integration.

PR #77 exact-head checks: Web #51792738167 SUCCESS (40/40 source tests, 0 dependency vulnerabilities, lint/type/build); Browser #51792738162 SUCCESS (20 passed, 4 expected skips; Chromium axe WCAG 2.2 AA and responsive/navigation); Docs #51792738305 SUCCESS. These checks do not cover the missing admin/backend vertical slices or establish full Phase 1 acceptance.
