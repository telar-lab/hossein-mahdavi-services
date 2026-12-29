# Admin Portfolio Management — UX Specification

**Project:** HM-SERVICE-001  
**Version:** 1.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Routes:** /admin/portfolio, /admin/portfolio/new, /admin/portfolio/[id]/edit

## 1. Purpose and scope

Allow the administrator to create and maintain real, approved portfolio projects that appear on the public Portfolio Listing and Detail pages defined in Stage 10.4.

The module manages project descriptions, media, optional service relations, publication, and display order. It is not a project-management, contract, invoicing, or customer portal.

## 2. Content integrity and publication

Only projects that are:
- Published.
- Not soft-deleted.
- Approved for public display by the business owner.
- Supported by real content and permitted media.

may appear publicly.

Do not fabricate or infer:
- Customer/client names or logos.
- Project dates or locations.
- Equipment brands/models.
- Scope, methods, outcomes, performance improvements, or metrics.
- Credentials, warranties, or customer testimonials.
- Before/after claims or project photographs.

If there are no approved projects, the public portfolio uses the empty state defined in Stage 10.4. Do not seed fake projects for visual completeness.

## 3. Routes and navigation

| Route | Purpose |
|---|---|
| /admin/portfolio | Browse/search/filter portfolio projects |
| /admin/portfolio/new | Create a project |
| /admin/portfolio/[id]/edit | Edit an existing project |

- Sidebar entry «نمونه‌کارها» opens the list.
- Create action: «افزودن نمونه‌کار».
- Row/card action: «ویرایش».
- Breadcrumbs: Dashboard → Portfolio; create/edit pages include the project context.
- All routes and APIs require server-side admin authorization.
- Unknown/inaccessible IDs return safe 404 behavior.

## 4. Portfolio list

### 4.1 Table fields

- Project title.
- Related service, if any.
- Publication status (Draft/Published/Archived).
- Featured image thumbnail, if available.
- Display order.
- Updated date/time.
- Row actions.

Rules:
- Show draft/published/archived state as text plus semantic visual treatment.
- Do not display fake view counts, leads, ratings, project values, or engagement.
- Draft and archived items remain visible to the administrator.
- Do not expose private customer details in the list.

### 4.2 Search, filters, sorting

Search:
- Project title and slug.
- Do not search full description or internal data by default.

Filters:
- Publication status.
- Related service, if the service relation exists.

Sorting:
- Display order.
- Updated date.
- Project date only when present and meaningful.
- Only allowlisted fields.

Pagination:
- Bounded and consistent with the shared API pagination contract.
- Preserve filters and search between pages.
- Empty result state provides a clear reset action.

### 4.3 List actions

- Add project.
- Edit project.
- Publish/unpublish/archive through explicit server-confirmed actions.
- Reorder through display order, with validation and clear save feedback.
- Soft-delete only through a deliberate confirmation and only if approved by retention/relationship policy.
- No hard-delete action for projects/media that have historical references.

## 5. Create/edit form

### 5.1 Fields

| Field | Required for save | Required for public publish | Notes |
|---|---|---|---|
| Title | Yes | Yes | Accurate project title |
| Slug | Yes | Yes | Unique, URL-safe |
| Summary | Optional for draft | Yes | Public card summary |
| Description | Yes for publish | Yes | Accurate project narrative |
| Related service | No | No | Select valid service; relation is optional |
| Project date | No | No | Only if verified and approved |
| Location | Not assumed in current DB | Not assumed | Any schema addition requires approval |
| Customer/client name | Not assumed | Not assumed | Only with explicit permission and data-model approval |
| Featured image | Optional for draft | Normally required by Stage 10.4 | Text-only publication requires explicit owner approval |
| Gallery images | No | No | Ordered additional approved media |
| Alt text | Required for informative media | Required for informative media | Accurate visible description |
| Caption | No | No | Only when supplied/approved |
| Publication status | Yes/default Draft | Published | Draft/Published/Archived |
| Display order | Default assigned | Optional | Controlled ordering |
| SEO title | No | Optional | Fallback to title |
| SEO description | No | Optional | Fallback to summary |

The current Database Design includes project title, slug, summary, description, optional service, featured media, project date, status, display order, SEO fields, and portfolio_images with alt text/caption/display order. Any new location/customer-name field requires a formal schema decision.

### 5.2 Form layout

Desktop:
- Main column: title, slug, summary, description.
- Supporting panel: related service, project date (if approved), publication status, display order, SEO.
- Media workspace: featured image and ordered gallery.
- Keep publication controls visible but never let them obscure unsaved content.

Mobile:
- Single-column flow.
- Media selection and ordering use touch-friendly controls.
- Save/publish controls remain reachable without covering fields.
- Avoid multi-column forms at narrow widths.

### 5.3 Slug behavior

- Suggest a slug from the project title.
- Allow editing before publication.
- Enforce uniqueness server-side.
- Preserve entered content on conflict.
- Character set, Persian/Latin normalization, and URL encoding must follow the approved API/SEO policy.
- A published slug change requires a redirect from the old URL.
- Prevent redirect loops/chains.
- Do not change a published slug silently while saving unrelated fields.

### 5.4 Related service

- Optional relation to an existing service.
- Select only from valid services according to the final admin/API policy.
- If the service is inactive, archived, or no longer public, the project record remains valid.
- Public page omits the related-service link when the target service is unavailable, as specified in Stage 10.4.
- Do not cascade-delete the portfolio project when a service is removed/deactivated.
- Historical relation display behavior must remain consistent with the approved DB/API contract.

## 6. Media and gallery management

### 6.1 Featured image

- Required for publication by default, consistent with Stage 10.4; text-only publication needs explicit owner approval.
- Must be a real image from the business's work and approved for public use.
- Provide crop/focal-point preview if the image-processing system supports it; never destructively alter the original without retaining the approved source.
- Reserve aspect ratio and use responsive delivery.
- Alt text must describe the actual visible image.
- No fake stock images or AI-generated work imagery presented as real completed work.

### 6.2 Gallery

- Add, remove, and reorder images.
- Each image supports alt text; caption is optional.
- Preserve image order in the persisted data.
- Confirm before removing an image from a published project.
- If gallery becomes empty, omit the gallery section publicly.
- Avoid forcing one crop ratio across images when it removes technical detail.
- Gallery controls must support keyboard and touch, not drag-only interaction.
- Provide up/down or move controls as an accessible alternative to drag sorting.

### 6.3 Upload security

- Use the approved media upload pipeline.
- Validate file signature/content, MIME, extension, size, and processing outcome.
- Generate safe stored filenames; do not trust original names or client MIME.
- Reject executable, malformed, or unsupported files.
- Keep draft/unapproved media private where required.
- Public media is exposed only after project publication and approval.
- Remove media only when no records reference it and retention rules permit.
- Never expose internal storage paths or permanent private URLs.

## 7. Save and publication behavior

- New project starts as Draft.
- Save Draft keeps it private.
- Publish validates title, slug, summary/description, featured image or explicit text-only approval, media rights/alt text, and publication eligibility.
- Only after server-confirmed save and publish may the project appear publicly.
- Unpublishing or archiving removes it from public listing, detail access, related-project modules, and sitemap.
- Re-publishing is an explicit action.
- Failed saves preserve user input and show safe errors.
- Warn before leaving with unsaved changes.
- No public preview is assumed. If preview is added, it must be authenticated, noindex, and excluded from public caching/sitemap.

## 8. Deletion and retention

- Prefer archive/unpublish for ordinary removal from the public site.
- Soft-delete is the default deletion model where supported.
- Before deletion, check references from portfolio images/media, redirects, and any approved relations.
- Do not cascade-delete shared media used elsewhere.
- Physical media deletion requires no remaining references and compliance with retention policy.
- No destructive hard-delete workflow is included by default.

## 9. States and edge cases

| State | Expected behavior |
|---|---|
| List loading | Skeleton rows/cards |
| List empty | Explain no projects exist; provide Add Project |
| Search/filter empty | Explain no matches; provide reset |
| List error | Safe message and retry |
| Form validation | Field-level Persian feedback; preserve input |
| Slug conflict | Clear uniqueness error; preserve other fields |
| Upload pending/failure | Progress/error; no false success |
| Gallery reorder | Persist only after explicit save/server confirmation |
| Publish blocked | Explain missing approved content/media/permission |
| Publish failure | Keep project private and show safe error |
| Related service unavailable | Preserve project; omit public service link |
| Missing optional date/service/gallery | Omit the public field/section |
| 401/403 | Shared admin auth/permission behavior |
| Unknown ID | Safe 404 |

## 10. API, database, and SEO dependencies

Reconcile with:
- Portfolio Projects and Portfolio Images entities.
- CRUD endpoints for projects.
- Media upload, authorization, processing, and deletion.
- Unique slug enforcement and redirect persistence.
- Service relation behavior.
- Publication status and public visibility.
- Display order and gallery ordering.
- SEO metadata and canonical URL.
- Cache invalidation/revalidation after publish, unpublish, edit, media replacement, gallery reorder, or slug change.
- Sitemap inclusion for published/non-deleted projects only.
- Private draft preview only if explicitly approved.

Do not add location, customer name, testimonial, project value, or additional metrics to the schema without a documented decision. Do not create migrations/endpoints solely from this UX document.

## 11. Accessibility and RTL

Target WCAG 2.2 AA:
- Persian RTL and logical CSS.
- Persistent labels for all fields.
- Keyboard-operable rich-text editor and media controls.
- Gallery reorder supports non-drag alternatives.
- Visible focus and sufficient contrast.
- Error/success feedback announced to assistive technology.
- Alt text required for informative images.
- Status uses text, not color alone.
- Long Persian titles and mixed-script slugs wrap safely.
- Touch targets meet Design System guidance.
- Reduced motion and 200% zoom/reflow supported.

## 12. Acceptance criteria

1. List/create/edit routes match Sitemap and are protected.
2. List supports search, filters, sorting, and bounded pagination.
3. Form fields align with current Database Design and public Stage 10.4.
4. Only published, non-deleted, owner-approved projects are public.
5. Featured image/gallery use real permitted media with correct alt text and order.
6. Media upload and delivery follow Security rules.
7. Slug uniqueness and published slug redirects are enforced.
8. Optional service relation does not break when service is inactive/unavailable.
9. Archive/unpublish/soft-delete preserve required historical references.
10. No fabricated projects, customer names/logos, locations, dates, brands, credentials, metrics, outcomes, or photographs are introduced.
11. Loading, empty, error, validation, upload, publish, and permission states are defined.
12. SEO metadata, canonical, sitemap, and cache revalidation are explicit.
13. Desktop/tablet/mobile, RTL, keyboard, screen reader, contrast, and zoom/reflow are testable.
14. Project Status, Document Transfer Register, and Admin UX Roadmap are updated in the same PR.
15. Documentation review is reported accurately; no application tests or deployments are claimed.

## 13. QA checklist

- [ ] Search by project title and slug.
- [ ] Status/service filters and pagination preserve state.
- [ ] Draft/archived/deleted projects are not publicly visible.
- [ ] Publish blocked until required content/media/permissions are valid.
- [ ] Slug conflict is handled without losing other form data.
- [ ] Published slug change creates a safe redirect.
- [ ] Featured image and gallery uploads validate actual file content.
- [ ] Alt text and captions persist correctly.
- [ ] Gallery order persists and supports keyboard alternatives.
- [ ] Private draft media is not publicly accessible.
- [ ] Published media is responsive and optimized.
- [ ] Related service unavailable does not break project detail.
- [ ] Unpublish/archive removes sitemap/listing/detail visibility as required.
- [ ] Deleting one project does not delete shared media.
- [ ] 401/403/404 and upload errors are safe.
- [ ] Desktop/tablet/mobile, RTL, keyboard, screen reader, contrast, and zoom/reflow reviewed.

## 14. Open decisions

| Decision | Status | Resolution |
|---|---|---|
| Featured image mandatory for publish | Required by default in Stage 10.4 | Explicit owner approval for text-only exception |
| Location/customer identity fields | Not in current DB baseline | Add only with permission and schema decision |
| Project-date display rules | Optional | Confirm accuracy and privacy |
| Gallery reorder interaction | Proposed keyboard-accessible move controls | Implement with final component capability |
| Media storage/processing | Open | Hosting/security verification |
| Draft preview | Not assumed | Secure preview decision if required |
| Service title snapshot | Open | Reconcile historical relation semantics |
| Soft-delete retention | Open | Define with data retention policy |


## 15. OpenAPI contract reconciliation — 2026-12-27

The Phase 1 portfolio module is represented by GET/POST /api/v1/admin/portfolio, GET/PATCH /api/v1/admin/portfolio/{id}, explicit publish/unpublish/archive actions, and gallery POST/PATCH/DELETE relations under /images. Public reads are GET /api/v1/portfolio and /api/v1/portfolio/{slug}.

The gallery is a relation, not a general media library. Attach validates shared content-media eligibility and writes alt text, optional caption and display order. Update changes relation metadata only. Detach removes only the relation and never purges the shared file. Public gallery DTOs omit internal media IDs, uploader fields and storage paths.

Only real, owner-approved projects and permitted media may be published. Customer names, logos, dates, locations, brands, metrics, warranties, testimonials and outcomes must never be invented. The public list may validly be empty. Published slug changes persist a same-site redirect atomically with the resource mutation; Next.js resolves the redirect after commit. No manual redirect CRUD or media purge console is included.

This is OpenAPI/UX contract coverage only; actual content approvals, media decoder/security validation, storage, transactions and browser implementation remain outstanding.