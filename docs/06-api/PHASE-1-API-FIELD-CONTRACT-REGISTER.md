# Phase 1 API Field-Level Contract Register

**Version:** 0.3.1 — scoped OpenAPI and owner-delegated request/notification alignment  
**Status:** Engineering field-contract baseline; scoped OpenAPI 3.1 covers request intake and notifications; remaining Phase 1 resource schemas and runtime implementation gates remain open  
**Date:** 2026-12-24  
**Project:** HM-SERVICE-001 — Dama Gostar  
**Parent:** Issue #42  
**Tracking:** Issue #53; based on PR #43 contract branch head `acf63ae91afed299b08b7caea6aed92278a2b8c9`

## 1. Purpose and authority

This register translates the current Phase 1 product, database, API, security, and Admin UX documents into field-level API boundaries. The request-intake and notification subset is represented in `openapi.yaml`; remaining resource schemas are still being reconciled.

Authority order:
1. Approved Phase 1 scope and PRD baseline.
2. Approved ADR-0001 architecture.
3. Database/API/security contracts, when consistent with product scope.
4. Admin UX specifications as interaction requirements, not authority to expand data or product policy.
5. This register, which records reconciliations and gaps but does not approve client-dependent policy.

A field listed as *candidate* is not a frozen wire contract. Where the source documents do not define a type, length, format, or requiredness, this register says so rather than inventing one.

## 2. Shared API rules

| Concern | Current contract baseline | State |
|---|---|---|
| API root | `/api/v1` | Established |
| Transport | HTTPS outside local development | Established |
| Resource representation | JSON; multipart only for operations with uploads | Upload transport still host-gated |
| Success envelope | Body-bearing 200/201: `success: true`, optional `message`, required typed `data`, optional `meta`; paginated lists use `meta.pagination` | Technical response convention; endpoint schemas remain to be authored |
| 204 response | No response body; use only for an operation whose contract explicitly has no representation | Technical response convention |
| Error envelope | `success: false`, safe `message`, stable machine `code`, optional field-keyed `errors` arrays | Technical response convention; endpoint-specific mapping remains to be authored; see API-001–010 |
| Pagination | `page` default 1; `per_page` default 10, minimum 1, maximum 100; deterministic order with unique tie-breaker; paginated responses use `meta.pagination.{page,per_page,total,last_page}` | Engineering response convention; endpoint schemas remain to be authored |
| Search/filter/sort | Server-side; per-endpoint allowlists; reject unknown keys | Allowlist values still to be enumerated per operation |
| Authentication | Laravel Sanctum SPA/session; secure HttpOnly cookie; CSRF for state-changing browser requests | Origin/cookie topology host-gated |
| Private responses | Admin, request, auth, and private-media responses use `Cache-Control: private, no-store` | Required security invariant |
| Public responses | Only active/published content and explicitly public settings/media | Established |
| Idempotency | Public request creation requires UUID `Idempotency-Key`; store SHA-256 hash of random key plus versioned HMAC-SHA-256 fingerprint of canonical normalized allowlisted payload using server-side secret; same key/same fingerprint replays; different payload returns 409 | Technical proposal; never store/log raw key, HMAC secret, fingerprint or request body; retain matching verification key for record lifetime; post-purge protection requires separately approved tombstone policy |
| Versioning | Breaking changes require an API version strategy; Phase 1 root remains `/api/v1` | ADR/API policy |

### 2.1 Common error catalogue (candidate)

| Code | HTTP | Meaning |
|---|---:|---|
| `MALFORMED_REQUEST` | 400 | Malformed JSON or structurally unreadable request body |
| `UNAUTHENTICATED` | 401 | Valid admin session required |
| `FORBIDDEN` | 403 | Authenticated actor cannot perform operation |
| `NOT_FOUND` | 404 | Resource unavailable without leaking private existence |
| `CONFLICT` | 409 | Resource/state conflict |
| `DUPLICATE_SLUG` | 409 | Slug already reserved |
| `INVALID_STATUS_TRANSITION` | 409 | Transition not permitted by approved state graph |
| `IDEMPOTENCY_CONFLICT` | 409 | Idempotency key reused with a different normalized payload |
| `UPLOAD_TOO_LARGE` | 413 | Request or file exceeds final approved limit |
| `UNSUPPORTED_MEDIA_TYPE` | 415 | Unsupported request/file media type |
| `INVALID_QUERY_PARAMETER` | 422 | Unknown or unsupported query key |
| `VALIDATION_ERROR` | 422 | Invalid value for a recognized field/query parameter or business validation failed |
| `INVALID_UPLOAD_CONTENT` | 422 | File signature/decoded content invalid |
| `RATE_LIMITED` | 429 | Named rate-limit bucket exceeded |
| `INTERNAL_ERROR` | 500 | Safe generic internal failure |
| `SERVICE_UNAVAILABLE` | 503 | Temporary service unavailability |

The final OpenAPI must map these per operation and define which response codes have an envelope, an empty body, or a retry hint. `INVALID_QUERY_PARAMETER` is for unknown/unsupported query keys; `VALIDATION_ERROR` is for invalid values of recognized parameters or request fields. `MALFORMED_REQUEST` is reserved for malformed/unreadable request bodies. Framework exception names and internal diagnostics must never be exposed.

## 3. Public service request

### 3.1 Create payload — candidate field allowlist

| Field | Type / requiredness | Visibility | Contract notes |
|---|---|---|---|
| `full_name` | string; required | Private customer data | Exact max length and normalization rules must be frozen from validation policy |
| `phone` | string; required | Private customer data | Server normalizes before persistence/search; exact canonical format/length must be specified |
| `service_id` | stable service identifier; required | Private request relation | Must reference a service active and published at submission time; generic/no-service request is excluded |
| `city` | string; required | Private request data | Exact max length and accepted-value policy not yet specified |
| `area` | string; required | Private request data | Exact max length and accepted-value policy not yet specified |
| `address` | string; optional | Highly private | Never public or included in list/dashboard DTOs |
| `description` | string; optional | Private customer content | Untrusted text; exact length and sanitization/encoding policy required |
| `preferred_contact_time` | nullable enum for fixed callback window | Private customer data | Owner-authorized stable wire enum: `morning` (08:00–12:00), `midday` (12:00–16:00), `afternoon` (16:00–20:00) Asia/Tehran; null means no preference; not an appointment |
| Customer request attachments | Excluded from Phase 1 | Not present in request DTO | No attachment field, table, endpoint, relation, storage object or UI control. Any future reintroduction requires a formal phase/scope change and separate security/host contract. |
| `Idempotency-Key` | UUID header; required | Operational metadata | Same logical submission reuses same key; persist only its hash |

No customer account, customer email, payment, appointment, technician, invoice, device, campaign-source, or customer-entered status field is part of this payload.

### 3.2 Admin request list DTO — frozen OpenAPI slice

The first machine-readable admin-request slice uses this explicit allowlist:
- `id`: internal unsigned BIGINT serialized as a decimal string to preserve JavaScript integer precision; never a public reference or authorization credential.
- `request_reference`: unique 22-character Base58 CSPRNG reference encoding at least 128 bits; independent of `id`; shown only to the submitting customer and authorized admin. No public lookup endpoint exists.
- `full_name`, `phone`: normalized phone is private and admin-only.
- `service_id`, `service_title`: stable relation identifier and safe historical display label.
- `city`, `area`, `created_at`, `status`.

List responses exclude exact address, description, status-history notes and all attachment data. Search is limited to name and normalized phone. The query contract is now fixed as:
- `page` (default 1) and `per_page` (default 10, range 1–100).
- `search` (name or normalized phone only).
- `status` (one canonical request status) and `service_id` (internal decimal-string identifier).
- `created_from` (inclusive UTC RFC 3339 timestamp) and `created_to` (exclusive UTC RFC 3339 timestamp).
- `sort_by` allowlist: `created_at`, `full_name`, `status`; `sort_direction`: `asc` or `desc`.
- Default ordering: `created_at desc, id desc`; the unique `id` tie-breaker is always appended to keep pagination deterministic.

Unknown query keys or unsupported sort/filter values return `422 INVALID_QUERY_PARAMETER`; invalid values for recognized parameters return `422 VALIDATION_ERROR`. Numeric thresholds for rate limiting remain a separate security/abuse gate.

### 3.3 Admin request detail DTO — frozen OpenAPI slice

The detail response contains the authorized list fields plus nullable `address`, nullable `description`, and nullable `preferred_contact_time` (`morning`, `midday`, `afternoon`). It contains no `attachments[]` or `status_history[]`: history is separately paginated so detail responses remain bounded. Customer request attachments are excluded from Phase 1.

Access requires an authenticated admin session and per-request authorization. List, detail, status mutation and history responses use `Cache-Control: private, no-store`.

### 3.4 Status change and history

The status mutation is `PATCH /api/v1/admin/service-requests/{id}/status`:
- `status`: one of `new`, `reviewing`, `contact_needed`, `in_progress`, `completed`, `cancelled`.
- `note`: optional nullable note scoped to this one status-change event only.
- The server serializes transitions using a row lock or conditional state update, validates against the owner-authorized graph, and inserts exactly one immutable history event in the same transaction. A history-write failure rolls back the state change. A stale concurrent operation cannot overwrite a newer state; it receives HTTP 409 with `INVALID_STATUS_TRANSITION` or `CONFLICT` as applicable.

The owner-authorized Phase 1 graph is new→reviewing/cancelled; reviewing→contact_needed/in_progress/cancelled; contact_needed→reviewing/in_progress/cancelled; in_progress→contact_needed/completed/cancelled. completed/cancelled are terminal; no reopen in Phase 1. The server rejects all other transitions.

History is exposed through `GET /api/v1/admin/service-requests/{id}/history`, paginated newest-first with deterministic `created_at desc, id desc` ordering. History event fields:
- `id`: internal unsigned BIGINT serialized as a decimal string.
- `old_status`: nullable for the initial event.
- `new_status`.
- `actor_type`: `system` or `admin`; initial event uses `system`. `actor_user_id`: nullable admin FK with `SET NULL`; `actor_label_snapshot`: immutable non-PII role label.
- `note`: nullable, event-scoped, append-only, never customer-visible.
- `created_at`: server-generated UTC timestamp.

Request creation plus exactly one initial `new` history event is one transaction. Each approved status transition plus exactly one immutable history event is one transaction; history-write failure rolls back the state change. Stale concurrent status writes must not overwrite newer state. No update/delete history endpoint. Any correction, if ever required, is a separately audited compensating event, not an edit to prior history.

## 4. Services

### 4.1 Admin write/read fields

| Field | Type / requiredness | Notes |
|---|---|---|
| `id` | stable identifier | Server-generated |
| `title` | string; required to save/publish | Exact max length pending |
| `slug` | string; required to save/publish | Unique, URL-safe; normalization rules must be defined |
| `category_id` | nullable identifier | Optional; select existing active category |
| `summary` | nullable string for draft; required for public publish | UX says summary required to publish |
| `description` | string; required | Full service content; rich-text format/sanitization contract required |
| `featured_media_id` | nullable identifier | Optional by default; only approved real media |
| `status` | `draft` / `published` / `archived` | New service defaults to draft |
| `is_active` | boolean | Independent from publication; new draft defaults inactive |
| `display_order` | non-negative integer candidate | Exact ordering behavior to freeze |
| `seo_title` | nullable string | Fallback to title |
| `seo_description` | nullable string | Fallback to summary |
| `published_at` | nullable timestamp | Server-controlled on publication |
| `created_at`, `updated_at` | timestamps | Server-generated |

Only `status=published` AND `is_active=true` is public and selectable for new requests. Deactivation/archive must preserve historical request references. Publish/unpublish/archive/activation are distinct actions; do not conflate them.

### 4.2 Public service DTO

Allowlist: stable public slug, title, summary, description, approved public category representation, approved featured-media representation, display order if needed by public ordering, SEO title/description, and publication metadata only where the public UX requires it. Never return draft/inactive/archive state or internal audit/uploader/storage fields.

Service category management is not a standalone Phase 1 admin CRUD screen. Category lookup may be provided for the existing selector. Category field schema and public category fields require exact UX/content-source reconciliation.

## 5. Portfolio

### 5.1 Admin fields

- `id`, `title` (required), `slug` (required/unique), `summary` (optional draft; required for publication), `description` (required for publication).
- `service_id` (nullable; optional relation).
- `project_date` (nullable; only verified/approved).
- `featured_media_id` (nullable for draft; normally required for publication unless owner approves text-only exception).
- `status`: draft/published/archived.
- `display_order`, `seo_title`, `seo_description`, timestamps.
- `images[]`: media reference plus informative `alt_text`, optional `caption`, and `display_order`.

Only real work and approved media may be published. Never seed fabricated projects or infer customer, location, date, warranty, or result claims. Gallery attach/detach/reorder operations are related media relations, not a standalone media library product. Detaching a relation does not purge a shared media file.

### 5.2 Public portfolio DTO

Only published, approved project content and approved public media. Include title, slug, summary, description, optional related public service, approved project date, featured image and ordered gallery metadata with accurate alt text/caption. Do not expose draft state, internal identifiers unless required, uploader details, private media paths, or unapproved customer/location details.

## 6. Articles / Blog

### 6.1 Admin fields

- `id`, `title` (required), `slug` (required/unique), `summary` (optional draft; required to publish), `content` (required for publication; safe rich text/approved structured format).
- `category_id`: nullable single category identifier under the current database design.
- `featured_media_id`: nullable; approved real media.
- `status`: draft/published/archived.
- `seo_title`, `seo_description`, `published_at`, timestamps.

**Category cardinality reconciliation:** The Admin Blog UX describes multi-select only if supported by the data model. Current Phase 1 DB has one nullable `category_id` and no article-category junction table. Therefore the current contract is one optional category per article. Multi-category requires an explicit DB/API decision and migration; do not build multi-select or return category arrays as if many-to-many exists.

No author profile, tags, comments, canonical override, newsletter, paid content, auto-posting, or AI publishing fields are included.

### 6.2 Public article DTO

Only published article title, slug, summary, safe content representation, optional approved category, approved featured media and alt text, SEO title/description, and publication timestamp. Never expose drafts, author account internals, private media/storage fields, or editorial-only notes. Public browser routes remain `/blog` and `/blog/{slug}`; API resource remains `/api/v1/articles`.

## 7. Business settings

Settings are a typed allowlist, not a pass-through settings blob.

### 7.1 Admin settings candidate fields
- Business/display name (required before shared identity is published).
- Short factual description (optional, owner-approved).
- Logo media reference (optional until supplied).
- Primary phone and optional additional verified contact numbers.
- WhatsApp number and explicit enabled/disabled state; do not assume it equals primary phone.
- Optional monitored business email.
- Address fields and explicit public-visibility control.
- Confirmed service areas.
- Confirmed opening hours and timezone.
- Approved social/contact links.
- Site title, factual default meta description and optional approved Open Graph media reference.

Exact structured representation, field lengths, per-field approval metadata and update semantics remain to be defined from the settings UX and DB implementation plan.

### 7.2 Public settings DTO
Only verified, explicitly public values:
- Public business/display name and approved short description.
- Verified phone/WhatsApp/email only when enabled and approved for display.
- Address only when the explicit visibility setting is public.
- Confirmed service areas and business hours.
- Approved logo/social links/site SEO defaults.

Never return private address, hidden contact methods, internal notes, credentials, operational settings, or unapproved coordinates. Hiding an address must remove it from HTML, structured data, public API and cache after revalidation.

## 8. Media and private attachments

The media record and its attachment relation are distinct entities.

### 8.1 Safe metadata candidate
- Opaque `id`/reference.
- Original display filename only if safe to disclose.
- Validated MIME type, file size, and upload timestamp.
- Visibility classification (public/private) where relevant to admin operations.
- Alt text/caption belong to the content-media relation where context-specific.

Never expose disk, filesystem path, stored filename, server location, internal uploader identifiers, or a private URL. Private delivery must authorize the administrator against the owning request on every read and use private/no-store caching.

### 8.2 Lifecycle and transport gates
- Customer request-image uploads are excluded from Phase 1; do not create request attachment fields, relation/table, endpoint or storage path. Any future reintroduction requires a formal phase/scope change and verified host/private-storage evidence.
- Historical JPEG/PNG/WebP, 5 MB per file and maximum 3 files are unapproved proposals only; they are not defaults, validation rules or client-facing commitments.
- No request-image transport is preferred or selected. After an explicit owner-approved scope change and verified host/proxy/PHP/total-body/private-storage evidence, define a separate reviewed transport, validation, authorization and cleanup contract.
- A temporary-upload token is not assumed; if later selected, define a separate short-lived, random, single-use token contract and cleanup behavior.
- Public content media can be served publicly only after approval/publication. Customer request attachments do not exist in Phase 1; any future capability must be private by default and separately contracted.
- Detach is not physical delete. Physical purge requires approved retention, zero remaining references, backup-expiry/legal-hold checks, and auditable cleanup.

No standalone media-management screen is established in the current Admin UX scope.

## 9. Redirects

Redirects are supporting behavior for published slug changes, not a standalone Phase 1 admin screen.

Candidate fields: `source_path`, `destination_path`, `status_code` (301/302), `is_active`, timestamps. Require normalized safe paths, collision checks, no self-redirect, loop/chain prevention, and atomic creation when a published slug changes. Exact redirect API exposure remains unspecified; current inventory places resolution in the Next.js server/route layer rather than creating a separate CRUD surface.

## 10. Explicit contradiction resolutions

| Topic | Conflicting source | Current resolution |
|---|---|---|
| General admin notes | Older Requests wireframe says DB baseline has `admin_notes`; current DB Design/API/contract reconciliation excludes it | No general `admin_notes` field or CRUD/API response. Keep only optional event-scoped status-history note. This remains the contract baseline unless a formal approved scope/data-model change supersedes it |
| Article categories | Blog UX allows multi-select only if DB supports it; current DB has nullable single `category_id` and no junction table | One optional category per article; no multi-select/junction table in Phase 1 |
| Categories/media/redirects | UX navigation has no standalone CRUD routes | Embedded category lookup and media attach/detach only; redirects are supporting slug behavior |
| Request vs later operations | Future capability matrix names CRM/customer/work-order/appointment concepts | Request remains distinct; do not add customer, technician, scheduling, work-order, invoice/payment, inventory or expense fields |
| Request reference | `request_reference` is the canonical domain/API term for a non-guessable reference, distinct from internal ID; physical DB column name remains subject to schema freeze | Return the 22-character Base58 reference to the submitting customer in accepted response/success screen/receipt SMS; no public lookup endpoint; reference alone is never authorization |

## 11. Contract-test traceability

| Field group / behavior | Existing test IDs |
|---|---|
| Request required/optional fields and service eligibility | REQ-001–010 |
| Request idempotency and transaction atomicity | REQ-009–014 |
| Upload content, limits, cleanup, private access/cache | MED-001–009 |
| Status values, transitions, history immutability | ST-001–008 |
| Admin auth/session/CSRF/private headers | AUTH-001–008 |
| Public content visibility, pagination, query allowlists, errors | PUB-001–009 |
| Service publication/activation/history | SVC-001–008 |
| Portfolio publication/media/slug behavior | PORT-001–007 |
| Article content/category/publication | ART-001–008 (verify exact IDs and full matrix coverage before OpenAPI) |
| Settings public allowlist/address visibility | SET-001–005 (verify exact IDs and full matrix coverage before OpenAPI) |
| Redirect lifecycle | RED-001–004 (verify exact IDs and full matrix coverage before OpenAPI) |
| Operational retention, backup, recovery, logs | OPS-001–006 |

A matrix row is a written acceptance scenario, not an executed test. Before OpenAPI freeze, verify all IDs and add tests for any field-level rule without coverage.

## 12. Decisions and evidence still required

| Gate | Owner / evidence | Impact |
|---|---|---|
| Status transition graph, terminal/reopen policy | Owner delegation — resolved | Implement the allowlisted graph; completed/cancelled terminal; no reopen. Persian labels are presentation copy. |
| Preferred contact time | Owner delegation — resolved stable enum: `morning`, `midday`, `afternoon` for 08:00–12:00, 12:00–16:00, 16:00–20:00 Asia/Tehran | Request DTO, DB enum, form/API validation; null means no preference and is not an appointment |
| Customer request-image uploads | Owner delegation — resolved exclusion from Phase 1 | No request attachment field, endpoint, relation, storage object, UI control or migration. Admin/content-media remains separate and host-gated. |
| Total body limit and direct multipart feasibility | Purchased host/proxy/PHP evidence | Upload request schema and implementation |
| Request/attachment retention, deletion/anonymization, backup expiry/legal hold | Project owner/client approval | DB lifecycle, cleanup, privacy and idempotency lifetime |
| Tracking-reference customer disclosure | Owner delegation — resolved: accepted response/success screen/receipt SMS; no public lookup endpoint | Public create response; reference alone is not authorization |
| Sanctum origin, CSRF, CORS, cookies, trusted proxy, session expiry | Exact domain/host evidence plus security decision | Auth OpenAPI and runtime configuration |
| Numeric rate limits and recovery channel | Security review and verified monitored channel | 429 contract and admin recovery |
| Public settings field representation and approval state | Reconcile settings wireframe/DB fields | Public/admin settings schemas |
| Rich-text format and sanitizer allowlist | Security/UX technical decision | Service/article content schemas |
| Exact field lengths and normalization | Product validation policy / implementation contract | OpenAPI string constraints and tests |
| Backup RPO/RTO, log retention, incident responsibility | Owner + purchased host evidence | Production readiness, not a Phase 1 API endpoint |

## 13. Phase boundary and future compatibility

This contract intentionally keeps Phase 1 bounded. It preserves additive evolution through stable identifiers, immutable request history, historical service references, separation of media file and attachment, centralized authorization, typed public settings, and versioned API DTOs.

It does not implement or pre-create speculative CRM, customer accounts, technicians, appointments, work orders, invoices/payments, products/inventory, expenses, marketing campaigns, arbitrary third-party integrations, mobile app, AI automation, multi-tenancy, or a general event-bus platform. The bounded transactional outbox/SMS capability is in Phase 1. Future capabilities must be introduced only through an approved phase/change record and their own lifecycle, privacy, ownership, migration, API and test contracts.

## 14. Validation record

- Source documents reviewed: PRD baseline, Database Design, FK/Delete Matrix, API Contract, Authentication/Security, Admin UX Specification, Admin UX Roadmap, Requests/Services/Portfolio/Blog/Settings/Dashboard wireframes, Admin API Operation Inventory, Contract Test Matrix, Future Capability Compatibility Matrix.
- Field-level reconciliation authored: 2026-12-14.
- Historical status as of 2026-12-14: OpenAPI file and executable tests had not been created or validated.
- Superseding status as of 2026-12-27: scoped OpenAPI 3.1 request/notification contract exists at `openapi.yaml`; 36 Python tests and OpenAPI structural validation passed on PR #85 exact head 2e3854f893ce6c5a24e1323f263ee1669fb99e5a (run #845). See current handoff for latest continuity head evidence.
- Runtime endpoint tests, backend, migrations, auth, request persistence, queues/workers, private media and deployment remain unimplemented.


## 15. Media and redirect operation coverage supplement — 2026-12-14

Issue #55 / PR #56 adds a candidate shared content-media upload operation because `featured_media_id` and settings media references otherwise have no complete acquisition path in the operation inventory.

- Candidate `adminMediaUpload`: POST `/api/v1/admin/media`, authenticated admin session + CSRF; multipart upload for shared content media only; returns opaque media id and safe metadata only.
- Content media remains private until attached to a compatible service, portfolio, article or settings field and made eligible through approved publication state. The current DB model has no persisted purpose/staging-state column; staged means private with no content-media relation.
- Request attachments are excluded from Phase 1 and must remain separate from admin content media. Any future reintroduction is a formal phase/scope change with a separate contract; it may not reuse the admin content-media endpoint.
- Public delivery must be relation/publication-aware; no draft, staged or private request file is exposed. Private request reads require per-request authorization and private/no-store caching.
- Redirect records are created atomically as a side effect of a published resource slug change; public resolution remains a Next.js server-layer concern unless a later architecture decision requires otherwise.
- Candidate test additions MED-014–024 and RED-005–008 are in the contract test matrix. They are test-design identifiers, not executable tests.

No media purpose, MIME allowlist, file limit, retention period, cleanup schedule, public URL strategy, or hosting capability is approved by this supplement. The detailed operation/lifecycle proposal is in `PHASE-1-MEDIA-AND-REDIRECT-OPERATION-COVERAGE.md`.

## 16. Operation-to-test traceability — 2026-12-24

The candidate API operation set and its stable operation IDs are maintained in `PHASE-1-ADMIN-API-OPERATION-INVENTORY.md`. Each operation row now references acceptance IDs in `PHASE-1-CONTRACT-TEST-MATRIX.md`, including:
- Requests/dashboard/history: ADM-REQ-001/002, DASH-001, ST-009.
- Services: SVC-009–018.
- Portfolio and gallery relations: PORT-008–017.
- Articles and category lookup: ART-009–016.
- Settings: SET-006–011 (public settings remain SET-001–005).
- Public category listings: PUB-010/011.
- Media and redirects: MED-014–024, RED-005–008.

The mapping is test-design traceability, not executable endpoint evidence. The scoped OpenAPI 3.1 request/notification subset is now present and validated. Remaining DTO field types/lengths, query parameter names, endpoint-specific success/error mappings, rate-limit numbers, admin/content-media limits, privacy retention and host topology remain open where identified above; complete the full API schema only after those specific gates close.


## 8. Transactional notification contract fields

Notification history is admin-only and uses a separate logical notification resource; it is not embedded as unrestricted customer data.

- Notification identity: opaque notification ID, stable event key, aggregate type/ID, created timestamp.
- Recipient: recipient class plus masked destination; full phone destination is never exposed in list DTOs and must be access-restricted if a detail workflow requires it.
- Template: canonical template key, locale, immutable version and provider template mapping/approval state. Provider template IDs are not secrets but are configuration metadata.
- Delivery: stable internal state (pending, processing, submitted, delivered, failed_retryable, failed_permanent, cancelled), attempt count, provider key, provider message/pack reference, safe result class and relevant timestamps.
- Attempt detail: attempt number, submitted/completed/next-retry timestamps and sanitized provider status; no raw provider response, credentials, full rendered SMS body or unnecessary PII.
- Settings: global pause/enable, per-event enablement, sender-line status, verified internal recipient references and provider health metadata. API responses never include provider secrets.
- Retry/test actions: retry only eligible failures; resend of an already delivered message is a distinct audited action; test send only to a verified administrator-controlled recipient.
- Customer accepted response: include opaque request_reference for display on the success screen and in the receipt SMS. It is not authorization; no public lookup operation exists in Phase 1.

The exact DTOs, lengths, pagination, status mappings and provider callback/polling details remain to be frozen in OpenAPI 3.1. The source architecture is docs/04-architecture/PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md.


## 17. Owner-delegated decisions and current schema boundary — 2026-12-27

The project owner explicitly delegated product and technical decisions to the delivery team. Therefore, status transitions/terminal behavior, history actor model, callback-time enum, request-reference disclosure, exclusion of customer request-image uploads, and transactional SMS scope are resolved Phase 1 baselines, not open client questions.

This Section 17 statement is superseded by Section 19: all authorized Phase 1 HTTP resource DTO families are now represented in OpenAPI 3.1 (62 unique operationIds across 52 paths). Runtime backend, migrations, queue/worker, sanitizer, media storage and admin UI do not yet exist.


## 18. Admin dashboard read model — 2026-12-27

`GET /api/v1/admin/dashboard` is a private operational read model, not an analytics or financial endpoint.

### 18.1 Summary DTO

Required non-negative integer fields:
- `total_requests`: all non-deleted requests across all canonical statuses, including cancelled and contact_needed.
- `new_requests`: status = `new`.
- `reviewing_requests`: status = `reviewing`.
- `in_progress_requests`: status = `in_progress`.
- `completed_requests`: status = `completed`.

Cancelled and contact_needed are intentionally not separate KPI cards. Do not substitute estimates, sample values, percentages, trends or time-window comparisons. Zero is a valid value.

### 18.2 Recent request list and freshness

- `recent_requests`: zero to ten newest requests, using the exact `AdminServiceRequestListItem` allowlist. No caller-controlled limit or pagination.
- `generated_at`: required server-generated UTC timestamp identifying the response snapshot.
- The summary and recent rows should be read from one consistent database snapshot where supported.
- Response is authenticated and `Cache-Control: private, no-store`.
- No auto-refresh in Phase 1; refresh on navigation or explicit user refresh. The UI may show a subtle localized last-updated time in Asia/Tehran.

No address, description, attachment content, status-history notes, customer-facing private lookup, charts, revenue, forecasts or out-of-scope analytics are included. This read-model contract does not imply a runtime query or admin UI exists.


## 19. Full Phase 1 content DTO reconciliation — 2026-12-27

OpenAPI component schemas now represent admin and public DTOs for services, portfolio, articles, categories, media and business settings. This section records the stable decisions behind those DTOs.

### 19.1 Services
- Admin write allowlist: title, slug, optional category_id, nullable summary, required description, nullable featured_media_id, non-negative display_order, nullable SEO title/description.
- Server-owned fields: decimal-string id, draft/published/archived status, independent is_active, published_at and timestamps.
- Only status=published AND is_active=true is public and selectable. Deactivation/archive preserve historical request references.
- Public DTO: slug/title/summary/sanitized description, public category name+slug, approved public media representation, display order and SEO fields only. No internal IDs or lifecycle/admin metadata.

### 19.2 Portfolio
- Admin write allowlist: title, slug, nullable summary/description, nullable service_id, nullable verified project_date, nullable featured_media_id, display_order and SEO fields.
- Gallery is a relation DTO: media reference, accurate alt text, optional caption and display order. Detach removes only the relation, never purges the shared file.
- Public DTO uses slug, approved title/summary/description, optional public related service/date, approved featured media and ordered public gallery metadata. It omits internal IDs, uploader/storage details and unapproved customer/location claims.
- Publish requires complete approved narrative and normally a featured image; a text-only exception requires explicit owner approval.

### 19.3 Articles and categories
- Admin write allowlist: title, slug, nullable summary/content, nullable single category_id, nullable featured_media_id and SEO fields. Server owns ID, lifecycle status and timestamps.
- Current database model supports one nullable category_id, not many-to-many. The API does not expose a category array or multi-select relation.
- Public article DTO exposes published slug/title/summary/sanitized content, public category name+slug, approved media, SEO fields and publication timestamp only.

### 19.4 Rich-text sanitizer baseline
Use a strict server-side semantic allowlist: headings, paragraphs, ordered/unordered lists, safe links, blockquotes, tables only where the editor/data model supports them, and approved content-media references. Reject/strip scripts, inline event handlers, unsafe protocols, arbitrary iframes/embeds, style/script payloads and untrusted raw HTML. Link schemes and external-target handling must be validated. Preserve content safely on validation failure. The OpenAPI field type is string; sanitizer implementation, parser configuration, canonical output and adversarial tests remain runtime/security work.

### 19.5 Settings DTO
Admin settings are typed, never a generic settings blob: business_name, short_description, primary_phone, additional_phones, whatsapp_enabled, whatsapp_phone, business_email, address/address_city/address_postal_code, address_is_public, service_areas, weekly opening_hours, social_links, site_title, default_meta_description, logo_media and default_og_media. Write requests use logo_media_id/default_og_media_id and cannot set verification or secret fields. Opening hours are per weekday with closed/open state and optional HH:MM bounds; display timezone is Asia/Tehran. Split shifts/seasonal exceptions are not assumed.

Public settings contain only approved public business name/description, verified enabled contact methods, address only when explicitly public, confirmed service areas, confirmed hours, official social links and approved site SEO/media. The public DTO does not expose address_is_public, internal IDs, approval metadata, provider credentials or private contacts. No placeholder values are invented.

### 19.6 Shared content media and delivery
- POST /api/v1/admin/media accepts only shared content media. It creates private staging and returns safe metadata; no private URL, disk path, stored filename or object key.
- A staged upload is a private media record with no content relation; no persisted staging-state/purpose column is assumed.
- Resource-specific attach operations validate media class, relation compatibility and admin authorization in the same transaction as the content relation update.
- Public media eligibility derives from approved published content relations. Client input cannot set public visibility.
- No request-image or request-attachment schema/route exists in Phase 1. No media browse/purge console exists.
- MIME allowlist, decoded image policy, dimensions, file/total-body limits, processing, orphan cleanup, retention, storage provider and CDN/public URL policy require approved media policy and verified host evidence.

### 19.7 Redirect contract
Published slug mutation for service, portfolio or article reserves the previous path and creates/updates its redirect record in the same DB transaction. A collision, self-loop or prohibited cycle/chain rejects the whole mutation. Draft-only slug edits do not create public redirects. Revalidation occurs after commit. Resolution is performed by Next.js; no public Laravel redirect CRUD endpoint or manual admin console exists.

The corresponding OpenAPI 3.1 file contains 62 unique operationIds across 52 paths. This register is complete for authorized Phase 1 HTTP field families; actual data verification, runtime validators, sanitization, media storage, DB migrations and browser/API tests remain outstanding.


## 20. Typed settings and resource-specific list query refinement — 2026-12-27

- AdminSettings and PublicSettings expose opening_hours_timezone as the fixed constant Asia/Tehran. Public opening_hours items use PublicOpeningHour (weekday, is_closed, optional HH:MM bounds); social_links items use PublicSocialLink (platform and URI). They are not arbitrary JSON objects.
- Content list sort allowlists are resource-specific: service (display_order/title/updated_at), portfolio (display_order/project_date/title/updated_at), article (published_at/title/updated_at). Category lookup operations are unpaginated and have no query parameters.
- Public category DTOs remain name/slug only. Admin category DTOs may include decimal-string ID for admin selection.
- AdminMedia may report effective private/public visibility. Upload response is StagedAdminMedia with visibility fixed to private. No client-controlled visibility switch or storage URL/path is accepted.
- Service activation mutation returns the updated AdminService DTO, including is_active; it is not represented as a generic publication-only lifecycle response.

These refinements are included in the OpenAPI 3.1 operation contract and structural tests. Runtime query validation, DB ordering, settings persistence and media publication behavior remain implementation gates.
