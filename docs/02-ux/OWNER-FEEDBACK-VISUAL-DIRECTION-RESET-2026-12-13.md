# Owner Feedback & Visual Direction Reset — 2026-12-13

**Project:** HM-SERVICE-001 — Dama Gostar  
**Branch:** `feat/35-premium-public-ux`  
**PR:** #48 — Draft / open / unmerged  
**Status:** Owner feedback recorded; revised art direction required; no visual acceptance.

## 1. Owner feedback

The owner stated that the overall appearance is not the distinctive result they expected. This is a direction-level rejection of the current visual outcome, not a request for isolated cosmetic fixes.

The current Preview must remain a working candidate only. READY on Vercel confirms deployment/build state, not design quality, responsive acceptance, or owner approval.

## 2. Source-level findings

A source inspection of the current branch confirms several reasons the experience can read as ordinary despite the existing premium-quality requirement:

- The Home hero is a conventional two-column text-and-emblem composition.
- The hero artwork displays the emblem inside decorative concentric rings; the supplied full banner is not used in the page composition.
- The Home page moves from the hero into a standard activity introduction/list and a contact feature. The hierarchy is clear but does not yet create a strong, ownable visual signature.
- The current CSS includes a large set of generic shared patterns and appended brand overrides. The canonical palette is present, but correct color tokens alone do not create distinctive art direction.
- No approved real service/project photography or verified portfolio evidence is currently available. The design must not disguise this content gap with generic stock photos, fake project imagery, invented metrics, or fabricated credentials.

These are source-level findings, not claims of a completed browser-based visual audit.

## 3. Binding brand constraints

- Preserve the canonical emblem and banner source files unchanged:
  - `public/brand/dama-gostar-emblem.jpeg`
  - `public/brand/dama-gostar-banner.jpeg`
- Use the approved palette from `BRAND-COLOR-IMPLEMENTATION.md`: navy, technical blue, restrained artwork orange, accessible deep orange, silver, and neutral reading surfaces.
- Do not revive the exploratory forest/sage/ivory/copper palette.
- Before placing the full banner as a prominent content image, verify that its embedded wordmark/text exactly matches the approved public brand name. Until verified, use it as a color/visual reference only; do not crop, rewrite, recolor, or otherwise alter the source artwork.

## 4. Revised art-direction objective

Rework the visual language around **precision-engineered comfort**: a distinctive technical-services identity that feels confident, architectural, calm, human, and premium.

The next implementation should:
1. Replace the conventional hero composition with a stronger editorial cover and a deliberate brand focal point.
2. Use the actual emblem as a designed identity element rather than a logo placed inside generic decorative rings.
3. Build a recognizable visual grammar from engineering geometry, controlled linework, asymmetric composition, precise typography, and the blue/orange cooling-heating contrast.
4. Replace repetitive generic card patterns with varied, content-appropriate compositions across Home, Services, About, Contact, Blog, Portfolio, and Request.
5. Establish a coherent responsive composition for mobile and desktop rather than shrinking the desktop layout.
6. Keep the primary contact/request journey obvious without repeating contact CTAs indiscriminately.
7. Preserve all content-integrity and backend/security gates. Empty portfolio/blog states remain honest; request submission remains inactive until approved backend contracts exist.

## 5. Acceptance gates

Do not mark the revised direction accepted based on source changes or a READY deployment alone. Require:
- Full-page rendered captures for every public route at narrow mobile, tablet, and desktop sizes.
- Review of actual screenshots and page-to-page visual consistency.
- Functional navigation and CTA verification.
- Keyboard, focus, reduced-motion, screen-reader, zoom/reflow, and rendered contrast checks.
- Exact-head Web, Documentation, and Browser Quality evidence.
- Owner visual approval.

## 6. Change boundary

This record does not authorize merging PR #48, Production deployment, domain/DNS changes, backend activation, fabricated content, or alteration of canonical brand assets. PR #48 remains Draft/open/unmerged.
