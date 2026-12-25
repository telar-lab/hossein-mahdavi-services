# Admin Service Requests — UX Specification

**Project:** HM-SERVICE-001  
**Version:** 1.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Routes:** /admin/requests and /admin/requests/[id]  
**API candidates:** GET /api/v1/admin/service-requests; GET /api/v1/admin/service-requests/{id}; PATCH /api/v1/admin/service-requests/{id}/status

## 1. Purpose and scope

The Requests module is the primary operational workspace for the single administrator. It supports reviewing incoming requests, inspecting customer-provided information, contacting the customer outside the system, updating the request status, and reviewing the status history.

Phase 1 does not include customer accounts, technician assignment, appointments, work orders, invoices, payments, automated notifications, or full CRM.

## 2. Routes and navigation

| Route | Purpose |
|---|---|
| /admin/requests | Search, filter, sort, and browse requests |
| /admin/requests/[id] | Inspect one request and manage its status |

- Sidebar entry «درخواست‌ها» opens /admin/requests.
- Each request row/card opens its detail route.
- Breadcrumb: Dashboard → Requests; detail: Dashboard → Requests → Request reference.
- Dashboard recent-request links use the same detail route.
- Direct route access must be authorized server-side.
- Unknown or inaccessible request IDs return safe not-found behavior; do not reveal private record existence.

## 3. Requests list

### 3.1 Information hierarchy

1. Admin Shell and breadcrumb.
2. Page heading «درخواست‌های خدمات».
3. Search field (name/phone).
4. Filter controls: status, service, date range.
5. Result count and active-filter summary.
6. Requests table/list.
7. Bounded pagination.

Primary page action is not «Create Request» because public visitors submit requests through the website. Admin-created requests are not in Phase 1 scope.

### 3.2 Table columns

Use PRD-defined fields:
- Request reference/tracking code.
- Customer name.
- Phone.
- Service.
- City/area.
- Created date/time.
- Status.

Rules:
- Default sort: newest first by created_at.
- Do not display full address, description, attachments, or internal notes in the list.
- Reference is the stable non-guessable tracking code, not a sequential database primary key.
- Phone is private and visible only inside authenticated admin routes.
- Service label should remain understandable if the related service is later deactivated or archived.
- Status uses text plus semantic visual treatment; color alone is insufficient.
- Long names/service labels wrap or truncate with an accessible full value.
- No fake sample rows or placeholder counts.

### 3.3 Search

- Search by customer name or normalized phone, as required by PRD.
- Use one clearly labeled search input.
- Search behavior and query parameter naming must match the API contract.
- Trim leading/trailing whitespace and normalize phone input consistently with backend rules.
- Do not search arbitrary fields such as private notes or address unless separately approved.
- Search must be bounded and rate/abuse protected as appropriate.
- Provide a clear action to remove the query.
- If search is debounced, expose the update accessibly and avoid sending a request on every keystroke unnecessarily.

### 3.4 Filters

Required filters:
- Status.
- Service.
- Date range.

Rules:
- Status options use the approved values: New, Reviewing, Contact Needed, In Progress, Completed, Cancelled.
- Service options come from the service catalogue; historical requests remain visible even if a service is inactive.
- Date filter uses request creation date unless another field is explicitly approved.
- Provide «پاک کردن فیلترها».
- Active filters are visible and removable.
- Empty filter results show a helpful empty state and preserve the ability to reset.
- Query parameter names and multi-select/single-select semantics must be finalized in OpenAPI before implementation.
- Do not add filters for technician, payment, source campaign, or appointment; those data domains are out of scope.

### 3.5 Sorting and pagination

- Default sort is created_at descending.
- Only allowlisted sort fields are accepted.
- Pagination is bounded; current API proposal is default 10 and maximum 100 items per page.
- Preserve search and filters while moving between pages.
- Current page and previous/next controls are accessible.
- Invalid page values fail safely.
- Do not use infinite scroll as the only navigation method.
- Exact pagination query contract follows the API specification.

### 3.6 Responsive behavior

Desktop:
- Semantic data table with header cells and row actions.
- Search and filters appear in a compact toolbar; wrap when width is constrained.
- Keep primary fields visible without horizontal page overflow.

Tablet:
- Table may retain a controlled horizontal scroll region if all key columns remain accessible.
- Filters wrap into a second row.

Mobile:
- Transform each request into a stacked card/list item.
- Show reference, customer name, service, city/area, created time, and status.
- Phone may be shown as a protected action if useful, but detail remains the primary path.
- Keep filters accessible through a clearly labeled collapsible filter panel or sheet.
- Avoid tiny table columns or page-level horizontal scrolling.

## 4. Request detail

### 4.1 Page hierarchy

1. Admin Shell and breadcrumb.
2. Request reference and current status.
3. Primary actions: status update and optional phone contact.
4. Customer and request information.
5. Attachments (if present).
6. Status history (including an optional note attached to one status-change event).
7. Back to Requests.

### 4.2 Request information fields

| Field | Visibility | Notes |
|---|---|---|
| Tracking reference | Admin | Unique non-guessable reference |
| Customer full name | Admin | Submitted value |
| Phone | Admin | Normalized value for matching; formatted display |
| Service | Admin | Historical service title/label |
| City | Admin | Required |
| Area/neighborhood | Admin | Required |
| Exact address | Admin | Optional; private |
| Problem description | Admin | Optional; untrusted text |
| Preferred contact time/period | Admin | Optional; exact representation follows DB/API decision |
| Submitted date/time | Admin | Display in agreed local timezone |
| Current status | Admin | Controlled status value |
| Attachments | Admin | Private authorized access only |

Do not add customer email, payment, appointment, technician, invoice, or device fields unless separately scoped.

### 4.3 Customer contact actions

- Phone may be a tel: link on supported devices.
- Opening a dialer is an external action; it does not mark the request as contacted or create an audit event unless a separate explicit action is implemented.
- No WhatsApp action is shown unless the request record or verified business settings support a correct destination; do not guess a customer WhatsApp number.
- No automatic SMS, email, WhatsApp, or call tracking.
- If a contact action is later audited, the audit semantics must be explicitly defined and must not imply a call/message succeeded merely because an app opened.

### 4.4 Attachments

- Customer attachments are private.
- List only files attached to the selected request.
- Preview/download must go through an authenticated, authorized server endpoint.
- Never expose public storage paths or permanent unauthenticated URLs.
- Verify authorization for every file request, including direct URL access.
- Show safe file metadata (display name, type, size, upload date if available).
- Handle missing, invalid, expired, or inaccessible files with a safe message.
- Do not execute or inline untrusted file content.
- File type/size rules must match Security/API: proposed JPEG/PNG/WebP, 5 MB per image, max 3 images; final values depend on implementation approval and host limits.

### 4.5 Event-scoped status-history note

- General mutable `admin_notes` and a separate freeform notes module are excluded from Phase 1.
- The only permitted note is optional, append-only and attached to one specific status-history event; it is not a general request-level field.
- The note is visible only in that event's admin status-history entry and is never returned by public endpoints.
- Warn the administrator not to enter passwords, payment-card details, or unnecessary sensitive information.
- Save feedback appears only after server-confirmed persistence.
- The note is immutable with its event; it cannot be edited or deleted independently.
- Reintroducing general request notes requires a formal owner-approved scope and data-model change.

## 5. Status management

Approved statuses:
- New
- Reviewing
- Contact Needed
- In Progress
- Completed
- Cancelled

UX rules:
- Current status is always visible.
- Status update is a deliberate action, not an automatic side effect of opening a request or clicking a phone link.
- The status selector/action list must be driven by server-approved allowed transitions.
- Backend validates every transition; UI restrictions are not a security or business-rule control.
- On successful update, refresh current status and status history from the server.
- On failure, preserve the current server-confirmed status and show an actionable error.
- Require confirmation for transitions that the approved domain rules classify as terminal/destructive.
- Do not invent a transition graph in the frontend. The exact allowed-transition matrix is an open domain decision that must be recorded and tested before implementation.

## 6. Status history

Show a chronological history, newest first or oldest first consistently with the approved UI decision.

Each event may include:
- Previous status.
- New status.
- Actor (administrator/system).
- Timestamp.
- Optional note.

Rules:
- History is append-only/immutable from the admin UI.
- Status update and history insertion occur in one database transaction.
- Initial request creation inserts the initial New status history event atomically.
- Do not allow history edits/deletes in Phase 1.
- If an event has no actor or note, omit the empty label.
- Timestamps display in the agreed local timezone; stored timestamps remain consistent (UTC recommended).
- The history must not be visible publicly.

## 7. States and edge cases

### List states

| State | Expected behavior |
|---|---|
| Initial loading | Table/card skeletons with stable layout |
| Normal | Real requests and result count |
| Empty archive | Explain no requests have been submitted; no fake rows |
| Empty search/filter | Explain no matches; provide clear reset |
| API error | Safe message and retry; preserve valid filters |
| 401 | Clear local auth state and redirect to login |
| 403 | Safe access-denied state |
| Invalid page/filter | Normalize or return safe validation feedback |
| Large result set | Bounded pagination |
| Inactive related service | Show historical service label; do not hide the request |

### Detail states

| State | Expected behavior |
|---|---|
| Loading | Stable skeleton |
| Success | Authorized request fields and history |
| Unknown/inaccessible ID | Safe 404 |
| Missing optional address/description/time | Omit field row |
| No attachments | Omit gallery or show concise no-attachment label |
| Attachment denied/missing | Safe file error; no storage path disclosure |
| Status update pending | Disable duplicate submission and show progress |
| Status update rejected | Keep server-confirmed status and show error |
| Note save failure | Preserve unsaved text and show retry |
| 401/403 | Safe authentication/authorization behavior |
| Server error | Safe message; diagnostics only in protected logs |

## 8. Data/API dependencies

Align with:
- GET /api/v1/admin/service-requests
- GET /api/v1/admin/service-requests/{id}
- PATCH /api/v1/admin/service-requests/{id}/status
- GET /api/v1/admin/service-requests/{id}/history
- Approved private attachment delivery endpoint.
- Approved internal-note persistence behavior.

Request list query contract:
- Search by name/normalized phone.
- Status filter.
- Service filter.
- Created-date range.
- Allowlisted sort field/direction.
- Bounded pagination.

Security/data rules:
- Server-side authorization on every endpoint.
- No public caching of request/admin responses.
- Do not expose sequential primary keys as public tracking references.
- Do not return private attachments without authorization.
- Validate status transitions and write history atomically.
- Protect against IDOR/BOLA by checking request ownership/access on every object route.
- Avoid over-fetching private fields in the list response.
- Do not log full request payloads or unnecessary personal data.

## 9. Accessibility and RTL

Target WCAG 2.2 AA:
- Correct Persian RTL and logical CSS.
- Semantic table on desktop; semantic list/cards on mobile.
- Search and filters have persistent labels and keyboard support.
- Filter panel exposes expanded/collapsed state.
- Status controls have accessible names and text labels.
- Focus is visible and predictable after status updates/errors.
- Error and success feedback is announced to assistive technology.
- Phone/reference values use bidi isolation.
- Long names/addresses wrap safely.
- Touch targets, contrast, reduced motion, and 200% zoom/reflow are verified.

## 10. Acceptance criteria

1. List and detail routes match Sitemap and are protected.
2. List columns match PRD and omit unnecessary private fields.
3. Search by name/phone and filters by service/status/date are defined.
4. Sorting and bounded pagination preserve query state.
5. Mobile list is usable without page-level horizontal scrolling.
6. Detail displays all agreed request fields and omits absent optional fields.
7. Attachments are private and authorized server-side.
8. General request-level admin notes are absent; only the optional append-only event-scoped status-history note may be entered and it is never public.
9. Status updates are explicit, server-validated, and never triggered by viewing/calling.
10. Status history is immutable and status/history writes are atomic.
11. Transition rules are not guessed; an approved matrix is required before implementation.
12. Empty/loading/error/401/403/404 and file/status failures are defined.
13. No out-of-scope workflows or fabricated records are introduced.
14. Project Status, Document Transfer Register, and Admin UX Roadmap are updated in the same PR.
15. Documentation review is reported accurately; no application tests or deployments are claimed.

## 11. QA checklist

- [ ] Search by full/partial customer name.
- [ ] Search by normalized phone formats.
- [ ] Status, service, and date filters combine correctly.
- [ ] Sorting and pagination preserve active filters.
- [ ] Empty and error states do not show fake rows.
- [ ] Inactive service relation does not hide historical requests.
- [ ] Detail fields match submitted request values.
- [ ] Optional fields are omitted when absent.
- [ ] Private attachments reject unauthenticated and unauthorized access.
- [ ] Direct object ID tampering is rejected (IDOR/BOLA).
- [ ] Status transition matrix is enforced by backend.
- [ ] Status and history are persisted atomically.
- [ ] Opening phone dialer does not mutate status or claim contact success.
- [ ] The event-scoped status-history note never appears in public API/page responses and cannot be edited/deleted independently.
- [ ] 401/403/404 and attachment errors are safe.
- [ ] Desktop/tablet/mobile, RTL, keyboard, screen reader, contrast, and zoom/reflow reviewed.

## 12. Open decisions

| Decision | Status | Resolution |
|---|---|---|
| Allowed status-transition matrix | Open | Product/domain decision before implementation |

| Recent/list page size | API proposal default 10, max 100 | Confirm after query/performance review |
| Search matching semantics | Open | Define contains/prefix and normalization in OpenAPI |
| Date filter timezone boundaries | Open | Use local display timezone and UTC storage consistently |
| Attachment preview formats | Open | Limit to safe image formats and host capability |
| Status-change confirmation | Conditional | Apply to transitions classified as terminal by approved rules |
| General mutable admin notes | Excluded from Phase 1 | Only an optional append-only note attached to a specific status-history event is permitted; reintroduction requires owner-approved scope/data-model change |
| Audit logging for contact clicks | Not included | Separate privacy/product decision if required |


## Contract alignment correction — 2026-12-25

This wireframe's legacy request-level `admin_notes` field and separate Internal Notes section are superseded by the Phase 1 Contract Decision Register v1.3.2 and PR #67 exact-head Docs validation #51804402617. General mutable request notes are excluded from Phase 1. Only an optional append-only note attached to one specific status-history event is permitted. The note is immutable with that event and is never public. The Admin Panel UX Specification already reflects this rule; this correction brings the detailed Requests wireframe into alignment. No new client decision is required for general notes.
