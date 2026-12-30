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
