# Project Engineering Profile — Dama Gostar Service Platform

Project ID: HM-SERVICE-001
Profile version: 1.3.0
Prepared: 2026-12-12
Audit outcome: PARTIAL — initial adoption baseline; project execution evidence remains incomplete.
Repository: https://github.com/telar-lab/hossein-mahdavi-services
Default branch: main
Main SHA at initial assessment: 1220bf834439c275330ee4f72526fd88bbd9048a
Current main HEAD verified via GitHub branch API 2026-12-12: 7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe (protected=false). This is also PR #45 base; PR #45 is 0 commits behind current main. Commit 2ef150310348c7b585989d79f9edb0cfd68868ef is the PR #46 adoption head/merge parent, not the current main HEAD.
Central standard: Telar Otragh Lab Engineering System v1.0.0 — Approved baseline, untagged.
Immutable central baseline: 66d6cc02784a8145c165dcae26908dd74da2dedc
Central main observed 2026-12-12: df110635a40baf91b601a75497623dbf42658a27 (navigation only; not a substitute for immutable baseline).

## 1. Identity and authority

| Role / fact | Current record | Confidence / action |
|---|---|---|
| Product / project | Dama Gostar Service Platform | Verified in repository |
| Client / business context | Hossein Mahdavi Services Platform | Project identity in repository; legal entity and contract authority must be verified against signed agreement |
| Business-content source | Amirhossein Mahdavi | Recorded in Project Status; does not by itself establish client approval authority |
| Delivery organization | Telar Otragh Lab | Verified in repository |
| Company Engineering System Owner | Mohammad Goli Talari | Central governance record |
| Project Product Owner / day-to-day approver | UNKNOWN / verify in project agreement | Do not infer from GitHub admin access |
| Client acceptance / publication authority | UNKNOWN / verify in signed agreement | Required before customer-facing acceptance or publication |
| Technical Owner / release operator | Project-specific assignment pending confirmation | Do not infer from team-wide role descriptions |
| Data Owner / custodian | Client ownership is the documented principle; exact contractual allocation pending | Verify agreement and data-processing responsibilities |
| Support / incident contact | UNKNOWN | Must be named before operation |

## 2. Product, users and scope

Outcome: Persian, RTL, responsive service website with a basic single-administrator panel for service-request intake and public content management.

User roles: public visitor/requester; one administrator. No public customer account or multi-tenant model.

Critical journeys:
1. Visitor discovers a service and reads accurate service information.
2. Visitor submits a service request with required name, phone, service, city and area; optional address, description, image and preferred contact time remain optional.
3. Administrator securely accesses the panel, reviews a request and updates its status under approved transition rules.
4. Administrator manages approved public service, portfolio, blog and general-settings content.

Phase 1 includes Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, Service Request; admin Login, Dashboard, Requests/Details, Services, Portfolio, Blog and General Settings; server-validated request intake, content management, technical SEO, responsive implementation and a separately authorized Production release.

Explicit exclusions: full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp ingestion, mobile app, AI/advanced automation, ongoing SEO services and advertising.

The signed/final agreement takes precedence over repository summaries. Scope changes require a change record with cost, schedule, dependency and acceptance impact.

## 3. Capability tailoring and risk

Applicable profiles: Corporate / content website; public lead and service-request intake; internal admin operations; file upload/private attachment handling (planned).

Not applicable in Phase 1: ecommerce/payment, SaaS/multi-tenant, AI agent autonomy, accounting/inventory, automated customer messaging.

Project baseline risk: R2 because the intended system handles personal contact/request data and includes administrator authentication, authorization and private request access. This is a planning baseline, not a claim that those controls are implemented.

Change risk is assessed per change: isolated presentation-only changes may be R1; API/database/auth/privacy/upload changes are at least R2; actual Production release, destructive data operations, access/secret changes or external customer messaging are R3.

R3 operations require exact human authorization for action, target, environment, SHA, timing, operator and recovery plan.

## 4. Architecture and implementation state

Approved architecture recorded in ADR-0001, merged through PR #37:
- Modular Monolith.
- Frontend: Next.js App Router + TypeScript with SSR/SSG/ISR.
- Backend: Laravel 13 + PHP 8.4.
- Database: MySQL 8.
- REST JSON API under /api/v1.
- Laravel Sanctum SPA/session authentication.
- Target hosting direction: AzarOnline cPanel.

Architecture approval does not prove that the purchased hosting plan supports the required Node/PHP runtime, extensions, process model, workers, storage, database version or deployment topology. Exact hosting plan evidence is not yet available; this is a deployment gate, not permission to silently replace the approved stack.

Repository implementation state — latest verified PR head (2026-12-12):
- main remains documentation-first and contains the approved ADR/documentation-quality workflow; the frontend application is still unmerged.
- PR #45 (feat/44-phase1-application-foundation) remains Draft/open/unmerged. Latest assessed PR head: a9c3c608272ad473cd2f0dfc4d74ef5f78091e16; base/main: 7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe; PR is mergeable and 0 commits behind base. Resolve live branch tip from PR #45 metadata. Last fully green code-bearing head remains 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e (Web #129, Docs #153, Browser #43 PASS). Latest code-bearing UI cleanup 04dc6adb352c888dbca0a1328014d40c1d67351b has Web #131 and Docs #155 PASS; Browser #45 was cancelled. At code-bearing SHA f44fdccf113e3d1061e6bb15b695727b46afadf9, Web #167, Docs #191 and Browser #81 failed before executable steps; Browser rerun again failed with steps=null/no logs while Web/Docs reruns were queued at last check. This is not a test result; current exact-head CI remains unverified. Current exact-head CI is NOT VERIFIED; do not infer application test failure or PASS.
- The frontend foundation includes Next.js App Router + TypeScript, Persian RTL public shell, responsive navigation, shared content/contact config, contact-first CTAs, licensed self-hosted Vazirmatn, HTTPS canonical-origin validation, approval-aware robots/sitemap gates, and baseline security headers.
- Detailed About copy and service catalogue are intentionally withheld pending client approval. Service-detail slugs are not publicly routable (404); no invented portfolio/blog items are shown; request submission remains inactive.
- package-lock.json is committed and Web Quality uses npm ci. On the last validated code-bearing PR head: Web Quality run #129 passed (25 source tests, ESLint, TypeScript, Production Build, npm audit --audit-level=high; zero vulnerabilities); Documentation Quality run #153 passed; Browser Quality run #43 passed (20 passed, 4 intentional skips). The skipped cases are Chromium-only axe/screenshots under Firefox and WebKit projects.
- Chromium axe checks now fail on any WCAG-tagged violation and passed on all public routes. Browser tests also cover route rendering, responsive overflow, mobile keyboard navigation, actual HTTP security headers, canonical/robots/sitemap behavior, and the 404 behavior of unapproved service slugs.
- Browser evidence artifact: dama-gostar-browser-evidence, artifact ID 16630760872, 18 screenshots across six public routes and three viewport classes; expires 2026-12-26 17:52 UTC. A sample of the latest desktop/mobile screenshots was manually inspected; full UX sign-off is not complete.
- The Browser Quality workflow now pins @playwright/test@1.66.0 and @axe-core/playwright@4.14.1 in its install command; exact-head verification is pending because the current Browser workflow could not allocate a runner. Application dependencies remain locked through package-lock and npm ci.
- No Laravel application, migrations, live API, admin authentication, Staging environment or Production deployment is evidenced on main.
- Latest docs-only snapshots (including b70c2d4548a4eb61d02080a5dfc6380043aa54c8) show all three Actions workflows failing before executable steps; job details expose steps=null and logs are unavailable. Earlier attempts showed runner_id=0 and empty runner_name. Treat as Actions runner-allocation failure of unknown cause, not a code-test result. Current exact-head CI is NOT GREEN.
- A Vercel bot comment reports a Ready deployment for project hossein-mahdavi-services-tests with rootDirectory=tests and alias hossein-mahdavi-services-tests.vercel.app. This is a test-root project, not the Next.js app at repository root. The connected Vercel context cannot resolve the project or deployment (project/deployment lookup 404; no linked project listed). No valid app Preview is verified.

## 5. Data, security and privacy

Known planned request data: full name, phone, service, city, area; optional address, description, image and preferred contact time. Admin account/session data will also be processed. Treat request records and attachments as confidential personal data; do not copy real customer records into Git, test fixtures or central governance records.

Data Owner: client/business owner, subject to signed agreement.
Data custodian/processor responsibilities: confirm in agreement before live collection.
Retention, deletion, anonymization, export, backup retention and incident-notification responsibilities: PENDING OWNER/CONTRACT DECISION.
Admin auth, session topology, CSRF/CORS, cookies, rate limits, upload constraints, private attachment authorization and recovery: design/contract work remains open under Issue #42 / PR #43.
Secrets must remain in approved secret-management locations; record references and owners only, never values.
No production personal data or secrets were inspected during this baseline audit.

## 6. Environments, quality and operations

| Area | Verified state |
|---|---|
| Local frontend source | Exists on PR #45 only; not merged to main |
| Documentation CI | Active on main after PR #37; exact-head run #48833900582 passed; post-merge run #48964568665 passed |
| Frontend CI | Last fully green code-bearing head 165ab6 (Web #129, Docs #153, Browser #43). UI-only cleanup head 04dc: Web/Docs passed, Browser cancelled. Later docs-only snapshots show Actions failure before executable steps/logs; current PR head is authoritative in PR #45 metadata. Not green on current head or main |
| Backend / database CI | Not present / not assessed because application source is not on main |
| GitHub main protection | Previously observed protected=false; current protection API read returned 403. Enforcement is unverified; retain manual PR/review/exact-SHA gate until Admin confirmation |
| Staging | Not evidenced; Vercel branch Preview exists for exact PR head, but it is not a dedicated Staging environment and is SSO-protected |
| Production | Not evidenced; no Production authorization granted |
| Hosting plan / runtime | AzarOnline cPanel target direction; purchased plan and capabilities unverified |
| Domain / DNS / SSL | Ownership and operational configuration unverified |
| Monitoring / backups / restore | Not evidenced |
| Support / incident response | Named owner and runbook pending |

## 7. Central Engineering System adoption

Central source: https://github.com/telar-lab/engineering-system
Adopted policy baseline: v1.0.0, immutable SHA 66d6cc02784a8145c165dcae26908dd74da2dedc, labelled Approved baseline — untagged (no GitHub tag/release object was published at assessment).
Current central main is recorded separately for navigation and change awareness; project conformance is pinned to the immutable approved baseline.
Project-local tailoring is recorded in this profile and the control register.
No central policy exception is requested by this profile.
Adoption outcome: PARTIAL. The profile, control register, dependency register, event log and handoff are being introduced; controls remain unverified where current technical evidence is absent.

## 8. Review

Adoption owner: Company Engineering System Owner, with project-specific authority to be verified.
Last assessed: 2026-12-12; PR #45 and Vercel evidence refreshed against exact head a1ae275cff00d03ac770e14c8961424514e715f0.
Next review: after PR #45 independent review and manual UX sign-off, PR #43 / Issue #42 contract decisions, PR #38 / Issue #35 design audit, and confirmation of client/technical authority and hosting facts.
This profile is not a client acceptance record, production readiness declaration or legal opinion.

## Production deployment governance finding (2026-12-12)

An existing Vercel deployment `dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ` is READY with `target=production`, source branch `feat/44-phase1-application-foundation`, SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a`, and aliases including `hossein-mahdavi-services.vercel.app`. GitHub repository default branch is `main`. The first domain is verified in Vercel. Exact owner approval and the configured Vercel Production Branch are not established by available reads. This is a BLOCKED R3 governance finding, not evidence of an approved release. No Production change, pause, rollback, alias or domain operation was performed.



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


## Execution checkpoint — 2026-12-13

- PR #48 remains Draft/open/unmerged. Current branch head: `8d2aadb34588f3adf789b6953241700791cda3f0`.
- Header/footer implementation remains in code commits `51663b2` and `beb04fb`; test-maintenance commit `8d2aadb` updates two stale assertions in `tests/public-foundation.test.mjs`.
- Exact-head Web #212, Docs #236 and Browser #126 failed before executable steps (`steps=null`, no logs); no tests ran and no PASS is claimed.
- Vercel Preview is READY for prior docs head `2156930757c576cda5eafae026c405b466120e05`, deployment `dpl_9G6UcDAMwLDHquNY7tbYpJLiAeR7`. The current head differs only by test assertions; the deployment is not a build of `8d2aadb`.
- Fresh Preview for `8d2aadb` was rejected by HTTP 402 daily deployment quota (>100/day; retry after 24 hours). SSO remains enabled. READY means build/deployment completion, not visual acceptance.
- Responsive visual, keyboard/screen-reader, 200% zoom/reflow, contrast, cross-browser and owner sign-off remain open. No merge, Production, DNS, domain, backend/API/database/admin-auth change was performed.

## Mobile navigation accessibility follow-up — 2026-12-13

- Re-inspection found Escape and the explicit close control hid the mobile navigation without restoring keyboard focus to the menu toggle. This could leave focus in hidden content or return it to the document body.
- Added a stable React ref to the menu toggle and restore focus after Escape/close. Added source-level assertions covering the ref and focus restoration.
- Code commit: `7c011ec54f9d2adfa3932114583cf2310775053f`; test commit: `456960eb0826a48ac30e44171d28c041d92f3b4f`.
- Exact-head Web #215, Docs #239 and Browser #129 still fail before executable steps; jobs show `steps=null`, no logs. No tests ran; no PASS.
- Preview deployment and manual visual QA remain outstanding; existing READY preview is older than this keyboard-accessibility change. PR #48 remains Draft.

## CI coverage statement correction — 2026-12-13

- Inspected all three workflow definitions and found the Documentation Quality workflow still echoed an obsolete statement that the repository had no application source and that frontend/browser checks were not yet present.
- Corrected `.github/workflows/docs-quality.yml` to accurately assign frontend checks/builds to Web Quality, browser/responsive/accessibility checks to Browser Quality, and reserve backend/database/API checks for when those layers are implemented.
- Workflow fix commit: `3c55712bff2cbe016f01189449bf57ebd6c0e2e2`.
- Current PR #48 remains Draft/open/unmerged. Latest known exact-code CI (before this docs-only workflow wording fix): Web #215, Docs #239, Browser #129 all failed before executable steps; no logs and no tests ran.
- No conclusion about root cause of GitHub runner failures.

## Current business-domain and editorial scope addendum — 2026-12-25

This addendum supersedes any broader or ambiguous interpretation of the service/content scope in earlier profile snapshots.

Dama Gostar's documented core domain is **building mechanical services**, particularly cooling/air-conditioning and heating systems/packages. The original client introduction records installation, commissioning, servicing, maintenance, troubleshooting and repair as activity examples; the exact public service catalogue still requires client confirmation.

Ventilation/indoor-air quality, HVAC filtration, airflow/thermal comfort, preventive maintenance and building energy-use schedules are related educational subjects, not automatically commercial services. Plumbing/building installations are candidate scope only until the client confirms exact services and limits.

Elevators, escalators and vertical transportation are explicitly excluded from Dama Gostar and belong to the separate Sania Elevator project. Industrial/process HVAC, factories and large-scale industrial contracting are not supported by this business baseline.

The received city/service-area list is not yet approved for public display. Do not invent credentials, licences, years of experience, project history, brands, warranties, testimonials, prices, response-time guarantees or quantified savings.

Current editorial records:
- `docs/01-product/DAMA-GOSTAR-EDITORIAL-GOVERNANCE-V1.md`
- `docs/01-product/DAMA-GOSTAR-ARTICLE-REVIEW-REGISTER-2026-12-25.md`

All eight current articles are L2 technical education. Articles 03 and 07 require heightened safety-language review. No named qualified technical reviewer or exact-version publication approval is recorded.


## Current delivery and deployment-control addendum — 2026-12-26

The consolidated integration candidate is PR #79 on feature/79-original-blog-library, Draft/open/unmerged. Exact-head GitHub Actions on parent SHA b106ce17cdfc3dd1efa5667162b09297898eaf85 passed Web, Browser and Documentation Quality (runs #51842872806, #51842872948 and #51842872894). Browser artifact #17870438485 revealed unapproved plumbing/building-installation service claims on Home and Services; Issue #80 tracks the bounded correction. Re-run all exact-head workflows after the correction before claiming completion.

The permanent Vercel approval gate is documented in AGENTS.md, PROJECT_RULES.md and docs/engineering/VERCEL-DEPLOYMENT-APPROVAL-POLICY.md. On 2026-12-26 the owner authorized only disabling automatic Preview deployments for project hossein-mahdavi-services; the project-update API accepted previewDeploymentsDisabled=true. The available project read endpoint omits this field, so independent read-back is unavailable. No deployment was initiated. Future pushes remain gated until suppression is verified; no Preview/Production deployment, alias/DNS change, merge or Production release is authorized.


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


## Current verified implementation addendum — 2026-12-29

The initial 2026-12-12 repository/branch snapshot above is historical and is superseded by current GitHub PR metadata and the Project Status v2.9.6 baseline.

- Approved architecture remains Modular Monolith: Next.js App Router + TypeScript SSR/SSG/ISR; Laravel 13 / PHP 8.4; MySQL 8; REST /api/v1; Sanctum.
- PR #79: public frontend candidate; Draft/open/unmerged.
- PR #85: OpenAPI 3.1 contract inventory; 62 operationIds / 52 paths; Draft/open/unmerged.
- PR #86: Laravel backend candidate at e800ab0df305a25a7839db4c6ffe3127f2d990db; 67 tests / 2,272 assertions passed on PHP 8.4 with SQLite and MySQL 8.0 CI; Draft/open/unmerged.
- PR #87: admin console candidate at 7059fb4957698794d206f7bc43979c7008f5d0ea; 52 source tests and 59 browser tests passed / 4 expected skips; Web, Browser and Docs exact-head checks passed; Draft/open/unmerged.
- PR #88: server-side public CMS integration candidate; services/articles/portfolio routes and dynamic sitemap read only public Laravel endpoints behind PUBLIC_CMS_CONTENT_ENABLED=false; exact-head CI pending.
- All existing eight educational articles remain Pending Technical Review. The CMS publication lifecycle has no separate technical-review approval record; no public publication is authorized by the integration code.
- Owner-confirmed shared host: AzarOnline cPanel account/server used by Otragh. Node/Passenger/SSR and process/filesystem isolation remain unverified. Dama paths, DB, secrets and data remain separate. Domain/DNS are deferred to final release.
- Issue #42 remains OPEN/BLOCKING for legal/privacy/retention, numeric rate limits/session recovery, host runtime/isolation, private media, worker/provider, backup/restore, manual G4, Staging and release authorization.
- No merge, deployment, DNS mutation, provider activation or live customer intake occurred.


## Current continuation snapshot — 2026-12-29

Current candidate PR chain: #79, #85, #86, #87 and #88; all remain Draft/open/unmerged. Latest exact-head status is in docs/00-project-overview/PROJECT-STATUS.md v2.9.7 and docs/handoff/current.md. PR #86's prior exact head 94ebab61090fb8c54d2dabe3d895726b064134be passed 68 tests / 2,277 assertions; the later provider-neutral/base-synchronized head e060a1ded5363154f65425bb74b0a9e9c377cbc3 has PHP 8.4 PASS and MySQL integration running. PR #87 Web/Docs passed and Browser is running. PR #88's latest head 39c735be31492f590dd38accc106ff2c63f3bfc0 awaits exact-head CI.

Public CMS integration remains behind PUBLIC_CMS_CONTENT_ENABLED=false. Public request intake remains disabled. No SMS provider is selected; SMS.ir is a preferred candidate only. The eight articles remain Pending Technical Review, and no separate technical-review approval record is enforced by CMS. Media, worker/provider delivery, privacy/retention, host SSR/isolation, backup/restore, Staging and manual G4 remain gates.

Company Skills v2 candidate PR #42 has 50 Skills and remains Draft/unapproved; Issue #54 Level C, specialist review and fresh owner approval remain outstanding. Dama continues to use its nine pinned project-local pilot Skills without adopting the candidate.


## Final CMS implementation snapshot — 2026-12-29

The Phase 1 technical implementation estimate is approximately 75–80%, not a release-readiness estimate. PR #88 code head 67211d314cb6bc01f8b6dbae80ccb282223fb7e passed Web (61 tests, zero dependency vulnerabilities, lint/typecheck/build), Browser (59 passed / 4 expected skips; Chromium axe WCAG 2.2 AA) and Documentation Quality. The current branch's later changes are documentation-only; docs-only head 7c0851ff1a3d0dbe5ef2f1ed2250d83b40a6b20a passed Web, Browser and Documentation Integrity.

PR #86 head a7c0466e6f847b1041734198e624dcc8d822da14 passed PHP 8.4.29 and MySQL 8.0.46 with 68 tests / 2,278 assertions plus Docs. PR #87 head c93f36ac1c4b08940fd1365947953bffda6f407e passed Web (53 tests), Browser (59 passed / 4 expected skips) and Docs. All PRs remain Draft/open/unmerged.

Public CMS reads remain behind PUBLIC_CMS_CONTENT_ENABLED=false; no live Laravel-to-Next runtime integration is claimed. The eight articles remain Pending Technical Review; the CMS has no separate technical-review approval record. SMS provider is unselected; SMS.ir is only a preferred candidate. Media, worker/provider delivery, privacy/retention, host SSR/isolation, backup/restore, Staging and manual G4 remain gates.


## Worker and security baseline snapshot — 2026-12-29

PR #89 adds a provider-neutral outbox worker foundation. Exact code head 50da136c9b332c7ebdb4f32ed864db071447c8e5 passed PHP 8.4.29 and MySQL 8.0.34 (recorded AzarOnline host version) with 75 tests / 2,313 assertions each; Docs passed on docs-only head 45c5760a7f3c92bf13cb50cda3ec7474e4f781b5. Provider registry remains empty and default delivery guard denies all sends; no schedule or live SMS.

PR #88 docs head ba2cc87e9574ac5a40b985d01e0ae7eb72ab1b83 passed Web, Browser and Docs. Privacy, private-media and host capability registers were added. Service-request identity/contact fields are not evidenced as application-encrypted. Legal basis, consent, retention, deletion, numeric rate limits, private media, host SSR/isolation, backup restore, Staging and G4 remain open.
