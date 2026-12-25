# Stage 10.6 — About Page

**Project:** HM-SERVICE-001  
**Stage:** 10.6  
**Version:** 1.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Route:** `/about`  
**Dependencies:** Project Charter, PRD, Sitemap and User Flows, UI/UX Specification, Design System, Wireframes 10.1–10.5.

> **Current visual baseline (2026-12-25):** The owner confirms that the current homepage/template has been shown to and liked by the client. Preserve its composition and use its source-derived visual language as the public-site baseline. The A/B/C exploratory art directions and any conflicting generic palette suggestions in older drafts are superseded. Apply the actual tokens and shared patterns documented in [OWNER-ACCEPTED-HOMEPAGE-BASELINE.md](OWNER-ACCEPTED-HOMEPAGE-BASELINE.md). Keep this page's own information architecture, content hierarchy, responsive behavior and task-specific layout; do not copy the homepage section structure mechanically. Do not redesign the accepted homepage without a concrete, documented defect. This note does not approve unverified business content or Production publication.

> This document is the implementation-ready design handoff for the About page. Separate visual previews in chat or a Figma artifact are not required by the owner. All public business facts, biographies, credentials, history, imagery, and claims must be confirmed and approved before publication.

## 1. Page purpose

The About page should answer three visitor questions:
1. Who provides the technical services?
2. What kind of work does the business actually undertake, and how does it approach that work?
3. What is the next useful step if the visitor needs help?

The page should establish credibility through clear, verified information—not generic marketing claims, fabricated statistics, or decorative trust badges.

### 1.1 Experience principles

- Persian-first RTL and mobile-first.
- Human, professional, calm, and technically credible.
- A strong editorial hierarchy with restrained visual decoration.
- Short, scannable sections; avoid a long wall of text.
- Reuse the same public header, footer, container, typography, and CTA patterns as the rest of the site.
- Show only sections supported by approved content.
- Never invent company history, years of experience, team size, qualifications, certifications, brands, customer logos, service areas, project counts, response times, or satisfaction rates.

### 1.2 Visual direction

Continue the shared visual direction established in Stages 10.4 and 10.5:
- Vazirmatn remains the Persian font candidate.
- Warm/neutral surfaces, high text contrast, generous whitespace, restrained borders, and subtle depth.
- Strong H1 and section-heading hierarchy.
- Use one prominent real image only when it adds genuine context; avoid decorative stock imagery.
- Use semantic Design System tokens. Final brand colors remain derived from the client's approved logo/brand assets.
- No excessive gradients, glass effects, fake award badges, animated counters, or generic corporate icon grids.
- Motion is subtle and respects `prefers-reduced-motion`.

## 2. Route and global navigation

| Route | Purpose | Visibility |
|---|---|---|
| `/about` | Explain the business using approved facts | Public |

- The shared main navigation links to `/about`.
- Breadcrumb: Home → About.
- Header/footer behavior is inherited from the shared public shell.
- Contextual links may point to active, published service pages, portfolio items, or `/request-service`.
- Phone and WhatsApp links remain external contact actions; they do not automatically create or store a service request.

## 3. Content readiness and publication rules

### 3.1 Minimum content for Production

Before the About page is published, obtain:
- Approved business/display name.
- A factual, owner-approved introductory paragraph.
- Confirmation of which service categories may be referenced.
- Approved contact/request CTA destination.
- Usage rights for every published image.

If the minimum approved content is unavailable, do not fill the page with generic claims or invented history. Keep the page in a controlled pre-publication state and prevent incomplete placeholder content from reaching Production.

### 3.2 Optional content

Only show the following when real, relevant, and approved:
- Business history or founding story.
- Owner/founder profile and portrait.
- Team members and roles.
- Years of experience or project counts, with a verifiable basis.
- Certifications, licenses, training, memberships, and partner brands.
- Work principles or service methodology.
- Service coverage/areas.
- Workshop, office, vehicle, tools, or real work photographs.
- Real portfolio preview.
- Customer testimonials or logos only with explicit permission and accurate attribution; these are not required by Phase 1.

Do not render empty section headings, blank metadata, fake profile cards, or generic placeholder statistics.

## 4. Page information architecture

Recommended order:
1. Shared public header.
2. Breadcrumb.
3. About hero: H1, approved introduction, primary CTA, optional real hero image.
4. Business introduction/story.
5. Work approach/principles, only if approved content exists.
6. Services overview, sourced from active and published services.
7. Verified credentials/brands/team, only when supplied and approved.
8. Real portfolio preview, only when published portfolio items exist.
9. Confirmed service coverage, only if approved and useful.
10. Closing CTA.
11. Shared footer.

Sections 5–9 are conditional. The page must remain visually balanced when one or more optional sections are omitted.

## 5. About hero

### 5.1 Desktop layout

- Use the shared page container.
- Two-column composition when a suitable real image is available:
  - RTL primary text column at inline-start/right: eyebrow/section label (optional), H1, concise introduction, primary CTA, optional secondary contact action.
  - Supporting image column at inline-end/left.
- If no approved image exists, use a text-led hero with a controlled width; do not insert a stock photo to fill the gap.
- Keep the first viewport focused on identity and purpose. Do not place unverified badges or counters beside the heading.

### 5.2 Mobile layout

- Stack content vertically: breadcrumb, H1, intro, CTA, then image if present.
- The title and CTA must be visible without forcing a large decorative image above the primary message.
- Use a single clear primary action; avoid multiple competing buttons.
- Preserve readable text width and comfortable vertical spacing.

### 5.3 Copy rules

- H1: «درباره ما» or an approved brand-specific equivalent.
- Introduction: a short factual description based on the client's approved business information.
- Do not use claims such as «بهترین»، «شماره یک»، «بیش از X سال تجربه»، «تضمین کیفیت» or guaranteed response/service outcomes unless the owner supplies evidence and explicitly approves the wording.

## 6. Business story and approach

### 6.1 Introduction/story

- Use one readable text column with clear paragraph rhythm.
- A story section may include a subheading and one or more concise paragraphs.
- If a real workshop/field image exists, place it alongside or after the relevant text with a meaningful caption/alt text.
- If no history has been supplied, omit the history section rather than writing a fictional origin story.
- Do not imply a registered company, workshop, office, or staffed organization unless confirmed.

### 6.2 Work approach/principles

Optional section. Show only if the owner provides the actual service process or principles.

Possible content structure (labels are examples, not claims):
- Understanding the reported issue.
- Reviewing the required service.
- Agreeing the scope with the customer.
- Performing the approved work.
- Explaining the outcome and any next steps.

Do not publish this sequence as the business's actual operating process until the owner confirms it. Avoid promises about inspection, estimates, warranties, safety checks, or follow-up unless these are part of the confirmed service.

### 6.3 Credentials, brands, and team

- Use a compact list/grid, not a large decorative logo wall.
- Show only verified, current, relevant credentials or brands with permission to display them.
- Each credential should include its accurate name, issuer/brand, and date/validity only where confirmed.
- Do not imply partnership, authorization, dealership, or endorsement from a brand based solely on experience using its products.
- Team cards require a real name, role, approved photo, and permission. If the business is owner-operated and no team details are supplied, omit the section.

## 7. Services and portfolio connections

### 7.1 Services overview

- Reuse the shared Service Card component.
- Pull only active and published services from the approved service catalogue.
- Limit the About page preview to a small, curated subset; link to `/services` for the full list.
- Do not duplicate long service descriptions.
- If no service is published, omit the section rather than showing empty cards.

### 7.2 Portfolio preview

- Reuse Portfolio Card from Stage 10.4.
- Show only published, active, approved portfolio items.
- Use a small preview (for example, up to three items) only if enough real content exists.
- Link to `/portfolio` for all work.
- If there are no approved projects, omit the section; do not create illustrative fake projects.

### 7.3 Service area

- Display only confirmed cities/areas from the business settings or client-approved content.
- Do not infer service coverage from the business address or from nearby locations.
- Do not embed a map unless a real, approved business address or service-area dataset exists and a map materially helps the user.
- If the service area is unknown, omit the section.

## 8. Calls to action

Primary CTA:
- «ثبت درخواست خدمات» → `/request-service`.

Optional secondary CTA:
- «مشاهده خدمات» → `/services`.
- Phone/WhatsApp actions only when verified contact details are available.

Rules:
- The primary CTA should appear in the hero and optionally once near the bottom; avoid repetitive CTA blocks between every section.
- Every link must have a meaningful accessible name.
- Do not promise availability, response times, free consultation, pricing, or a specific outcome unless confirmed.
- A phone/WhatsApp click is not represented as a persisted request.

## 9. Responsive behavior

Use shared Design System breakpoints:
- Mobile: below 640px.
- Tablet: 640–1023px.
- Desktop: 1024px and above.
- Wide: 1280px and above.

| Area | Mobile | Tablet | Desktop / wide |
|---|---|---|---|
| Hero | Single column | Stack or balanced split if width allows | Two columns with approved image; text-led if absent |
| Story | Single reading column | Single column or text + image | Constrained text column; optional supporting image |
| Approach | One card per row or compact list | Two columns if content supports | Two/three columns only when concise |
| Services | One/two columns based on card width | Two columns | Two/three curated cards |
| Credentials/team | Compact list or single column | Two columns | Small grid/list; avoid oversized profiles |
| Portfolio preview | Single column or compact cards | Two columns | Up to three cards in a row |
| CTA | Full-width action within container | Inline actions if space permits | Balanced CTA section |

- Reflow based on content width, not device labels alone.
- No horizontal page overflow at narrow widths or 200% zoom.
- Long Persian titles and mixed Latin/numeric fragments must wrap safely.
- Do not hide essential content behind hover or animation.

## 10. States and edge cases

The About page is primarily editorial/static content. Do not add loading UI if content is rendered as part of the server response.

| State | Expected behavior |
|---|---|
| Normal | Render approved content and only eligible optional sections |
| Optional section absent | Omit the entire section cleanly; do not leave empty space or heading |
| Minimum content missing before publication | Keep incomplete placeholder content out of Production; resolve with owner |
| Dynamic content loading (only if implementation requires it) | Use reserved layout/skeleton without fake copy |
| Content/API error (only if dynamic) | Safe error handling; preserve the rest of the page if practical |
| Unknown route | Standard site 404 |
| Image unavailable | Graceful fallback or omit the optional image; preserve layout dimensions where possible |

## 11. SEO and performance

- Server-render meaningful About content as crawlable HTML.
- Use a unique factual title and meta description based on approved business identity and content.
- Canonical URL points to the final `/about` URL.
- Use Open Graph image only when an approved image exists.
- Do not add Organization/LocalBusiness structured data with unverified address, phone, founding date, logo, or other properties.
- Structured data must match visible, approved page content.
- Use semantic headings and internal links to relevant services and portfolio.
- Optimize approved images, provide responsive sizes and intrinsic dimensions, and avoid layout shift.
- Lazy-load below-the-fold supporting images; do not delay the primary content.
- Avoid unnecessary animation and client-side JavaScript.
- The About page should not be blocked from indexing if it contains approved, useful public content; incomplete placeholder content must not be indexed.

## 12. Accessibility and RTL

Target WCAG 2.2 AA:
- Correct Persian language and RTL direction.
- Use logical CSS properties.
- Isolate phone numbers, URLs, Latin brand/model names, and mixed-script fragments.
- Maintain semantic landmarks and one clear H1.
- Ensure all CTAs and navigation links are keyboard accessible with visible focus.
- Images need accurate alt text; decorative images use empty alt text.
- Do not convey trust/status only through color, icons, or badges.
- Ensure sufficient text/focus contrast.
- Respect reduced motion.
- Verify reading order, focus order, zoom/reflow, and screen-reader output.
- Do not use image text as the only source of essential information.

## 13. Content management and data dependencies

The Phase 1 General Settings module is the preferred source for centralized business identity/contact information where those fields are supported. About-specific long-form content may require a managed page-content model; confirm this against Database Design and API Contract before implementation.

Potential admin fields, subject to the approved content model:
- Page title and slug (fixed to `about` unless route strategy changes).
- Intro/hero heading and description.
- Hero image and alt text.
- Business story content.
- Work approach/principles.
- Optional verified credentials/brands/team profiles.
- Optional service-area summary.
- SEO title and description.
- Publication/visibility state if page content is managed dynamically.

Dependencies:
- Confirm which fields already exist in General Settings.
- Avoid storing the same phone/address/logo in multiple locations.
- Define media upload, rights/permission, alt text, and private storage rules.
- Define cache invalidation when content or shared settings change.
- Validate and sanitize any rich-text content.
- Admin authorization applies to all content updates.

Do not introduce a database migration or API endpoint solely from this page specification. Reconcile the approved data/API/security documents first.

## 14. Design System mapping

| Page element | Shared component/token |
|---|---|
| Header/footer/breadcrumb | Public Header, Main Navigation, Footer, Breadcrumb |
| Hero | Hero / Section Header, Typography, Container, Button |
| Story content | Editorial content typography and spacing tokens |
| Supporting image | Responsive Image with reserved aspect ratio |
| Approach principles | Feature/Info Card or semantic list |
| Services preview | Service Card |
| Portfolio preview | Portfolio Card |
| Credentials/team | Compact metadata list/profile card only when verified |
| Service area | Text list or map only when justified |
| CTA | CTA Section and approved button variants |
| Error/404 | Shared Error State / Not Found page |

Use shared semantic tokens and existing components. Do not create a separate About-only color system.

## 15. Acceptance criteria

1. The route `/about` matches the approved Sitemap.
2. The page communicates business identity using an approved display name and factual introduction.
3. Hero layout works with and without a real approved image.
4. Story, approach, credentials, team, services, portfolio, and service-area sections are conditional and omitted when content is absent or unverified.
5. No fabricated history, experience years, credentials, team members, brands, metrics, customer logos, testimonials, or service areas appear.
6. Header, breadcrumb, internal links, and CTAs have correct destinations.
7. Mobile, tablet, desktop, and wide layouts preserve hierarchy and usability.
8. Loading/error behavior is specified only for genuinely dynamic content; static content does not show unnecessary skeletons.
9. SEO metadata, canonical, Open Graph, and structured-data constraints are documented.
10. RTL, mixed-script text, keyboard navigation, focus, contrast, screen-reader semantics, reduced motion, and zoom/reflow requirements are testable.
11. Images have approved usage rights, responsive sizing, and appropriate alt text.
12. Admin/content dependencies are identified without inventing a new schema or endpoint.
13. Design System tokens/components are reused; final brand colors remain pending approved brand assets.
14. Project Status and Document Transfer Register are updated in the same PR.
15. Documentation review is reported accurately; no application build, tests, or deployment are claimed for this documentation-only stage.

## 16. QA checklist

- [ ] About route and breadcrumb match Sitemap.
- [ ] Hero reviewed with and without approved image.
- [ ] Minimum intro and business identity content approval recorded before Production.
- [ ] No unverified company history, years, credentials, metrics, brands, team, or coverage.
- [ ] Optional sections disappear cleanly when data is missing.
- [ ] Service preview shows only active/published services.
- [ ] Portfolio preview shows only active/published/approved projects.
- [ ] Service/portfolio links and primary CTA destinations verified.
- [ ] Mobile, tablet, desktop, wide, and 200% zoom reflow reviewed.
- [ ] Long Persian titles and mixed Persian/Latin content reviewed.
- [ ] Image rights, alt text, aspect ratios, and loading behavior reviewed.
- [ ] Keyboard, focus, contrast, screen-reader semantics, and reduced motion reviewed.
- [ ] Metadata, canonical, Open Graph, and structured data checked against real content.
- [ ] Admin settings/content source and cache invalidation dependencies reconciled before implementation.

## 17. Open decisions

| Decision | Status | Required resolution |
|---|---|---|
| Approved business/display name and logo | Pending client | Confirm identity and assets |
| Business introduction/history | Pending client | Obtain approved factual copy |
| Founder/team presentation | Optional, not assumed | Names, roles, images, and permission if displayed |
| Credentials/brands | Optional, not assumed | Verify issuer/brand and usage permission |
| Work approach/process | Pending owner confirmation | Confirm actual steps before publishing |
| Service coverage | Pending client | Confirm cities/areas |
| About content source (General Settings vs page content) | Open | Reconcile with Database Design/API Contract |
| Hero/supporting photography | Pending client | Obtain real approved images and rights |

**Next stage:** 10.7 — Contact page.


## 18. Initial Dama Gostar client content — received, approval pending

The client supplied the trading/display name «دما گستر», an About text, and the tagline «مهندسی دمای مطلوب، آسایش پایدار». The source and approval state are recorded in `docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md`.

### Proposed About page copy

**درباره دما گستر**

دما گستر با تکیه بر دانش فنی، تجربه عملی و رویکردی تخصصی در حوزه تأسیسات ساختمانی و سیستم‌های تهویه مطبوع فعالیت می‌کند. هدف این مجموعه، ارائه خدمات مهندسی، اجرایی و تخصصی در زمینه سیستم‌های سرمایشی و گرمایشی است.

حوزه فعالیت دما گستر شامل اجرای سیستم‌های تأسیسات مکانیکی، نصب و راه‌اندازی تجهیزات سرمایشی و گرمایشی، سرویس و نگهداری، عیب‌یابی و تعمیرات تخصصی انواع سیستم‌های تهویه مطبوع، کولرهای گازی، پکیج‌های گرمایشی و تجهیزات مرتبط است.

در دما گستر، کیفیت اجرا، دقت فنی، انتخاب راهکار مناسب و جلب رضایت مشتری از اصول اصلی فعالیت به شمار می‌روند.

نگاه دما گستر فراتر از ارائه خدمات فنی است؛ این مجموعه در پی ایجاد آسایش، افزایش بهره‌وری انرژی و ارائه راهکارهای اصولی و ماندگار در صنعت تأسیسات است.

**مهندسی دمای مطلوب، آسایش پایدار.**

Editorial changes are limited to Persian orthography, spacing, punctuation, and readability. No new factual claim is added. The wording is received but not yet approved for Production.

### Brand image usage
The client reports that a logo image and a work/banner image exist. Their image files are not yet present in the repository or current project attachment set, so neither is approved or available for implementation. Once received, inspect dimensions, clarity, rights, crop, and mobile/desktop suitability. Do not substitute stock imagery or fabricated project photography.

### Content display rules
- Use «دما گستر» as the provisional display name in design/content drafts only.
- Keep optional history, team, credentials, certifications, authorized brands, testimonials, project counts, and experience years hidden unless separately verified.
- Show the client-supplied service coverage only after approval and only as text; do not infer a map or coverage radius.
- Confirm the final spelling and copy before Production.
