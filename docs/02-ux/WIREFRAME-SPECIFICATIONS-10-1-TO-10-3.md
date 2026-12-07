# Wireframe Specifications — 10.1 to 10.3

**Version:** 1.0.0  
**Status:** Reconstructed textual specifications; accepted in planning conversation  
**Last reviewed:** 2026-12-07

> These are low-fidelity layout and behavior specifications, not Figma files or exported visual mockups. The retained project record preserves the agreed structure and key behavior, not all original prose.

## 10.1 Home page

### Page sections
1. Header: logo/brand, primary navigation, contact/request CTA; mobile navigation pattern.
2. Hero: clear business proposition, verified service summary, primary request CTA and secondary contact action.
3. Services overview: selected service cards linking to service detail pages.
4. Why choose us: only substantiated differentiators; no invented claims.
5. Portfolio preview: real work examples with links to detail pages.
6. Request process: concise explanation of how to submit and what happens next.
7. Strong CTA to request service.
8. Footer: confirmed contact details, service links, navigation, and social/contact links where supplied.

### Responsive behavior
- Mobile-first single-column stacking and compact navigation.
- Desktop uses wider content containers and multi-column card layouts where appropriate.
- Preserve hierarchy, readable line lengths, touch targets, and RTL alignment.

## 10.2 Service request form

### Fields
- Full name (required)
- Phone number (required)
- Service type (required)
- City/area (required or explicitly confirmed as required in final form rules)
- Address (optional)
- Problem description (required)
- Image attachment (optional)
- Preferred contact time (optional)

### Behavior
- Client-side feedback improves usability; server-side validation is authoritative.
- Normalize and validate phone input using an agreed rule. A phone number alone does not prove ownership; OTP is not part of Phase 1.
- Validate upload size, allowed formats, and actual content; store uploads safely and prevent executable files.
- Apply anti-spam and rate limiting.
- Successful submission creates a request with initial status **New**.
- Show a clear success message and reference/tracking code if implemented in the final API contract.
- Handle loading, validation errors, server errors, duplicate submissions, and retry behavior.
- Do not claim that calls or WhatsApp messages are automatically recorded by the platform.

### Admin follow-up
- The request appears in the admin request list.
- Admin can inspect submitted details and update its status.
- Initial statuses: New, Under Review, Needs Contact, In Progress, Completed, Cancelled.

## 10.3 Services listing and service detail

### Services listing
- Page title/introduction.
- Service categories or filters if justified by the confirmed catalogue.
- Service cards with title, concise summary, and detail link.
- Supporting benefits/approach section only where substantiated.
- Frequently asked questions when real answers are available.
- Request-service CTA and footer.

### Service detail
- Breadcrumb.
- Service title and concise summary.
- Main description and coverage/items included.
- Process/steps.
- Verified geographic coverage.
- Related real portfolio items.
- Relevant FAQ.
- Related services.
- Request-service CTA.

### Admin service content fields
- Title and slug
- Category
- Short summary and full content
- Main image and gallery
- Included items/coverage
- Process steps
- FAQ entries
- Related services
- SEO title and description
- Draft/published status
- Display order and publication date

### Publishing and SEO rules
- Each service page must have distinct, useful, client-approved content.
- Draft/inactive services are excluded from public pages and sitemap.
- Slug changes require a redirect.
- Public detail pages must render crawlable HTML.
- Use relevant structured data only when factual requirements are met; do not fabricate ratings or reviews.

## Acceptance checks
- Layouts remain usable in mobile and desktop widths.
- RTL, typography, focus, form labels, validation, and error states are consistent.
- Every CTA and link has a defined destination/action.
- Unverified business content is not published.
- Public pages expose meaningful content to search crawlers.
