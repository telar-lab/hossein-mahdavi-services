# Project Status and Baseline

**Version:** 2.24.0  
**Status:** Public-experience implementation is on Draft PR #48 (branch feat/35-premium-public-ux; current head 4c83375a); latest code-bearing SHA d1b8f1d has a READY Preview; current-head Actions are not verified; previous visual direction rejected and v2 art direction documented; implementation and owner visual QA remain open
**Last reviewed:** 2026-12-13  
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

 
## Editorial content launch — 2026-12-25

- Owner-requested editorial launch added eight original Persian educational articles across preventive maintenance, weak cooling, heating-season readiness, ventilation, filtration, uneven room temperatures, equipment noise/vibration, and building energy-use schedules.
- Articles are static, typed content in src/lib/articles.ts; /blog now renders a curated editorial library and /blog/[slug] statically generates only the eight known slugs.
- Each article includes a distinct lead, practical takeaways, structured sections, reading-time estimate, publication date, and public technical references. No fabricated human author, client testimonial, case study, qualification, price, service coverage or performance promise is used.
- Bespoke local vector artwork is used instead of stock photography or invented project imagery.
- Article canonical/robots metadata follows the existing production indexing gate. Sitemap adds article URLs only when public indexing is enabled and a valid canonical origin exists.
- Article content remains code-managed; admin/CMS publication and database integration remain blocked by Issue #42. PR #79 is a Draft candidate; exact-head CI and browser review pending. No merge or Production deployment.


## PR #79 — original editorial library validated — 2026-12-25

- Eight unique Persian educational articles are implemented and accessible at /blog and /blog/[slug]. The eight titles, eight excerpts and 36 section headings are distinct; all articles include practical takeaways and technical references.
- Content scope: preventive maintenance, weak cooling, cold-season heating readiness, ventilation versus cooling, filter selection, uneven room temperatures, equipment noise/vibration, and building energy-use schedules.
- Exact code-bearing head: ba9adc1e833267076116e6524f11699347de9392.
- Web Quality #51816273235 SUCCESS: 43/43 source tests, zero dependency vulnerabilities, lint, TypeScript and production build passed.
- Browser Quality #51816273229 SUCCESS: 29 passed / 4 expected skips; article route coverage, unknown-slug 404, responsive reflow and Chromium axe WCAG 2.2 AA passed. Evidence artifact 17860297392.
- Documentation Quality #51816273202 SUCCESS: 7 validator tests and repository documentation validation passed.
- Sitemap includes /blog and the eight article URLs only when public indexing is enabled and a valid canonical origin exists. Preview/non-production indexing remains disabled.
- Article content is code-managed; CMS/admin publication, database persistence and media management remain outside this increment and subject to Issue #42.
- Vercel exact-head preview creation was blocked by the Vercel deployment API daily quota. No preview or Production deployment is claimed. PR #79 remains Draft/open/unmerged.


## Final PR #79 exact-head CI confirmation — 2026-12-25

- Latest docs-synchronized SHA `965a262c4fb60d0072a8514ad9b52c80242619a6` passed all exact-head workflows: Web #51816628685, Documentation #51816628684, Browser #51816628675. Browser job #160193745312 completed its browser checks and screenshot/trace upload successfully.
- The code-bearing SHA `ba9adc1e833267076116e6524f11699347de9392` separately passed Web #51816273235, Browser #51816273229 and Docs #51816273202.
- PR #79 remains Draft/open/unmerged and stacked on PR #78. No Vercel Preview or Production deployment was created; Preview API quota was exhausted.


## Final PR #79 article quality checkpoint — 2026-12-25

- Latest code-bearing SHA: \`d22e40e90ea36fde62c432318ac594877c4697a7\`.
- Eight original Persian technical articles are published in the PR candidate with distinct topic-specific vector artwork. Each article is approximately 630–770 Persian words and has 4–5 structured sections, takeaways and technical references.
- Replaced one inaccessible-to-verify PDF reference with the verified DOE HVAC Design and Implementation Guidance page.
- Corrected related-article ordering; three distinct recommendations are now tested on all eight article routes, with no self-link.
- Web #51823954599 PASS; Docs #51823954565 PASS; Browser #51823954580 PASS (29 passed / 4 expected skips, WCAG 2.2 AA, responsive and article-route tests). Browser artifact 17863572870.
- Vercel Preview exact-head deployment \`dpl_HWjDqcFKk1ycUvwbLY3kyrae2pHs\` READY: https://hossein-mahdavi-services-bdyjff3da-mohammad-goli-talari.vercel.app.
- PR #79 remains Draft/open/unmerged; no Production deployment. Issue #42 still blocks CMS/admin publication, database persistence and media workflows.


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

## Final consolidated article-release status — 2026-12-25

PR #79 is now the single consolidated public-site integration candidate targeting `main`. Exact head: `b215275c22d69cf217b081a06bad1e0d777dea3d`; GitHub reports mergeable=true and Draft=true. The branch preserves the full dependency chain #45 → #48 → #63 → #77 → #78 → #79 and current main ancestry.

Exact-head checks: Web #51839755488 PASS (43/43 source tests, zero high-threshold dependency vulnerabilities, lint/type/build, 19 routes); Docs #51839755405 PASS (7 validator tests + docs validation); Browser #51839755431 PASS (29 passed / 4 expected Chromium-only skips, eight article routes, related links, 404, responsive checks and Chromium axe WCAG 2.2 AA). Evidence artifact #17869676981. Exact Preview deployment `dpl_FpYKBpDX8M3RVjfvxYK91VPoRrgC` READY.

This is not Phase 1 completion and not Production publication. Main Production deployment currently fails; the Vercel public alias remains on an older feature branch; Production environment variables are absent; AzarOnline plan/runtime, domain/DNS, staging, backup/restore and rollback are unverified. A named human technical reviewer/publication approval for the articles and independent PR review are also not recorded. Issue #42 and Issue #33 remain open for their respective scope/governance gates. PR #79 remains Draft.


## Editorial domain-scope and article-review checkpoint — 2026-12-25

Dama Gostar's content scope is grounded in its own client baseline: building mechanical services, with cooling/air-conditioning and heating systems/packages as the core. Ventilation/indoor-air quality, filtration, airflow/thermal comfort and building energy-use are adjacent educational subjects, not automatic service claims. Elevator/vertical-transportation belongs to the separate Sania Elevator project and is explicitly excluded here. Industrial/process HVAC and large-scale industrial contracting are not supported by the Dama Gostar baseline. Plumbing/building installations remain unconfirmed for public service claims.

The first preventive-maintenance article title/category was narrowed to mechanical building systems; its stable URL slug was retained. The eight articles were individually classified L2; Articles 03 and 07 require heightened safety-language review. New source-of-truth documents:
- `docs/01-product/DAMA-GOSTAR-EDITORIAL-GOVERNANCE-V1.md`
- `docs/01-product/DAMA-GOSTAR-ARTICLE-REVIEW-REGISTER-2026-12-25.md`

No qualified human technical reviewer, competence evidence or exact-version publication approval is recorded. All eight remain Pending Technical Review. CI is implementation evidence, not editorial or engineering approval. PR #79 remains Draft; Production release and indexing remain blocked by the previously recorded release, hosting, origin and governance gates.


## Local regulatory-source traceability — 2026-12-25

Article 03 now cites the official Mبحث ۱۷ fifth-edition (1403) publication page for gas-system/combustion context. Article 08 cites Mبحث ۱۹ fifth edition (1404) and the official notice allowing concurrent use of editions 1399 and 1404 through 29 Esfand 1405. Mبحث ۱۴ third edition (1396) is noted as a research source only; current applicability must be verified before compliance claims. Source links are preserved in Editorial Governance v1.0.0 and the Article Review Register. These additions do not close technical review: all eight articles remain L2 / Pending Technical Review, with no named qualified reviewer or exact-version publication approval.


## Sprint / delivery checkpoint — 2026-12-26

- Consolidated delivery candidate remains PR #79, Draft/open/unmerged; no merge or Production release is authorized.
- Current quality evidence before the Issue #80 correction: Web #51842872806 SUCCESS, Browser #51842872948 SUCCESS (29 passed / 4 expected skips), Documentation #51842872894 SUCCESS, all on SHA b106ce17cdfc3dd1efa5667162b09297898eaf85.
- Browser artifact #17870438485 exposed an unapproved plumbing/building-installation service category on Home and Services. The bounded correction is tracked by Issue #80; implementation is pending exact-head CI after this change.
- G4 remains IN PROGRESS. Automated axe/browser evidence does not replace manual screen-reader, 200% zoom/reflow, remaining interaction-state review or client/owner visual acceptance.
- Issue #42 remains open and blocks backend/API/database/authentication/privacy/security implementation and request persistence.
- Vercel deployment approval policy is now persisted. Owner authorized only disabling automatic Preview deployments; no deployment, merge, alias/DNS change or Production release was initiated. The project-update API accepted previewDeploymentsDisabled=true, but independent read-back of the flag is unavailable.


## Exact-head source/render evidence — code SHA 76c26bb — 2026-12-26

- Web Quality #51934247522 SUCCESS — 45/45 source tests, 0 high-threshold dependency vulnerabilities, ESLint, TypeScript and Next.js production build with 19 routes.
- Browser Quality #51934247526 SUCCESS — 29 passed / 4 expected skips; Chromium axe WCAG 2.2 AA; Firefox/WebKit route and responsive reflow checks.
- Documentation Quality #51934247533 SUCCESS.
- Artifact #17906562274 — 21 screenshots: Home, Services, About, Portfolio, Blog, Contact and preventive-maintenance article at 360px, 768px and 1440px.
- The previous exact-head contrast failure at SHA 042840eb was 2.91:1 for the new educational CTA on a dark section; corrected at 76c26bb to #dbe8f0, and the corrected browser run passed.
- Issue #80 implementation acceptance is met on this code SHA; public service-scope correction and regression tests are included. Keep PR #79 Draft/unmerged.
- No Vercel deployment exists for the new code SHA in the read-only deployment history. PR #79 remains Draft/unmerged. G4 manual acceptance remains open.


## Final scope/accessibility refinement — code SHA 028c7d7 — 2026-12-26

The header subtitle, Services eyebrow and Twitter metadata now use the approved cooling/heating and related building-mechanical-systems wording. The brand-link aria-label includes the visible subtitle; axe no longer reports label-content-name-mismatch.

Exact-head evidence:
- Web #51935746570 SUCCESS — 46/46 source tests, zero high-threshold dependency vulnerabilities, ESLint, TypeScript, Next.js build (19 routes).
- Browser #51935746584 SUCCESS — 29 passed / 4 expected skips; Chromium axe WCAG 2.2 AA; Firefox/WebKit route/reflow.
- Documentation Quality #51935746588 SUCCESS.
- Screenshot artifact #17907196884 — 21 screenshots across 360/768/1440.
- PR #79 remains Draft/unmerged. Issue #80 is closed after acceptance. No Vercel deployment, merge, alias/DNS change or Production release occurred.


## Authoritative project checkpoint — 2026-12-27

This dated checkpoint supersedes older PR #79 head and CI summaries above. Current consolidated candidate is PR #79, branch `feature/79-original-blog-library`, head `72d18c3696c89d3d89ba1743a7f401f577ed1827`, base `main`; it remains Draft/open/unmerged.

- Exact-head Web Quality #51936153061: SUCCESS.
- Exact-head Browser Quality #51936153012: SUCCESS; job #160576036129 completed all browser, responsive and accessibility workflow steps and uploaded artifact #17907287290.
- Exact-head Documentation Quality #51936153069: SUCCESS.
- Artifact #17907287290 contains 21 screenshots across Home, Services, About, Contact, Portfolio, Blog and one article at 360/768/1440. A contact-sheet review and full-resolution sampling of Home desktop and Services desktop were performed. This does not close manual accessibility or client visual acceptance.
- G4 remains IN PROGRESS: screen-reader, 200% zoom/reflow, remaining keyboard/focus and interaction-state checks, original customer screenshot comparison (source unavailable), and explicit client/owner acceptance remain open.
- Issue #42 remains OPEN/BLOCKING; no backend, migrations, auth, request persistence or private-upload implementation is authorized. Issue #33 remains OPEN; main branch protection remains an owner/admin action and has not been verified enabled.
- The eight educational articles remain L2 / Pending Technical Review; no qualified technical reviewer or exact-version publication approval is recorded.
- No merge, Vercel deployment, Production promotion, alias/DNS change or hosting mutation occurred. All CI runs are GitHub-hosted `ubuntu-24.04`.


## Final exact-head CI checkpoint — 2026-12-27

Exact-head automated evidence for candidate SHA `7192f44b0d90ad13d13c9e5fcdff3b7be57ea48a` is now complete:
- Web Quality #52011375856 — SUCCESS.
- Browser Quality #52011375913 — SUCCESS (29 passed / 4 expected skips; Chromium axe WCAG 2.2 AA; Chromium/Firefox/WebKit responsive reflow).
- Documentation Quality #52011375984 — SUCCESS.
- Browser artifact #17937295095 is available until 2027-01-09.

The above confirms automated CI only. G4 remains IN PROGRESS: manual screen-reader, 200% zoom/reflow, remaining interaction/focus, unavailable original client screenshot comparison and explicit client/owner visual acceptance remain outstanding. PR #79 remains Draft/open/unmerged. Issue #42 and #33 remain open. Eight articles remain L2 / Pending Technical Review. No backend, merge, deployment, Production, alias/DNS or hosting mutation occurred.
