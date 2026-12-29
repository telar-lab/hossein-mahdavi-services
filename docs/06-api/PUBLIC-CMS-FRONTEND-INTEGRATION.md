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

The CMS currently has a publish/unpublish/archive lifecycle but does not yet enforce a separate technical-review approval record in its schema. Therefore:
1. Keep PUBLIC_CMS_CONTENT_ENABLED=false until the editorial approval workflow is enforced or exact approved content has been verified.
2. Do not publish any of the eight pending articles or unapproved portfolio/service claims.
3. Treat the CMS public read wiring as implemented code behind a default-off gate, not as permission to expose content.

## Explicit non-goals

This change does not enable customer request intake, media upload/delivery, SMS/worker/provider, public lookup, authentication changes, host runtime, database migration, deployment, DNS or Production indexing. The approved homepage composition and its source content are unchanged.


## Exact-head verification — 2026-12-29

Verified PR #88 code head: 67211d314cb6bc01f8b6dbae80ccb282223fb7e7.

- Web Quality #52488384443: SUCCESS — 61/61 source tests; zero dependency vulnerabilities; ESLint, TypeScript and Next.js production build succeeded.
- Browser Quality #52488384401: SUCCESS — 59 passed / 4 expected skips; Chromium axe WCAG 2.2 AA checks passed; workflow uploaded screenshots/traces.
- Documentation Integrity #52488384701: SUCCESS.

The browser suite confirms the default-off behavior, 404 handling for the eight pending article fixtures, route metadata, responsive behavior and accessible empty states. It does not exercise a live Laravel API because PUBLIC_CMS_CONTENT_ENABLED remains false and API_BASE_URL is not configured in CI. Live API integration, manual G4 visual review, screen-reader/200% zoom checks, content-owner approval, technical review, AzarOnline Node/Passenger/SSR and process/filesystem isolation remain separate gates.


## Public business settings integration — 2026-12-29

The public settings endpoint `GET /api/v1/settings/public` is now consumed server-side through `getPublicSettings()` and `getPublicSitePresentation()`. The typed DTO supports business name, short description, primary phone, WhatsApp URL, email, public address, service areas, opening hours/timezone, social links, site title and default meta description. Logo and Open Graph media remain null until the separate admin content-media pipeline exists.

The server-rendered root layout uses the public settings for global metadata and passes a serializable presentation object to the shared header/footer. The homepage, services listing/detail, contact page, request-status page and article detail use the same fail-safe presentation. Public contact details are not read from browser-visible API calls.

Fail-closed states:
- CMS disabled: existing verified static brand/contact baseline remains as the compatibility fallback.
- CMS enabled and settings unavailable: phone, WhatsApp, email, address and social links are not rendered; no stale static phone is exposed.
- CMS ready: phone is converted to a `tel:` URL only after strict normalization; WhatsApp must be an HTTPS `wa.me` URL with a numeric path; social links must be HTTPS, without userinfo or local/reserved hosts. Email is validated by Laravel and rendered as text/mailto.

The settings endpoint's server-side response remains governed by `is_public` flags in Laravel. Address and WhatsApp visibility depend on their explicit settings flags. This integration does not make private settings public and does not activate the CMS flag.

Exact-head verification for the settings integration is pending in the current branch run; no live Laravel API request was executed because CI keeps `PUBLIC_CMS_CONTENT_ENABLED=false` and does not configure `API_BASE_URL`.
