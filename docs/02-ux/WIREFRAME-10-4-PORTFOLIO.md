# Wireframe 10.4 — Portfolio Listing and Portfolio Detail

**Project:** HM-SERVICE-001  
**Stage:** 10.4  
**Version:** 1.0.0  
**Status:** Textual structural wireframe specification completed; visual design/Figma is a separate, pending deliverable  
**Dependencies:** Project Charter, PRD, Sitemap, UI/UX Specification, Design System, Wireframes 10.1–10.3.

> This stage's textual structural wireframe specification is complete. It is not a Figma file or final visual mockup; visual design remains a separate deliverable. All portfolio content and images must be real and approved by the client.

## 1. Page goals

### Portfolio Listing
- Show real examples of completed work to help visitors understand the type and quality of services.
- Connect each project to its relevant service where that relationship is known.
- Provide a clear path from a project to the relevant service or request form.
- Never create the impression that placeholder projects are completed customer work.

### Portfolio Detail
- Explain one real project with enough context to be useful.
- Show approved photographs in a clear gallery.
- Link to the relevant service and request flow.
- Avoid unsupported claims about project scale, duration, results, brands, or customer identity.

## 2. Route and data contract

- Listing route: /portfolio
- Detail route: /portfolio/[slug]

A public portfolio item requires:
- Unique slug
- Title
- Published state
- Approved real project content
- At least one approved image or a deliberately designed text-led presentation
- Optional summary, description, service relation, project date, gallery, captions, and alt text
- SEO title/description where appropriate

Only published and active portfolio items are public. Draft, inactive, soft-deleted, or unapproved items must not appear in public listings, detail routes, related content, or sitemap.

If an item is linked to a service, the service relation must not cause an inactive/draft service to become publicly visible. A deleted/deactivated service must not break historical portfolio content.

## 3. Portfolio Listing — Desktop wireframe

Suggested structure:

    ┌──────────────────────────────────────────────────────────────┐
    │ Header / Logo / Main Navigation / Request CTA                │
    ├──────────────────────────────────────────────────────────────┤
    │ Breadcrumb: Home  /  Portfolio                               │
    │                                                              │
    │                 نمونه‌کارها و پروژه‌ها                       │
    │        Short introduction based on verified business facts   │
    ├──────────────────────────────────────────────────────────────┤
    │ [All projects] [Service category filters if justified]       │
    ├──────────────────────────────────────────────────────────────┤
    │ ┌────────────────┐  ┌────────────────┐  ┌────────────────┐   │
    │ │ Project image  │  │ Project image  │  │ Project image  │   │
    │ │                │  │                │  │                │   │
    │ ├────────────────┤  ├────────────────┤  ├────────────────┤   │
    │ │ Project title  │  │ Project title  │  │ Project title  │   │
    │ │ Short summary  │  │ Short summary  │  │ Short summary  │   │
    │ │ Service label  │  │ Service label  │  │ Service label  │   │
    │ │ View project → │  │ View project → │  │ View project → │   │
    │ └────────────────┘  └────────────────┘  └────────────────┘   │
    │                                                              │
    │                 [Pagination if needed]                       │
    ├──────────────────────────────────────────────────────────────┤
    │ CTA: Need a similar service? / Request Service               │
    ├──────────────────────────────────────────────────────────────┤
    │ Footer                                                       │
    └──────────────────────────────────────────────────────────────┘

### Desktop behavior
- Main content uses the shared page container.
- Default grid: three columns on wide desktop; two columns where available width is insufficient.
- Card image aspect ratio is consistent within the listing.
- Card title and summary have safe wrapping and consistent card alignment.
- The whole card may be clickable only if the interaction remains accessible; an explicit title/link must remain available.
- Service/category filters are optional. Do not show empty or meaningless filters. Only add them when the client provides enough portfolio items and valid service categorization.
- Pagination is preferred over an unbounded page when content volume grows. Initial page size is a design proposal, not a final API constant.

## 4. Portfolio Listing — Mobile wireframe

    ┌──────────────────────────────┐
    │ Logo                 Menu    │
    ├──────────────────────────────┤
    │ Home / Portfolio             │
    │                              │
    │ نمونه‌کارها                  │
    │ Short verified introduction  │
    │                              │
    │ [Category filter if needed]  │
    │                              │
    │ ┌──────────────────────────┐ │
    │ │       Project image      │ │
    │ ├──────────────────────────┤ │
    │ │ Project title            │ │
    │ │ Short summary            │ │
    │ │ Service label            │ │
    │ │ مشاهده پروژه ←           │ │
    │ └──────────────────────────┘ │
    │                              │
    │ ┌──────────────────────────┐ │
    │ │       Project image      │ │
    │ ├──────────────────────────┤ │
    │ │ Project title            │ │
    │ │ Short summary            │ │
    │ │ Service label            │ │
    │ │ مشاهده پروژه ←           │ │
    │ └──────────────────────────┘ │
    │                              │
    │ [Load more or pagination]    │
    │                              │
    │ CTA / Request Service        │
    ├──────────────────────────────┤
    │ Footer                       │
    └──────────────────────────────┘

### Mobile behavior
- Single-column cards.
- Filter controls, if present, must be compact and keyboard/screen-reader accessible; horizontal overflow must not hide choices.
- Images must have reserved dimensions to prevent layout shift.
- Avoid hover-only actions.
- Pagination/load-more must have a clear accessible label and preserve navigation semantics.

## 5. Portfolio Detail — Desktop wireframe

    ┌──────────────────────────────────────────────────────────────┐
    │ Header                                                       │
    ├──────────────────────────────────────────────────────────────┤
    │ Breadcrumb: Home / Portfolio / Project Title                 │
    │                                                              │
    │ Project Title                                                │
    │ Short verified summary                                       │
    │ Service: [Related service link, if valid]                    │
    ├──────────────────────────────────────────────────────────────┤
    │ ┌─────────────────────────────────────┐ ┌──────────────────┐ │
    │ │                                     │ │ Project facts    │ │
    │ │       Main project image            │ │ Service          │ │
    │ │                                     │ │ Date if known     │ │
    │ └─────────────────────────────────────┘ │ Location if      │ │
    │                                         │ client-approved  │ │
    │                                         └──────────────────┘ │
    ├──────────────────────────────────────────────────────────────┤
    │ Project description / verified scope                         │
    │                                                              │
    │ Gallery                                                      │
    │ ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
    │ │ Image        │  │ Image        │  │ Image        │         │
    │ └──────────────┘  └──────────────┘  └──────────────┘         │
    │                                                              │
    │ Related service / Learn more                                 │
    │ CTA: Request this service                                    │
    ├──────────────────────────────────────────────────────────────┤
    │ Related projects (only if available)                         │
    ├──────────────────────────────────────────────────────────────┤
    │ Footer                                                       │
    └──────────────────────────────────────────────────────────────┘

### Detail behavior
- The main image is prominent and uses an approved crop.
- Gallery images open in an accessible lightbox only if implemented with keyboard navigation, focus management, close behavior, and alt text; otherwise use a simple responsive image grid.
- Captions are optional and only shown when supplied.
- Project facts (date, location, service, brand) are omitted when not confirmed; do not render empty labels.
- Related service CTA preselects that service in /request-service.
- If there is no valid related service, use the generic request route.
- Related projects are optional and should not render an empty section.

## 6. Portfolio Detail — Mobile wireframe

    ┌──────────────────────────────┐
    │ Logo                 Menu    │
    ├──────────────────────────────┤
    │ Breadcrumb                   │
    │ Project title                │
    │ Short verified summary       │
    │ Service link (if available)  │
    │                              │
    │ ┌──────────────────────────┐ │
    │ │      Main project image  │ │
    │ └──────────────────────────┘ │
    │                              │
    │ Project description          │
    │                              │
    │ Project information          │
    │ Service / Date / Location    │
    │ (only confirmed fields)      │
    │                              │
    │ Gallery                      │
    │ ┌──────────────────────────┐ │
    │ │          Image           │ │
    │ └──────────────────────────┘ │
    │ ┌──────────────────────────┐ │
    │ │          Image           │ │
    │ └──────────────────────────┘ │
    │                              │
    │ Related service              │
    │ [Request this service]       │
    │                              │
    │ Related projects if present  │
    ├──────────────────────────────┤
    │ Footer                       │
    └──────────────────────────────┘

## 7. States

### Listing
- Loading: skeleton cards with reserved image dimensions.
- Success: published/active projects.
- Empty: friendly message that no projects are currently published; do not fabricate sample work.
- Error: retry action without exposing server details.
- Pagination end: hide or disable further navigation clearly.

### Detail
- Loading: page skeleton.
- Success: approved project content.
- Not Found: 404 for unknown, draft, inactive, or deleted slug.
- Error: safe error message and route back to portfolio listing.
- Missing optional image: use a neutral designed fallback only if the project record is approved for publication without imagery; otherwise keep it unpublished.

## 8. SEO and performance

- Server-render or statically generate meaningful HTML for the listing and detail pages.
- Unique title and description for each published item where sufficient content exists.
- Canonical URL and Open Graph image based on approved media.
- Include only published/active portfolio routes in sitemap.
- Slug change creates a redirect and avoids redirect loops.
- Use semantic heading order, meaningful alt text, optimized responsive images, lazy-load below-the-fold images, and reserve aspect ratio.
- Do not use fabricated Review, AggregateRating, or unsupported project schema.
- Structured data is used only if a suitable schema is factually justified.

## 9. Admin and data dependencies

Admin Portfolio fields:
- Title and unique slug
- Summary and description
- Related service (optional)
- Featured image
- Gallery images with order
- Alt text and optional captions
- Project date (optional)
- Publication status
- Active/inactive state if required by the content model
- Display order
- SEO title and description

Publication validation:
- Required title and slug.
- Approved content and image rights.
- Image alt text for informative images.
- Published items are visible publicly only when active.
- Deactivation removes the item from listing, detail access, related sections, and sitemap without destroying historical request/service relations.

## 10. Acceptance criteria

1. Listing and detail routes are defined and match sitemap.
2. Listing shows only active and published portfolio records.
3. Detail route returns not-found for unpublished/inactive/deleted records.
4. Cards and gallery are responsive at mobile, tablet, desktop, and wide widths.
5. Images reserve layout dimensions and use optimized responsive delivery.
6. All informative images have meaningful alt text.
7. No fabricated or unapproved project content is displayed.
8. Optional project metadata is omitted when unavailable.
9. Related service links are valid and preselect the service in the request form.
10. Empty, loading, error, and not-found states are designed.
11. SEO metadata, canonical, sitemap inclusion, and slug redirects follow publishing rules.
12. Keyboard, focus, contrast, screen-reader, and reduced-motion behavior are tested.
13. Every CTA and gallery interaction has defined behavior and a test plan.

## 11. Content required from client

For each portfolio item: project title, real description, related service, approximate date if publishable, location only if approved, real photographs, image captions/alt descriptions, and permission to publish. Do not invent missing information.
