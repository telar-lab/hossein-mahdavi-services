# Public Preview & Art Direction V2 — Static Conformance Audit

**Date:** 2026-12-14  
**Project:** HM-SERVICE-001 — Dama Gostar  
**Scope:** Static source review plus live Preview route/metadata smoke checks. This is **not** a screenshot-based visual audit and does not establish responsive, visual-regression, or full accessibility acceptance.  
**Status:** Findings recorded; G4 remains BLOCKED; no UI implementation or release authorization.

## 1. Exact candidate and evidence

- Working branch: `feat/35-premium-public-ux`
- Latest READY Vercel deployment observed: `dpl_25esHaZ7kbXt881FgpKjaJ2p3Duz`
- Deployment commit: `0dca3a9afca2f63cd82a3421927f4064d4052faf`
- Deployment URL: https://hossein-mahdavi-services-avumyafjs-mohammad-goli-talari.vercel.app
- Deployment target: Preview (`target=null`), not Production.
- Vercel combined status on the commit: success. This is deployment status, not GitHub Actions test evidence.

### Live route smoke check

All seven public routes returned HTTP 200 on the exact READY Preview URL:

| Route | HTTP | Robots metadata | Observation |
|---|---:|---|---|
| `/` | 200 | `noindex, nofollow` | Home |
| `/services` | 200 | `noindex, follow` | Service overview |
| `/about` | 200 | `noindex, follow` | About |
| `/portfolio` | 200 | `noindex, follow` | Honest empty state |
| `/blog` | 200 | `noindex, follow` | Honest empty state |
| `/contact` | 200 | `noindex, nofollow` | Confirmed phone/hours |
| `/request-service` | 200 | `noindex, follow` | Explicitly inactive intake |

The noindex posture is consistent with the outstanding content and release gates. Do not remove it as part of this audit.

### Exact-head GitHub Actions

For `0dca3a9afca2f63cd82a3421927f4064d4052faf`:

- Browser Quality #298 / run `49279355804` — failure before executable steps.
- Web Quality #384 / run `49279355823` — failure before executable steps.
- Documentation Quality #450 / run `49279355672` — failure before executable steps.
- Job metadata returned `steps=null` and `logs_url=null` for all three jobs.

No tests, lint, typecheck, build, documentation validator, Playwright, or axe execution is evidenced on this exact head. Status is **NOT VERIFIED**, not PASS and not proof of an application defect.

## 2. Source-to-direction findings

The proposed Art Direction V2 is a direction document, not an accepted visual handoff. Current source must not be treated as approved merely because a Preview is READY.

### P1 — Home composition still conflicts with V2

- `src/app/page.tsx` renders two decorative orbit/ring elements around the main illustration.
- `src/app/globals.css` defines the orbit elements as concentric circular outlines.
- V2 explicitly rejects generic concentric rings and ornamental circular framing.
- Home also presents four icon-led need cards. V2 calls for three editorial service-domain rows and warns against defaulting to generic icon-card grids.

**Disposition:** Record as a design gap. Do not make a speculative UI patch while G4 is blocked.

### P1 — Contrast risks in source color pairs

Static WCAG relative-luminance calculations on the authored CSS values identify at least two normal-text risks:

| CSS text color | Background | Calculated contrast | Relevant use |
|---|---|---:|---|
| `#b66c2d` | `#ffffff` | 4.06:1 | Warm service eyebrow |
| `#9aa8b3` | `#ffffff` | 2.43:1 | Small need-card number |

Both are below the 4.5:1 WCAG AA requirement for normal text. The brand implementation document already specifies `#b85b16` as the accessible orange companion for text on light surfaces and says silver must not be used as low-contrast body text.

These are source-pair calculations, not rendered-state measurements. Final contrast must be rechecked against actual composited backgrounds, opacity, hover/focus/selected states and responsive variants. The 28px bold warm service index color `#c77a37` calculates to 3.35:1 on white; it clears the large-text threshold narrowly but should be reviewed for robustness.

### P2 — Contact action repetition

The global header, Home hero and footer repeat direct phone actions; the Services page repeats a call action in each service section. V2 asks for one deliberate contact hierarchy and specifically cautions against repeating phone CTAs in the hero, metadata and adjacent sections.

**Disposition:** Consolidate only after the accepted page compositions and conversion hierarchy are agreed.

### P1 — Service detail and admin scope remain incomplete

- The current public source contains a Services overview with anchor sections, not dedicated service-detail routes.
- Service task examples remain provisional until the client approves the final catalogue; the page remains noindex.
- Admin UX is documented, but admin application routes and operational modules are not implemented.
- Request intake remains intentionally inactive and clearly states that no data is received or stored.

These are known Phase 1 delivery gaps, not defects to hide with placeholder pages or fake functionality.

## 3. Positive controls observed

- Public shell is Persian-first and RTL; the shared layout includes a skip link and semantic main landmark.
- Desktop and mobile navigation expose the current route with `aria-current="page"`; the mobile menu has explicit expanded state, closes on route change, and restores focus on Escape/close.
- Portfolio and Blog show honest empty states rather than fabricated projects, authors, dates or articles.
- Request page clearly states that intake is inactive and no customer information is being stored.
- Contact content uses the confirmed phone and hours; unverified WhatsApp, address, social and credential claims are not introduced.
- All inspected public routes remain noindex on the Preview.

## 4. Evidence limits

No browser screenshots were captured in this run. Therefore this record does **not** claim:
- visual inspection of desktop/tablet/mobile screenshots;
- layout or overflow acceptance at the required viewport matrix;
- keyboard journey, screen-reader, 200% zoom/reflow or focus-order acceptance;
- rendered contrast or color-compositing acceptance;
- cross-browser or full WCAG conformance.

A READY Preview and HTTP 200 route responses do not replace these checks.

## 5. Required next actions

1. Keep PR #48 Draft and G4 BLOCKED until the owner accepts a complete visual direction and its responsive page compositions, states and component system.
2. When visual review is available, capture and inspect the exact Preview at the agreed desktop/tablet/mobile widths; attach evidence to the design handoff.
3. Resolve the Home ring/card-grid mismatch and the identified contrast risks within the accepted design direction, then repeat visual and accessibility checks.
4. Obtain client approval for the exact service catalogue and About copy before indexing or publishing those details.
5. Continue PR #43 contract closure and collect non-secret hosting evidence before OpenAPI freeze or backend work.
6. Investigate GitHub Actions runner allocation through authorized repository/account administration; do not weaken workflows or infer PASS.

## 6. Change boundary

This audit changed documentation only. No application source, API, database, migrations, authentication, request persistence, private uploads, Vercel settings, aliases, DNS, domain, Production deployment, merge, billing or client communication was changed or authorized.
