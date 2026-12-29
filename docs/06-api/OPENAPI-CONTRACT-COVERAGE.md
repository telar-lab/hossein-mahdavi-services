# Phase 1 OpenAPI Contract Coverage Matrix — HM-SERVICE-001

**Version:** 0.2.0  
**Status:** Full authorized Phase 1 HTTP operation inventory represented in OpenAPI 3.1; runtime implementation and legal/host/Production evidence gates remain open  
**Related:** Issue #42; `docs/04-architecture/PHASE-1-CONTRACT-DECISION-REGISTER.md`; `docs/06-api/API-CONTRACT.md`; ADR-0001  
**Reviewed:** 2026-12-24

## 1. Purpose

This matrix traces the authorized Phase 1 HTTP API inventory to OpenAPI 3.1 operationIds, DTOs, queries, auth/CSRF and response semantics. The full authorized HTTP inventory is now represented; it does not imply runtime implementation or Production readiness. A syntactically valid but materially misleading schema is not acceptable.

## 2. Contract rules already supported by repository evidence

- API base path: `/api/v1`; HTTPS outside local development.
- JSON is the default for resource operations. Multipart/form-data is scoped to explicitly approved upload operations; the separate admin/content-media candidate is not customer request-image intake. Customer request-image attachments are excluded from Phase 1; no request attachment fields, endpoints, relation or storage are authorized. Any future reintroduction requires a formal phase/scope change and verified host/private-storage evidence.
- Body-bearing 200/201 success envelope: `success: true`, optional `message`, required typed `data`, optional `meta`; paginated responses use `meta.pagination`.
- Error envelope: `success: false`, safe `message`, optional field-level `errors`, stable machine-readable `code`.
- Admin operations require server-side authorization; frontend route guards are not security controls.
- Public content endpoints expose active and published records only. Draft/inactive records are not publicly addressable.
- Private request data must never be exposed through shared/public caching or unauthenticated media URLs. Customer request attachments are excluded from Phase 1; any future private media capability requires its own authorization and retention contract.
- Phase 1 pagination uses `page=1` and `per_page=10` by default, with `per_page` bounded from 1 to 100; paginated responses use `meta.pagination.{page,per_page,total,last_page}` and deterministic ordering includes a unique tie-breaker.
- Sort and filter fields must be allowlisted; untrusted query values must not be interpolated into SQL.
- Public request creation requires an `Idempotency-Key` UUID per logical submission; store a hash of the key plus a versioned HMAC-SHA-256 fingerprint of the canonical normalized allowlisted payload using a server-side secret; same key/same fingerprint replays the accepted result; same key/different fingerprint returns `409 IDEMPOTENCY_CONFLICT`. Concurrent same-key submissions must converge on one request and one initial history event; the unique-key loser re-reads the committed winner and compares fingerprints. The idempotency guarantee follows request retention unless a separate minimal tombstone policy is explicitly approved.
- API schemas, implementation and contract tests must share the same source of truth.

## 3. Endpoint coverage

| Operation | Audience / auth | Contract inputs known | Response contract known | OpenAPI readiness |
|---|---|---|---|---|
| `GET /api/v1/settings/public` | Public | None | Typed verified/public allowlist; address null unless explicitly public; safe contact, hours, areas, social and SEO fields | Represented in OpenAPI 3.1; verified values and runtime privacy tests pending |
| `GET /api/v1/services` | Public | Bounded pagination, title/slug search and allowlisted sort | Active + published services only; typed public DTO and pagination metadata | Represented in OpenAPI 3.1; content verification and runtime query tests pending |
| `GET /api/v1/services/{slug}` | Public | Canonical slug | Active + published service detail; safe category/media metadata and SEO fields only | Represented in OpenAPI 3.1; slug policy and runtime visibility tests pending |
| `GET /api/v1/service-categories` | Public | Bounded list | Category name/slug only; no admin/internal IDs | Represented in OpenAPI 3.1; source-data verification pending |
| `GET /api/v1/portfolio` | Public | Bounded pagination and title/slug search | Published, owner-approved real projects only; empty list is valid | Represented in OpenAPI 3.1; actual content approval and runtime tests pending |
| `GET /api/v1/portfolio/{slug}` | Public | Canonical slug | Published approved project with ordered public gallery; no internal media IDs or private paths | Represented in OpenAPI 3.1; content/media publication tests pending |
| `GET /api/v1/articles` | Public | Bounded pagination, category and published-date filters | Published articles; one optional category per article; empty list valid | Represented in OpenAPI 3.1; runtime publication tests pending |
| `GET /api/v1/articles/{slug}` | Public | Canonical slug | Published article and sanitized content only; author/account internals excluded | Represented in OpenAPI 3.1; sanitizer and runtime visibility tests pending |
| `GET /api/v1/article-categories` | Public | Bounded list | Active category name/slug only; no internal IDs | Represented in OpenAPI 3.1; source-data verification pending |
| `POST /api/v1/service-requests` | Public, unauthenticated | Name, phone, required service, city/area; optional address, description, preferred-contact enum; required UUID Idempotency-Key; no request attachment | Accepted request/reference/idempotency and initial history are one atomic operation; same-payload replay, 409 payload conflict; no public lookup | Represented in OpenAPI 3.1; runtime persistence, lawful retention and host/security tests pending |
| `GET /auth/csrf-cookie` | Browser session bootstrap | Browser origin context; no authentication | 204; framework-managed CSRF/session cookies; cookie attributes remain host-gated | Represented in OpenAPI 3.1; host-origin verification pending |
| `POST /auth/admin/login` | Public + CSRF | `identifier` (email or phone) + password; named login rate-limit bucket | Generic 401 without account enumeration; successful session rotation and minimal admin identity | Represented in OpenAPI 3.1; numeric rate-limit/session tests pending |
| `GET /auth/me` | Admin session | Valid session cookie | Minimal `id`, `name`, `email`, `role=admin`; private/no-store | Represented in OpenAPI 3.1; runtime auth tests pending |
| `POST /auth/logout` | Admin session + CSRF | Valid current session and CSRF token | Server-side invalidation; HTTP 204 with no body | Represented in OpenAPI 3.1; runtime revocation tests pending |
| `GET /admin/dashboard` | Admin session | No query parameters; fixed server-side recent limit of 10 | Real total/new/reviewing/in_progress/completed counts, latest ten minimized requests and generated_at UTC timestamp | Represented in OpenAPI 3.1; runtime snapshot/query tests pending |
| `GET /admin/service-requests` | Admin session | `page`, `per_page`, `search`, `status`, `service_id`, `created_from`, `created_to`, `sort_by`, `sort_direction`; name/normalized-phone search only | Typed private request list and `meta.pagination`; address/description/history notes excluded | Represented in OpenAPI 3.1; runtime tests pending |
| `GET /admin/service-requests/{id}` | Admin session | Internal unsigned BIGINT ID serialized as decimal string; per-record authorization | Typed private detail; nullable address/description/preferred-time; no attachments or embedded unbounded history | Represented in OpenAPI 3.1; runtime privacy tests pending |
| `PATCH /admin/service-requests/{id}/status` | Admin session + CSRF | Canonical target status and optional event-scoped note | Row-locked/conditional transition validation + exactly one immutable history event in one transaction; 409 for invalid/stale state | Represented in OpenAPI 3.1; runtime transaction/concurrency tests pending |
| `GET /admin/service-requests/{id}/history` | Admin session | Internal decimal-string ID; page/per_page bounded pagination | Typed append-only history; `actor_type`, nullable `actor_user_id`, immutable non-PII `actor_label_snapshot`, event-scoped note; newest-first stable ordering | Represented in OpenAPI 3.1; runtime history tests pending |
| Admin service, portfolio, article, gallery and settings operations (see Section 18) | Admin session + CSRF on mutations | Typed allowlisted DTOs, pagination, status/category/service filters, slug/id path params | Resource-specific envelopes; lifecycle actions; private/no-store; gallery detach never purges shared media | Represented in OpenAPI 3.1; runtime auth, transaction and content-safety tests pending |
| POST `/api/v1/admin/media` (`uploadAdminContentMedia`) | Admin session + CSRF | Multipart shared content media only; request attachments excluded; no numeric upload limit is assumed | Private staging; opaque internal media ID and safe metadata; no URL/storage key | Represented in OpenAPI 3.1; MIME/size/body/cleanup remain policy + host gates |
| Public media delivery (exact route pending) | Public only for eligible published content relations | No client-controlled visibility; no draft/staged/request attachment delivery | Public media response; exact URL/cache/CDN strategy host-gated | Blocked by host/media policy |
| Redirect resolution (Next.js server/route layer) | Public read | Safe same-site path resolution; no standalone CRUD endpoint | Published slug change writes redirect atomically with resource update; collision/self-loop/prohibited cycles rejected; revalidation after commit | Non-HTTP API behavior specified; Next.js runtime/cache and transaction tests pending |

## 4. Shared schema inventory

The following reusable OpenAPI components are required. Their field-level definitions must be derived from approved source documents and not inferred from database column names alone.

| Component | Required content | Current state |
|---|---|---|
| `SuccessEnvelope<T>` | `success: true`, optional `message`, required typed `data`, optional `meta` for body-bearing 200/201 responses | Technical envelope convention; instantiate per operation |
| `ErrorEnvelope` | `success: false`, safe `message`, stable `code`, optional field-keyed `errors` arrays | Technical envelope convention; map per operation |
| `ValidationErrors` | Object keyed by field/query name; each value is an array of safe messages | Technical structure; exact schema to be authored |
| `PaginationMeta` | `meta.pagination` object with `page`, `per_page`, `total`, `last_page`; defaults page 1/per_page 10, bounds per_page 1–100 | Shared component represented in OpenAPI 3.1; endpoint runtime tests pending |
| `NoContent` | HTTP 204 with no body | Use only for operations explicitly defined as having no response representation |
| `PublicService` / `PublicCategory` | Only fields approved for public publication | Represented in OpenAPI 3.1; content verification/runtime visibility tests pending |
| `PublicPortfolio` / `PublicArticle` | Only approved public content and media metadata | Represented in OpenAPI 3.1; content verification and sanitizer tests pending |
| `ServiceRequestCreate` | Required contact/location fields, optional address/description and nullable preferred_contact_time enum; no attachment fields | Represented in OpenAPI 3.1; runtime length/normalization and persistence tests pending |
| `AdminServiceRequestListItem` / `AdminServiceRequestDetail` | Explicit allowlist; decimal-string internal IDs; list omits address/description; detail is private/no-store | Represented in OpenAPI 3.1; lawful basis/retention remains a Production gate |
| `AdminServiceRequestHistoryEntry` | Canonical old/new status; `actor_type` (`system`/`admin`), nullable decimal-string `actor_user_id`, immutable non-PII `actor_label_snapshot`, nullable event-scoped note and UTC timestamp | Represented in OpenAPI 3.1; runtime immutability and deletion tests pending |
| `PrivateMediaReference` | Opaque identifier, safe metadata; no public storage URL | Delivery authorization and lifecycle pending |
| `AdminSessionIdentity` | Minimal safe identity fields for the one administrator | Represented in OpenAPI 3.1; runtime Sanctum/session tests pending |
| `Idempotency` | UUID Idempotency-Key, SHA-256 key hash and versioned HMAC payload fingerprint stored atomically with request/history; same-payload replay, different-payload 409; lifetime follows request retention | Header, accepted response and conflict contract represented in OpenAPI 3.1; persistence/concurrency behavior requires runtime tests |
| `RateLimitError` | Stable code, HTTP 429, safe retry guidance where available | Numeric buckets and headers pending |

## 5. Stable HTTP/error mapping worklist

The API contract uses 200/201 for body-bearing success, 204 for explicitly bodyless success, and the following error status/code mapping. Endpoint-specific applicability must be declared in OpenAPI:

| HTTP | Stable code(s) | Use |
|---:|---|---|
| 400 | `MALFORMED_REQUEST` | Malformed JSON or structurally unreadable body |
| 401 | `UNAUTHENTICATED` | Admin session required |
| 403 | `FORBIDDEN` | Authenticated actor lacks permission |
| 404 | `NOT_FOUND` | Missing/unavailable resource; do not disclose private existence |
| 409 | `CONFLICT`, `DUPLICATE_SLUG`, `INVALID_STATUS_TRANSITION`, `IDEMPOTENCY_CONFLICT` | State, uniqueness or idempotency conflict |
| 413 | `UPLOAD_TOO_LARGE` | Upload/request body exceeds final approved limit; remains host/policy-gated |
| 415 | `UNSUPPORTED_MEDIA_TYPE` | Unsupported content type for an enabled upload operation |
| 422 | `INVALID_QUERY_PARAMETER`, `VALIDATION_ERROR`, `INVALID_UPLOAD_CONTENT` | Unknown query key, invalid known field/value, or invalid decoded upload content |
| 429 | `RATE_LIMITED` | Named rate-limit bucket exceeded; numeric thresholds remain security/load-gated |
| 500 | `INTERNAL_ERROR` | Safe generic unexpected failure |
| 503 | `SERVICE_UNAVAILABLE` | Temporary dependency/service unavailability |

Unknown/unsupported query keys use `INVALID_QUERY_PARAMETER` (422); invalid values for recognized parameters use `VALIDATION_ERROR` (422). Malformed JSON uses `MALFORMED_REQUEST` (400). Do not expose stack traces, SQL details, storage paths, secrets, session values or private attachment URLs.



## 6. Decisions that block final schemas

| Decision | Owner needed | Consequence if unresolved |
|---|---|---|
| Allowed status transitions, terminal/reopen behavior | Owner delegation — resolved | Canonical graph and terminal policy are fixed in PRD/API/DB contracts; Persian labels remain presentation copy, not wire values |
| Preferred contact value representation | Owner delegation — resolved | Optional stable enum: `morning`, `midday`, `afternoon`, representing 08:00–12:00, 12:00–16:00, 16:00–20:00 Asia/Tehran; null means no preference and is not an appointment |
| Request-reference generation | Resolved engineering requirement | Generate and persist a unique, cryptographically random non-guessable reference for every accepted request, independent of the database primary key |
| Customer reference disclosure and lookup | Resolved product decision | Return opaque reference to submitting customer in accepted response/success screen/receipt SMS; no public lookup; reference alone is not authorization |
| Retention, deletion, anonymization and notification/audit lifecycle | Legal/operational evidence gate | Do not invent retention periods or legal basis; document data classes, lawful basis and approved schedule before Production |
| Customer request-image upload scope/limits | Excluded from Phase 1; historical JPEG/PNG/WebP, 5 MB/image and max-three values are unapproved proposals only | No request upload schema, transport, 413 behavior, fields, relation or limits in Phase 1; future reintroduction requires formal phase/scope change and verified host/private-storage evidence. Admin content-media is separate. |
| Sanctum same-origin vs cross-subdomain topology | Domain + host evidence and engineering | Cannot freeze cookies, CORS, CSRF and stateful domains |
| Admin recovery channel | Verified monitored channel / owner | Cannot specify recovery endpoint or send email/SMS |
| RPO/RTO, backup retention and incident responsibility | Owner/client + host plan | Cannot claim Production operational readiness |

## 7. Technical decisions that can be specified without changing product policy

The following engineering contracts do not change product scope. They are sufficiently specified to become the baseline for OpenAPI authoring and corresponding tests, while endpoint-specific schemas still require review:

1. Generate absolute event timestamps on the server in UTC; render them in Asia/Tehran. A time-of-day preference must not be converted to UTC.
2. Use deterministic pagination ordering with a unique tie-breaker. Default to page 1 and per_page 10; enforce per_page from 1 through 100.
3. Reject unknown/unsupported sort and filter keys with `422 INVALID_QUERY_PARAMETER`; reject invalid values for recognized query fields with `422 VALIDATION_ERROR`.
4. Body-bearing 200/201 success responses use `success=true`, required typed `data`, optional safe `message`, and optional `meta`. Paginated responses use `meta.pagination` with `page`, `per_page`, `total`, and `last_page`. A 204 response has no body.
5. Malformed or unreadable request bodies return `400 MALFORMED_REQUEST`. Error envelopes use `success=false`, safe `message`, stable `code`, and optional field-keyed `errors`; never expose framework diagnostics or storage/session details.
6. Insert request status and its initial history event in one database transaction; return success only after commit.
7. Keep request status history append-only at the application/API layer; expose no update/delete endpoint.
8. Keep request, admin, session and private-media responses `Cache-Control: private, no-store`.
9. For separately approved admin/content-media operations only, use random storage names and private staging; publish media only through eligible published-content relations. Customer request-image attachments are excluded from Phase 1. Storage identifiers/paths are never returned.
10. For enabled admin/content-media uploads, validate image signature and decoded content, not only extension or client-provided MIME.
11. Never expose sequential database identifiers as public authorization tokens or customer tracking secrets.
12. Use `Idempotency-Key` as a random UUID per logical public request submission; persist only its SHA-256 hash under a unique constraint with the request. Replay only when the normalized payload hash matches; reject key reuse with a different payload as `409 IDEMPOTENCY_CONFLICT`. The key lifetime follows request-record retention; do not invent a separate TTL.
13. Use named rate-limit buckets for public request creation, public reads, admin login, admin reads and admin writes. Numeric thresholds and `Retry-After` behavior remain subject to abuse/load review before Production.
14. For the separate admin/content-media candidate, multipart transport and file constraints remain subject to owner media policy and verified host limits. Customer request-image uploads are excluded from Phase 1; historical JPEG/PNG/WebP, 5 MB/image and max 3 are unapproved proposals, not Phase 1 defaults. Freeze admin media total-body size only after host/proxy/PHP limits are verified. `413 UPLOAD_TOO_LARGE` and `415 UNSUPPORTED_MEDIA_TYPE` apply only to enabled admin/content-media upload operations with finalized constraints.
15. Status-history `note` is an optional event-scoped reason attached to a specific status transition; it is not a freeform `admin_notes` field. General mutable admin notes are excluded from Phase 1; reintroduction requires formal owner-approved scope/data-model change.
16. Keep secrets outside Git and browser bundles.

The shared response/error/query behavior is covered by API-001–010 in the contract test matrix. These are acceptance scenarios only; executable tests must be authored and run before the corresponding endpoint is considered implemented. Owner/client decisions and host-dependent values listed in Section 6 are deliberately not inferred by these technical defaults.

## 8. Required OpenAPI validation and contract tests

CI must:
- parse and validate `docs/06-api/openapi.yaml` as OpenAPI 3.1 using the pinned `openapi-spec-validator` dependency;
- fail on unresolved local references and duplicate operation IDs;
- verify every implemented endpoint has an operation, request/response schema, auth classification and documented error responses;
- test success/error envelopes and bodyless 204 semantics (API-001–003);
- test pagination metadata, bounds, stable ordering and rejected unknown filters (API-004–006);
- test malformed request and unsupported media-type mapping (API-007/008);
- test upload size and rate-limit responses when their owner/host/security gates are finalized (API-009/010);
- test admin authentication and server-side authorization, including direct-object access;
- test request idempotency/replay and atomic initial history creation;
- test status transition allowlist and append-only history;
- test content, size/count and private staging only for enabled admin/content-media upload operations backed by verified host/private-storage evidence; customer request-image uploads are excluded from Phase 1;
- test no-store cache headers for private resources;
- ensure the generated/documented contract is synchronized with implementation.

The OpenAPI validator and structural consistency tests are part of Documentation Quality CI. A successful run proves syntax/structure and documented inventory coverage only; it does not prove executable endpoint tests, API behavior or implementation.

## 9. Exit criteria

- [ ] Remaining legal/privacy and host-dependent decisions in Section 6 are recorded with approver/evidence.
- [x] Authorized HTTP endpoint inventory is reconciled with the Phase 1 PRD and admin UX; non-HTTP Next.js redirect/public-media delivery and internal worker responsibilities are explicitly separated.
- [ ] Shared schemas in Section 4 are complete and reviewed.
- [x] OpenAPI 3.1 represents all 62 authorized HTTP operationIds across 52 paths and is validated in CI; runtime behavior remains untested.
- [ ] Runtime contract/security tests cover the cases in Section 8; current tests are documentation/schema structural tests only.
- [ ] Database/API/security documents agree with the OpenAPI file.
- [ ] Host/domain-dependent auth and upload behavior is evidenced.
- [ ] Issue #42 remains open until all acceptance criteria and implementation prerequisites are met.


## 10. Cross-document conflicts discovered during endpoint reconciliation

The following historical conflicts are retained for traceability; rows marked RESOLVED are closed. Remaining host/privacy/DTO gaps are tracked separately and do not reopen owner-authorized decisions:

| ID | Source A | Source B | Conflict | Required action |
|---|---|---|---|---|
| CON-01 | PRD §5 defines the canonical machine values `new`, `reviewing`, `contact_needed`, `in_progress`, `completed`, `cancelled`; owner has delegated transition policy | Earlier Admin UX labels Contacted/Closed and unconstrained DB status were superseded | RESOLVED: allowlist new→reviewing/cancelled; reviewing→contact_needed/in_progress/cancelled; contact_needed→reviewing/in_progress/cancelled; in_progress→contact_needed/completed/cancelled; completed/cancelled terminal; no reopen. |
| CON-02 | PRD §4 requires service; Database Design and API Contract now require non-null `service_id` and reject generic/no-service requests | Earlier nullable/generic alternatives are superseded | Service requiredness RESOLVED against PRD. Only active + published services may be selected at submission; approved service catalogue remains client-dependent. |
| CON-03 | Public UI routes `/blog`, `/blog/[slug]`; admin UI `/admin/blog` routes; API resource `/api/v1/articles` | Earlier draft references to `/admin/articles` and public `/articles` were incorrect | Route/resource mapping RESOLVED: `/blog` is public presentation, `/admin/blog` is admin presentation, `/api/v1/articles` is the API resource. |
| CON-04 | PRD defines one optional preferred-contact **time** field; owner has authorized fixed callback windows | Earlier `preferred_contact_at OR preferred_contact_period` alternatives and channel/call-preference interpretations are superseded | RESOLVED: stable enum `morning`, `midday`, `afternoon` maps to 08:00–12:00, 12:00–16:00, 16:00–20:00 Asia/Tehran; null means no preference and is not an appointment. |
| CON-05 | Customer request-image uploads are excluded from Phase 1; admin/content-media is separate | No request-image transport, fields or file limits exist in Phase 1; historical type/count/size values are unapproved proposals only | Request upload fields, endpoint, relation, storage and migrations are out of baseline. Admin media total body, retention, cleanup and private delivery remain host/policy gated. |
| CON-06 | PRD allows internal notes only where approved; Database Design/API exclude freeform `admin_notes`; status-history `note` is a separate event-scoped field | Earlier general notes field is not authorized by the PRD | General mutable admin notes are excluded from Phase 1. Only the optional append-only status-history event note is in the baseline; reintroduction requires formal owner-approved scope/data-model change. |

### Conflict resolution status

- CON-01: canonical statuses and owner-authorized transition graph are resolved; completed/cancelled are terminal; no reopen.
- CON-02: service requiredness and exclusion of generic requests are resolved; the approved service catalogue remains owner-dependent.
- CON-03: public `/blog`, admin `/admin/blog` and API `/api/v1/articles` route/resource mapping is resolved.
- CON-04: preferred contact is an optional fixed-window enum in Asia/Tehran; it is not an appointment.
- CON-05: customer request-image uploads are excluded from Phase 1. No request attachment/table/endpoint exists in this phase; future reintroduction requires formal phase/scope change and separate security/host contract. Admin/content-media MIME/count/size remain subject to host evidence, total-body size, retention and cleanup.
- CON-06: general mutable admin notes are excluded; only the optional append-only event-scoped status-history note remains in the baseline.
- These reconciliations do not freeze OpenAPI or authorize implementation. No conflicting owner/host-dependent value is silently selected.
- The API coverage table above remains a planning inventory, not a frozen contract.
- The OpenAPI document must include only decisions that have an approved source and a stable implementation meaning. Pending alternatives must not be encoded as permissive unions merely to make validation pass.


## 11. Superseding PRD-based conflict reconciliation — 2026-12-14

The detailed disposition is in [CONTRACT-CONFLICT-RECONCILIATION-2026-12-14.md](../04-architecture/CONTRACT-CONFLICT-RECONCILIATION-2026-12-14.md). This section supersedes the earlier statement in §10 that all six conflicts are wholly unresolved:

- CON-01: canonical status values are the PRD set: new, reviewing, contact_needed, in_progress, completed, cancelled. Transition edges, terminal/reopen rules and Persian labels remain open.
- CON-02: service is required on request creation; generic requests are excluded. API schema and database relation must be non-null.
- CON-03: public presentation routes are /blog and /blog/{slug}; admin route is /admin/blog (with /admin/blog/new and /admin/blog/{id}/edit); API resource naming articles is a deliberate mapping.
- CON-04: only optional preferred-contact time is in scope; no preferred-contact-channel field. Datetime vs time-window representation remains open.
- CON-05: customer request-image uploads are excluded from Phase 1. No request-upload transport, fields or file limits exist in this phase. Historical JPEG/PNG/WebP, 5 MB/image and max-three values are unapproved proposals only. Admin/content-media total body, retention, cleanup and private delivery remain host/policy gated.
- CON-06 is resolved for the Phase 1 baseline: general mutable admin notes are excluded; only the event-scoped status-history note remains.

This is not a frozen OpenAPI specification. The contract remains blocked by remaining owner/client and host-dependent decisions. No backend implementation or migration is authorized. Exact-head CI validation remains NOT VERIFIED.


## 12. Source baseline alignment checkpoint — 2026-12-14



The API Contract and Database Design documents now reflect the PRD-based resolutions for service requiredness, status vocabulary, preferred-contact meaning, and public/admin/API article mapping. The endpoint inventory in this file remains planning coverage only; no machine-readable OpenAPI contract or endpoint tests have been created. Remaining schema blockers are documented above.

## 13. Technical contract proposal — 2026-12-14

The following implementation-neutral defaults are proposed to reduce ambiguity without changing the product's Phase 1 scope. They are not a frozen OpenAPI file; the endpoint/schema inventory and owner/host gates above still apply.

| Area | Proposed Phase 1 contract | Boundary |
|---|---|---|
| Idempotency | Required `Idempotency-Key` UUID per logical `POST /service-requests`; persist SHA-256 hash under unique constraint with request; same key + same normalized payload replays original response; same key + different payload returns `409 IDEMPOTENCY_CONFLICT`; no raw key stored | Key lifetime follows request retention; no separate TTL is invented. Add atomicity/replay/conflict tests. |
| Pagination | `page` and `per_page`; default 10, min 1, max 100; deterministic order by selected sort + unique ID tie-breaker | Confirm response metadata fields while authoring OpenAPI. |
| Error catalogue | Stable codes: `INVALID_QUERY_PARAMETER`, `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `CONFLICT`, `DUPLICATE_SLUG`, `INVALID_STATUS_TRANSITION`, `IDEMPOTENCY_CONFLICT`, `UPLOAD_TOO_LARGE`, `UNSUPPORTED_MEDIA_TYPE`, `VALIDATION_ERROR`, `INVALID_UPLOAD_CONTENT`, `RATE_LIMITED`, `INTERNAL_ERROR`, `SERVICE_UNAVAILABLE` | Map each code to endpoint-specific HTTP response and test; do not expose framework exception names or internal details. |
| Rate limiting | Named buckets: public request creation, public reads, admin login, admin reads, admin writes | Numeric thresholds, headers and retry behavior remain open for abuse/load review and host capacity. |
| Upload | Admin shared-content media upload is a separate candidate operation. Customer request attachments are excluded from Phase 1. | Admin-media file limits, total body and delivery strategy require policy and actual host/proxy/PHP evidence; customer request uploads require a future phase/scope change. |
| Status history note | Optional note is scoped to one transition event, actor and timestamp; append-only | Not a general mutable `admin_notes` field. General mutable admin notes are excluded from Phase 1; reintroduction requires formal scope/data-model change. |

## 14. Remaining owner/client and host decisions

1. Approve the allowed transition graph, terminal/reopen behavior and final Persian labels for the six PRD status values.
2. Confirm the optional preferred-contact Select choices and persisted value shape (absolute date/time or time window). It is not a channel selector.
3. Approve request/attachment retention, deletion/anonymization, legal hold and backup-expiry rules.
4. General admin notes are not a pending Phase 1 decision; they are excluded. Any later reintroduction requires formal owner-approved scope/data-model change.
5. Verify purchased-host request-size, PHP upload/post, storage and private-file delivery capabilities for admin/content-media only; customer request-image uploads are excluded from Phase 1.
6. Confirm same-origin vs cross-subdomain Sanctum topology after domain/host evidence.
7. Decide whether a public tracking reference is shown to the customer and its disclosure behavior.

Until these decisions and exact-head validation are complete, OpenAPI remains a coverage draft and backend/migrations/auth/request persistence/private uploads remain unauthorized.

## 15. Operation-to-test traceability update — 2026-12-24

The candidate operation inventory maps all 50 primary operation rows to stable test IDs or an explicit owner/host gate. Supplemental media and redirect operations map to MED-014–024 and RED-005–008. Admin operation suites SVC-009–018, PORT-008–017, ART-009–016, SET-006–011, ADM-REQ-001/002, DASH-001, ST-009 and PUB-010/011 plus shared response/error tests API-001–010 are acceptance design only; they are not executable tests.

The generic admin CRUD line in the earlier matrix is superseded by the UX-reconciled operation inventory: category APIs are lookup-only; media APIs are scoped; redirects are supporting behavior. OpenAPI remains blocked until owner/host decisions and exact field/error schemas are stable.


## 4. Transactional notification and SMS coverage

The notification subsystem is a Phase 1 product capability. These rows are candidate contracts for the provider-neutral design; exact DTOs, provider callback paths, permission rules and schemas must be frozen in machine-readable OpenAPI before implementation.

| Operation | Audience / auth | Contract inputs known | Response contract known | OpenAPI readiness |
|---|---|---|---|---|
| GET /api/v1/admin/notifications | Admin session | Bounded pagination and allowlisted event/status/date filters | Masked destination, safe metadata and attempt summaries; no rendered body or secret | Represented in OpenAPI 3.1; runtime authorization/delivery tests pending |
| GET /api/v1/admin/notification-settings | Admin session | None | Safe provider status, sender-line state, global/event switches and template mapping; secrets excluded | Represented in OpenAPI 3.1; live provider evidence pending |
| PATCH /api/v1/admin/notification-settings | Admin session + CSRF | Allowlisted non-secret configuration and event switches | Updated safe settings; audited actor/time | Represented in OpenAPI 3.1; runtime authorization/audit tests pending |
| GET /api/v1/admin/notification-templates | Admin session | Event/channel/locale filters | Canonical template version and provider approval/mapping status | Represented in OpenAPI 3.1; live template approval pending |
| POST /api/v1/admin/notifications/{id}/retry | Admin session + CSRF | Eligible notification ID; explicit confirmation/reason | New attempt linked to same logical notification; stable result | Represented in OpenAPI 3.1; runtime idempotency/retry tests pending |
| POST /api/v1/admin/notifications/test | Admin session + CSRF | Approved template and verified admin recipient only | Test attempt metadata; no arbitrary recipient | Represented in OpenAPI 3.1; live provider/account evidence pending |
| Provider delivery status sync | Provider-authenticated callback where supported, otherwise scheduled polling | Callback signature/replay protection or authenticated report API; provider message/pack ID | Update only after authenticated, deduplicated evidence | Provider integration |

### Notification event contracts

- Customer events: request.accepted.customer, request.contact_needed.customer, request.in_progress.customer, request.completed.customer, request.cancelled.customer.
- Internal events: request.created.internal and notification.delivery_failed.internal; internal recipients must be verified, and the delivery-failure SMS is disabled until a separate working operational contact is configured.
- The reviewing state, no-op mutations, invalid transitions, rejected submissions and uncommitted transactions emit no customer SMS.
- SMS delivery is asynchronous through a transactional outbox. Provider failure does not change request/status success. Provider acknowledgement is submitted; only authenticated provider receipt confirms delivered.
- No public notification history, public request lookup or reference-only access endpoint is in Phase 1. Marketing/bulk campaigns are excluded.
- Provider credentials, rendered bodies and full phone numbers are never returned or logged. Exact retention and callback authentication depend on provider/legal/host evidence. SMS.ir is the preferred first integration target; its current official REST guide documents message/pack delivery reports and Sandbox, not a webhook, so polling is the baseline unless the selected account/API version proves otherwise.


## 5. Owner-authorized product semantics — 2026-12-27

The canonical machine status values are resolved, and the Phase 1 transition graph is now owner-authorized. The graph and terminal policy are listed in the Decision Register and API Contract; completed/cancelled are terminal and reopening is excluded.

Preferred contact is an optional fixed-window enum in Asia/Tehran (08:00–12:00, 12:00–16:00, 16:00–20:00); null means no preference and is not an appointment. The opaque request reference is returned to the submitting customer in the accepted response/success screen and receipt SMS. No public lookup endpoint exists and the reference alone is never authorization.

These are product decisions delegated to the delivery team. OpenAPI schemas must encode them; they are no longer customer decision gates. Remaining OpenAPI blockers are schema authoring/validation and legal, privacy, host and operational evidence.


## 12. Owner-delegated notification and request contract reconciliation — 2026-12-27

The owner explicitly delegated product and technical decisions to the delivery team. The following are resolved product/engineering baselines and must not remain listed as customer decision blockers:

- Phase 1 request creation excludes customer image attachments. The form/API/DTO/database do not accept request-image fields. Admin content-media is a separate capability and remains host-policy gated.
- Preferred callback-time wire values are `morning`, `midday`, `afternoon`, mapped to Asia/Tehran windows 08:00–12:00, 12:00–16:00 and 16:00–20:00. Null means no preference; this is not an appointment.
- Request lifecycle graph and terminal states are owner-authorized and recorded in PRD/API contract. `completed` and `cancelled` are terminal; Phase 1 has no reopen.
- History actor wire model is `actor_type` (`system` or `admin`), nullable `actor_user_id`, immutable non-PII `actor_label_snapshot`; initial event actor is `system`. Admin deactivation revokes sessions but preserves the user row/history; FK deletion uses SET NULL.
- Every accepted request gets a unique 22-character Base58 CSPRNG reference encoding at least 128 bits; return it in accepted response/success screen/receipt SMS; no public lookup endpoint and reference is not authorization.
- Phase 1 includes transactional SMS and notification administration per the notification architecture and UX specification.

The remaining Section 6 blockers are legal/privacy retention and lawful-basis evidence, host/domain/worker feasibility, client-owned provider account/line/credentials, numeric rate limits, auth/recovery/session topology, backups/restore, RPO/RTO and incident ownership.

## 13. Machine-readable OpenAPI progress boundary — 2026-12-27

Historical status note: this statement is superseded by Section 18. The authorized Phase 1 HTTP operation inventory is now represented by 62 unique OpenAPI operationIds across 52 paths. The current file is complete for the authorized HTTP API contract, not implementation or Production readiness.


## 14. Scoped OpenAPI 3.1 artifact — 2026-12-27

`openapi.yaml` currently specifies public request creation plus the transactional notification administration surface: safe settings, connection test, templates, verified internal recipients, paginated history/detail, test-send, retry and resend. It declares cookie-session transport and CSRF header requirements without freezing deployment cookie attributes. The SMS.ir first adapter uses internal scheduled message/pack report polling; no public provider callback route is specified.

Historical status note: this statement is superseded by Section 18. All authorized HTTP operation families and DTOs are represented. Redirect resolution, public media delivery and provider polling are server/worker behaviors, not missing public HTTP API operations.


## 16. Admin session and CSRF OpenAPI slice — 2026-12-27

The machine-readable contract now represents the four browser-session operations:
- `GET /api/v1/auth/csrf-cookie` (`bootstrapAdminCsrfCookie`) — framework-managed CSRF/session bootstrap, 204/no body; does not authenticate.
- `POST /api/v1/auth/admin/login` (`loginAdmin`) — `identifier` (email or phone) + password, CSRF header, generic 401 and session rotation.
- `GET /api/v1/auth/me` (`getAdminSession`) — minimal authenticated identity, private/no-store.
- `POST /api/v1/auth/logout` (`logoutAdmin`) — CSRF-protected server-side invalidation, 204/no body.

No bearer token or session secret is returned. The identity contains only internal decimal-string id, name, email and the single Phase 1 admin role. Cookie name/attributes, Secure/SameSite/domain/stateful-origin settings, CORS allowlist and trusted proxies remain deployment-topology gates. Numeric login thresholds, idle/absolute expiry and recovery channel remain Production security gates; proposed historical values are not frozen.

This is OpenAPI and documentation/test-design coverage only. It does not validate Laravel Sanctum runtime behavior, browser cookie delivery, actual CORS/CSRF/origin behavior, rate limiting, session revocation or Production configuration.

## 15. Admin request lifecycle OpenAPI slice — 2026-12-27

The request administration operations are now represented in the machine-readable contract:
- `GET /api/v1/admin/service-requests` (`listAdminServiceRequests`): typed minimized list, bounded pagination, allowlisted filters and deterministic ordering.
- `GET /api/v1/admin/service-requests/{id}` (`getAdminServiceRequest`): private detail; history is deliberately not embedded so the response remains bounded.
- `PATCH /api/v1/admin/service-requests/{id}/status` (`changeAdminServiceRequestStatus`): canonical target status and optional event note; transactional state/history write and HTTP 409 conflict semantics.
- `GET /api/v1/admin/service-requests/{id}/history` (`listAdminServiceRequestHistory`): separately paginated immutable event history.

The admin API serializes internal unsigned BIGINT identifiers as decimal strings to avoid JavaScript integer precision loss. They are never public references or authorization credentials. List query names are frozen as `page`, `per_page`, `search`, `status`, `service_id`, `created_from`, `created_to`, `sort_by`, and `sort_direction`. Search is restricted to name and normalized phone; date range is inclusive lower/exclusive upper UTC; sort fields are allowlisted; `id desc` is the stable tie-breaker after the selected primary ordering.

The status transition graph, terminal behavior and actor model were already owner-delegated baselines; this increment encodes them and does not reopen those decisions. History is private/no-store and actor snapshots are non-PII. Customer request-image uploads and general mutable admin notes remain excluded.

This is OpenAPI/schema and documentation coverage only. No Laravel endpoint, authorization policy, MySQL transaction, migration, runtime pagination, rate limiter or browser admin UI has been implemented or tested. Remaining full-coverage families include public content, admin content CRUD, content-media, and redirect resolution. Legal/privacy, host/origin, provider-account and operational evidence gates remain open.


## 17. Admin dashboard OpenAPI slice — 2026-12-27

`GET /api/v1/admin/dashboard` (`getAdminDashboard`) is now represented with a typed, bounded response:
- `summary.total_requests`: all non-deleted requests across all statuses.
- `summary.new_requests`, `reviewing_requests`, `in_progress_requests`, `completed_requests`: exact canonical status counts.
- `recent_requests`: at most ten newest requests, reusing the minimized admin request-list DTO; no address, description, attachment or history note.
- `generated_at`: server-generated UTC snapshot timestamp.

Cancelled and contact-needed are intentionally not additional KPI cards; their records remain accessible through the Requests module. Zero values and an empty recent list are valid. No charts, financial metrics, forecasts, percentage trends, caller-controlled limits or auto-refresh are included. The endpoint is session-protected and private/no-store. Summary and recent rows should be read from one consistent database snapshot where supported.

This is OpenAPI and documentation coverage only; no dashboard query, database snapshot, server authorization or admin UI has been implemented or runtime-tested.


## 18. Full Phase 1 HTTP operation coverage — 2026-12-27

The OpenAPI document now represents 62 unique operationIds across 52 paths. The additions beyond the previously validated 23-operation request/notification/auth/dashboard slice cover:

| Family | Machine-readable coverage |
|---|---|
| Public services | listPublicServices, getPublicService, listPublicServiceCategories |
| Public portfolio | listPublicPortfolio, getPublicPortfolioProject |
| Public blog | listPublicArticles, getPublicArticle, listPublicArticleCategories |
| Public settings | getPublicSettings |
| Admin services | list/create/read/update, publish/unpublish/archive, independent activation and category lookup |
| Admin portfolio | list/create/read/update, publish/unpublish/archive, gallery attach/update/detach |
| Admin blog | list/create/read/update, publish/unpublish/archive and single-category lookup |
| Admin settings | typed read/update |
| Shared content media | private staged upload; no customer request files |

The 23 earlier operations remain: public service-request intake (1), notification administration (13), admin request list/detail/status/history (4), browser session/authentication (4), and dashboard (1). All 62 operationIds are unique and local references are covered by structural tests.

### 18.1 Explicitly outside the HTTP operation count
- Redirect resolution is a Next.js server/route-layer behavior, not a Laravel CRUD endpoint. Published slug mutation persists the old-path redirect in the same DB transaction; cache revalidation occurs after commit. Manual redirect CRUD remains excluded.
- Public media delivery is relation/publication-aware server/CDN delivery. Its URL/cache/origin policy remains host-gated; public DTOs never return storage paths or internal media IDs.
- SMS.ir delivery-status polling is an internal scheduled worker, not a public API endpoint. No provider callback is assumed.
- Customer request-image upload and admin request-attachment delivery are excluded from Phase 1. No request attachment API, DB relation, UI or storage contract may be implemented.
- No public request-reference lookup, media-library CRUD/purge, category CRUD or manual redirect CRUD exists in this phase.

### 18.2 Remaining gates are not missing API operations
OpenAPI path/schema coverage is complete for the currently authorized HTTP operation inventory. It does not close actual content verification, rich-text sanitizer implementation/tests, slug normalization/reserved-word policy, media MIME/size/body/cleanup policy, host origin/cookie/CORS/CSRF configuration, legal/privacy retention, backup/recovery, SMS.ir customer-owned account/template approval, or runtime/backend/browser tests. These remain explicit implementation/Production gates.


### Superseding coverage status — 2026-12-27

Section 18 supersedes earlier historical statements in Sections 1–17 that described public content/admin CRUD/media as absent from OpenAPI. The current authorized HTTP API operation inventory is represented by 62 unique operationIds across 52 paths. The old rows remain as historical worklist evidence; current status is the machine-readable operation mapping in Section 18 and the corresponding tests. Legal/privacy, host, provider account, storage, worker, runtime and Production gates remain open.


### 18.3 Current content list query refinement — 2026-12-27

Service lists use ServiceSortBy (display_order/title/updated_at); portfolio lists use PortfolioSortBy (display_order/project_date/title/updated_at); article lists use ArticleSortBy (published_at/title/updated_at). Category lookup endpoints are bounded unpaginated lookups and accept no query parameters. This avoids applying an overly broad generic sort/filter schema to resource families that do not support it. Unknown query keys remain 422 INVALID_QUERY_PARAMETER.


### 19. Current implementation and test evidence — 2026-12-29

This section supersedes earlier historical statements in Sections 1–18 that application source, backend tests or browser tests did not exist.

- PR #85 holds the API contract candidate; its current branch is Draft/open/unmerged.
- PR #86 implements the Laravel API/domain candidate. Its verified code head a7c0466e6f847b1041734198e624dcc8d822da14 passed PHP 8.4.29 and MySQL 8.0.46 with 68 tests / 2,278 assertions.
- PR #87 implements the authenticated admin-console candidate. Its verified head passed 53 Web tests and 59 Browser tests with 4 expected skips; browser tests use API mocks, not a live Laravel session.
- PR #88 implements public CMS reads and server-rendered business settings. PR #88 exact-head Web/Browser/Documentation CI is verified on 9274a45b8159268afcab156661b43775f15c7d5a; exact code/docs head 9274a45b8159268afcab156661b43775f15c7d5a passed 63/63 source tests, dependency audit with zero vulnerabilities, lint, typecheck and Next.js production build; Browser Quality passed 59 tests with 4 expected skips and Chromium axe WCAG 2.2 AA checks passed; Documentation Quality passed. Public CMS remains default-off and no live Laravel-to-Next Staging integration is claimed.
- PR #89 implements the provider-neutral notification outbox worker foundation. Exact code head 20e08015607983848b5b1ce8e81720083832a52a passed PHP 8.4.29 and MySQL 8.0.34 with 77 tests / 2,324 assertions on each. Composer lock is committed and composer audit reported no advisories.
- Documentation Quality CI validates the OpenAPI 3.1 contract and cross-document consistency. It does not prove live endpoint, browser session, host or provider behavior.

Still not implemented/verified: admin content-media upload/gallery storage and public delivery; full live Sanctum/CSRF/CORS/origin integration; field-level encryption and key management; approved privacy/consent/retention/deletion; numeric rate limits; provider adapter and provider-side idempotency/reconciliation; Dama-specific cron; Node/Passenger/SSR; Dama/Otragh isolation; backup/restore; Staging/rollback; manual G4 and client acceptance.

Customer request-image uploads and all request-attachment delivery are excluded from Phase 1. No request-attachment field/table/route/storage/test/UI may be added. Admin shared content-media is a separate Phase 1 capability and remains gated by approved policy and verified host/storage behavior.

All PRs remain open/unmerged. No Production deployment, DNS mutation, live SMS or real customer intake activation occurred. Issue #42 remains OPEN/BLOCKING.
