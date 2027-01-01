# Public CMS → Website Integration

**Project:** HM-SERVICE-001 — Dama Gostar  
**Version:** 1.0.0  
**Date:** 2026-12-29  
**Implementation branch:** feat/88-public-cms-integration  
**Parent candidate:** PR #87 (Draft; open; unmerged)

## Purpose

Connect the public Next.js routes to the Laravel Phase 1 public-content API while preserving server rendering, publication boundaries, SEO controls and fail-closed behavior.

## API mapping

| Public route | Laravel endpoint | Returned records |
|---|---|---|
| /services | GET /api/v1/services | Published and active services only |
| /services/[slug] | GET /api/v1/services/{slug} | One published and active service |
| /blog | GET /api/v1/articles | Published articles whose publication time has arrived |
| /blog/[slug] | GET /api/v1/articles/{slug} | One published article; follows API slug redirects |
| /portfolio | GET /api/v1/portfolio | Published portfolio records whose publication time has arrived |
| /portfolio/[slug] | GET /api/v1/portfolio/{slug} | One published portfolio record; follows API slug redirects |

The Laravel API remains authoritative for publication state, active-service state, category visibility, pagination and public DTO minimization. The frontend does not query admin endpoints or expose internal IDs, storage paths, administrator details or private metadata.

## Runtime and security behavior

- All API reads run server-side through src/lib/public-content.ts; the module is guarded by server-only.
- The server-side origin is API_BASE_URL. Existing NEXT_PUBLIC_API_BASE_URL remains for the browser admin client and must not contain credentials.
- PUBLIC_CMS_CONTENT_ENABLED=false is the documented default. Until explicitly enabled in an approved environment, public CMS queries return empty results without calling the API.
- API reads use cache: no-store; no private/admin response is cached or sent to the browser as a token-bearing request.
- Missing/invalid API origin, network failure, API errors, disabled gate, draft, archived, inactive or unknown content fail closed to an empty state or 404.
- Public sitemap entries are generated only for records returned by public CMS endpoints and only when public indexing is enabled.
- Empty listing pages remain noindex even when the global indexing switch is enabled.
- Article HTML is rendered only from the Laravel API's server-sanitized rich-text output. The sanitizer's allowlist and URL validation remain authoritative; media tags are dropped and media fields remain null until the separate media pipeline is implemented.

## Editorial and client-content gates

This integration does not approve content. The eight existing source-controlled educational articles remain Pending Technical Review in docs/01-product/DAMA-GOSTAR-ARTICLE-REVIEW-REGISTER-2026-12-25.md. L2 content requires a named qualified technical reviewer, claim/source/safety review, editorial/SEO review and content-owner approval for the exact version. Portfolio items require real evidence and publication permission. Detailed service catalogue and exact service capability claims remain client-approval dependencies.

The canonical backend publication gate is now implemented in Draft PR #113. It adds canonical content revision hashes, append-only technical/editorial review events, separate empty-by-default technical-reviewer and editorial-approver allowlists, publish guards, and public article list/detail/category filters that require both approval hashes to match the current revision. The API also has a separate backend PUBLIC_ARTICLES_ENABLED=false default-off switch.

Therefore:
1. Keep PUBLIC_CMS_CONTENT_ENABLED=false and PUBLIC_ARTICLES_ENABLED=false until owner-approved reviewer qualification/authority and editorial authority are explicitly configured, all applicable Issue #42 runtime/privacy/security gates pass, and the content is accepted.
2. Do not publish any of the eight pending articles or unapproved portfolio/service claims. Legacy published rows without current approvals are excluded from public API reads.
3. The frontend sitemap consumes only filtered public API collections and remains disabled by the public indexing switch; no draft, stale, rejected or withdrawn article is emitted.
4. Treat the CMS read wiring and backend approval gate as implemented candidates behind independent default-off switches, not as permission to expose content.

## Redirect coverage reconciliation — 2026-12-29

A cross-branch review of the current PR #86 Backend candidate against the approved RED-005 contract found incomplete redirect behavior:

- Article and portfolio public detail controllers resolve existing redirect records and return a 301 response for a published target.
- Service public detail currently returns 404 for an old slug; service update does not create a redirect record when a published service slug changes.
- Article and portfolio slug-update paths currently persist the redirect before saving the resource and do not demonstrate one encompassing database transaction or the RED-006 collision/self-loop/cycle rejection rules.

Therefore the phrase “slug redirect handling” in this integration is limited to article and portfolio read behavior; it must not be interpreted as complete service/article/portfolio redirect lifecycle support. RED-005 and RED-006 remain OPEN. The current public service page safely returns 404 for an unavailable old slug, but this is not acceptance of the required redirect behavior.

The implementation correction is tracked as a backend contract gap against Issue #42 / RED-005–RED-006. No claim of full redirect acceptance is made until the mutation and resolution behavior is corrected, tested and verified on the exact Backend and Web heads.

## Explicit non-goals

This change does not enable customer request intake, media upload/delivery, SMS/worker/provider, public lookup, authentication changes, host runtime, database migration, deployment, DNS or Production indexing. The approved homepage composition and its source content are unchanged.


## Exact-head verification — 2026-12-29

Verified current PR #88 head: `9274a45b8159268afcab156661b43775f15c7d5a` (Draft/open/unmerged; base PR #87 current head `c93f36ac1c4b08940fd1365947953bffda6f407e`).

- Web Quality run #52509249281, job #162453319672: SUCCESS — 63/63 source tests, zero dependency vulnerabilities, ESLint, TypeScript and Next.js production build succeeded.
- Browser Quality run #52509249268, job #162450596584: SUCCESS — 59 passed / 4 expected skips; Chromium axe WCAG 2.2 AA checks passed; screenshots/traces uploaded.
- Documentation Integrity run #52509249487, job #162450547531: SUCCESS — documentation validator and repository documentation validation passed.

All three results are tied to the exact head above. The browser suite verifies the default-off behavior, pending article fixture handling, route metadata, responsive behavior and accessible empty states. It does not exercise a live Laravel API because PUBLIC_CMS_CONTENT_ENABLED remains false and API_BASE_URL is not configured in CI. Live API integration, manual G4 visual review, screen-reader/200% zoom checks, content-owner approval, technical review, AzarOnline Node/Passenger/SSR and process/filesystem isolation remain separate gates.


## Public business settings integration — 2026-12-29

The public settings endpoint `GET /api/v1/settings/public` is now consumed server-side through `getPublicSettings()` and `getPublicSitePresentation()`. The typed DTO supports business name, short description, primary phone, WhatsApp URL, email, public address, service areas, opening hours/timezone, social links, site title and default meta description. Logo and Open Graph media remain null until the separate admin content-media pipeline exists.

The server-rendered root layout uses the public settings for global metadata and passes a serializable presentation object to the shared header/footer. The homepage, services listing/detail, contact page, request-status page and article detail use the same fail-safe presentation. Public contact details are not read from browser-visible API calls.

Fail-closed states:
- CMS disabled: existing verified static brand/contact baseline remains as the compatibility fallback.
- CMS enabled and settings unavailable: phone, WhatsApp, email, address and social links are not rendered; no stale static phone is exposed.
- CMS ready: phone is converted to a `tel:` URL only after strict normalization; WhatsApp must be an HTTPS `wa.me` URL with a numeric path; social links must be HTTPS, without userinfo or local/reserved hosts. Email is validated by Laravel and rendered as text/mailto.

The settings endpoint's server-side response remains governed by `is_public` flags in Laravel. Address and WhatsApp visibility depend on their explicit settings flags. This integration does not make private settings public and does not activate the CMS flag.

Exact-head verification for the settings integration is included in the successful PR #88 runs above. No live Laravel API request was executed because CI keeps `PUBLIC_CMS_CONTENT_ENABLED=false` and does not configure `API_BASE_URL`.


## Revision-bound article publication gate reconciliation — 2027-01-01

Draft PR #113 is now the canonical Issue #108 backend candidate. It uses separate owner-approved technical reviewer and editorial approver allowlists (both empty by default), immutable review events and exact-revision approval hashes. Editorial approval must be distinct from the technical reviewer. The Next.js article listing/detail/sitemap continue to consume only the public API collection; because the backend PUBLIC_ARTICLES_ENABLED and frontend PUBLIC_CMS_CONTENT_ENABLED switches remain false by default, the eight existing articles stay non-public.

Frontend admin review UX is implemented separately in Draft PR #118. Its browser tests use mocked APIs and do not activate either public flag. PR #117 was closed as a superseded duplicate architecture; do not use its API/schema contract.
