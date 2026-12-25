# Admin UX Roadmap — HM-SERVICE-001

**Project:** HM-SERVICE-001  
**Version:** 1.6.0  
**Status:** UX specifications and wireframes recorded; the functional admin UI/backend implementation is not present in the current frontend integration candidate and remains gated by Issue #42  
**Phase:** Phase 1

> **Current visual baseline (2026-12-25):** The owner confirms that the current homepage/template has been shown to and liked by the client. Preserve its composition and use its source-derived visual language as the public-site baseline. The A/B/C exploratory art directions and any conflicting generic palette suggestions in older drafts are superseded. Apply the actual tokens and shared patterns documented in [OWNER-ACCEPTED-HOMEPAGE-BASELINE.md](OWNER-ACCEPTED-HOMEPAGE-BASELINE.md). Keep this page's own information architecture, content hierarchy, responsive behavior and task-specific layout; do not copy the homepage section structure mechanically. Do not redesign the accepted homepage without a concrete, documented defect. This note does not approve unverified business content or Production publication.

> **Current design-system inheritance (2026-12-25):** The customer-reviewed public homepage is the visual source for shared brand primitives only (approved emblem, typography, semantic palette, spacing, focus and interaction tokens). The admin remains a separate operational workspace with its own density, navigation and task layouts; do not copy the public homepage shell or marketing sections into the admin. Follow the dedicated admin wireframes and share only the relevant design tokens/components. Functional authentication, data access and mutation remain gated by Issue #42.

## 1. Purpose and scope

Define the protected administrator experience for the Phase 1 website. The product has one administrator account for Hossein. There is no public registration, customer account, technician account, multi-user role matrix, or full CRM in Phase 1.

Admin UX prioritizes safe access to service requests and simple content management. Admin UI may be denser than the public website but must use the same Design System foundations.

## 2. Admin route inventory

| Route | Purpose | Status |
|---|---|---|
| /admin/login | Secure administrator sign-in | Merged in PR #17 |
| /admin | Dashboard | Merged in PR #17 |
| /admin/requests | Request list, search, filters, sorting, pagination | Merged in PR #19 |
| /admin/requests/[id] | Request details, attachments, status, history | Merged in PR #19 |
| /admin/services | Service list and management | Merged in PR #21 |
| /admin/services/new | Create service | Merged in PR #21 |
| /admin/services/[id]/edit | Edit service | Merged in PR #21 |
| /admin/portfolio | Portfolio management | Merged in PR #23 |
| /admin/portfolio/new | Create portfolio project | Merged in PR #23 |
| /admin/portfolio/[id]/edit | Edit portfolio project | Merged in PR #23 |
| /admin/blog | Article management | Merged in PR #25 |
| /admin/blog/new | Create article | Merged in PR #25 |
| /admin/blog/[id]/edit | Edit article | Merged in PR #25 |
| /admin/settings | General business settings | Merged in PR #27 |

## 3. Shared admin shell

Specification: WIREFRAME-ADMIN-SHELL.md, merged in PR #17.

- Desktop RTL sidebar on the right.
- Topbar with page context, administrator account menu, and logout.
- Main content container and breadcrumb.
- Responsive mobile drawer.
- Global feedback for loading, validation, success, error, 401, and 403.
- Protected routes and API authorization are server-side responsibilities.
- Public shell and admin shell are separate.

## 4. Admin design sequence

1. Admin Login + shared Admin Shell + Dashboard — merged in PR #17.
2. Requests list, filters, sorting, details, attachment access, status updates, and status history — merged in PR #19.
3. Services management (list, create/edit, draft/publish, active/inactive) — merged in PR #21.
4. Portfolio management (list, create/edit, images/gallery, service relation, publication lifecycle) — merged in PR #23.
5. Blog management (list, create/edit, category/media, draft/publish) — merged in PR #25.
6. General Settings (business identity/contact, service areas, hours, logo/media, social links) — merged in PR #27.

## 5. Core interaction and security rules

- No public signup or default credentials.
- Initial administrator is created through a secure deployment/administrative process.
- Login uses the administrator email credential and secure session authentication; exact host/origin settings remain an architecture gate.
- Use HttpOnly, Secure-in-Production, appropriately scoped cookies; never store privileged session tokens in localStorage.
- CSRF protection for cookie-authenticated mutations.
- Explicit CORS allowlist and Sanctum stateful domains.
- Session rotation on login; server-side invalidation on logout.
- Generic login errors; do not reveal whether the email/account exists.
- Rate-limit login attempts and monitor security events.
- Server-side authorization on every admin route and API endpoint.
- No multi-user roles/permissions in Phase 1.
- Private request attachments must be access-controlled.
- Do not display sensitive request data on the dashboard when it is not needed.

## 6. Shared states

All admin screens must define:
- Initial/loading state.
- Empty state.
- Validation errors.
- Recoverable API/network error.
- Unauthorized (401) and forbidden (403) behavior.
- Success feedback only after server-confirmed persistence.
- Destructive confirmation where applicable.
- Session-expired behavior.

Never display raw server exceptions, SQL messages, stack traces, secrets, or internal identifiers.

## 7. Design and accessibility

- Persian RTL; logical CSS properties.
- Keyboard operability and visible focus.
- Clear form labels and inline validation.
- Semantic tables/lists and accessible mobile transformations.
- Status must not be conveyed by color alone.
- Adequate contrast and touch targets.
- Reduced-motion support.
- Responsive desktop/tablet/mobile layouts.
- Protect against accidental destructive actions and unsaved data loss.

## 8. Implementation gates

Admin implementation must wait for:
- Hosting/origin verification.
- Final Laravel/Sanctum + frontend deployment decision.
- Cookie, CORS, CSRF, session, and trusted-proxy configuration.
- OpenAPI/auth contract and database user fields reconciliation.
- Secure initial-admin provisioning procedure.
- CI, automated test harness, and Staging environment.

## 9. Definition of done for each admin screen

- Route and authorization behavior match Sitemap/Security.
- Layout and responsive behavior are specified.
- All loading/empty/error/success states are defined.
- Data shown is real and permission-appropriate.
- Every action has a server/API contract.
- Validation, accessibility, and keyboard behavior are defined.
- Acceptance criteria and QA checklist are included.
- Project Status and Document Transfer Register are updated.


## Brand palette supersession — 2026-12-13

The exploratory green/sage/ivory/copper admin palette previously described in this document is superseded and is not approved for implementation. Both public and admin experiences must use the canonical Dama Gostar identity defined in `docs/02-ux/BRAND-COLOR-IMPLEMENTATION.md`:

- Navy `#101923` for strong structural surfaces.
- Technical blue `#1768a8` for primary actions and navigation emphasis.
- Artwork orange `#f39a4a` for restrained accents only; do not use as small text or white-text button background.
- Accessible deep orange `#b85b16` for focus indicators and orange text on light surfaces.
- Silver `#aab9c5` for neutral borders and structural details.
- White / soft neutral `#ffffff` / `#f5f7f9` for readable working surfaces.

Admin density and workflow requirements remain unchanged. Apply semantic tokens, verify actual component-state contrast, and retain WCAG 2.2 AA as the acceptance target. No admin implementation is authorized until the authentication/session/CSRF/origin and API/database contracts in Issue #42 are approved and available on the integration base.
