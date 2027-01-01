# Article Technical-Review Governance — HM-SERVICE-001

**Status:** Fail-closed policy baseline for Issue #108. No reviewer identity or credential is approved by this document.  
**Scope:** Existing Phase 1 educational articles only. This is not a general editorial workflow platform.

## 1. Required lifecycle

`draft → pending_technical_review → approved_for_publication → published`

A reviewer may return a pending revision to `changes_required`. A material edit always returns an article to `draft`; an archived article cannot be published. Technical approval and editorial approval are distinct decisions. Editorial approval must be recorded by a different administrator from the technical reviewer.

## 2. Technical reviewer eligibility

Administrator status alone does not confer technical-review authority. Eligibility is denied unless the controlled reviewer register contains all of:

- Reviewer account identity.
- Specific qualification relevant to the article's technical subject.
- A verifiable qualification/experience evidence reference.
- Qualification policy version.
- Explicit owner-approval reference.
- Approver identity and approval timestamp.
- Active eligibility flag.

No reviewer is pre-seeded, inferred from team membership, or granted authority by application defaults. The current schema records the evidence and approval reference; an owner must verify the underlying evidence before the reviewer row is provisioned. The application exposes no self-service route to create or elevate reviewer eligibility.

The qualification decision must assess subject-matter competence, evidence authenticity and scope, conflicts of interest, ability to assess technical claims safely, and whether the reviewer is independent of the content author/decision. Evidence must be retained privately. The owner-approved policy version and approval reference must be recorded with the eligibility row.

## 3. Revision-bound decision record

Each decision is append-only and records article, exact revision fingerprint, reviewer account, qualification/evidence snapshot, qualification-policy version, owner-approval reference, approver identity, outcome, decision notes and timestamp. Optional withdrawal timestamp is retained; withdrawal never deletes the original record.

The revision fingerprint is SHA-256 over canonical material fields: title, slug, summary, sanitized body, category, media reference, SEO title and SEO description. Any material edit resets the article to draft, clears editorial approval and updates the current revision fingerprint. A previous review remains historical but cannot authorize publication.

Only the original reviewer may withdraw their own decision. Withdrawal returns the article to draft and clears editorial approval.

## 4. Editorial approval and publication

A separate administrator records editorial approval only after a current, non-revoked technical approval exists. The technical reviewer cannot approve the same revision editorially. Publication is server-authoritative and returns conflict unless the article is in `approved_for_publication`, a current approved review matches the persisted revision fingerprint, reviewer eligibility remains active with policy/owner-approval evidence, editorial approval identity/timestamp exist and are distinct from the reviewer, and required content is complete.

## 5. Public visibility and indexing

Public article listing, detail, categories and slug redirect targets require a published record, editorial approval and a matching current technical review. Legacy published rows without the new evidence are excluded; no migration or backfill silently grants approval. The Next.js sitemap and canonical/indexing output must derive only from this filtered public API. CMS public activation remains a separate gate and defaults off.

The eight existing educational articles remain non-public until each has an independently recorded technical review and editorial approval. No article claim, credential, project outcome or customer testimonial may be fabricated.

## 6. Security, privacy and operational boundary

Review history, qualification evidence and decision notes are private/no-store and never enter public DTOs or routine logs. Mutations use authenticated active-admin routes and the existing admin audit middleware. Review records are retained as history; destructive cleanup is not authorized without the separate retention/legal-hold policy. This feature does not close Issue #42, authorize Staging, enable SMS/media providers, or authorize Production publication.

## 7. Acceptance evidence

Required tests cover missing eligibility, current review, independent editorial approval, stale approval after material edit, reviewer withdrawal, legacy public exclusion, public detail/category/sitemap exclusion, authorization and MySQL transaction behavior. Exact-head Backend Quality, MySQL 8 integration, Documentation Quality, independent security review and manual admin UX/accessibility review remain required before Issue #108 can close.
