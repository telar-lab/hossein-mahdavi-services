# UI/UX Design Specification — HM-SERVICE-001

**Version:** 1.0.0 — reconciled baseline  
**Status:** Design baseline for page and component specifications.

## 1. Goal

Define a usable, credible, Persian-first experience for public visitors and a clear operational interface for the sole Phase 1 administrator. This document governs page structure, interaction, states, responsive behavior, accessibility, and design handoff.

## 2. User groups and UX principles

Users:
- Household customers
- Commercial customers/building managers
- Administrator (Hossein)

Principles:
- Mobile-first and low-friction request flow.
- Trust through real, verified content rather than invented claims.
- Clear service information and contact actions.
- Consistent components and predictable states.
- Readability and accessibility before decorative effects.
- Public website and admin panel share foundations but have distinct visual density and interaction priorities.

## 3. Visual direction

The current homepage/template has been shown to and liked by the client and is the accepted public-site visual baseline. Preserve its composition; do not require A/B/C selection or recompose the homepage. Extend its source-derived visual language to each Phase 1 page using page-specific information architecture and content hierarchy. The current implementation uses Vazirmatn and a navy/blue/orange/neutral palette; exact source-derived tokens are recorded in `docs/02-ux/OWNER-ACCEPTED-HOMEPAGE-BASELINE.md`. Verify rendered behavior before final visual acceptance. Do not fabricate portfolio imagery, testimonials, credentials, or service coverage. The admin shares brand primitives but remains a separate operational interface with its own shell and information density.

## 4. Public page inventory

- Home
- About
- Services Listing
- Service Detail
- Portfolio Listing
- Portfolio Detail
- Blog Listing
- Article Detail
- Contact
- Service Request

Home may include Header, Hero, service overview, verified differentiators, business introduction, real portfolio preview, request process, confirmed service areas, FAQ when verified, CTA, contact summary, and Footer.

Service detail should provide useful service-specific content and a CTA that preselects the service in the request form. Contact methods are external phone/WhatsApp actions; they are not automatically ingested.

## 5. Admin inventory

- Login
- Dashboard
- Requests list/detail and status history
- Services management
- Portfolio management
- Blog management
- General settings

Admin UI includes sidebar/header, breadcrumb, account/logout controls, stat cards, search/filter, tables or responsive lists, detail panels, content forms, media selection, and confirmation dialogs as required.

## 6. Responsive behavior

Mobile-first. Review mobile, tablet, desktop, and wide widths. Admin tables may transform into cards/lists on narrow screens. Ensure filters/search remain usable, phone links are actionable, attachments can be opened safely, and status actions remain accessible.

## 7. States and interaction

For relevant pages/components define:
- Loading
- Success
- Error
- Empty
- Not Found
- Unauthorized

Forms must show field-level validation, preserve valid values after recoverable failures, prevent accidental duplicate submission, and show success only after backend persistence is confirmed. Do not display a tracking code unless the backend actually returns one.

Destructive operations require confirmation. Do not expose internal stack traces or sensitive server details.

## 8. Accessibility

Target WCAG 2.2 AA. Include keyboard operation, visible focus, labels, accessible error/status announcements, contrast, semantic headings/landmarks, touch target sizing, zoom/reflow, reduced motion, and screen-reader testing for dynamic controls.

## 9. SEO and rendering

Public pages need semantic HTML and crawlable content. Rendering strategy is defined by the technical architecture and must not default to a client-only SPA. Admin routes are noindex and private. Use meaningful alt text, metadata, canonical URLs, and valid structured data only when supported by real facts.

## 10. Assets and content integrity

Required client inputs include logo, approved brand assets, real service images, real portfolio/work images, business information, and approved copy. Mark design placeholders clearly. Unverified or unlicensed assets cannot reach Production.

## 11. Design handoff

For each page and component record:
- Page/component identifier and version
- Desktop/mobile layouts and tablet behavior where needed
- Spacing, typography, tokens, and responsive rules
- Interaction and navigation behavior
- Loading/empty/error/success states
- Form validation and content requirements
- API/data dependencies
- Accessibility requirements
- Asset list and image dimensions
- Testable acceptance criteria

## 12. Approval and QA

Design proceeds from low-fidelity structure to detailed visual design and prototype. Review against wireframes and Design System, then run responsive, RTL, interaction, accessibility, and content-integrity QA. Existing 10.1–10.3 specifications should be reconciled, not recreated.


## 13. Dedicated visual system — 2026-12-13

The initial Dama Gostar visual direction is now authored in Figma rather than being left as prose-only guidance.

- Figma source: https://www.figma.com/design/zc1TzjZKnBzGMrOrW23paZ
- Design-system specification: `docs/02-ux/DAMA-GOSTAR-DESIGN-SYSTEM-V1.md`
- Visual language: Persian-first editorial HVAC/building-services identity; forest/teal/ivory palette with restrained copper accent; Vazirmatn type ramp; deliberate whitespace and image-led composition.
- Reusable components created in Figma: Primary, Secondary and Accent buttons; Service Card; Text Field.
- Editable artboards: desktop Home, mobile Home, Services Index, Service Request.
- Contact hierarchy changed: the primary CTA is service request; no phone number in the mobile header; avoid repeated phone-number placements across hero, content and footer. Phone remains in the dedicated contact context where appropriate.
- The hero photograph is AI-generated concept art for layout exploration only. It must not be presented as a real technician, employee, completed project or customer evidence; replace with approved client-owned/licensed photography before production.
- The form is a visual prototype only; submission remains inactive until the approved request API/persistence contract is implemented.
- Current Figma page limit: Starter plan supports three pages. The existing empty page was repurposed as the component library page; no plan upgrade was performed.

### Design-to-code sequence

1. Confirm visual direction and client brand asset compatibility.
2. Complete remaining public page artboards and tablet states.
3. Map Figma tokens and components to CSS variables and React components.
4. Implement one representative route and compare rendered output with Figma.
5. Extend the validated component system to all public routes.
6. Run exact-head build, automated tests, responsive/RTL/accessibility QA and protected Preview visual review.

This visual direction is an initial design proposal, not final client brand approval or production acceptance. The prior UI implementation remains unapproved for visual acceptance until reconciled with the Figma source.


## Governance correction — 2026-12-13: exploratory design reset

The Figma file linked above is retained as **exploratory material only**. It is not the approved visual source of truth, is not a complete page system, and must not be used as the basis for design-to-code implementation. The previous visual direction and its artboards are superseded as a delivery baseline by the owner's decision to restart the design process from research and UX architecture.

Required sequence:
1. Complete category-specific competitive UX research and evidence review (see `COMPETITIVE-UX-RESEARCH-BASELINE.md`; preliminary only).
2. Define audience intents, user journeys, sitemap, page hierarchy, and content evidence requirements.
3. Create and compare three materially distinct visual directions before selecting a design route.
4. Establish and validate the design system only after a direction is selected.
5. Design the complete responsive page inventory, interactions, and states.
6. Prototype and run design/accessibility review before any design-to-code work.

No existing Figma frame is considered approved. No application implementation should be changed to match the exploratory Figma file. Preserve current code and keep PR #48 Draft until a complete, reviewed design and implementation acceptance path exists.


## Design-tool execution correction — 2026-12-13

The earlier Figma-only production assumption is superseded. Figma remains exploratory material and its Starter quota does not block design work. Three alternative visual concepts have now been built and rendered in MagicPath; see `docs/02-ux/MAGICPATH-VISUAL-DIRECTIONS-2026-12-13.md`.

These concepts are independent explorations, not the approved design system. The earlier palette, components, artboards and generated imagery in the Figma file remain non-authoritative. Do not implement from them or from the MagicPath concepts until comparative evaluation, responsive and accessibility QA, and client brand/content reconciliation are complete.


## Comparative concept review — 2026-12-13

The initial A/B/C MagicPath concepts were reviewed at source and preview level. A and B have unresolved navigation anchors; all three contain invented phone contact links and omit a request form. These are exploratory references only.

A fourth synthesis, **D — Human Engineering Hybrid** (MagicPath component `482813757270147072`, revision `482813757270147073`), is now the recommended working direction. It combines human-centred service language, clear service/process structure and restrained warm/green visual styling. It includes a prototype-only request form with explicit non-persistence disclosure, working in-page anchors, semantic labels, skip link, focus styles and mobile menu state.

This is not approved for implementation. Responsive source breakpoints are not visual QA. Real-browser viewport captures, keyboard/screen-reader/contrast/zoom checks, final client assets/content and backend form contract remain acceptance gates. Do not copy the prototype into the application or deploy before those checks.


## Public page templates — 2026-12-13

MagicPath now contains two additional build-successful templates under working direction D:
- D1 Service Detail: breadcrumb, hero, overview, process, FAQ and request CTA.
- D2 Portfolio + Journal Listing: tab switch between project portfolio and educational journal; portfolio category filter; sample project cards and provisional article cards.

These are information-architecture and visual prototypes only. The D1 service copy and service scope are provisional pending client confirmation. D2 portfolio cards are sample structures; journal content is placeholder and must be authored/reviewed before publication. Source audit found placeholder href="#" destinations that must be resolved. MagicPath preview access was blocked by API quota exhaustion, so rendered QA is still outstanding despite successful builds.

Acceptance gates before implementation: open previews and inspect at mobile/tablet/desktop widths; resolve every link; verify empty/loading/error states for dynamic content; run keyboard, focus, zoom/reflow, screen-reader and contrast checks; confirm all real project assets and editorial copy; and reconcile the final service catalogue with the client. Do not merge or deploy prototypes.


## Admin panel baseline — 2026-12-13

The Phase 1 admin information architecture and interaction requirements are now specified in `docs/02-ux/ADMIN-PANEL-UX-SPECIFICATION.md`. This is a design/acceptance baseline only; no admin route or backend implementation is implied. Use it as the source of truth when the admin implementation phase begins.


## Binding owner decision — canonical brand palette (2026-12-13)

Any earlier forest/teal/green/sage/ivory/copper palette or exploratory visual direction described above is superseded and must not be used for implementation. The owner selected the colors of the supplied canonical Dama Gostar logo and banner as the only approved brand source for both public and admin interfaces. The current implementation tokens and usage constraints are defined in `BRAND-COLOR-IMPLEMENTATION.md`: navy `#101923`, technical blue `#1768a8`, artwork orange `#f39a4a` (restrained accents only), accessible deep orange `#b85b16` (focus and text on light surfaces), silver `#aab9c5`, and neutral white/soft surfaces. Canonical source files remain unchanged. The palette decision is approved; rendered contrast and complete visual/accessibility verification remain open and must not be inferred from token values alone.


## 14. Owner-confirmed visual baseline — 2026-12-25

The earlier exploratory A/B/C selection checkpoint is superseded. The accepted homepage is the visual source; preserve it and extend its visual language to the public pages without mechanically copying its section layout. See [OWNER-ACCEPTED-HOMEPAGE-BASELINE.md](OWNER-ACCEPTED-HOMEPAGE-BASELINE.md). The approved page-specific wireframes remain the source for information architecture, states and task flows. Admin UI uses the same brand primitives but follows its own admin wireframes and shell.
