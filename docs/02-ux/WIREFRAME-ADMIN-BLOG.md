# Admin Blog Management — UX Specification

**Project:** HM-SERVICE-001  
**Version:** 1.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Routes:** /admin/blog, /admin/blog/new, /admin/blog/[id]/edit

## 1. Purpose and scope

Allow the single administrator to create, edit, publish, unpublish, archive, and organize Phase 1 blog articles that appear on the public Blog Listing and Article Detail pages defined in Stage 10.5.

The module is a simple content-management workflow, not a full editorial platform.

Out of scope: comments, public accounts, likes, subscriptions, newsletters, paid content, author accounts, AI-generated publishing, automatic social posting, and analytics dashboards.

## 2. Content integrity and publication

Only articles that are:
- Published.
- Not soft-deleted.
- Approved for public display.
- Within the approved publication-time rule.

may appear publicly.

Do not fabricate article authors, credentials, dates, statistics, quotes, images, ratings, testimonials, product claims, or technical advice.

All factual/technical content must be reviewed by the business owner before publication. If the owner cannot verify an article claim, remove or qualify it.

## 3. Routes and navigation

| Route | Purpose |
|---|---|
| /admin/blog | Browse/search/filter articles |
| /admin/blog/new | Create an article |
| /admin/blog/[id]/edit | Edit an existing article |

- Sidebar entry «وبلاگ» opens the list.
- Create action: «افزودن مقاله».
- Row action: «ویرایش».
- Breadcrumbs: Dashboard → Blog; create/edit pages include article context.
- All routes and APIs require server-side admin authorization.
- Unknown/inaccessible IDs return safe 404 behavior.

## 4. Article list

### 4.1 Table fields

- Article title.
- Category/category labels.
- Publication status (Draft/Published/Archived).
- Publication date/time, if published.
- Featured image thumbnail, if available.
- Updated date/time.
- Row actions.

Rules:
- Show status as text plus semantic visual treatment.
- Do not display fake views, likes, comments, reading-time analytics, or engagement.
- Draft and archived articles remain visible to the administrator.
- Do not expose private editorial notes or unpublished content publicly.

### 4.2 Search, filters, sorting

Search:
- Title and slug.
- Do not search full article content by default.

Filters:
- Publication status.
- Category.
- Publication date range, if supported by the API.

Sorting:
- Updated date.
- Publication date.
- Title.
- Only allowlisted fields.

Pagination:
- Bounded and consistent with shared API pagination.
- Preserve search/filter/sort state across pages.
- Empty result state provides a reset action.

## 5. Create/edit form

### 5.1 Fields

| Field | Required for save | Required for publish | Notes |
|---|---|---|---|
| Title | Yes | Yes | Accurate article title |
| Slug | Yes | Yes | Unique, URL-safe |
| Summary | Optional for draft | Yes | Listing excerpt and metadata fallback |
| Content/body | Yes | Yes | Safe rich text or approved structured content |
| Categories | Optional for draft | According to content strategy | Select existing active categories |
| Featured image | Optional for draft | Optional unless approved editorial rule requires it | Real approved image |
| Featured image alt text | If informative image exists | Required for informative image | Accurate description |
| Publication status | Yes/default Draft | Published | Draft/Published/Archived |
| Published at | Set on publish | Yes | Server-confirmed publication timestamp |
| SEO title | No | Optional | Fallback to title |
| SEO description | No | Optional | Fallback to summary |
| Canonical override | Not baseline | Not baseline | Requires explicit SEO decision |

No author profile, tags, comments, paid-access flag, newsletter subscription, or social auto-post fields are included unless separately approved and supported by the data model.

### 5.2 Form layout

Desktop:
- Main column: title, slug, summary, article content.
- Supporting panel: categories, cover media, publication status/date, SEO.
- Save/publish controls remain visible without covering editor content.

Mobile:
- Single-column flow.
- Editor controls remain touch accessible.
- Media selection and category selection use mobile-friendly controls.
- Avoid multi-column forms at narrow widths.

### 5.3 Slug behavior

- Suggest a slug from the article title.
- Allow editing before publication.
- Enforce uniqueness server-side.
- Preserve other form values when a conflict occurs.
- Character set, Persian/Latin normalization, and URL encoding follow the approved API/SEO policy.
- Changing a published slug requires a redirect from the old URL.
- Prevent redirect loops/chains.
- Do not change published slug silently while editing unrelated content.

### 5.4 Categories

- Select from existing active categories.
- If the data model supports multiple categories, show a clear multi-select with selected chips and accessible removal controls.
- Do not create a separate category CRUD route unless it exists in the approved Sitemap/API scope.
- Empty/inactive categories must not appear in public navigation or filters.
- Removing a category relation must not delete the category record or article.
- If there are no active categories, the article may be published without a category only if the PRD/API contract allows it.

## 6. Article editor and rich-text safety

- Use the selected editor only after architecture and security decisions.
- Rich text must be sanitized using a strict allowlist.
- Allow only approved semantic elements: headings, paragraphs, ordered/unordered lists, links, blockquotes, tables where needed, and images/media supported by the content model.
- Disallow scripts, inline event handlers, unsafe iframes, arbitrary embeds, and untrusted HTML.
- Links must validate safe schemes and external destinations.
- Do not allow arbitrary pasted HTML to bypass sanitization.
- Preview rendering must match public output as closely as possible without exposing drafts publicly.
- Editor keyboard shortcuts must not conflict with browser/screen-reader commands.
- Preserve content on validation and network errors.

## 7. Featured and inline media

- Use approved media upload/processing pipeline.
- Validate file signature/content, MIME, extension, size, and processing result.
- Generate safe stored filenames; do not trust original names or client MIME.
- Featured image is optional unless the approved editorial rule requires it.
- Informative images require accurate alt text; decorative images use empty alt text.
- Inline images must have an explicit caption/alt policy.
- Draft/unpublished media remains private where required.
- Published media is publicly accessible only when referenced by published content and approved.
- No fake article images or unlicensed stock content may be published as client content.
- Never expose internal storage paths or private media URLs.

## 8. Publication lifecycle

- New article starts as Draft.
- Save Draft keeps it private.
- Publish validates title, slug, summary, body, category rules, media rights/alt text, and content approval.
- On successful publish, backend sets published_at using the approved server-time policy.
- Scheduled publishing is not included in Phase 1. A future publication timestamp must not accidentally expose content early or create an unsupported schedule.
- Unpublish returns the article to a private state and removes it from public listing, category results, related content, and sitemap.
- Archive removes it from public visibility.
- Republish is explicit and follows the approved published_at preservation/reset policy.
- Success feedback appears only after server-confirmed persistence.
- Failed save/publish preserves entered content.
- Warn before leaving with unsaved changes.

### 8.1 Preview

A draft preview is optional, not part of the baseline. If implemented:
- Require authenticated admin access.
- Use an unguessable short-lived preview token or protected session route.
- Set noindex and prevent public caching.
- Do not include draft URLs in sitemap, canonical, Open Graph discovery, or public API.
- Expire/revoke preview access when the draft is unpublished/deleted or token expires.
- Do not use a public slug alone as authorization.

## 9. States and edge cases

| State | Expected behavior |
|---|---|
| List loading | Skeleton rows/cards |
| List empty | Explain no articles exist; provide Add Article |
| Search/filter empty | Explain no matches; provide reset |
| List error | Safe message and retry |
| Form validation | Field-level Persian feedback; preserve content |
| Slug conflict | Clear uniqueness error; preserve other fields |
| Editor initialization failure | Safe retry/fallback; do not lose saved content |
| Upload pending/failure | Progress/error; no false success |
| Publish blocked | Explain missing content/approval requirements |
| Publish failure | Keep article private; show safe error |
| Draft preview expired | Safe expired-preview page; no content leakage |
| Category inactive/deleted | Preserve article; omit invalid category relation publicly |
| Unpublish/archive | Confirm action and update public visibility after server confirmation |
| 401/403 | Shared admin authentication/permission behavior |
| Unknown ID | Safe 404 |

## 10. SEO and public rendering dependencies

- Only published, non-deleted, approved articles that satisfy the publication-time rule appear in public listing/detail/category/related content and sitemap.
- Draft, archived, unpublished, and deleted slugs return the agreed safe not-found behavior.
- Unique title, summary, SEO title/description, canonical, Open Graph, and article metadata must match visible content.
- Published slug changes create permanent redirects where appropriate.
- Structured data must match actual visible article content and author/publisher facts; do not invent author identities or dates.
- Use article publication/modification dates only when accurately stored.
- Cache revalidation is required after publish, unpublish, archive, edit, media replacement, category change, and slug change.
- Public article body must be crawlable HTML under the final SEO-capable rendering architecture.

## 11. API, database, and security dependencies

Reconcile with:
- Blog Posts and Blog Categories entities.
- Post/category many-to-many relation if supported by current DB.
- CRUD endpoints.
- Category lookup and active-state behavior.
- Rich-text sanitization and rendering contract.
- Featured/inline media upload, processing, and delivery.
- Publication status and published_at semantics.
- Unique slug and redirect persistence.
- SEO metadata.
- Secure draft preview if approved.
- Cache invalidation/revalidation.
- Server-side authorization on every mutation.
- CSRF/CORS/session rules for admin actions.

Potential endpoints:
- GET /api/v1/admin/blog
- POST /api/v1/admin/blog
- GET /api/v1/admin/blog/{id}
- PUT/PATCH /api/v1/admin/blog/{id}
- Approved publish/unpublish/archive action
- Approved category lookup endpoint

Exact endpoints and payloads must be defined in OpenAPI. Do not create migrations/endpoints solely from this UX document.

## 12. Accessibility and RTL

Target WCAG 2.2 AA:
- Persian RTL and logical CSS.
- Persistent labels for title, slug, summary, categories, media, and SEO.
- Editor keyboard access and semantic output.
- Focus visibility and sufficient contrast.
- Error summary and field errors announced to assistive technology.
- Category multi-select supports keyboard and screen readers.
- Images require accurate alt text where informative.
- Status uses text, not color alone.
- Long Persian titles and mixed-script slugs wrap safely.
- Respect reduced motion and 200% zoom/reflow.

## 13. Acceptance criteria

1. List/create/edit routes match Sitemap and are protected.
2. List supports search, filters, sorting, and bounded pagination.
3. Article fields align with current Database Design and public Stage 10.5.
4. Only published, non-deleted, approved articles are public.
5. Category relations follow active-category and visibility rules.
6. Rich text is sanitized; unsafe HTML/scripts/embeds cannot execute.
7. Featured/inline media follow upload security, permission, and alt-text rules.
8. Slug uniqueness and published slug redirects are enforced.
9. Published_at is set according to the server-side publication policy; no unsupported scheduling is implied.
10. Draft preview, if implemented, is authenticated, noindex, and uncached publicly.
11. Unpublish/archive removes content from listing, category results, related content, and sitemap.
12. Loading, empty, error, validation, upload, publish, preview-expiry, and permission states are defined.
13. SEO metadata, canonical, structured data, and cache revalidation are explicit.
14. No comments, likes, newsletter, subscriptions, paid content, author accounts, AI publishing, or social automation are introduced.
15. Project Status, Document Transfer Register, and Admin UX Roadmap are updated in the same PR.
16. Documentation review is reported accurately; no application tests or deployments are claimed.

## 14. QA checklist

- [ ] Search by title and slug.
- [ ] Status/category/date filters combine correctly.
- [ ] Sorting and pagination preserve filters.
- [ ] Draft/archived/deleted articles are not publicly visible.
- [ ] Publish requires valid title, slug, summary, body, and approved content.
- [ ] Category relations render correctly and inactive categories are hidden publicly.
- [ ] Slug conflict preserves all other form values.
- [ ] Published slug change creates a safe redirect.
- [ ] Rich-text sanitizer rejects scripts, event handlers, unsafe iframes, and unsafe URLs.
- [ ] Featured/inline media validates file content and permissions.
- [ ] Alt text and captions persist correctly.
- [ ] Draft preview cannot be accessed without authorization and does not index.
- [ ] Unpublish/archive removes article from sitemap/listing/category/related content.
- [ ] published_at behavior is consistent and no future scheduling occurs accidentally.
- [ ] 401/403/404 and upload/editor errors are safe.
- [ ] Desktop/tablet/mobile, RTL, keyboard, screen reader, contrast, and zoom/reflow reviewed.

## 15. Open decisions

| Decision | Status | Resolution |
|---|---|---|
| Category cardinality | Existing relation to be verified | Confirm single/multiple categories in DB/API |
| Category management UI | Not included by default | Add only if explicitly in Phase 1 scope |
| Publication timestamp reset on republish | Open | Define business rule |
| Scheduled publishing | Not included | Separate scope and scheduling model if required |
| Rich-text editor format | Open | Architecture/security decision |
| Inline image storage | Open | Reconcile with media model |
| Draft preview | Optional, not baseline | Security design required before implementation |
| Author identity | Not in current scope | Do not invent author profiles |
| Soft-delete retention | Open | Define data/media retention policy |


## 16. OpenAPI contract reconciliation — 2026-12-27

The Phase 1 article module is represented by GET/POST /api/v1/admin/articles, GET/PATCH /api/v1/admin/articles/{id}, explicit publish/unpublish/archive actions and GET /api/v1/admin/article-categories. Public reads are GET /api/v1/articles and /api/v1/articles/{slug}; public category lookup is GET /api/v1/article-categories. Browser presentation remains /blog and /blog/{slug}; /articles is not a public browser route.

The current database model supports one nullable category_id per article. The API and UX must therefore use a single optional category selector, not multi-select chips or category arrays. Adding many-to-many categories requires a formal schema/phase change.

Content is accepted as a string but must be sanitized server-side using the strict semantic allowlist: headings, paragraphs, ordered/unordered lists, safe links, blockquotes, supported tables and approved content-media references. Scripts, inline event handlers, unsafe URL schemes, arbitrary iframes/embeds and raw untrusted HTML are prohibited. Publication requires approved title, slug, summary and content. No fabricated authors, credentials, dates, statistics, quotes, images or claims.

Published slug changes persist redirects atomically; the Next.js server layer resolves them. No author profiles, comments, tags, canonical override, newsletter, auto-posting or AI publishing fields are included. Runtime sanitizer and browser tests remain required.