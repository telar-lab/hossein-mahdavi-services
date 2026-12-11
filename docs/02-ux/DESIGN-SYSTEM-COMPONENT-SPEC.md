# Design System and Component Specification — Dama Gostar

**Project:** HM-SERVICE-001  
**Product:** Dama Gostar Service Platform  
**Version:** 1.0.0  
**Status:** Provisional implementation handoff; not a final brand-token lock  
**Related:** `VISUAL-DESIGN-10-4-10-5-HANDOFF.md`, `DESIGN-TOKEN-ACCESSIBILITY-AUDIT.md`, approved public/admin UX specifications, ADR-0001

## 1. Purpose and authority

This document defines the shared visual foundations, component contracts, states, accessibility expectations, and implementation boundaries for the Phase 1 public website and admin panel.

Authority order:
1. Approved Project Charter, PRD, security/privacy rules, API and database contracts.
2. Approved page-level UX specifications and shared shell specifications.
3. This component specification for reusable visual behavior and composition.
4. The visual handoff and provisional tokens for appearance only.

This document does not override product behavior, data contracts, permissions, or security requirements. Where a component conflicts with a page specification, record and resolve the discrepancy before implementation; do not silently invent behavior.

## 2. Design principles

- Persian-first, RTL-first, responsive by default.
- Calm, precise, technically credible service-business presentation.
- Readability and task completion take priority over decoration.
- Reuse shared components; avoid one-off styling without a documented reason.
- Every interactive component has keyboard behavior, visible focus, and defined states.
- Do not use color as the only carrier of meaning.
- Never fabricate company facts, contacts, credentials, testimonials, project results, service coverage, or operational availability.
- Retain client-supplied original artwork as canonical source files. The owner has approved public use and adaptation, including crop, retouch, recolor, recomposition, and optimized derivatives; store derivatives separately and preserve brand meaning.

## 3. Token model

Use three layers:
1. **Primitive tokens:** raw palette, spacing, typography, radius, elevation, and motion values.
2. **Semantic tokens:** purpose-based aliases such as text-primary, surface-raised, border-subtle, action-primary, focus-ring, and status-danger.
3. **Component tokens:** narrowly scoped adjustments only where a shared component cannot be expressed cleanly through semantic tokens.

Do not bind application components directly to arbitrary primitive values when a semantic token exists. Keep tokens centralized and versioned. Do not duplicate values across page stylesheets.

### 3.1 Provisional color primitives

The following values are provisional candidates from the current visual handoff, not exact pixel samples from source artwork and not final owner-approved brand tokens.

| Token | Value | Intended use |
|---|---|---|
| brand-navy-950 | #101923 | Dark high-emphasis surface |
| brand-navy-900 | #182432 | Secondary dark surface |
| brand-blue-700 | #1768A8 | Primary interactive blue candidate |
| brand-blue-500 | #3D91D0 | Decorative/secondary blue only where contrast permits |
| brand-blue-200 | #A8CBE8 | Light accent on sufficiently dark surface |
| brand-orange-600 | #D96D22 | Warm accent; not normal text on white |
| brand-orange-400 | #F39A4A | Warm accent on sufficiently dark surface |
| neutral-950 | #20252B | Primary text |
| neutral-600 | #69737D | Secondary text on approved surfaces only |
| neutral-200 | #E1E6EB | Decorative separators; not sole essential boundary |
| surface-0 | #FFFFFF | Main surface |
| surface-50 | #F5F7F9 | Alternate surface |

### 3.2 Semantic token contract

Define semantic aliases for at least:
- Text: primary, secondary, muted, inverse, link, disabled, danger.
- Surface: page, default, raised, sunken, inverse, overlay.
- Border: default, subtle, strong, interactive, danger.
- Action: primary/default/hover/active/disabled; secondary/default/hover/active/disabled; danger.
- Focus: visible focus indicator with sufficient contrast against both component and adjacent surface.
- Status: success, warning, danger, info, each with foreground, background, border/icon treatment and text label.
- Feedback: skeleton, empty, loading, error, and success states.

Semantic values must be checked as actual foreground/background pairs. Do not assume a token is accessible merely because its primitive is branded.

### 3.3 Contrast gates

- Normal text: WCAG 2.2 AA minimum 4.5:1.
- Large text: minimum 3:1.
- Essential non-text controls, boundaries, and state indicators: minimum 3:1 against adjacent colors.
- Focus must be clearly visible and must not be clipped or obscured.
- Recalculate all rendered combinations including hover, active, selected, disabled, error, success, warning, overlays, opacity, and image-backed surfaces.
- Current audit finding: #69737D on #F5F7F9 is 4.4963:1 and fails normal-text AA. Do not round it to a pass. Candidate #666F79 is provisional only and requires approval and rendered verification.
- #3D91D0 on white and #D96D22 on white are not approved for normal-size text based on the current audit.

## 4. Typography and layout foundations

- Primary Persian typeface candidate: Vazirmatn. Confirm source, license, required weights, and self-hosting decision before implementation.
- Use a consistent type scale with semantic roles: display, page title, section title, card title, body, body-small, label, caption, and metadata.
- Body text should prioritize comfortable Persian reading with generous line height; use the page handoff's 1.9–2.0 body line-height as the initial target.
- Use font weights intentionally; do not use weight alone to communicate status.
- Layout direction is RTL. Set document direction and language at the application root; use logical CSS properties (inline/block start/end) rather than left/right assumptions.
- Shared content container target: 1200–1240px maximum, centered. Initial gutters: 32px desktop, 24px tablet, 16–20px mobile.
- Use a consistent spacing scale based on 4px increments. Component-specific exceptions must be documented.
- Radius scale should be small and restrained; current visual handoff suggests 12–16px cards and 12px buttons. Validate consistency before token lock.
- Elevation is subtle and rare. Prefer borders and spacing over heavy shadows.
- Respect reduced-motion preferences. Avoid motion required to understand content or complete a task.

## 5. Component contracts

### 5.1 Buttons

Variants: primary, secondary, tertiary/quiet, danger, and icon-only (only where the icon's meaning is unambiguous).

Requirements:
- Use semantic button elements for actions and links for navigation.
- Minimum target size 44×44 CSS px; visual handoff target height is 48px.
- Include default, hover, active, focus-visible, disabled, and loading states.
- Loading must prevent duplicate submission while preserving an understandable accessible name; announce progress where appropriate.
- Disabled state must remain perceivable and must not be the only explanation for unavailable actions.
- Do not use color alone to distinguish destructive actions.
- Icon-only controls require an accessible name and a tooltip where discoverability benefits.
- Do not nest interactive elements.

### 5.2 Links

- Use links for navigation and buttons for in-place actions.
- Link text must describe destination or action; avoid ambiguous labels when context is insufficient.
- Links must be visually distinguishable without relying only on color (for example underline or another persistent affordance).
- Define visited behavior where relevant; preserve visible focus.
- External links must be identifiable when that distinction matters and must not imply endorsement.

### 5.3 Text inputs and textareas

States: default, hover, focus, filled, disabled, read-only, invalid, and success only where meaningful.

Requirements:
- Every field has a persistent visible label; placeholder is not a label.
- Associate help and error text programmatically with the field.
- Explain expected format before submission when useful.
- Preserve entered values after validation errors.
- Use input types and autocomplete tokens appropriate to the data.
- Do not expose private customer information in public pages, URLs, logs, or analytics.
- Character limits and formatting must match API/domain contracts, not arbitrary UI assumptions.

### 5.4 Select, checkbox, radio, and switch

- Prefer native controls where they meet interaction and visual requirements.
- Custom controls must support keyboard navigation, focus, checked/selected state, disabled state, and accessible naming.
- Radio groups require a visible group label and a clear single-selection model.
- Checkbox labels must be clickable and accurately describe the choice.
- Switches are reserved for immediate binary settings; use checkboxes for choices submitted with a form.
- A switch's current state and effect must be understandable without color.
- Select controls must support a clear placeholder and an explicit empty/unknown state where the domain permits it.

### 5.5 Form composition and validation

- Group related fields with headings or fieldsets.
- Mark required fields visibly and programmatically.
- Validate on the server regardless of client validation.
- On submission failure, show a concise summary and field-level errors; move focus to the summary or first invalid field according to the form pattern.
- Do not clear valid user input after an error.
- Prevent accidental duplicate submission.
- Distinguish network failure, validation failure, authorization failure, and server failure without exposing implementation details.
- Public request form must follow its approved UX and API contract; do not add fields or promise response times without approval.

### 5.6 Cards

Shared card anatomy may include media, eyebrow/category, heading, summary, metadata, and one primary action.

- Entire card is clickable only when the interaction model is unambiguous and does not contain nested links/buttons.
- Use a consistent image aspect ratio and reserve media dimensions to prevent layout shift.
- Missing media must use a neutral placeholder, never fabricated portfolio or client imagery.
- Omit unknown metadata instead of displaying invented defaults.
- Hover styling must have a keyboard-focus equivalent.
- Portfolio and article cards must follow the relevant page-specific UX and visual handoff.

### 5.7 Badges and status labels

- Use concise text labels with optional icon; never color alone.
- Define neutral, informational, success, warning, and danger semantics.
- Do not use status badges for ordinary metadata or decoration.
- Admin status labels must map exactly to domain/API status values and approved transition rules.

### 5.8 Breadcrumbs and pagination

- Breadcrumbs expose the current page and hierarchical navigation; current item is not an active link unless the UX specification explicitly requires it.
- Pagination identifies the current page programmatically and visually; previous/next controls have accessible names and correct disabled states.
- Preserve filters and relevant query state when changing pages, according to page contract.
- On small screens, keep controls usable without horizontal overflow.

### 5.9 Dialogs and confirmations

- Use dialogs only when a focused interruption is necessary.
- Provide an accessible title and description.
- Move focus into the dialog on open, keep focus contained while modal, close on Escape unless the action is genuinely non-dismissible, and restore focus to the trigger on close.
- Destructive confirmation must name the affected object and consequence.
- Do not use a confirmation dialog as a substitute for authorization or server-side validation.

### 5.10 Toasts and inline feedback

- Use inline feedback for field-specific or persistent context; use toasts for brief global confirmations.
- Announce important feedback with appropriate live-region semantics.
- Do not make critical errors disappear before users can understand or act on them.
- Toasts must not cover primary controls or be the only place where important information exists.

### 5.11 Skeleton, loading, empty, and error states

- Reserve layout dimensions to reduce cumulative layout shift.
- Skeletons are decorative placeholders and should not create noisy screen-reader output.
- Empty states explain why no content is shown and provide one relevant next step where available.
- Error states provide safe recovery actions and never expose stack traces, SQL, tokens, internal hostnames, or private data.
- Distinguish no results from failed loading and from unavailable content.
- Retry actions must be safe and idempotent where possible.

## 6. Public website patterns

### 6.1 Shared header and navigation

- Use the approved shared public shell specification as the source of truth.
- Header must work with keyboard, screen readers, touch, and narrow viewports.
- Mobile navigation must expose open/closed state and manage focus correctly.
- Use the supplied symbol artwork; adaptations and responsive derivatives are permitted under the approved asset workflow.
- Live text brand name is «دما گستر» as separate HTML text where needed.

### 6.2 Hero and CTA bands

- One clear primary action per visual region; secondary action only when the user journey supports it.
- Hero copy must be based on approved factual content.
- Avoid invented metrics, certifications, guarantees, client logos, or claims.
- Ensure text contrast on all responsive and image-backed variants.

### 6.3 Service cards

- Show only active and publicly published services according to the service contract.
- Do not infer price, availability, service area, or technical capability.
- Use concise service summaries and a clear route to the approved request journey.

### 6.4 Portfolio and article presentation

- Portfolio cards/details and Blog archive/article details follow the approved 10.4/10.5 UX specifications and visual handoff.
- Draft, inactive, or unapproved content is never exposed publicly.
- Metadata is conditional on verified values.
- Images require appropriate alt text; decorative images use empty alt text.
- No sample portfolio items or sample articles may be presented as real content.

### 6.5 Contact and request patterns

- Contact details render only when verified and approved for public display.
- Do not invent phone, email, WhatsApp, address, social links, opening days, or service areas.
- Public address visibility must follow the privacy setting.
- Request form behavior, consent, validation, and confirmation follow approved contracts.

### 6.6 Footer

- Use only verified business identity and approved public links.
- Avoid placeholder social icons or dead links.
- Copyright and legal statements must not imply unverified registration or credentials.

## 7. Admin interface patterns

### 7.1 Admin shell

- Admin shell is separate from the public shell.
- Navigation visibility is not authorization; every API operation must enforce server-side authentication and permission checks.
- Sidebar/drawer must support keyboard and touch, expose current location, and not trap focus when closed.
- Do not display secrets, session tokens, or sensitive customer data in navigation or page titles.

### 7.2 Dashboard metrics

- Metrics must be derived from approved definitions and real API data.
- Show loading, empty, unavailable, and error states distinctly.
- Never substitute fabricated counts or example values in a live dashboard.
- Date ranges and timezone interpretation must be explicit where relevant.

### 7.3 Data tables and record lists

- Provide clear column headings, row actions, sorting/filtering only where supported, and bounded pagination.
- On mobile, use a documented responsive transformation (scrollable table or record cards) without losing essential information.
- Bulk actions require explicit selection, authorization, and confirmation proportional to impact.
- Avoid exposing full private details in list views when a minimal identifier is sufficient.
- Empty and filtered-empty states must be distinct.

### 7.4 Admin forms and editors

- Reuse public form primitives with admin-specific density only where needed.
- Keep save, cancel, publish, archive, and delete semantics distinct.
- Destructive or publication actions require permission and clear confirmation.
- Preserve unsaved input when validation fails; warn before navigation only when unsaved changes exist.
- Rich text and media handling must follow the security specification; never render unsanitized HTML.

### 7.5 Authentication and session states

- Login, session expiry, 401, 403, and logout states follow the approved security and admin-login specifications.
- Do not reveal whether a particular username exists through distinguishable login errors.
- CSRF/session protections are backend responsibilities and cannot be replaced by UI behavior.
- Never put credentials or tokens in browser storage, URLs, screenshots, or logs.

## 8. RTL, localization, and content

- Set `lang="fa"` and `dir="rtl"` at the appropriate document root.
- Use logical CSS properties and test mixed Persian/Latin strings, phone numbers, email addresses, URLs, serial numbers, and technical units.
- Use locale-aware formatting for dates and numbers according to the product's approved locale policy.
- Keep identifiers, URLs, and code snippets directionally isolated where needed.
- Avoid hard-coded left/right icons when direction changes their meaning; directional icons should mirror appropriately.
- All user-facing strings should be centralized for consistent terminology and review.
- Preserve approved Persian brand spelling and brand meaning when adapting artwork.

## 9. Accessibility and quality acceptance

Target WCAG 2.2 AA for applicable user journeys.

Minimum checks:
- Keyboard-only operation for every interactive flow.
- Visible focus indicator on every interactive element.
- Logical focus order and no keyboard traps.
- Semantic landmarks, heading hierarchy, labels, names, and status announcements.
- Contrast checks for text, controls, icons, focus, and state boundaries.
- 200% zoom and responsive reflow without loss of content or function.
- Touch target sizing and spacing.
- Reduced-motion support.
- Accessible validation and recovery.
- Screen-reader review of navigation, dialogs, tables, forms, and asynchronous feedback.
- Persian RTL and mixed-direction content verification.
- Automated checks supplemented by manual review; an automated score alone is not acceptance.

Responsive verification widths from the visual handoff: 360, 390, 768, 1024, 1280, and 1440 CSS px. Add intermediate widths where layout transitions indicate risk.

## 10. Performance and implementation constraints

- Reserve image/media dimensions and use appropriate responsive image delivery while retaining canonical original source assets in the repository.
- Avoid unnecessary client-side rendering for content that can be rendered by the approved Next.js rendering strategy.
- Prevent layout shifts and avoid loading large media before needed.
- Keep component APIs small and typed; document non-obvious variants.
- Avoid duplicated component implementations across public and admin areas.
- Do not introduce new dependencies without checking maintenance, security, license, bundle impact, and compatibility.
- Respect the approved architecture in ADR-0001; this design document does not reopen stack selection.

## 11. QA and release gates

For each component or pattern:
1. Confirm source UX and domain behavior.
2. Define acceptance criteria and relevant tests before implementation.
3. Implement semantic markup and all defined states.
4. Run unit/component tests and lint/type checks applicable to the changed code.
5. Run accessibility automation and manual keyboard/screen-reader checks.
6. Verify responsive breakpoints and Persian RTL behavior.
7. Review visual output against the handoff and approved source artwork.
8. Check for privacy/security regressions and fabricated content.
9. Record exact commit SHA, CI run, test evidence, and known limitations.
10. Update affected UX/design docs and changelog/register.

A task is not Done when required checks fail, are skipped, or are weakened. A green documentation validator is not evidence of application build, browser, API, database, or E2E correctness. Staging precedes Production; Production requires explicit owner authorization.

## 12. Open decisions and approvals

The following remain open and must not be silently treated as approved:
- Exact reproducible color sampling from the original brand source files and owner approval of final palette.
- Font source, license, weights, and final typography approval.
- Rendered contrast verification for all semantic/component states.
- Verified public contact details, service coverage, and operating-day interpretation.
- Admin permission model beyond the currently approved single-admin scope, if future scope changes.
- Final component-level visual QA after application source exists.

## 13. Change control

- Version this document when shared component contracts or token semantics change.
- Record rationale, affected components/pages, migration needs, accessibility impact, and test evidence for each material change.
- Keep page-level UX specifications and implementation synchronized.
- Use the approved asset-adaptation workflow; do not publish unapproved business claims or content through a design-system change.
- Any exception must identify its scope, owner approval, expiry/review condition, and compensating accessibility or security measure.
