# MagicPath Visual Directions — HM-SERVICE-001

**Date:** 2026-12-13  
**Status:** Exploratory concepts — not approved for implementation  
**Project:** Dama Gostar / Hossein Mahdavi Services  
**Tool:** MagicPath  
**Project ID:** `482790104532922368`

## Why this exists

Figma Starter quota was exhausted. Rather than pause visual work, three independent Persian RTL React concepts were created in MagicPath. They share the agreed Phase 1 service scope and content-integrity constraints, but deliberately test different brand positions.

## Concept A — Editorial Architecture

- Component: `482812153548640256`
- Revision: `482812153548640257`
- Visual language: warm ivory, sage/forest green, restrained copper accent, architectural geometry, editorial whitespace.
- Positioning hypothesis: calm, considered, premium building-services brand.
- Strengths: spacious hierarchy, architectural composition, service overview, clear request CTA.
- Risks: may feel too lifestyle/editorial and not sufficiently service-human without real project photography and proof.

## Concept B — Human Service Documentary

- Component: `482812161438126080`
- Revision: `482812161438126081`
- Visual language: cream, sage, terracotta, warm approachable composition, human-centred illustration.
- Positioning hypothesis: trustworthy local service provider with respectful customer experience.
- Strengths: clearest emotional promise, approachable copy, service cards and relationship-focused narrative.
- Risks: the human figure is illustrative, not a real technician. Must be replaced by approved photography; avoid implying team size or real staff.

## Concept C — Technical Precision

- Component: `482812168727830528`
- Revision: `482812168727830529`
- Visual language: navy, teal, engineering grid, system diagram, structured service catalogue.
- Positioning hypothesis: technically rigorous building-systems specialist.
- Strengths: strongest technical differentiation, structured service list and process explanation.
- Risks: can become cold or abstract for household customers; requires human reassurance and real service proof.

## Build and visual verification

All three MagicPath builds returned `completed`. Each rendered component preview was opened and visually inspected. The first viewport was checked for visual hierarchy, RTL composition, typography, color balance, and concept distinction.

This is not equivalent to:
- Full-page screenshot review.
- Responsive interaction testing at the agreed viewport matrix.
- Keyboard, screen-reader, zoom/reflow, contrast or cross-browser QA.
- Client approval of identity, content, contact information or service catalogue.
- Production implementation or deployment.

## Content and trust safeguards

- Phone values shown in the concepts are illustrative placeholders and must not be published.
- Geometric and human figures are CSS/vector illustrations, not real technicians, customers, equipment or completed work.
- No ratings, years in business, licenses, guarantees, 24/7 claims, testimonials, project outcomes or service-area promises are asserted.
- The final service list, service area, brand identity, contact channels and business profile remain subject to client confirmation.
- The Phase 1 request form remains a request-intake workflow; these concepts do not claim live appointment scheduling or persisted submissions.

## Comparative evaluation — initial qualitative read

| Criterion | A — Editorial | B — Human | C — Technical |
|---|---|---|---|
| Premium visual character | Strong | Medium–strong | Strong |
| Household approachability | Medium | Strong | Medium |
| Technical credibility | Medium–strong | Medium | Strong |
| Clear service discovery | Strong | Strong | Strong |
| Distinctive identity | Strong | Medium–strong | Strong |
| Dependency on real photography | Medium | High | Low–medium |
| Risk of feeling impersonal | Low | Low | High |

This matrix is a qualitative design-team hypothesis, not a user-research score or final ranking.

## Recommended next work

1. Run a proper comparative review against the premium acceptance criteria and user journeys.
2. Test each concept at mobile, tablet and desktop widths; inspect all sections, not only the first viewport.
3. Check semantic structure, keyboard navigation, focus states, reduced motion, contrast and zoom/reflow.
4. Replace placeholder phone/contact details and validate the content with the client.
5. Check whether a client-provided logo, palette and photography exist; reconcile before selecting a direction.
6. Select a direction only after evidence-based comparison, then derive tokens/components and design the complete page inventory.
7. Keep PR #48 Draft until design acceptance and implementation verification gates are met.

## Scope of changes

No files in the application repository were modified by this visual exploration. No Vercel project/deployment, Production, domain, DNS, backend, database, request persistence or admin authentication was changed.


## Comparative review and fourth synthesis — 2026-12-13

### Source + preview review of A/B/C
- **A — Editorial Architecture:** premium whitespace and service taxonomy, but header links `#work` and `#journal` have no targets; fabricated `tel:01100000000`; no request form.
- **B — Human Service Documentary:** strongest human tone, but `#work` has no target; fabricated `tel:01100000000`; no request form. Hero person is illustration, not real staff.
- **C — Technical Precision:** clearest service catalogue and process structure; inspected anchors resolve, but it still has fabricated `tel:01100000000` and no request form. Tone may feel less approachable to household customers.

### Direction D — Human Engineering Hybrid
- Component: `482813757270147072`; revision: `482813757270147073`; generated name: `finely-earth-6342`.
- Build status: `completed`; rendered preview opened and visually inspected.
- Synthesizes B's approachable service language, C's clear service/process structure, and A's restrained warm/green editorial palette.
- Adds complete navigation targets; removes invented phone details; includes a request-form prototype with required name, phone, service, city and area, plus optional description.
- Form explicitly discloses that data is not sent to or stored on a server. It is not a live form or appointment booking.
- Includes semantic sections/labels, skip link, visible focus styles, mobile menu state (`aria-expanded` / `aria-controls`) and CSS breakpoints for tablet/mobile/small mobile.
- Source checks: no unresolved in-page anchors, no phone placeholder, form and non-persistence disclosure present.
- Graphics are illustrative; no real team, project, rating, licence, warranty or experience claims are implied.

### Initial decision
**Recommended working direction: D — Human Engineering Hybrid.** It best combines an approachable tone with clear service discovery and request intake for the Phase 1 audience mix. This is an internal recommendation, not client approval or a frozen brand decision. A/B/C remain reference explorations, not implementation targets.

### Remaining QA gates
1. Real-browser full-page captures at 360/390/430, 768/900 and 1280/1440 widths.
2. Test menu, anchors, keyboard, focus, zoom/reflow, reduced motion and screen-reader labels.
3. Automated accessibility checks and manual contrast measurements; CSS alone does not establish WCAG conformance.
4. Verify Persian text wrapping and font loading across supported browsers.
5. Obtain approved logo/brand assets, contact details, service coverage, final service taxonomy and content.
6. Connect the form only to an approved backend contract; verify persistence, validation, upload limits, abuse protection and admin visibility end-to-end.
7. Design remaining public pages and admin UI after public direction validation.

### Implementation boundary
D exists only in MagicPath. It has not been copied into the application repository or deployed. Its form is non-persistent. No Vercel, DNS, domain, Production or database state changed.


## Page-template expansion — 2026-12-13

Two additional MagicPath components were created in project 482790104532922368:
- **D1 — Service Detail Page Template**: component 482816300855476224, revision 482816300855476225; build status completed.
- **D2 — Portfolio & Journal Listing Templates**: component 482816309827080192, revision 482816309827080193; build status completed.

D1 provides a service-detail structure with breadcrumb, service hero, explanation, process steps, FAQ and request CTA. Its sample text is provisional; the service catalogue, service scope, pricing language and operational commitments remain subject to client confirmation. D2 provides switchable portfolio/journal listings and a portfolio category filter. Portfolio cards are visibly marked as sample structures; article titles and copy are editorial placeholders and must not be published as factual advice until reviewed and authored.

Both components passed MagicPath's TypeScript/Vite build. The attempt to open their stored preview images was blocked because the MagicPath external-agent API-call quota reached 50/50. Therefore build success is confirmed, but rendered visual inspection, responsive viewport QA, link/anchor audit and accessibility testing are NOT confirmed. Source review noted remaining placeholder href="#" links in footer/CTA areas; these must be replaced with real routes or removed before implementation.

No application repository source, backend, database, Vercel, DNS, domain or Production was changed. These components remain design prototypes only.
