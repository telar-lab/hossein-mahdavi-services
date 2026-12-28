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

Phase 1 excludes full CRM, customer accounts, technician roles/dispatch/work orders, appointment scheduling, accounting, inventory, ecommerce, payments, marketing/promotional/bulk SMS, inbound SMS capture, automatic WhatsApp/call ingestion, mobile apps, AI/advanced automation, ongoing SEO services and advertising.

The approved architecture remains Next.js App Router + TypeScript (SSR/SSG/ISR) with Laravel 13 + PHP 8.4, MySQL 8, REST /api/v1 and Laravel Sanctum, targeting AzarOnline cPanel subject to purchased-plan verification. Backend/API/DB/authentication and request persistence remain unimplemented under Issue #42. Customer request-image attachments are excluded from Phase 1; shared admin content-media is included in the approved API contract but remains host/security-gated.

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


## Implementation coverage matrix — PR #77 source head 921411c — 2026-12-25

| Phase 1 route/module | Current source state | Correct next action |
|---|---|---|
| Home `/` | Implemented; customer-reviewed baseline | Preserve composition; only bounded defect fixes; finish rendered visual QA |
| About `/about` | Implemented safe placeholder | Apply approved About copy when client approval is recorded; retain truthful sections |
| Services `/services` | Implemented broad catalogue placeholder | Keep scope-qualified until final service names/descriptions/eligibility are approved |
| Service Detail `/services/[slug]` | Route module exists and intentionally returns 404 | Keep unpublished/404 until approved service records exist; then implement detail template and service-prefilled request CTA |
| Portfolio `/portfolio` | Implemented truthful empty state | Preserve empty state until real project evidence and publication permission are supplied |
| Portfolio Detail `/portfolio/[slug]` | No explicit route module in PR #77 candidate; no approved records | Implement data-driven detail template when approved records and content model are ready; never fabricate sample projects |
| Blog `/blog` | Implemented truthful empty state | Publish only reviewed, approved articles |
| Article Detail `/blog/[slug]` | No explicit route module in PR #77 candidate; no approved articles | Implement data-driven reading template when approved article records exist |
| Contact `/contact` | Implemented with confirmed phone and hours | Keep only verified public channels; do not infer WhatsApp/address/email/social links |
| Request `/request-service` | Implemented safe inactive state | Activate only after Issue #42 intake, privacy, upload, retention, rate-limit and API gates pass |
| Admin Login/Dashboard/Requests/Services/Portfolio/Blog/Settings | UX wireframes exist; no functional admin route/source in PR #77 candidate | Prepare UI against approved admin wireframes; functional auth/data mutations wait for Issue #42 |

### Client-supplied content still not publishable by assumption

The content baseline records: About copy approval, tagline punctuation, final service catalogue and descriptions, actual service coverage/public display, WhatsApp enablement, public address visibility, email/social profiles, real portfolio evidence and publication permissions, and approved article content. Confirmed facts already available include Persian brand name «دما گستر», primary phone `09054945338`, hours `08:00–20:00` on working days excluding holidays, and the broad building-services activity description. Do not re-ask already confirmed values; do not publish unapproved facts.

### Functional completion boundary

The UI/UX wireframes for public Stages 10.1–10.8 and the admin modules already exist in the repository. This is not permission to invent missing content or bypass Issue #42. The next development increments should map each implementation to its existing wireframe and acceptance criteria, add tests, and preserve the accepted homepage language. Admin design-only screens can be prepared, but a working admin panel requires real authentication, authorization, API, database persistence and secure media operations.


## Implementation increment — explicit public detail-route safety — 2026-12-25

On feature branch `feature/76-public-detail-routes-fail-closed`, explicit App Router entrypoints were added for `/portfolio/[slug]` and `/blog/[slug]`. Since no client-approved portfolio records or articles exist and the API/content model is not yet available, both routes currently return the shared 404 through `notFound()`, disable dynamic unknown paths, and declare `noindex,nofollow`. No sample projects, article titles, authors, dates, images, categories, or publication claims were introduced. This is a fail-closed route-coverage increment, not a completed content-detail experience. Replacing the empty static-param policy with published-record lookup requires the approved content model, publication lifecycle, API and safe media/rich-text contracts under Issue #42.


## Current rendered evidence and source-derived handoff — 2026-12-26

The source-derived design handoff is documented in SOURCE-DERIVED-DESIGN-HANDOFF-2026-12-26.md, based on the implementation at code SHA 76c26bb39147aaa88d616fbc54b0c29bbf54dcbe. It records actual CSS tokens, responsive thresholds, shared shell/components, route-specific page templates and remaining G4 gaps.

Exact-head GitHub Actions on code SHA 76c26bb39147aaa88d616fbc54b0c29bbf54dcbe:
- Web Quality #51934247522 SUCCESS — 45/45 source tests, zero high-threshold dependency vulnerabilities, ESLint, TypeScript and Next.js build (19 routes).
- Browser Quality #51934247526 SUCCESS — 29 passed / 4 expected skips; Chromium axe WCAG 2.2 AA passed; Firefox and WebKit route/reflow checks passed.
- Documentation Quality #51934247533 SUCCESS.
- Browser evidence artifact #17906562274 contains 21 full-page screenshots for Home, Services, About, Portfolio, Blog, Contact and the preventive-maintenance article at 360px, 768px and 1440px.

The new Home and Services screenshots were visually inspected at desktop and mobile, and the Home tablet screenshot was also reviewed. The accepted homepage composition and section rhythm remain intact after the bounded Issue #80 correction. The initial contrast failure on code SHA 042840eb4333dc1c18dad9ff617c899c78ff1929 (2.91:1 on the new dark-section educational link) was corrected by using #dbe8f0; the corrected exact-head Browser run passed.

G4 remains IN PROGRESS: the original client-review screenshot is not stored for pixel-exact comparison; manual screen-reader review, manual 200% zoom/reflow, remaining interaction states and explicit client/owner visual acceptance are still outstanding. Automated browser/axe evidence does not close these manual gates.


## Final scope/accessibility refinement — code SHA 028c7d7 — 2026-12-26

The header subtitle, Services eyebrow and Twitter metadata now use the approved cooling/heating and related building-mechanical-systems wording. The brand-link aria-label includes the visible subtitle; axe no longer reports label-content-name-mismatch.

Exact-head evidence:
- Web #51935746570 SUCCESS — 46/46 source tests, zero high-threshold dependency vulnerabilities, ESLint, TypeScript, Next.js build (19 routes).
- Browser #51935746584 SUCCESS — 29 passed / 4 expected skips; Chromium axe WCAG 2.2 AA; Firefox/WebKit route/reflow.
- Documentation Quality #51935746588 SUCCESS.
- Screenshot artifact #17907196884 — 21 screenshots across 360/768/1440.
- PR #79 remains Draft/unmerged. Issue #80 is closed after acceptance. No Vercel deployment, merge, alias/DNS change or Production release occurred.


## Scope amendment — transactional notifications supersede earlier SMS exclusion (2026-12-28)

The Phase 1 exclusion list above is amended by the later owner-authorized decision dated 2026-12-27 in `docs/04-architecture/PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md`. **Transactional notifications with SMS as the first channel are included in Phase 1.** This includes customer request receipt/status notices and restricted internal operational alerts through a provider-neutral outbox/adapter. The earlier phrase "automated SMS" is superseded only to this limited extent.

Marketing/promotional/bulk SMS, inbound SMS capture, SMS-based login, public request lookup, arbitrary bulk composer, WhatsApp/call ingestion and appointment promises remain excluded. Provider account, sender line, plan, credentials, templates and live sends are not procured or activated by this scope decision; client ownership and Issue #42 gates still apply.

This amendment does not alter the accepted homepage visual baseline, authorize a public UI redesign, change the commercial agreement, or authorize merge/deployment. Customer request-image uploads remain excluded; shared admin content-media is a distinct, approved Phase 1 capability and remains gated by host/security implementation.
