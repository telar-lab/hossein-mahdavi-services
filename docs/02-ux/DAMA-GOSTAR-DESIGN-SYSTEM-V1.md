# Dama Gostar — Dedicated Design System v1

**Project:** HM-SERVICE-001 / Dama Gostar  
**Version:** 1.0.0  
**Status:** Superseded as the active visual direction by the owner rejection on 2026-12-13; retained as historical record only.  
**Figma:** https://www.figma.com/design/zc1TzjZKnBzGMrOrW23paZ  
**Last saved Figma version:** `2432192018387355329` (the live canvas also contains subsequent Services and Request desktop artboards)  
**Design session:** `95fd8ed9-f8cf-49be-8101-4744b8438ffc`

## 1. Design intent

Create an ownable, Persian-first visual identity for a local building-services company focused on HVAC, cooling, heating, and mechanical installations. The interface must feel technically competent, calm, contemporary, editorial, and human.

This is not an elevator-manufacturer design reference and not a generic home-services template. The primary competitive category is HVAC contractors and building-services companies. Visual references inform composition and interaction patterns; the final visual language is owned by Dama Gostar.

## 2. Initial visual direction

- **Positioning:** engineered comfort, clear service process, dependable workmanship.
- **Visual character:** architectural editorial layouts, strong typographic hierarchy, restrained technical details, generous whitespace, real service photography, deliberate asymmetry.
- **Primary language:** Persian, RTL.
- **Typeface:** Vazirmatn (verified available in Figma).
- **Avoid:** repeated phone CTAs, generic icon-card grids as the default page structure, excessive gradients/shadows, decorative noise, fabricated proof, unverified claims, and oversized sticky navigation.

## 3. Initial tokens

### Color palette

| Token | Value | Intended use |
|---|---|---|
| Forest 950 | `#102E2B` | Main brand surface / hero |
| Forest 900 | `#173D38` | Strong text and deep surfaces |
| Forest 700 | `#28645A` | Primary action |
| Teal 500 | `#4D8F80` | Secondary brand accent |
| Mint 100 | `#DCEAE3` | Soft brand surface |
| Ivory 50 | `#F7F6F1` | Main canvas |
| Ivory 100 | `#EEECE3` | Alternate surface |
| Ink 900 | `#1E2927` | Primary text |
| Ink 600 | `#68736F` | Secondary text |
| Copper 500 | `#D8794D` | Sparse action accent |
| White | `#FFFFFF` | Cards and inverse text |
| Line | `#DDE2DC` | Subtle borders |

These are **concept palette values**, not sampled from an approved client logo. They remain provisional until client brand assets are checked.

### Typography ramp

| Style | Family / weight | Size / line-height |
|---|---|---:|
| Display / Hero | Vazirmatn Bold | 64 / 76 |
| Heading H1 | Vazirmatn Bold | 48 / 60 |
| Heading H2 | Vazirmatn Bold | 36 / 46 |
| Heading H3 | Vazirmatn SemiBold | 26 / 36 |
| Body Large | Vazirmatn Regular | 18 / 32 |
| Body Base | Vazirmatn Regular | 16 / 29 |
| Body Small | Vazirmatn Regular | 14 / 24 |
| Eyebrow | Vazirmatn SemiBold | 12 / 20 |

### Spacing and radius

Spacing tokens: 8, 12, 16, 24, 32, 48, 64 px.  
Radius tokens: 8, 14, 22, 30, and pill.

## 4. Figma structure

The Figma Starter plan currently permits three pages. The file uses those pages deliberately:

1. **01 — Brand Foundations** — 34 local variables, typography styles, palette and type specimens.
2. **02 — Website / Home** — editable desktop and mobile home concepts, plus service-index and service-request desktop artboards.
3. **03 — UI Components** — reusable primary, secondary and accent buttons, service card, and text field.

Key frames:
- Desktop home: `1:74` (1440 × 1120)
- Mobile home: `1:111` (390 × 844)
- Services index: `3:2` (1440 × 1040)
- Service request: `3:28` (1440 × 1040)
- Component board: `2:2` (1440 × 1120)

Reusable components:
- Primary button: `2:6`
- Secondary button: `2:8`
- Accent button: `2:10`
- Service card: `2:13`
- Text field: `2:21`

Mobile Services and Mobile Request artboards were not created in this session because the Figma Starter MCP call allowance was reached. The existing mobile Home artboard is present.

## 5. Interaction and contact hierarchy

- Primary conversion action: **ثبت درخواست خدمت**.
- Secondary action: explore services.
- Do not display the phone number in the mobile header.
- Do not repeat phone number in hero, multiple feature blocks, and footer.
- Phone remains available in the dedicated contact context and other genuinely necessary points only.
- No unsupported WhatsApp, social account, address, service-area, guarantee, credential, or review claims.
- The request form in Figma is a visual concept only. Submission remains inactive until the approved API/persistence contract is implemented.

## 6. Image and content integrity

A concept hero photograph was generated and placed in Figma for composition exploration. It is not evidence of an actual Dama Gostar project, employee, or completed installation. Replace it with client-owned/licensed real photography before production where it could be interpreted as proof of actual work.

Portfolio images, testimonials, credentials, detailed service promises, coverage areas, and quantified outcomes must come from verified client material.

## 7. Implementation mapping

The Figma file is the visual source of truth for the next design-to-code increment. Map:
- semantic colors to CSS custom properties;
- typography styles to the existing Vazirmatn setup;
- buttons, service cards, fields, and page shell to shared React components;
- desktop and mobile artboards to responsive breakpoints;
- CTA hierarchy and contact policy to all public routes.

Do not replace the current implementation in one blind pass. Implement one representative route, compare the rendered result against Figma, correct deviations, then extend the validated system to remaining public pages.

The first desktop Home frame was passed through Figma's design-context workflow and its rendered screenshot was inspected. The Figma MCP Starter call allowance was then reached. The generated hero image has an export URL, but it has not yet been materialized into the application repository; therefore the code implementation has deliberately not started and no temporary Figma asset URL has been added to the site.

## 8. Acceptance gates still open

- Review Services Index and Service Request artboards visually at normal scale; Home desktop/mobile screenshot has been inspected.
- Confirm palette against client logo/brand assets.
- Replace conceptual photography with approved source assets before production.
- Complete Mobile Services, Mobile Request, tablet, and remaining public-page artboards.
- Map and implement reusable components in Next.js after the hero asset is available locally.
- Run exact-head build, tests, responsive and accessibility checks.
- Review protected Preview visually; deployment READY alone is not visual acceptance.
- Keep PR #48 Draft until design, implementation, CI evidence, and visual QA gates pass.

## 9. Change log

### 2026-12-13 — Initial design-system build
- Created a dedicated Figma design file and session.
- Added 34 color, spacing, and radius variables and eight Persian typography styles.
- Created editable desktop/mobile home concepts, desktop service index and desktop request-service artboards.
- Added five reusable UI components.
- Generated one conceptual hero photograph; Figma AI credits were consumed.
- Figma Starter MCP call allowance was reached before the mobile service/request artboards and final version checkpoint.
- No application code, production settings, domain, DNS, backend, or deployment were changed in this design increment.


## Status correction — 2026-12-13: exploratory / superseded

**Current status: EXPLORATORY ONLY — NOT APPROVED FOR IMPLEMENTATION.**

The previous Figma file and all artboards, components, tokens, palette, and typography decisions documented above are retained as exploratory artifacts. They are not an approved design system and are not the visual source of truth for implementation. The owner's explicit direction is to restart from category-specific research, customer journeys, UX architecture, and competing visual concepts.

The forest/teal/ivory/copper palette, type ramp, component choices, layout patterns, and AI-generated hero image must not be treated as approved brand decisions. Do not map these tokens to CSS or implement pages from these frames. The concept hero image remains non-evidentiary and must never be represented as a real technician, employee, or completed project.

The Figma MCP Starter call allowance was reached during the prior session. Further inspection or editing of this file is currently blocked by that service limit. No claim is made that the file has been visually re-audited or that the remaining artboards have been completed.

The next design baseline must be built in this order:
1. Competitive and customer-intent research.
2. UX architecture and content evidence matrix.
3. Three genuinely distinct visual concepts.
4. Owner selection of a direction (a real creative decision, not a routine progress confirmation).
5. Design system derived from the selected direction.
6. Full responsive page inventory, interaction states, prototype, and QA.
7. Design-to-code only after design acceptance.

See `COMPETITIVE-UX-RESEARCH-BASELINE.md` and the reset decision in `UI-UX-SPECIFICATION.md`.


## Binding owner decision — canonical brand palette (2026-12-13)

Any earlier forest/teal/green/sage/ivory/copper palette or exploratory visual direction described above is superseded and must not be used for implementation. The owner selected the colors of the supplied canonical Dama Gostar logo and banner as the only approved brand source for both public and admin interfaces. The current implementation tokens and usage constraints are defined in `BRAND-COLOR-IMPLEMENTATION.md`: navy `#101923`, technical blue `#1768a8`, artwork orange `#f39a4a` (restrained accents only), accessible deep orange `#b85b16` (focus and text on light surfaces), silver `#aab9c5`, and neutral white/soft surfaces. Canonical source files remain unchanged. The palette decision is approved; rendered contrast and complete visual/accessibility verification remain open and must not be inferred from token values alone.


## Supersession notice — 2026-12-13

The owner rejected the overall visual outcome as insufficiently distinctive. This v1 concept palette and its original composition are not an active implementation target. In particular, do not implement or revive the Forest/Teal/Mint/Ivory/Copper palette from this document. The active proposed direction is [Art Direction & Visual Composition v2](DAMA-GOSTAR-ART-DIRECTION-V2.md), using the canonical navy/technical-blue/orange/silver brand system documented in `BRAND-COLOR-IMPLEMENTATION.md`. The original Figma artifacts remain historical/exploratory; no Figma edit or owner visual approval is claimed.
