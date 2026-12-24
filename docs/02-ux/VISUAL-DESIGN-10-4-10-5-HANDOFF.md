# Visual Design Handoff — Portfolio and Blog

**Project:** HM-SERVICE-001 — Dama Gostar  
**Version:** 1.0.0  
**Status:** Visual handoff baseline for implementation  
**Source UX:** WIREFRAME-10-4-PORTFOLIO.md v2.0.0 and WIREFRAME-10-5-BLOG.md v2.0.0  
**Brand assets:** PR #32 — supplied images must be used unchanged

## 1. Brand direction

The visual language is a premium technical-services brand: precise, calm, engineered, trustworthy. The supplied identity combines a deep charcoal/navy field, cool blue cooling motif, warm orange heating motif, and metallic neutral details. The site should remain light and readable; use dark brand surfaces selectively for hero, footer, and high-emphasis bands rather than turning every page into a dark interface.

- Page canvas: very light cool-neutral.
- Cards and reading surfaces: white with subtle neutral borders.
- Primary interaction: deep/medium brand blue.
- Secondary accent: warm orange, used sparingly.
- Dark navy/charcoal: headings, footer, selected hero panels.
- Metallic silver: supporting detail only; never low-contrast body text.
- Persian typography: Vazirmatn, clear weight contrast, generous line height.
- Avoid gradients, glassmorphism, heavy shadows, neon colors, HVAC clip-art, and motion-heavy interactions.

The following are provisional values inferred visually from the supplied artwork. Confirm exact sampling from source files and verify contrast before locking production tokens:
- brand-navy-950: #101923
- brand-navy-900: #182432
- brand-blue-700: #1768A8
- brand-blue-500: #3D91D0
- brand-blue-200: #A8CBE8
- brand-orange-600: #D96D22
- brand-orange-400: #F39A4A
- neutral-950: #20252B
- neutral-600: #69737D
- neutral-200: #E1E6EB
- surface-0: #FFFFFF
- surface-50: #F5F7F9

## 2. Shared page frame

- RTL document flow, max content width 1200–1240px, centered.
- Desktop gutters 32px; tablet 24px; mobile 16–20px.
- Header is white/neutral, with the supplied emblem asset; use the approved image adaptation workflow when responsive or compositional variants are needed.
- Use the symbol-only source for compact brand placement. Cropping, retouching, recoloring, resizing, recomposition, and optimized derivatives are approved; retain canonical originals separately.
- Breadcrumbs are quiet and secondary.
- Main H1: 36px desktop / 28px mobile, weight 700, line-height 1.45.
- Section headings: 24–28px desktop / 20–22px mobile.
- Body: 16–18px, line-height 1.9; metadata 13–14px.
- Buttons: minimum 48px height, 12px radius, visible focus ring, concise Persian action labels.
- Cards: 12–16px radius, 1px neutral border, minimal shadow only when needed.

## 3. Portfolio listing — /portfolio

1. Shared header and breadcrumb.
2. Intro band with H1 and one concise factual paragraph.
3. Optional category filters, only when real categories exist.
4. Portfolio grid.
5. Pagination when needed.
6. One clear request CTA band.
7. Shared footer.

Grid:
- Wide desktop: 3 columns; standard desktop/tablet: 2; narrow mobile: 1.
- Gap 24px desktop, 16px mobile.
- Featured image ratio 4:3; preserve focal positioning and technical evidence.
- Card title 18–20px, summary 14–15px, action 14px.
- Category chip is small and neutral; blue reserved for selected filter/action.
- Orange is not used as a competing second CTA color.
- Hover feedback is subtle; focus-visible gets an equally clear non-hover cue.
- No fixed mobile CTA in the baseline.

## 4. Portfolio detail — /portfolio/[slug]

- Keep title and summary above primary media.
- Use a 7/5 split only when metadata is real and useful; otherwise use a single editorial column.
- Main image spans the content width with a natural focal point and reserved aspect ratio.
- Description width approximately 760px for comfortable Persian reading.
- Optional facts render as a compact neutral definition list; omit missing facts entirely.
- Gallery follows the description in a restrained two/three-column responsive grid.
- Related service and request CTA form one distinct closing section.
- Do not invent project facts, clients, dates, locations, brands, equipment, outcomes, metrics, ratings, testimonials, or credentials.
- If there are no approved projects, show the designed empty state instead of sample content.

## 5. Blog archive — /blog

- Shared header and breadcrumb.
- Intro title 36px desktop / 28px mobile; optional short introduction remains understated.
- Category navigation appears only when there are enough published articles to justify it.
- Article grid: 3 columns wide desktop, 2 columns tablet, 1 column mobile.
- Card cover ratio 16:9 with reserved dimensions; do not crop meaningful technical context.
- Category/date are small metadata; omit unknown values.
- Article title 18–20px with controlled line length; excerpt 14–15px with readable line-height.
- Link action uses blue; orange is a restrained editorial accent, not a default for every card.
- Pagination is centered and clearly marks the active page.
- A single contextual CTA may follow the archive; no intrusive floating/fixed banner.

## 6. Article detail — /blog/[slug]

- Reading column: 720–800px maximum, centered within the shared container.
- H1: 36–40px desktop / 28–32px mobile, line-height 1.5.
- Summary: 18–20px, visually distinct but subordinate to title.
- Metadata row: 13–14px; only real date, category, and approved byline are shown.
- Cover image: wide 16:9 where source allows; preserve intrinsic dimensions and focal point.
- Body: 17–18px desktop / 16px mobile, line-height 2.0, paragraph spacing 1.2–1.5em.
- H2: 26px; H3: 21–22px; lists and callouts use restrained neutral surfaces.
- Inline images remain within the reading column unless content requires a wider figure.
- Table of contents appears only for long articles with meaningful headings; on mobile it may collapse into an accessible disclosure.
- Related articles are secondary cards; related-service CTA appears after the article and before footer.
- Avoid sidebars on narrow layouts and sticky elements that compete with reading.

## 7. Brand asset handling

The project owner approved unrestricted public use and adaptation of both supplied brand images on 2026-12-11. Cropping, retouching, recoloring, resizing, recomposition, and optimized derivatives are permitted where they serve the design. Keep the two supplied files as canonical originals and store derivatives separately. Preserve the intended brand identity and do not imply that the promotional banner depicts a completed client project unless independently verified. The live business name «دما گستر» may also be rendered as HTML text where useful.

## 8. Required states

- Loading: stable card/image skeletons with reserved dimensions.
- Empty: concise explanation and one route back to services/request.
- Error: human-readable retry state; no API details or stack traces.
- Filtered-empty: clear reset action.
- Image unavailable: neutral placeholder that does not masquerade as real work.
- Article not found: normal public not-found experience; do not reveal draft existence.
- Keyboard focus: visible on filters, cards, pagination, breadcrumbs, article links, and CTAs.
- Reduced-motion preference is respected.

## 9. Responsive and accessibility acceptance

Test 360px, 390px, 768px, 1024px, 1280px, and 1440px; verify 200% zoom, keyboard-only navigation, screen-reader landmarks/headings, contrast, image alt text, link distinction, and WCAG 2.2 AA. All layouts must reflow without horizontal overflow. Do not rely on color alone for selected category or pagination state.

## 10. Content integrity

Use only approved content and authentic images. Never invent authors, credentials, dates, reading statistics, technical claims, certifications, guarantees, client names, project results, or testimonials. Draft/inactive content must never appear publicly. The visual design is not approval to publish any content.

## 11. Implementation handoff

The source UX specifications remain authoritative for route behavior, data rules, states, and navigation. This document adds visual composition and style direction; it does not replace the source UX, API, database, or security contracts. Implement shared tokens/components once, then apply consistently to Portfolio and Blog. Browser visual QA and automated tests remain mandatory after application source exists.
