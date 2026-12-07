# Wireframe Roadmap — Public Website

**Project:** HM-SERVICE-001  
**Status:** Active design sequence  
**Last reviewed:** 2026-12-07

## Completed specifications
- 10.1 Home page — mobile and desktop structure, sections, and CTA behavior.
- 10.2 Service Request Form — mobile and desktop, fields, validation, loading/success/error, and backend flow.
- 10.3 Services Listing and Service Detail — mobile and desktop, service content model, publishing behavior, and SEO rules.

These are retained textual specifications, not Figma source files or exported high-fidelity mockups. Do not recreate them from scratch; reconcile them with the current Design System before implementation.

## Next stages

### 10.4 Portfolio Listing and Portfolio Detail
Deliver:
- Desktop and mobile wireframes.
- Listing layout and pagination/filter behavior only if justified by real content volume.
- Portfolio detail structure and image gallery behavior.
- Relationship to service pages.
- Empty state when no approved portfolio items exist.
- Admin content dependencies and publication rules.
- Image aspect ratios, alt text, and loading behavior.
- SEO metadata, canonical, slug/redirect behavior.
- Acceptance criteria and responsive QA checklist.

### 10.5 Blog Listing and Article Detail
Deliver:
- Article listing and detail layouts.
- Category and pagination behavior.
- Reading typography and long-content behavior.
- Related articles, if supported by real content.
- Draft/published visibility and SEO behavior.
- Mobile/desktop wireframes and acceptance criteria.

### 10.6 About
Deliver:
- Business introduction and history sections.
- Skills/credentials only when client-verified.
- Real team/work imagery only with permission.
- CTA and contact behavior.
- Empty/optional section behavior when information is unavailable.

### 10.7 Contact
Deliver:
- Confirmed contact methods and service coverage.
- Phone and WhatsApp links.
- Address/map only if a real business address is confirmed.
- Hours and social links only when supplied.
- Contact form/request CTA behavior.

### 10.8 Shared page shell and global states
Finalize:
- Public header and navigation.
- Mobile menu.
- Footer.
- Breadcrumbs.
- Global CTA patterns.
- 404/not-found and general error behavior.
- Global responsive spacing and accessibility.

## Admin design sequence
After the public pages:
1. Admin Login
2. Admin Dashboard
3. Request list, filters, details, status history
4. Service management
5. Portfolio management
6. Blog management
7. General settings

## Rules for every stage
- Mobile and desktop variants are required; add tablet review where layout complexity warrants it.
- Show loading, empty, error, success, and not-found states where applicable.
- Every CTA/link must have a defined destination or action.
- Include interaction details, field behavior, content dependencies, API dependencies, accessibility, and testable acceptance criteria.
- Do not show unverified client facts or invented portfolio/review content.
- Use Design System tokens; record any proposed token changes rather than silently diverging.
