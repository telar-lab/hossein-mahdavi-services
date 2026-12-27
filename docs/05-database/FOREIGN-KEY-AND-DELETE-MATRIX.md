# Phase 1 Foreign-Key and Delete-Behavior Matrix — HM-SERVICE-001

**Version:** 0.1.1 — history actor FK preservation proposal  
**Status:** Engineering proposal for review; not a migration specification  
**Related:** Issue #42; `DATABASE-DESIGN.md`; `PHASE-1-CONTRACT-DECISION-REGISTER.md`; ADR-0001  
**Reviewed:** 2026-12-13

## 1. Purpose

This matrix translates the existing logical relationships and preservation requirements into explicit proposed foreign-key behavior. It is intended to remove ambiguity before migrations, not to authorize schema changes or data deletion.

### Global invariants

1. A content archive/unpublish operation is not a physical database delete.
2. Service requests, status history, audit evidence and private attachments must not disappear as a side effect of deleting a service, category, user or content item.
3. A physical media object may be removed only after all references are gone and the approved retention policy permits deletion.
4. Database referential actions govern relational rows; they do not automatically authorize deleting an object from filesystem/object storage.
5. Any retention/anonymization workflow must be designed separately from ordinary CRUD and must be owner-approved before Production.
6. Hard-delete operations should be unavailable in normal admin CRUD unless a separately approved retention/purge workflow explicitly requires them.

## 2. Proposed relation matrix

| Parent → child | Logical FK | Proposed ON DELETE | Rationale / required application behavior |
|---|---|---|---|
| Service category → services | `services.category_id` | RESTRICT | A category with services cannot be physically deleted. Deactivate/archive the category or reassign services first. |
| Service → service requests | `service_requests.service_id` | RESTRICT | Preserve historical request linkage. Deactivate/archive services instead of deleting referenced services. If a legal purge is later approved, it must explicitly preserve an adequate historical service label/snapshot before relation removal. |
| Service → portfolio projects | `portfolio_projects.service_id` | SET NULL | Portfolio content can remain meaningful without a service association. Preserve the portfolio item; only remove the optional relation. |
| Service request → request attachments | `service_request_attachments.service_request_id` | RESTRICT | Prevent ordinary request deletion from silently removing attachment relations. A dedicated approved purge workflow must coordinate request, attachment metadata and private file lifecycle transactionally. |
| Media file → request attachments | `service_request_attachments.media_file_id` | RESTRICT | A referenced private file cannot be deleted from the media registry. Detach/purge must follow the approved attachment lifecycle. |
| Service request → status histories | `request_status_histories.service_request_id` | RESTRICT | Status history is preservation evidence and must not cascade-delete. Request deletion/anonymization requires an explicit retention design. |
| Administrator user → status histories | Proposed `request_status_histories.actor_user_id` | SET NULL with a minimal immutable actor-label snapshot, subject to approved audit/retention policy | Disable administrators rather than hard-delete them; history remains readable after deactivation. If controlled legal erasure requires removing the account row, the event survives and its actor FK is nulled; any retained snapshot is governed by the approved anonymization policy. Exact actor schema remains a contract decision. |
| Administrator user → article author | `articles.author_user_id` | SET NULL | Article content may remain published/draft without a current author account; preserve the content and avoid blocking account deactivation. If author attribution must be retained, store an approved immutable display snapshot separately. |
| Administrator user → media uploader | `media_files.uploaded_by` | SET NULL | Media may remain referenced after an uploader account is disabled/decommissioned; uploader identity is optional metadata, not media authorization. |
| Article category → articles | `articles.category_id` | SET NULL | Article remains valid without a category; preserve the article. |
| Portfolio project → portfolio images | `portfolio_images.portfolio_project_id` | RESTRICT | Archive project instead of hard-deleting it. A dedicated purge must remove dependent relation rows only after policy approval and media-reference checks. |
| Media file → portfolio images | `portfolio_images.media_file_id` | RESTRICT | Never delete a media registry row while portfolio content references it. |
| Media file → service featured image | `services.featured_media_id` | RESTRICT | Referenced media cannot be physically deleted; replace/remove the relation first. |
| Media file → portfolio featured image | `portfolio_projects.featured_media_id` | RESTRICT | Preserve content/media integrity; replace/remove relation before a controlled media purge. |
| Media file → article featured image | `articles.featured_media_id` | RESTRICT | Preserve content/media integrity; replace/remove relation before a controlled media purge. |
| Media file → business setting logo/reference | To be defined from settings schema | RESTRICT | A configured brand asset must not disappear through a media delete. Exact settings representation is still to be finalized. |

## 3. Implementation requirements

- Use explicit named foreign-key constraints and document each relation in migrations.
- Prefer database-level RESTRICT/NO ACTION for preservation-critical relations; do not rely only on frontend confirmation dialogs.
- Use transactions when multiple relational records must change together.
- Soft deletion/unpublishing must not alter historical request references or status history.
- If a relation is optional and its child record remains independently meaningful, SET NULL is acceptable only when the child can still be interpreted correctly.
- Before any physical media purge, verify that no service, portfolio, article, business setting or request-attachment relation references the media row.
- Filesystem/object-storage deletion must be a separate idempotent job with audit evidence; a database cascade must never attempt an uncoordinated storage delete.
- Database migrations and rollback tests must run against a disposable MySQL-compatible test database, not Production.
- Index every FK column and verify composite list/filter indexes with query plans when real query patterns are available.

## 4. Decisions and schema gaps still open

| ID | Gap | Required follow-up |
|---|---|---|
| FK-01 | Request retention/anonymization and legal-hold behavior are unresolved | Owner/client approves retention, deletion triggers, backup expiry and legal requirements before implementing request purge. |
| FK-02 | Request attachments lifecycle and orphan cleanup are unresolved | Define attach/detach, failed submission cleanup, temporary-file expiry and approved purge semantics. |
| FK-03 | Business settings media relation is not fully represented in the logical schema | Define whether logo/brand assets are media rows, immutable source assets, or a controlled settings reference. |
| FK-04 | Author/uploader attribution requirements are not explicit | Confirm whether immutable display snapshots are needed when account identity is later deactivated or anonymized. |
| FK-05 | Hard deletion of portfolio/service/article content is not a normal admin action in the current UX | Keep normal admin behavior to archive/unpublish; specify exceptional purge separately if required. |
| FK-06 | Exact database engine/version and FK capabilities depend on the purchased hosting plan | Verify MySQL 8-compatible engine and migration behavior before staging deployment. |

## 5. Migration review checklist

- [ ] Every FK in the schema appears in this matrix or an approved amendment.
- [ ] All FK actions are explicit; no implicit cascade defaults.
- [ ] Request and status-history records cannot cascade-delete.
- [ ] Referenced media cannot be deleted.
- [ ] Optional SET NULL relations preserve child meaning.
- [ ] Soft-delete and archive semantics are distinguished from physical purge.
- [ ] Attachment cleanup is transactional and storage-aware.
- [ ] FK columns and list/filter query indexes are present.
- [ ] Migration up/down tests pass on disposable MySQL-compatible database.
- [ ] Retention/purge behavior has owner approval and audit evidence.

## 6. Status

This is a technical proposal only. It can guide review and test design, but it does not authorize migrations or Production data operations. Issue #42 remains open until the database/API/security contract is complete and validated.
