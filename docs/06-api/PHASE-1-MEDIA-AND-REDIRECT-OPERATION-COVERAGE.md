# Phase 1 Media and Redirect Operation Coverage

**Version:** 0.1.0  
**Status:** Engineering proposal for contract review; not frozen OpenAPI and not implementation authorization  
**Date:** 2026-12-14  
**Project:** HM-SERVICE-001 — Dama Gostar  
**Tracking:** Issue #55 / parent Issue #42  
**Base:** PR #53 field-level contract head `fe249676019f1c79c6d95813b26cb8bff5c15e00`

## 1. Purpose and evidence boundary

This review closes the gap between the field-level contract and the candidate operation inventory for shared content-media acquisition/relations and published-slug redirects.

It is a documentation-only contract proposal. It does not create endpoints, migrations, storage configuration, upload processing, test code, OpenAPI, or permission to collect live files. All methods and paths below remain candidates until the shared Issue #42 gates close.

The review preserves the Phase 1 boundary:
- No standalone media library, category manager or redirect manager screen.
- No customer account, technician, scheduling, work-order, invoice, payment, inventory, notification, mobile or AI module.
- Shared content media is the only media-upload capability in Phase 1. Customer request-image uploads and all request-attachment delivery are explicitly excluded.
- Detaching a media relation is not deleting the physical file.
- No file-size, count, retention or host limit is approved by this document.

## 2. Media domain and lifecycle

### 2.1 Distinct concepts

| Concept | Meaning | Phase 1 treatment |
|---|---|---|
| Media file | Stored binary plus validated metadata | Shared technical resource for approved content media; not a user-facing library |
| Content-media relation | A service/article/settings featured image or portfolio gallery relation | Owned by the target content resource; may carry alt text, caption and display order |
| Customer request attachment | A customer-uploaded file submitted with a service request | Explicitly excluded from Phase 1; no request attachment field, table, relation, endpoint, storage, UI or migration |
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

- `adminMediaUpload` is exclusively for shared content media. Customer request attachments are not accepted through this or any other Phase 1 endpoint.
- Resource-specific attach operations validate that the media record is eligible for the requested content relation (featured media, gallery image, logo or Open Graph media).
- A staged/unattached admin content upload is derived from a private media row with no content-media relation. It is not a new persisted lifecycle status or a request attachment.
- Request intake is JSON-only for the approved Phase 1 fields. No `service_request_attachments` relation or customer-upload storage lifecycle exists in Phase 1.
- Media class is enforced from the content relation lifecycle and server-side operation path, not a persisted purpose column. Do not introduce a request-attachment media class in Phase 1.
- Public eligibility is derived from at least one approved, published content relation; a client cannot set `visibility=public`.
- Any future customer attachment capability requires a formal scope/change record and a separate privacy, storage, retention, authorization and schema review; it is not part of this contract.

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
| `publicMediaRead` | Public delivery layer; exact URL strategy pending | Public read only for published/eligible references | Serve approved public content media only. Must not expose staged media, drafts or unapproved assets; customer request-file delivery is excluded from Phase 1. Exact path/cache/CDN policy depends on host evidence. |
| `publicServiceRequestCreate` | Existing POST `/api/v1/service-requests` | Public + rate limit + required idempotency | JSON-only request submission for the approved Phase 1 fields; no multipart body, attachment field, upload token or customer file storage. |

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

### 3.2 Content-media relation and ownership invariants

- Uploading requires an authenticated admin session, CSRF protection and rate limiting.
- Resource mutation verifies media existence, content-media class, current relation state and target resource compatibility server-side.
- A media id supplied by a client is never proof of authorization.
- Customer request attachments are excluded; there is no request-file relation or cross-class attach operation in Phase 1.
- Public eligibility derives from approved content publication and relation state; a client cannot set `visibility=public`.
- Admin/private content-media responses use `Cache-Control: private, no-store` until a media relation is approved for public delivery.
- Failed resource persistence must not leave an indefinitely accessible staged file. Cleanup timing and retry semantics require an approved retention/host policy; cleanup must be idempotent and auditable.
- Do not implement a general media search, browse, edit-metadata or purge console without a scope change.

## 4. Customer request attachments — explicitly excluded

Customer request-image uploads and all request-attachment delivery are outside Phase 1 by the later owner decision recorded in the current Project Rules and Issue #42. Do not add request attachment fields, multipart submission, temporary-upload tokens, tables, relations, endpoints, storage, admin read routes, UI, tests or migrations. The public request endpoint remains JSON-only for the approved request fields. Shared admin content-media is a separate capability and does not create an upload facility for customers.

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
| Database Design | Existing `media_files.visibility` is public/private. Staged means private with no content relation; no purpose or lifecycle-state column is assumed. Media file and content-media relation remain distinct; no customer request attachment model/relation is in Phase 1; no cascade purge. |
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
| MED-016 | Attach unknown, missing or ineligible media to a content relation | Reject; resource remains unchanged | Implementation |
| MED-017 | Attach staged media then save resource | Relation and resource update commit atomically | Implementation |
| MED-018 | Resource save fails after upload | Staged object remains private and enters bounded idempotent cleanup | Host + retention policy |
| MED-019 | Draft resource references uploaded media | Public media delivery denies access | Implementation |
| MED-020 | Published resource references approved media | Public delivery succeeds without exposing storage metadata | Implementation |
| MED-024 | Detach media used by another resource | Remove only target relation; keep file and other relation | Implementation |
| RED-005 | Published service/article/portfolio slug changes | Resource and redirect commit atomically | Implementation |
| RED-006 | Redirect source/new slug collision or self-loop/cycle | Reject entire mutation; no partial update | Implementation |
| RED-007 | Draft slug changes | No public redirect is created by default | Contract |
| RED-008 | Cache revalidation after successful slug change | Revalidate only after commit; canonical old path resolves safely | Implementation |

MED-001–009 are retired from Phase 1 because they covered customer request attachments/private delivery. MED-021–023 are also retired because they asserted cross-class request-attachment operations. Keep these identifiers reserved; do not reuse them. MED-010–020 and MED-024 apply only to shared content media. RED-001–004 remain the existing redirect scenarios; RED-005–008 extend them.

## 8. Open decisions and evidence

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
- Owner-decision reconciliation: customer request-image uploads and request-attachment delivery removed from Phase 1; request submission remains JSON-only.
- Redirect behavior clarified as an atomic side effect of resource slug mutation plus a public server-layer resolver.
- OpenAPI created/validated: No.
- Automated tests created/executed: No.
- Migrations/application code changed: No.
- Host/Production accessed: No.
- Exact-head CI PASS: Not claimed.
