# Issue #111 — Admin Dashboard Phase 1 wireframe conformance

**Project:** HM-SERVICE-001 — Dama Gostar  
**Date:** 2026-12-30  
**Parent:** [Issue #94 — Local-first public site and admin UI inspection sprint](https://github.com/telar-lab/hossein-mahdavi-services/issues/94)  
**Issue:** [#111 — Align dashboard with Phase 1 dashboard wireframe](https://github.com/telar-lab/hossein-mahdavi-services/issues/111)

## Requirement and source
The authoritative dashboard source is `docs/02-ux/WIREFRAME-ADMIN-DASHBOARD.md`, aligned with the PRD and the current `GET /api/v1/admin/dashboard` candidate DTO.

## Implemented candidate scope
- Display all five PRD KPI values: total, new, reviewing, in-progress and completed.
- Link total to the unfiltered request list and status KPIs to canonical `status` query values already parsed by `/admin/requests`.
- Link each recent request reference to its protected detail route.
- Render Persian status labels and format dates in the Asia/Tehran display timezone.
- Preserve zero values; render an em dash for missing numeric fields and a neutral fallback for unknown status values.
- Add a mobile card layout, a desktop table, a useful empty state, loading placeholders and an explicit retry path.
- Keep the existing API DTO boundary; do not add phone, city, area, address, description or other fields not present in the dashboard response.

## Security and scope
No API, database, authentication, session, privacy, caching, backend or media changes. No charts, revenue, analytics, forecasts or fabricated values. All dashboard data remains behind the existing protected admin route and comes from the API response.

## Validation
- Playwright coverage added for KPI destinations, request-detail link, empty/zero state, mobile overflow and API retry recovery.
- **Not run in this detached candidate:** project policy requires authoritative GitHub-hosted CI on the exact pushed SHA. No local runner or self-hosted execution was used.
- Web, Browser and Documentation Quality remain **PENDING** until the exact candidate is pushed with owner approval and hosted workflows complete.
- Manual visual QA, 200% zoom, assistive-technology review and client/owner G4 acceptance remain separate gates.

## Status
Rebased implementation candidate prepared on `feat/109-admin-request-detail-history-filters` at base `ab560fafe1388323aa84e9ec13f5f526ed609453`; current exact candidate HEAD is `8d935a241a273e4e076fe4a454249470dfee322d`. It is not pushed, merged, deployed or released. Issue #111 remains open pending exact-head validation and review.


## Authoritative continuation — 2026-12-31

- Current pushed baseline: `4e2d32d1da4d9693e1ad59e0453392537f95b293`. Docs #52853803641 PASS; Browser #52853803582 PASS; Web #52853803606 FAIL at `react-hooks/set-state-in-effect` in dashboard initial-load effect; TypeScript/build skipped.
- Detached candidate `d3f11774b081063e713fcb88f1d38357f0b229aa` contains the dashboard async-effect correction, stale-response guards, dependency lock remediation and a dependency regression assertion. It is not pushed or CI-verified.
- Dependency target: minimatch 11.0.31, nonrecursive matcher 1.1.14, brace-expansion 5.1.6; unaffected root minimatch 3.1.5 unchanged.
- Issue #111 remains OPEN. Exact-head Web/Browser/Docs, manual rendered review, 200% zoom, assistive-technology and client/owner G4 acceptance remain required.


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
The dashboard lint correction and browser regression coverage are now validated by exact-head CI. Issue #111 remains OPEN / NOT ACCEPTED. Playwright coverage does not replace manual rendered review, 200% zoom, keyboard/screen-reader inspection, or owner/client G4. The artifact includes public screenshots only; admin dashboard screenshots are not included. Keep PR #110 Draft and Sprint #94 open.


## Current authoritative checkpoint — 2026-12-31

- Current PR #110 branch head at this checkpoint: `64bdc37e8f1301f3529b98ca6ec07e568be6b132`.
- Exact-head GitHub Actions: Web Quality #52935681234 SUCCESS; Browser Quality #52935681247 SUCCESS; Documentation Quality #52935681237 SUCCESS. All three jobs were read back for this exact SHA.
- Automated success does not replace rendered manual review, 200% zoom, keyboard/screen-reader review, owner-device reproduction or owner/client G4.
- PR #110 remains Draft/open/unmerged; Issue #111 and Sprint #94 remain open. No Staging activation or Production deployment.


## Superseding repository checkpoint — 2026-12-31

- Current PR #110 branch HEAD is `d519de170ab6c1bcd12a30c6b8b85631aa54b8d6`. This supersedes the earlier 64bd SHA recorded above.
- The 64bd SHA had all three exact-head workflows successful (Web #52935681234, Browser #52935681247, Docs #52935681237). The later documentation-only commits `3ab81cd4597e39f717c0a9d8d447fdbb3ddcf903` and `d519de170ab6c1bcd12a30c6b8b85631aa54b8d6` have no workflow runs returned at latest readback. Do not attribute the 64bd CI results to d519.
- #111 remains OPEN. Automated CI on 64bd is evidence for that SHA only; this newer documentation head has not yet been CI-validated. Manual acceptance and integration gates remain open.
- PR #110 remains OPEN / DRAFT / UNMERGED; Sprint #94 remains OPEN / NOT ACCEPTED. No Staging or Production activation.


## Exact-head CI completion — 2026-12-31

- Exact PR #110 head verified: `e3dec0e3a4218d63caec6c533aa62b7eb836426a`.
- Web Quality `52941109639`, Browser Quality `52941109790`, and Documentation Quality `52941109651` all completed successfully on this exact SHA.
- Browser Quality's browser/responsive/accessibility test step and evidence upload completed successfully across the configured browser matrix.
- The current frontend calls `/api/v1/admin/dashboard` and links to the request list/detail routes; the request list page calls the backend's `/admin/service-requests` and `/admin/services` routes. Static comparison against `apps/api/routes/api.php` confirms route path/method alignment for these Phase 1 screens and admin login. No live Laravel/MySQL/Sanctum integration is implied.
- PR #110 remains OPEN/DRAFT/UNMERGED. Issue #111 and Sprint #94 remain open/not accepted pending manual rendered review, 200% zoom, keyboard/screen-reader review, real backend integration and owner/client G4. No Staging or Production activation.
