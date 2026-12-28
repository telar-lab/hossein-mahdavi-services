# Data Lifecycle and Privacy Controls — HM-SERVICE-001

**Version:** 0.1.0  
**Status:** Engineering control design; legal basis, jurisdiction, retention periods and client-facing notice are NOT approved.  
**Related:** Issue #42; PR #85; `AUTHENTICATION-AND-SECURITY.md`; `DATABASE-DESIGN.md`; `PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md`.

## 1. Purpose and decision boundary

This document turns the Phase 1 privacy and data-lifecycle requirements into an implementable control inventory. It is not a legal opinion, privacy notice, consent record, data-processing agreement, or authorization to collect additional data.

The client/business data controller, applicable jurisdiction, lawful basis for each processing purpose, public privacy-notice wording/contact, retention durations, legal-hold authority and provider/subprocessor terms must be confirmed by the client and appropriate legal reviewer. The project owner's technical delegation does not determine those legal/business facts.

No retention duration, deletion trigger, RPO/RTO, or statutory requirement is inferred here. A blank/TBD value is a release gate, not permission to retain indefinitely.

## 2. Phase 1 data inventory and classification

| Data set | Phase 1 fields / examples | Purpose | Classification | Primary access |
|---|---|---|---|---|
| Public service request | Name, phone, service, city/area, optional exact address, description, preferred callback window, opaque request reference, status/timestamps | Respond to and manage a service request | Personal / confidential operational | Authorized administrator; submitting customer receives accepted response only |
| Request lifecycle history | Status transitions, event time, actor type, nullable admin relation, non-PII role-label snapshot, optional event-scoped note | Accountability and operational history | Confidential; notes may contain personal data | Authorized administrator |
| Idempotency metadata | Hash of random idempotency key; versioned HMAC payload fingerprint; timestamps | Safe retry/concurrency behavior | Sensitive pseudonymous operational data | Backend only; never ordinary logs or public DTOs |
| Administrator identity and session | Admin name/email-or-phone, password hash, server-side session and CSRF state | Restrict management access | Restricted authentication data | Auth subsystem; session secret never exposed to browser JS |
| Transactional notification | Event key, minimized recipient reference, template/version, minimized payload snapshot if required, status and timestamps | Receipt/status SMS and restricted internal operational alerts | Personal / confidential operational | Notification worker and narrowly authorized admin views |
| Provider attempt metadata | Provider key/message ID, sanitized result class, attempt timestamps and report status | Reconciliation and delivery diagnostics | Confidential operational; may be linkable to a person | Notification worker and restricted admin |
| Internal alert recipient | Phone destination, verification state, enabled event types | Restricted operational alerts | Personal / restricted | Notification subsystem; masked in admin lists |
| Admin content media | File metadata, random storage key, uploader relation, content relation/publication state | Approved service/portfolio/article/settings media | Business asset; metadata may be personal | Authorized admins; public delivery only when publication/relation policy permits |
| Application/security/audit logs | Minimal event metadata, security outcomes and admin actions | Security, troubleshooting and accountability | Restricted; may contain personal data if poorly designed | Explicitly authorized operators |
| Backups | Database, content and configuration copies according to backup policy | Recovery and continuity | Same or higher classification as source data | Restricted infrastructure operators |

Customer request-image uploads and request attachment delivery are excluded from Phase 1. Do not create their fields, tables, endpoints, storage objects, tests or UI. Admin content-media is a separate capability and does not change this exclusion.

## 3. Processing purpose and minimization rules

1. Request contact data is used for service-request handling and the approved transactional follow-up only. A request phone number is not marketing consent.
2. Phase 1 messaging is limited to provider-neutral transactional request receipt/status notices and restricted internal operational alerts. Marketing, promotional/bulk sending, inbound SMS, SMS login/recovery and arbitrary message composition remain excluded.
3. Collect only the fields in the approved request DTO. Do not add analytics, advertising identifiers, customer accounts, location tracking or extra profile fields without a formal scope/privacy review.
4. Public DTOs must not disclose internal database IDs, storage paths, admin/uploader identities, idempotency metadata, private media URLs, provider credentials or private notification metadata.
5. Admin notification lists mask destinations. Raw provider responses, rendered message bodies and unnecessary request PII are not returned or logged.
6. Rich-text content is untrusted input until strict server-side semantic sanitization. Media metadata and file bytes are subject to separate approved content-media policy.
7. Do not retain rendered SMS bodies by default. Minimize and encrypt recipient/payload snapshots where supported and necessary.

## 4. Retention and deletion decision matrix

The values below are deliberately unresolved until the client/controller and legal reviewer approve them. The implementation must not silently substitute a developer-selected number or an indefinite-retention default.

| Data set | Retention duration | Trigger / deletion rule | Required behavior | Gate |
|---|---|---|---|---|
| Request personal fields | TBD | TBD: request closure, last interaction, statutory/business need, or verified deletion request | Approved deletion or irreversible anonymization workflow; define fields retained for legitimate audit/accounting needs | Client + legal |
| Request reference and idempotency records | TBD; align with request lifecycle unless a separately approved minimal tombstone is required | Request purge/retention boundary | Preserve same-key replay/conflict guarantees only for the approved period; never retain raw key, HMAC secret or payload fingerprint in logs | Client + engineering |
| Status history and event notes | TBD | Same lifecycle as request unless a documented legal/accountability need requires a distinct period | Preserve append-only history where required; redact/anonymize personal content when authorized; actor FK may be nulled while non-PII role snapshot remains | Client + legal |
| Notification outbox, recipient/payload snapshot and attempts | TBD | Define relation to request retention and provider reporting obligations | Apply deletion/anonymization consistently; retain only minimized delivery evidence required by approved policy | Client + legal + provider |
| Internal alert recipient | TBD | Disable/removal, verification expiry or operational need ending | Stop future sends immediately; define deletion of destination and verification artifacts | Client |
| Administrator account/session | Session idle/absolute expiry TBD; account retention trigger TBD | Account disablement, password change, logout, role/access change | Revoke active sessions when disabled; never retain session secrets beyond the session store's approved expiry | Owner + engineering |
| Application/security logs | Per log class TBD | Per-class retention schedule | Separate application, security and audit logs; restrict access; exclude secrets and unnecessary PII | Owner + security |
| Administrative audit history | TBD | Per audit/legal accountability schedule | Append-only/tamper-evident handling; define access and any redaction mechanism that preserves accountability | Owner + legal |
| Admin content media and metadata | TBD | Unpublish/detach/orphan state and any legal/rights withdrawal | Never delete a referenced asset; define orphan grace period and safe cleanup; remove embedded metadata such as EXIF when processing is implemented | Owner + media policy |
| Backups and provider-held copies | Frequency/expiry TBD | Backup expiry and provider/subprocessor lifecycle | Restrict and encrypt where supported; document deletion propagation, restore behavior and any provider-side retention | Owner + host/provider |

### 4.1 Legal hold

Before implementation, define who can place/release a legal hold, the evidence required, the data scope, review cadence, expiry/release, and who may access held records. A hold suspends only the approved deletion scope; it must not become an undocumented indefinite-retention mechanism. No legal-hold authority is assumed by engineering.

### 4.2 Deletion and restore consistency

A production deletion/anonymization operation must cover all approved stores: primary database, related notification metadata/receipts, media objects where applicable, search/cache copies if introduced, logs where legally and technically applicable, and provider-held data according to provider capability/contract. Backups expire according to an approved schedule; do not claim immediate erasure from immutable/retained backups.

Before Production, the restore runbook must explain how previously completed deletion/anonymization actions remain effective after restoring an older backup. The mechanism (for example, a separately protected deletion ledger or a controlled post-restore reconciliation procedure) must be designed and tested; no mechanism is claimed implemented here.

## 5. Access, security and observability controls

- Enforce server-side authorization on every admin object read/write. Frontend route guards are not security controls.
- Keep admin sessions server-side; cookies are HttpOnly, Secure in Production and configured only after origin topology is verified. Do not store privileged tokens in localStorage.
- Require CSRF for cookie-authenticated mutations and explicit CORS origin allowlists; never use wildcard origins with credentials.
- Keep login, request-create, admin read/write, notification test/retry/resend and provider reconciliation abuse buckets distinct. Numeric limits and retry behavior require security/host-capacity review; historical proposals are not approved values.
- Never log passwords, tokens, cookies, provider credentials, raw Idempotency-Key, HMAC secret, payload fingerprint, full request bodies, rendered SMS bodies or unnecessary personal data.
- Sanitize provider responses before persistence/logging. Do not treat provider submission/acknowledgement as delivery.
- Keep media private by default. Public eligibility is derived from an approved published content relation, not a client-controlled visibility flag. Never expose staged/unattached media.
- Use random storage names and validate decoded content, not only extension or client MIME. Upload byte/dimension/body limits and decoder allowlist remain unapproved until host/proxy/storage evidence is available.
- Keep secrets out of Git, frontend bundles, Notion, screenshots and logs. Dama credentials and data remain isolated from Otragh.

## 6. Required client/controller and legal evidence

The following must be recorded before Production; they are not inferred from the developer's or operator's location:

- [ ] Legal identity of the business/controller and the person authorized to approve processing.
- [ ] Actual operating jurisdiction(s) and applicable privacy/telecommunications requirements, reviewed by an appropriate legal adviser.
- [ ] Purpose and lawful basis for each data category and each transactional messaging purpose.
- [ ] Public privacy notice, contact for privacy requests, and notice version/effective date.
- [ ] Client/processor instructions, data-processing terms, subprocessor list and cross-border transfer assessment where applicable.
- [ ] Retention schedule by data set, deletion/anonymization triggers, legal-hold rules and backup expiry.
- [ ] Process for access/correction/deletion requests and identity verification, if applicable under governing law.
- [ ] SMS provider account/line/plan, approved transactional templates, sender and provider data-retention terms.
- [ ] Named incident decision-maker, client notification path and applicable reporting deadlines.

## 7. Engineering implementation and test gates

No destructive deletion job or automatic retention scheduler should be implemented until the corresponding policy values and triggers are approved. Safe preparation may include schema traceability, minimization, access boundaries, log redaction and test harnesses, but must not silently establish a retention period.

Required executable evidence before Production:

- Data inventory matches database migrations, API DTOs, notification payloads, logs and backup inventory.
- Public and admin DTO tests prove field minimization and private/no-store boundaries.
- Tests prove no marketing/bulk path and no inference of marketing consent from request phone.
- Tests prove request deletion/anonymization covers linked history and notification data according to the approved policy.
- Tests prove legal hold suspends only its approved scope and release resumes the correct lifecycle.
- Tests prove backups expire per policy and restore reconciliation reapplies completed deletion/anonymization.
- Tests prove log redaction for request PII, credentials, sessions, idempotency keys/fingerprints and rendered SMS.
- Tests prove disabled administrator sessions are revoked and access is denied.
- Tests prove staged/unattached media is not public and orphan cleanup never deletes referenced assets.

## 8. Open decisions and evidence status

| ID | Decision/evidence | Current state | Owner |
|---|---|---|---|
| PRIV-01 | Controller identity and jurisdiction | OPEN | Client/controller + legal |
| PRIV-02 | Purpose and lawful basis | OPEN | Client/controller + legal |
| PRIV-03 | Public privacy notice and request contact | OPEN | Client/controller + legal |
| PRIV-04 | Request/history/idempotency retention and deletion | OPEN | Client/controller + legal |
| PRIV-05 | Notification/recipient/provider receipt retention | OPEN | Client/controller + legal + provider |
| PRIV-06 | Legal hold and audit retention | OPEN | Client/controller + legal |
| PRIV-07 | Log class retention/access ownership | OPEN | Owner + security |
| PRIV-08 | Backup expiry, RPO/RTO and restore reconciliation | OPEN | Owner + host |
| PRIV-09 | Admin session expiry/recovery | OPEN | Owner + security |
| PRIV-10 | Numeric abuse limits | OPEN | Security + host-capacity review |
| PRIV-11 | Content-media limits/storage/cleanup | OPEN | Engineering + host + owner |
| PRIV-12 | SMS provider data terms and sender approval | OPEN | Client/controller + provider |

**Disposition:** This document makes the unresolved work explicit and testable. It does not close Issue #42, authorize production collection, approve legal wording, set retention durations, provision infrastructure or authorize deployment.
