# Phase 1 Contract Conflict Reconciliation — 2026-12-14

**Project:** HM-SERVICE-001 — Dama Gostar  
**Status:** Engineering reconciliation proposal; not a client approval and not an implementation authorization  
**Related:** PR #43, PR #48, Issue #42, PRD v1.0.0, Admin Panel UX v1.0.0, Phase 1 Contract Decision Register v1.2.2  
**Scope:** Resolve cross-document contradictions where an existing canonical product baseline already determines the answer; preserve genuinely owner/client-dependent decisions as open.

## 1. Authority and method

The reconciled PRD v1.0.0 is the product baseline for Phase 1 requirements. The Admin Panel UX specification is a subordinate interaction specification and explicitly labels its status lifecycle as proposed pending backend contract confirmation. The database and API documents are technical contracts and must conform to product requirements; they must not silently broaden product scope.

This reconciliation does not create new business policy. It adopts explicit PRD requirements where another document contradicts them, and keeps any missing policy decision open. No schema migration, endpoint implementation, request intake activation, admin workflow, merge, or deployment is authorized by this document.

## 2. Conflict disposition

| ID | Topic | Reconciled baseline | Remaining gate |
|---|---|---|---|
| CON-01 | Request status vocabulary | Use the six PRD machine values exactly: `new`, `reviewing`, `contact_needed`, `in_progress`, `completed`, `cancelled`. Admin UX labels such as Contacted/Closed are not canonical and must be replaced. Do not introduce additional values. | The allowed transition graph, terminal/reopen behavior, and final Persian display labels still require owner/client review before implementation. |
| CON-02 | Service requiredness | Service is required for every submitted request, as stated by PRD §4 and acceptance criteria. Generic/no-service requests are not part of the current Phase 1 baseline. API validation and DB relation must therefore be non-null; admin list/detail must not display a generic-request fallback. | None for requiredness. The approved service catalogue remains client-dependent; only active, published services may be selectable for new requests. Historical request relations must remain preserved. |
| CON-03 | Blog vs articles | Public canonical routes remain `/blog` and `/blog/[slug]` per PRD §3. Admin content-management routes remain `/admin/blog`, `/admin/blog/new`, and `/admin/blog/[id]/edit` per the already-merged Admin UX Roadmap (PR #25). The newer Admin Panel UX draft must follow that canonical route. The API resource may be named `articles`; document this as a deliberate presentation/resource mapping, not a route conflict. No public `/articles` route is implied. | API operation paths and any redirects must be documented consistently in the eventual OpenAPI and SEO route map. |
| CON-04 | Preferred contact | The PRD defines one optional field: preferred contact **time**. It is not a preferred contact channel. Phone remains required; WhatsApp/calls are external channels and are not automatically captured. Do not add a channel selector or conflate channel and time. | The value shape remains open: exact datetime vs time window. Owner/client must choose before DB/API schema is frozen. If absolute datetime is selected, store UTC and display Asia/Tehran; if a time window is selected, use a timezone-independent enum. |
| CON-05 | Upload policy and transport | Attachment remains optional. Security proposal is JPEG/PNG/WebP, max 5 MB per image, max 3 images. For the initial bounded form, direct multipart is the preferred engineering default if verified host/request limits support it; temporary upload is a separate alternative only if evidence requires it. Private storage and per-record authorization are mandatory. | The file types/count/size are provisional, not approved. Owner/client confirmation, total request-body limit, retention/deletion, failed-upload cleanup, and host capacity remain open. No upload endpoint or migration may be frozen yet. |
| CON-06 | Admin notes | If ever included, notes are internal operational data and must never be exposed as customer-visible messaging. Current Admin UX already makes the field conditional on separate approval. | Resolved for the Phase 1 baseline: general mutable admin notes are excluded; only the optional event-scoped append-only status-history note remains. Reintroduction requires a formal owner-approved scope/data-model change. |

## 3. Required document alignment

The following edits are required before PR #43 can be considered contract-review complete:

1. Admin UX §6–7: remove “generic request”; replace the five-state proposed list with the six PRD values; retain a clear note that transition edges and reopening rules are pending approval.
2. Database design: make the service relation mandatory for new requests; retain historical service identity and prevent content deletion from cascading into requests.
3. API contract/coverage: require service on request creation; keep API `articles` mapped to public `/blog`; represent preferred contact as optional time only, with the value type explicitly unresolved.
4. Security/API upload sections: retain limits as provisional; do not describe them as approved; document direct multipart as preferred only after host-size feasibility is evidenced.
5. Admin notes: general mutable notes are excluded from Phase 1; the legacy conceptual `admin_notes` field is not authoritative. Only the optional event-scoped status-history note remains. Reintroduction requires a formal owner-approved scope/data-model change.
6. Contract register, PRD audit, Project Status, Event Log and Current Handoff: use the same dispositions and open gates.

## 4. Technical invariants that can be specified now

- Request creation must reject missing, inactive, unpublished, or unknown service identifiers.
- Request creation and initial `new` history insertion must be atomic.
- Status history is append-only through the application/API; no update/delete endpoint.
- Request history and attachments must not cascade-delete with service/content records.
- Customer attachments, if enabled after approval, remain private; random storage names and authorization on every read are required.
- Admin/request/private-media responses use `Cache-Control: private, no-store`.
- Public-safe request references must be random and must not expose sequential database identifiers.
- Unknown status values and invalid transitions must fail with stable machine-readable errors.
- No success response may be emitted until persistence commits.

## 5. Remaining owner/client decisions

- Status transition graph, terminal states and reopening rules.
- Preferred contact time shape (absolute date/time or a defined time window).
- Upload type/count/size limits and total request-body limit.
- Request, attachment and backup retention/deletion/anonymization policy.
- No Phase 1 admin-notes decision remains open. Any later reintroduction requires a separate owner-approved scope/data-model change and defined audit/edit/delete/export policy.
- Final service catalogue and verified public content.
- Host plan/domain capabilities affecting Node, PHP, MySQL, upload size, storage, workers, scheduler and backups.

Record each decision with its approver, date, evidence/source and affected documents. Do not infer approval from this engineering reconciliation.

## 6. Gate status

- Semantic reconciliation: **PARTIAL** — CON-01 vocabulary, CON-02 requiredness, CON-03 route/resource mapping, and CON-04 meaning are aligned to the PRD.
- Contract freeze: **BLOCKED** — status transitions, preferred-time representation, upload policy/retention, admin-note policy, host evidence, and machine-readable OpenAPI remain open.
- Backend, migrations, request persistence, authentication and private upload implementation: **NOT AUTHORIZED**.
- PR #43 and PR #48: remain Draft/open/unmerged until their independent review and exact-head quality gates pass.
- Exact-head CI/browser/accessibility evidence: **NOT VERIFIED**; no pass is claimed.



## Source-document alignment update — 2026-12-14



Following the dispositions above, the PR #43 branch source baselines were aligned:

- Database Design: service_id is now non-null for new requests; generic requests are excluded; only PRD status values are allowed; preferred contact is one optional time field with representation still open; general mutable admin notes are excluded from the Phase 1 baseline; reintroduction requires formal owner-approved scope/data-model change.

- API Contract: service is required; preferred contact is time rather than channel; canonical six status values are listed; public /blog and admin /admin/blog are mapped to API articles resources.

- Admin UX alignment is recorded separately in PR #48.



These are documentation contract updates only. No migration, OpenAPI file, endpoint, application code or tests were implemented. Remaining owner/client and host-dependent decisions continue to block contract freeze.

## Status-history note clarification — 2026-12-14

The PRD permits an optional note on a status-history event. This is not the same as a general editable `admin_notes` field. The Database Design retains `request_status_histories.note` only as an optional event-scoped reason tied to the actor, old/new status and timestamp; it is append-only. General freeform admin notes are excluded from the Phase 1 baseline; reintroduction requires formal owner-approved scope/data-model change. The API Contract and Admin Panel UX specification now state this distinction.

## Technical API defaults added — 2026-12-14

The API Contract and OpenAPI coverage now propose an idempotency key (UUID per logical submission, SHA-256 hash stored uniquely with the request, same-payload replay, 409 on different-payload reuse, lifetime follows request retention), deterministic page/per_page pagination (default 10, max 100), stable error codes, named rate-limit buckets, and direct multipart as preferred initial upload transport with the shared provisional PRD/Security image limits. These are engineering proposals, not a frozen OpenAPI file. Host-dependent body limits and numeric rate thresholds remain open.


## Cross-layer contract correction — 2026-12-26

The later Issue #42 audit supersedes any earlier implication that customer request-image uploads are already an approved Phase 1 capability. They are conditional and excluded from the baseline unless explicitly approved by the owner; if approved, host/proxy/PHP limits and private-storage/delivery must be evidenced before contract freeze. Until then, omit request attachment fields, relation/table, endpoint, storage objects and migrations. Historical JPEG/PNG/WebP and 5 MB × 3 values are proposals only.

Additional aligned rules:
- Preferred contact remains an optional Select; options and persisted representation are unresolved.
- `request_reference` is the proposed canonical domain/API term for the non-guessable reference, distinct from internal ID; physical column naming and customer disclosure/lookup remain unresolved.
- Request creation plus exactly one initial `new` history event is atomic. Each approved status transition plus exactly one immutable event is atomic; history-write failure rolls back; stale concurrent updates cannot overwrite newer state.
- History actor type/identity, initial system-vs-admin attribution and historical readability after administrator deactivation must be explicitly resolved; a nullable user ID alone is not a complete actor contract.
- Admin request paths are relative to `/api/v1`; canonical full paths are recorded in API Contract.

These corrections are documentation-only. Issue #42 remains OPEN/BLOCKING. No backend, migrations, upload implementation or deployment is authorized.
