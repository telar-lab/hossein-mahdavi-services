# Wireframe Roadmap — Public Website

**Project:** HM-SERVICE-001  
**Status:** Stage 10.4 merged; Stage 10.5 specification ready for review in PR #9  
**Last reviewed:** 2026-12-07

## Stage status

- 10.1 Home — existing structural/textual specification; implementation readiness must still be checked against the current Design System.
- 10.2 Service Request Form — existing structural/textual specification; implementation readiness must still be checked against PRD/API/security decisions.
- 10.3 Services Listing and Detail — existing structural/textual specification; implementation readiness must still be checked against content/data decisions.
- 10.4 Portfolio Listing and Portfolio Detail — implementation-ready specification merged in PR #8.
- 10.5 Blog Listing and Article Detail — implementation-ready specification prepared in PR #9; review/merge pending. The old PR #4 is superseded and will be closed after PR #9 is verified.
- 10.6 About — next public-page design stage after 10.5.
- 10.7 Contact — not started.
- 10.8 Shared page shell and global states — not started.

Text specifications are not Figma source files, final visual designs, implemented UI, or proof of application implementation. The owner does not require separate visual previews in chat; implementation-ready design decisions are documented for direct implementation.

## 10.4 — Portfolio Listing and Portfolio Detail

Specification: `WIREFRAME-10-4-PORTFOLIO.md` v2.0.0, merged in PR #8.

The specification defines:
- `/portfolio` and `/portfolio/[slug]`.
- Desktop, tablet, mobile, and wide responsive behavior.
- Image-led card grid, conditional filters, pagination, detail hierarchy, gallery, related service, and CTAs.
- Loading, empty, error, not-found, and optional-content states.
- Publication rules, content integrity, media permissions, admin dependencies, SEO, API/security, accessibility, performance, and testable acceptance criteria.

## 10.5 — Blog Listing and Article Detail

Specification: `WIREFRAME-10-5-BLOG.md` v2.0.0, prepared in PR #9.

The specification defines:
- `/blog` and `/blog/[slug]`, plus admin route dependencies.
- Responsive article archive, cards, categories, pagination, and long-form reading layout.
- Optional table of contents, related content, service CTAs, and media behavior.
- Draft/published visibility, content integrity, SEO, metadata, canonical, sitemap, slug redirects, and safe rich-text handling.
- Loading, empty, category-empty, error, invalid-pagination, and not-found states.
- RTL, accessibility, security, API/data dependencies, admin publishing behavior, acceptance criteria, and QA.

No articles, authors, credentials, dates, images, ratings, or claims are fabricated.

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
