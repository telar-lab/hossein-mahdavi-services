# Wireframe Roadmap — Public Website

**Project:** HM-SERVICE-001  
**Status:** Active design sequence  
**Last reviewed:** 2026-12-07

## Prepared specifications

- 10.1 Home page — mobile and desktop structure, sections, and CTA behavior.
- 10.2 Service Request Form — mobile and desktop, field rules, validation, loading/success/error, and backend flow.
- 10.3 Services Listing and Service Detail — mobile and desktop, service content model, publishing behavior, and SEO.
- 10.4 Portfolio Listing and Portfolio Detail — desktop/mobile structure, card and gallery behavior, publication rules, SEO, content dependencies, states, and acceptance criteria.

These are textual specifications, not Figma source files or exported high-fidelity mockups. Do not recreate prior stages from scratch; reconcile them with the current Design System before implementation.

## Next stages

### 10.5 Blog Listing and Article Detail
- Desktop/mobile layouts.
- Article listing, category and pagination behavior.
- Long-form reading typography and content layout.
- Related articles only when useful and supported by content.
- Draft/published visibility, metadata, canonical, sitemap, and slug redirects.
- Empty/loading/error/not-found states and acceptance criteria.

### 10.6 About
- Business introduction and history.
- Skills/credentials only when client-verified.
- Real team/work imagery only with permission.
- CTA and contact behavior.
- Omit optional sections when information is unavailable.

### 10.7 Contact
- Confirmed contact methods and service coverage.
- Phone and WhatsApp links.
- Address/map only if a real business address is confirmed.
- Hours and social links only when supplied.
- Contact/request CTA behavior.

### 10.8 Shared page shell and global states
- Public header and navigation.
- Mobile menu.
- Footer and breadcrumbs.
- Global CTA patterns.
- 404/not-found and general error behavior.
- Global responsive spacing and accessibility.

## Admin design sequence

After public pages:
1. Admin Login
2. Admin Dashboard
3. Request list, filters, details, status history
4. Service management
5. Portfolio management
6. Blog management
7. General settings

## Rules for every stage

- Mobile and desktop variants are required; add tablet review where complexity warrants it.
- Show loading, empty, error, success, and not-found states where applicable.
- Every CTA/link must have a defined destination/action.
- Include interaction details, field behavior, content dependencies, API dependencies, accessibility, and testable acceptance criteria.
- Do not show unverified client facts or invented portfolio/review content.
- Use Design System tokens; record proposed token changes rather than silently diverging.
