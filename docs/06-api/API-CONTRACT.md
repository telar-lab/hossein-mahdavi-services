# API Contract and Communication Standards — HM-SERVICE-001

**Version:** 1.0.0 — reconciled baseline  
**Status:** Contract baseline; endpoint schemas and OpenAPI must be completed before implementation.

## 1. Conventions

- Base path: /api/v1
- Transport: HTTPS in all non-local environments.
- Content: JSON; multipart/form-data for uploads.
- Methods: GET, POST, PUT, PATCH, DELETE according to resource semantics.
- Use stable resource identifiers; never expose database primary keys as security tokens.
- Publish an OpenAPI 3.x document and keep it synchronized with implementation/tests.

## 2. Response shape

Success:
- success: true
- message: optional human-readable message
- data: resource or result
- meta: pagination or other metadata when relevant

Error:
- success: false
- message: safe user-facing message
- errors: optional field-level validation errors
- code: stable machine-readable error code

HTTP codes: 200, 201, 204, 400, 401, 403, 404, 409, 422, 429, 500, 503. Do not expose stack traces or secrets.

## 3. Authentication

Preferred direction is Laravel Sanctum SPA/session authentication, subject to final frontend/API origin design.

Expected operations:
- CSRF cookie initialization
- POST /auth/admin/login
- GET /auth/me or equivalent current-admin endpoint
- POST /auth/logout

Use secure HttpOnly session cookies. Define stateful domains, cookie domain, SameSite, Secure, CORS allowlist, and CSRF requirements for each environment. Do not store session tokens in localStorage.

## 4. Public endpoints

Proposed resources:
- GET /settings/public
- GET /services
- GET /services/{slug}
- GET /service-categories
- GET /portfolio
- GET /portfolio/{slug}
- GET /articles (API resource mapped to public /blog)
- GET /articles/{slug} (API resource mapped to public /blog/{slug})
- GET /article-categories

The canonical public presentation routes are /blog and /blog/{slug}; /admin/blog is the admin UI route, consistent with the merged Admin UX Roadmap (PR #25). API resource naming articles does not create a public /articles route.

Only active and published content is returned. Public list endpoints support bounded pagination and allowlisted sort options. Draft/inactive records return 404 publicly and are excluded from sitemap.

## 5. Service request endpoint

- POST /service-requests
- Accept request fields defined in PRD.
- City and area are required.
- Exact address, description, image attachment, and preferred contact time are optional. Preferred contact means time only, not a preferred contact channel; the exact time representation remains open.
- Service ID is required for every submitted request. Generic/no-service requests are excluded from the Phase 1 PRD baseline. It must reference a service that is active and published at submission time.
- Backend validates and normalizes all input.
- Successful persistence creates status `new` and the initial status-history record atomically. Canonical statuses are `new`, `reviewing`, `contact_needed`, `in_progress`, `completed`, and `cancelled`; transition edges and reopening rules remain pending owner/client approval.
- Response may return a non-guessable tracking reference only if that feature is approved and implemented.

### Attachments
The API may accept multipart attachments directly or use a temporary upload flow. If temporary uploads are used, tokens must be random, short-lived, bound to the intended form flow, single-use, and cleaned up when abandoned. Validate actual file content, not only extension or client MIME. Customer attachments are private.

## 6. Admin endpoints

Protected by server-side admin authorization:
- GET /admin/dashboard
- GET /admin/service-requests
- GET /admin/service-requests/{id}
- PATCH /admin/service-requests/{id}/status
- GET /admin/service-requests/{id}/history
- CRUD endpoints for services/categories, portfolio, articles/categories, media, business settings, and redirects as approved.

Request list supports search by name/phone, filters by service/status/date, stable sorting, and bounded pagination. Mutations validate allowed state transitions and record actor/time/history.

## 7. Pagination and query rules

Use page/per_page or documented cursor pagination. Proposed default page size 10, maximum 100. Search and sort fields must be allowlisted. Never interpolate untrusted sort/filter values into SQL.

## 8. Error codes

Define stable codes for validation, authentication, authorization, not found, duplicate slug, invalid state transition, upload type/size/content errors, rate limit, conflict, and internal errors. Field errors should be actionable and in Persian at the UI layer.

## 9. Caching and revalidation

Public content can be cached according to freshness rules. Private requests, admin data, and session endpoints must not be publicly cached. If Next.js is selected, define a protected content-revalidation mechanism; validate webhook authentication and replay behavior.

## 10. API acceptance

Every endpoint has request/response schema, auth requirements, validation, status codes, error codes, pagination, rate limits, privacy classification, and tests. OpenAPI is validated in CI. API and frontend contracts are tested together.
