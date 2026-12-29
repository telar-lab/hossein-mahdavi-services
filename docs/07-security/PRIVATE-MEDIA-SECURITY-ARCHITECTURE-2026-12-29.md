# Private Media and Gallery Security Architecture — Draft

**Status:** Design baseline / not enabled  
**Review date:** 2026-12-29  
**Scope:** Phase 1 media upload, storage, administration, public gallery delivery and deletion.

## 1. Phase 1 scope boundary

This architecture covers **admin content media only** for approved services, articles, settings and portfolio galleries. Customer request-image uploads and request-attachment delivery are explicitly excluded from Phase 1. Do not create request-attachment fields, tables, endpoints, storage objects, tests or UI. This document does not reopen that exclusion.

## 2. Current implementation state

- Laravel `MediaController::upload` returns HTTP 503 with `Cache-Control: private, no-store`.
- The current endpoint does not read, store, transform or expose uploaded bytes.
- No approved media asset table, private storage disk, scanner, derivative pipeline or public delivery route is evidenced.
- Service/article/portfolio models contain future-facing media references, but these do not constitute a working secure media pipeline.
- Public CMS routes must not expose direct storage paths or infer a public URL from an unverified disk.

## 3. Required security boundary

The media pipeline must use a private storage disk outside the web document root. Public access must be mediated by an application route that resolves an approved media record by opaque ID; direct filesystem paths, original filenames and storage URLs must never be exposed.

Required upload controls:

1. Authentication and authorization for admin upload; explicit per-action audit.
2. Owner-approved numeric byte-size, pixel-dimension and upload-rate limits. Do not invent limits.
3. Raster allowlist only (JPEG, PNG and WebP unless separately approved); SVG, HTML, archives and executable formats excluded.
4. Verify MIME from file content, not client-supplied filename or Content-Type alone.
5. Decode and re-encode images using a verified image library; strip EXIF/GPS metadata; reject malformed/polyglot files.
6. Generate server-side UUID/object names; never trust the original filename or path.
7. Compute content checksum and store minimal metadata.
8. Quarantine uploads pending malware/content scan and human review; no public delivery before both pass.
9. Store originals and derivatives privately; serve only approved derivatives with explicit content type, `X-Content-Type-Options: nosniff`, controlled cache headers and safe disposition.
10. Enforce ownership/reference checks when attaching media to service, article or portfolio records.
11. Implement deletion/revocation and backup-expiry behavior; deleting a CMS reference must not leave an unintended public file.
12. Never log file bytes, original names, private paths, EXIF data or user-supplied content.

## 4. Required media state machine

`quarantined → scanned_clean → review_approved → published`

Terminal or blocked states: `rejected`, `revoked`, `deleted`, `scan_unavailable`.

- Scan unavailable or failed: remain private and unavailable.
- Human review absent: remain private.
- CMS record unpublished, archived or deleted: public delivery must stop.
- A public media item must be referenced by an active published service/article/portfolio record and pass the media publication gate.
- No state may be changed to public by a direct client-supplied boolean.

## 5. Storage and hosting gates

Before choosing a disk or enabling upload, apply the recorded host capability register at [AZARONLINE-HOST-CAPABILITY-REGISTER-2026-12-29.md](./AZARONLINE-HOST-CAPABILITY-REGISTER-2026-12-29.md). The host dossier records cPanel 136.0.28, PHP 8.4, MySQL 8.0.34, PHP memory_limit 128 MB, no usable SSH/Terminal, cPanel Git over HTTPS, File Manager and full/partial backups. It records a one-minute minimum cron interval but does not prove Dama-specific command execution. Persistent workers are not assumed. The following still must be verified on the actual Dama cPanel account:

- A private filesystem path outside the web document root and outside Otragh's paths.
- Separate Dama ownership, database, app root, credentials, permissions and backup scope.
- PHP upload/post limits and Apache/Passenger request-body behavior.
- Directory permissions, symlink behavior, file execution prevention and web-server deny rules.
- Available disk quota, backup coverage, restore behavior and retention.
- PHP extensions/image library availability and supported formats.
- Malware scanning capability or an approved alternative review process.
- Process/filesystem isolation from Otragh on the shared host.

No exact path, disk driver, file-size limit or host capability is assumed.

## 6. Gallery and public delivery

- Admin gallery lists only Dama media records and shows status, usage references and review state.
- Public services/articles/portfolio may receive only media records in `published` state.
- The public API returns opaque media IDs or controlled route URLs, never disk paths.
- The delivery route must verify publication and parent CMS state on every request.
- Unavailable, revoked, unscanned or unreviewed media returns a neutral 404/410 response.
- Public CMS feature flag remains off until the complete media and content gates are proven.

## 7. Implementation sequence

1. Approve MIME, byte-size, pixel-dimension, rate-limit and retention values.
2. Verify private storage and host isolation on AzarOnline; record exact non-secret capability evidence.
3. Add media metadata schema, state machine and authorization tests.
4. Implement private upload/quarantine and content inspection.
5. Implement safe derivative generation and scan/review transitions.
6. Implement controlled public delivery and CMS reference validation.
7. Implement gallery UI and accessibility checks.
8. Prove backup/restore, deletion, revocation, Staging and manual G4.

## 8. Release boundary

Until the above gates are satisfied, media upload and delivery remain unavailable. This design document does not authorize file uploads, public image URLs, storage provisioning or production activation.
