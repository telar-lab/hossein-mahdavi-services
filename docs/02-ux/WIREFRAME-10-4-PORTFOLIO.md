# Stage 10.4 — Portfolio Listing and Portfolio Detail

**Project:** HM-SERVICE-001  
**Stage:** 10.4  
**Version:** 2.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Routes:** `/portfolio`, `/portfolio/[slug]`  
**Dependencies:** Project Charter, PRD, Sitemap and User Flows, UI/UX Specification, Design System, Wireframes 10.1–10.3.

> **Current visual baseline (2026-12-25):** The owner confirms that the current homepage/template has been shown to and liked by the client. Preserve its composition and use its source-derived visual language as the public-site baseline. The A/B/C exploratory art directions and any conflicting generic palette suggestions in older drafts are superseded. Apply the actual tokens and shared patterns documented in [OWNER-ACCEPTED-HOMEPAGE-BASELINE.md](OWNER-ACCEPTED-HOMEPAGE-BASELINE.md). Keep this page's own information architecture, content hierarchy, responsive behavior and task-specific layout; do not copy the homepage section structure mechanically. Do not redesign the accepted homepage without a concrete, documented defect. This note does not approve unverified business content or Production publication.

> This is the authoritative page-level UX and implementation handoff for Stage 10.4. It does not represent a Figma file, deployed page, or real portfolio content. The owner has elected not to require visual previews in chat; design decisions are therefore recorded here in sufficient detail for implementation.

## 1. Product intent and design principles

The portfolio should help a prospective customer understand the kinds of technical work the business actually performs, inspect credible examples, and move naturally toward the relevant service or request form.

Design priorities:
1. Trust through real, permission-cleared work evidence.
2. Image-led presentation with calm, editorial hierarchy rather than a noisy marketing template.
3. Fast scanning on mobile and comfortable reading on desktop.
4. Clear paths to a service detail page or service request.
5. Consistency with the shared public shell and Design System.
6. No fabricated project, customer, brand, certification, location, date, result, rating, or testimonial.

### 1.1 Visual direction

Use a contemporary, premium technical-services aesthetic:
- Persian-first RTL typography with Vazirmatn as the current font candidate.
- Warm/neutral page surfaces, clear text contrast, restrained borders, and generous whitespace.
- Strong but controlled heading hierarchy; concise supporting text.
- Consistent image crops and a visually coherent portfolio grid.
- Subtle card hover/focus feedback; no excessive shadows, glass effects, ornamental gradients, or motion-heavy interactions.
- Use the semantic Design System tokens. Final brand colors must be derived from the client's approved logo/brand assets; this specification does not declare a final brand palette.
- Use real approved project images. In non-production design/development contexts, use clearly labeled neutral placeholders only.

### 1.2 Layout and responsive tokens

Use existing Design System breakpoints as the baseline:
- Mobile: below 640px.
- Tablet: 640–1023px.
- Desktop: 1024px and above.
- Wide: 1280px and above.

Proposed layout behavior, to be implemented through shared tokens/components:
- Centered content container with a comfortable reading width.
- Page gutters scale from compact mobile padding to wider desktop padding.
- Listing grid: 1 column on narrow mobile; 2 columns on tablet and medium desktop; 3 columns on wide desktop when card width remains usable.
- Detail reading column: constrained to a readable line length; do not stretch long Persian paragraphs across the full viewport.
- Avoid horizontal overflow at all supported widths and at 200% zoom.

## 2. Routes and navigation contract

| Route | Purpose | Public visibility |
|---|---|---|
| `/portfolio` | Browse published work | Always available; may show a genuine empty state |
| `/portfolio/[slug]` | Read one project | Only published, active, approved records |

Navigation:
- Main navigation includes a Portfolio entry only while the portfolio route is part of the approved public sitemap.
- Breadcrumbs: Home → Portfolio; detail: Home → Portfolio → Project title.
- Listing cards navigate to their matching detail route.
- A related service link navigates to the matching active, published service detail route.
- A service-specific CTA navigates to `/request-service` with that service preselected using the approved request-form contract.
- If no valid service relation exists, use the generic `/request-service` route.
- Phone/WhatsApp actions, if included in the shared shell, remain external actions; they do not create or capture a request automatically.

## 3. Portfolio listing — `/portfolio`

### 3.1 Page hierarchy

Order:
1. Shared public header.
2. Breadcrumb.
3. Page introduction.
4. Optional service/category filter row.
5. Portfolio card grid.
6. Pagination, only when needed.
7. Contextual request CTA.
8. Shared footer.

### 3.2 Header and introduction

- Reuse the global public header; do not create a page-specific navigation system.
- H1: «نمونه‌کارها» or the approved equivalent.
- Supporting introduction: one short, factual paragraph about viewing examples of completed work. Do not claim a number of projects, years of experience, coverage, or specialization unless verified.
- Keep the heading and introduction visually prominent but compact enough that the first project cards appear without excessive scrolling on common desktop widths.
- On mobile, place the title and supporting text before any filter controls.

### 3.3 Filters

Filters are conditional, not mandatory:
- Do not display a filter bar if the published portfolio has no meaningful service categories.
- If categories exist, derive them from active, published service taxonomy or an explicitly approved portfolio category model; do not create arbitrary labels.
- Include an «همه» option only when it represents a real unfiltered view.
- Selected state must be programmatically exposed and visually distinguishable without color alone.
- Filters must work with keyboard and touch.
- Use URL query parameters for shareable/filterable states when the API and SEO contract support them.
- Do not add a free-text search box in Phase 1 unless a real content-volume need and scope approval justify it.
- On narrow mobile screens, use a wrapping chip group or an accessible horizontal scroller with clear affordance; never clip options without a way to reach them.

### 3.4 Portfolio card anatomy

Each card may contain:
1. Featured image with a consistent 4:3 display ratio.
2. Optional service/category label, only when valid.
3. Project title.
4. Short factual summary, clamped to a consistent visual length.
5. Text link «مشاهده پروژه» or equivalent with a clear directional icon.

Rules:
- The title is the primary link to the detail page.
- Do not nest interactive links inside another clickable card. If the card surface is made clickable, it must be a single anchor with no nested controls; the preferred baseline is a title/action link.
- Do not show empty metadata labels.
- Card heights should align within a row without truncating important meaning.
- Long titles and mixed Persian/Latin content must wrap safely.
- Images use a reserved aspect ratio and responsive sizes to prevent layout shift.
- Hover may apply a subtle image scale or border/shadow change; focus-visible must provide an equally clear non-hover cue.
- On touch devices, all actions must be visible without hover.
- Card images are decorative only when the title/link provides the same information; otherwise provide accurate alt text.

### 3.5 Grid behavior

| Viewport | Columns | Behavior |
|---|---:|---|
| Narrow mobile (<640px) | 1 | Full-width cards; comfortable vertical spacing |
| Tablet (640–1023px) | 2 | Equal-width cards; maintain readable summaries |
| Desktop (1024–1279px) | 2 or 3 | Choose based on container width; never force narrow cards |
| Wide (≥1280px) | 3 | Three-column grid where image and text remain legible |

The grid must reflow based on available width rather than assuming fixed device dimensions.

### 3.6 Pagination

- Use conventional pagination when the result set exceeds the agreed page size.
- Do not use infinite scroll as the only navigation method.
- Each page state must have a stable, shareable URL and server-rendered/crawlable content.
- Expose current page with `aria-current="page"`.
- Previous/next controls need descriptive accessible names and correct disabled states.
- Preserve active filter parameters while navigating pages.
- Do not render pagination when there is only one page.
- Page size is an API/product decision and must not be hard-coded from this UX document alone.

## 4. Portfolio detail — `/portfolio/[slug]`

### 4.1 Page hierarchy

Order:
1. Shared public header.
2. Breadcrumb.
3. Project title and short summary.
4. Valid service relation and optional approved project facts.
5. Main project image.
6. Project description/scope.
7. Gallery, if multiple approved images exist.
8. Related service and request CTA.
9. Related projects, only when useful and available.
10. Shared footer.

### 4.2 Title and project summary

- One H1 per page, using the project title.
- Summary is concise and factual; do not turn it into a promotional claim unsupported by evidence.
- Service/category is displayed only when its relation is valid and the related service is active and published.
- Date, location, brand, customer name, equipment model, and project metrics are optional and hidden unless approved for publication.
- Never display an empty metadata row or placeholder such as «نامشخص» on a public page.

### 4.3 Hero media

- Use the approved featured image with a responsive crop; default source ratio should preserve the original subject and avoid cropping essential technical details.
- Desktop presentation may use a wide 16:9/3:2 container when the source image supports it; portrait or detail-heavy photos must retain their natural focal area.
- Mobile uses full available content width and avoids side-by-side image/text compression.
- Reserve intrinsic dimensions/aspect ratio before image load.
- Use responsive image sizes and modern formats where supported.
- Hero image is not lazy-loaded if it is the page's primary above-the-fold image; below-the-fold gallery media may be lazy-loaded.
- Alt text must describe the visible project evidence, not add claims that are absent from the image or approved copy.

### 4.4 Description and project information

- Main text uses a constrained reading column and comfortable Persian line height.
- Use semantic headings for meaningful sections such as «شرح پروژه» or «جزئیات اجرا» only when content exists.
- Do not create a long list of project facts merely to fill space.
- Any work scope, challenge, process, equipment, or result must be supplied/verified by the business owner.
- If the project description is brief, keep the page concise rather than adding fabricated sections.

### 4.5 Gallery

- Show a gallery only when there are additional approved images.
- Use a responsive grid: 2–3 columns on wide screens as image count and aspect ratios permit; 1–2 columns on mobile.
- Preserve image focal points and avoid forcing a uniform crop that removes relevant technical detail.
- Captions are optional and appear only when supplied and approved.
- Baseline behavior is a responsive image grid. A lightbox is optional and should be implemented only if it includes keyboard navigation, focus management, Escape-to-close, an accessible close control, meaningful image descriptions, and focus restoration.
- If those accessibility requirements cannot be met, do not implement a lightbox; use ordinary linked or inline images.

### 4.6 Related service and CTA

- If a valid active/published related service exists, show a compact service panel with a link to that service.
- Primary CTA: request the same service, preselecting the service type in the request form.
- Secondary CTA: browse all services or return to portfolio.
- If no valid service relation exists, show a generic service-request CTA.
- CTA labels must describe the action; avoid vague labels such as «بیشتر».
- Do not promise a response time or availability unless approved.

### 4.7 Related projects

- Optional. Show only when there are other published, active projects with a meaningful relation, such as the same service.
- Exclude the current project.
- Do not repeat the same item or show an empty carousel/section.
- Keep the section visually subordinate to the current project and CTA.
- A simple responsive card row/grid is preferred over autoplay or auto-advancing carousels.

## 5. Responsive and interaction behavior

### Mobile
- Single-column reading flow.
- Compact header and accessible mobile navigation.
- Breadcrumb may wrap to multiple lines; never truncate the current page title without an accessible alternative.
- Filters wrap or scroll accessibly.
- Images remain full-width within the content container.
- CTA is visible in the content flow. A fixed bottom CTA is not part of the baseline because it can obscure content and browser controls; consider only after usability testing.
- Touch targets meet the Design System accessibility guidance.

### Tablet
- Two-column listing grid where card width allows.
- Detail content remains single-column unless a side panel is genuinely useful at the available width.
- Avoid cramped side-by-side metadata and image layouts.

### Desktop and wide
- Use the shared page container and spacing tokens.
- Listing uses two or three columns depending on usable width.
- Detail may use a main content column plus a compact facts/CTA panel on the inline-start side only when enough verified facts exist. Do not reserve empty sidebar space.
- Maintain clear hierarchy and a constrained text measure.

### Motion
- Use short, purposeful transitions for hover/focus/expand states.
- Respect `prefers-reduced-motion`.
- No auto-advancing carousel, scroll-jacking, or motion that delays reading or navigation.

## 6. Page states and edge cases

### Listing states

| State | Expected behavior |
|---|---|
| Initial loading | Skeleton cards with reserved image dimensions; do not show fake project titles |
| Success | Only published, active, approved projects |
| Empty archive | Friendly explanation and CTA to services/request; no invented examples |
| Empty filter result | Explain that no projects match the selected category; provide a clear reset action |
| Error | Safe message and retry action; preserve selected filter/page where possible |
| Invalid page parameter | Normalize to a valid page or show a safe empty/not-found behavior consistent with API contract; never expose stack details |
| Pagination boundary | Correct disabled/hidden previous/next controls |
| Missing optional image | Use a neutral placeholder only if publication without imagery is explicitly allowed; otherwise do not publish the item |

### Detail states

| State | Expected behavior |
|---|---|
| Loading | Page skeleton with stable media dimensions |
| Success | Approved project content and valid optional relations |
| Unknown slug | Not Found (404) |
| Draft/unpublished/inactive/deleted/unapproved | Same public Not Found behavior; do not leak record existence |
| Missing optional summary/date/location/service | Omit the field/section |
| Missing hero image | Only render a text-led page if publication without media is explicitly approved; otherwise keep item unpublished |
| Related service unavailable | Omit the relation and use generic request CTA |
| Related projects unavailable | Omit the section |
| Server error | Safe error page with route back to portfolio; log diagnostic details privately |

## 7. Content model and publication dependencies

The exact database schema remains governed by Database Design and the implementation ADR. This page specification expects the following logical data:

Required for publication:
- Stable record identifier.
- Unique public slug.
- Title.
- Approved description or meaningful summary.
- Published status.
- Active status (or equivalent visibility rule).
- Approved featured media, unless text-only publication has been explicitly approved.
- Content approval/usage permission evidence managed outside public display.

Optional:
- Summary.
- Related service identifier.
- Project date.
- Location (only with permission).
- Customer/business name (only with permission).
- Gallery media and ordering.
- Captions and alt text.
- SEO title and description.
- Display order.

Publication invariants:
- Only records that are published, active, and approved may appear in public list/detail/related content/sitemap.
- Draft, inactive, soft-deleted, or unapproved records return the same public not-found behavior.
- Public API responses must not expose internal notes, private customer data, moderation details, file-storage paths, or admin-only fields.
- A missing/deactivated related service must not break historical portfolio content; omit the relation and keep the generic CTA.
- Slugs must be unique within the public portfolio route space.
- Slug changes require a redirect policy; avoid loops/chains and preserve the canonical destination.
- Unpublishing or deactivation must remove the item from listing, related content, sitemap, and public detail access according to cache/revalidation rules.

## 8. Admin dependencies

The Phase 1 Portfolio management interface must support, subject to the approved database/API contract:
- List/search/filter records with clear publication status.
- Create and edit a project.
- Generate or edit a unique slug with collision feedback.
- Edit title, summary, and description.
- Link an active service optionally.
- Upload/select a featured image and ordered gallery images.
- Store alt text and optional captions.
- Record optional date/location only when approved for publication.
- Save as draft and publish/unpublish.
- Activate/deactivate without destructive data loss.
- Set SEO title/description.
- Preview public page only if a secure preview workflow is designed; do not expose drafts through public endpoints.
- Confirm destructive actions and retain redirects when a slug changes.

The admin must prevent publishing when required content/media/permission checks are incomplete. Do not assume the exact rich-text editor or media-storage technology here; those are architecture/security decisions.

## 9. SEO, rendering, and performance

- Public list/detail pages must render meaningful crawlable HTML using the final SEO-capable rendering architecture.
- Listing title and description must be unique and factual.
- Detail title, description, canonical URL, and Open Graph media should use approved content.
- Include only published, active, approved project URLs in sitemap.
- Draft/unpublished/private previews must be inaccessible without admin authorization and must not be indexed.
- Use a 404 for unknown or non-public slugs; do not expose private record existence.
- Slug changes create permanent redirects where appropriate; avoid redirect chains and loops.
- Use semantic landmarks and heading order.
- Use responsive image delivery, intrinsic dimensions, compression, and lazy loading for below-the-fold media.
- Avoid layout shifts and unnecessary client-side JavaScript.
- Use structured data only when a schema is justified by real visible content. Do not fabricate Review, AggregateRating, LocalBusiness facts, customer identity, or project claims.
- Canonical, sitemap, metadata, and redirect behavior must be tested against the actual deployment URL strategy.

## 10. Accessibility and RTL requirements

Target WCAG 2.2 AA:
- Correct `lang="fa"` and RTL document direction.
- Use logical CSS properties and review directional icons in context.
- Isolate phone numbers, Latin brands/models, URLs, and mixed-script fragments using suitable bidi handling.
- Breadcrumbs, filters, pagination, cards, gallery controls, and CTAs must work by keyboard.
- Provide visible focus indicators and logical focus order.
- Do not rely on color alone for selected filters or status.
- Images require meaningful alt text when informative; decorative images use empty alt text.
- Buttons/links need descriptive accessible names.
- Dynamic filter/pagination updates need appropriate status announcements when navigation does not reload the page.
- At 200% zoom and narrow widths, content must reflow without loss of information or horizontal page scrolling.
- Respect reduced-motion settings.
- Verify long Persian titles, missing optional fields, Latin model numbers, phone numbers, and URLs in actual browsers and assistive technology.

## 11. API and security dependencies

Before implementation, reconcile this specification with API Contract, Database Design, Authentication & Security, and the final architecture decision.

Expected public behavior:
- Paginated listing returns only published/active/approved records.
- Optional filters accept only known, valid category/service identifiers.
- Detail lookup by slug returns only public records; private states are indistinguishable from unknown slugs.
- Related service and project data are filtered by public visibility.
- Public responses expose only fields required by the page.
- Pagination parameters are validated and bounded.
- Cache invalidation/revalidation occurs after publish, unpublish, edit, media replacement, or slug change.

Security:
- Admin create/update/publish/upload operations require authenticated authorization.
- Validate uploads by size, extension, MIME/content, and safe processing; store with generated names.
- Do not expose private media paths or internal storage identifiers.
- Sanitize rich text and escape output; arbitrary scripts/unsafe embeds are not permitted by default.
- Protect state-changing admin actions using the selected authentication/CSRF model.
- Rate-limit sensitive admin authentication and upload endpoints according to the final threat model.

No migration or endpoint behavior should be implemented solely from this wireframe; approved architecture and API/database documents govern implementation.

## 12. Design System mapping

| Page element | Shared component/token |
|---|---|
| Header/footer/breadcrumb | Public Header, Main Navigation, Footer, Breadcrumb |
| Page title and intro | Typography tokens, Section Header, Container |
| Filter row | Accessible Filter/Chip control; only when justified |
| Portfolio grid | Responsive Grid |
| Portfolio card | Portfolio Card, Image, Typography, Link |
| Pagination | Pagination with current/disabled/focus states |
| Hero media | Responsive Image with reserved aspect ratio |
| Gallery | Image Gallery; accessible Lightbox only if implemented to requirements |
| Project facts | Metadata list; omit absent values |
| Related service/CTA | Service Card or compact CTA Section |
| Related projects | Portfolio Card grid |
| Loading/error/empty | Skeleton, Error State, Empty State |
| Buttons/links | Existing semantic button/link variants and focus tokens |

Use semantic tokens rather than raw values. Do not introduce a page-specific palette or one-off component style.

## 13. Content and assets required from client

For each project proposed for publication:
- Approved project title.
- Accurate summary and description.
- Related service, if applicable.
- Real project photographs and usage/publication permission.
- Accurate alt text and optional captions.
- Date/location/customer identity only if the owner approves publication.
- Brands, equipment models, project scope, and outcomes only if verified.
- Confirmation that no private address, phone, customer data, or sensitive site details are exposed.

If there are no approved portfolio items, publish the designed empty state rather than invented sample projects.

## 14. Acceptance criteria

1. `/portfolio` and `/portfolio/[slug]` are defined and match the approved Sitemap.
2. Listing hierarchy, card anatomy, grid behavior, navigation, filters, and pagination are implementation-ready.
3. Detail hierarchy, hero media, description, optional facts, gallery, related service, and CTA behavior are implementation-ready.
4. Mobile, tablet, desktop, and wide behavior is explicit.
5. Loading, success, empty archive, empty filter, error, pagination boundary, and not-found states are specified.
6. Only published, active, approved records are public; all other states are hidden and return safe not-found behavior.
7. No fabricated project content, imagery, customer identity, dates, locations, brands, credentials, or outcomes are introduced.
8. Optional fields and sections disappear cleanly when data is absent.
9. Related service links are valid; the request CTA preselects the service using the approved request-form contract.
10. Images reserve dimensions, use responsive delivery, and have appropriate alt text.
11. SEO metadata, canonical, sitemap inclusion, Open Graph, and slug redirects follow publication rules.
12. Public API responses exclude private/admin-only fields; upload and publishing security dependencies are explicit.
13. RTL, mixed-script text, keyboard navigation, focus, contrast, screen-reader semantics, reduced motion, and zoom/reflow requirements are testable.
14. Every visible CTA/control has a defined destination or behavior.
15. Admin content-management dependencies are recorded without inventing unresolved schema/editor decisions.
16. Design System components/tokens are reused; final brand colors remain pending approved brand assets.
17. Project Status and Document Transfer Register are updated in the same PR.
18. Documentation review is reported accurately; no application build, test, or deployment is claimed for this documentation-only stage.

## 15. QA checklist

- [ ] Listing page hierarchy and first-viewport density reviewed.
- [ ] Detail page reading width and content hierarchy reviewed.
- [ ] Narrow mobile, mobile landscape, tablet, desktop, and wide layouts reviewed.
- [ ] 200% zoom and long Persian title wrapping reviewed.
- [ ] One, two, three, and many project-card cases reviewed.
- [ ] Empty archive and empty filter states reviewed.
- [ ] Filters hidden when categories are not meaningful.
- [ ] Pagination URL, filter preservation, current page, and boundary behavior reviewed.
- [ ] Missing summary, service, date, location, hero image, and gallery cases reviewed.
- [ ] Draft, inactive, deleted, and unapproved project visibility rules reviewed.
- [ ] Related service unavailable and related projects absent cases reviewed.
- [ ] CTA destinations and service preselection contract reviewed.
- [ ] Image aspect ratios, focal points, alt text, loading, and layout shift reviewed.
- [ ] Breadcrumb, links, filter, pagination, and optional lightbox keyboard behavior reviewed.
- [ ] RTL and mixed Persian/Latin/number content reviewed.
- [ ] Focus, contrast, screen-reader names/announcements, and reduced motion reviewed.
- [ ] Canonical, metadata, sitemap, Open Graph, 404, and slug redirects reviewed.
- [ ] Public API field exposure and upload/security dependencies reconciled before implementation.
- [ ] Real client content and image publication rights approved before Production.

## 16. Open implementation decisions

| Decision | Status | Required resolution |
|---|---|---|
| Final brand palette and exact type scale | Pending client logo/brand review | Apply approved Design System tokens |
| Portfolio category model | Open | Decide from real portfolio/service taxonomy |
| Listing page size | Open | Align API, content volume, and performance |
| Filter query URL format | Open | Align SEO and API contract |
| Text-only project publication | Not allowed by default | Explicit owner approval if needed |
| Gallery lightbox | Optional, not baseline | Only if accessible implementation is justified |
| Rich-text editor/storage | Open | Architecture, sanitization, and API decision |
| Media storage and processing | Open | Host capability and security verification |
| Slug redirect persistence | Required behavior; storage mechanism open | Database/API architecture decision |
| Secure draft preview | Not assumed | Separate admin security/UX decision if required |

**Next stage:** 10.5 — Blog Listing and Article Detail. It remains blocked until this stage is reviewed, merged, and the project registers are reconciled.
