# Phase 1 Requirement-to-Implementation Matrix — 2026-12-30

**Project:** HM-SERVICE-001 — Dama Gostar Service Platform  
**Tracking:** [Issue #105](https://github.com/telar-lab/hossein-mahdavi-services/issues/105)  
**Sprint:** [Issue #94](https://github.com/telar-lab/hossein-mahdavi-services/issues/94)  
**Baseline reviewed:** PR #102 head `fa634367fa52053fc4ce6d32e9de144da2d89c76`, plus the separately maintained backend/contract candidates PR #85, #86 and #89.  
**Assessment type:** Source, contract, PR, and exact-head CI traceability. This is not manual client acceptance, a live integrated-system test, or a release approval.

## 1. Authority and precedence

Apply the following order when sources differ:

1. Executed/final client agreement and explicit owner-authorized change records.
2. Current approved `PROJECT_RULES.md`, ADRs, and the Phase 1 Contract Decision Register.
3. Current PRD and API/database/security contracts after reconciliation with later decisions.
4. UX specifications and implementation plans.
5. Current source code and automated test evidence.
6. Exploratory prototypes, old status snapshots, and unapproved proposals.

Important later decisions that supersede older baseline wording:

- **CHG-001 (2026-12-28):** Phase 1 includes provider-neutral transactional notifications/SMS; marketing, promotional, bulk SMS and inbound SMS remain excluded.
- **Owner-delegated request/SMS decisions (2026-12-27):** customer request-image uploads and general mutable admin notes are excluded; only an optional status-history event note remains. Accepted requests receive a 22-character Base58 CSPRNG reference; no public reference lookup is allowed. Preferred callback time is a bounded time-window enum, not an appointment.
- **Provider activation is not approved:** SMS.ir is a preferred candidate only. Client-owned account, sender line, plan, API credentials and approved live templates are still required. No Otragh/Telar credentials may be reused.

The PRD v1.0 still contains older wording about optional customer image attachments and excluded automated SMS. Those statements must be read as superseded by the later decisions above; this matrix records the precedence rather than silently treating the older PRD text as current.

## 2. Status vocabulary

- **Implemented candidate:** source exists on an open, unmerged branch and has relevant tests.
- **UI/API client only:** frontend renders and calls an API contract, but the backend is not integrated into the same tested branch/environment.
- **Fail-closed / disabled:** deliberately unavailable by default until the required approval, configuration or security gate is met.
- **Partial:** a subset exists; one or more required behaviors are missing.
- **Missing / not evidenced:** no source, test or acceptance evidence was found in the reviewed snapshot.
- **Verified CI:** the cited workflow passed on the exact commit stated. It does not imply manual QA, client approval, Production operation or cross-branch integration.

## 3. Requirement-to-implementation matrix

| ID | Phase 1 requirement / source | Current implementation and source location | Behavior / evidence | Gap, dependency and next action |
|---|---|---|---|---|
| PUB-01 | Home page; PRD §3; approved Home baseline | `src/app/page.tsx`, `src/components/site-frame.tsx`, `src/components/site-header.tsx`, `src/components/site-footer.tsx`, `src/app/globals.css` on PR #79 → #88 → #91/#102 ancestry | **Implemented candidate.** PR #79 and PR #88 Web/Browser/Docs checks passed. | Preserve the previously accepted Home composition. G4, manual visual review, final content approval and client acceptance remain open. No broad redesign is authorized by this matrix. |
| PUB-02 | About page | `src/app/about/page.tsx` and shared public shell | **Implemented candidate.** Included in public route smoke/accessibility/screenshot coverage. | Confirm final About copy and provenance with the client; manual visual and content acceptance remain pending. |
| PUB-03 | Services index; only active + published services public | `src/app/services/page.tsx`, `src/lib/public-content.ts`; backend candidate `apps/api/app/Http/Controllers/Api/V1/ServiceController.php` in PR #86 | **Partial / fail-closed.** Public CMS reads are server-only/no-store and gated by `PUBLIC_CMS_CONTENT_ENABLED`; default is false. PR #88 tests disabled/unavailable states. | Live Laravel-to-Next integration is not evidenced. Confirm real approved service catalogue, enablement policy, API origin and Staging before activation. |
| PUB-04 | Service detail and valid/invalid slug behavior | `src/app/services/[slug]/page.tsx`, `src/lib/public-content.ts`; ServiceController in PR #86 | **Partial / fail-closed.** Unknown/unapproved slugs return 404 in browser tests. | Verify approved content, canonical slug behavior, and transactional redirects on slug changes. Service slug redirect lifecycle is now implemented as a Draft candidate in PR #119 (atomic resource+redirect transaction, stable target ID, one-hop resolution, collision conflict and same-resource alias reclaim). PR #119 is based on current PR #113 head and has PHP/MySQL/Docs exact-head CI green; independent review and live integration remain open. |
| PUB-05 | Portfolio index; only real owner-approved projects | `src/app/portfolio/page.tsx`, `src/lib/public-content.ts`; PortfolioController in PR #86 | **Partial / fail-closed.** CMS flag defaults off; empty state is tested. | No client-approved project records or publication evidence. Do not seed illustrative/fabricated work as real portfolio. |
| PUB-06 | Portfolio detail and media/gallery behavior | `src/app/portfolio/[slug]/page.tsx`; PortfolioController and MediaController in PR #86 | **Partial.** Public detail and redirect-read paths exist in candidate branches. | Admin media/gallery UI and private-media upload/delivery are not accepted as complete. PR #119 now implements atomic resource+redirect mutation for Service, Article and Portfolio with stable target IDs, one-hop redirect, collision conflict and own-alias reclaim. Exact head `fa5cdba7860312f83100cd8f90ac65a5b588d7a2`: PHP 8.4 and MySQL 8 each 80 tests / 2,384 assertions; Docs PASS. It is stacked on PR #113 head `057d2233b3294ff9950854b5fdb9eefdfd31c18`; PR #116 was superseded. Independent review, frontend/live integration and Staging remain open. |
| PUB-07 | Blog index; draft content excluded publicly | `src/app/blog/page.tsx`, `src/lib/public-content.ts`; ArticleController in PR #113 | **Implemented candidate / fail-closed.** PR #113 adds revision-bound technical and editorial approval filters plus backend `PUBLIC_ARTICLES_ENABLED=false`; PR #88 consumes the filtered public API and keeps frontend `PUBLIC_CMS_CONTENT_ENABLED=false`. PR #88 Web/Browser/Docs pass on exact head `786db6628325e3f1b8415b148fce91ec7b8c2aaa` (59 passed / 4 skipped). | Eight source-controlled educational articles remain non-public. Both public switches stay off; live Laravel-to-Next integration and Staging verification remain open under #42. |
| PUB-08 | Article detail, sanitization and publication controls | `src/app/blog/[slug]/page.tsx`; ArticleController, `ArticleContentRevision.php` and `ArticlePublicationReview.php` in PR #113; frontend review controls in PR #115 | **Implemented candidate / not accepted.** PR #113 enforces exact-revision SHA-256 technical review, separate editorial decision, append-only event history, withdrawal, publish guards and public list/detail/category/redirect filtering. PR #113 exact head `057d2233b3294ff9950854b5fdb9eefdfd31c18c`: PHP 8.4 and MySQL 8 each 75 tests / 2,334 assertions; Docs PASS; Composer install from committed lock and audit clear. | Technical/editorial allowlists remain empty pending explicit owner-approved qualification/authority policy. PR #115 UI exact head `c27c5abbd15444e47633b54fc0903b6976349a0d` passes Web/Browser/Docs (106 passed / 4 skipped). Live session/CSRF integration, manual acceptance and public indexing regression remain open. |
| PUB-09 | Contact page and verified contact actions | `src/app/contact/page.tsx`, shared site presentation in `src/lib/site.ts` | **Implemented candidate, content approval pending.** Contact route and CTA behavior have browser coverage. | Confirm every public phone/WhatsApp/address/hour/social value and CTA destination. Calls and WhatsApp conversations are not automatically captured. |
| REQ-01 | Service request route and form fields; PRD §4, later decisions | `src/app/request-service/page.tsx`, `src/components/request-service-form.tsx` | **UI implemented; fail-closed by default.** `NEXT_PUBLIC_REQUEST_INTAKE_ENABLED` defaults false. The form component has client validation/submission logic; browser tests use isolated API interception. | Keep disabled until integrated backend, security/privacy, rate-limit, retention, host and G4 gates pass. Mocked browser success is not persistence evidence. |
| REQ-02 | Server validation, persistence, duplicate protection and status initialization | `apps/api/app/Http/Controllers/Api/V1/PublicServiceRequestController.php`, request domain/models/migrations in PR #86 | **Backend candidate implemented and tested on a separate branch.** Transaction writes request + initial immutable history + encrypted receipt-outbox intent; idempotency key/payload conflict behavior is implemented. PR #86 exact head `ab7fe13a5f031403a9dcd3722b57fd2440bc2471` includes committed `apps/api/composer.lock`; CI validates the lock, runs `composer install` and `composer audit --locked`. PHP 8.4 and MySQL 8 each passed 68 tests / 2,278 assertions; Docs PASS. | PR #86 remains Draft/open/unmerged and is not integrated with the frontend candidate. Its committed Composer lock and locked install are now verified; live end-to-end Laravel-to-Next request submission and real customer collection remain unauthorized. No live end-to-end Laravel-to-Next request submission or real customer collection is authorized. |
| REQ-03 | Request reference, status lifecycle and customer privacy | `RequestReferenceGenerator.php`, `RequestTransitionPolicy.php`, `AdminServiceRequestController.php`, request migration/tests in PR #86 | **Backend candidate implemented.** Non-guessable reference and six-state transition graph have tests; history is append-only and status mutation is transactional. | No public reference lookup. Customer image uploads are excluded. Verify encryption, retention, deletion, audit access and operational privacy controls before Production. |
| ADM-01 | Single-admin login, session and protected routes | `src/app/admin/login/page.tsx`, `src/components/admin/admin-route.tsx`, `src/lib/admin-api.ts`; Laravel `AuthController.php` in PR #86 | **Frontend and backend candidates exist on separate PR chains.** PR #87 Browser/Web/Docs checks passed; PR #86 includes Sanctum session/CSRF/login/logout endpoints and tests. | No integrated live browser-session test against the Laravel candidate. Issue #92 now has Draft PR #126 with default-off non-Production-only first-admin bootstrap, 14-character mixed-case/numeric/symbol password, strict single identifier and MySQL named lock. Exact head `019062d76675c55dfe02208e9d2e8d3addfbf94e`: PHP 8.4 and MySQL 8 each 79 tests / 2,351 assertions; Docs PASS. No account was created; independent security review and Issue #42 gates remain open. Login remains fail-closed until approved numeric rate limits are configured. |
| ADM-02 | Dashboard with real request counts and recent requests | `src/app/admin/page.tsx`; backend `AdminServiceRequestController::dashboard` in PR #86 | **UI/API client + backend candidate; integration unverified.** Browser tests use synthetic fixtures; backend endpoint is present and tested in its own branch. | Connect and verify against integrated API/DB; confirm query snapshot/performance and real data behavior. Do not count fixture data as production data. |
| ADM-03 | Requests list, search/filter, detail, status and history | `src/app/admin/requests/page.tsx`; backend `AdminServiceRequestController.php` in PR #86 | **Partial.** UI currently loads a bounded list and exposes status changes. Backend candidate includes list/search/filter, detail, status and paginated history. | PR #110 now supplies search/filter/date range/pagination, private detail/history, server-authoritative status conflicts, independent retry and stale-response guards. Exact head `54679100003e7db00b96a32b145d2e205eff5d48`: Web #53158933190 PASS (66/66 source tests, 0 audit advisories, lint/typecheck/build); Browser #53158933137 PASS (107 passed / 4 skipped); Docs #53158933209 PASS. UI tests use API mocks; live Laravel/Sanctum integration and manual G4 remain open. Integrate and test all API operations; preserve allowed status transitions and private no-store behavior. |
| ADM-04 | Services create/edit/activate/publish/archive | `src/app/admin/services/page.tsx`; ServiceController in PR #86 | **UI/API client and backend candidates exist.** PR #87 tests cover admin flows; PR #86 backend tests cover service behavior. | Current browser tests rely on mocked API responses. Verify integrated CRUD, authorization, validation, publication, activation and historical-request integrity. |
| ADM-05 | Portfolio create/edit/publish/archive/gallery | `src/app/admin/portfolio/page.tsx`; PortfolioController/MediaController in PR #86 | **Partial.** Basic project CRUD/lifecycle UI and backend candidate exist. | Gallery/media selection and secure private media lifecycle are not demonstrated end-to-end. Client project permissions and real project content are required. |
| ADM-06 | Blog create/edit/review/publish/archive | `src/app/admin/articles/page.tsx`; ArticleController in PR #113; admin UI in PR #115 | **Implemented candidate / not accepted.** PR #113 backend gate and PR #115 private review UI provide revision-bound technical approval, distinct editorial approval, immutable history and reviewer-only withdrawal. PR #115 exact head `c27c5abbd15444e47633b54fc0903b6976349a0d`: Web #52955157322 PASS; Browser #52955157249 PASS (106 passed / 4 skipped); Docs #52955157245 PASS. | UI checks use mocked APIs. Integrated Sanctum/session/CSRF and authorization tests with PR #113, empty-allowlist denial, manual UX/accessibility and owner-approved reviewer authority remain open. No article is approved or published. |
| ADM-07 | General business settings | `src/app/admin/settings/page.tsx`; SettingsController in PR #86 | **Partial.** UI and typed settings API candidate exist. | UI coverage does not demonstrate every approved setting field, field allowlists, privacy visibility or public cache revalidation. Verify integrated settings and only publish confirmed values. |
| ADM-08 | Transactional notification administration | `src/app/admin/notifications/page.tsx`; NotificationController in PR #86; worker core in PR #89 | **Partial / fail-closed.** Admin UI and API candidate exist. PR #89 adds provider-neutral outbox processing with tests. | No provider adapter, registered production provider, client account/line/API key, approved templates, cron or persistent worker. Default delivery guard denies real sends. No live SMS. |
| UX-01 | Persian RTL and responsive layouts across public/admin routes | `src/app/globals.css`, `src/components/site-header.tsx`, `src/components/admin/admin-route.tsx`, admin pages | **Partial.** Existing page-level reflow checks and admin synthetic tests exist. PR #103 only checked public Home menu panel bounds. PR #106 adds item-level and short-viewport tests, a bounded CSS correction after a reproduced 320×360 overflow, and an all-public/all-admin route reflow matrix at seven representative widths (320, 375, 430, 768, 1024, 1440, 1920 CSS px), while shared public menu and admin navigation geometry remain checked at 10 and 12 widths respectively. The short-height fix passed Browser Quality on intermediate head (74 passed / 4 expected skips). The balanced all-route matrix passed Browser Quality #52787167050 on exact head `388da5eef845d45a4f39e09d534a6a25acdf105e` (95 passed / 4 expected skips) and Web Quality #52787167306. Three open-navigation screenshots (public 360px, public 320×360, admin 360px) were added afterward; current head `15e87d6495f9c0300c482293ed05ec22fd4b4940` passed Web Quality #52788386794 and Browser Quality #52788386787 (**95 passed / 4 expected skips**). Artifact #18256133459 contains Chromium, Firefox and WebKit screenshots for the three open-navigation states. Manual visual inspection of Chromium public 360px, Chromium short 320×360, Chromium admin 360px and WebKit short 320×360 found all menu items/actions within the visible panel bounds; short-height contact content is intentionally reachable by internal scroll while the close control remains at the top. This does not reproduce the owner's exact horizontal clipping without their device/browser/screenshot evidence. | Issue #104 remains open. Test every item and relevant component, all intermediate widths, short heights, 200% zoom/reflow, touch, keyboard and focus. Manual screenshot review is still required. |
| UX-02 | Navigation, forms, tables, filters, states and accessibility | Public/admin E2E files under `e2e/`; Axe in `e2e/public-quality.spec.mjs` | **Partial.** Public route/keyboard/axe and admin module synthetic checks exist; PR #88 reports Chromium axe WCAG 2.2 AA and browser matrix success. | CI screenshot capture is not independent visual acceptance. Manual screen-reader, zoom/reflow, focus, target size, table overflow and real data-state QA remain open under #35/#76/#94/#104. |
| SEO-01 | Crawlable public HTML, metadata, canonical, sitemap, robots, 404 | `src/app/layout.tsx`, route metadata, `src/app/sitemap.ts`, filtered public API | **Implemented candidate, release configuration pending.** PR #88 uses filtered public API collections for article listing/detail/sitemap; PR #113 excludes legacy/unapproved articles at the backend read boundary. Frontend and backend public switches remain false; CI intentionally verifies noindex/empty states. | Confirm production canonical origin, owner-approved content, final indexability and AzarOnline SSR/SSG behavior only after Issue #42 and Staging gates. No public content activation. |
| SEC-01 | Server-side authorization, CSRF, safe validation, rate limits and secrets | `apps/api/routes/api.php`, auth middleware/controllers/config in PR #86; frontend `admin-api.ts` | **Backend candidate partial.** Sanctum, active-admin middleware, CSRF flow, audit middleware and generic auth failures exist. | Numeric login thresholds are unset; login returns 503 until configured. PR #127 adds a production-only fail-closed guard requiring HTTPS APP_URL, secure encrypted database sessions, explicit SameSite/lifetime, exact HTTPS CORS origins and explicit non-local Sanctum stateful domains. Exact head 285ca0a80b08be4ed94e8a19614618357d0873ba passed PHP/MySQL 72 tests / 2,286 assertions and Docs; this is source-level behavior only, not host configuration evidence. Legal basis, privacy notice, field-level encryption/key management, retention/deletion, backup restore, trusted proxy/origin configuration and host process/filesystem isolation remain open under #42. |
| MED-01 | Shared admin content-media upload and protected delivery | MediaController, media models/migrations and `apps/api/storage/app/private` in PR #86; media security architecture | **Fail-closed / incomplete.** API route and backend candidate exist; private media architecture is documented. | No verified upload/scan/processing/delivery, private path, size/dimension policy, restore or host isolation. Customer request-image uploads remain excluded. Issue #55 and #42. |
| RED-01 | Safe slug redirects for Services, Portfolio and Articles | `SlugRedirect` model/controller candidate and public redirect-read behavior | **Partial.** Article/Portfolio public redirect-read behavior exists in the frontend candidate. | Cross-branch audit found Service slug changes do not create redirects and Article/Portfolio mutation paths do not prove atomic resource+redirect commits or complete collision/self-loop/cycle rejection. Issue #55. |
| OPS-01 | Verified target hosting, staging, backup/restore, rollback and production release | Hosting/security registers and deployment controls | **Not release-ready.** AzarOnline cPanel baseline is recorded; PHP 8.4/MySQL 8.0.34 and no usable SSH/Terminal are documented. | Node/Passenger/Next SSR, worker/cron, private storage, Dama/Otragh isolation, backup restore, RPO/RTO, monitoring, Staging and rollback remain unverified. Eligible isolated Staging is authorized once Issue #42 prerequisites are evidenced; no per-SHA owner approval is required for ordinary Staging. Production branch merge/release remains frozen until successful Staging acceptance and explicit owner approval. |
| GOV-01 | Engineering governance, exact-head CI, G4 and client acceptance | `PROJECT_RULES.md`, `docs/handoff/current.md`, `docs/engineering/*`, PR/Issue history | **Partial.** PR #113 backend, PR #115 admin UI, PR #114 preview removal, PR #116 redirect lifecycle, PR #88 public integration and PR #106 responsive candidates have exact-head CI evidence recorded. | PRs remain Draft/open/unmerged; PR #116 requires reconciliation onto current PR #113 head. PR #110's latest docs-only head `314022d859983034087092a9921782656149638b` has no current exact-head CI. Manual G4, independent review, editorial/client approvals and explicit Production release approval remain outstanding. |

## 4. Explicit Phase 1 exclusions

Do not treat the following as missing Phase 1 features or add them without a formal change record: full CRM, customer accounts, technician dispatch/work orders, appointment scheduling, accounting, inventory, ecommerce/storefront sales, payment gateway, marketing/bulk SMS, inbound SMS capture, WhatsApp/call ingestion or automation, mobile app, AI/advanced automation, advanced analytics, and customer request-image uploads.

Transactional request/status SMS is included only within the later owner-authorized Phase 1 boundary and remains fail-closed until all provider, consent/privacy, security, host and operational gates are satisfied.

## 5. Evidence ledger and limitations

| Candidate | Exact head / branch | Latest recorded evidence | Integration boundary |
|---|---|---|---|
| PR #79 — public site | `a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b` | Web, Browser and Documentation Quality SUCCESS | Draft/open/unmerged; not Production. |
| PR #85 — API/contract/privacy baseline | `c921b228abe0b6d0024f0e9e45775ed8a99cd1ee` | Documentation Quality SUCCESS | Separate contract branch; does not prove runtime integration. |
| PR #86 — Laravel request/API candidate | `a7c0466e6f847b1041734198e624dcc8d822da14` | PHP 8.4.29 + MySQL 8.0.46: 68 tests / 2,278 assertions PASS; Docs PASS | Draft/open/unmerged; separate from frontend PR chain. |
| PR #87 — admin frontend | `c93f36ac1c4b08940fd1365947953bffda6f407e` | Web 53 PASS; Browser 59 PASS / 4 expected skips; Docs PASS | Draft/open/unmerged; uses API client and test fixtures. |
| PR #88 — public CMS integration | current head `a015529bb161a47bab7feb62c1326887c6bc4ac7` | Web, Browser and Documentation Quality SUCCESS | CMS disabled by default; API_BASE_URL not configured in CI; not live integration. |
| PR #89 — notification worker core | `ada3c53796141b111486c953905949a0bb6b2949` | Backend Quality and Documentation Quality SUCCESS | Provider registry empty; delivery guard denies real sends; no schedule. |
| PR #102 — Sprint 1 browser baseline | `fa634367fa52053fc4ce6d32e9de144da2d89c76` | Documentation Quality SUCCESS; Browser Quality SUCCESS (64 passed / 4 expected skips; one request-intake WebKit retry was flaky before passing) | Draft/open/unmerged; no manual Local browser acceptance. |
| PR #106 — Issue #104 responsive geometry | validated head `388da5eef845d45a4f39e09d534a6a25acdf105e`; current head `15e87d6495f9c0300c482293ed05ec22fd4b4940` | Validated head: Web #52787167306 SUCCESS; Browser #52787167050 SUCCESS (95 passed / 4 expected skips). Current head adds three open-navigation screenshot captures; Web #52788386794 SUCCESS; Browser #52788386787 SUCCESS (95 passed / 4 expected skips). Artifact #18256133459. Chromium and WebKit screenshot samples were manually inspected; the three tested navigation surfaces fit their panels. Owner-device reproduction remains open. | Initial Browser run #52783166681 reproduced 320×360 overflow in all 3 engines (71 passed / 3 failed / 4 expected skips). CSS correction passed intermediate Browser run #52784630832 (74 passed / 4 expected skips). Balanced all-route matrix passed on validated head. New targeted open-menu screenshot capture requires exact-head Browser completion. Owner-device horizontal clipping reproduction and manual visual acceptance remain open. |

CI validates only the exact candidate commit and workflow scope. Mocked frontend tests do not prove Laravel integration or database persistence. Backend tests do not prove browser integration. Documentation/OpenAPI tests do not prove runtime endpoints. Screenshot capture does not prove visual review. None of these candidates has been merged or deployed to Staging/Production.

## 6. Coverage accounting

- **Requirements assessed:** 28/28 rows in this matrix (100% traceability assessment coverage).
- **Requirements fully accepted for Production:** 0/28 evidenced by this assessment.
- **Partially implemented / candidate / gated:** 28/28 contain at least one integration, approval, operational, content, UX or release limitation.
- **Manual client G4 acceptance:** NOT DONE / NOT EVIDENCED.
- **Live frontend-to-Laravel integration:** NOT VERIFIED.
- **Production deployment:** NOT DONE.

The 100% figure above is only the proportion of identified requirement rows that have been assessed and assigned an evidence/status boundary. It is not a feature-completion percentage.

## 7. Next actions (dependency ordered)

1. Complete Issue #104 with exact-head item geometry tests, short-height scroll behavior, confirmed runtime fixes, cross-browser evidence and screenshot/manual review. Preserve the accepted Home composition.
2. Reconcile and integrate the separate frontend and backend candidate chains through reviewed PR dependencies; run real browser/API/DB tests against the same commit/environment.
3. Complete request detail/history/search/filter UX; complete admin media/gallery controls only after media security and host gates close.
4. Implement qualified editorial review/approval controls under [Issue #108](https://github.com/telar-lab/hossein-mahdavi-services/issues/108) before enabling article publication; retain all eight articles as Pending Technical Review.
5. Close redirect mutation atomicity/collision/cycle handling (Issue #55).
6. Close Issue #42: lawful basis/privacy/retention/deletion, encryption/key management, numeric rate limits, first-admin provisioning, host SSR/process isolation, media, worker/provider, backup/restore, Staging/rollback.
7. Complete independent design/accessibility review, manual G4, client content approval and written acceptance.
8. Update Project Status, Handoff, Event Log, Dependencies, Control Register and Notion from the final exact PR heads. No merge, provider activation, DNS mutation or Production release without the required explicit authorization.

**Assessment conclusion:** The repository contains substantial, separately validated public frontend, admin frontend, Laravel API and notification-worker candidates. They are not yet one integrated, client-accepted, release-ready Phase 1 product. The previously recorded technical implementation estimate of approximately 75–80% is retained as a historical engineering estimate, not recalculated by this traceability matrix and not equivalent to Production readiness.

## Follow-up implementation candidate — Issue #109 / PR #110 — 2026-12-30

The frontend request-management gaps identified in the matrix now have a separate implementation candidate: [Issue #109](https://github.com/telar-lab/hossein-mahdavi-services/issues/109) / [PR #110](https://github.com/telar-lab/hossein-mahdavi-services/pull/110). It adds server-side request search/status/service/date filtering, bounded pagination, query-string/back-forward state, responsive mobile cards, private detail, append-only status history and server-authoritative status transitions with 409 refresh. Persian/Arabic phone digits are normalized before API search; the UI's inclusive end date is mapped to the API's exclusive created_to boundary. Event notes remain scoped to status-history entries; general admin notes and customer attachments remain excluded.

This is frontend-only candidate evidence using Playwright API fixtures. Backend list/detail/history/status endpoints remain in separate unmerged PR #86. Do not mark the matrix row fully implemented or integrated until PR #110 exact-head Web/Browser/Docs pass, review/merge, backend integration and controlled end-to-end persistence evidence exist. At this checkpoint PR #110 head 75a88493fc0f6fbfcf00116c6bd4561e47dc08bb: Web Quality SUCCESS, Documentation Quality SUCCESS, Browser Quality IN PROGRESS.


## Exact-head continuation checkpoint — 2026-12-31

This addendum supersedes older PR #110 validation notes in this matrix; historical entries remain as audit history.

### Frontend request workflow — PR #110

- Current pushed head: `8fac79f9598d9cff0b2b4dfb9e2f05e515ebec63` on `feat/109-admin-request-detail-history-filters`.
- Web Quality #52941649839: SUCCESS; Browser Quality #52941649824: SUCCESS; Documentation Quality #52941649831: SUCCESS. All three runs are for this exact SHA.
- The current frontend candidate covers request list/search/filter/sort/pagination, private detail/history, retry/recovery, server-authoritative status changes, and dashboard KPI/recent-request navigation. The browser suite uses isolated API interception; it is not live Laravel/MySQL/Sanctum integration.
- PR #110 remains OPEN / DRAFT / UNMERGED. Issue #109, #111, #112 and Sprint #94 remain open pending independent review, live integration, manual rendered/accessibility review and owner/client G4 acceptance.

### Backend request/CMS candidate — PR #86

- Current pushed head: `a7c0466e6f847b1041734198e624dcc8d822da14` on `feat/phase1-laravel-request-domain`.
- Backend Quality #52487859290: SUCCESS; Documentation Quality #52487859446: SUCCESS, both on this exact SHA.
- Backend evidence: 68 tests / 2,278 assertions on PHP 8.4.29 and MySQL 8.0.46, including the rich-text read-boundary sanitizer regression. This is candidate-branch CI, not a live-host or integrated frontend/backend test.
- `apps/api/composer.lock` is absent from the current branch; the workflow resolves dependencies with `composer update`. Therefore deterministic `composer install --locked` is NOT VERIFIED and remains a merge/release blocker. Do not equate the green backend suite with a reproducible locked install.

### Content publication, redirects and release gates

- Issue #108 remains P1 / OPEN. The eight educational articles remain L2 / Pending Technical Review. The backend CMS does not yet enforce a separate, revision-bound qualified technical-review record and separate editorial approval. Reviewer identity/qualification policy must not be invented; publication stays blocked until the policy is owner-approved and the guard is implemented/tested.
- Redirect lifecycle remains incomplete: service slug changes lack redirect creation; Article/Portfolio slug+redirect writes are not yet proven atomic with collision/self-loop/cycle handling. Keep RED-005/RED-006 open.
- Issue #42 remains OPEN/BLOCKING for privacy/retention, auth/session/CSRF/CORS, rate limits, sanitizer/media policy and storage, AzarOnline runtime/isolation, worker/provider, backup/restore, monitoring and Staging readiness.
- Public CMS and request intake remain disabled by default. No Staging has been activated. Staging requires explicit owner approval; Production requires successful Staging verification and separate explicit approval.

### Matrix interpretation

The 28/28 figure remains traceability assessment coverage only. It is not feature completion, integration, manual acceptance, G4 or release readiness. No Production-accepted row is claimed.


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
- No Staging activation occurred because Issue #42 prerequisites remain open. Once those prerequisites are evidenced, isolated synthetic-data Staging is within the delegated execution authority; Production still requires successful final Staging tests and explicit owner approval.


## Authoritative evidence checkpoint — 2027-01-01

### Canonical Issue #108 candidates
- **Backend PR #113** head `057d2233b3294ff9950854b5fdb9eefdfd31c18c`: Backend Quality #53156482578 SUCCESS — PHP 8.4 **75 tests / 2,334 assertions**, MySQL 8 **75 tests / 2,334 assertions**; Documentation Quality #53156482605 SUCCESS. Committed Composer lock is installed with `composer install`; `composer audit --locked` is clear. Technical and editorial allowlists are separate and empty by default; editorial approver must differ from technical reviewer; new technical decisions/withdrawals invalidate editorial approval.
- **Admin UI PR #115** head `c27c5abbd15444e47633b54fc0903b6976349a0d`: Web #52955157322 SUCCESS; Browser #52955157249 SUCCESS (**106 passed / 4 skipped**, Chromium/Firefox/WebKit); Docs #52955157245 SUCCESS. UI browser evidence uses mocked API responses; live session/CSRF integration remains unproven.
- **Public preview hardening PR #114** head `3460501a7b947eeb41fd5ff2c338de51b91dfb7c`: Web #52952150152, Browser #52952150322 (**104 passed / 4 skipped**) and Docs #52952150141 all SUCCESS.
- **Public CMS integration PR #88** head `786db6628325e3f1b8415b148fce91ec7b8c2aaa`: Web #53156709438, Browser #53156709439 (**59 passed / 4 skipped**) and Docs #53156709465 all SUCCESS. Sitemap reads only filtered public API results; both public flags remain off.
- **Atomic redirect PR #116** head `30f6388f08a1825251a007f792cb6fce1fb74c20`: Backend PHP/MySQL each **78 tests / 2,355 assertions** and Docs PASS. It was based on older PR #113 head `084921ff18e88e92757d16d51bf4a34c59fa29c4`; it must be reconciled/rebased to current PR #113 before integration and revalidated.
- **Responsive candidate PR #106** head `15e87d6495f9c0300c482293ed05ec22fd4b4940`: Web/Browser PASS (**95 passed / 4 skipped**); exact owner-device clipping remains un-reproduced.
- **Admin request candidate PR #110** current head `314022d859983034087092a9921782656149638b` contains later documentation commits without current exact-head CI. Earlier code candidate `b08598d0eba8ea508993136eeb94bc51d60ab4ea` passed Web/Browser/Docs, but that evidence does not validate the later documentation head.
- Duplicate PR #117 (backend) and PR #118 (admin UI) were closed as superseded; canonical paths are PR #113 and PR #115.

### Acceptance and release boundary
- The 28-row matrix provides traceability coverage, not 28 accepted requirements and not a completion percentage.
- PR #113/#115 remain Draft/open/unmerged; live integrated Laravel/Next session/CSRF, allowlist-denial, public indexing/sitemap, manual UX/accessibility and independent review remain open.
- Issue #42 remains P0 release blocker for privacy/retention, auth/session/CSRF/CORS, rate limits, sanitizer/media/storage, AzarOnline runtime/isolation, workers/providers, backup/restore, monitoring and rollback.
- Both `PUBLIC_ARTICLES_ENABLED=false` and `PUBLIC_CMS_CONTENT_ENABLED=false`; all eight educational articles remain non-public. No reviewer identity/qualification is assumed.
- No Staging or Production deployment occurred. Staging may proceed after Issue #42 prerequisites are evidenced using isolated synthetic data. Production remains frozen until successful Staging acceptance and explicit owner approval.


## Superseding ACDP-01 execution and evidence checkpoint — 2027-01-01 20:41 +03:30

This section supersedes earlier dated snapshots in this matrix wherever they conflict. Current GitHub refs and exact-head workflow runs were re-read before recording it.

### Current candidate stack and exact-head CI

| PR | Exact head | Current checks | Status / boundary |
|---|---|---|---|
| #86 Laravel request-domain foundation | `ab7fe13a5f031403a9dcd3722b57fd2440bc2471` | Backend #52955864571 + Docs #52955864581 PASS; PHP 8.4 and MySQL 8 each 68 tests / 2,278 assertions; committed lock, composer install and locked audit | Draft/open/unmerged; no live host/session or customer persistence acceptance. |
| #110 Admin request workflow | `54679100003e7db00b96a32b145d2e205eff5d48` | Web #53158933190 PASS (66/66, 0 npm audit advisories, lint/typecheck/build); Browser #53158933137 PASS (107 passed / 4 skipped); Docs #53158933209 PASS | Draft/open/unmerged; mocked API E2E only, no live Laravel/Sanctum integration. |
| #113 Revision-bound article publication | `057d2233b3294ff9950854b5fdb9eefdfd31c18c` | Backend #53156482578 PASS; PHP 8.4/MySQL 8 each 75 tests / 2,334 assertions; Docs #53156482605 PASS | Draft/open/unmerged; reviewer/editorial allowlists empty; articles non-public. |
| #114 Public draft-preview closure | `3460501a7b947eeb41fd5ff2c338de51b91dfb7c` | Web/Browser/Docs PASS; Browser 104 passed / 4 skipped | Draft/open/unmerged; public draft preview disabled. |
| #115 Admin publication-review UI | `c27c5abbd15444e47633b54fc0903b6976349a0d` | Web #52955157322, Browser #52955157249 (106 passed / 4 skipped), Docs #52955157245 all PASS | Draft/open/unmerged; API mocks, live session/CSRF integration pending. |
| #119 Atomic slug redirects | `fa5cdba7860312f83100cd8f90ac65a5b588d7a2` | Backend #53162510504 PASS; PHP 8.4/MySQL 8 each 80 tests / 2,384 assertions; Docs #53162510534 PASS | Draft/open/unmerged; based on current PR #113; PR #116 superseded. |
| #124 Service redirect + editorial preview gate | `061ab5b7bb0e6ff4eeb6bc20a122c8d2bd288f69` | Web #53161259136 PASS (66/66, 0 advisories, lint/typecheck/build); Browser #53161259127 PASS (107 passed / 4 skipped); Docs #53161259156 PASS | Draft/open/unmerged; server-side preview flag defaults false and must not be enabled without protected review access. |
| #126 First-admin bootstrap | `019062d76675c55dfe02208e9d2e8d3addfbf94e` | Backend #53162454250 PASS; PHP 8.4/MySQL 8 each 79 tests / 2,351 assertions; Docs #53162454199 PASS | Draft/open/unmerged; non-Production/default-off candidate only; no account or environment changed. |
| #88 Public CMS integration | `786db6628325e3f1b8415b148fce91ec7b8c2aaa` | Web/Browser/Docs PASS; Browser 59 passed / 4 skipped | Draft/open/unmerged; both CMS switches remain false; live integration not established. |
| #106 Responsive navigation | `15e87d6495f9c0300c482293ed05ec22fd4b4940` | Web/Browser PASS; Browser 95 passed / 4 skipped | Draft/open/unmerged; exact owner-device issue and manual 200% zoom/iOS/Android acceptance remain open. |

### Requirement status corrections

- PUB-04 / PUB-06: RED-005/006 implementation is now represented by PR #119; do not describe service redirects as missing. Acceptance remains pending independent review, integration and Staging.
- ADM-03 / ADM-02: PR #110 now covers request list/detail/history and dashboard behavior, including retry and stale-response guards. Exact-head browser success uses fixtures; no backend integration claim.
- ADM-01: Issue #92 / PR #126 supplies the candidate provisioning command. It has not been executed against any live database.
- REQ-02/03: PR #86 has a committed Composer lock and deterministic install. The older missing-lock blocker is superseded.
- PUB-07/08 and ADM-06: revision-bound publication gate and admin review UI exist as candidates; all eight articles remain non-public and allowlists empty.

### Current acceptance gates

- Issue #42 remains OPEN/P0: legal/privacy/retention, actual-host Node/Passenger/SSR and worker/private storage capability, Dama/Otragh isolation, Sanctum/session/CSRF/CORS and numeric abuse limits, private media policy, provider/worker activation, backup/restore, RPO/RTO, monitoring, incident response and rollback evidence.
- No independent reviewer submission exists yet on PRs #110/#113/#115/#119/#124/#126. CI green is not independent review.
- Issue #104 remains open for owner-device reproduction and manual zoom/reflow/mobile acceptance.
- CMS, public article publication, public request intake, media and real SMS remain fail-closed. No live customer data or provider actions.
- No Staging deployment/acceptance is claimed. Once #42 pre-Staging prerequisites are evidenced, isolated synthetic-data Staging is within standing delegation. Production branch merge/release remains frozen pending Staging acceptance and explicit owner approval.
- The 28-row matrix is requirement traceability, not 28 accepted features or a completion percentage.

### Next ACDP-01 execution order

1. Reconcile this refreshed matrix with the source/API/test paths after PR #110/#119/#124/#126; obtain independent review before integration.
2. Continue #112 route-to-wireframe-to-API-to-test conformance where the approved contract and existing source permit; leave client-content and private-media dependencies blocked rather than inventing data.
3. Continue #42 evidence closure and mark each host/privacy/security/operations gate with its evidence owner and unblock condition.
4. Obtain owner-device details for #104 only when the exact original clipping issue needs reproduction; continue independent responsive and accessibility checks meanwhile.
5. Keep #94 OPEN / NOT ACCEPTED and do not publish a progress percentage until weighted evidence and manual/client acceptance are reconciled.


## Production admin session security candidate — 2027-01-01

- PR #127 (Issue #42), branch fix/42-fail-closed-production-admin-session-config-2027-01-01, exact head 285ca0a80b08be4ed94e8a19614618357d0873ba, is Draft/open/unmerged and based on PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471.
- Backend Quality #53173326273 SUCCESS: PHP 8.4 72 tests / 2,286 assertions; MySQL 8 72 tests / 2,286 assertions. Committed Composer lock install and locked audit passed with no advisories. Documentation Quality #53173326289 SUCCESS.
- Production CSRF/login/logout/identity/admin routes fail closed with generic 503 until secure session settings, explicit SameSite/lifetime, exact HTTPS CORS origins and explicit non-local Sanctum stateful domains are configured. The middleware does not choose topology-dependent values.
- This is a source-level guard, not evidence that the actual AzarOnline host is configured. No host/env/database/account/deployment was changed. Independent security review and Issue #42 operational evidence remain open.


## Production admin session security guard — exact-head validation — 2027-01-01

- PR #127 (Issue #42) exact head 285ca0a80b08be4ed94e8a19614618357d0873ba, based on PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471, is Draft/open/unmerged.
- Backend Quality #53173326273 PASS: PHP 8.4 72 tests / 2,286 assertions; MySQL 8 72 tests / 2,286 assertions. Committed Composer lock install and locked audit pass with no advisories.
- Documentation Quality #53173326289 PASS.
- Production administrator CSRF/login/logout/identity/protected routes fail closed until explicit secure session, HTTPS origin, CORS and Sanctum stateful-domain settings are valid. No topology-dependent values are selected by code.
- No host, environment, database, account or deployment was changed. Independent security review and actual-host evidence remain open; Issue #42 stays OPEN/P0.


## PR #127 final exact-head security regression evidence — 2027-01-01

The production administrator session guard was refined to reject path-bearing CORS origins and localhost Sanctum stateful domains. Current PR #127 head is 6395c847af0abc7ad4f4e5e8c6bd27f4c1a0daea, based on PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471. Backend Quality #53174008510 PASS: PHP 8.4 74 tests / 2,290 assertions; MySQL 8 74 tests / 2,290 assertions. Documentation Quality #53174008506 PASS; locked audit has no advisories. PR remains Draft/open/unmerged pending independent security review. No host configuration was changed; Issue #42 remains OPEN/P0.


## PR #124 permanent service slug redirect — exact-head validation — 2027-01-01

The public Service detail route now maps backend 301 redirect metadata to Next.js permanentRedirect(), producing a browser-facing permanent 308 rather than temporary 307. The source regression assertion was updated. Exact PR #124 head 90d8e0d2c6210ebb63021daf67da5a44a015ef15 passed Web #53174121914 (66/66 source tests, 0 audit advisories, lint/typecheck/build), Browser #53174121869 (107 passed / 4 skipped across Chromium/Firefox/WebKit), and Docs #53174121935. This remains source/mocked-browser evidence; live Laravel/API Staging redirect integration is not claimed. PR #124 remains Draft/open/unmerged.
