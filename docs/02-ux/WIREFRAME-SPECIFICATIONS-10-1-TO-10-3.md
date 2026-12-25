# Wireframe Specifications — 10.1 to 10.3

**Version:** 1.1.0 — reconciled baseline  
**Status:** Textual specifications retained; reconcile with Design System before implementation.

> **Current visual baseline (2026-12-25):** The owner confirms that the current homepage/template has been shown to and liked by the client. Preserve its composition and use its source-derived visual language as the public-site baseline. The A/B/C exploratory art directions and any conflicting generic palette suggestions in older drafts are superseded. Apply the actual tokens and shared patterns documented in [OWNER-ACCEPTED-HOMEPAGE-BASELINE.md](OWNER-ACCEPTED-HOMEPAGE-BASELINE.md). Keep this page's own information architecture, content hierarchy, responsive behavior and task-specific layout; do not copy the homepage section structure mechanically. Do not redesign the accepted homepage without a concrete, documented defect. This note does not approve unverified business content or Production publication.

> These are textual layout/behavior specifications, not Figma source files or exported high-fidelity mockups. The retained project record preserves agreed structure and key behavior, not all original prose.

## 10.1 Home page

### Sections
1. Header: logo/brand, primary navigation, contact/request CTA; mobile navigation.
2. Hero: clear business proposition, verified service summary, primary request CTA, secondary contact action.
3. Services overview: selected service cards linking to details.
4. Why choose us: only substantiated differentiators.
5. Portfolio preview: real work examples with links to detail.
6. Request process: concise explanation of submission and follow-up.
7. CTA to request service.
8. Footer: confirmed contact details, service links, navigation, and supplied social/contact links.

### Responsive behavior
Mobile-first stacking and compact navigation. Desktop uses wider containers and multi-column cards where appropriate. Preserve hierarchy, readable line length, touch targets, and RTL alignment.

## 10.2 Service Request Form

### Fields
- Full name — required
- Phone number — required
- Service type — required
- City — required
- Area/neighborhood — required
- Exact address — optional
- Problem description — optional
- Image attachment — optional
- Preferred contact time — optional; exact data type remains open

This field requirement set follows the Project Charter and PRD and supersedes contradictory optional/required definitions in the earlier API draft.

### Behavior
- Client validation improves usability; server validation is authoritative.
- Normalize and validate phone input using an agreed rule. Phone entry alone does not prove ownership; OTP is not part of Phase 1.
- Validate upload size, allowed formats, and actual content; store uploads safely and prevent executable files.
- Apply anti-spam and rate limiting.
- Successful submission creates a persisted request with initial status New.
- Show a reference/tracking code only if the final API implements and returns one.
- Handle loading, field errors, server/network errors, duplicate submissions, and safe retry behavior.
- Preserve valid values after recoverable failures.
- Do not claim calls or WhatsApp messages are automatically recorded.

### Admin follow-up
Request appears in admin list. Admin can inspect details and update status. Initial states: New, Reviewing, Contact Needed, In Progress, Completed, Cancelled.

## 10.3 Services Listing and Service Detail

### Listing
Page title/introduction; categories/filters only if justified by actual service catalogue; service cards with title, concise summary, and detail link; supporting benefits only when substantiated; FAQ only when real answers are available; request CTA and footer.

### Detail
Breadcrumb; title and summary; main description; verified included items/coverage; steps; verified geographic coverage; related real portfolio items; relevant FAQ; related services; request CTA.

### Admin service content fields
Title, slug, category, short summary, full content, main image, gallery, included items/coverage, process steps, FAQ entries, related services, SEO title/description, draft/published state, active/inactive state, display order, publication date.

### Publication and SEO rules
- Only active and published services appear publicly and are selectable in the request form.
- Inactive or draft services are not public and not selectable.
- Draft/inactive services are excluded from sitemap.
- Each service page needs distinct, useful, client-approved content.
- Slug changes require a redirect.
- Public detail pages must render crawlable HTML.
- Use structured data only when factual requirements are met; do not fabricate ratings/reviews.

## Acceptance checks
- Mobile and desktop layouts remain usable.
- RTL, typography, focus, form labels, validation, and error states are consistent.
- Every CTA/link has a defined destination/action.
- Unverified business content is not published.
- Public pages expose meaningful content to search crawlers.
