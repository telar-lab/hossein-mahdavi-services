# Phase 1 Premium UI/UX Acceptance Standard

**Project:** HM-SERVICE-001 — Dama Gostar  
**Version:** 1.0.0  
**Status:** Owner-confirmed product requirement; implementation and final visual approval remain in progress  
**Related:** Issue #35, Issue #44, PR #45, PR #38, PRD baseline, Design System Component Specification, Competitive UX Quality Benchmark

## 1. Binding product requirement

The project owner explicitly requires a best-in-class, premium user-interface and user-experience outcome comparable in quality to leading large websites in the HVAC, building-systems, and technical-services sector.

A generic template, visually ordinary website, inconsistent page set, or merely functional implementation is not acceptable. This requirement applies to the complete Phase 1 experience, not only the homepage or selected showcase pages.

This standard raises the quality bar; it does not authorize scope expansion or unsupported business claims.

## 2. Product and content boundaries

- Preserve the approved Phase 1 scope: public website and initial single-administrator management experience.
- Preserve the approved information architecture and project architecture. Material changes require the applicable decision/ADR.
- Do not invent service details, client/project references, testimonials, credentials, warranties, years of experience, response SLAs, service areas, prices, or measurable outcomes.
- The detailed service catalogue and About copy remain unpublished until client approval.
- Portfolio and Blog remain honest, intentionally empty states until approved content exists.
- Online request submission remains inactive until Issue #42 API, privacy, upload, retention, and security contracts are approved and implemented.
- Direct phone contact may be presented using the owner-confirmed contact record. Do not imply WhatsApp is enabled without confirmation.
- Preserve canonical supplied brand artwork. Approved adaptations and derivatives must retain source provenance and must not be presented as evidence of completed client work unless verified.

## 3. Experience quality requirements

### 3.1 Visual direction
- Premium technical-services art direction: precise, calm, engineered, trustworthy, and distinctive.
- Strong editorial hierarchy, intentional composition, deliberate whitespace, balanced density, and consistent section rhythm.
- Use real approved imagery with purposeful crops and focal points. Do not use generic stock imagery, HVAC clip-art, or decorative effects as substitutes for authentic content.
- Avoid template-like card repetition, gratuitous gradients, glassmorphism, heavy shadows, neon colors, and motion-heavy interactions.
- Maintain a coherent identity across all public routes and the admin experience.

### 3.2 Typography and localization
- Persian-first and RTL-first layout with verified Vazirmatn font licensing, shaping, and required weights.
- Validate Persian numerals, phone numbers, Latin technical terms, URLs, dates, punctuation, and mixed-direction content.
- Use logical CSS properties and avoid fragile left/right-specific layout assumptions.
- Keep line length, line-height, heading scale, and text contrast appropriate for Persian reading.

### 3.3 Responsive composition
- Review at 360, 390, 640, 768, 900, 1024, 1280, and 1440 CSS pixels, plus content-driven intermediate widths.
- No horizontal overflow, clipped controls, awkward wrapping, inaccessible menus, or collapsed visual hierarchy.
- Mobile is a designed experience, not a compressed desktop layout.
- Verify touch target size, keyboard behavior, zoom/reflow, and focus visibility.

### 3.4 Interaction and state completeness
For every applicable component and flow, define and verify default, hover, focus-visible, active, disabled, loading, empty, validation, error, success, permission, and recovery states.

Navigation, contact links, request entry points, empty states, breadcrumbs, and feedback must communicate clearly and behave consistently. Do not display a form as functional when no secure submission path exists.

### 3.5 Accessibility, performance, and trust
- WCAG 2.2 AA is the target, including semantic structure, keyboard-only operation, focus order/visibility, contrast, screen-reader output, zoom/reflow, and reduced motion.
- Verify rendered contrast for real component states; provisional palette calculations alone are insufficient.
- Preserve image dimensions/aspect ratios, optimize assets, avoid layout shift, and use appropriate loading priorities.
- Public content must be accurate, permissioned, and traceable to its source.

## 4. Page-level acceptance

| Surface | Required outcome |
|---|---|
| Home | Distinctive, high-quality brand introduction; clear activity orientation; contact-first primary journey; no unsupported claims |
| Services | Clear service discovery and honest approved-content states; detailed pages only for approved services |
| Service detail | Consistent editorial structure, useful verified information, related paths and contact CTA; no invented details |
| Portfolio | Premium evidence-led archive and detail template; empty state until real projects and permissions exist |
| Blog | Readable editorial archive/article template; empty state until approved articles exist |
| About | Strong brand presentation without publishing unapproved biography or credentials |
| Contact | Immediate access to verified phone and hours; no unconfirmed channel or address |
| Request | Clear explanation of inactive online submission and safe direct-contact alternative |
| Admin | Consistent professional design, secure single-admin access, clear request/content workflows and complete states |

## 5. Verification gates

The website cannot be accepted as visually complete based only on a successful build, static route generation, automated axe scan, or a few desktop screenshots.

Required evidence includes:
- Exact-head Web, Documentation, and Browser Quality checks.
- Rendered screenshots for the agreed route/viewport matrix and review of the actual images.
- Manual responsive review at narrow, intermediate, tablet, and desktop widths.
- Keyboard-only journey review.
- Real screen-reader review.
- Manual rendered contrast sampling for actual states.
- 200% zoom/reflow review.
- Cross-browser verification on supported Chromium, Firefox, and WebKit targets.
- Visual consistency review across all public routes and shared components.
- Independent human review and owner visual acceptance.

Any failed or unavailable check remains FAIL or BLOCKED; it must not be relabeled PASS. A runner-allocation failure is not an application test failure, but it is also not a passing test.

## 6. Current implementation boundary

The current PR #45 source is an initial public application foundation. Existing automated evidence does not establish final visual quality. The first implementation increment improves the shared visual system and the public Home, Services, About, Contact, Blog, Portfolio, and Request surfaces while preserving content/security gates.

The following remain explicitly open until evidence is recorded:
- Exact source-artwork color sampling and owner approval of final digital tokens.
- Full visual review of all rendered pages.
- Manual screen-reader, zoom/reflow, and contrast verification.
- Complete Firefox/WebKit verification for the latest code-bearing head.
- Client approval of detailed service and About content.
- Backend/API/privacy/security contracts and request persistence.
- Admin implementation and hosting/release readiness.

## 7. Definition of acceptance

Phase 1 UI/UX is accepted only when all applicable page-level requirements, responsive and accessibility checks, interaction states, content-integrity controls, and visual-review gates have evidence tied to the exact candidate SHA, with unresolved limitations explicitly approved or closed.

This document does not authorize Production deployment, domain/DNS changes, backend activation, purchases, or public publication of unapproved content.


## Brand palette decision — 2026-12-13

Owner decision: derive the digital interface identity from the canonical supplied logo and banner, not the exploratory green/sage/ivory/copper direction. The current semantic tokens and contrast usage rules are defined in `BRAND-COLOR-IMPLEMENTATION.md`. This applies to every public route and the admin interface. The supplied original artwork remains unchanged and is retained as canonical source material. Rendered contrast, screen-reader, zoom/reflow, and full visual review remain open; the palette decision itself is no longer provisional.
