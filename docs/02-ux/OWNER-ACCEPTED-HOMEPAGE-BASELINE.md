# Customer-Accepted Homepage and Phase 1 Page Extension Baseline

**Project:** HM-SERVICE-001 — Dama Gostar  
**Date:** 2026-12-25  
**Status:** Owner-confirmed direction; implementation and rendered QA evidence remain in progress.

## Decision

The project owner confirms that the current homepage/template has already been shown to the client and the client liked it. Preserve this homepage as the accepted public-site visual baseline. Do not replace or materially recompose it merely to choose one of the exploratory A/B/C art directions. The prior G4 A/B/C owner-selection checkpoint is superseded.

This confirms the visual baseline, not every content claim, business fact, functional behavior, publication decision or Production release.

## Required execution

1. Inspect the exact homepage source and available rendered evidence on the active implementation branch.
2. Record its actual visual language: logo/emblem usage, approved colors, typography, spacing, container/grid behavior, header/navigation, footer, buttons, cards, image treatment, surfaces, borders, motion and interactive states. Do not invent token values; extract them from source/assets and verify in the browser.
3. Preserve the accepted homepage composition. Correct it only for a demonstrated UX, responsive, accessibility, content-integrity or technical defect, with a bounded change and regression evidence.
4. Extend the shared visual language to the remaining Phase 1 pages. Each page keeps its own information architecture, content hierarchy and task-specific layout; the homepage is a visual reference, not a section-by-section template to copy.
5. Complete mobile, tablet, desktop and intermediate responsive layouts; Persian RTL and mixed-direction text; keyboard and screen-reader behavior; WCAG 2.2 AA contrast/focus/labels; reduced motion; loading/empty/error/success/404 states; CTA destinations; SEO metadata/canonical/sitemap/robots behavior; and rendered screenshot review.
6. Record any missing customer-supplied content as a content dependency. Never publish invented services, credentials, testimonials, prices, service areas, portfolio projects, warranties or response-time claims.

## Phase 1 public routes

- / — Home (customer-reviewed visual baseline)
- /about — About
- /services — Services listing
- /services/[slug] — Service detail
- /portfolio — Portfolio listing
- /portfolio/[slug] — Portfolio detail
- /blog — Blog listing
- /blog/[slug] — Article detail
- /contact — Contact
- /request-service — Service request

## Phase 1 single-admin areas

- /admin/login
- /admin — Dashboard
- /admin/requests and /admin/requests/[id]
- /admin/services (including create/edit flows)
- /admin/portfolio (including create/edit flows)
- /admin/blog (including create/edit flows)
- /admin/settings

The public website and functional single-admin panel are both part of Phase 1. The panel must operate on persisted requests and approved content, not placeholder-only data.

## Scope boundaries

Phase 1 excludes full CRM, customer accounts, technician roles/dispatch/work orders, appointment scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp/call ingestion, mobile apps, AI/advanced automation, ongoing SEO services and advertising.

The approved architecture remains Next.js App Router + TypeScript (SSR/SSG/ISR) with Laravel 13 + PHP 8.4, MySQL 8, REST /api/v1 and Laravel Sanctum, targeting AzarOnline cPanel subject to purchased-plan verification. Backend/API/DB/authentication, request persistence and private attachment work remain blocked by Issue #42 until the required contract decisions, hosting evidence and executable contract/security tests are complete.

## Acceptance evidence

G4 is complete only when the actual homepage design source is documented, all Phase 1 page templates and states are mapped to the design system, responsive/RTL/accessibility behavior is tested, rendered pages are visually reviewed against the accepted homepage language, and findings are recorded with exact branch/SHA/test evidence. A frontend build or automated axe pass alone is not final visual acceptance.

## Traceability

- Issue #35 — UX/UI audit and design handoff
- Issue #76 — quality-first Phase 1 delivery
- PR #48 — public experience refinement
- PR #77 — hosted CI/SEO integration candidate
- Issue #42 — API/data/privacy/security/hosting contract gate
