# Wireframe 10.5 — Blog Listing and Article Detail

> **Owner-confirmed visual baseline update — 2026-12-25:** The current homepage/template has been shown to and liked by the client. Preserve its composition and extend its actual source-derived visual language to this page without copying the homepage's section structure. Use the tokens, shared components and constraints in [OWNER-ACCEPTED-HOMEPAGE-BASELINE.md](OWNER-ACCEPTED-HOMEPAGE-BASELINE.md). The earlier exploratory visual-direction selection is superseded. This page's information architecture, content hierarchy, responsive behavior and interaction requirements remain authoritative.

**Project:** HM-SERVICE-001  
**Stage:** 10.5  
**Version:** 2.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Related Issue:** #3  
**Dependencies:** Project Charter, PRD, Sitemap & User Flows, UI/UX Specification, Design System, Technical Architecture, Database Design, API Contract, Security Specification, and wireframes 10.1–10.4.

> This is the implementation-ready UX handoff for Stage 10.5. The owner does not require visual previews in chat; design decisions are recorded here for direct implementation. This document is not a Figma file or a deployed page. All article content, author identity, publication dates, categories, claims, and media must be real and approved before publication.

## 1. Objectives and scope

### 1.1 Blog listing — `/blog`
- Help visitors discover useful, accurate articles relevant to the business's confirmed technical services.
- Make article topics and summaries scannable without overwhelming the page.
- Provide clear navigation to individual articles and, where useful, to related services or the service-request flow.
- Support a useful archive as the number of published articles grows.
- Never display draft, inactive, deleted, or unapproved editorial content.

### 1.2 Article detail — `/blog/[slug]`
- Present the article in a readable, focused layout suitable for Persian long-form content.
- Establish a clear hierarchy between title, summary, publication metadata, body, images, and optional supporting content.
- Support navigation to related articles and relevant services when those relationships are real and useful.
- Preserve accessible reading and navigation on mobile, tablet, and desktop.
- Avoid unsupported medical, safety, legal, performance, certification, or guarantee claims. Technical guidance must be reviewed by the business owner before publication.

### 1.3 Phase 1 boundaries
Included: public article listing/detail pages and the already-approved admin blog content-management capability (create/edit, draft/publish, category, cover image, slug, SEO title/description, publication date).

Not included: comments, public accounts, likes, subscriptions, newsletters, editorial approval teams, author accounts, paid content, analytics dashboards, AI-generated publishing, automatic social posting, or a full editorial workflow. These require separate scope approval.

### 1.4 Visual direction and shared design language

Use the same contemporary, premium technical-services aesthetic defined in Stage 10.4:
- Persian-first RTL typography with Vazirmatn as the current font candidate.
- Warm/neutral page surfaces, strong text contrast, restrained borders, and generous whitespace.
- Clear editorial hierarchy: a strong article title, readable summary/metadata, and a calm long-form reading surface.
- Avoid clutter, excessive shadows, decorative gradients, glass effects, autoplay, and intrusive conversion banners.
- Use the source-derived semantic tokens recorded in `OWNER-ACCEPTED-HOMEPAGE-BASELINE.md` (including navy, blue, orange and neutral surfaces). The canonical approved logo/emblem remains unchanged. Do not invent a new palette; verify rendered contrast and focus visibility.
- Keep article cards visually consistent with Portfolio/Service cards while using a reading-oriented content hierarchy.
- Use real approved cover/inline images only. No placeholder content or unlicensed stock images may be published as client content.

Responsive baseline follows the shared Design System: mobile below 640px, tablet 640–1023px, desktop 1024px and above, and wide 1280px and above. Layouts must reflow based on available width and remain usable at 200% zoom.

## 2. Routes and navigation contract

| Route | Purpose | Public access |
|---|---|---|
| `/blog` | Published article archive | Yes |
| `/blog/[slug]` | One published article | Yes |
| `/admin/blog` | Admin article list | Authenticated admin only |
| `/admin/blog/new` | Create article | Authenticated admin only |
| `/admin/blog/[id]/edit` | Edit article | Authenticated admin only |

- Blog navigation item links to `/blog`.
- Article cards link to their canonical detail route.
- Breadcrumbs: Home → Blog; Home → Blog → Article title.
- The article detail page links back to the Blog archive.
- Related-service links use an existing active and published service route only.
- A service CTA links to `/request-service`; if the article has one valid related service, it may preselect that service using the already-approved request-form contract. It must not bypass server-side validation.
- Header, footer, and global contact actions follow the shared UI/UX specification.
- Admin routes remain protected and noindex; frontend route hiding is not a substitute for backend authorization.

## 3. Content model and publication rules

The PRD establishes the initial Blog fields: title, slug, category, cover image, SEO title/description, publication date, and draft/published state. The detailed implementation schema remains subject to reconciliation with the Database Design and API Contract before coding.

### 3.1 Required editorial data for a public article
- Stable, unique slug.
- Non-empty title.
- Article body with meaningful, approved content.
- Published state.
- Active/non-deleted record according to the final content lifecycle model.
- Publication eligibility confirmed by the administrator.
- Cover image is recommended, not assumed mandatory; the visual page must support a text-led article if the final content policy permits it.

### 3.2 Optional data
- Short summary/excerpt.
- Category or categories, depending on the final data model.
- Cover image and meaningful alternative text.
- Publication date and update date, when accurate.
- Author/byline only when a real, approved author identity exists.
- Reading-time estimate only if calculated consistently from actual article content; do not hardcode a fabricated value.
- Table of contents, only for sufficiently long structured articles with valid headings.
- Related services and related articles, only when editorially relevant.
- SEO title, SEO description, and social-sharing image.
- Captions, inline images, downloadable references, and callout blocks only if supported by the approved content editor and safe media pipeline.

Do not expose empty metadata labels. Do not invent author biographies, qualifications, review counts, publication dates, or article statistics.

### 3.3 Publication visibility
- Only published, active, non-deleted articles may appear in the public archive, category navigation, related-article modules, detail routes, feeds (if later approved), or sitemap.
- Draft, unpublished, inactive, and deleted articles must not be accessible through public detail routes. Return the agreed not-found behavior; do not reveal that a private draft exists.
- Scheduled publishing is not assumed in Phase 1. A publication date field does not itself imply automatic scheduling.
- If an article is published with a future date, its visibility behavior must follow one explicitly agreed rule; until decided, do not infer scheduled publishing.
- Editing a published article must not accidentally unpublish it or expose an incomplete draft. The admin save/publish behavior must be explicit.
- Removing an article from publication should remove it from public listings and sitemap while preserving any required historical redirect behavior.
- Slug changes on a published article require a redirect from the previous canonical URL. Prevent redirect loops and chains where practical.
- Deletion behavior and retention must follow the final database/retention policy; this UX document does not authorize destructive hard deletion.

## 4. Blog listing — information architecture

Recommended content order:
1. Shared public header.
2. Breadcrumb.
3. Page heading: «وبلاگ» or an approved equivalent.
4. Short introduction only if the client supplies useful, accurate copy.
5. Optional category navigation/filter, only when there are enough published articles and categories to make it useful.
6. Article grid/list.
7. Pagination when content exceeds the agreed page size.
8. Optional contextual CTA to request a service or contact the business.
9. Shared footer.

### 4.1 Desktop textual wireframe

    ┌──────────────────────────────────────────────────────────────────┐
    │ LOGO          Main Navigation                 Contact / Request  │
    ├──────────────────────────────────────────────────────────────────┤
    │ Home / Blog                                                       │
    │                                                                    │
    │                         وبلاگ                                     │
    │              Approved short introduction (optional)              │
    │                                                                    │
    │ [All articles] [Category A] [Category B] ... (only if useful)     │
    │                                                                    │
    │ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐     │
    │ │ Cover image     │  │ Cover image     │  │ Cover image     │     │
    │ │                 │  │                 │  │                 │     │
    │ ├─────────────────┤  ├─────────────────┤  ├─────────────────┤     │
    │ │ Category        │  │ Category        │  │ Category        │     │
    │ │ Article title   │  │ Article title   │  │ Article title   │     │
    │ │ Short excerpt   │  │ Short excerpt   │  │ Short excerpt   │     │
    │ │ Date if known   │  │ Date if known   │  │ Date if known   │     │
    │ │ Read article →  │  │ Read article →  │  │ Read article →  │     │
    │ └─────────────────┘  └─────────────────┘  └─────────────────┘     │
    │                                                                    │
    │                    [Previous] 1 2 3 [Next]                         │
    │                                                                    │
    │              Relevant service/request CTA                         │
    ├──────────────────────────────────────────────────────────────────┤
    │ Footer                                                             │
    └──────────────────────────────────────────────────────────────────┘

### 4.2 Mobile textual wireframe

    ┌──────────────────────────────┐
    │ Logo                    Menu │
    ├──────────────────────────────┤
    │ Home / Blog                  │
    │                              │
    │ وبلاگ                        │
    │ Short intro if approved      │
    │                              │
    │ Category filter if useful    │
    │                              │
    │ ┌──────────────────────────┐ │
    │ │       Cover image        │ │
    │ ├──────────────────────────┤ │
    │ │ Category                 │ │
    │ │ Article title            │ │
    │ │ Short excerpt            │ │
    │ │ Date if known            │ │
    │ │ مطالعه مقاله ←           │ │
    │ └──────────────────────────┘ │
    │                              │
    │ ┌──────────────────────────┐ │
    │ │       Cover image        │ │
    │ ├──────────────────────────┤ │
    │ │ Category / Title         │ │
    │ │ Excerpt / Date           │ │
    │ │ مطالعه مقاله ←           │ │
    │ └──────────────────────────┘ │
    │                              │
    │ [Previous] 1 [Next]          │
    │                              │
    │ CTA                          │
    ├──────────────────────────────┤
    │ Footer                       │
    └──────────────────────────────┘

### 4.3 Responsive grid and visual rhythm

| Viewport | Listing layout | Behavior |
|---|---|---|
| Narrow mobile (<640px) | 1 column | Full-width cards, compact metadata, comfortable vertical spacing |
| Tablet (640–1023px) | 2 columns where card width allows | Collapse to one column when titles/excerpts become cramped |
| Desktop (1024–1279px) | 2 or 3 columns | Choose based on usable content width, not a fixed device assumption |
| Wide (≥1280px) | 3 columns | Keep image and text legible; do not force narrow cards |

- Use a consistent card image ratio (proposed 16:9) with reserved dimensions; retain focal points and do not crop meaningful technical detail.
- Keep title and excerpt alignment consistent within a row while allowing natural wrapping.
- Use subtle hover feedback and an equally visible keyboard focus state; no interaction may depend on hover.
- Use restrained surfaces and borders rather than heavy shadows or excessive decoration.

### 4.4 Tablet behavior
- Use a two-column article grid when card width remains readable.
- Collapse to one column when titles/excerpts become cramped.
- Keep category controls wrapped or in a deliberate accessible overflow pattern; never rely on clipped horizontal content.
- Keep page gutters and image ratios consistent with the shared container and grid tokens.
- Do not force a desktop sidebar onto tablet widths.

### 4.5 Article card anatomy
A card may contain:
1. Cover image (optional only when text-led card presentation is supported).
2. Category label (optional).
3. Article title (required).
4. Excerpt (optional, with a consistent line clamp).
5. Publication date (only when confirmed and meaningful).
6. Explicit «مطالعه مقاله» link or equivalent.

Rules:
- The title is the primary link and must be descriptive.
- If the whole card is clickable, nested controls must not create invalid or confusing interactive semantics; retain a clear accessible link.
- Do not show placeholder author avatars, fake read counts, ratings, or engagement statistics.
- Cards in one row should align consistently without truncating essential titles.
- Long Persian and mixed Persian/Latin words, URLs, numerals, and brand names must wrap safely.
- If no cover image exists, use a consistent neutral text-led card layout; do not use fabricated stock imagery as though it were a client asset.
- Reserve media dimensions to prevent layout shift.

### 4.6 Categories, search, and pagination
- Categories are optional and should appear only when populated with enough relevant published articles.
- Do not render empty categories, zero-result categories, or a filter bar that adds no value.
- Category behavior must be reflected in the URL or otherwise remain shareable and navigable; the exact query/route convention is an implementation decision to be documented before coding.
- Search is not required by the Phase 1 PRD. Do not add a search field without scope approval.
- Pagination is preferred over an unbounded archive. Page size is a product/API decision and must be consistent across UI and API.
- Pagination links must be crawlable, keyboard accessible, and have descriptive accessible names. Current page is programmatically identified.
- Preserve a valid selected category when moving between pages.
- Invalid page/category parameters must fail safely and not expose drafts.
- If the archive is small, pagination may be omitted until necessary; do not show decorative inactive controls.

## 5. Article detail — information architecture

Recommended content order:
1. Shared public header.
2. Breadcrumb.
3. Category label(s), if valid.
4. Article title.
5. Short summary, if supplied.
6. Publication/update metadata, only if accurate.
7. Cover image, if supplied.
8. Article body with semantic heading hierarchy.
9. Optional table of contents for long articles.
10. Optional related service panel/CTA.
11. Optional related articles.
12. Back-to-blog link.
13. Shared footer.

### 5.1 Desktop textual wireframe

    ┌──────────────────────────────────────────────────────────────────┐
    │ Header                                                           │
    ├──────────────────────────────────────────────────────────────────┤
    │ Home / Blog / Article title                                      │
    │                                                                    │
    │ [Category]                                                       │
    │ Article title                                                    │
    │ Short approved summary                                           │
    │ Published / Updated date (only if verified)                      │
    │                                                                    │
    │ ┌──────────────────────────────────────────┐ ┌─────────────────┐ │
    │ │                                          │ │ Contents        │ │
    │ │              Cover image                 │ │ (long articles  │ │
    │ │                                          │ │ only; optional) │ │
    │ └──────────────────────────────────────────┘ └─────────────────┘ │
    │                                                                    │
    │ ┌──────────────────────────────────────────┐                      │
    │ │ Article body                             │                      │
    │ │ H2 / paragraphs / lists / images         │                      │
    │ │ H2 / paragraphs / callouts               │                      │
    │ │ H3 / supporting content                  │                      │
    │ └──────────────────────────────────────────┘                      │
    │                                                                    │
    │ Related service / Request CTA (when relevant)                     │
    │ Related articles (only if available)                               │
    │ ← Back to Blog                                                     │
    ├──────────────────────────────────────────────────────────────────┤
    │ Footer                                                             │
    └──────────────────────────────────────────────────────────────────┘

### 5.2 Mobile textual wireframe

    ┌──────────────────────────────┐
    │ Logo                    Menu │
    ├──────────────────────────────┤
    │ Home / Blog / Article        │
    │                              │
    │ [Category]                   │
    │ Article title                │
    │ Short summary                │
    │ Date if confirmed            │
    │                              │
    │ ┌──────────────────────────┐ │
    │ │       Cover image        │ │
    │ └──────────────────────────┘ │
    │                              │
    │ [Contents toggle if needed]  │
    │                              │
    │ Article body                 │
    │ H2                           │
    │ Paragraphs                   │
    │ Lists / inline images        │
    │ H2                           │
    │ Paragraphs                   │
    │                              │
    │ Related service / CTA        │
    │ Related articles             │
    │ ← Back to Blog               │
    ├──────────────────────────────┤
    │ Footer                       │
    └──────────────────────────────┘

### 5.3 Reading layout and body content
- Use a constrained reading measure; article text must not stretch across the full desktop viewport. The primary body column should remain the dominant reading surface; optional table of contents must not compress it below a comfortable line length.
- Body typography, paragraph spacing, heading scale, lists, quotations, links, tables, and inline media must map to Design System tokens. Use a comfortable Persian line height and consistent paragraph rhythm; keep decorative metadata visually subordinate to the title and body.
- Preserve semantic heading order (one page-level H1; nested H2/H3 as appropriate). Do not choose heading levels only for visual size.
- Long paragraphs should remain readable; avoid arbitrary manual line breaks.
- Inline images require responsive sizing, reserved dimensions, and meaningful alt text when informative.
- Tables must remain usable on narrow screens. If horizontal scrolling is necessary, make the scroll region discoverable and keyboard accessible.
- External links should be distinguishable and use safe link behavior. Do not silently open new tabs.
- Downloadable files are not assumed. If later approved, they require file-type/size validation and safe delivery.
- Content entered by the admin is untrusted input. The implementation must sanitize or safely render rich text; never inject arbitrary executable HTML.
- Do not allow arbitrary scripts, iframes, or embedded third-party widgets in article bodies without explicit security review and scope approval.

### 5.4 Table of contents
- Optional; show only for sufficiently long articles with a meaningful heading structure.
- Build entries from actual article headings, not manually duplicated labels.
- Each entry links to a stable in-page anchor.
- On mobile, use a collapsible disclosure with an accessible name and state.
- Keyboard activation, focus visibility, and focus/scroll behavior must be verified.
- If there are too few headings, omit the module rather than show an empty box.
- Sticky behavior is optional and should be avoided if it obscures content or focus targets.

### 5.5 Related content and conversion
- Related articles appear only when valid published articles exist; exclude the current article.
- Related services appear only when a real relationship is configured and the target service is active and published.
- A service CTA should be contextual and restrained; do not interrupt reading with repeated or deceptive prompts.
- If a related service is unavailable, omit its card and use a generic request CTA only where contextually appropriate.
- No comments, social reactions, ratings, author follow buttons, newsletter signup, or lead capture beyond the approved request form.

## 6. Image and media rules

- Article cover image ratio: proposed 16:9 for listing cards and a responsive wide crop for detail; confirm during visual design against real assets.
- Inline images retain intrinsic ratio unless an explicitly approved crop is required.
- Do not stretch images or use CSS cropping that removes meaningful technical details.
- Provide a neutral placeholder only in non-production states when the article is approved to publish without an image.
- Every informative image requires meaningful Persian alt text; decorative images use empty alt text.
- Captions are optional and appear only when supplied.
- Use responsive image sizes, modern formats where supported, lazy loading below the fold, and explicit width/height or aspect ratio.
- The cover image used for Open Graph must be approved for public sharing.
- No image may be published unless the client has rights/permission to use it.

## 7. States and edge cases

### 7.1 Blog listing
- **Loading:** skeleton cards with reserved media dimensions; no layout jump.
- **Success:** only published, active, non-deleted articles; stable ordering based on the agreed publication rule.
- **Empty archive:** concise Persian message; no invented sample articles. Keep navigation to services/contact available.
- **Empty category:** explain that no articles are currently available in that category and provide a clear return-to-all link.
- **Error:** friendly non-technical message and retry action; preserve valid query/category context where safe.
- **Invalid pagination/filter:** normalize to a safe state or show the agreed not-found behavior; never return draft data.
- **Pagination end:** no further link beyond the final page; avoid dead controls.

### 7.2 Article detail
- **Loading:** page skeleton that preserves title/body structure where practical.
- **Success:** published article with valid metadata and safe body rendering.
- **Not Found:** unknown, draft, inactive, deleted, or unpublished slug returns the agreed 404 behavior without revealing private state.
- **Error:** safe error page/message with a route back to Blog.
- **Missing optional metadata:** omit the metadata row/label; do not show blank placeholders.
- **Missing cover:** use the approved text-led layout; do not invent an image.
- **Broken media:** graceful fallback, preserved layout, and no broken-image icon as the final designed state.
- **Related content unavailable:** omit the section.

### 7.3 Admin publishing feedback dependencies
The public page specification depends on admin behavior:
- Save Draft must not make an article public.
- Publish must validate required content and confirm successful persistence before showing success.
- A failed save/publish must not show a false success state.
- Preview, if implemented, must be authenticated and must not expose drafts through public cache, sitemap, canonical metadata, or unauthenticated URLs.
- Preview is not assumed to be a Phase 1 requirement unless already supported by the admin content workflow; record any addition as a scope/decision item.

## 8. SEO, rendering, and sharing

- Blog listing and published article detail pages must expose meaningful crawlable HTML.
- Each article should have a unique, useful title and meta description where sufficient content exists.
- Canonical URL must point to the final public slug; pagination/category canonical behavior must be decided consistently with the final URL strategy.
- Include only published, active, non-deleted article URLs in sitemap.
- Drafts and private previews must be noindex and inaccessible without admin authorization.
- Slug changes require a redirect from the old URL; avoid loops/chains and preserve the canonical destination.
- Open Graph/Twitter-compatible metadata may use the approved title, description, and cover image.
- Use Article structured data only when the page content and required properties are real and accurate. Do not fabricate author, dates, publisher identity, images, or other properties. Structured data must match visible content.
- Do not add ratings, reviews, or AggregateRating.
- Use semantic landmarks, descriptive internal links, and correct language/direction metadata.
- Avoid keyword stuffing and duplicate titles/descriptions.
- Performance: optimize cover/inline images, lazy-load non-critical media, avoid layout shift, and keep article body accessible without waiting for decorative scripts.
- Rendering approach must follow the verified hosting/architecture decision; do not assume client-only rendering.

## 9. RTL, accessibility, and interaction requirements

Target WCAG 2.2 AA in accordance with the project baseline.

- Set document language and RTL direction correctly for Persian.
- Use logical CSS properties and review directional icons in context.
- Isolate Latin fragments, URLs, email addresses, phone numbers, and numeric metadata with appropriate bidi handling.
- Breadcrumbs, pagination, category navigation, and article body links must work with keyboard alone.
- Provide visible focus indicators and logical focus order.
- Use semantic nav, main, article, header, footer, time, list, and heading elements where appropriate.
- Pagination must identify the current page programmatically and provide descriptive labels for previous/next.
- Category controls must expose their selected state and be operable by keyboard.
- Table-of-contents disclosure must expose expanded/collapsed state.
- Text contrast and focus contrast must meet the project accessibility target.
- Do not convey category, status, or link meaning by color alone.
- Respect prefers-reduced-motion; no auto-scrolling or motion that prevents reading.
- Touch targets must meet the Design System's minimum target guidance.
- At 200% zoom and narrow viewport widths, content must reflow without loss of essential information or two-dimensional scrolling except for genuinely tabular content.
- Screen-reader announcements are needed for asynchronous filter/pagination updates if navigation is not a full page load.
- Test long Persian titles, mixed scripts, large font settings, and missing optional metadata.

## 10. Admin content-management dependencies

The Phase 1 admin Blog module must support the approved baseline fields and lifecycle:
- List articles with title, status, category if configured, updated/publication date if available.
- Create and edit article.
- Save as draft and publish.
- Manage slug and prevent duplicates.
- Set category where the final category model supports it.
- Select/upload cover image through the approved secure media flow.
- Set SEO title and description.
- Set publication date only with clearly defined semantics.
- Confirm destructive actions and preserve historical redirects where required.

The following remain implementation decisions, not assumptions of this wireframe:
- Whether multiple categories are supported.
- Whether article author/byline is supported.
- Whether rich text editor stores sanitized HTML, structured JSON, or another safe representation.
- Whether article preview is included.
- Whether publication can be scheduled.
- Whether updated date is stored or derived.
- Pagination size and category URL strategy.
These must be reconciled in Database Design, API Contract, and admin wireframes before implementation.

## 11. Data/API/security dependencies

Before implementation, reconcile the page behavior with:
- Article and Article Category entities and publication fields.
- Public list/detail API response shape and pagination metadata.
- Public filtering/category query contract, if filters are approved.
- Admin create/update/publish validation.
- Unique slug enforcement and redirect persistence.
- Media storage, file authorization, image processing, and alt-text persistence.
- Rich-text sanitization and safe rendering rules.
- Cache invalidation/revalidation after publish, unpublish, edit, or slug change.
- Sitemap generation and canonical URL handling.
- Authorization for draft preview and admin endpoints.
- Rate limits/abuse controls for admin login and upload operations.

Do not introduce a database migration or API behavior solely from this wireframe. The approved technical design must be updated first.

## 12. Design System mapping

Use existing shared components and tokens; do not create one-off visual styles without reason.

| Page element | Shared component/token mapping |
|---|---|
| Header/footer/breadcrumb | Public Header, Main Navigation, Footer, Breadcrumb |
| Page title and intro | Typography tokens, Section Header, Container |
| Category navigation | Accessible navigation/filter control; selected and focus-visible states |
| Article card | Article Card, Image, Typography, semantic metadata |
| Pagination | Pagination component with current/disabled/focus states |
| Article body | Typography scale, content spacing, semantic headings/lists/links |
| Table of contents | Disclosure/navigation pattern; optional |
| Related article cards | Article Card |
| Service CTA | CTA Section / Button variants |
| Loading/error/empty | Skeleton, Error State, Empty State |
| Images | Image component, aspect-ratio tokens, alt-text rules |

Final brand colors, exact type scale, image crop, container widths, and card styling remain governed by the approved brand review and visual design process.

## 13. Content required from client

Before publication, obtain and approve:
- Article titles and full Persian copy.
- Accurate technical information and owner review.
- Excerpts/summaries.
- Category names and their editorial purpose, if categories are used.
- Real author/byline details, only if displayed.
- Accurate publication/update dates.
- Cover and inline images with usage rights.
- Image alt descriptions and captions where needed.
- Related service mapping, if any.
- SEO title/description where required.
- Permission for any named customer, property, brand, or project mentioned.

No placeholder article or invented technical advice may be published as real content.

## 14. Acceptance criteria

1. `/blog` and `/blog/[slug]` are covered and match the approved sitemap.
2. Desktop, tablet, and mobile layouts preserve hierarchy and usability.
3. Article cards have defined anatomy, responsive behavior, and accessible navigation.
4. Category controls appear only when justified by real published content; search is not added without scope approval.
5. Pagination behavior is defined and does not expose unpublished records.
6. Article detail has a readable constrained content column and semantic heading hierarchy.
7. Table of contents, related articles, related services, and CTA are optional and omitted when their prerequisites are absent.
8. Draft, inactive, deleted, and unpublished articles are not publicly accessible or included in sitemap.
9. Loading, success, empty, category-empty, error, invalid-pagination, and not-found states are specified.
10. SEO title/description, canonical, Open Graph, sitemap, slug redirects, and structured-data constraints are documented.
11. Rich text and media are rendered safely; arbitrary scripts/unsafe embeds are not allowed by default.
12. Persian RTL, mixed-script text, keyboard navigation, focus, contrast, screen-reader semantics, reduced motion, and zoom/reflow requirements are explicit.
13. Admin publishing dependencies and unresolved schema/API decisions are identified.
14. No fabricated author, publication date, category, media, claim, rating, or article copy is introduced.
15. Related project documentation and status registers are updated in the same change.
16. Documentation review is reported accurately; no application tests or deployment are claimed for this documentation-only deliverable.

## 15. QA checklist for visual-design and implementation handoff

- [ ] Blog listing desktop/tablet/mobile layouts reviewed.
- [ ] Article detail desktop/tablet/mobile layouts reviewed.
- [ ] Long and short Persian titles tested.
- [ ] Missing cover, summary, date, category, and author cases reviewed.
- [ ] Empty archive and empty category states reviewed.
- [ ] Pagination and category navigation tested with keyboard.
- [ ] Draft/unpublished/inactive/deleted access rules verified.
- [ ] Article body sanitization and safe media behavior verified in implementation.
- [ ] Table of contents behavior tested where present.
- [ ] Related service link never points to inactive/draft service.
- [ ] Canonical, sitemap, metadata, Open Graph, and redirects verified.
- [ ] RTL, mixed Persian/Latin strings, focus, contrast, screen reader, reduced motion, and zoom/reflow reviewed.
- [ ] Real content and image rights approved by the client.

## 16. Open decisions and follow-up

| Decision | Current status | Required owner/action |
|---|---|---|
| Category cardinality and taxonomy | Open | Product/data design before implementation |
| Article body storage/editor format | Open | Architecture/API/security reconciliation |
| Author/byline support | Open | Client/product decision |
| Scheduled publishing semantics | Not included by default | Explicit scope decision if required |
| Preview workflow | Not assumed | Admin UX and security decision if required |
| Pagination size and category URL pattern | Open | API/SEO decision |
| Publication/update date semantics | Open | Data model and editorial decision |
| Related-service/article persistence | Optional | Data/API design before implementation |
| Final cover image ratios and typography | Proposed here | Visual design with approved assets |

**Next design stage:** 10.6 — About page, after this Stage 10.5 specification is reviewed and merged.

## Implementation mapping — eight-article editorial increment — 2026-12-25

The current PR #79 implementation maps the approved public Blog/Article Detail route family to:

- `/blog`: curated listing of eight original Persian educational guides.
- `/blog/[slug]`: static detail rendering for the eight explicit registered slugs only; unknown slugs remain 404.
- Typed content source: `src/lib/articles.ts`; bespoke local SVG artwork: `src/components/article-artwork.tsx`.
- Each guide has a distinct lead, 4–5 structured sections, takeaways, reading-time estimate, date, technical references and three distinct related-article links without a self-link.
- No fabricated human author, client case, portfolio project, credential, service promise, price or performance claim. The UI uses the neutral editorial label «راهنمای آموزشی».
- Browser evidence: all eight article routes, related links, unknown-slug 404, responsive matrix and Chromium axe WCAG 2.2 AA passed on the exact current docs-synchronized PR head. Manual screenshot review covers article detail at 360px, 768px and 1440px.
- The implementation is static/code-managed. The wireframe's open CMS, body-storage, authoring, scheduling, media and publication-workflow decisions remain open for the later admin/API/data scope; this increment does not claim those capabilities.
- Canonical, robots and sitemap inclusion remain gated by Production mode, explicit `PUBLIC_INDEXING_ENABLED=true`, and a validated HTTPS `NEXT_PUBLIC_SITE_URL`. Preview is not indexable.
