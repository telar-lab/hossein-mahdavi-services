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
Rebased implementation candidate prepared on `feat/109-admin-request-detail-history-filters` at base `ab560fafe1388323aa84e9ec13f5f526ed609453`; current exact candidate HEAD is `81003db4c53596e19406b675be9520a4d1e06427`. It is not pushed, merged, deployed or released. Issue #111 remains open pending exact-head validation and review.
