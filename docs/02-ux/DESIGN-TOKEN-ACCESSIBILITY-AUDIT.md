# Design Token Accessibility Audit — Dama Gostar

**Project:** HM-SERVICE-001  
**Related handoff:** `docs/02-ux/VISUAL-DESIGN-10-4-10-5-HANDOFF.md`  
**Status:** Provisional accessibility review; not a final brand-token lock  
**Audit date:** 2026-12-11

## 1. Purpose and scope

This note evaluates the contrast behavior of the provisional hexadecimal palette in the visual handoff. It does not claim that the values are exact pixel samples from the source artwork. The project owner has approved public use and adaptation of both supplied images, including cropping, recoloring, retouching, recomposition, and derivatives. Canonical originals remain preserved separately.

The two original assets remain authoritative visual references and must be retained as canonical originals. Image adaptation is approved; exact color sampling from source files and final owner approval of digital token values are still required before tokens are declared final.

## 2. Contrast method and acceptance criteria

Contrast ratios below use the WCAG relative-luminance formula for opaque sRGB colors.

- Normal text: at least **4.5:1** (WCAG AA).
- Large text: at least **3:1** (WCAG AA).
- Essential non-text UI boundaries/icons: at least **3:1** against adjacent colors.
- Do not use a color that fails the relevant threshold for text merely because it is a brand accent.
- Ratios are calculated for the exact hex values listed here; browser rendering, opacity, overlays, gradients, and image backgrounds can change the effective result and require separate testing.

## 3. Provisional palette under review

| Token | Provisional value | Intended role |
|---|---|---|
| brand-navy-950 | `#101923` | Dark hero/footer, high-contrast text surface |
| brand-navy-900 | `#182432` | Secondary dark surface |
| brand-blue-700 | `#1768A8` | Primary interactive blue |
| brand-blue-500 | `#3D91D0` | Decorative/secondary blue accent |
| brand-blue-200 | `#A8CBE8` | Light blue accent |
| brand-orange-600 | `#D96D22` | Warm accent |
| brand-orange-400 | `#F39A4A` | Warm accent on dark surfaces |
| neutral-950 | `#20252B` | Main text |
| neutral-600 | `#69737D` | Secondary text |
| neutral-200 | `#E1E6EB` | Borders/dividers |
| surface-0 | `#FFFFFF` | Main surface |
| surface-50 | `#F5F7F9` | Subtle alternate surface |

## 4. Calculated contrast results

| Foreground | Background | Ratio | AA normal text | AA large text |
|---|---|---:|---|---|
| navy-950 | white | 17.72:1 | Pass | Pass |
| navy-900 | white | 15.70:1 | Pass | Pass |
| blue-700 | white | 5.86:1 | Pass | Pass |
| blue-500 | white | 3.41:1 | Fail | Pass |
| blue-200 | navy-950 | 10.44:1 | Pass | Pass |
| orange-600 | white | 3.41:1 | Fail | Pass |
| orange-400 | navy-950 | 8.04:1 | Pass | Pass |
| neutral-950 | white | 15.43:1 | Pass | Pass |
| neutral-600 | white | 4.83:1 | Pass | Pass |
| neutral-600 | surface-50 | 4.4963:1 | Fail | Pass |
| neutral-200 | white | 1.26:1 | Not text-safe; do not use as sole essential boundary | Fail |

## 5. Usage decisions

1. Use `brand-blue-700` for primary links and buttons with white text, subject to focus/hover-state checks.
2. Do not use `brand-blue-500` or `brand-orange-600` for normal-size text on white. Restrict them to large text, decorative marks, or non-text accents that independently meet non-text contrast requirements.
3. `brand-orange-400` may be used as a foreground accent on `brand-navy-950` at the evaluated ratio, but re-check any opacity or overlay.
4. Use `neutral-950` or `neutral-600` for body and secondary text on white. Do not use the current neutral-600 value (#69737D) for normal-size text on surface-50: its unrounded ratio is 4.4963:1 and fails the 4.5:1 threshold. A candidate adjustment (#666F79) calculates to 4.7523:1 on surface-50, but remains provisional and requires design-owner approval and rendered-state verification.
5. `neutral-200` is suitable only for subtle decorative separators where contrast is not essential. Do not rely on it alone to communicate input boundaries, selected states, or focus.
6. Never communicate status, selection, or category using color alone. Pair color with text, shape, icon, or another visible cue.
7. Focus indicators must be visible against both the component and surrounding surface; verify each actual state rather than assuming the base palette is sufficient.

## 6. Required verification before token lock

- [ ] Sample exact colors from the original source assets using a reproducible color-sampling method; record sample locations and values.
- [ ] Obtain owner approval for the selected digital palette (image-use approval does not automatically lock color tokens).
- [ ] Recalculate contrast with full precision for every actual foreground/background pair, including hover, active, disabled, focus, error, success, and warning states.
- [ ] Verify keyboard focus and essential component boundaries against adjacent surfaces.
- [ ] Test at 200% zoom and narrow viewport widths; confirm no color-only communication.
- [ ] Record the final token set and version in the design-system source before implementation consumes it.

## 7. Implementation boundary

This document is a design review artifact only. It is not a Figma library, production CSS token file, browser test report, or approval to publish client artwork. Application implementation and rendered accessibility testing remain outstanding until application source code exists.
