# Admin Services Management — UX Specification

**Project:** HM-SERVICE-001  
**Version:** 1.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Routes:** /admin/services, /admin/services/new, /admin/services/[id]/edit

## 1. Purpose and scope

Allow the single administrator to maintain the Phase 1 service catalogue used by the public Services pages, service-related CTAs, and service selection in the request form.

This module manages content and publication. It is not a booking, dispatch, scheduling, pricing, inventory, or technician-management system.

## 2. Service lifecycle and visibility

The data model has two independent concepts:
- Publication status: draft, published, archived.
- Operational activation: active or inactive.

Public visibility requires both:
- status = published
- is_active = true

Rules:
- Draft services are private.
- Archived services are not public.
- Inactive services are not public even if their status is published.
- Only active + published services may appear on public listing/detail pages and may be selected for new requests.
- Deactivating or archiving a service must not delete historical requests or portfolio relations.
- Do not cascade-delete requests, portfolio items, or status history because a service is deactivated.
- Re-activation/republication is an explicit administrator action.
- Do not infer publication from active state or active state from publication status.

## 3. Routes and navigation

| Route | Purpose |
|---|---|
| /admin/services | Browse/search/filter services |
| /admin/services/new | Create a service |
| /admin/services/[id]/edit | Edit an existing service |

- Sidebar entry «خدمات» opens the list.
- Create action: «افزودن خدمت».
- List row action: «ویرایش».
- Breadcrumbs: Dashboard → Services; create/edit pages include the service context.
- Direct access to edit routes must enforce server-side authorization.
- Unknown IDs return safe 404 behavior.

## 4. Services list

### 4.1 Table fields

- Service title.
- Category (if assigned).
- Publication status (Draft/Published/Archived).
- Activation state (Active/Inactive).
- Display order.
- Updated date/time.
- Row actions.

Rules:
- Status and activation are shown separately.
- Use text labels and semantic visual treatment; color alone is insufficient.
- Do not show fake views, leads, revenue, conversion rates, popularity, or performance scores.
- Archived/inactive items remain visible to the administrator with clear status.
- Do not show private request/customer data in this module.

### 4.2 Search, filters, and sorting

Search:
- Title and slug only.
- Trim whitespace and use safe server-side matching.
- No search across rich-text body by default.

Filters:
- Publication status.
- Active/inactive.
- Category, if categories exist.

Sorting:
- Display order.
- Updated date.
- Title, if useful.
- Only allowlisted sort fields.

Pagination:
- Bounded and consistent with the shared API pagination contract.
- Preserve search/filter/sort state across pages.
- Empty result state provides a clear reset action.

### 4.3 List actions

- Add service.
- Edit service.
- Toggle active/inactive with confirmation and clear consequences.
- Publish/unpublish/archive only through explicit actions with server confirmation.
- Do not provide destructive hard-delete as the normal workflow.
- If deletion is later approved, use soft deletion, impact checks, and a recovery policy; do not delete records with historical references.

## 5. Create/edit form

### 5.1 Fields

| Field | Required for save | Required for public publish | Notes |
|---|---|---|---|
| Title | Yes | Yes | Public display title |
| Slug | Yes | Yes | Unique, URL-safe |
| Category | No | No | Select existing active category if available |
| Summary | No | Yes | Used in listing cards/SEO fallback |
| Description/content | Yes | Yes | Main service detail content |
| Featured image | No | No by default | Real approved media only |
| Publication status | Yes/default Draft | Published | Draft/Published/Archived |
| Active state | Yes/default Inactive for new draft | Active | Independent from publication |
| Display order | Default assigned | Optional | Non-negative integer or agreed ordering value |
| SEO title | No | Optional | Fallback to title |
| SEO description | No | Optional | Fallback to summary when appropriate |

The exact save/publish validation contract must be aligned with the backend. The UX should prevent accidental publication of incomplete content.

### 5.2 Form layout

Desktop:
- Main content column for title, slug, summary, and description.
- Supporting panel for category, featured image, publication status, active state, display order, and SEO.
- Sticky save/publish action area only if it does not obscure content.

Mobile:
- Single-column form.
- Group fields into clear sections.
- Save/publish controls remain reachable and do not cover fields or browser controls.
- Avoid multi-column field layouts on narrow screens.

### 5.3 Slug behavior

- Generate a suggested slug from the title where appropriate.
- Administrator can edit the slug before publication.
- Validate uniqueness server-side.
- Show a clear conflict message and preserve other form data.
- Do not assume a particular transliteration rule; allowed characters, Persian/Latin support, normalization, and URL encoding must be finalized in API/SEO design.
- After publication, slug changes require a redirect from the old public path.
- Prevent redirect loops and chains.
- Do not change a published slug silently while saving unrelated content.

### 5.4 Category behavior

- Select from existing categories only.
- Do not create a category management interface inside this screen unless separately scoped.
- If no categories exist or none are active, hide/disable category selection with a clear optional state.
- A service can exist without a category if the data contract allows it.
- Public filters/navigation must not expose empty or inactive categories.

### 5.5 Description editor and content integrity

- Use the approved rich-text/editor format only after architecture and security decisions.
- Plain text is safe by default; rich text must be sanitized using a strict allowlist.
- Do not allow arbitrary scripts, unsafe embeds, inline event handlers, or untrusted iframes.
- Provide semantic heading, paragraph, list, link, and image controls supported by the final editor.
- Do not add pricing tables, booking widgets, or unsupported interactive content.
- Public copy must be accurate and approved by the business owner.

### 5.6 Featured image/media

- Use the approved secure media flow.
- Validate file signature/content, MIME, extension, size, and processing result.
- Generate safe stored filenames; do not trust original names or client MIME.
- Provide alt text for informative images.
- Show preview only after upload/persistence is confirmed.
- Replace/remove actions require confirmation when they affect a published page.
- Public service media may be served publicly after approval; admin-only drafts remain private.
- Do not upload unlicensed stock or fabricated project images as business evidence.

## 6. Save, publish, and activation behavior

- New service starts as Draft and Inactive by default.
- «ذخیره پیش‌نویس» persists draft content and keeps it private.
- «انتشار» validates required public content, persists it, and only then exposes it when active.
- Publishing and activating are separate actions if the product model keeps these states independent.
- A service can be Published but Inactive; it remains hidden publicly.
- A service can be Draft and Inactive; it remains private.
- Archiving removes it from public visibility regardless of active flag.
- Success feedback appears only after server-confirmed persistence.
- Failed save/publish preserves entered values and shows actionable errors.
- Warn before leaving if there are unsaved changes.
- No public preview is assumed. If preview is added, it must be authenticated, noindex, uncached publicly, and must not expose drafts through public APIs.

## 7. Historical relations and request behavior

- A service may be referenced by historical service requests and portfolio projects.
- Deactivation/archive must not break request details or historical status history.
- Inactive/archived services are not selectable for new requests.
- Historical requests should continue to show a meaningful service label.
- Database design must decide whether to snapshot the service title at request submission or display the current related title. Do not silently assume one behavior.
- Portfolio pages may omit an inactive related service link while retaining the portfolio record.
- Service deletion must not cascade into requests or portfolio projects.

## 8. States and edge cases

| State | Expected behavior |
|---|---|
| List loading | Skeleton rows/cards |
| List empty | Explain no services exist and provide Add Service action |
| Filter/search empty | Explain no matches and provide reset |
| List error | Safe message and retry |
| Create/edit loading | Stable form skeleton if data is async |
| Validation error | Field-level Persian feedback; preserve input |
| Slug conflict | Clear uniqueness error; preserve other fields |
| Upload pending/failure | Show progress/error; do not show false success |
| Save pending | Prevent duplicate submission |
| Save success | Confirm server persistence and show updated status |
| Publish blocked | Explain missing required fields |
| Publish failure | Keep service private; show safe error |
| Toggle active pending | Prevent duplicate action |
| 401/403 | Shared admin auth/permission behavior |
| Unknown ID | Safe 404 |
| Related category inactive | Do not offer it for new assignment; preserve existing record safely |

## 9. SEO and public rendering dependencies

- Only active + published services appear in public listing, detail routes, sitemap, related service modules, and request-form options.
- Draft, archived, inactive, or deleted service slugs return the agreed safe not-found behavior.
- Title, summary, SEO title/description, canonical, Open Graph, and structured data must match visible content.
- Slug changes require permanent redirect behavior where appropriate.
- No ratings, reviews, guarantees, credentials, service areas, or pricing structured data may be fabricated.
- Public pages must render crawlable HTML using the final verified rendering architecture.
- Cache revalidation is required after publish, unpublish, activation changes, edit, media replacement, and slug changes.

## 10. API, database, and security dependencies

Reconcile with:
- Service and Service Category entities.
- CRUD endpoints for services.
- Publication status and is_active behavior.
- Slug uniqueness and redirects.
- Category assignment and category activation.
- Secure media upload and removal.
- SEO metadata persistence.
- Cache invalidation/revalidation.
- Server-side authorization on every mutation.
- CSRF/CORS/session policy for cookie-authenticated admin operations.
- Rich-text sanitization and safe output rendering.
- Historical request and portfolio relation preservation.

Potential API behavior:
- GET /api/v1/admin/services
- POST /api/v1/admin/services
- GET /api/v1/admin/services/{id}
- PUT/PATCH /api/v1/admin/services/{id}
- POST/PATCH publication/activation actions according to final API design.

The exact endpoint set and transition semantics must be defined in OpenAPI before implementation. Do not create migrations or endpoints solely from this UX document.

## 11. Accessibility and RTL

Target WCAG 2.2 AA:
- Correct Persian RTL and logical CSS.
- Persistent labels for all fields.
- Keyboard access for editor controls, image upload, status actions, and dialogs.
- Visible focus and sufficient contrast.
- Error summary and field errors announced to assistive technology.
- Status and active state use text, not color alone.
- Long Persian titles and mixed-script slugs wrap safely.
- Touch targets meet Design System guidance.
- Respect reduced motion.
- Verify at 200% zoom and narrow mobile widths.

## 12. Acceptance criteria

1. List/create/edit routes match Sitemap and are protected.
2. List supports search, filters, sorting, and bounded pagination.
3. Publication status and active/inactive state are independent.
4. Only active + published services are publicly visible and selectable for new requests.
5. Draft/archived/inactive services remain hidden from public APIs and sitemap.
6. Form fields and validation match PRD/Database/API contracts.
7. Slug uniqueness is enforced server-side and published slug changes preserve redirects.
8. Rich text and uploads follow approved security rules.
9. Deactivation/archive does not delete or break historical requests/portfolio relations.
10. No hard-delete workflow is introduced by default.
11. Loading, empty, error, validation, slug-conflict, upload, publish, and permission states are defined.
12. SEO metadata and cache revalidation behavior are explicit.
13. No prices, bookings, technician workflows, or unverified claims are added.
14. Project Status, Document Transfer Register, and Admin UX Roadmap are updated in the same PR.
15. Documentation review is reported accurately; no application tests or deployments are claimed.

## 13. QA checklist

- [ ] Search by service title and slug.
- [ ] Status/active/category filters combine correctly.
- [ ] Sort and pagination preserve filters.
- [ ] Draft and inactive records remain private.
- [ ] Published but inactive record remains hidden publicly.
- [ ] Archived record remains hidden regardless of active flag.
- [ ] Only active + published service appears in public request-form options.
- [ ] Slug conflict is handled without losing other form data.
- [ ] Published slug change creates a safe redirect.
- [ ] Rich text sanitization prevents scripts/unsafe embeds.
- [ ] Upload validation rejects malformed/oversized/unapproved files.
- [ ] Media preview/replace/remove behavior is safe.
- [ ] Deactivation preserves historical request/portfolio relations.
- [ ] Publish/save success is shown only after server persistence.
- [ ] 401/403/404 and API errors are safe.
- [ ] Desktop/tablet/mobile, RTL, keyboard, screen reader, contrast, and zoom/reflow reviewed.

## 14. Open decisions

| Decision | Status | Resolution |
|---|---|---|
| Required summary/description for publication | Proposed above | Confirm in PRD/API contract |
| Slug character set and transliteration | Open | Define normalization and URL policy |
| Category management | Not included in this screen | Separate admin design only if scope requires |
| Rich-text editor format | Open | Architecture/security decision |
| Media storage and image processing | Open | Hosting/security verification |
| Public preview | Not assumed | Add only with secure authenticated preview |
| Service title snapshot for historical requests | Open | Database/domain decision |
| Status transition to Archived | Open | Define API/domain rules |
| Hard delete | Not baseline | Prefer archive/deactivate; separate approval if required |


## 15. OpenAPI contract reconciliation — 2026-12-27

The Phase 1 service module is represented by these machine-readable operations:
- GET/POST /api/v1/admin/services; GET/PATCH /api/v1/admin/services/{id}.
- POST /api/v1/admin/services/{id}/publish, /unpublish and /archive.
- PATCH /api/v1/admin/services/{id}/activation.
- GET /api/v1/admin/service-categories.
- Public reads: GET /api/v1/services, /api/v1/services/{slug} and /api/v1/service-categories.

The API uses the exact admin allowlist: title, slug, optional category, nullable summary, description, optional featured media, display order and SEO fields. Server-owned status, is_active, IDs and timestamps are not writable through the general content form. New services are draft and inactive. Publication and activation remain separate; only published AND active services are public/selectable. List search is title/slug only; full rich-text content is not searched. Unknown query keys are rejected.

Rich text is a string at the wire boundary but must be server-sanitized against the strict semantic allowlist recorded in the API Field Contract Register. No scripts, inline event handlers, unsafe protocols, arbitrary iframes/embeds or raw untrusted HTML. Slug uniqueness is enforced server-side; changing a published slug persists a redirect atomically with the resource update. The redirect resolver is a Next.js server-layer behavior, not a standalone admin CRUD screen.

No hard-delete flow, category CRUD screen, fake analytics or fabricated service content is introduced. This is contract alignment; runtime API, sanitizer, redirect transaction and UI implementation remain separate work.