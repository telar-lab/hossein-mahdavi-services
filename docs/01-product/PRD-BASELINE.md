# Product Requirements Document — Baseline

**Version:** 0.1.0  
**Status:** Reconstructed  
**Last reviewed:** 2026-12-07  
**Source:** Prior project-planning conversation; not a verbatim copy of the original PRD.

## Product objective
Provide a trustworthy online presence for Hossein Mahdavi's technical-services business and let prospective customers submit service requests. Give the business owner a basic admin interface to manage requests and public content.

## Users
- Household customers seeking installation, maintenance, or repair.
- Commercial customers seeking technical/building services.
- The business owner, as the sole Phase 1 admin user.

## Core capabilities
1. Discover the business, its verified service coverage, and contact options.
2. Browse service categories and individual service details.
3. Review real portfolio/work examples and educational articles.
4. Submit a service request with contact and problem details.
5. Contact the business by phone or WhatsApp (external contact; no automatic ingestion in Phase 1).
6. Admin can authenticate, review requests, update statuses, and manage services, portfolio items, articles, and general business settings.

## Functional requirements
- Public website is Persian and RTL, responsive across mobile/tablet/desktop.
- Service pages must have unique, useful content and crawlable HTML.
- Request form validates required data on the server and safely handles optional image upload.
- A successful request is persisted with initial status **New** and a generated reference/tracking code if supported by the final API contract.
- Admin-only actions require server-side authorization.
- Content supports draft/published states; unpublished content must not appear in public listings or sitemap.
- Status changes and important administrative actions should be auditable where supported by the chosen architecture.

## Non-functional requirements
- SEO-friendly server rendering or static generation for public content.
- Secure authentication, authorization, input validation, upload handling, and rate limiting.
- Accessible forms, keyboard navigation, visible focus, and understandable error states.
- Maintainable modular architecture with clear boundaries.
- Operational backups and documented deployment/rollback process.

## Phase 1 exclusions
Full CRM, customer accounts, technician scheduling/dispatch, accounting, inventory, online store, payment processing, automated SMS, automatic WhatsApp/call capture, mobile app, AI automation, ongoing SEO services, and advertising.

## Success criteria
- A customer can discover a verified service and submit a request successfully on mobile and desktop.
- The admin can securely review and manage submitted requests.
- The owner can maintain public service, portfolio, and article content without code changes.
- Public pages are crawlable and basic technical SEO checks pass.
- Staging acceptance and production release checks are completed with evidence.

## Open decisions
- Final verified service catalogue and geographic coverage.
- Final contact and business information.
- Hosting/runtime compatibility.
- Confirmed frontend/backend/database stack.
- Exact request tracking/reference behavior and retention policy.
