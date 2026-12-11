# Design System Specification

**Project:** Hussein Mahdavi Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otagh Lab  
**Version:** 1.0.0  
**Status:** Structural design baseline; brand images approved for public use/adaptation; final digital tokens pending source sampling, contrast verification, and owner approval  
**Source:** User-supplied Design System Specification v1.0, with implementation clarifications.

## 1. Purpose

This document is the shared reference for visual foundations, tokens, layout rules, reusable components, interaction states, accessibility, documentation, and design QA. Public website and admin panel share a common foundation but may use distinct presentation patterns suited to their different jobs.

## 2. Principles

Consistency, reusability without premature abstraction, accessibility, semantic HTML, responsive mobile-first behavior, maintainability, performance, native Persian RTL behavior, and extensibility without implementing out-of-scope features.

## 3. Token architecture

Use two layers:
- Primitive tokens: raw palette, spacing, radius, typography, and shadow scales.
- Semantic tokens: purpose-based aliases used by components, such as page background, surface, primary text, border, focus, success, warning, and error.

Components should consume semantic tokens. Raw values must not be scattered through component styles.

### 3.1 Color tokens

Required semantic groups:
- color-primary
- color-primary-hover
- color-secondary
- color-accent
- color-background
- color-surface
- color-surface-elevated
- color-text-primary
- color-text-secondary
- color-text-muted
- color-border
- color-focus-ring
- color-success
- color-warning
- color-error
- color-info

Both supplied brand images are approved for public use and adaptation. Retain canonical originals and store derivatives separately. Derive proposed palette values from the supplied source artwork, record sampling method/values, and verify rendered component contrast before final owner approval. Image-use approval does not automatically approve final digital token values.

Admin request status colors must be semantic and must never rely on color alone:
- New
- Reviewing
- Contact Needed
- In Progress
- Completed
- Cancelled

Public and admin surfaces may use different semantic aliases while sharing primitive palette values.

### 3.2 Typography

Primary Persian font candidate: Vazirmatn.

Required tokens:
- text-display
- text-h1, text-h2, text-h3, text-h4
- text-body-lg
- text-body
- text-body-sm
- text-caption
- text-label
- text-button

Each token defines font family, size, weight, line-height, and letter-spacing. Responsive overrides belong in the token layer. Final numeric scale and loaded font weights are set during visual design and verified in browser.

### 3.3 Spacing

Base unit: 4px.

| Token | Value |
|---|---:|
| spacing-1 | 4px |
| spacing-2 | 8px |
| spacing-3 | 12px |
| spacing-4 | 16px |
| spacing-5 | 20px |
| spacing-6 | 24px |
| spacing-8 | 32px |
| spacing-10 | 40px |
| spacing-12 | 48px |
| spacing-16 | 64px |
| spacing-20 | 80px |

Values outside the scale require a documented layout reason.

### 3.4 Radius and shadows

Radius tokens: radius-sm, radius-md, radius-lg, radius-xl, radius-full.

Shadow tokens: shadow-sm, shadow-md, shadow-lg. Use shadows sparingly; they do not replace spacing, contrast, borders, or hierarchy.

### 3.5 Breakpoints

Initial proposals:
- Mobile: below 640px
- Tablet: 640px–1023px
- Desktop: 1024px and above
- Wide: 1280px and above

Validate actual layouts at content-driven widths. Do not assume every tablet is portrait or every desktop is wide.

## 4. Layout system

### Container
Define reusable container widths and responsive page gutters. Prevent text from stretching across excessively wide screens. Full-bleed sections are allowed where the design requires them.

### Grid
Support single-, two-, three-, and four-column layouts; sidebar + main content; and responsive card grids. Provide reusable Stack, Grid, Divider, and Spacer primitives.

### RTL and bidirectional content
- Persian is the primary language and document direction is RTL.
- Prefer logical CSS properties: margin-inline, padding-inline, inset-inline, border-inline.
- Directional icons must be reviewed in context; not every icon should be mirrored.
- Phone numbers, email addresses, URLs, tracking codes, and English fragments must preserve reading order.
- Use dir=auto, bdi, or explicit LTR isolation where appropriate.
- Test Persian/Latin mixed text and numbers in real browsers.

## 5. Component library

### Foundations
Container, Stack, Grid, Divider, Spacer, Typography, Icon, Image.

### Forms
Input, Textarea, Select, Checkbox, Radio, File Upload, Date/Time Input only if needed, Form Field, Validation Message, Submit Button.

Every field needs a visible label, required/optional indication, help/error text as applicable, focus and disabled states, and keyboard support. Client validation improves usability; server validation is authoritative.

### Navigation
Public Header, Main Navigation, Mobile Navigation, Admin Header, Admin Sidebar, Breadcrumb, Pagination, Footer, Tabs only where there is a real need.

### Public content
Service Card, Portfolio Card, Article Card, Section Header, Hero, CTA Section, FAQ Item, Contact Information, Image Gallery.

### Feedback
Alert, Toast, Modal, Confirmation Dialog, Loading Indicator, Skeleton, Empty State, Error State, Success State.

### Admin
Dashboard Stat Card, Data Table, Responsive Data List/Card, Status Badge, Search Input, Filter Panel, Action Menu, Content Editor, Media Selector, Request Detail Panel.

A component appearing in this inventory does not imply the related feature is in Phase 1. Implement only components required by approved scope.

## 6. Component states

Define applicable states per component: Default, Hover, Focus-visible, Active, Disabled, Loading, Error, Success, and Empty for data containers. Do not invent meaningless states. Async actions must prevent accidental duplicate submission where applicable.

## 7. Buttons

Variants: Primary, Secondary, Tertiary, Outline, Text, Danger.  
Sizes: Small, Medium, Large.

Every button needs a clear accessible name, visible focus, disabled treatment, adequate touch target, and loading feedback for asynchronous operations. Destructive actions require confirmation when data loss is material.

## 8. Forms

- Label must not be replaced by placeholder.
- Required and optional fields must be clear.
- Error messages are Persian, actionable, and adjacent to the field.
- Server-side validation is mandatory.
- Preserve valid values after recoverable server/network errors.
- Prevent accidental repeated submission.
- Group long forms only when it reduces cognitive load.
- Announce important validation and submission feedback to assistive technology.

For the Phase 1 service request form, city and area are required; exact address, description, image, and preferred contact time are optional. This follows PRD/Project Charter and supersedes contradictory required/optional definitions in the earlier API draft.

## 9. Cards and content

Cards may support image, title, summary, metadata, category/status, and link/CTA. Content must wrap safely and must not break layout due to long titles, descriptions, URLs, or labels. Define image aspect ratios per component type.

## 10. Icons and images

Use one coherent icon family. Decorative icons should not create noise. Icon-only actions require accessible names. Reserve image dimensions/aspect ratios to prevent layout shift. Optimize image dimensions, format, and compression for display size. Informative images need meaningful alt text; decorative images use empty alt text. Never use fabricated portfolio photography or unlicensed client images in Production.

## 11. Motion

Motion must be purposeful, short, and non-blocking. Allowed patterns include menu transitions, modal open/close, state feedback, and subtle transitions. Respect prefers-reduced-motion. Avoid animation that delays content access or communicates status only through movement.

## 12. Accessibility

Target WCAG 2.2 AA. Validate contrast, visible focus, logical focus order, keyboard-only operation, labels and error associations, accessible icon names, semantic landmarks/headings, status announcements, touch targets, zoom/reflow, reduced motion, and screen-reader behavior for dialogs, menus, forms, and dynamic feedback.

Accessibility is verified, not merely claimed because semantic components are used.

## 13. Implementation tokens

Centralize tokens in the selected frontend styling system. CSS custom properties are a suitable option:
- --color-primary
- --color-text-primary
- --spacing-4
- --radius-md

Use semantic names that describe purpose rather than current color appearance. Final values are committed only after visual review.

## 14. Component source structure

Proposed, subject to selected frontend architecture:
- components/ui
- components/layout
- components/forms
- components/public
- components/admin
- styles/tokens
- styles/globals

Public and admin components should not be combined without a clear shared responsibility. Presentation components should not own business rules or API authorization. Avoid premature abstraction.

## 15. Component documentation

For each important component document purpose, usage, props/API, variants, sizes, states, responsive behavior, interaction, data/API dependency, limitations, accessibility, example usage, and required tests.

Storybook or a similar tool is optional and should be selected only if its value exceeds its maintenance cost.

## 16. Design QA

Before page acceptance:
- Compare with approved wireframe and Design System.
- Verify RTL and bidirectional text.
- Check responsive widths, not only named devices.
- Verify typography, spacing, images, and aspect ratios.
- Test interactive states and CTA destinations.
- Test loading, empty, error, and success states.
- Test form validation and duplicate-submit behavior.
- Run accessibility checks and keyboard review.
- Use visual regression tests for stable, high-value components where the chosen toolchain supports them.

## 17. Change control

Changes to shared tokens/components must identify affected pages, update documentation, include visual regression review where applicable, and be recorded in the same PR. Breaking changes require an impact assessment.

## 18. Acceptance criteria

The Design System is ready for implementation when brand/semantic colors are approved; typography tokens and font weights are specified; spacing, radius, shadows, breakpoints, container/grid behavior are recorded; core components and variants are documented; interaction states are specified; RTL/mixed-direction text is tested; accessibility checks are testable; public/admin distinctions are clear; and component usage/change process is understood.

**Current readiness:** structural rules are established. Final digital color token values, exact type scale, final container widths, and component measurements remain pending source sampling, rendered contrast verification, and owner approval.
