# Database Design — HM-SERVICE-001

**Version:** 1.0.0 — reconciled baseline  
**Status:** Logical model; migrations must wait for architecture and retention decisions.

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
id, tracking_code, full_name, normalized_phone, service_id (NOT NULL), city, area, address nullable, description nullable, preferred_contact_time nullable (representation pending), idempotency_key_hash (unique, required for public create; SHA-256 of client UUID key), status, timestamps, deleted_at. Freeform admin notes are excluded from the Phase 1 schema baseline; reintroduction requires formal owner-approved scope/data-model change.

City, area and service are required for every submitted request. Generic/no-service requests are excluded from the Phase 1 PRD baseline. service_id must reference a service that is active and published at submission time; preserve historical service linkage and do not cascade-delete requests when content is archived. Address, description and preferred contact time are nullable. Preferred-time representation (absolute datetime vs time window) remains open and must not be encoded as competing alternatives. The idempotency key hash is unique and is inserted atomically with the request; store no raw key. Tracking code must be unique and non-guessable; do not expose sequential primary keys as public references.

### service_request_attachments
id, service_request_id, media_file_id, display_order, created_at. This explicit relation is required for optional customer images. Define FK behavior and ensure deletion/retention policy does not orphan private files.

### request_status_histories
id, service_request_id, changed_by_user_id nullable for system events, old_status, new_status, note nullable, created_at. Immutable history. The optional note is scoped to the specific status-change event and is not a general admin-notes field. Insert history and update request status in one DB transaction, including the initial `new` event.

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

### redirects
id, source_path, destination_path, status_code (301/302), is_active, timestamps. Unique source path, loop prevention, and safe redirect validation.

## 3. Relationships and deletion

- Service category → services.
- Service → service requests and portfolio projects.
- Service request → attachments and status history.
- Portfolio project → portfolio images.
- Article category → articles.
- Media → content and attachment relations.
- User → content author/uploader and request status history.

Use soft deletion for content where recovery/history matters. Never cascade-delete historical requests because a service is removed. Preserve request status history. Physically delete a media file only when no records reference it and retention rules permit it. Use transactions for multi-record status and attachment operations.

## 4. Data standards

Use unsigned BIGINT or equivalent stable identifiers where supported. Use DECIMAL for future monetary values; do not use floating-point for money. Normalize phone numbers consistently. Store timestamps consistently (UTC recommended) and convert for Persian/Iran display. Use only the canonical PRD status values: new, reviewing, contact_needed, in_progress, completed, cancelled. Validate values and transitions in application logic; the transition graph and reopen rules remain pending owner/client approval. Use JSON only for bounded, evolving settings that do not need relational querying.

## 5. Indexes

At minimum review indexes for unique slugs, tracking_code, normalized phone, status, created_at, published_at, foreign keys, and redirects source_path. Add composite indexes based on actual list/filter query patterns and EXPLAIN review.

## 6. Privacy and retention

Request data and attachments are private. Define retention period, deletion/anonymization workflow, access logging, and backup retention before Production. Do not log full request payloads or unnecessary personal data. Backups must be access-controlled.

## 7. Future entities — not Phase 1

Customers/accounts, technicians, appointments, work orders, invoices, payments, products, inventory, equipment, expenses, and notifications are future concepts only. Do not create speculative production tables until separately scoped.

## 8. Acceptance criteria for implementation

Schema supports all agreed Phase 1 journeys; required/optional fields match PRD; FK and delete behavior are explicit; private attachments are protected; status history is immutable and transactional; indexes match queries; migrations run and rollback in tests; no unconfirmed client data is seeded into Production.
