# Admin Panel UX Specification — HM-SERVICE-001

**Version:** 1.0.0  
**Status:** Internal UX baseline; visual implementation pending  
**Date:** 2026-12-13  
**Phase:** 1

## 1. Product boundary

The Phase 1 admin panel serves exactly one administrator: Hossein Mahdavi. It is an operational workspace for incoming website service requests and owner-managed public content. It is not a CRM, technician dispatch system, appointment calendar, accounting tool, inventory system, or multi-tenant SaaS.

The admin interface must be visually consistent with the public Dama Gostar identity while prioritizing clarity, fast scanning, safe actions, and low training overhead. Persian RTL is mandatory. Desktop-first density must remain usable on tablets and mobile.

## 2. Route map

- `/admin/login` — administrator sign-in.
- `/admin` — dashboard overview.
- `/admin/requests` — service-request inbox.
- `/admin/requests/[id]` — request detail and status history.
- `/admin/services` — service catalogue management.
- `/admin/portfolio` — portfolio entry management.
- `/admin/blog` — blog/article list; `/admin/blog/new` — create; `/admin/blog/[id]/edit` — edit (canonical routes from the already-merged Admin UX Roadmap, PR #25).
- `/admin/settings` — general public business settings.

All routes except login require server-verified administrator authentication. Direct navigation to a protected route must not expose page data before authorization. Hiding navigation items is not authorization.

## 3. Shared application shell

### Desktop
- Persistent right-side navigation rail/sidebar with brand mark, primary route links, active-route state, and logout action.
- Compact top bar with page title/breadcrumb, current admin identity, and a visible route back to public website.
- Main content region with consistent max width, spacing scale, page heading, short explanatory subheading, and primary action aligned to the RTL reading order.
- Use a restrained neutral surface, deep green primary actions, muted green/ivory surfaces, and copper only for secondary emphasis. Avoid overusing cards or status colors.

### Tablet/mobile
- Sidebar collapses into an accessible navigation drawer/disclosure.
- Main content uses full width and single-column forms.
- Tables switch to stacked record summaries or deliberate horizontal overflow with clear affordance; never silently clip critical values.
- Touch targets should be comfortably sized; destructive actions must not sit adjacent to primary actions.

### Shared states
Every data-driven page must define loading, empty, error, permission-denied, and success states. Empty states explain the next action without inventing content. Mutations show pending state and prevent duplicate submission. Errors preserve safe user-entered form values where appropriate.

## 4. Login

- One identifier field (exact identifier policy to be finalized with backend), password field, show/hide password control, submit button, and generic error region.
- No public registration, role selector, remember-me checkbox unless session policy explicitly supports it, or hard-coded default credentials.
- Generic failure copy must not reveal whether the account exists.
- Rate-limit feedback must be clear without exposing security implementation details.
- Password reset/recovery is not promised until a secure owner-controlled process is implemented.
- Keyboard focus order, visible focus, labels, autocomplete attributes, and accessible error association are required.

## 5. Dashboard

The dashboard is a concise work queue, not an analytics product.

### Summary strip
- New requests count.
- Requests currently being reviewed.
- Requests awaiting customer follow-up.
- Recently completed requests.

Counts must derive from persisted request data and must link to the corresponding filtered inbox. Do not display fabricated totals, conversion rates, revenue, response-time metrics, or charts before reliable data exists.

### Work area
- Latest requests list with reference, customer name, phone, required selected service, city/area, received date, and current status. Generic/no-service requests are not supported.
- Primary CTA to open the request inbox.
- Empty state when no requests exist.
- No calendar, technician assignment, dispatch board, or revenue dashboard in Phase 1.

## 6. Service-request inbox

### Table/list columns
- Request reference (stable public-safe identifier; never expose raw sequential database IDs).
- Received date/time in local display format.
- Customer name.
- Phone number with click-to-call affordance.
- Required service type. Generic/no-service requests are not part of the Phase 1 PRD baseline.
- City and area.
- Status.
- Row action to open detail.

### Filters
- Status.
- Service type.
- Date range.
- Search by customer name or phone.
- Clear-all action and visible active-filter summary.

Search and pagination must be server-side, bounded, and preserve filters when moving between pages. Default sort is newest first. Empty results distinguish “no requests yet” from “no records match these filters”.

### Request detail
- Request reference and received timestamp.
- Customer contact block.
- Selected service (required; service must have been active and published at submission time).
- City, area, optional exact address.
- Customer description.
- Attachment preview/download only through authorized private access.
- Preferred contact time, if supplied.
- Current status and chronological status history.
- General mutable request-level admin notes and a separate freeform notes module are excluded from Phase 1. The only permitted note is optional, append-only and attached to one specific status-history event; it is immutable with that event and never customer-visible. Reintroducing general notes requires a formal owner-approved scope and data-model change.

Phone and address are personal data. Do not place them in public URLs, analytics events, or unnecessary logs.

## 7. Request status model

Canonical Phase 1 status vocabulary (from PRD §5; replaces the earlier five-state proposal):
- `new` — received and not yet reviewed.
- `reviewing` — administrator is reviewing the request.
- `contact_needed` — customer follow-up is needed.
- `in_progress` — accepted work is in progress.
- `completed` — agreed work is completed.
- `cancelled` — request will not proceed.

These six machine values are canonical across DB, API, admin controls, history and reporting. Do not use the former Contacted/Closed labels or add extra states. The allowed transition graph, terminal/reopen behavior, and final Persian display labels remain pending owner/client review and must be recorded before implementation. Status changes must be explicit, validated server-side, timestamped, and recorded in immutable or append-only status history with actor and previous/new values. The UI must confirm consequential transitions and prevent accidental double-submit. No appointment, technician, invoice, or work-order states are implied.

## 8. Content management

### Services
- List active/draft services, create/edit, preview, publish/unpublish.
- Fields: title, slug, category, short summary, full description, cover media, SEO title/description, publication state.
- Service categories and final service descriptions remain client-dependent.
- Prevent publishing incomplete or unapproved claims.

### Portfolio
- List entries with draft/published state, title, category, cover image, and updated date.
- Create/edit with title, slug, summary, full case description, approved images, alt text, and publication permissions/confirmation.
- No sample/fabricated work may be published. If no approved portfolio exists, the public page remains in a truthful empty state.

### Articles
- Public canonical routes remain `/blog` and `/blog/[slug]`; this admin module remains `/admin/blog`. API resource naming `articles` is a deliberate presentation/resource mapping, not a public `/articles` route.
- List articles with draft/published state, title, category, updated date.
- Editor fields: title, slug, excerpt, body, cover image, alt text, SEO metadata, publication state.
- Support preview before publication.
- Do not auto-generate factual service advice or publish placeholder editorial copy without review.

### General settings
- Business display name and approved logo.
- Primary phone and approved contact channels.
- Confirmed service areas and business hours.
- Public site description and social/contact links only when supplied and verified.
- SEO/social defaults.
- Changes to contact details should show preview and require explicit save confirmation.

## 9. Forms and destructive actions

- Inline field validation plus a concise error summary.
- Required/optional fields clearly distinguished.
- Save, cancel, and unsaved-changes behavior defined.
- Delete actions require confirmation and should prefer archive/unpublish where public history or references matter.
- Slug collisions return actionable validation.
- Upload controls show allowed formats, size limits, upload progress, and failure recovery. Exact limits must follow the approved security/API contract.

## 10. Accessibility and quality acceptance

- Semantic landmarks, page titles, heading hierarchy, labels, table headers, and status text.
- Full keyboard operation; visible focus; Escape closes dialogs/drawers and returns focus appropriately.
- Status never communicated by color alone.
- WCAG 2.2 AA contrast target; verify all text, focus, and controls.
- 200% zoom/reflow without loss of critical actions.
- Persian RTL, mixed LTR phone/date/identifier formatting, and screen-reader pronunciation reviewed.
- Responsive verification at 360, 390, 430, 768, 1024, 1280, and 1440 CSS pixels.
- Browser tests cover login boundary, protected-route redirect, filters, empty/error states, status transitions, content drafts, publish confirmation, and keyboard navigation.

## 11. Security and architecture constraints

- Laravel 13 + PHP 8.4 + MySQL 8 + Sanctum remain the approved backend direction.
- Next.js App Router/TypeScript remains the approved frontend direction.
- Server-side authorization on every admin API and protected page/data request.
- HttpOnly secure cookies in Production; CSRF and explicit CORS/origin configuration.
- Never store privileged session tokens in localStorage.
- Request attachments are private and authorized per record.
- Audit admin mutations without logging passwords, tokens, full cookies, or unnecessary personal data.
- No admin UI may pretend data is saved until the API confirms persistence.

## 12. Implementation sequence

1. Confirm backend auth contract, origins, session/CSRF, and admin bootstrap process.
2. Build shared admin shell, protected route boundary, and login states.
3. Build request inbox and detail against API contract, including status history.
4. Build services CRUD and preview.
5. Build portfolio and article CRUD with draft/publish lifecycle.
6. Build general settings.
7. Add browser, accessibility, security, and responsive coverage.
8. Validate Staging with client data and explicit acceptance before Production.

## 13. Out-of-scope guardrails

Do not add multi-user roles, customer accounts, technician scheduling, dispatch, appointment booking, work orders, finance, inventory, ecommerce, payments, automated SMS, WhatsApp/call ingestion, or AI automation to this Phase 1 admin panel.


## Brand palette supersession — 2026-12-13

The exploratory green/sage/ivory/copper admin palette previously described in this document is superseded and is not approved for implementation. Both public and admin experiences must use the canonical Dama Gostar identity defined in `docs/02-ux/BRAND-COLOR-IMPLEMENTATION.md`:

- Navy `#101923` for strong structural surfaces.
- Technical blue `#1768a8` for primary actions and navigation emphasis.
- Artwork orange `#f39a4a` for restrained accents only; do not use as small text or white-text button background.
- Accessible deep orange `#b85b16` for focus indicators and orange text on light surfaces.
- Silver `#aab9c5` for neutral borders and structural details.
- White / soft neutral `#ffffff` / `#f5f7f9` for readable working surfaces.

Admin density and workflow requirements remain unchanged. Apply semantic tokens, verify actual component-state contrast, and retain WCAG 2.2 AA as the acceptance target. No admin implementation is authorized until the authentication/session/CSRF/origin and API/database contracts in Issue #42 are approved and available on the integration base.


## Contract decision alignment — 2026-12-25

General mutable request-level `admin_notes` are excluded from Phase 1 as a resolved contract decision, not a pending approval. Only an optional append-only note attached to one specific status-history event is permitted. It is immutable with the event and never customer-visible. The detailed Requests wireframe was aligned to this rule in the same implementation branch.
