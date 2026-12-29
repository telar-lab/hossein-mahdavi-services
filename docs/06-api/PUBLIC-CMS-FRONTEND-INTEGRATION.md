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

## Verification required

- Exact-head Web Quality: unit/source tests, lint, typecheck, dependency audit and production build.
- Exact-head Browser Quality: public route rendering, empty states, responsive behavior, accessibility and navigation.
- Exact-head Documentation Quality: document and OpenAPI validation.
- Separate manual G4 visual review, technical/editorial content approval, live Laravel/Sanctum integration, AzarOnline Node/Passenger/SSR and process/filesystem isolation checks remain outstanding.
