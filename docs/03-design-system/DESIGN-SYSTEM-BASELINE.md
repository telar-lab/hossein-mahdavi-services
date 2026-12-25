# Design System — Baseline

**Version:** 1.0.0  
**Status:** Customer-reviewed homepage visual baseline accepted; source-derived tokens documented; rendered visual QA and complete page handoff in progress  
**Last reviewed:** 2026-12-07

The complete specification is maintained in [DESIGN-SYSTEM-SPECIFICATION.md](./DESIGN-SYSTEM-SPECIFICATION.md).

## Baseline principles
- Persian-first and RTL-native, not merely mirrored at the end.
- Mobile-first responsive layouts.
- Clear, trustworthy, service-oriented visual hierarchy.
- Consistent components and interaction states across public website and admin.
- Accessibility and legibility take precedence over decorative effects.
- Shared foundations with distinct public/admin presentation patterns.
- Reusable components without premature abstraction.

## Defined foundations
- Semantic and primitive color tokens
- Typography tokens (Vazirmatn is the primary candidate)
- 4px spacing scale
- Radius and shadow scales
- Initial responsive breakpoints
- Container, grid, and RTL rules
- Form, navigation, content, feedback, and admin component inventories
- Interaction state model
- Accessibility target WCAG 2.2 AA
- Component documentation and Design QA rules

## Initial values
Spacing base unit: 4px.  
Proposed breakpoints: 640px, 1024px, and 1280px thresholds.

The complete spacing scale and semantic token names are documented in DESIGN-SYSTEM-SPECIFICATION.md.

## Remaining design verification
- Verify extracted homepage tokens and typography in rendered browser screenshots at representative widths.
- Finalize component-specific dimensions and image aspect ratios where the source does not already define them.
- Complete visual QA for all page templates and the separate admin workspace.
- Record any real contrast, responsive or interaction defects with exact evidence.

Do not invent brand colors, client identity assets, or portfolio imagery. Temporary placeholders must be visibly marked and must not reach Production.


## Customer-reviewed homepage baseline — 2026-12-25

The owner confirms the current homepage/template has been shown to and liked by the client. Preserve its composition and extend its actual visual language to the full Phase 1 page inventory. A/B/C exploratory art directions are not an outstanding decision. Source-derived colors, font, container, radii, responsive thresholds and homepage composition are recorded in [OWNER-ACCEPTED-HOMEPAGE-BASELINE.md](../02-ux/OWNER-ACCEPTED-HOMEPAGE-BASELINE.md). The public and admin experiences share brand primitives but retain distinct layouts and task priorities. Rendered QA remains required; code inspection alone is not final visual acceptance.
