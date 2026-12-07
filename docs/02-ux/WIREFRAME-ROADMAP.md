# Wireframe Roadmap — Public Website

**Project:** HM-SERVICE-001  
**Status:** Stages 10.4–10.6 merged; Stage 10.7 Contact specification ready for review in PR #13  
**Last reviewed:** 2026-12-07

## Stage status

- 10.1 Home — existing structural/textual specification; implementation readiness must still be checked against the current Design System.
- 10.2 Service Request Form — existing structural/textual specification; implementation readiness must still be checked against PRD/API/security decisions.
- 10.3 Services Listing and Detail — existing structural/textual specification; implementation readiness must still be checked against content/data decisions.
- 10.4 Portfolio Listing and Portfolio Detail — implementation-ready specification merged in PR #8.
- 10.5 Blog Listing and Article Detail — implementation-ready specification merged in PR #9.
- 10.6 About — implementation-ready specification merged in PR #11.
- 10.7 Contact — implementation-ready specification prepared in PR #13; review/merge pending.
- 10.8 Shared page shell and global states — next public-page design stage after 10.7.

Text specifications are not Figma source files, final visual designs, implemented UI, or proof of application implementation. The owner does not require separate visual previews in chat; implementation-ready design decisions are documented for direct implementation.

## 10.4 — Portfolio Listing and Portfolio Detail

Specification: `WIREFRAME-10-4-PORTFOLIO.md` v2.0.0, merged in PR #8.

Defines routes, responsive listing/detail layouts, image grid/gallery, conditional filters, pagination, service relations, CTAs, page states, publication rules, content integrity, admin dependencies, SEO, API/security, accessibility, performance, and acceptance criteria.

## 10.5 — Blog Listing and Article Detail

Specification: `WIREFRAME-10-5-BLOG.md` v2.0.0, merged in PR #9.

Defines public archive/article routes, admin dependencies, responsive cards and reading layout, categories, pagination, optional table of contents, related content, media, publication lifecycle, SEO, safe rich text, states, RTL/accessibility, security, API/data dependencies, and QA.

## 10.6 — About

Specification: `WIREFRAME-10-6-ABOUT.md` v1.0.0, merged in PR #11.

Defines the About route, hero, factual business story, optional work approach, services/portfolio previews, verified credentials/team/service area, CTAs, responsive behavior, content readiness, page states, SEO, accessibility, RTL, admin/content dependencies, and QA.

## 10.7 — Contact

Specification: `WIREFRAME-10-7-CONTACT.md` v1.0.0, prepared in PR #13.

Defines verified phone/WhatsApp/address/hours/service-area behavior, map privacy rules, formal service-request CTA, responsive layouts, states, SEO/local structured-data constraints, accessibility, RTL, privacy, settings/API dependencies, acceptance criteria, and QA.

No contact details, address, opening hours, service areas, map pin, social profile, emergency availability, or response-time promise is fabricated.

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
