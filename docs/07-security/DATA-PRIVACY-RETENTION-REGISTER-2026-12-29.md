# Data Privacy, Retention and Personal-Data Register — Draft

**Status:** DRAFT / NOT APPROVED FOR PRODUCTION  
**Review date:** 2026-12-29  
**Purpose:** Record the data actually represented by the Phase 1 candidate, identify control gaps, and define decisions required before customer intake or public release. This is not a legal privacy notice or legal advice.

## 1. Current data inventory

| Data group | Fields evidenced in the current candidate | Storage / current control | Risk and open decision |
|---|---|---|---|
| Service-request identity/contact | Full name, normalized phone, city, area, optional address, optional description, preferred contact time | `service_requests` database table; application model/migration show ordinary string/text columns and no field-level encryption cast | Personal data is stored in the application database without evidenced field-level encryption. Database/storage encryption at rest is not verified. Approve lawful basis, minimization, encryption and access policy. |
| Request workflow | Request reference, service ID/title snapshot, status, status history, actor label/user ID | Database; request records use soft deletes | Soft delete is not a retention/deletion policy. Define purge/anonymization and history retention. |
| Idempotency metadata | Idempotency key hash, payload fingerprint and version | Hash/fingerprint columns | Confirm purpose limitation and retention; do not retain raw idempotency keys. |
| Admin identity and sessions | Admin name, email, optional phone, password hash, role, active state; session ID, user ID, IP address, user-agent and session payload | User password uses Laravel hashed cast; sessions table stores IP/user-agent and payload | Define admin account lifecycle, MFA/session timeout, audit trail, access reviews and session retention. |
| Notification outbox | Encrypted recipient reference and encrypted payload snapshot; notification key hash | Laravel Crypt encryption for recipient and payload | Retention and deletion linkage to the underlying request are not defined. No provider is selected. |
| Internal notification recipients | Label, encrypted phone, HMAC phone hash, masked phone, verification/enabled state and event keys | Encrypted phone plus HMAC lookup hash | Define purpose, consent, verification evidence and retention. |
| CMS content | Service/article/portfolio copy, SEO metadata, publication state and timestamps | CMS database records | Editors must not place customer personal data in public content. Define moderation and removal workflow. |
| Media | No approved private media asset table/storage/delivery pipeline evidenced | Upload/delivery remains unavailable | Do not upload or expose customer/site images until private storage, scanning, metadata, access and deletion controls are approved. |
| Logs and diagnostics | Draft PR #89 replaces raw exception reporting in the public request transaction catch with a stable error code only; PR #89 is not merged. Broader redaction and retention policy is not yet evidenced | Application logs / host logging behavior not verified | Review all logs, hosting access logs, backups and error telemetry for personal data and define retention. |

## 2. Phase 1 scope exclusion

Customer request-image uploads and request-attachment delivery are excluded from Phase 1. Do not create request-attachment fields, tables, endpoints, storage objects, tests or UI. Admin content-media is a separate capability and does not change this exclusion.

## 3. Current activation state

- Public request intake remains disabled by default; the idempotency fingerprint secret is not configured in the default candidate environment. No live customer intake is authorized.
- SMS consent is not collected by the current public request form. The notification worker's production delivery guard therefore denies all real delivery.
- No SMS provider, account, sender line, credentials or approved provider template is selected.
- CMS public reads remain behind `PUBLIC_CMS_CONTENT_ENABLED=false`.
- No live Staging integration, backup/restore or production host isolation evidence is available.
- The backend candidate stores request contact fields as ordinary database columns; do not claim application-level encryption for these fields. Database encryption at rest must be verified with the hosting provider.

## 4. Decisions required before activation

| Decision | Required evidence / owner | Status |
|---|---|---|
| Lawful basis and purpose per field | Client/business owner with qualified legal review | OPEN |
| Public privacy notice and contact point | Approved Persian notice, version/date and publication record | OPEN |
| Data minimization | Confirm necessity of address, description, area and preferred contact time | OPEN |
| Field-level encryption and key management | Approved fields, Laravel encrypted casts, key custody/rotation and restore test | OPEN |
| SMS consent | Explicit opt-in wording, timestamp, source, withdrawal and proof record | OPEN |
| Retention schedule | Numeric periods for requests, status history, sessions, outbox, attempts, logs and backups | OPEN |
| Deletion/anonymization | Authorized workflow, referential integrity, backup expiry and audit evidence | OPEN |
| Data-subject requests | Access/correction/deletion intake and response procedure | OPEN |
| Processor/subprocessor review | AzarOnline contract, data location, support access, backups, incident notice and DPA terms | OPEN |
| Cross-border transfer | Hosting/data-location assessment and legal approval | OPEN |
| Admin security | MFA, session timeout, role review, access audit and recovery controls | OPEN |
| Rate limits and abuse prevention | Numeric limits, CAPTCHA/anti-bot decision, IP/phone controls and monitoring | OPEN |
| Incident response | Breach triage, notification owner, evidence preservation and recovery procedure | OPEN |

No numeric retention or rate-limit value is invented in this register. Values require business/legal approval and technical implementation evidence.

## 5. Minimum release gates

1. Approved lawful basis and privacy notice.
2. Approved data minimization and field-level encryption design for request identity/contact fields, with key management and restore test.
3. Approved numeric retention schedule for primary records, logs, sessions, notification data and backups.
4. Working deletion/anonymization workflow, including soft-deleted records and backups.
5. Explicit SMS consent capture and withdrawal, plus verified internal recipient process.
6. Approved numeric rate-limit and abuse-prevention policy.
7. Verified hosting data location, DPA/subprocessor terms, process/filesystem isolation and access controls.
8. Security review of logs, backups, admin access and incident response.
9. Independent review and client acceptance.

## 6. Related implementation references

- Public intake remains disabled in the Laravel candidate and the Next.js request-intake flag remains false by default.
- Notification worker core is in Draft PR #89; the production provider registry is empty and the default delivery guard denies all sends.
- Private media upload/delivery is not implemented or enabled.
- Shared AzarOnline hosting capability and isolation must be proven for Dama separately; Otragh paths, databases, credentials and runtime must not be reused.

**Overall privacy posture:** PARTIAL / NOT RELEASE-READY. This register is a gap record, not evidence of legal compliance.


## 7. Hosting and processor context

The recorded AzarOnline host dossier (see [AZARONLINE-HOST-CAPABILITY-REGISTER-2026-12-29.md](./AZARONLINE-HOST-CAPABILITY-REGISTER-2026-12-29.md)) identifies cPanel 136.0.28, PHP 8.4, MySQL 8.0.34, PHP memory_limit 128 MB, no usable SSH/Terminal, cPanel Git over HTTPS, File Manager, full/partial backups and a one-minute minimum cron interval. Dama-specific cron execution, backup restoration, private storage behavior, data location, support access, disk quota and Dama/Otragh process/filesystem/backup isolation remain unverified. The hosting contract, DPA/subprocessor terms and cross-border transfer assessment must be reviewed before personal-data intake is activated.
