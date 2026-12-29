# Dama Gostar — Brand-aligned digital color implementation

**Status:** Implemented on the public-experience working branch; rendered contrast and final visual acceptance remain open.
**Decision:** The digital interface must use the colors present in the supplied canonical logo and banner, rather than the exploratory forest/sage/ivory/copper direction.

## Source assets

- `public/brand/dama-gostar-emblem.jpeg` — canonical emblem artwork.
- `public/brand/dama-gostar-banner.jpeg` — canonical full brand banner.

The artwork visibly establishes a dark graphite/navy foundation, saturated technical blue, warm orange, and metallic silver. The website retains a light neutral reading surface so the brand colors remain accents and structural anchors rather than reducing text readability.

## Semantic implementation tokens

| Token | Value | Intended use |
|---|---|---|
| Ink | `#20252b` | Main body text |
| Ink soft | `#666f79` | Secondary text |
| Navy | `#101923` | Hero, strong headings, dark surfaces |
| Navy soft | `#182432` | Secondary dark surfaces |
| Technical blue | `#1768a8` | Primary actions, links, navigation emphasis |
| Blue hover | `#125787` | Hover/active emphasis |
| Blue tint | `#eaf2f8` | Subtle selected and information surfaces |
| Warm orange | `#f39a4a` | Brand accent and restrained highlights |
| Accessible deep orange | `#b85b16` | Focus indicator and orange text where a 4.5:1 contrast ratio is required |
| Silver/line strong | `#aab9c5` | Dividers, borders and neutral metallic cue |
| Surface | `#ffffff` | Main reading surface |
| Soft surface | `#f5f7f9` | Alternating sections and panels |

These are implementation values selected to harmonize with the supplied artwork; they are not represented as a forensic per-pixel color-profile extraction. Rendered contrast must still be measured for text and interactive states before acceptance.

## Usage rules

1. Keep navy as the principal dark brand field; do not replace it with green.
2. Use blue for primary actions and navigational emphasis.
3. Reserve the artwork orange for concise accents and decorative highlights. Use the darker accessible orange companion for focus indicators or text on light surfaces; do not use the light artwork orange for small text or white text on orange.
4. Use silver as a neutral structural color, not as low-contrast body text.
5. Keep the canonical logo and banner unchanged; do not recolor or recreate them with CSS.
6. Use semantic CSS variables instead of introducing new one-off brand hex values.
7. Check WCAG 2.2 AA contrast against actual rendered states and test keyboard focus, hover, pressed, disabled and selected states.

## Supersession

This decision supersedes the exploratory green/sage/ivory/copper Direction D override in the stylesheet. The earlier palette is not an approved brand system and must not be reintroduced into new pages or components.

## Remaining verification

- Sample source artwork pixels with a color-profile-aware tool and record any refinements if exact sampling is required.
- Inspect the deployed Preview at the agreed viewport matrix.
- Run rendered contrast checks and manual keyboard/screen-reader review.
- Keep final visual acceptance open until independent review and owner sign-off.
