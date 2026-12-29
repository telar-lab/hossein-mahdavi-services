# Admin Notifications & SMS — Phase 1 UX Specification

**Project:** HM-SERVICE-001 — Dama Gostar Service Platform  
**Date:** 2026-12-27  
**Status:** Product UX baseline; visual design and implementation pending.  
**Related:** PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md; WIREFRAME-ADMIN-SETTINGS.md; WIREFRAME-ADMIN-REQUESTS.md; API Contract; Contract Test Matrix.

## 1. Purpose

Add operational visibility and safe controls for the Phase 1 transactional SMS subsystem. SMS is an automated delivery channel; the admin panel is the authoritative workflow and audit surface. This specification defines buttons, states, confirmation behavior and access boundaries. It does not expose provider secrets or provide arbitrary bulk messaging.

## 2. Navigation and information architecture

Place a **Notifications & SMS** section inside the existing **Admin → Settings** area. Do not add a separate top-level navigation item in Phase 1.

The section contains:
1. Overview / provider status
2. Event delivery rules
3. Template mapping
4. Verified internal recipients
5. Delivery history
6. Test tools

A notification timeline is also embedded in each request detail page, showing request-related events only.

## 3. Overview panel

Show:
- Provider: display the actual client-approved configured provider; show «انتخاب نشده» while none is selected. SMS.ir is only a preferred candidate, not an approved client selection.
- Connection status: Not configured / Sandbox connected / Production connected / Error / Paused.
- Sender line: masked or partially displayed; show activation status.
- Available balance and last checked time, only if provider API supports it.
- Pending queue count and oldest pending age.
- Delivery summary for a bounded period: submitted, delivered, failed, and spend if available.
- Last successful test time and current environment.

Actions:
- **Test connection** — checks server-side credentials, API reachability and safe read-only account/line capability; never sends a real customer message.
- **Send test SMS** — sends one selected approved template to a verified administrator-controlled number only. Require a confirmation dialog that shows the exact rendered message and expected segment count/cost if available.
- **Enable SMS sending** — disabled until provider credentials, sender line, approved templates and test-send prerequisites pass.
- **Pause all SMS** — immediate global circuit breaker; pending items remain queued and are not deleted.
- **Resume SMS** — requires confirmation and a visible backlog/estimated send count.
- **Refresh status** — reloads provider health, line, balance and queue state.

Credentials are provisioned through server environment/secrets management. There is no API-key text field in the browser UI.

## 4. Event delivery rules

Show each event with its audience, purpose, default state and approved template:
- Customer request accepted — enabled after provider activation.
- Customer contact needed — enabled.
- Customer work in progress — enabled.
- Customer completed — enabled.
- Customer cancelled — enabled.
- Internal new request — disabled until at least one internal recipient is verified.
- Internal delivery failure — dashboard alert first; SMS fallback disabled until a separate working operational destination is verified.

Each event row has:
- **Enable / Disable** switch.
- Template version and provider approval state.
- Preview button showing the exact Persian message with safe sample values.
- Last delivery result and count.

No event-level toggle can enable marketing, promotional campaigns or bulk messaging. The reviewing state is not customer-notifiable by default. No-op or rejected transitions never generate an SMS.

## 5. Template mapping

Show canonical event key, Persian template text, version, provider template ID and provider approval state. The canonical copy is source-controlled in the repository; provider-side template IDs are configuration.

Actions:
- **Copy template text** — copies the exact Persian template text and variable names.
- **Mark provider template mapped** — allowed only after the actual provider template ID is entered through protected server configuration or an approved non-secret mapping workflow.
- **Preview** — renders sample variables and displays the expected SMS segments.
- **Test this template** — only to a verified administrator-controlled destination.

A text edit creates a new template version and requires provider approval again. Do not allow arbitrary customer text to be injected into template variables.

## 6. Internal recipients

Show verified internal recipients in masked form, with role/label, verification state and enabled alert types.

Actions:
- **Add recipient** — accept a staff number, send a verification challenge, and activate it only after verification. Do not expose the recipient list publicly.
- **Disable recipient** — immediately stops future internal alerts; preserves audit history.
- **Send verification SMS** — rate-limited and audited.

Never use a customer phone number as an internal recipient by default. Never send full customer name, phone, address or description in internal alerts.

## 7. Delivery history

Paginated table columns:
- Created time
- Event
- Request reference
- Recipient (masked)
- Template/version
- Provider
- Status
- Attempt count
- Cost/segments, if available
- Last update

Filters: event, status, date range, request reference. Do not support full-number search by default.

Detail drawer shows attempt timeline, provider message ID, sanitized provider result, delivery status source (callback or report polling), and next retry time. Do not show raw provider responses, API keys, rendered message bodies containing PII or complete destination numbers to ordinary admin views.

Status labels:
- Pending: در صف
- Processing: در حال ارسال
- Submitted: پذیرفته‌شده توسط پنل
- Delivered: تحویل‌شده
- Retryable failure: ناموفق — تلاش مجدد
- Permanent failure: ناموفق نهایی
- Cancelled/suppressed: لغوشده / ارسال‌نشده

## 8. Request detail integration

Add an **Notifications** timeline section to each request detail:
- Request accepted SMS
- Status-change SMS events
- Current delivery status and attempt count
- Timestamp and template version

Actions:
- **Retry SMS** — shown only for retry-eligible failures; confirmation required; same logical notification key; actor and reason audited.
- **Send again** — shown only for an already submitted/delivered message when explicitly needed; separate warning and audit record. Never label this as Retry.
- No manual send action appears for invalid transitions, suppressed events or messages that are still pending/processing.

When an admin changes request status, the status mutation is saved first as one atomic status+history operation and the corresponding notification intent is added in the same transaction. The UI shows the customer-facing SMS preview before confirmation if the workflow allows preview without weakening atomicity; sending remains asynchronous. Do not offer a checkbox that silently suppresses required transactional notices per request. Event-level policy is controlled centrally in Settings.

## 9. Empty, error and paused states

- Not configured: explain that provider credentials and sender line must be provisioned server-side; keep sending disabled.
- Template pending/rejected: show the provider review reason if available; keep the related event disabled.
- Insufficient balance: show a clear warning and pause/disable sending according to provider response; do not loop retries.
- Provider unavailable: preserve outbox items, show queue age and failure category; request intake continues normally.
- SMS paused: show a persistent banner and Resume action for authorized admin.
- No history: explain that no notification has been sent yet; do not display fabricated metrics.
- Delivery unknown: distinguish unknown/awaiting report from failed or delivered.

## 10. Accessibility and safety

- Every switch/button has a visible label and accessible state.
- Destructive/financially consequential actions (pause/resume, resend, enable production) require confirmation and clear impact text.
- Keyboard focus order and focus-visible state are preserved.
- Never rely on color alone for delivery status.
- Mask phone numbers by default.
- All administrative actions are server-authorized, CSRF protected where cookie-authenticated, rate-limited and audited.
- Test-send, retry and resend actions are rate-limited to prevent cost abuse.
- No provider credentials are rendered in HTML, JavaScript, browser storage, logs or error output.

## 11. Acceptance criteria

- Admin can understand provider state, queue health and message outcomes without accessing the provider panel.
- Admin can test only approved templates to verified internal destinations.
- Admin can pause/resume SMS globally and configure approved event switches.
- Admin can map provider template IDs without exposing credentials.
- Admin can inspect request-specific notification history and retry only eligible failures.
- Admin cannot compose arbitrary bulk messages or use the system for marketing.
- SMS failure never blocks customer request intake or status lifecycle operations.
- All actions are accessible, authorized, rate-limited and auditable.
- The UI truthfully distinguishes submitted from delivered and shows no invented provider metrics.

## 12. Implementation boundary

This is a UX specification only. No admin screen, API, database migration, provider account, template or live SMS has been implemented or activated. The feature remains behind a global feature flag until provider, hosting, security and Staging gates are verified.
