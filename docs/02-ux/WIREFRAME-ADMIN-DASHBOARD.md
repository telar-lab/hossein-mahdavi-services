# Admin Dashboard — UX Specification

**Project:** HM-SERVICE-001  
**Version:** 1.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Route:** /admin  
**API candidate:** GET /api/v1/admin/dashboard

## 1. Purpose

Give the administrator a concise, accurate operational overview of incoming service requests and direct access to the next task.

The dashboard is not an analytics or financial product. It must show only real values derived from the database.

## 2. Dashboard information architecture

1. Shared Admin Shell.
2. Page heading «داشبورد».
3. Request summary cards.
4. Recent service requests.
5. Quick links to request management and content modules only where useful.

No charts, forecasts, revenue, conversion rates, technician metrics, inventory, customer lifetime value, or fabricated sample data are included.

## 3. Request summary cards

PRD-defined metrics:
- Total requests.
- New requests.
- Reviewing requests.
- In-progress requests.
- Completed requests.

Rules:
- Values come from real persisted requests.
- Counts use the exact approved status mapping.
- Cancelled and Contact Needed counts are not added as new KPI cards unless separately approved; they may appear in request filters/list.
- Each card has a clear label and a link/filter destination in the Requests module where supported.
- Do not use percentage change, trend arrows, or comparisons without a defined time period and reliable baseline.
- Zero is a valid real value; do not replace it with sample numbers.
- If the API cannot provide a metric, show a safe unavailable state rather than a guessed value.

## 4. Recent requests

Show a compact list/table of the latest requests, sorted newest first.

Fields match PRD:
- Request reference/tracking code.
- Customer name.
- Phone.
- Service.
- City/area.
- Created time.
- Status.

Rules:
- Use only real persisted requests.
- Show a bounded recent subset; count/page size is an API/product decision.
- The row/card links to the request detail route.
- Do not display full address, problem description, attachment thumbnails, or internal notes on the dashboard.
- Phone is private admin data; never render it outside protected admin context.
- Status uses text label plus semantic visual treatment; color alone is insufficient.
- Unknown/deactivated service relation should display a safe fallback label without breaking the request record.
- Date/time formatting follows the agreed Asia/Tehran display convention while storing timestamps consistently.

## 5. Desktop layout

- Heading and concise context line.
- KPI cards in one row when width allows; wrap to two rows at narrower widths.
- Recent requests table beneath the cards.
- Primary «مشاهده همه درخواست‌ها» action links to /admin/requests.
- Optional quick links to Services, Portfolio, and Blog may appear as small text links, not competing KPI cards.
- Avoid decorative charts or large hero banners.

## 6. Mobile and tablet

- KPI cards use a two-column grid where each card remains readable; one column on narrow devices if necessary.
- Recent requests transform into stacked cards showing reference, customer, service, area, date, and status.
- Phone number may be available in detail view; do not crowd the summary card.
- Actions remain visible and keyboard/touch accessible.
- No fixed horizontal table that forces page-level overflow.

## 7. States and edge cases

| State | Expected behavior |
|---|---|
| Initial loading | KPI and recent-request skeletons with reserved dimensions |
| Normal | Real counts and recent requests |
| No requests | Zero counts plus helpful empty state and link to request management; no sample rows |
| Requests exist, no recent subset returned | Show safe empty list state |
| Partial API failure | Preserve available sections and identify unavailable section without fake values |
| Full API failure | Safe error message and retry action |
| Unauthorized (401) | Redirect to login and clear local auth state |
| Forbidden (403) | Safe permission message |
| Unknown status | Display a neutral fallback label and log a diagnostic event |
| Large counts | Locale-aware number formatting; no clipping |
| Long customer/service names | Wrap or truncate with accessible full text; preserve layout |

## 8. Data and API contract

Candidate endpoint: GET /api/v1/admin/dashboard.

Expected response data, subject to OpenAPI:
- Counts for total, new, reviewing, in_progress, completed.
- Recent requests array with only fields needed by dashboard.
- Optional generated_at timestamp for freshness.

Requirements:
- Counts and recent list should be consistent with a defined query snapshot where practical.
- Use server-side authorization.
- Private admin responses must use no-store/private caching rules.
- Do not return request attachments, full address, problem description, admin notes, or unrelated personal data.
- Pagination/limit for recent list must be bounded.
- Database indexes should support status and created_at queries.
- Avoid N+1 queries for service names.
- Time values stored consistently and converted for display.

## 9. Accessibility and RTL

- One page H1.
- KPI cards are semantic summaries; links have descriptive names.
- Recent request list uses semantic table on desktop or list/card semantics on mobile.
- Status labels include text.
- Keyboard navigation and visible focus.
- Screen-reader names for links and actions.
- Correct Persian RTL and bidi handling for phone numbers/reference codes.
- Sufficient contrast and reduced-motion support.
- Reflow at 200% zoom without page-level horizontal overflow.

## 10. Acceptance criteria

1. Dashboard route is protected by the shared admin shell.
2. KPI cards display only real PRD-defined request counts.
3. Recent requests are sorted newest first and show only approved fields.
4. Each recent request opens its protected detail route.
5. Empty state uses real zero counts and no fake rows.
6. Partial/full API errors do not display fabricated data.
7. Unauthorized and forbidden states are handled safely.
8. Private request data is not publicly cached or overexposed.
9. Desktop/tablet/mobile layouts are responsive and accessible.
10. Persian RTL, mixed-script reference/phone, keyboard, focus, contrast, and screen-reader behavior are testable.
11. No charts, revenue, analytics, forecasts, or out-of-scope metrics are added.
12. API and DB dependencies are reconciled before implementation.

## 11. QA checklist

- [ ] Each KPI matches an independent database query/test fixture.
- [ ] Zero and large counts render correctly.
- [ ] Recent requests sort newest first.
- [ ] Customer name, phone, service, area, reference, date, and status are correct.
- [ ] Full address, notes, descriptions, and attachment data are not included.
- [ ] Unknown/inactive service relation does not break dashboard.
- [ ] Empty, partial error, full error, 401, and 403 states reviewed.
- [ ] Mobile cards and desktop table/list are usable.
- [ ] RTL, mixed-script data, focus, keyboard, contrast, and screen reader reviewed.
- [ ] Private cache headers and server authorization verified.

## 12. Open decisions

| Decision | Status | Resolution |
|---|---|---|
| Recent request count | Open | Choose bounded limit based on usability/performance |
| Dashboard refresh | No auto-refresh by default | Manual refresh or navigation refresh initially |
| Generated-at display | Optional | Add if API can provide reliable freshness |
| KPI filter destinations | Candidate | Confirm with Requests list filter contract |
| Timezone formatting | Asia/Tehran display candidate | Align API timestamps and frontend locale handling |
