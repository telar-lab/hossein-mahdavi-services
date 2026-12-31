# API Contract and Communication Standards — HM-SERVICE-001

**Version:** 1.0.4 — complete Phase 1 HTTP contract inventory, aligned with OpenAPI 3.1  
**Status:** Contract baseline; all authorized Phase 1 HTTP operations are inventoried in OpenAPI 3.1 (62 unique operationIds across 52 paths). Backend implementation may proceed against this contract, subject to the separate runtime, security, privacy/legal and hosting gates in Issue #42.

## 1. Conventions

- Base path: /api/v1
- Transport: HTTPS in all non-local environments.
- Content: JSON by default. Multipart/form-data exists only for enabled admin/content-media upload operations; customer request-image uploads are excluded from Phase 1.
- Methods: GET, POST, PUT, PATCH, DELETE according to resource semantics.
- Use stable resource identifiers; never expose database primary keys as security tokens.
- Publish an OpenAPI 3.x document and keep it synchronized with implementation/tests.

## 2. Response shape

Success responses with a body (200/201):
- `success: true`
- `message`: optional human-readable message
- `data`: typed resource or operation result; required when a success body is returned
- `meta`: optional metadata; paginated collections use `meta.pagination` with `page`, `per_page`, `total`, and `last_page`

A 204 response has no body and is used only when the operation contract explicitly declares no representation (for example, a successful logout or detach action if selected by the final operation schema). Do not wrap a 204 response in JSON.

Error responses:
- `success: false`
- `message`: safe user-facing message
- `code`: stable machine-readable error code
- `errors`: optional field-keyed arrays of safe validation messages; omit when not applicable

Use the stable status/code mapping in Section 8. Do not expose stack traces, SQL details, storage paths, secrets or session values.

## 3. Authentication

Preferred integration is Laravel Sanctum SPA/session authentication. The machine-readable operations are now:
- `GET /api/v1/auth/csrf-cookie` (`bootstrapAdminCsrfCookie`): initialize framework-managed CSRF/session cookie context; no authentication; 204 with no body.
- `POST /api/v1/auth/admin/login` (`loginAdmin`): CSRF-protected login using `identifier` (email or phone) and `password`; generic 401 failure without account enumeration; successful login rotates the session and establishes the HttpOnly cookie session.
- `GET /api/v1/auth/me` (`getAdminSession`): read the minimal current admin identity from the authenticated session.
- `POST /api/v1/auth/logout` (`logoutAdmin`): CSRF-protected server-side session invalidation; 204 with no body.

The identity DTO contains only internal decimal-string `id`, `name`, `email` and the single Phase 1 `admin` role. No bearer token, session secret, password hash or privileged token is returned in JSON or stored in localStorage. Login accepts a generic identifier so the account may use its configured email or optional phone without exposing which value matched.

The cookie name, domain, SameSite, Secure, stateful-domain, CORS allowlist, trusted-proxy settings and exact origin topology remain dependent on verified local/staging/production host configuration. CSRF is required on login and logout. Numeric login thresholds, idle/absolute session expiry and recovery channel remain Production security gates; no provisional 12-character or five-failures-per-fifteen-minutes value is treated as approved.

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
- Exact address, description and preferred contact time are optional. Preferred contact is an optional Select and means time only, not a channel; its stable wire values are `morning`, `midday`, `afternoon`, respectively representing 08:00–12:00, 12:00–16:00 and 16:00–20:00 Asia/Tehran; persist the enum, not a booking datetime. Null means no preference and the choice is not a guaranteed appointment. Customer request-image attachments are excluded from Phase 1; no attachment fields or upload controls are accepted.
- Service ID is required for every submitted request. Generic/no-service requests are excluded from the Phase 1 PRD baseline. It must reference a service that is active and published at submission time.
- Backend validates and normalizes all input. `full_name`, `phone`, `city` and `area` are trimmed and limited to 255 characters to match the first physical schema; phone normalization is intentionally trim-only and does not assume a country-specific format. `address` and `description` are stored as text fields.
- Successful persistence creates status `new` and exactly one initial status-history record in the same database transaction; no success response is returned before commit, and failure to write history rolls back request creation. Every owner-approved status transition and exactly one immutable history event must also commit atomically; history-write failure rolls back the status change. Stale concurrent updates must not overwrite newer state: use a conditional update/version check or row lock and return a stable conflict when the expected current state/version no longer matches. Canonical statuses are `new`, `reviewing`, `contact_needed`, `in_progress`, `completed`, and `cancelled`; the owner-authorized Phase 1 transition graph is new→reviewing/cancelled; reviewing→contact_needed/in_progress/cancelled; contact_needed→reviewing/in_progress/cancelled; in_progress→contact_needed/completed/cancelled; completed/cancelled are terminal. Reopening is not allowed in Phase 1.
- Public request creation uses an `Idempotency-Key` header containing a random UUID per logical submission. The client reuses the same key on network retries. Scope uniqueness to the public request-create operation. Persist a SHA-256 hash of the random key and an HMAC-SHA-256 fingerprint of the canonical normalized, allowlisted payload using a server-side secret; store a fingerprint-key/canonicalization version. Never persist the raw key or HMAC secret, and never log the submitted payload or fingerprint. Generate and persist the request reference, request, key hash, payload fingerprint and exactly one initial history event atomically. For concurrent same-key submissions, the unique constraint selects one winner; the losing transaction must re-read the committed record and compare fingerprints rather than create a second request. Same key + same fingerprint replays the same accepted result/reference; same key + different fingerprint returns `409 IDEMPOTENCY_CONFLICT`. The key record currently follows the request record's approved retention: after an approved purge, no replay/duplicate-prevention guarantee is claimed. If protection must outlive request-data deletion, a minimal non-PII tombstone and its separate retention period require an explicit privacy/owner decision.
- Generate and persist a unique, cryptographically random non-guessable `request_reference` (at least 128 bits of entropy, encoded as a fixed 22-character Base58 string) for every accepted request, independent of the internal database primary key. This is required and the opaque reference is returned to the submitting customer in the accepted response, displayed on the success screen and included in the customer acceptance SMS so the customer can quote it when contacting the business. Do not provide a public lookup endpoint in Phase 1; the reference alone never authorizes access to request details. The reference alone must never grant access to request details.

### Attachments — conditional scope
Customer request-image uploads are **excluded from Phase 1** as the selected product/engineering baseline. The public request endpoint accepts no attachment fields; Phase 1 includes no request-attachment table, endpoint, media object, UI control, storage path or migration. No customer-request file type, count, per-file limit, total-body limit or transport is selected. Historical JPEG/PNG/WebP, 5 MB/image and three-image values are unapproved proposals only and must not be used as defaults, validation rules or client-facing commitments. Reintroduction is a future formal scope/phase change and requires verified reverse-proxy, PHP, total-body and private-storage evidence plus a separate reviewed contract for transport, decoded-content validation, random storage names, per-request authorization, retention, deletion and orphan cleanup. Admin content-media is a separate capability and does not imply customer request uploads.
## 6. Admin endpoints

All paths below are relative to the `/api/v1` base path; therefore the canonical request routes are `/api/v1/admin/service-requests`, `/api/v1/admin/service-requests/{id}`, `/api/v1/admin/service-requests/{id}/status`, and `/api/v1/admin/service-requests/{id}/history`. Public creation is the candidate `/api/v1/service-requests` and remains blocked until contract freeze.

Protected by server-side admin authorization:
- GET /admin/dashboard
- GET /admin/service-requests
- GET /admin/service-requests/{id}
- PATCH /admin/service-requests/{id}/status
- GET /admin/service-requests/{id}/history
- The candidate Phase 1 operations and canonical API paths are maintained in `PHASE-1-ADMIN-API-OPERATION-INVENTORY.md`; use that inventory rather than generic CRUD shorthand. Services, portfolio, articles, requests and settings have scoped resource operations. Category endpoints are lookup-only; media supports scoped content upload/attach/delivery; private request-attachment operations are excluded from Phase 1; any future reintroduction requires a formal scope/phase change and host/private-storage evidence. Redirects are created as a side effect of published slug changes and resolved publicly. No standalone category/media/redirect CRUD screen or broad management API is implied without an approved scope change.

Request list supports search by name/phone, filters by service/status/date, stable sorting, and bounded pagination. Mutations validate allowed state transitions and record actor/time/history. The optional `note` belongs only to a specific status-history event; it is not a general mutable `admin_notes` field. Freeform admin notes are excluded from the Phase 1 baseline; reintroduction requires formal owner-approved scope/data-model change.

### 6.1 Machine-readable admin request lifecycle slice — 2026-12-27

The following operations are now represented in `docs/06-api/openapi.yaml`:
- `GET /admin/service-requests`: private minimized list; search by name or normalized phone; filters `status`, `service_id`, `created_from` and `created_to`; allowlisted `sort_by` and `sort_direction`.
- `GET /admin/service-requests/{id}`: private request detail; excludes attachments and embedded history.
- `PATCH /admin/service-requests/{id}/status`: target `status` plus optional event-scoped `note`; requires CSRF and admin session.
- `GET /admin/service-requests/{id}/history`: separately paginated immutable history.

Internal unsigned BIGINT identifiers are serialized as decimal strings to avoid JavaScript precision loss. They are never public references or authorization credentials. List pagination defaults to page 1/per_page 10, with per_page bounded 1–100. Date filtering uses inclusive `created_from` and exclusive `created_to` UTC timestamps. Default ordering is `created_at desc, id desc`; supported primary sort fields are `created_at`, `full_name`, and `status`. Search never includes address or description.

The status graph is new→reviewing/cancelled; reviewing→contact_needed/in_progress/cancelled; contact_needed→reviewing/in_progress/cancelled; in_progress→contact_needed/completed/cancelled; completed/cancelled are terminal. The server validates and serializes each change, inserts exactly one immutable history event in the same transaction, and returns 409 when a transition is invalid or a concurrent state change makes the command stale. The history event stores `actor_type`, nullable `actor_user_id`, immutable non-PII `actor_label_snapshot`, optional event note and UTC timestamp.

Request list/detail/history responses are `Cache-Control: private, no-store`. This specification increment does not mean the Laravel endpoints, database transactions, policies, pagination or executable contract tests exist yet.

### 6.2 Admin dashboard

`GET /api/v1/admin/dashboard` (`getAdminDashboard`) returns a private/no-store operational snapshot with no query parameters:
- `summary.total_requests`: count of all non-deleted requests, regardless of status.
- `summary.new_requests`, `reviewing_requests`, `in_progress_requests`, `completed_requests`: counts for those exact canonical statuses.
- `recent_requests`: fixed maximum of ten newest request rows, using the minimized admin request-list DTO.
- `generated_at`: server-generated UTC timestamp for the snapshot.

Cancelled and contact-needed are not extra dashboard KPI cards; those requests remain visible through the Requests module. Zero counts and an empty recent list are valid. The dashboard must not expose address, description, attachment data or status-history notes. No charts, revenue, forecasts, percentage trends, caller-controlled recent limit or auto-refresh are in Phase 1. Counts and recent rows should use one consistent database snapshot where supported. This is a contract only; no dashboard query or UI is implemented.

## 7. Pagination and query rules

Use `page` and `per_page` pagination for Phase 1. Engineering default: `page=1`, `per_page=10`, minimum `1`, maximum `100`. Unknown or unsupported query keys return `422 INVALID_QUERY_PARAMETER`; invalid values for known pagination/filter fields return `422 VALIDATION_ERROR`. Use deterministic ordering with the selected sort field and unique `id` tie-breaker (default newest-first by `created_at`, then `id`). Search/filter/sort fields are allowlisted; never interpolate untrusted sort/filter values into SQL. Cursor pagination is not required for Phase 1 unless measured data volume justifies a later change.

## 8. Error codes

Use stable machine codes, independent of framework exception names. Initial catalogue: `MALFORMED_REQUEST` (400); `UNAUTHENTICATED` (401); `FORBIDDEN` (403); `NOT_FOUND` (404); `CONFLICT`, `DUPLICATE_SLUG`, `INVALID_STATUS_TRANSITION`, `IDEMPOTENCY_CONFLICT` (409); `UPLOAD_TOO_LARGE` (413); `UNSUPPORTED_MEDIA_TYPE` (415); `INVALID_QUERY_PARAMETER`, `VALIDATION_ERROR`, `INVALID_UPLOAD_CONTENT` (422); `RATE_LIMITED` (429); `INTERNAL_ERROR` (500); `SERVICE_UNAVAILABLE` (503). `INVALID_QUERY_PARAMETER` is reserved for unknown/unsupported query keys; `VALIDATION_ERROR` covers invalid values for recognized parameters and invalid request fields. `MALFORMED_REQUEST` covers malformed JSON or structurally unreadable request bodies. Upload-specific codes apply only when the relevant upload operation and policy are approved. Map endpoint-specific status behavior in OpenAPI. Field errors should be actionable; Persian presentation belongs in the UI layer.

## 9. Caching and revalidation

Public content can be cached according to freshness rules. Private requests, admin data, and session endpoints must not be publicly cached. If Next.js is selected, define a protected content-revalidation mechanism; validate webhook authentication and replay behavior.

## 10. API acceptance

Every endpoint has request/response schema, auth requirements, validation, status codes, error codes, pagination, rate limits, privacy classification, and tests. Shared envelope/error/query acceptance cases are defined as API-001–010 in `PHASE-1-CONTRACT-TEST-MATRIX.md`; endpoint-specific cases remain linked from the operation inventory. OpenAPI must be validated in CI. API and frontend contracts are tested together.

## 11. Operation inventory authority

The UX-reconciled `PHASE-1-ADMIN-API-OPERATION-INVENTORY.md` is the detailed candidate operation source for Phase 1. It supersedes broad references to generic CRUD in this document where those references could imply standalone category, media-library or redirect administration. Operation IDs and test references remain proposals until OpenAPI 3.1 and executable contract tests are completed. This clarification does not authorize implementation or change approved scope.


## 12. Transactional notifications and SMS

The Phase 1 notification subsystem is provider-neutral; SMS is the first channel. Business workflows emit stable domain events, a transactional outbox stores notification intents in the same transaction as the originating request/status mutation, and a background worker sends approved templates through a server-side provider adapter. SMS provider failure never rolls back request acceptance or status changes.

### Admin notification operations (candidate contracts)

Canonical paths are under `/api/v1`:
- GET `/admin/notifications` and GET `/admin/notifications/{id}`: bounded, filtered delivery history and sanitized attempt detail; destinations masked by default.
- GET/PATCH `/admin/notification-settings`: read provider health and safe settings; update only allowlisted non-secret event/template configuration. Provider credentials remain server-side secrets and are never accepted or returned by this API.
- POST `/admin/notification-settings/test-connection`: read-only provider connectivity/line check; sends no message.
- GET `/admin/notification-templates`: read canonical event/template versions and provider approval/mapping metadata.
- GET/POST `/admin/notification-recipients`, POST `/admin/notification-recipients/{id}/verify`, PATCH `/admin/notification-recipients/{id}`: list masked internal recipients, create pending verification, verify, enable/disable and allowlist internal alerts.
- POST `/admin/notifications/test`: send one approved template only to a verified administrator-controlled recipient.
- POST `/admin/notifications/{id}/retry`: retry only eligible failures/uncertain states after authorization and confirmation; record actor/reason.
- POST `/admin/notifications/{id}/resend`: distinct new audited send action, including a previously delivered message only after explicit confirmation and reason.
- Selected-provider delivery-status polling: no public provider callback route is assumed. Use scheduled authenticated polling of the selected provider's message/pack reports where supported; internal worker only, not a public API endpoint.

These routes are specified in the scoped `openapi.yaml`; the remaining Phase 1 API operations are still tracked in the operation inventory and coverage matrix and are not represented as complete. Cookie-session transport is documented generically; concrete cookie name/domain/SameSite settings remain host/origin gated. All cookie-authenticated mutations require CSRF protection. SMS.ir is a preferred first integration candidate because Otragh has a documented reference integration; it is not selected for Dama Gostar. Validate the client's own account, sender line, plan, sandbox and owner approval before any adapter implementation or activation. There is no public notification-history or reference-only lookup endpoint in Phase 1.

### Notification invariants

- Customer events: request accepted, contact needed, in progress, completed and cancelled; internal reviewing, no-op, invalid transition and uncommitted transaction do not send customer SMS.
- Internal new-request alerts are disabled until provider activation and staff-recipient verification.
- Marketing, bulk campaigns and promotional messages are excluded. Marketing permission must never be inferred from a service-request phone number.
- Store only minimized notification metadata and protected recipient/payload references; never log message bodies, full phone numbers, provider tokens, raw webhook secrets or customer request payloads.
- Provider acknowledgement maps to submitted, not delivered; delivery reports are authenticated, polled and deduplicated.
- Use bounded retries, a global pause switch and safe reconciliation after ambiguous provider timeouts. Manual resend of a delivered message is a distinct audited action.
- The opaque request reference may be included in the acceptance SMS and success screen, but is not authorization and cannot retrieve request details by itself.
- SMS is an alerting channel. The admin inbox and committed database state remain authoritative; SMS outage must not block request submission.


## 13. Machine-readable contract status

OpenAPI 3.1.0 at `openapi.yaml` now represents 62 unique operationIds across 52 paths: public request intake, public services/portfolio/articles/settings, admin request lifecycle, browser session/authentication, dashboard, admin service/portfolio/article/settings CRUD and lifecycle, portfolio gallery relations, shared content-media upload and transactional notification administration. It is validated by pinned `openapi-spec-validator` and structural tests in Documentation Quality CI. Redirect resolution is a Next.js server-layer behavior, provider status polling is an internal worker, and public media delivery uses a host-gated server/CDN route rather than a public storage URL. Customer request attachments, public reference lookup, media-library CRUD and manual redirect CRUD are excluded. This completes the authorized Phase 1 HTTP API contract inventory; it does not mean endpoints, database transactions, sanitizer, storage, browser UI or production configuration are implemented. Runtime and evidence gates remain.


## 14. Full Phase 1 HTTP contract reconciliation — 2026-12-27

The machine-readable contract is version 0.2.0 and includes all authorized Phase 1 HTTP operations. Content resource semantics are:
- Services: draft/published/archived lifecycle; operational is_active is independent; only active + published is public and selectable for new requests.
- Portfolio: real owner-approved projects only; optional related service/date; gallery relation metadata is separate from the shared media file; publication validation requires summary/description and normally a featured image unless a text-only exception is explicitly approved.
- Articles: one optional category per article under the current DB model; no junction table, author accounts, tags, comments, canonical override or social auto-posting. Publication requires approved title/slug/summary/content.
- Settings: typed allowlist for identity, verified contact methods, explicit address visibility, confirmed service areas, structured weekly hours, official social links and site SEO defaults. Public DTOs omit private address and unverified/disabled contacts. No credential/secret fields.
- Rich text: semantic allowlist only (headings, paragraphs, ordered/unordered lists, safe links, blockquotes, tables where supported and approved content media). No scripts, inline event handlers, unsafe iframes, arbitrary embeds or untrusted HTML. Sanitization must occur server-side and at safe rendering boundaries; this contract does not claim sanitizer code exists.
- Media: admin upload is for shared content media only, private by default, random storage name, safe metadata only. File allowlist, byte/dimension/body limits, processing and cleanup remain gated by approved media policy and actual host/proxy/PHP limits. No request attachments.
- Redirects: published slug changes atomically persist old-path redirect records with the resource update; reject collisions/self-loops/cycles; revalidate after commit. Resolution is in Next.js. No manual redirect CRUD.

List endpoints use page (default 1), per_page (default 10, 1–100), trimmed title/slug search and resource-allowlisted sorting/filtering. Unknown keys return 422 INVALID_QUERY_PARAMETER; invalid known values return 422 VALIDATION_ERROR. IDs in administrator DTOs are decimal strings; public DTOs do not expose internal IDs. Body-bearing success uses the shared typed envelope; 204 responses have no body. All admin mutations require session + CSRF and private responses are no-store.

Complete machine-readable path coverage is a documentation/schema achievement. Required runtime evidence includes actual authorization/query tests, publication/slug transaction tests, sanitizer security tests, media content inspection and private/public eligibility tests, settings privacy/cache tests, and browser behavior against the real host topology.


## 15. Content list query allowlists — 2026-12-27

All paginated content lists use page (default 1), per_page (default 10, minimum 1, maximum 100), trimmed title/slug-only search and resource-specific sorting. They use deterministic tie-breaking with the internal ID as a final stable order key. Search never scans rich-text bodies.

- Service lists: sort_by is display_order, title or updated_at. Admin-only filters include lifecycle status, is_active and category_id.
- Portfolio lists: sort_by is display_order, project_date, title or updated_at. Admin filters may include lifecycle status and service_id.
- Article lists: sort_by is published_at, title or updated_at. Filters include one category_id and published_from/published_to date bounds.
- Category lookups are unpaginated, bounded lookup responses with no query parameters; public service categories are those referenced by public active/published services, and public article categories are those referenced by published articles.
- Unknown query keys or sort fields return 422 INVALID_QUERY_PARAMETER; invalid values for recognized parameters return 422 VALIDATION_ERROR. Never interpolate untrusted query input into SQL.

Business opening hours are expressed in Asia/Tehran; the typed AdminSettings and PublicSettings DTOs expose opening_hours_timezone as the constant Asia/Tehran. Public opening hours and social links use typed DTOs rather than generic objects. Admin media DTO visibility may report private/public state, but upload returns a distinct StagedAdminMedia schema with visibility=private; the client cannot set visibility.


## Revision-bound article publication approvals — Issue #108

The `articles` row stores a canonical `content_revision_hash` and separate current technical/editorial approval revision hashes with actor/timestamp references. Any material edit changes the content hash; approvals remain tied to the old hash and no longer authorize public visibility. Published articles are returned to Draft on a material edit.

The append-only `article_publication_reviews` table records technical/editorial decisions, reviewer identity, qualification statement (technical only), exact revision hash, outcome, notes and timestamps. Separate user-ID allowlists are empty by default and must only be configured after owner approval of the qualification/authority policy. Public list/detail/category queries require both approval hashes to equal the current content hash. See `docs/01-product/ARTICLE-PUBLICATION-REVIEW-GATE-2026-12-31.md`.


### Public article API release switch

The backend public article endpoints have a separate `PUBLIC_ARTICLES_ENABLED=false` kill switch by default. When disabled, article list and category endpoints return empty data and article detail returns 404, even if approval hashes are present. When enabled, the server still requires both technical and editorial approval hashes to match the current revision. This backend switch is separate from the frontend-wide `PUBLIC_CMS_CONTENT_ENABLED` flag.


See `SLUG-REDIRECT-LIFECYCLE.md` for the one-hop, resource-scoped redirect rules, atomic rename transaction, collision/reuse behavior and regression matrix.


### Redirect resolution

Service, Article and Portfolio slug changes use a resource-scoped one-hop redirect to a stable target ID. The rename and redirect record are committed atomically. Current slugs take precedence; old slugs redirect only when the target is publicly eligible. Reusing the same resource's old slug removes its obsolete alias; a slug reserved by another resource's redirect returns `409 SLUG_REDIRECT_CONFLICT`. See `SLUG-REDIRECT-LIFECYCLE.md`.
