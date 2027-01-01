# Database Design — HM-SERVICE-001

**Version:** 1.0.1 — reconciled logical model  
**Status:** Logical model aligned with accepted ADR-0001 and Phase 1 data contracts; schema implementation may proceed for the defined Phase 1 entities. Policy-dependent retention/deletion automation remains blocked until retention, legal-hold and backup-expiry decisions are approved; no durations or destructive cleanup behavior may be inferred.

## 1. Design principles

Use a relational schema, normalized entities, foreign keys, explicit indexes, timestamps, publication states, audit history, safe deletion rules, and private/public media separation. Avoid speculative generic tables for future modules. Use migrations and keep development/staging/production data isolated.

**Future-phase readiness is mandatory:** Phase 1 schema decisions must preserve additive paths for the later capabilities documented in the roadmap without implementing those capabilities prematurely. Preserve stable identifiers, historical relationships and lifecycle boundaries; avoid destructive cascades and database designs that bind unrelated domains together. Future entities must be introduced only after their owner, lifecycle, relationships, privacy/retention, invariants, query patterns and migration plan are documented. Review every schema change against `docs/04-architecture/ARCHITECTURE-EVOLUTION-AND-FUTURE-PHASE-READINESS.md`.

Preferred DB direction is MySQL 8-compatible, subject to target-host verification.

## 2. Core entities

### users
Administrator identity: id, name, email, optional phone, password hash, role, is_active, email_verified_at if needed, timestamps. No public registration. Disable accounts rather than hard-delete.

### service_categories
id, name, slug, description, display_order, is_active, timestamps. Unique slug.

### services
id, category_id nullable, title, slug, summary, description, featured_media_id nullable, status (draft/published/archived), is_active, display_order, SEO title/description, canonical URL if required, published_at, timestamps, deleted_at.

Status and activation are independent. Only active + published records are public and selectable in the request form.

### service_requests
id, request_reference (NOT NULL, unique, server-generated cryptographically random opaque reference with at least 128 bits of entropy; fixed 22-character Base58 encoding; independent of internal id), full_name, normalized_phone, service_id (NOT NULL), city, area, address nullable, description nullable, preferred_contact_time nullable (stable enum: morning, midday, afternoon; respectively 08:00–12:00, 12:00–16:00, 16:00–20:00 Asia/Tehran), idempotency_key_hash (unique, required for public create; SHA-256 of client UUID key), idempotency_payload_fingerprint (HMAC-SHA-256 of canonical normalized allowlisted payload), idempotency_fingerprint_version (canonicalization/key version), status, timestamps, deleted_at. Freeform admin notes are excluded from the Phase 1 schema baseline; reintroduction requires formal owner-approved scope/data-model change.

City, area and service are required for every submitted request. Generic/no-service requests are excluded from the Phase 1 PRD baseline. service_id must reference a service that is active and published at submission time; preserve historical service linkage and do not cascade-delete requests when content is archived. Address, description and preferred contact time are nullable. The UI preference is an optional Select with stable wire/database enum values `morning`, `midday`, `afternoon`, respectively representing 08:00–12:00, 12:00–16:00, 16:00–20:00 Asia/Tehran; persist the enum, not a date/time booking. Null means no preference. The selection is not an appointment or callback guarantee. Every accepted request must receive a server-generated, unique, cryptographically random non-guessable `request_reference` with at least 128 bits of entropy, encoded as a fixed 22-character Base58 value, independent of the internal primary key. Generation and persistence are required; customer-facing disclosure is approved in the acceptance response/success screen and transactional SMS; no public lookup endpoint is included, and the reference alone is never authorization. Never expose sequential primary keys or treat the reference alone as authorization. The logical field name `request_reference` is established; physical column naming is finalized with the schema freeze. The idempotency key hash is unique and inserted atomically with the request; store no raw key. The payload fingerprint is an HMAC-SHA-256 using a server-side secret, not an unkeyed hash of low-entropy customer fields. Store its canonicalization/key version with it; never store the secret or log the fingerprint. Retain the matching verification key for the idempotency-record lifetime. These fields let concurrent/retried same-key submissions distinguish a replay from a payload conflict. Exact canonicalization and key-rotation rules must be frozen before implementation.

### service_request_attachments — excluded from Phase 1
Customer request attachments are excluded from Phase 1. Do not create a request-attachment table, attachment columns, upload endpoint, storage objects or migrations. Reintroduction is a future formal scope/phase change only; it requires verified host/proxy/PHP/total-body/private-storage evidence and a separately reviewed data lifecycle/authorization contract.

### request_status_histories
id, service_request_id, actor_type enum(system, admin) NOT NULL, actor_user_id nullable FK to administrator users with ON DELETE SET NULL, actor_label_snapshot (short non-PII label), old_status, new_status, note nullable, created_at. Immutable history. Initial new event actor_type=system with actor label «سامانه»; admin-driven transitions actor_type=admin with actor_user_id and label «مدیر». Administrator deactivation revokes sessions but preserves the account/history. If controlled account erasure is required, SET NULL preserves the event and the non-PII role label; no history cascade or hard-delete endpoint. The optional note is scoped to the specific status-change event and is not a general admin-notes field. Insert request + initial `new` event atomically. Each approved status transition and exactly one immutable history event must commit in one transaction; history-write failure rolls back the status change. Use concurrency control so stale updates cannot overwrite newer status.

### portfolio_projects
id, title, slug, summary, description, service_id nullable, featured_media_id nullable, project_date nullable, status, display_order, SEO fields, timestamps, deleted_at.

### portfolio_images
id, portfolio_project_id, media_file_id, alt_text, caption, display_order.

### article_categories
id, name, slug, description, display_order, is_active, timestamps.

### articles
id, title, slug, summary, content, featured_media_id nullable, category_id nullable, author_user_id nullable, status, SEO title/description, published_at, timestamps, deleted_at.

### media_files
id, original_name, stored_name, disk, path, MIME type, extension, size_bytes, visibility (public/private), uploaded_by nullable, timestamps. Visibility is not authorization by itself; private file delivery must check access.

### business_settings
Singleton configuration for business/display name, owner name, introduction, description, phone numbers, WhatsApp, email, address, city, service areas, hours, coordinates where verified, logo/media references, social links, timestamps. Use structured validated fields; JSON only where it provides clear value.

### notification_templates
id, event_key, channel, locale, version, canonical template body, nullable provider_template_id, approval/status metadata, timestamps. Unique event_key + channel + locale + version. Provider template IDs are adapter configuration; template changes create a new version and require provider approval where applicable.

### notification_outbox
id, stable event_key, aggregate_type/id, unique notification_key_hash, recipient_type, protected recipient reference, template_version_id, minimized/encrypted payload snapshot where necessary, delivery status, available_at, lease_expires_at, timestamps. Insert notification intents in the same transaction as the business event; workers deliver asynchronously. Never store provider credentials or unnecessary request PII.

### notification_attempts
id, notification_id, attempt_number, provider_key, nullable provider_message_id, sanitized provider status/result class, submitted/completed/next_retry timestamps. Unique notification_id + attempt_number. Provider attempts are children of one logical notification; no blind duplicate send after ambiguous provider timeout.

### notification_preferences / suppression
Phase 1 stores only the suppression/configuration state required for transactional notices. Marketing consent is excluded and must remain a separate future opt-in with purpose, channel, source, timestamp, policy version and revocation history.

### redirects
id, source_path, destination_path, status_code (301/302), is_active, timestamps. Unique source path, loop prevention, and safe redirect validation.

## 3. Relationships and deletion

- Service category → services.
- Service → service requests and portfolio projects.
- Service request → status history. No request-attachment relation exists in Phase 1.
- Portfolio project → portfolio images.
- Article category → articles.
- Media → approved content and gallery relations only. Customer request-attachment relations are excluded from Phase 1.
- User → content author/uploader and request status history.

Use soft deletion for content where recovery/history matters. Never cascade-delete historical requests because a service is removed. Preserve request status history. Physically delete a media file only when no records reference it and retention rules permit it. Use transactions for multi-record status operations. No customer request-attachment transaction exists in Phase 1. Status updates must use a concurrency-safe conditional update/locking strategy so stale writers cannot overwrite newer state.

## 4. Data standards

Use unsigned BIGINT or equivalent stable identifiers where supported. Use DECIMAL for future monetary values; do not use floating-point for money. Normalize phone numbers consistently. Store timestamps consistently (UTC recommended) and convert for Persian/Iran display. Use only the canonical PRD status values: new, reviewing, contact_needed, in_progress, completed, cancelled. Validate values and transitions in application logic; the owner-authorized Phase 1 transition graph is: new → reviewing/cancelled; reviewing → contact_needed/in_progress/cancelled; contact_needed → reviewing/in_progress/cancelled; in_progress → contact_needed/completed/cancelled; completed and cancelled are terminal by default. Reopening is not allowed in Phase 1. Use JSON only for bounded, evolving settings that do not need relational querying.

## 5. Indexes

At minimum review indexes for unique slugs, the eventual unique non-guessable request-reference field (proposed domain term: `request_reference`), normalized phone, status, created_at, published_at, foreign keys, and redirects source_path. Final index definitions depend on approved query patterns and host MySQL evidence. Add composite indexes based on actual list/filter query patterns and EXPLAIN review.

## 6. Privacy and retention

Request data, notification metadata and audit history are private. Define lawful basis, retention period, deletion/anonymization workflow, access logging and backup retention before Production. Customer request attachments are excluded from Phase 1. Do not log full request payloads or unnecessary personal data. Backups must be access-controlled.

## 7. Future entities — not Phase 1

Customers/accounts, technicians, appointments, work orders, invoices, payments, products, inventory, equipment and expenses remain future concepts only. Transactional notifications are now a Phase 1 product capability with a provider-neutral logical model defined in PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md; implement only after the broader contract/host gates and exact schema/API/test design are complete. Do not create speculative CRM, marketing-campaign or customer-preference tables beyond that bounded notification scope.

## 8. Acceptance criteria for implementation

Schema supports all agreed Phase 1 journeys; required/optional fields match PRD; FK and delete behavior are explicit; customer request attachments are excluded from Phase 1; status history is immutable and transactional; indexes match queries; migrations run and rollback in tests; no unconfirmed client data is seeded into Production.


## 9. Notification data safeguards

The Phase 1 transactional notification model is specified in docs/04-architecture/PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md. Keep outbox intent atomic with the originating request/status transaction; provider delivery remains asynchronous and must never roll back the business transaction. Encrypt/minimize recipient and payload snapshots, avoid storing rendered SMS bodies by default, protect provider credentials outside the database, and define retention/deletion across notification metadata, receipts and backups before Production. This logical addition is a design baseline, not a migration or schema freeze.


## 10. Content API field and lifecycle reconciliation — 2026-12-27

The Phase 1 API field contract is represented by OpenAPI 3.1 (62 unique operationIds across 52 paths). This addendum clarifies physical-model boundaries; it does not authorize migrations before host/evidence gates.

- Service lifecycle remains status (draft/published/archived) plus independent is_active. Only published + active rows are publicly visible/selectable. Category is nullable. Service slug changes on published rows require an atomic redirect record.
- Portfolio projects have optional service relation and project_date, plus featured_media_id. portfolio_images is a relation with media_file_id, alt_text, caption and display_order. Detach deletes only the relation; it never deletes the media_files row/file.
- Articles have one nullable category_id, not a many-to-many junction. Do not add tags, author account management or multi-category fields in Phase 1.
- business_settings is a singleton with structured validated fields for business identity, contact methods, address/public visibility, service areas, weekly hours, official social links, logo/Open Graph media and SEO defaults. Avoid an opaque unvalidated settings blob. Verification/approval state is server-controlled and not writable through public/admin settings DTOs.
- Rich-text description/content fields are stored as content strings only after strict server-side semantic sanitization. Storage alone is not a security boundary; rendering must use sanitized canonical output.
- media_files rows created by admin content upload are private by default. A staged upload is a private media row with no content relation; no extra staging-purpose/status column is assumed. MIME/decoder, byte/dimension/body limits, processing, orphan cleanup and retention require approved media policy and verified host/proxy/PHP limits. No request attachments.
- Public media visibility is derived from approved published content relations; a client cannot set a media row public directly. Public URL/cache/CDN delivery remains host-gated. Storage paths, disk names and stored filenames are never API fields.
- Redirect rows are supporting records for published slug changes. Insert/update the redirect and content slug in one transaction; reject collisions, self-loops and prohibited cycles/chains. Draft-only slug edits do not create public redirects. Next.js resolves redirects; no standalone admin redirect CRUD is in scope.

Customer request-image upload and request-attachment delivery remain excluded: no table, relation, field, endpoint, storage object, UI or migration. The old JPEG/PNG/WebP/5 MB/max-three proposal is unapproved and superseded.


## 11. Data lifecycle and privacy alignment — 2026-12-28

The logical entities and relationships in this document must be implemented against the data classification and lifecycle controls in [Data Lifecycle and Privacy Controls](../07-security/DATA-LIFECYCLE-AND-PRIVACY-CONTROLS.md). In particular:

- Request personal fields, status-history notes, idempotency metadata, notification recipients/payload snapshots/attempts, administrator sessions, media metadata, logs and backups have distinct purposes and access boundaries.
- Request retention, history retention/redaction, idempotency expiry/tombstone behavior, notification/provider receipt retention, legal holds, log retention and backup expiry remain unapproved. No numeric duration or indefinite-retention default is authorized.
- A future deletion/anonymization workflow must cover linked request history and notification data according to the approved policy. Backup restore must include a tested reconciliation process so previously completed deletions are not silently undone.
- Do not implement destructive cleanup jobs or automatic retention schedulers until policy values/triggers are approved. This section does not freeze migrations or claim runtime behavior.


## 12. Implemented Phase 1 persistence checkpoint — 2026-12-28

The first Laravel migration is `apps/api/database/migrations/2026_12_28_000001_create_phase1_request_tables.php`. It creates:

- `users`, `password_reset_tokens`, `sessions`
- `service_categories`, `services`
- `service_requests` with physical `request_reference`, `normalized_phone`, service-title snapshot, unique idempotency key digest, HMAC payload fingerprint and fingerprint version
- `request_status_histories` with restrictive request FK and nullable administrator FK
- `notification_templates` with unique event/channel/locale/version
- `notification_outbox` with stable event key, dedupe digest, encrypted recipient reference, nullable approved template-version FK and encrypted minimal payload snapshot
- `notification_attempts` with per-notification unique attempt number and sanitized provider result metadata

The public intake transaction persists request + initial `new` history + `request.accepted.customer` outbox intent atomically. It does not send SMS. The outbox row has no template version until an approved template is provisioned; no worker is registered. The internal `request.created.internal` event is not enqueued until staff recipients are verified and enabled.

Implementation constraints introduced in the first schema slice: `full_name`, `normalized_phone`, `city`, and `area` use 255-character columns; phone normalization is trim-only and does not assume a national numbering plan. OpenAPI 3.1 now states these limits. MySQL 8 integration, concurrency behavior, production indexes/query plans, migration rollback, data retention and restore remain subject to exact-head tests and Issue #42 evidence.


## Revision-bound article publication approvals — Issue #108

The `articles` row stores a canonical `content_revision_hash` and separate current technical/editorial approval revision hashes with actor/timestamp references. Any material edit changes the content hash; approvals remain tied to the old hash and no longer authorize public visibility. Published articles are returned to Draft on a material edit.

The append-only `article_publication_reviews` table records technical/editorial decisions, reviewer identity, qualification statement (technical only), exact revision hash, outcome, notes and timestamps. Separate user-ID allowlists are empty by default and must only be configured after owner approval of the qualification/authority policy. Public list/detail/category queries require both approval hashes to equal the current content hash. See `docs/01-product/ARTICLE-PUBLICATION-REVIEW-GATE-2026-12-31.md`.


## Slug redirect integrity

The `slug_redirects` table has a unique key on `(resource_type, old_slug)` and an index on `(resource_type, target_id)`. Redirects point directly to a stable target ID; no redirect-to-slug chains are stored. Service, Article and Portfolio renames write the resource slug and redirect in one transaction. Reclaiming the same resource's alias deletes that alias before saving the new current slug; an alias owned by another resource is a conflict. Public resolution checks current slug first and returns at most one redirect hop, only to a currently public target.
