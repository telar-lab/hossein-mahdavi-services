# Wireframe Roadmap — Public Website

**Project:** HM-SERVICE-001  
**Status:** Stage 10.4 specification completed; Stage 10.5 next after repository integration  
**Last reviewed:** 2026-12-07

## Stage status

- 10.1 Home — existing structural/textual specification; implementation readiness must still be checked against the current Design System.
- 10.2 Service Request Form — existing structural/textual specification; implementation readiness must still be checked against PRD/API/security decisions.
- 10.3 Services Listing and Detail — existing structural/textual specification; implementation readiness must still be checked against content/data decisions.
- 10.4 Portfolio Listing and Portfolio Detail — implementation-ready specification completed in PR #7. Merge is the remaining repository integration gate.
- 10.5 Blog Listing and Article Detail — work started prematurely on PR #4. Keep that PR Draft until 10.4 is merged and its changed status/register claims are reconciled.
- 10.6 About — not started.
- 10.7 Contact — not started.
- 10.8 Shared page shell and global states — not started.

Text specifications are not Figma source files, final visual designs, implemented UI, or proof of application implementation.

## 10.4 — Portfolio Listing and Portfolio Detail

Specification: `WIREFRAME-10-4-PORTFOLIO.md` v2.0.0.

The specification defines:
- `/portfolio` and `/portfolio/[slug]`.
- Desktop, tablet, mobile, and wide responsive behavior.
- Image-led card grid, conditional filters, pagination, detail hierarchy, gallery, related service, and CTAs.
- Loading, empty, error, not-found, and optional-content states.
- Publication rules, content integrity, media permissions, admin dependencies, SEO, API/security, accessibility, performance, and testable acceptance criteria.

No project facts, client names, dates, locations, brands, credentials, outcomes, or photographs are fabricated. Real client content and usage permissions remain prerequisites for publication.

## 10.5 — Blog Listing and Article Detail (next; integration blocked)

Resume PR #4 only after PR #7 is merged:
- Reconcile PR #4's project status, document register, and roadmap changes against the corrected Stage 10.4 state.
- Confirm the stage order and review its existing blog specification.
- Complete responsive page design, article reading layout, content/publishing rules, SEO, accessibility, and states.
- Update project status and document register in the same PR.
- Do not mark Stage 10.5 complete until review and repository integration are complete.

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
