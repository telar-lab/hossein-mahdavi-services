# Dama Gostar — Motion, Interaction & Component System v1

**Project:** HM-SERVICE-001  
**Version:** 1.0.0  
**Status:** Proposed implementation contract  
**Applies to:** Public website, shared shell, content templates  
**Brand foundation:** approved Dama Gostar navy / technical blue / orange / silver direction; Persian-first RTL; Vazirmatn.

## 1. Experience principle

The interface should feel deliberate, technical and alive. Motion must reveal hierarchy, guide attention, confirm state or make transitions easier to understand. It must not be a decorative layer that delays content, causes dizziness, hides information or harms mobile performance.

The desired behavior is progressive visual arrival: the visitor sees the page structure immediately, then meaningful content enters smoothly as it approaches the viewport. The page must remain fully readable and navigable if all animation is disabled.

## 2. Motion language

### Timing tokens

| Token | Duration | Use |
|---|---:|---|
| instant | 100 ms | pressed/focus micro-feedback |
| fast | 160 ms | button, icon, compact state |
| standard | 240 ms | menu, accordion, small panel |
| reveal | 420 ms | section content entering viewport |
| feature | 600 ms | large image/feature transition |
| stagger | 70 ms | delay between sibling items |

Use ease-out for entrances and standard cubic-bezier easing for exits. Avoid spring/bounce motion for the core corporate experience. Do not animate every child independently when a single parent transition communicates the same structure.

### Scroll reveal behavior

- Sections begin in normal document flow; never hide the entire page pending JavaScript.
- Use IntersectionObserver or a small existing animation abstraction only after checking the project runtime and browser support.
- Reveal opacity plus a restrained 12–20px vertical offset; image masks may use a subtle clip reveal if it remains inexpensive.
- Trigger once per section by default; do not replay on every scroll.
- Use stagger only for short groups such as service links or metadata, not paragraphs.
- No scroll-jacking, pinned full-page takeover, horizontal scroll traps or forced scroll snapping.
- Ensure no layout shift: reserve image dimensions/aspect ratios before loading.
- If JavaScript fails, content remains visible.
- Under prefers-reduced-motion: remove translation, parallax, stagger and clip-path movement; render content immediately and retain only essential state transitions.

### Interaction states

Every interactive component must define default, hover (where applicable), focus-visible, active/pressed, disabled, loading, error and success states. Hover is never the only way to reveal information. Keyboard focus must be obvious and must not depend on orange alone.

## 3. Page motion storyboard

### Home
1. Header loads in its final position; no large entrance delay.
2. Hero text appears immediately or with a very short fade; the primary CTA is available without waiting for image animation.
3. Hero image receives a subtle 400–600ms mask/opacity reveal; no parallax on mobile by default.
4. Need-selector rows reveal in sequence as the group enters the viewport.
5. Cooling / heating / building-systems feature panels reveal image and copy together, with a restrained 70ms stagger only between separate panels.
6. Process steps use a line/progress cue that does not imply live workflow status.
7. Contact close is static or gently fades in; phone remains a normal accessible link.

### Service category and detail
- Hero image and title reveal as one composition.
- Table-of-contents or in-page anchors update active state as the reader moves; avoid heavy scrollspy code for short pages.
- FAQ accordions use height/opacity transitions, respect reduced motion and expose aria-expanded/aria-controls.
- Related services use simple hover/focus feedback; avoid carousel if the list is short.

### Portfolio / case study
- Only approved real projects appear.
- Gallery transitions may fade between images; keyboard and touch controls must be available.
- Do not autoplay video or carousel.
- Empty state is a deliberate static composition, not a fake loading animation.

### Insights / article
- Reading content remains static and stable.
- Table of contents uses smooth anchor scrolling only when reduced motion is not requested.
- Inline diagrams and figures may reveal once; never animate essential technical labels.

### Header and footer
- Header is stable and compact; sticky behavior only if it improves navigation and does not consume excessive mobile viewport.
- Mobile menu opens/closes with a short opacity/transform transition, traps focus only if implemented as a modal dialog, restores focus to trigger and closes with Escape.
- Footer is not animated as a large entrance; links have clear focus/hover states.

## 4. Design-system component inventory

Use semantic, reusable components. The project currently has only Next.js, React and the existing app stack in package.json; shadcn/ui, Radix, Framer Motion and animation packages are not currently installed. Do not claim that shadcn components already exist.

### Foundations
- Container / PageShell
- Section / SectionHeading / Eyebrow
- Stack / Cluster / Grid primitives
- Typography: Display, H1, H2, H3, Body, Caption, Metadata
- BrandMark / Logo lockup
- Divider / Surface / Technical annotation

### Navigation
- SiteHeader
- DesktopNavigation
- MobileNavigation
- Breadcrumbs
- FooterNavigation
- ContactAction / PhoneLink
- SkipLink

### Discovery and content
- HeroCover
- NeedSelector
- ServiceFeature (image + editorial copy)
- ServiceIndexRow
- ServiceCategoryHeader
- ServiceDetailSection
- ProcessSteps
- FAQAccordion
- RelatedContent
- ProjectFeature / ProjectGallery
- ArticleCard / ArticleHeader / ArticleBody / TableOfContents
- ContactPanel
- EmptyState
- Callout / Note / TechnicalFigure

### Forms and feedback (only when backend contracts are active)
- FormField / TextInput / Textarea / Select
- FileUpload
- FieldError / FormErrorSummary
- SubmitButton
- SuccessPanel / RetryPanel
- PrivacyNotice

No inactive or nonfunctional button may look operational. The request form remains inactive until the approved API, privacy, upload, retention and security contracts are implemented.

## 5. shadcn/ui adoption guidance

shadcn/ui is a component source/code-generation approach built around accessible primitives and Tailwind styling; it is not a ready-made visual theme. The current repository does not include shadcn/ui, Tailwind, Radix UI or its generated components.

Recommended approach:
1. Keep the current CSS-token and semantic component foundation as the visual source of truth.
2. Audit the current styling setup and dependencies before installing anything.
3. If a primitive is needed, adopt only the relevant accessible pattern (for example Dialog, Accordion, Navigation Menu, Sheet, Select or Form) and style it to the Dama Gostar system.
4. Do not add the entire library or Tailwind migration solely for appearance.
5. Do not mix two interaction libraries for the same component.
6. Record package/version, keyboard behavior and accessibility tests when a dependency is introduced.

Preferred default: implement simple components with native HTML and React where they are sufficient; use a well-supported accessible primitive for complex dialog/menu/accordion behavior. Visual consistency comes from our tokens and compositions, not from importing a preset theme.

## 6. Visual composition patterns

Use a limited set of repeatable structural patterns, but art-direct each page:
- Full-bleed technical cover with a distinct text/image balance.
- Asymmetric editorial split for service storytelling.
- Wide image-led feature with copy anchored to a strong grid.
- Numbered service index / catalogue rows.
- Layered technical panel for diagrams or equipment detail.
- Case-study cover with project metadata and real evidence.
- Long-form reading layout with narrow text measure and sticky/inline contents.
- Contact close with verified contact details and one clear next step.

Avoid:
- A sequence of identical cards.
- Glassmorphism as a default surface.
- Huge gradients or neon outlines.
- Unnecessary floating buttons and competing CTAs.
- Decorative iconography that repeats the heading.
- Fake metrics, logos, certifications, people, projects or testimonials.

## 7. Image component contract

A reusable ImageFeature must support:
- source and alt text from the content model;
- decorative mode with empty alt where appropriate;
- aspect ratio and responsive crop;
- priority only for the true above-the-fold LCP image;
- lazy loading below the fold;
- sizes/srcset and modern image formats;
- optional caption and provenance metadata;
- an explicit illustrative/diagram label when the image is generated or conceptual and could be mistaken for real work.

Do not place critical text inside raster images. Avoid background-image-only content for meaningful service visuals. Use next/image or the project's approved image path, with width/height or fill inside a reserved aspect-ratio wrapper.

## 8. Header specification

### Desktop
- Brand lockup at the RTL-leading end.
- Primary navigation: خدمات، نمونه‌کارها، دانش و راهنما، درباره ما، تماس با ما.
- One clear contact/request action.
- Service submenu only if there are enough confirmed categories; keyboard operable and not hover-only.
- No unverified support badge, availability dot or “online now” label.

### Mobile
- Brand lockup, phone action and menu trigger remain visible.
- Menu panel has a clear heading/close affordance, logical focus order and Escape support.
- Primary action remains reachable without scrolling through a long menu.
- No tiny text or nested menu deeper than necessary.

## 9. Footer specification

Footer must be useful, not just decorative:
- Brand name and one-sentence verified introduction.
- Navigation to active public routes only.
- Service links only for confirmed/published service pages.
- Phone 09054945338.
- Hours 08:00–20:00 on working days excluding holidays.
- Optional address, email, WhatsApp and social links only after confirmation.
- Copyright year generated from runtime, not hardcoded stale copy.
- Privacy and terms links only when real policy pages exist.
- No fake map, location pin, certification strip, review score or social icon placeholders.

## 10. Accessibility and performance acceptance

- WCAG 2.2 AA target.
- Keyboard-only operation for every menu, accordion, gallery and form control.
- Focus-visible state with sufficient contrast and visible offset.
- Reduced-motion support verified at OS/browser level.
- No content hidden if IntersectionObserver or animation code fails.
- Avoid animating width/height where transform/opacity can communicate the change.
- Respect image intrinsic dimensions and avoid CLS.
- Lazy-load below-fold media; prioritize only the actual LCP image.
- Keep client JavaScript minimal; prefer CSS transitions and native semantics.
- Touch targets meet WCAG 2.2 target-size requirements or documented exceptions.
- Test 360, 390, 640, 768, 900, 1024, 1280 and 1440 CSS pixel widths.
- Manual screen-reader, 200% zoom/reflow, contrast and mobile interaction QA remain required.

## 11. Implementation gates

Before coding the next visual increment:
1. Approve sitemap, audience/task matrix and service taxonomy.
2. Approve content drafts and service publication status.
3. Select one of two materially different art directions.
4. Confirm which generated/stock/real assets may be used and how they are labelled.
5. Confirm the component inventory and styling approach.
6. Build complete desktop and mobile Home compositions.
7. Implement only after design/content handoff is coherent.
8. Capture rendered screenshots and perform keyboard, screen-reader, reduced-motion and responsive QA.

## 12. Definition of done

A component is complete only when its responsive behavior, interaction states, keyboard behavior, reduced-motion behavior, semantic markup, content source, image provenance and tests are documented. A smooth animation or attractive screenshot alone is not acceptance.


## Business-positioning correction — 2026-12-14

Visuals and motion must represent residential/building services: air conditioners, heating packages, building plumbing and ordinary building mechanical systems. Do not use industrial plants, factory equipment, large industrial HVAC scenes or imagery that implies an industrial contractor. Any generated imagery is illustrative, never evidence of completed Dama Gostar work.
