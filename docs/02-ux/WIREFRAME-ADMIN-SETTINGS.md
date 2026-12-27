# Admin General Settings — UX Specification

**Project:** HM-SERVICE-001  
**Version:** 1.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Route:** /admin/settings

## 1. Purpose and scope

Provide one protected place for the administrator to maintain verified business identity and public contact configuration used across the website.

General Settings is the single source of truth for shared public business details. The About, Contact, header, and footer must read from the same approved settings rather than maintaining duplicate values in multiple page records.

This is a Phase 1 configuration screen, not an integration/secret-management console.

## 2. Scope boundaries

Included:
- Public business/display name.
- Short factual business description, if approved.
- Logo/brand media.
- Phone and WhatsApp contact methods.
- Optional email.
- Optional public address with explicit public-visibility control.
- Confirmed opening hours.
- Confirmed service areas.
- Official social profile URLs.
- Basic site-wide SEO defaults where supported by the current data model.

Excluded:
- SMS provider credentials or messaging automation.
- Payment gateway credentials.
- Analytics integrations or tracking settings.
- Marketing automation, CRM, newsletter settings.
- Advanced SEO campaign/rank tracking tools.
- Admin password, session, API secret, database credential, or infrastructure secret management.
- Multi-user roles and permission management.

## 3. Page structure

Use one settings page with clearly separated sections. On desktop, a compact in-page section navigation may appear beside the form; on mobile, use a stacked section list or accessible collapsible groups.

Recommended sections:
1. Business Identity.
2. Contact Methods.
3. Public Address and Service Coverage.
4. Opening Hours.
5. Social Links.
6. Site-wide SEO Defaults.

Each section has:
- Clear heading and short explanation.
- Persistent field labels.
- Validation feedback.
- Save behavior with server-confirmed success.
- A visible unsaved-changes state.

Avoid an overly complex tab system for a small Phase 1 settings surface.

## 4. Business Identity

Fields:
- Public business/display name (required before publishing shared identity).
- Short factual description (optional, owner-approved).
- Logo image (optional until supplied).
- Optional favicon only if supported by the asset pipeline.

Rules:
- Never invent a business name or logo.
- Use the exact approved logo and maintain aspect ratio/clear space.
- If no logo exists, public shell may use the approved text display name.
- Short description must be factual and approved.
- Avoid claims about years of experience, company size, certification, market position, or guarantees unless verified.
- Logo upload uses the secure media pipeline and validates actual file content.
- Public shell and About page must not store duplicate business-name/logo copies if these settings own the values.

## 5. Contact Methods

### 5.1 Phone

- Optional verified business phone number.
- Validate and normalize using a consistent international/national format.
- Store normalized value separately from display formatting where the data model supports it.
- Public display and tel: destination must match.
- No call tracking or automatic request creation.

### 5.2 WhatsApp

- Optional WhatsApp number and explicit enabled/disabled state.
- Validate number before enabling the action.
- Do not assume WhatsApp number is identical to phone.
- Generate the official link from normalized number; do not allow arbitrary unsafe URL input.
- Optional prefilled message must be neutral and contain no personal/sensitive data.
- Opening WhatsApp does not create or capture a request.

### 5.3 Email

- Optional monitored business email.
- Validate syntax and use mailto: link.
- Do not show placeholder or unmonitored email addresses.

## 6. Public address and service coverage

### 6.1 Address

Fields may include:
- Address text.
- City.
- Optional postal code only if supplied and needed.
- Public visibility toggle.

Rules:
- Address is private by default until the owner explicitly confirms public display.
- Do not assume the business operates from a public office/storefront.
- Never publish a private residential address without explicit owner approval.
- A map link/embed is enabled only when the exact public address/location is verified.
- Hiding the address removes it from public pages, structured data, and public API responses.
- Address visibility is a publication/privacy control, not a cosmetic display toggle.

### 6.2 Service areas

- Store only cities/areas confirmed by the owner.
- Distinguish business address from service coverage.
- Do not infer nearby coverage.
- Use a structured list with add/remove/reorder behavior if supported by the DB/API.
- Empty service-area list means no coverage claim is displayed publicly.
- Do not add a map visualization without a verified location/coverage dataset.

## 7. Opening hours

- Use a structured weekly schedule, not a free-form paragraph where possible.
- Each day supports open/closed state and approved opening/closing times.
- Split shifts or seasonal schedules require explicit data-model support; do not force them into a single time range.
- Display times in Asia/Tehran for the Sari business, while storing/processing time consistently.
- Do not display live «اکنون باز است» status unless a reliable schedule, timezone, exceptions, and calculation policy exist.
- Missing hours are omitted publicly.
- Never invent 24/7 or emergency availability.

## 8. Social links

- Optional official business profiles only.
- Each entry includes platform label and URL.
- Validate HTTPS URLs and allow only approved schemes.
- Do not show empty or placeholder icons.
- Use descriptive accessible names.
- External links use safe navigation behavior.
- Do not infer official ownership from a profile name or logo.

## 9. Site-wide SEO defaults

Only basic defaults are included:
- Default site title/business name.
- Default meta description (factual and approved).
- Optional default Open Graph image if supplied and approved.

Rules:
- Page-specific metadata takes precedence over defaults.
- Do not overwrite individual service/article/portfolio metadata when settings change.
- Do not add keyword stuffing, rank tracking, campaign management, or SEO guarantees.
- Structured data is page/entity-specific and must use verified data; general settings must not fabricate address, hours, phone, geo-coordinates, or credentials.
- If no default description/image exists, omit the corresponding metadata rather than use placeholder text.

## 10. Form behavior and validation

- Explicit Save action; no silent autosave.
- Group validation errors under the relevant section and associate them with fields.
- Preserve entered values on recoverable API failure.
- Show success only after server-confirmed persistence.
- Warn before navigation if unsaved changes exist.
- Destructive removal of a logo, social link, service area, or contact method requires a clear confirmation when it affects public display.
- Disabling a contact method removes the public action after cache revalidation.
- Public address visibility changes require explicit confirmation explaining that the address becomes publicly accessible.
- Validate all fields server-side; client validation is for usability only.

## 11. Media and upload security

- Use the approved media pipeline.
- Validate file signature/content, MIME, extension, size, and processing result.
- Generate safe stored filenames.
- Do not trust original filename or client MIME.
- Reject unsupported, malformed, or executable files.
- Keep admin-only source/metadata protected.
- Public logo/OG image may be exposed only after save and approval.
- Reserve image dimensions to prevent layout shift.
- Do not expose storage paths or private media URLs.

## 12. Single source of truth and public visibility

- Shared identity/contact settings are stored once and reused by public Header, Footer, About, Contact, and relevant SEO metadata.
- Page-specific content may reference these values but must not duplicate them as independently editable copies.
- Public API responses expose only fields explicitly marked public.
- Private address and internal settings are never returned to public endpoints.
- If a public value is missing/disabled, the corresponding UI element is omitted.
- When a setting changes, invalidate/revalidate affected public pages, metadata, sitemap if relevant, and cached API responses.
- Maintain a clear ownership boundary between General Settings and page-specific content.

## 13. Responsive behavior

Desktop:
- Settings navigation/section index may sit beside the main form.
- Group related fields into clear panels.
- Save action remains visible without covering form fields.

Tablet:
- Use one or two columns only when labels and values remain comfortable.
- Section navigation may move above content.

Mobile:
- Single-column forms.
- Full-width inputs and accessible toggles.
- Time/day controls must be touch-friendly.
- Avoid horizontally scrolling tables for hours or service areas.
- Save action stays within normal document flow or uses a tested safe sticky footer that does not cover content.

## 14. States and edge cases

| State | Expected behavior |
|---|---|
| Initial loading | Skeleton only if settings load asynchronously |
| Normal | Current persisted settings |
| No settings configured | Explain that public information is incomplete; do not insert sample values |
| Validation error | Field/section-level Persian feedback |
| Save pending | Prevent duplicate submission |
| Save success | Confirm after server persistence and revalidate public content |
| Save error | Preserve form values and show safe retry |
| Upload pending/failure | Show progress/error; do not report false success |
| Public address enable | Require explicit confirmation |
| Phone/WhatsApp invalid | Do not enable public action |
| Social URL unsafe | Reject unsupported scheme/domain format |
| 401/403 | Shared admin authentication/permission behavior |
| Concurrent update conflict | Warn and reload/reconcile; do not silently overwrite newer settings |

## 15. API, database, and security dependencies

Reconcile with:
- General Settings entity/storage model.
- Business identity and contact fields.
- Public/private field projection.
- Public address visibility flag.
- Structured opening-hours representation.
- Service-area storage.
- Social-link validation.
- Logo/OG media relation.
- Basic SEO default fields.
- Admin settings read/update endpoints.
- Secure media upload.
- Cache invalidation/revalidation.
- Audit of sensitive public-visibility changes where appropriate.

Potential endpoints:
- GET /api/v1/admin/settings
- PUT/PATCH /api/v1/admin/settings
- GET /api/v1/public/settings (strict public field projection only)
- Approved media upload endpoint.

Do not expose secret provider credentials in this settings model. Infrastructure secrets belong in environment/secret management, not the admin UI.

## 16. Accessibility, RTL, and privacy

Target WCAG 2.2 AA:
- Persian RTL and logical CSS.
- Persistent labels and clear help text.
- Keyboard-operable toggles, section navigation, time controls, and dialogs.
- Visible focus and sufficient contrast.
- Validation and save feedback announced to assistive technology.
- Status/visibility not conveyed by color alone.
- Mixed-script phone/email/URL fields use bidi isolation.
- Touch targets meet Design System guidance.
- Reduced motion and 200% zoom/reflow.

Privacy:
- Address is private by default.
- No precise visitor location collection.
- Do not log full settings payloads unnecessarily.
- Restrict settings mutation to authenticated administrator.
- Do not store passwords, API keys, SMS/payment secrets, or other infrastructure credentials here.

## 17. Acceptance criteria

1. Settings route is protected and uses the Admin Shell.
2. Sections cover identity, contact, address/coverage, hours, social links, and basic SEO defaults.
3. Shared public business data has one authoritative source.
4. Public address is private by default and requires explicit confirmation to publish.
5. Phone/WhatsApp/email/social links are validated and only displayed when verified/enabled.
6. Opening hours and service areas are not fabricated or inferred.
7. Logo/OG media uploads follow approved security rules.
8. Page-specific SEO overrides global defaults.
9. Public API returns only approved public fields.
10. Settings changes revalidate all affected public content/caches.
11. No SMS/payment credentials, analytics, marketing automation, CRM, or advanced SEO features are added.
12. Loading, empty, validation, save, upload, conflict, and permission states are defined.
13. RTL, keyboard, focus, contrast, screen-reader, reduced-motion, and responsive behavior are testable.
14. Project Status, Document Transfer Register, and Admin UX Roadmap are updated in the same PR.
15. Documentation review is reported accurately; no application tests or deployments are claimed.

## 18. QA checklist

- [ ] Business name and description require approved content.
- [ ] Logo upload validates actual file content and permissions.
- [ ] Phone and WhatsApp values normalize and generate correct links.
- [ ] WhatsApp enable state is independent from phone.
- [ ] Email/social links validate safe destinations.
- [ ] Address remains private until explicitly enabled.
- [ ] Public address removal clears public API/schema/cache.
- [ ] Hours accurately represent closed/open/split shifts.
- [ ] Service areas match confirmed owner data.
- [ ] No empty/placeholder social links are rendered.
- [ ] Page-specific SEO overrides global defaults.
- [ ] Public API never exposes private fields.
- [ ] Cache revalidation updates header/footer/about/contact/metadata.
- [ ] Concurrent update conflict does not silently overwrite data.
- [ ] 401/403 and upload/save errors are safe.
- [ ] Mobile/tablet/desktop, RTL, keyboard, screen reader, contrast, and zoom/reflow reviewed.

## 19. Open decisions

| Decision | Status | Resolution |
|---|---|---|
| Exact settings storage model | Open | Reconcile existing DB Settings entity and JSON schema |
| Public address privacy default | Private | Owner must explicitly approve publication |
| Opening-hours schema | Open | Confirm split shifts/exceptions needs |
| Service-area representation | Open | Confirm list/table model and admin UX |
| Social platform allowlist | Open | Restrict to verified official URLs |
| Default SEO description | Pending client | Approve factual copy |
| Default OG image | Optional | Use only approved brand asset |
| Settings audit history | Open | Define whether public visibility changes require immutable audit |


## 20. Initial Dama Gostar settings values — received, approval pending

Source: `docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md`.

| Setting | Received value | Publication state |
|---|---|---|
| Public business/display name | دما گستر | Pending exact spelling confirmation |
| Tagline | مهندسی دمای مطلوب، آسایش پایدار | Pending approval |
| About description | Edited draft in DAMA-GOSTAR-CONTENT-BASELINE.md | Pending owner approval |
| Service areas | ساری، قائم‌شهر، نکا، بهشهر، بابل، جویبار، مناطق نزدیک به ساری | Pending confirmation of exact coverage |
| Opening hours | Raw: ۸ تا ۸; provisional ۰۸:۰۰–۲۰:۰۰ | Do not publish until hours and days confirmed |
| Logo | Reported as supplied by client | Asset file not yet available in repository; inspect before use |
| Work/banner image | Reported as supplied by client | Asset file not yet available in repository; inspect before use |

Do not treat the brand as a registered legal entity without evidence. The internal project ID/repository name remains unchanged.

### Do not populate from assumptions
Phone, WhatsApp, email, public address, operating days, social profiles, exact nearby-area boundaries, public map location, logo colors, or asset metadata are still missing. Leave these fields empty/disabled until verified. The exact public address remains private by default.

The General Settings UI may show received values in an internal draft/preview state, but must not publish them until the relevant approval is recorded. Do not render placeholder logo/banner art as a real brand asset.


## 21. OpenAPI contract reconciliation — 2026-12-27

The settings screen is represented by GET/PATCH /api/v1/admin/settings; the public site consumes GET /api/v1/settings/public. Admin settings are a typed allowlist, not a generic key/value blob: business identity, optional factual description, phone and additional phones, explicit WhatsApp enablement/number, monitored email, address and explicit public-visibility switch, confirmed service areas, structured weekly hours, official social links and site-wide SEO defaults, plus approved logo/Open Graph media references.

The write contract does not allow credentials, API keys, password/session fields, provider secrets or client-controlled verification flags. Public settings contain only verified and explicitly approved contact methods, address only when visibility is public, confirmed coverage/hours, official social links and approved identity/SEO media. Private address and unverified/disabled contact methods are omitted. No placeholder data is invented.

Opening hours are modeled per weekday with closed/open state and optional HH:MM bounds, displayed in Asia/Tehran. Split shifts, seasonal exceptions, live open-now status and inferred coverage are not assumed. Logo/Open Graph files use the shared private content-media upload and are not directly made public by upload; public eligibility derives from approved settings/publication relations.

The OpenAPI contract is documentation only; settings persistence, verification workflow, public cache invalidation and real content approval require runtime implementation/evidence.