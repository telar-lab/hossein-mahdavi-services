# Source-Derived Design Handoff — 2026-12-26

**Project:** Dama Gostar  
**Code source SHA:** 028c7d7bc67ac83e605a575e0494032f5e4133c3  
**PR:** #79 — Draft / open / unmerged  
**Gate:** M1 / G4 — IN PROGRESS

## 1. Authority and source of truth

1. The customer-reviewed homepage/template is the accepted public visual baseline. Preserve its composition and section rhythm; A/B/C exploration is superseded and is not an owner blocker.
2. Current implementation source is authoritative for the rendered tokens and behavior: src/app/globals.css, src/app/layout.tsx, shared components and route source.
3. Approved brand colors are governed by BRAND-COLOR-IMPLEMENTATION.md and the supplied canonical Dama Gostar artwork. The older forest/teal/ivory/copper exploration in DAMA-GOSTAR-DESIGN-SYSTEM-V1.md is explicitly superseded and must not be reintroduced.
4. This is a design/implementation handoff, not permission to publish unapproved service claims, fabricate About/Portfolio proof, activate request intake, implement backend behavior or release Production.

## 2. Source-derived design tokens

| Token | Current source value | Usage |
|---|---|---|
| Ink | #20252b | Primary body text |
| Soft ink | #666f79 | Secondary body text |
| Navy | #101923 | Main dark brand surface |
| Navy soft | #182432 | Secondary dark surface |
| Blue | #1768a8 | Primary links/actions |
| Blue hover | #125787 | Hover state on light surfaces |
| Blue tint | #eaf2f8 | Soft interactive surfaces |
| Artwork orange | #f39a4a | Restrained artwork/accent use |
| Surface | #ffffff | Main card/surface |
| Soft surface | #f5f7f9 | Alternate canvas |
| Line | #d7e0e7 | Standard borders |
| Strong line | #aab9c5 | Emphasized borders |
| Focus/deep orange | #b85b16 | Accessible focus/text companion |
| Card shadow | 0 18px 48px rgba(16,25,35,.08) | Card elevation |
| Floating shadow | 0 24px 70px rgba(16,25,35,.16) | Floating menu/elevation |
| Card radius | 22px | Large cards/panels |
| Control radius | 12px | Buttons/controls |
| Main container | 1240px | Shared content max-width |

Typography: local self-hosted Vazirmatn variable font at public/fonts/Vazirmatn-Variable.woff2, loaded by Next localFont and exposed as --font-vazirmatn. Persian RTL is the root document direction. Use live text for the brand name; the emblem is a separate image asset.

## 3. Responsive behavior observed in source

CSS media thresholds are component-specific: 1020px, 980px, 900px, 760px, 700px, 640px, 420px and 380px. Do not flatten these into one universal breakpoint rule without a separate responsive audit.

- Desktop header: sticky shell, approximately 82px minimum height; full navigation and direct phone CTA.
- Tablet header: mobile navigation is used below 900px; header minimum height approximately 74px.
- Mobile header: approximately 68px, compact emblem and live brand name, visible menu toggle and direct call action.
- Home: independent desktop split hero; tablet two-column/compact layout; mobile stacked hero and art, two-column need cards where space permits, single-column feature blocks.
- Services: editorial index and alternating image/copy feature rows; tablet/mobile stack the rows with a separate content hierarchy.
- Footer: three columns on desktop, two-column adaptation on tablet, single-column contact/navigation stack on mobile.
- Reduced-motion rules shorten/disable transitions and animations; ScrollReveal skips IntersectionObserver behavior when prefers-reduced-motion is enabled.

## 4. Shared component inventory

| Component/source | Responsibility and behavior |
|---|---|
| SiteHeader | Sticky brand/navigation shell; active-route aria-current; direct telephone CTA; controlled mobile menu; Escape and history-navigation close behavior; focus restoration |
| SiteFooter | Brand emblem + live name, verified phone/hours, navigation and concise business description |
| Breadcrumbs | Named navigation landmark, ordered path and aria-current on current page |
| ScrollReveal | IntersectionObserver reveal; bypasses observer when reduced motion is requested or API unavailable |
| Button/link primitives | Shared primary/secondary/light buttons, visible focus, consistent minimum touch height and restrained hover motion |
| Editorial sections | Route-specific cover, index, image/copy feature, list, CTA and empty-state patterns; not one generic card grid |
| Notices/empty states | Honest inactive/unavailable states; no fake successful submission or fabricated portfolio proof |

## 5. Public route-template map

| Route | Current composition and content boundary |
|---|---|
| / | Accepted Home composition: cover/hero, needs chooser, cooling and heating feature sections, educational building-systems section, process/decision guidance, preparation content and contact CTA |
| /services | Service discovery intro, service index, three scope-qualified categories, process guidance and explicit catalogue disclaimer; no unconfirmed plumbing/building-installation category |
| /about | Honest incomplete-information state; no fabricated company history, credentials or team proof |
| /portfolio | Empty verified-project archive until client-approved project evidence and publication permissions exist |
| /blog | Eight original educational articles in the editorial library; general education is not a commercial service promise |
| /blog/[slug] | Article detail with canonical metadata, category/reading metadata and related-article navigation; unknown slugs remain 404 |
| /contact | Direct confirmed telephone contact and confirmed working hours; no unapproved address/social channels |
| /request-service | Explicitly inactive state; no personal data is collected or persisted until Issue #42 contracts and backend are approved |

Admin wireframes exist as design artifacts, but no working admin implementation is implied. Authentication, API, database persistence, private media and request lifecycle remain gated by Issue #42.

## 6. Interaction and accessibility baseline

- Root layout provides Persian language, RTL, skip link and a single main landmark.
- Mobile navigation exposes aria-expanded/aria-controls, closes on Escape and route/history navigation, and restores focus.
- Breadcrumbs use a named navigation landmark and current-page state.
- Reduced-motion handling exists in CSS and ScrollReveal.
- Automated Browser Quality includes Chromium axe WCAG 2.2 AA, responsive overflow checks, mobile-menu keyboard interaction, route/heading checks, security headers, metadata/indexing and 404 behavior.
- Dark-surface educational CTA must use a light contrast-safe color; code SHA 042840eb had a 2.91:1 failure, corrected at 76c26bb with #dbe8f0. The corrected axe run passed.

## 7. Exact code-SHA evidence

For code SHA 028c7d7bc67ac83e605a575e0494032f5e4133c3:

- Web Quality #51935746570: SUCCESS — 46/46 source tests, zero high-threshold dependency vulnerabilities, ESLint, TypeScript and Next.js build; 19 routes generated.
- Browser Quality #51935746584: SUCCESS — 29 passed / 4 expected skips; Chromium axe WCAG 2.2 AA passed; Firefox and WebKit route/reflow checks passed.
- Documentation Quality #51935746588: SUCCESS.
- Artifact #17907196884: 21 full-page screenshots for Home, Services, About, Portfolio, Blog, Contact and preventive-maintenance article at 360px, 768px and 1440px.
- Screenshots for Home desktop/tablet/mobile and Services desktop/mobile were visually inspected; all 21 were reviewed in a contact-sheet pass for gross layout consistency. This is not a pixel comparison against the missing original customer-review screenshot.

## 8. G4 completion gaps — do not mark PASS

- Original customer-reviewed screenshot/source render is not stored in the repository; pixel-exact equivalence cannot be established.
- Manual screen-reader review has not been completed.
- Manual 200% browser zoom/reflow has not been completed. Current browser checks cover responsive viewport widths and horizontal overflow, not a full manual 200% zoom audit.
- Remaining interaction states, keyboard focus traversal and assistive-technology outcomes require manual verification.
- Client/owner visual acceptance of the current rendered pages is not newly recorded.
- Any future service-catalogue expansion requires explicit client confirmation and an update to the content baseline before public copy changes.

**Current decision:** M1/G4 remains IN PROGRESS. The code/source handoff and automated screenshot evidence are materially advanced, but manual accessibility and owner/client acceptance gates remain open.


## Final shared-label/accessibility refinement — 2026-12-26

The final code-bearing source is 028c7d7bc67ac83e605a575e0494032f5e4133c3. Header subtitle, Services eyebrow and Twitter metadata now consistently describe cooling/heating and related building mechanical systems. The brand-link accessible name includes the visible subtitle, avoiding a label-content-name-mismatch. Exact-head Web #51935746570 (46/46), Browser #51935746584 (29 passed / 4 expected skips, Chromium axe WCAG 2.2 AA) and Docs #51935746588 all passed.
