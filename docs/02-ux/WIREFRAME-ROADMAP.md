# Wireframe Roadmap — Public Website

**Project:** HM-SERVICE-001  
**Status:** Active design sequence — Stage 10.4 is current  
**Last reviewed:** 2026-12-07

## Stage status

- 10.1 Home — existing structural/textual specification; implementation readiness must still be checked against the current Design System.
- 10.2 Service Request Form — existing structural/textual specification; implementation readiness must still be checked against PRD/API/security decisions.
- 10.3 Services Listing and Detail — existing structural/textual specification; implementation readiness must still be checked against content/data decisions.
- 10.4 Portfolio Listing and Portfolio Detail — **current active stage; incomplete**. A draft text specification exists at `WIREFRAME-10-4-PORTFOLIO.md`, but it has not completed the required design review/acceptance gate.
- 10.5 Blog Listing and Article Detail — work started prematurely on PR #4. Keep that PR Draft and do not merge until 10.4 is complete; reconcile its status/documentation before resuming.
- 10.6 About — not started.
- 10.7 Contact — not started.
- 10.8 Shared page shell and global states — not started.

Text specifications are not Figma source files, final visual designs, implemented UI, or proof of owner acceptance.

## 10.4 — Portfolio Listing and Portfolio Detail (current)

Complete both public routes:
- `/portfolio`
- `/portfolio/[slug]`

Required design and handoff:
- Desktop, tablet, and mobile responsive behavior.
- Listing information hierarchy, card anatomy, optional filters only if supported by real content, and pagination only if justified.
- Detail-page project introduction, approved media/gallery behavior, related service, and request CTA.
- Loading, empty, error, and not-found states.
- Published/active visibility rules; draft, inactive, deleted, or unapproved items remain private.
- SEO metadata, canonical, sitemap inclusion, redirects, image optimization, and accessible alt text.
- RTL, mixed-script text, keyboard, focus, contrast, screen-reader semantics, reduced motion, and zoom/reflow.
- Data/API/admin dependencies and client content/permission requirements.
- Testable acceptance criteria and QA checklist.

Do not fabricate projects, client names, photographs, dates, locations, brands, certifications, outcomes, or testimonials. Use clearly marked placeholders in design artifacts only.

**Exit gate:** specification reviewed against PRD, Sitemap, UI/UX and Design System; all key states and responsive behavior defined; content/data/security dependencies listed; project status/register updated; review findings resolved. Visual preview in chat is not mandatory; the design can be documented directly as implementation-ready specifications and, when implementation begins, as real UI components.

## 10.5 — Blog Listing and Article Detail (blocked)

Resume only after 10.4 exit gate:
- Desktop/tablet/mobile layouts.
- Article listing, category and pagination behavior based on actual content model.
- Readable long-form article typography and content layout.
- Related articles/services only when useful and supported by real data.
- Draft/published visibility, metadata, canonical, sitemap, and slug redirects.
- Empty/loading/error/not-found states, accessibility, security, and acceptance criteria.
- Reconcile PR #4 and its status claims before marking the work ready.

## 10.6 — About

- Business introduction and history.
- Skills/credentials only when client-verified.
- Real team/work imagery only with permission.
- CTA and contact behavior.
- Omit optional sections when information is unavailable.

## 10.7 — Contact

- Confirmed contact methods and service coverage.
- Phone and WhatsApp links.
- Address/map only if a real business address is confirmed.
- Hours and social links only when supplied.
- Contact/request CTA behavior.

## 10.8 — Shared public shell and global states

- Public header and navigation.
- Accessible mobile menu.
- Footer and breadcrumbs.
- Global CTA patterns.
- 404/not-found and general error behavior.
- Global responsive spacing, typography, and accessibility.
- Shared loading/error feedback patterns.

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

- Mobile and desktop variants are required; tablet behavior must be explicitly considered.
- Define loading, empty, error, success, and not-found states where applicable.
- Every CTA/link must have a defined destination/action.
- Include interaction details, field behavior, content dependencies, API dependencies, accessibility, and testable acceptance criteria.
- Do not show unverified client facts or invented portfolio/review content.
- Use Design System tokens; record proposed token changes rather than silently diverging.
- Do not move to a later stage by treating an unreviewed draft as complete.
