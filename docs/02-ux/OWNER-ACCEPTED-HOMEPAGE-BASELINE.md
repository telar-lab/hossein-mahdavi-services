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


## Source-derived homepage design inventory — PR #77 source head 921411c

The following is an inspection of the current source, not a claim that final rendered visual acceptance is complete.

### Shared visual foundations currently implemented

| Element | Source-derived value/pattern |
|---|---|
| Primary Persian font | Vazirmatn variable font (`public/fonts/Vazirmatn-Variable.woff2`) |
| Ink | `#20252b` |
| Secondary ink | `#666f79` |
| Navy | `#101923` |
| Navy soft | `#182432` |
| Primary blue | `#1768a8` |
| Primary blue hover | `#125787` |
| Blue tint | `#eaf2f8` |
| Artwork orange | `#f39a4a` |
| Surface | `#ffffff` |
| Soft surface | `#f5f7f9` |
| Border | `#d7e0e7` |
| Strong border | `#aab9c5` |
| Focus | `#b85b16` |
| Card/control radius | `22px` / `12px` |
| Container max width | `1240px` |
| Motion preference | `prefers-reduced-motion` rules are present |
| Responsive CSS thresholds observed | `1020px`, `980px`, `900px`, `760px`, `700px`, `640px`, `420px`, `380px` (component-specific; not one universal breakpoint set) |

These values are extracted from `src/app/globals.css` at the cited PR #77 source SHA. Preserve them as the starting implementation tokens; visual QA must still verify rendered contrast and actual composition. The original emblem is used in the shared header/footer and the banner is not substituted for the live-text brand name.

### Existing homepage composition

1. Dark editorial hero with building-services kicker, primary headline, verified broad-activity description, direct phone CTA, in-page discovery link, activity cues and a conceptual building-systems illustration with restrained orbital decoration.
2. Four need/category cards for cooling, heating, building installations and maintenance/repair.
3. Dedicated cooling and heating feature sections with conceptual illustrations and scope-qualified copy.
4. Building-installations feature section.
5. Three-step initial contact/process explanation.
6. Pre-contact preparation checklist.
7. Equipment symptom explanation with explicit caution against diagnosing from a symptom alone.
8. Closing direct-contact section with confirmed phone and business hours.

### Shared shell

- Header: emblem + live Persian brand name, public navigation, direct phone action, responsive mobile menu with expanded state, Escape handling and focus restoration.
- Footer: emblem/brand, approved broad description, phone, confirmed business hours and navigation.
- Root layout: Persian language, RTL direction, skip link, semantic main landmark, shared header/footer and Vazirmatn font variable.

### Page-extension rule

Use the same tokens, header/footer, CTA treatment, typography and visual hierarchy as the baseline, but design each route for its own task. Services requires service discovery and honest detail gating; About requires approved company narrative; Portfolio requires real permitted projects; Blog requires approved articles; Contact prioritizes confirmed contact details; Request Service must remain visibly unavailable until secure persistence is ready. The admin interface is a distinct operational product surface and must follow its approved admin wireframes while sharing the same brand primitives.

### Verification boundary

The source inspection does not prove that the client-approved rendering is pixel-identical to the current PR #77 source, nor that all responsive breakpoints and interaction states have passed manual review. Capture/review current rendered screenshots at mobile/tablet/desktop and intermediate widths before declaring G4 complete. Any difference between the customer-reviewed screenshot and current source must be reconciled before broad page implementation.
