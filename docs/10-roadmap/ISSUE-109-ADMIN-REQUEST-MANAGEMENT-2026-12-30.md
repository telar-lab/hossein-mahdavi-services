# Admin Request Management — Issue #109

**Date:** 2026-12-30  
**Project:** HM-SERVICE-001 — Dama Gostar  
**Tracking:** Issue #109 / PR #110 / parent Sprint #94  
**Status:** Frontend implementation candidate; exact-head CI and review pending  
**Backend contract reference:** PR #86 (separate, open and unmerged)

## 1. Phase 1 boundary

This increment completes the authenticated admin workflow for request list, detail, status transitions and append-only history. It does not create public customer lookup, customer accounts, attachments, CRM, scheduling, technician dispatch, general admin notes or live notifications.

The frontend uses the documented API contract. Browser tests use isolated Playwright route interception. This is not evidence of live Laravel/database integration or Production persistence.

## 2. API contract consumed

| UI capability | Method / endpoint | Query/body contract |
|---|---|---|
| Request list | GET /api/v1/admin/service-requests | page, per_page, search, status, service_id, created_from, created_to, sort_by, sort_direction |
| Request detail | GET /api/v1/admin/service-requests/{id} | Allowlisted private request DTO: reference, customer name/phone, service snapshot, city/area, address, description, preferred contact time, status and created timestamp |
| Status history | GET /api/v1/admin/service-requests/{id}/history | page, per_page; append-only events with old/new status, actor snapshot, event note and timestamp |
| Status change | PATCH /api/v1/admin/service-requests/{id}/status | status and optional event-scoped note; server transition policy is authoritative |

All admin responses must remain private/no-store. Request detail/history are only rendered inside the authenticated admin route shell. No public lookup endpoint is introduced.

## 3. Query behavior

- Search is limited to customer name and stored normalized phone, per API contract.
- Status and service filters are server-side.
- Sorting is limited to created_at, full_name or status, with asc/desc.
- Page sizes are bounded to 10, 25 or 50 in the UI and never exceed API max 100.
- The UI displays an inclusive end date. The backend treats created_to as an exclusive timestamp boundary, so the client sends the following calendar day as the exclusive bound.
- Filter/page state is represented in the URL and restored on load and browser back/forward navigation.

## 4. Status lifecycle

The current backend candidate defines:
- new → reviewing, cancelled
- reviewing → contact_needed, in_progress, cancelled
- contact_needed → reviewing, in_progress, cancelled
- in_progress → contact_needed, completed, cancelled
- completed and cancelled are terminal.

The UI presents only the currently allowed transitions but never treats this client-side list as authority. It updates only after a successful server response. A 409 conflict is displayed and the detail/history are refreshed from the server.

Event notes belong only to a status-history event. There is no general admin-notes field or CRUD capability.

## 5. Responsive and accessibility behavior

- Desktop/tablet: data table with horizontal containment.
- Mobile: stacked request cards and single-column detail/status/history layout.
- Persian RTL is preserved; phone and request reference use LTR/bidi isolation.
- Form controls are labelled; keyboard focus and status updates have explicit loading/error/success states.
- Playwright coverage includes 360px, 768px and 1280px reflow.

## 6. Validation boundary

PR #110 tests server-side search/filter/date bounds/pagination, query-string restoration and browser back navigation, private detail fields/history, status conflict and successful event append, unauthenticated detail redirect, and responsive document/body width at mobile/tablet/desktop.

A successful Browser Quality run proves these frontend flows against fixtures only. PR #86 remains a separate unmerged backend candidate. Do not claim integrated persistence until the backend branch is merged, deployed to a controlled environment and the same flows are tested end-to-end.


## Retry acceptance remediation candidate — 2026-12-30

- Review finding on PR #110: detail and history failures had no independent in-page retry; failed older-history pagination needed to preserve already-rendered events.
- Candidate source change separates detail/history errors, adds detail retry and history retry with the failed page/append mode retained. Existing history is only replaced/appended after a successful response.
- Added Playwright cases for transient initial detail failure, transient initial history failure, and failed older-page load followed by retry while preserving the first page.
- Implementation commit `83668c10a280d17f55472b5de9f4c2cc1ceda274` is pushed to `feat/109-admin-request-detail-history-filters` and is the PR #110 head at this checkpoint.
- Exact-head Documentation Quality and Web Quality passed. Browser Quality failed because the three new retry tests used a non-unique `getByRole('alert')` locator while multiple alerts may be rendered. This is a test-selector defect to correct; retry behavior is not yet proven.
- Local test execution was unavailable in this session. PR #110 remains Draft/open/unmerged; no Preview or Production deployment was triggered. Issue #109 and Sprint #94 remain open pending exact-head CI and review.


## Exact-head retry acceptance — 2026-12-30

- Exact PR #110 head: `a4a0cbd276c96016c368dad31d9fc0bd3bda6cb2` on `feat/109-admin-request-detail-history-filters`.
- Documentation Quality #52809327845, Web Quality #52809327765 and Browser Quality #52809327746 all completed SUCCESS on this exact SHA.
- Web Quality completed dependency audit, source-level tests, lint, TypeScript check and production build successfully.
- Browser Quality executed 87 tests with 3 workers: 83 passed, 4 skipped, 0 failed. Four intentional skips are Chromium-only guards for the WCAG 2.2 AA axe scan and reference screenshot capture. All three new retry/recovery tests passed on Chromium, Firefox and WebKit.
- Evidence artifact #18267816931: 4,750,979 bytes; SHA-256 `9d406661a64f0eadf878672d41a668ef4dfab47de6f77696567b14ce2609d521`; expires 2027-01-13 18:36 UTC.
- Focused retry source review found no additional defect: detail/history retry are independent; failed pagination retains the exact page and append mode; previously loaded events are only changed after a successful response.
- Vercel read-only checks returned zero Preview deployments for both exact SHA and branch; no Preview URL currently exists. The project Preview-disable setting remains unverified.
- PR #110 remains Draft/open/unmerged. Issue #109 remains OPEN pending broader review/acceptance and dependency reconciliation. Playwright fixtures do not establish live Laravel/MySQL integration or Production persistence. No local test execution, merge, Production deployment, DNS/domain mutation or operational activation is claimed.


## Authoritative continuation — 2026-12-31

- Pushed baseline: `4e2d32d1da4d9693e1ad59e0453392537f95b293`; PR #110 remains OPEN/DRAFT/UNMERGED. Exact-head Docs #52853803641 PASS, Browser #52853803582 PASS, Web #52853803606 FAIL at dashboard effect lint; typecheck/build skipped.
- Detached candidate: `d3f11774b081063e713fcb88f1d38357f0b229aa`. It moves initial dashboard fetch state updates into deferred Promise continuations, adds request-version/unmount guards, and keeps explicit refresh/retry behavior. No lint suppression.
- Dependency candidate updates minimatch 11.0.12 → 11.0.31, nonrecursive-glob-match 1.1.0 → 1.1.14, brace-expansion 5.1.4 → 5.1.6; root minimatch 3.1.5 unchanged. A source regression test checks the lock entries.
- Candidate is not pushed and has no test result. JSON parsing/static dependency metadata review only. Do not close Issue #109 until exact-head CI, source review and acceptance pass.


## Candidate lockfile correction — 2026-12-31

A final readback found that the previous detached docs synchronization tree had retained the earlier brace-expansion 5.1.4 entry despite the prior lock-correction commit in its parent chain. This has now been corrected in the new detached candidate `d3f11774b081063e713fcb88f1d38357f0b229aa`: minimatch 11.0.31 requires `@isaacs/nonrecursive-glob-match@^1.1.14` and `brace-expansion@^5.1.6`; the lockfile now pins matcher 1.1.14 and brace-expansion 5.1.6 with matching registry integrity values. Root minimatch 3.1.5 remains unchanged. The regression test now asserts both exact versions and dependency ranges. JSON/static readback confirms the candidate tree; npm ci/audit and all CI remain NOT RUN.


## Authoritative exact-head validation — 2026-12-31

- Exact pushed branch and PR #110 head: `ded84461c3d0f2b1a645a56f995b93f4c7d13553`.
- Web Quality #52858085613: SUCCESS — `npm audit --audit-level=high` found 0 vulnerabilities; 66/66 source-level tests passed; ESLint passed; TypeScript passed; Next.js production build passed.
- Browser Quality #52858085596: SUCCESS — 108 Playwright tests across Chromium, Firefox and WebKit; 104 passed, 4 expected skips, 0 failed. Chromium axe WCAG 2.2 AA passed; Firefox/WebKit axe cases were expected skips.
- Documentation Quality #52858085565: SUCCESS — 7 Python documentation/policy tests passed; required-file, UTF-8 and local-link validation passed.
- Browser evidence artifact #18285182229 (`dama-gostar-browser-evidence`) is attached to this exact SHA. It contains 18 public screenshots (About, Blog, Contact, Home, Portfolio, Services at 1440/768/360 widths); no trace files or admin screenshots. The inspected Home, Services and Contact captures show coherent RTL responsive layout. Services intentionally remains in a prepared/pending-content state; proposed service content is not public until owner/client approval.
- Non-blocking maintenance warnings: Node 20 action deprecation notices, runtime/dependency deprecations (`punycode`, `url.parse()`) and one npm cache reservation race. None failed CI.
- PR #110 remains OPEN/DRAFT/UNMERGED; Sprint #94 remains OPEN/NOT ACCEPTED. #109 is not accepted without live Laravel/MySQL/Sanctum integration and persistence evidence. #111/#112 still require manual rendered/accessibility/content review and owner/client G4. No merge or deployment.
### Acceptance update
Exact-head frontend and repository CI are green, but Issue #109 remains OPEN / NOT ACCEPTED. The request list/detail/history behavior has automated browser coverage; API interception is not live Laravel/MySQL/Sanctum integration or persistence proof. Require source/API contract review, auth/role checks, conflict semantics, real backend integration and independent owner/client acceptance. PR #110 remains Draft/open/unmerged; Sprint #94 remains open/not accepted.


## Current authoritative checkpoint — 2026-12-31

- Current PR #110 branch head at this checkpoint: `64bdc37e8f1301f3529b98ca6ec07e568be6b132`.
- Exact-head GitHub Actions: Web Quality #52935681234 SUCCESS; Browser Quality #52935681247 SUCCESS; Documentation Quality #52935681237 SUCCESS. All three jobs were read back for this exact SHA.
- Backend PR #86 remains separate, Draft/open/unmerged. Its current head passed PHP 8.4/MySQL 8 and Documentation CI, but no committed `apps/api/composer.lock` exists and both CI jobs use `composer update`; deterministic locked installation is still a merge blocker.
- Live Laravel/MySQL/Sanctum integration, simultaneous idempotency/status concurrency, runtime/session security, owner-device review and manual G4 remain open. Mocked Playwright interception is not live integration evidence.
- PR #110 remains Draft/open/unmerged; Issue #109 and Sprint #94 remain open pending independent acceptance and integration evidence. No Staging activation or Production deployment.


## Superseding repository checkpoint — 2026-12-31

- Current PR #110 branch HEAD is `d519de170ab6c1bcd12a30c6b8b85631aa54b8d6`. This supersedes the earlier 64bd SHA recorded above.
- The 64bd SHA had all three exact-head workflows successful (Web #52935681234, Browser #52935681247, Docs #52935681237). The later documentation-only commits `3ab81cd4597e39f717c0a9d8d447fdbb3ddcf903` and `d519de170ab6c1bcd12a30c6b8b85631aa54b8d6` have no workflow runs returned at latest readback. Do not attribute the 64bd CI results to d519.
- #109 remains OPEN. Automated CI on 64bd is evidence for that SHA only; this newer documentation head has not yet been CI-validated. Manual acceptance and integration gates remain open.
- PR #110 remains OPEN / DRAFT / UNMERGED; Sprint #94 remains OPEN / NOT ACCEPTED. No Staging or Production activation.


## Exact-head CI completion — 2026-12-31

- Exact PR #110 head verified: `e3dec0e3a4218d63caec6c533aa62b7eb836426a`.
- GitHub Actions on this exact SHA completed successfully: Web Quality run `52941109639`, Browser Quality run `52941109790`, Documentation Quality run `52941109651`.
- Browser Quality completed the Chromium, Firefox and WebKit installation, then the browser/responsive/accessibility checks and evidence upload; all job steps completed successfully.
- Combined commit status API returned no legacy status contexts; the three completed workflow runs above are the CI evidence and must be cited as Actions runs, not as combined-status checks.
- Frontend/API source comparison confirms the current request UI calls `/api/v1/admin/service-requests`, detail/history/status endpoints, `/api/v1/admin/services`, `/api/v1/admin/dashboard`, and `/api/v1/auth/admin/login`; these match the routes declared in the backend candidate. This is static contract alignment only, not a live integration test.
- PR #110 remains OPEN/DRAFT/UNMERGED. Issue #109/#111 and Sprint #94 remain open/not accepted pending real Laravel/MySQL/Sanctum integration, manual visual/accessibility review and owner/client acceptance. No Staging or Production activation.

## Stale request-list response regression — 2027-01-01

Independent source review identified a concurrency gap in the admin request list: when a filter/history navigation starts a newer fetch while an earlier request is still pending, the older response could overwrite the newer result or clear its loading/error state. The dashboard and request-detail flows already guard stale responses, but the list did not.

The source and Playwright regression are implemented in detached commit `10f3179e97a1d96a0ce85724f86e039cc026c5d5`, based on PR #110 head `8fac79f9598d9cff0b2b4dfb9e2f05e515ebec63`. The change adds monotonically increasing request-version protection, ignores stale success/error/finally completions, invalidates pending work on unmount, and tests that an older response cannot replace a newer filtered result. No local test or CI result is claimed. This commit is unreferenced and unpushed; exact-head Web/Browser/Documentation CI and source review are still required.

### Candidate refinement — visible browser locator — 2027-01-01

Source review of the Playwright configuration found that all three projects use desktop device profiles. The regression initially scoped its assertions to the mobile-only list, which is hidden at the configured desktop viewport. Corrected the test to scope assertions to the visible `.admin-request-table` container. This is a test reliability correction, not a product behavior change. The new candidate head is recorded by GitHub; exact-head CI remains pending.
