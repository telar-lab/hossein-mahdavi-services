# Phase 1 Media and Redirect Operation Coverage

**Version:** 0.1.0  
**Status:** Engineering proposal for contract review; not frozen OpenAPI and not implementation authorization  
**Date:** 2026-12-14  
**Project:** HM-SERVICE-001 — Dama Gostar  
**Tracking:** Issue #55 / parent Issue #42  
**Base:** PR #53 field-level contract head `fe249676019f1c79c6d95813b26cb8bff5c15e00`

## 1. Purpose and evidence boundary

**Current scope override:** The final section titled “Phase 1 request-attachment exclusion and content-media boundary” is authoritative and supersedes all earlier candidate text in this historical proposal about request attachments, private request-file reads or request multipart uploads. Customer request-image uploads and all request-attachment delivery are excluded from Phase 1. Only admin shared content-media upload/gallery is in scope, and it remains policy/host-gated.

This review closes the gap between the field-level contract and the candidate operation inventory for media acquisition, media attachment, private request files and published-slug redirects.

It is a documentation-only contract proposal. It does not create endpoints, migrations, storage configuration, upload processing, test code, OpenAPI, or permission to collect live files. All methods and paths below remain candidates until the shared Issue #42 gates close.

The review preserves the Phase 1 boundary:
- No standalone media library, category manager or redirect manager screen.
- No customer account, technician, scheduling, work-order, invoice, payment, inventory, notification, mobile or AI module.
- Public content media and private request attachments are different security classes and lifecycles.
- Detaching a media relation is not deleting the physical file.
- No file-size, count, retention or host limit is approved by this document.

## 2. Media domain and lifecycle

### 2.1 Distinct concepts

| Concept | Meaning | Phase 1 treatment |
|---|---|---|
| Media file | Stored binary plus validated metadata | Shared technical resource for approved content media; not a user-facing library |
| Content-media relation | A service/article/settings featured image or portfolio gallery relation | Owned by the target content resource; may carry alt text, caption and display order |
| Request attachment | A private file submitted with one service request | Separate relation, private authorization and retention lifecycle |
| Staged media | Successfully uploaded but not yet attached to a saved content resource | Private; eligible for bounded orphan cleanup under a future approved policy |
| Published media | Media referenced by at least one currently published and publicly eligible content resource | Public delivery only through an explicit allowlisted media delivery policy |

Do not treat a media file as a service, article, portfolio item, request or generic attachment. A file can have more than one relation; one relation being detached must not delete a file still referenced elsewhere.

### 2.2 Proposed content-media flow

1. An authenticated administrator uploads a shared content-media file. This operation does not accept private request attachments.
2. The server validates the upload using server-side content inspection and verified host limits; it generates a storage name and keeps the media row private. A staged file is derived as a private media row with no content-media relation; no persisted staging-state column is assumed.
3. The server returns an opaque media identifier and safe metadata only. It never returns a disk path, storage key, server path or private URL.
4. A resource-specific create/update operation references the staged media identifier. The server verifies that the media is content-class and compatible with the target relation, and that the administrator may attach it.
5. The resource and relation are committed transactionally. Portfolio gallery order/alt/caption are persisted as relation data.
6. Publication of a resource makes only the media needed by that published resource eligible for public delivery. Draft/unpublished references remain inaccessible publicly.
7. Detach removes only the relation. Physical purge is a separate, retention-approved, reference-aware operation and is not part of ordinary Phase 1 CRUD.

This staged flow is a candidate. If verified hosting constraints require direct resource-bound upload instead, the API contract may collapse steps 1–4 while retaining the same authorization, lifecycle and rollback invariants.

### 2.3 Content-media class boundary

The existing logical `media_files` model records `visibility` as public/private but does not define a persisted `purpose` or staging-state field. This proposal does not silently add either column.

- `adminMediaUpload` is exclusively for shared content media; request attachments are submitted through the separate public request flow.
- Resource-specific attach operations validate that the media record is eligible for the requested content relation (featured media, gallery image, logo or Open Graph media).
- A staged/unattached admin content upload is derived from a private media row with no content-media relation. It is not a new persisted lifecycle status or a request attachment.
- Request intake must persist the request and its `service_request_attachments` relations atomically; if storage is written before the DB transaction, a failed transaction must trigger compensating object cleanup so no unattached durable request-media row remains.
- Media class is enforced from the relation lifecycle and server-side operation path, not a persisted purpose column. A media row must never be linked across request-attachment and public-content relation classes.
- Public eligibility is derived from at least one approved, published content relation; a client cannot set `visibility=public`.
- The server must prevent a request-attachment relation from being reused as public content media. If future requirements need explicit media purpose/state, that schema change must be reviewed separately against the DB and FK contracts.

## 3. Candidate operation additions and clarifications

| Candidate operation ID | Method / path or layer | Auth / protection | Contract detail |
|---|---|---|---|
| `adminMediaUpload` | POST `/api/v1/admin/media` | Admin session + CSRF; upload rate/size limits once approved | Multipart upload for shared content media only. Stores the media private and returns an opaque id plus safe metadata. Request attachments are excluded. No browse/list/purge API is implied. |
| `adminServiceCreate` / `adminServiceUpdate` | Existing resource operations | Admin session + CSRF | Accept optional `featured_media_id`; validate media class, existence and relation compatibility in the same transaction as the resource mutation. |
| `adminPortfolioCreate` / `adminPortfolioUpdate` | Existing resource operations | Admin session + CSRF | Accept optional `featured_media_id`; validate media class and publication requirements. |
| `adminPortfolioImageAttach` | Existing POST gallery relation | Admin session + CSRF | Attach an eligible media id to one portfolio project; persist alt text, caption and order. Enforce ownership/eligibility and unique or deterministic ordering policy. |
| `adminPortfolioImageUpdate` | Existing PATCH gallery relation | Admin session + CSRF | Update relation-level alt/caption/order only; cannot change the underlying file or its privacy class. |
| `adminPortfolioImageDetach` | Existing DELETE gallery relation | Admin session + CSRF | Remove one relation only; do not delete the media file. |
| `adminArticleCreate` / `adminArticleUpdate` | Existing resource operations | Admin session + CSRF | Accept optional `featured_media_id`; validate media class and publication eligibility. |
| `adminSettingsUpdate` | Existing settings PATCH | Admin session + CSRF | Accept logo/Open Graph media references only through the typed settings allowlist; validate media class and public eligibility. |
| `publicMediaRead` | Public delivery layer; exact URL strategy pending | Public read only for published/eligible references | Serve approved public media only. Must not expose staged media, private request attachments, drafts or unapproved assets. Exact path/cache/CDN policy depends on host evidence. |
| `adminRequestAttachmentRead` | Existing GET `/api/v1/admin/service-requests/{id}/attachments/{attachmentId}` | Admin session + per-request authorization | Private delivery, no-store; every read rechecks the request-to-attachment relation. |
| `publicServiceRequestCreate` | Existing POST `/api/v1/service-requests` | Public + rate limit + required idempotency | If owner-approved uploads remain in Phase 1 and host limits allow it, accepts request attachments in the same submission. Request files are never created through `adminMediaUpload`. |

### 3.1 Upload response boundary

Candidate response fields:
- opaque `id`;
- validated media type;
- byte size;
- upload timestamp;
- optional safe display filename.

Never return:
- filesystem path, disk name, object-storage key, internal host path;
- private URL or signed URL in a persistent admin DTO;
- raw file contents;
- uploader secrets or internal storage configuration.

Exact MIME allowlist, file signature/decoder policy, image dimensions, file count, byte limits, request-body limits and processing behavior remain blocked by owner approval and purchased-host/proxy/PHP evidence.

### 3.2 Attachment and ownership invariants

- Uploading requires an authenticated admin session, CSRF protection and rate limiting.
- Resource mutation verifies media existence, content-media class, current relation state and target resource compatibility server-side.
- A media id supplied by a client is never proof of authorization.
- Public content media cannot be attached to a request as a private customer attachment, and request attachments cannot be referenced by public content.
- Public eligibility derives from approved content publication and relation state; a client cannot set `visibility=public`.
- Private request attachment delivery checks both the administrator session and the exact request/attachment relation on every read.
- All admin, request and private-media responses use `Cache-Control: private, no-store`.
- Failed resource persistence must not leave an indefinitely accessible staged file. Cleanup timing and retry semantics require an approved retention/host policy; cleanup must be idempotent and auditable.
- Do not implement a general media search, browse, edit-metadata or purge console without a scope change.

## 4. Request attachment flow remains separate

The public request flow is not the admin content-media flow.

Candidate request submission:
- Required request fields remain full name, phone, service, city and area.
- Attachments remain optional and subject to explicit owner approval.
- If direct multipart submission is supported by verified PHP/proxy/request-body limits, request creation, attachment relation creation and initial status-history event must commit consistently; failed submissions must not leave accessible orphan files.
- If direct multipart is not viable, a separately designed temporary-upload token flow is required. Do not silently reuse the admin staged-media endpoint.
- Candidate JPEG/PNG/WebP, 5 MB per file and maximum 3 files remain provisional only; they are not approved limits.
- Request attachments are private and never served through the public content-media delivery layer.

## 5. Redirect mutation contract

Redirects are supporting behavior of published slug changes, not a standalone CRUD resource or admin screen.

### 5.1 Mutation boundary

For each resource with published slugs (service, portfolio project, article):
- The existing resource update operation detects whether a currently published resource's canonical slug changes.
- In the same database transaction, validate the new slug, reserve the old path as a redirect source, and persist the new slug plus redirect record.
- If the new slug conflicts, the old path is already reserved incompatibly, or the redirect would self-loop or create a cycle/chain forbidden by the policy, reject the whole mutation. The resource slug and redirect record must not diverge.
- Draft-only slug edits do not create public redirects unless an explicit later rule requires it.
- Revalidation/cache invalidation occurs after successful commit. A failed transaction must not publish a redirect or invalidate public cache as if it succeeded.

### 5.2 Candidate server-layer operation

`publicRedirectResolve` remains a Next.js server/route resolution concern, not necessarily a Laravel API endpoint. It must:
- resolve only normalized same-site paths under the approved redirect policy;
- return the approved 301/302 behavior for an active redirect;
- reject/stop loops, chains and unsafe external destinations;
- never resolve a draft/private destination;
- preserve canonical URL and sitemap behavior after publication changes.

Manual redirect creation/edit/delete, bulk import and redirect analytics remain out of Phase 1.

## 6. Cross-document reconciliation

| Source | Required consistency |
|---|---|
| Field-Level Contract Register | `featured_media_id`, logo/Open Graph references and private attachment metadata must map to the operations above; no storage path or private URL in DTOs |
| Admin API Operation Inventory | Add `adminMediaUpload`; clarify resource-specific attach validation, public media delivery layer and atomic redirect mutation behavior |
| Database Design | Existing `media_files.visibility` is public/private. Staged means private with no content relation; no purpose or lifecycle-state column is assumed. Media file, content relation and request attachment remain distinct; no cascade purge. |
| FK/Delete Matrix | RESTRICT/reference checks remain authoritative; relation detach does not imply media-row or binary deletion |
| Query/Index Plan | Any staged/orphan cleanup or reverse-reference query must be justified by the approved retention flow; do not add purge indexes pre-emptively |
| Contract Test Matrix | Add explicit upload validation, staged/private, attachability, cross-class isolation, public eligibility, private authorization, orphan cleanup and atomic slug/redirect cases |
| Security baseline | Validate file signatures/content, defend against path traversal/polyglots, use generated storage names, enforce CSRF/rate limits and private no-store delivery |

## 7. Required test-design additions

These are proposed acceptance scenarios, not executable tests:

| ID (candidate) | Scenario | Expected result | Gate |
|---|---|---|---|
| MED-014 | Unauthenticated admin media upload | Reject; no file or media row persists | Implementation |
| MED-015 | Upload with unsupported MIME type or invalid file signature | Reject; no public file is created | Owner media policy + implementation |
| MED-016 | Attach request-attachment or otherwise incompatible media to a content relation | Reject; resource remains unchanged | Implementation |
| MED-017 | Attach staged media then save resource | Relation and resource update commit atomically | Implementation |
| MED-018 | Resource save fails after upload | Staged object remains private and enters bounded idempotent cleanup | Host + retention policy |
| MED-019 | Draft resource references uploaded media | Public media delivery denies access | Implementation |
| MED-020 | Published resource references approved media | Public delivery succeeds without exposing storage metadata | Implementation |
| MED-021 | Request attachment id supplied to content media endpoint | Reject cross-class access | Implementation |
| MED-022 | Content media id supplied to request attachment relation | Reject cross-class access | Implementation |
| MED-023 | Private attachment read without exact request authorization | Reject and return safe response; no-store | Implementation |
| MED-024 | Detach media used by another resource | Remove only target relation; keep file and other relation | Implementation |
| RED-005 | Published service/article/portfolio slug changes | Resource and redirect commit atomically | Implementation |
| RED-006 | Redirect source/new slug collision or self-loop/cycle | Reject entire mutation; no partial update | Implementation |
| RED-007 | Draft slug changes | No public redirect is created by default | Contract |
| RED-008 | Cache revalidation after successful slug change | Revalidate only after commit; canonical old path resolves safely | Implementation |

Existing IDs MED-001–013 and RED-001–004 must be checked for overlap before adopting these candidate IDs. Renumbering must not silently break prior references.

## 8. Open decisions and evidence

1. Client/owner approval that request images remain in Phase 1 and approval of permitted content, quantity and size.
2. Exact purchased host, PHP upload/post limits, proxy limits, storage permissions, Node runtime and public/private delivery capability.
3. Whether shared content upload is direct resource-bound or staged; choose based on verified host behavior and UX.
4. Exact media MIME allowlist, decoder/signature validation, image dimensions, transformation/metadata stripping and malware-scanning expectations.
5. Staged-file expiry, orphan cleanup schedule, retry/dead-letter behavior and audit retention.
6. Public media URL, cache headers, CDN behavior and invalidation strategy.
7. Redirect permanence/temporary status, chain policy, collision reservation and cache revalidation mechanism.
8. Owner approval of public content and all uploaded business imagery before publication.

Issue #42 remains open. The client decision request is not sent and no owner approval is inferred. Hosting is not purchased/verified. No endpoint, schema, migration, test suite, OpenAPI or deployment is created by this proposal.

## 9. Validation record

- Operation inventory reviewed against field-level contract, admin UX, DB design, FK/delete matrix, query/index plan and contract-test matrix: documentation review only.
- Candidate missing operation identified: shared admin content-media upload/create.
- Redirect behavior clarified as an atomic side effect of resource slug mutation plus a public server-layer resolver.
- OpenAPI created/validated: No.
- Automated tests created/executed: No.
- Migrations/application code changed: No.
- Host/Production accessed: No.
- Exact-head CI PASS: Not claimed.


## 10. Superseding owner-authorized Phase 1 boundary — 2026-12-27

This section supersedes any earlier candidate language in this document that discusses optional customer request attachments, direct multipart request submission, temporary request-upload tokens, private request-attachment delivery or request attachment acceptance as a Phase 1 possibility.

Customer request-image uploads and all request attachment delivery are excluded from Phase 1. Do not create request attachment fields, relation/table, migration, endpoint, storage object, UI control, temporary-upload token, or admin attachment read route. Historical JPEG/PNG/WebP, 5 MB/file and maximum-three proposals are not approved and must not be encoded as limits. Reintroduction requires a formal phase/scope change and a separate privacy, security, database, host and retention review.

The only media upload operation in this phase is POST /api/v1/admin/media for shared content media used by services, portfolio, articles and approved settings assets. It is authenticated + CSRF-protected, private by default, server-inspected and returns safe metadata only. MIME allowlist, byte/dimension/body limits, processing, storage provider, orphan cleanup and retention remain gated by approved content-media policy and verified host/proxy/PHP evidence.

Public media delivery is relation/publication-aware and cannot expose staged/private assets. The exact public URL/cache/CDN route remains host-gated. No standalone media library/purge screen exists. Gallery detach removes only the relation, not the underlying file.

Redirect behavior is a supporting side effect of published service/portfolio/article slug changes: old-path reservation and redirect persistence occur in the same DB transaction as the slug change; collision, self-loop or prohibited chain/cycle rejects the whole mutation; revalidation occurs only after commit. Next.js resolves the path. Manual redirect CRUD remains excluded.
