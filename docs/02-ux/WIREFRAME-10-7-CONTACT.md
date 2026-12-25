# Stage 10.7 — Contact Page

**Project:** HM-SERVICE-001  
**Stage:** 10.7  
**Version:** 1.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Route:** `/contact`  
**Dependencies:** Project Charter, PRD, Sitemap and User Flows, UI/UX Specification, Design System, Security Specification, General Settings/data design, Wireframes 10.1–10.6.

> **Current visual baseline (2026-12-25):** The owner confirms that the current homepage/template has been shown to and liked by the client. Preserve its composition and use its source-derived visual language as the public-site baseline. The A/B/C exploratory art directions and any conflicting generic palette suggestions in older drafts are superseded. Apply the actual tokens and shared patterns documented in [OWNER-ACCEPTED-HOMEPAGE-BASELINE.md](OWNER-ACCEPTED-HOMEPAGE-BASELINE.md). Keep this page's own information architecture, content hierarchy, responsive behavior and task-specific layout; do not copy the homepage section structure mechanically. Do not redesign the accepted homepage without a concrete, documented defect. This note does not approve unverified business content or Production publication.

> This document is the implementation-ready UX handoff for the Contact page. Separate visual previews in chat or a Figma artifact are not required by the owner. Every phone number, WhatsApp link, address, opening hour, service area, social profile, and map location must be confirmed before publication.

## 1. Page purpose

The Contact page helps a visitor choose the correct way to reach the business or submit a service request.

It must clearly distinguish:
- Direct contact actions (phone and WhatsApp), which open an external communication channel.
- A website service request, which is submitted to the platform, validated by the server, and stored for the administrator.

Phone calls and WhatsApp conversations are not automatically captured or stored by Phase 1.

### 1.1 Experience principles

- Persian-first RTL and mobile-first.
- Contact methods must be easy to scan and act on, especially on mobile.
- Show only verified and currently valid contact details.
- Use one clear primary conversion path: submit a service request.
- Do not create a second contact form or CRM workflow outside the approved Phase 1 scope.
- Do not imply real-time support, emergency availability, guaranteed response times, or 24/7 service unless explicitly confirmed.
- Avoid exposing unnecessary personal information or a private home address.

### 1.2 Visual direction

Continue the shared visual direction from Stages 10.4–10.6:
- Vazirmatn remains the Persian font candidate.
- Warm/neutral surfaces, high contrast, generous whitespace, restrained borders, and clear typography.
- Use a compact page introduction followed by a small number of clear contact cards.
- Use familiar, consistent phone/WhatsApp/location/clock icons with accessible text labels; icons never replace labels.
- Use semantic Design System tokens. Final brand colors remain derived from approved logo/brand assets.
- No fake map pins, decorative maps, excessive shadows, glass effects, or unnecessary animation.

## 2. Route and navigation

| Route | Purpose | Visibility |
|---|---|---|
| `/contact` | Verified contact information and service-request path | Public |
| `/request-service` | Submit a service request to the platform | Public |

- Shared main navigation links to `/contact`.
- Breadcrumb: Home → Contact.
- Shared header/footer follow the global public shell.
- The primary request CTA links to `/request-service`.
- Service-specific contact CTAs may preselect the service only when the approved request-form contract supports it.
- Do not use a form submission to represent a phone or WhatsApp click.

## 3. Content readiness and data rules

### 3.1 Contact information that may be displayed

| Field | Display rule | Action |
|---|---|---|
| Business/display name | Show only approved name | None |
| Phone number | Show only verified, active number | `tel:` link |
| WhatsApp number | Show only verified number with WhatsApp enabled | Valid WhatsApp deep link |
| Business address | Show only if the owner confirms it is a public business address | Optional map link/embed |
| Opening hours | Show only confirmed days and times | No action |
| Service areas | Show only confirmed cities/areas | No implied map coverage |
| Email | Optional; show only if supplied and monitored | `mailto:` link |
| Social profiles | Optional; show only verified official profile URLs | External link |

A missing field is omitted entirely. Never render example phone numbers, fake email addresses, guessed addresses, guessed hours, placeholder social links, or empty labels.

### 3.2 Business address and privacy

- Do not assume the business operates from a public office or storefront.
- Do not publish a private residential address unless the owner explicitly confirms that it is intended for public display.
- If the owner provides only a city or general service area, display that approved level of detail; do not infer a street address or map pin.
- If an exact address is not confirmed, omit the address and map section.
- If a public address is supplied, confirm its spelling, postal details if displayed, map pin, and permission to publish.

### 3.3 Opening hours and availability

- Display days and times exactly as approved by the owner.
- Use the business's local timezone (Asia/Tehran for the Sari business) when rendering times.
- Do not infer open-now status or add a live availability badge unless a reliable source and explicit product requirement exist.
- Do not display «شبانه‌روزی»، «همیشه پاسخگو» or emergency-service language without explicit confirmation.
- If hours are not supplied, omit the hours section.

## 4. Page information architecture

Recommended order:
1. Shared public header.
2. Breadcrumb.
3. Page title and short approved introduction.
4. Primary contact/request panel.
5. Verified phone and WhatsApp cards.
6. Address/map panel, only when a public address is confirmed.
7. Opening hours, only when confirmed.
8. Service areas, only when confirmed and useful.
9. Optional social links, only when verified.
10. Closing service-request CTA.
11. Shared footer.

Do not force every optional section into the page. A concise contact page with two valid contact methods and a clear request CTA is better than a long page filled with missing information.

## 5. Page layout

### 5.1 Desktop and wide

- Use the shared page container.
- Page heading and one concise introduction at the top.
- Main contact panel uses a balanced two-column composition when there are enough verified details:
  - Primary column: request-service explanation and prominent CTA.
  - Secondary column: verified phone/WhatsApp contact cards.
- If a public address exists, place address and optional map below or alongside contact cards depending on available width.
- Opening hours and service areas use compact information panels; do not turn them into large promotional cards.
- Keep the page visually calm and scannable; no unnecessary sidebar.

### 5.2 Tablet

- Use one or two columns according to content width.
- Keep phone and WhatsApp actions large enough to tap.
- Address/map should not squeeze contact cards into narrow columns.
- If map is embedded, give it a stable aspect ratio and a clear accessible title.

### 5.3 Mobile

- Single-column flow.
- Page title and short intro first.
- Primary request CTA appears early and is easy to reach.
- Phone and WhatsApp actions use full-width or balanced stacked cards with clear labels.
- Address, hours, and service areas follow only when available.
- Use native `tel:` and WhatsApp links so mobile users can open their preferred app.
- Do not add a fixed bottom bar that covers page content; global mobile contact controls, if introduced in Stage 10.8, must be assessed across all pages.
- Ensure no horizontal overflow and preserve usability at 200% zoom.

## 6. Contact actions and behavior

### 6.1 Phone

- Display the formatted, owner-confirmed phone number.
- Link uses a normalized international/national telephone URI derived from the verified number.
- The visible number and link destination must match.
- Use a clear label such as «تماس تلفنی».
- Opening the dialer does not mean a call was placed, answered, or recorded by the website.
- Do not add click tracking that collects personal data unless separately approved and documented.

### 6.2 WhatsApp

- Display only the verified WhatsApp-enabled number.
- Build the official WhatsApp destination from the normalized number; do not invent or guess the number.
- Optional prefilled message must be neutral and must not contain personal or sensitive data.
- Use a clear label such as «گفت‌وگو در واتساپ».
- Opening WhatsApp does not create a service request in the platform.
- Do not claim that messages are synchronized with the admin panel.

### 6.3 Service request

- Primary CTA: «ثبت درخواست خدمات» → `/request-service`.
- Explain briefly that this is the website's formal request channel and that the visitor submits information for the administrator to review.
- Do not promise an exact follow-up time unless confirmed.
- Show success only after the backend confirms persistence, as defined in the Service Request specification and API contract.
- If a service has been selected on a previous page, preserve the preselection only according to the approved route/API contract.

### 6.4 Email and social links

- Optional. Display only confirmed addresses and official profiles.
- Use appropriate `mailto:` and external URL behavior.
- External links need descriptive accessible names and safe navigation behavior.
- Do not show social icons without a visible or accessible label.

## 7. Address and map behavior

Map is optional and must never be shown without a verified public address or approved location.

Preferred baseline:
1. Display the approved address as text.
2. Provide an external «مشاهده روی نقشه» link to a verified map destination.
3. Add an embedded map only if it materially improves the visitor experience and the owner approves the provider/privacy implications.

If an embedded map is approved:
- Lazy-load it below the primary contact content.
- Reserve a stable aspect ratio to avoid layout shift.
- Provide an accessible title and a text address alternative.
- Do not let the map be the only way to understand the location.
- Consider third-party requests, cookies, privacy disclosure, and performance.
- Do not request precise visitor location; route/map directions can be opened by the visitor voluntarily.
- If the map provider fails, keep the address and external map link usable.

No map is rendered for an unverified address, a guessed location, or a broad service area without a real location pin.

## 8. Service coverage and hours

### 8.1 Service areas

- Display only areas explicitly confirmed by the owner.
- Distinguish the business address from areas where services are provided.
- Do not imply that every nearby city or neighborhood is covered.
- A list of service areas is sufficient; a map visualization is optional and requires a verified dataset.
- If coverage is unknown, omit the section.

### 8.2 Opening hours

- Use a compact, accessible weekly schedule only when confirmed.
- Represent closed days and split shifts accurately.
- If hours change seasonally, the admin data model must support a clear update process or the section should be omitted until reliable.
- Do not calculate or display «اکنون باز است» from stale or incomplete data.

## 9. States and edge cases

| State | Expected behavior |
|---|---|
| Normal with phone/WhatsApp | Show verified contact cards and request CTA |
| Phone missing | Omit phone card |
| WhatsApp missing | Omit WhatsApp card |
| Address missing/private | Omit address and map |
| Hours missing | Omit hours |
| Service areas missing | Omit coverage section |
| All direct contact methods missing | Keep the request CTA only if request intake is active; otherwise do not publish a misleading contact page |
| Map unavailable | Keep address text and external map link |
| Dynamic settings loading (only if needed) | Use reserved skeletons; avoid fake phone/address content |
| Settings/API error | Safe message; do not render stale/unverified contact details as current |
| Unknown route | Shared site 404 |

Because the Contact page should normally be server-rendered from current approved settings, do not introduce loading skeletons unnecessarily.

## 10. SEO and local search

- Render meaningful contact content in crawlable HTML.
- Use a unique title and factual meta description.
- Canonical URL points to the final `/contact` route.
- Use LocalBusiness/Organization structured data only when all required properties are accurate, approved, and consistent with visible content.
- Never fabricate postal address, geo-coordinates, opening hours, phone, price range, or service area.
- If no public address exists, do not create a fake map or address schema.
- NAP (name/address/phone) consistency must be maintained across the site and any approved external profiles.
- Use descriptive links and semantic headings.
- Do not promise local rankings or search visibility outcomes.
- Contact page should not be noindex when it contains useful, approved public contact information.

## 11. Accessibility, RTL, and privacy

Target WCAG 2.2 AA:
- Correct Persian language and RTL direction.
- Use logical CSS properties.
- Isolate phone numbers, email addresses, URLs, and Latin fragments for correct bidirectional rendering.
- All actions must be keyboard accessible with visible focus.
- Link labels must communicate the destination/action; icon-only links are not acceptable without accessible names.
- Ensure touch targets meet Design System guidance.
- Provide sufficient text and focus contrast.
- Map embeds need an accessible title and a non-map text alternative.
- Respect reduced motion.
- Verify reading order, focus order, zoom/reflow, and screen-reader output.

Privacy:
- Do not collect location permission or browser geolocation for this page.
- Do not imply that external phone/WhatsApp communication is stored in the website.
- Do not expose private contact details or private residential addresses.
- Any analytics/click tracking must follow the approved privacy and data-minimization policy.

## 12. Data and admin dependencies

General Settings should be the single source of truth for shared contact details where the current data model supports them.

Potential fields, subject to reconciliation with Database Design/API Contract:
- Approved display/business name.
- Primary phone number.
- WhatsApp number and enabled flag.
- Public address and visibility/consent flag.
- Confirmed opening hours and timezone.
- Confirmed service areas.
- Optional email.
- Optional official social profile URLs.
- Optional verified map provider URL/coordinates.
- Last-updated/verification metadata for operationally sensitive contact details.

Admin requirements:
- Validate telephone formats and normalize values consistently.
- Validate WhatsApp numbers before generating links.
- Validate external URLs and restrict unsafe schemes.
- Require explicit confirmation before publishing a public address.
- Do not store duplicate copies of phone/address in page content if General Settings already owns them.
- Cache invalidation/revalidation must occur when contact settings change.
- Restrict settings changes to authenticated authorized admin actions.
- Do not expose private settings or internal metadata through public API responses.

No new contact form, CRM, call logging, WhatsApp ingestion, or location-tracking feature is introduced by this specification.

## 13. Design System mapping

| Page element | Shared component/token |
|---|---|
| Header/footer/breadcrumb | Public Header, Main Navigation, Footer, Breadcrumb |
| Page title and intro | Section Header, Typography, Container |
| Request CTA | CTA Section and approved Primary Button |
| Phone/WhatsApp cards | Contact Card, Icon, Link |
| Address | Address/Contact Information component |
| Map | Optional responsive Map Embed or external link |
| Opening hours | Semantic weekly schedule/list |
| Service areas | Text list or approved coverage component |
| Social links | Accessible External Link group |
| Loading/error | Shared Skeleton/Error State only when dynamic |

Use shared tokens and components; no page-specific palette or one-off interaction pattern.

## 14. Acceptance criteria

1. The route `/contact` matches the approved Sitemap.
2. The page clearly distinguishes external direct-contact actions from the persisted service-request flow.
3. Phone, WhatsApp, address, hours, service areas, email, and social links render only when verified and approved.
4. The visible phone/WhatsApp text matches the normalized link destination.
5. No private residential address, guessed map pin, unverified schedule, or fabricated coverage is published.
6. The primary request CTA links to `/request-service` and follows the approved request flow.
7. No separate contact form, CRM, call logging, or WhatsApp ingestion is added outside approved scope.
8. Desktop, tablet, mobile, and wide layouts are responsive and accessible.
9. Map behavior is optional, privacy-aware, and never the sole source of address information.
10. Loading/error states are used only when contact data is genuinely dynamic.
11. SEO metadata, canonical, local structured-data constraints, and NAP consistency are explicit.
12. RTL, mixed-script text, keyboard navigation, focus, contrast, screen-reader semantics, reduced motion, and zoom/reflow requirements are testable.
13. General Settings/data/API dependencies and public/private field rules are documented.
14. Project Status and Document Transfer Register are updated in the same PR.
15. Documentation review is reported accurately; no application tests or deployments are claimed.

## 15. QA checklist

- [ ] Route and breadcrumb match Sitemap.
- [ ] Phone number is verified, formatted, and opens the correct dialer destination.
- [ ] WhatsApp number is verified and opens the correct official destination.
- [ ] Missing phone/WhatsApp fields are omitted.
- [ ] Address is explicitly approved for public display before publication.
- [ ] Map pin/destination matches the approved address.
- [ ] Map embed, if used, is lazy-loaded and has a text alternative.
- [ ] Opening hours match the owner's confirmed schedule and timezone.
- [ ] Service areas match the approved coverage list.
- [ ] Request CTA opens the correct request form and does not imply phone/WhatsApp capture.
- [ ] Mobile/tablet/desktop/wide and 200% zoom reflow reviewed.
- [ ] Persian/Latin mixed text and phone/email formatting reviewed.
- [ ] Keyboard, focus, touch targets, contrast, screen-reader labels, and reduced motion reviewed.
- [ ] Metadata, canonical, structured data, and NAP consistency checked.
- [ ] No unverified contact details or private data are exposed.

## 16. Open decisions

| Decision | Status | Required resolution |
|---|---|---|
| Public business phone | Pending client | Confirm exact number and display format |
| WhatsApp number | Pending client | Confirm whether it is the same as phone and enabled |
| Public address | Pending client | Confirm if any address is intended for public display |
| Opening hours | Pending client | Confirm days, times, and exceptions |
| Service coverage | Pending client | Confirm cities/areas |
| Email/social profiles | Optional, pending client | Provide official monitored links only |
| Map provider and embed | Optional, not baseline | Decide only after address and privacy review |
| Contact settings source | General Settings candidate | Reconcile with Database Design/API Contract |

**Next stage:** 10.8 — Shared public shell and global states.


## 18. Initial Dama Gostar contact and coverage information — approval pending

The client has supplied the following information, recorded with provenance in `docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md`.

### Service coverage received
- ساری
- قائم‌شهر
- نکا
- بهشهر
- بابل
- جویبار
- مناطق نزدیک به ساری

These are pending confirmation for public display. Do not infer a radius, every neighborhood, travel time, or map boundary. A text list is sufficient; do not create a map pin from city names.

### Working hours received
Raw wording: «از ۸ تا ۸».

Provisional interpretation: ۰۸:۰۰ تا ۲۰:۰۰ in Asia/Tehran. This is not approved for public display until the owner confirms:
- That ۸ تا ۸ means 08:00–20:00.
- Which days of the week are covered.
- Whether hours are continuous or split.
- Whether these are office hours, phone-response hours, or field-service availability.
- Holiday or seasonal exceptions.

Do not display «اکنون باز است»، شبانه‌روزی، خدمات اضطراری, or guaranteed response times.

### Still missing
No phone, WhatsApp number, email, exact public address, or official social profile has been supplied in this content update. Omit those fields until verified. Keep the public-address privacy control disabled by default.

The supplied brand name is «دما گستر» and the tagline is «مهندسی دمای مطلوب، آسایش پایدار»; both remain pending final spelling/content approval. The logo and banner images are reported by the client but have not yet been attached to this repository and must not be treated as available assets.
