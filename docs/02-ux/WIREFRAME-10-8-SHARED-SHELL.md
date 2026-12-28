# Stage 10.8 — Shared Public Shell and Global States

**Project:** HM-SERVICE-001  
**Stage:** 10.8  
**Version:** 1.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Scope:** Shared public-site layout, navigation, global components, and global feedback states  
**Dependencies:** Project Charter, PRD, Sitemap and User Flows, UI/UX Specification, Design System, Wireframes 10.1–10.7.

> This is the authoritative shared-shell specification for all public pages. Separate visual previews in chat or a Figma artifact are not required by the owner. It defines reusable UI behavior and component ownership for direct implementation.

> **Owner-confirmed visual baseline update — 2026-12-25:** The current homepage/template has been shown to and liked by the client. Preserve its composition and extend its actual source-derived visual language to this page without copying the homepage's section structure. Use the tokens, shared components and constraints in [OWNER-ACCEPTED-HOMEPAGE-BASELINE.md](OWNER-ACCEPTED-HOMEPAGE-BASELINE.md). The earlier exploratory visual-direction selection is superseded. This page's information architecture, content hierarchy, responsive behavior and interaction requirements remain authoritative.

## 1. Purpose and scope

The shared public shell provides a consistent navigation and layout framework across:
- Home
- About
- Services Listing
- Service Detail
- Portfolio Listing
- Portfolio Detail
- Blog Listing
- Article Detail
- Contact
- Service Request

It covers:
- Public header and desktop navigation.
- Accessible mobile navigation.
- Footer.
- Breadcrumbs.
- Global page container and layout primitives.
- Reusable CTA patterns.
- Skip link and global accessibility behavior.
- 404/not-found and safe server-error pages.
- Shared loading/error feedback conventions.

The admin panel has a separate shell and is explicitly out of scope for this stage.

## 2. Shared visual direction

Use the shared visual direction established in Stages 10.4–10.7:
- Persian-first RTL with Vazirmatn as the current font candidate.
- Warm/neutral surfaces, high contrast, generous whitespace, restrained borders, and purposeful visual hierarchy.
- Consistent spacing, typography, button, card, and focus tokens.
- Minimal, useful motion; respect `prefers-reduced-motion`.
- No decorative glass effects, noisy gradients, fake trust badges, or unnecessary animation.
- Use the actual source-derived tokens and canonical emblem documented in `OWNER-ACCEPTED-HOMEPAGE-BASELINE.md`; do not invent a new palette or wordmark. Verify rendered contrast and focus visibility.

The shell must feel consistent without making every page visually identical. Page content owns its own composition; the shell owns only global navigation, containers, and shared patterns.

## 3. Component ownership and boundaries

| Component | Owner | Responsibility | Must not own |
|---|---|---|---|
| Public Header | Shared shell | Brand link, primary nav, contact/request actions, mobile menu trigger | Page-specific content |
| Desktop Navigation | Shared shell | Public route links and current-page state | Admin routes or unapproved features |
| Mobile Navigation | Shared shell | Accessible responsive menu/drawer | Business logic or data mutation |
| Breadcrumb | Shared shell | Current public route hierarchy | Duplicate page H1 or unrelated navigation |
| Footer | Shared shell | Verified business summary, public navigation, contact/social links | Unverified details or hidden lead capture |
| Page Container | Shared layout | Consistent max-width and gutters | Page-specific fixed dimensions |
| CTA patterns | Shared UI primitives | Consistent button/section variants | Promises not supported by approved content |
| Not Found page | Global route state | Safe 404 and recovery navigation | Internal diagnostics |
| Server Error page | Global error state | Safe error feedback and recovery | Stack traces, secrets, request data |
| Page-specific content | Individual page | Hero, cards, articles, forms, gallery, etc. | Reimplementing the global header/footer |

Do not create a second header/footer inside an individual page. Page-level documents reference the shared shell and may define only local variations where justified.

## 4. Public header

### 4.1 Desktop layout

Use one horizontal header row inside the shared page container:
- Inline-start/right: approved logo or approved text wordmark linked to Home.
- Center: primary public navigation.
- Inline-end/left: primary request CTA and optional verified phone action.

Primary navigation routes:
- Home
- About
- Services
- Portfolio
- Blog
- Contact

Rules:
- Show only routes included in the approved public sitemap.
- Use clear Persian labels; exact copy can be finalized with approved brand terminology.
- Current route must be visually and programmatically identifiable (for example, `aria-current="page"`).
- Service, portfolio, and blog navigation links remain visible even if their current content list is empty; the destination page handles its own empty state.
- Do not show admin routes, global search, customer login, social feeds, or unapproved items.
- Show the header CTA «ثبت درخواست خدمات» → `/request-service` only when online intake is active and the endpoint can persist a request. While intake is disabled/fail-closed, omit the request CTA from the global header; retain the verified phone action and the Contact-page availability link. Do not use any header wording that implies public request-reference/status lookup.
- Optional phone action appears only when a verified phone number exists.
- Header height and spacing use shared tokens; avoid excessive vertical height.
- Header is not sticky by default. Sticky behavior may be introduced only after usability/performance testing and a documented decision.

### 4.2 Logo and brand behavior

- Use the exact client-approved logo asset and required clear-space rules once supplied.
- If no approved image logo exists, use only an approved business/display name as a text wordmark.
- Do not invent a logo, brand initials, or business name.
- Logo/wordmark is a link to Home with an accessible name.
- Provide suitable image dimensions and avoid layout shift.

## 5. Mobile header and navigation

### 5.1 Header layout

- Inline-start/right: approved logo or text wordmark.
- Inline-end/left: menu toggle with a clear accessible name.
- A compact request CTA may appear only if it does not crowd the header or reduce the menu target.
- Do not place an unverified phone number in the mobile header.

### 5.2 Menu interaction

Preferred baseline: an accessible navigation drawer/panel anchored to the inline-end edge, using logical positioning so RTL behavior remains correct.

Required behavior:
- Menu toggle is a real button with `aria-expanded` and `aria-controls`.
- Opening the menu moves focus into the menu in a predictable order.
- Keyboard focus remains within a modal-style drawer while open, if the drawer blocks the page.
- Escape closes the drawer.
- Close button is visible and has an accessible name.
- Selecting a route closes the menu and allows navigation.
- Clicking the backdrop closes the drawer only when that behavior is clearly communicated and does not cause accidental dismissal.
- Background scrolling is locked only while a modal drawer is open and restored on close.
- Focus returns to the menu toggle after close.
- Current route is exposed programmatically.
- Touch targets meet Design System guidance.
- If JavaScript fails, the primary navigation must not become permanently inaccessible; use progressive enhancement and a safe fallback.
- Respect reduced-motion settings; drawer animation must be short and non-blocking.

Do not use hover-only menus on mobile. Do not introduce nested mega-menus in Phase 1.

## 6. Breadcrumbs

- Render breadcrumbs on public inner pages where they improve orientation.
- Home page normally omits breadcrumbs.
- Use semantic navigation with an accessible label such as «مسیر صفحه».
- Represent the hierarchy as an ordered list.
- Previous levels are links; the current page is plain text and programmatically identified.
- Do not make the current page a redundant self-link.
- Long Persian page titles may wrap; do not truncate essential text.
- Use directional separators/icons that are correct in RTL context.
- Breadcrumbs must not replace the page H1.
- Structured data for breadcrumbs may be added only when it accurately reflects the visible hierarchy.

## 7. Footer

### 7.1 Content structure

Use a responsive footer with optional groups:
1. Approved business/display name and a short factual description.
2. Main public navigation.
3. Active/published service links.
4. Verified contact methods.
5. Official social links, only if supplied and approved.
6. Copyright/legal line only where accurate and required.

### 7.2 Rules

- Business description must be approved and must not introduce unsupported claims.
- Service links are drawn from active/published services; do not list drafts or inactive services.
- Phone, WhatsApp, address, hours, and social links appear only when verified.
- Never expose a private address or private contact information.
- No fake partner logos, certifications, awards, customer logos, or testimonials.
- No newsletter subscription, lead-capture form, customer login, or social feed in Phase 1.
- Avoid excessive footer height; keep link groups concise.
- On mobile, groups stack vertically. Disclosure/accordion behavior is optional and should be used only if it improves usability; if used, it must be keyboard and screen-reader accessible.
- Footer links must remain usable with keyboard and touch.

## 8. Page container and global layout

Use shared layout primitives and Design System tokens.

### 8.1 Breakpoints

Baseline:
- Mobile: below 640px.
- Tablet: 640–1023px.
- Desktop: 1024px and above.
- Wide: 1280px and above.

### 8.2 Container behavior

- Center the content area with responsive inline gutters.
- Define shared max-width tokens for standard pages and long-form reading content.
- Do not force article body, forms, or long Persian paragraphs to use the same maximum width as wide card grids.
- Full-bleed sections are allowed only when page design justifies them; inner content still aligns to the shared container.
- Use CSS logical properties for RTL.
- Layout must reflow without horizontal page scrolling at narrow widths and 200% zoom.

### 8.3 Shared vertical rhythm

- Use the existing 4px spacing scale and semantic tokens.
- Establish consistent spacing between header, breadcrumb, page title, content sections, CTA, and footer.
- Page-specific sections may vary spacing intentionally but must not introduce unrelated raw spacing values.
- Prevent layout shift from fonts, images, and late-loading widgets.

## 9. Shared CTA patterns

### 9.1 Primary CTA

Default primary action:
- Label: «ثبت درخواست خدمات».
- Destination: `/request-service`.
- Use the shared Primary Button style.
- Use one primary action per major visual region; avoid multiple competing primary buttons.

### 9.2 Secondary CTA

Use only when contextually useful:
- Browse services → `/services`.
- Browse portfolio → `/portfolio`.
- Contact → `/contact`.
- Verified phone/WhatsApp actions as external links.

### 9.3 Service-specific CTA

- If the visitor comes from a service detail or a related-service panel, preselect that service only through the approved request-form contract.
- Visitor can change the selection.
- Server validation remains authoritative.
- Do not claim a request was submitted when the user merely opens the form.

### 9.4 CTA content rules

- No unapproved promises about response time, availability, free estimates, pricing, guarantees, or outcomes.
- CTA labels describe the action.
- External contact actions are visually distinct from website form submission.
- No sticky global mobile CTA is included by default. Any future fixed control must be tested for overlap, viewport safe areas, keyboard access, and impact across every public route.

## 10. Global feedback and route states

### 10.1 Not Found (404)

Use for unknown public routes and non-public content slugs:
- Clear Persian heading such as «صفحه موردنظر پیدا نشد».
- Short explanation without exposing route internals.
- Primary recovery action: Home.
- Secondary recovery action: Browse Services or Request Service.
- Shared header/footer remain available.
- Correct HTTP 404 status must be returned.
- Draft, inactive, deleted, or unpublished portfolio/article/service records must not leak their existence through different public messages.

### 10.2 Server Error (500)

- Safe Persian message such as «در حال حاضر امکان نمایش این صفحه وجود ندارد».
- Retry action only when retry is meaningful.
- Link back to Home.
- Do not show stack traces, database errors, environment names, tokens, private request content, or internal identifiers.
- Diagnostic details belong in protected logs only.
- Correct HTTP status must be returned.

### 10.3 Loading

- Prefer server-rendered meaningful content.
- Use skeletons only for genuinely asynchronous content and reserve dimensions to prevent layout shift.
- Do not show fake page titles, fake project cards, or fabricated content while loading.
- Skeletons must not create inaccessible focus targets.

### 10.4 Empty states

Empty states are page-owned, not generic shell content:
- Portfolio, Blog, Services, and related-content sections define their own empty behavior.
- Shared shell provides consistent typography, spacing, and feedback components.
- Never fill empty states with invented content.

### 10.5 Form feedback

- Service Request form owns field validation, submission loading, server errors, success confirmation, and retry behavior.
- Success is displayed only after backend persistence is confirmed.
- Do not create a second global form-feedback workflow that bypasses page/API contracts.

### 10.6 Offline/network errors

- Do not claim full offline support.
- If a client-side action fails due to network loss, show a local actionable message and preserve safe user input where applicable.
- Do not expose raw browser/network exception details.

## 11. Accessibility and RTL

Target WCAG 2.2 AA across all public routes:
- Document language is Persian and direction is RTL.
- Provide a visible-on-focus «رفتن به محتوای اصلی» skip link.
- Use semantic header, nav, main, footer, list, breadcrumb, and button/link elements.
- Each page has one clear H1; shell components do not introduce competing headings.
- Navigation and menus work with keyboard alone.
- Visible focus indicators and logical focus order.
- Menu state and current page are exposed to assistive technology.
- Touch targets meet Design System minimum guidance.
- Text and focus contrast meet target.
- Icons never replace accessible text for important actions.
- Use bidi isolation for phone, email, URLs, Latin model names, and mixed-script content.
- Respect reduced motion.
- Verify at 200% zoom and narrow widths.
- Screen-reader users must be able to identify navigation landmarks and skip repeated navigation.

## 12. SEO, privacy, and performance

- Public header/footer links must point to canonical routes and not create duplicate/parameterized crawl paths unnecessarily.
- Current navigation state must not change canonical URLs.
- 404 and 500 pages return correct HTTP status.
- Admin routes remain protected and noindex; never expose them in public navigation.
- Canonical, sitemap, metadata, and structured data remain page-owned and must match visible content.
- Avoid loading third-party map/social widgets globally; load only on pages where approved and needed.
- No analytics/tracking or cookie-consent banner is added by default. If a legal/analytics requirement emerges, record a separate privacy decision and implement the appropriate consent behavior.
- Optimize logo/font assets; preload only critical fonts; avoid loading unnecessary weights.
- Keep shared JavaScript lightweight. Mobile menu should not require a large UI framework.
- Reserve image and embed dimensions to prevent layout shift.
- Avoid global scripts that block content rendering.

## 13. Security and content integrity

- Public shell displays only approved business identity/contact data.
- Escape dynamic text and validate external link schemes.
- Do not render admin/private content in public navigation or footer.
- Do not place secrets, internal IDs, private addresses, or request details in public HTML.
- External links use safe navigation behavior and descriptive labels.
- Shared components must not weaken page-specific authorization or publication rules.
- Admin shell and admin authentication remain separate.

## 14. Design System mapping

| Shared element | Design System component/token |
|---|---|
| Header | Public Header |
| Desktop navigation | Main Navigation / Nav Link |
| Mobile menu | Mobile Navigation Drawer / Dialog pattern |
| Logo | Brand Asset / Text Wordmark |
| Breadcrumb | Breadcrumb |
| Footer | Footer / Link Group |
| Page width | Container / Page Gutter tokens |
| Layout | Stack / Grid / Section spacing |
| CTA | Button variants / CTA Section |
| Skip link | Accessibility utility |
| Not Found | Shared Error State / Page Layout |
| Server Error | Shared Error State |
| Loading | Skeleton / Loading Indicator |
| Focus and motion | Semantic focus/motion tokens |

No component should duplicate another component's responsibility. Shared changes must be reviewed against all public routes.

## 15. Cross-page integration matrix

| Page | Header | Breadcrumb | Footer | Primary CTA | Special global behavior |
|---|---|---|---|---|---|
| Home | Yes | No | Yes | Request Service | Hero and section layout owned by Home |
| About | Yes | Yes | Yes | Request Service | Conditional verified content |
| Services | Yes | Yes | Yes | Request Service | Filters/pagination only if approved |
| Service Detail | Yes | Yes | Yes | Preselected Request Service | Related services and FAQ are conditional |
| Portfolio | Yes | Yes | Yes | Request Service | Published/approved projects only |
| Portfolio Detail | Yes | Yes | Yes | Related-service request or generic request | Optional gallery |
| Blog | Yes | Yes | Yes | Contextual request | Published articles only |
| Article Detail | Yes | Yes | Yes | Contextual request | Long-form reading layout |
| Contact | Yes | Yes | Yes | Request Service | Verified contact methods only |
| Request Service | Yes | Yes | Yes | Submit Request | Server-confirmed form states |

## 16. Acceptance criteria

1. Every public route uses one consistent shared header/footer implementation.
2. Desktop navigation exposes only approved public routes and current-page state.
3. Mobile navigation is keyboard, touch, and screen-reader accessible, with correct focus and Escape behavior.
4. Logo/wordmark uses only approved brand assets or approved display text.
5. Footer shows only verified business/contact/social/service information.
6. Breadcrumbs are semantic, accurate, RTL-correct, and do not duplicate H1.
7. Shared containers and spacing tokens are consistent across public pages.
8. Primary/secondary CTA variants and destinations are consistent and scope-compliant.
9. 404 and 500 pages return correct status codes and do not expose internal diagnostics.
10. Loading/empty/error behavior is owned by the correct page/component and does not fabricate content.
11. Skip link, landmarks, focus, contrast, keyboard behavior, reduced motion, and zoom/reflow are testable.
12. Public navigation, metadata, canonical, sitemap, and admin noindex rules remain consistent.
13. No tracking/cookie banner, global search, live chat, or account features are introduced without separate approval.
14. All public page specifications reference the shared shell without duplicating its component definitions.
15. Project Status and Document Transfer Register are updated in the same PR.
16. Documentation review is reported accurately; no application build, tests, or deployment are claimed.

## 17. Cross-page QA checklist

- [ ] Header and footer reviewed on all public routes.
- [ ] Desktop navigation links and active states verified.
- [ ] Mobile menu open/close, focus trap, Escape, backdrop, focus restore, and scroll lock tested.
- [ ] Skip link works and moves focus to main content.
- [ ] Logo/wordmark is approved and accessible.
- [ ] Phone/WhatsApp/social/footer content appears only when verified.
- [ ] Breadcrumb hierarchy and current-page semantics verified.
- [ ] Shared containers and gutters align across pages.
- [ ] CTA labels, destinations, and preselection behavior verified.
- [ ] 404 and 500 status codes and safe messages verified.
- [ ] Loading and empty states do not use fabricated content.
- [ ] RTL, mixed-script text, focus, keyboard, screen reader, contrast, and reduced motion reviewed.
- [ ] Mobile/tablet/desktop/wide and 200% zoom layouts reviewed.
- [ ] No global tracking, unapproved third-party widgets, or admin links leak into public shell.
- [ ] SEO metadata/canonical/sitemap remain page-specific and consistent.

## 18. Open decisions

| Decision | Status | Required resolution |
|---|---|---|
| Final logo/wordmark | Pending client | Supply approved brand asset/display name |
| Final brand colors/type scale | Pending brand review | Apply approved Design System tokens |
| Header phone action | Conditional | Show only when phone is verified |
| Sticky header | Not baseline | Add only after usability/performance review |
| Mobile drawer animation | Proposed subtle | Respect reduced motion and test focus behavior |
| Footer legal links | Not assumed | Add only if legally/business required |
| Global mobile fixed CTA | Not baseline | Separate cross-page usability decision |
| Analytics/cookie consent | Not included by default | Separate privacy/legal decision if tracking is introduced |

**Next design phase:** Admin panel UX, beginning with Admin Login and Dashboard, after public shell integration.
