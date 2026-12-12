# Dama Gostar — Dedicated Design System v1

**Project:** HM-SERVICE-001 / Dama Gostar  
**Version:** 1.0.0  
**Status:** Initial visual direction and editable Figma artifacts created; design review and implementation mapping remain in progress.  
**Figma:** https://www.figma.com/design/zc1TzjZKnBzGMrOrW23paZ  
**Figma version:** `2432193208093390444`  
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

## 8. Acceptance gates still open

- Inspect the rendered Figma artboards at normal scale and review RTL text fit, contrast, image crop, and spacing.
- Confirm palette against client logo/brand assets.
- Replace conceptual photography with approved source assets before production.
- Complete tablet and remaining public-page artboards.
- Map and implement reusable components in Next.js.
- Run exact-head build, tests, responsive and accessibility checks.
- Review protected Preview visually; deployment READY alone is not visual acceptance.
- Keep PR #48 Draft until design, implementation, CI evidence, and visual QA gates pass.

## 9. Change log

### 2026-12-13 — Initial design-system build
- Created a dedicated Figma design file and session.
- Added 34 color, spacing, and radius variables and eight Persian typography styles.
- Created editable desktop/mobile home concepts, service index, and request-service artboards.
- Added five reusable UI components.
- Generated one conceptual hero photograph; Figma AI credits were consumed.
- No application code, production settings, domain, DNS, backend, or deployment were changed in this design increment.
