# Article Publication Review Gate — 2026-12-31

**Project:** HM-SERVICE-001 — Dama Gostar  
**Tracking:** Issue #108  
**Status:** Implementation design; reviewer qualification and authority policy NOT APPROVED.  
**Parent baseline:** Phase 1; no general editorial workflow platform is introduced.

## 1. Purpose

Prevent an article from becoming publicly visible unless the exact content revision has both:
1. a current, authorized technical-review approval; and
2. a separate current editorial/content approval.

A generic `draft/published` status is not evidence of technical review. The eight existing educational articles remain non-public until their required approvals are recorded.

## 2. Non-negotiable governance boundary

- No reviewer identity, qualification, credential, license, professional experience threshold, or authority role is inferred or invented.
- Technical-review eligibility must come from an owner-approved qualification and authority policy.
- Editorial approval authority is separate from technical review, must be explicitly configured, and the actor must be different from the technical reviewer for the same revision.
- The implementation must fail closed when either authorized-reviewer/approver configuration is empty or the actor is not in the approved list.
- Empty configuration is the default. It must not be populated with guessed user IDs.
- The review record stores the reviewer's identity, qualification statement, decision, exact revision hash, timestamp and notes. Storing a qualification statement is an audit record, not independent proof that the qualification is valid.
- Approval never auto-publishes an article. Publication remains a separate authenticated action after both approvals.

## 3. Revision identity and invalidation

Compute a SHA-256 revision hash from a canonical, stable JSON representation of all publication-significant fields:

- title
- slug
- summary
- sanitized body/content
- category ID
- featured media ID
- SEO title and description

Use a fixed field order, UTF-8, and JSON encoding without escaped Unicode or slashes. The hash is persisted on the article row.

Every material edit recomputes the hash. Existing approval hashes are not rewritten. If the article is published when its publication-significant content changes, the same database transaction must return it to Draft and clear `published_at`. The old review events remain immutable audit history but no longer authorize publication.

## 4. Approval event model

Use an append-only publication-review event table with:

| Field | Meaning |
|---|---|
| article_id | Reviewed article |
| reviewer_user_id | Authenticated reviewer/approver |
| review_type | `technical` or `editorial` |
| reviewed_revision_hash | Exact SHA-256 content revision |
| reviewer_qualification | Required for technical review; null for editorial approval |
| outcome | Technical: `approved`, `changes_required`, `withdrawn`; editorial: `approved`, `rejected`, `withdrawn` |
| notes | Optional decision notes |
| created_at | Immutable event timestamp |

Do not update or delete review events. A withdrawal or rejection is a new event. The article row may cache the current approved revision hash and actor/timestamp for efficient public filtering; the append-only event table remains the audit source.

## 5. Publication state and server rules

The editorial workflow states are derived, not trusted from a client-supplied status:

1. Draft — no current technical approval.
2. Pending Technical Review — awaiting a technical decision for the current revision.
3. Changes Required — latest technical decision for the current revision requires changes.
4. Pending Editorial Approval — technical approval is current; editorial approval is absent or rejected.
5. Approved for Publication — both approvals match the current revision.
6. Published — the separate publish action succeeded after both approvals.

Server-side publish guard:
- Reject archived articles.
- Require non-empty required publication fields.
- Require current technical approval hash = current content revision hash.
- Require current editorial approval hash = current content revision hash.
- Return a stable conflict code when either approval is missing, stale, rejected or withdrawn.
- Never trust frontend state or a submitted reviewer ID.

Public visibility guard:
- Public article listing, detail, category counts/lists, sitemap inputs and canonical/indexing output must include only published, currently scheduled articles for which both approval hashes match the current content revision hash.
- Unapproved, stale, rejected, withdrawn, draft, archived and future-dated articles must be absent from public responses.
- Keep frontend `PUBLIC_CMS_CONTENT_ENABLED=false` and backend `PUBLIC_ARTICLES_ENABLED=false` until the separate Issue #42 runtime, privacy, security, host and owner/client release gates pass.

## 6. Authorization and configuration

Use separate server-side allowlists for:
- technical reviewers; and
- editorial approvers.

Both default to empty and are populated only after the owner has approved the applicable authority/qualification policy and supplied the authorized account IDs. The authenticated active admin session is still required. Technical reviewers must provide their qualification statement on each review event. A reviewer may withdraw only their own technical approval; withdrawal creates an immutable event and clears the current approval pointer. Editorial approval/rejection is recorded separately and is rejected when the editorial actor is the same user as the technical reviewer for that revision.

Do not create a generic `reviewer` role or grant authority to every admin by assumption.

## 7. Candidate API operations

All operations require the existing authenticated admin session, active-admin middleware, CSRF protection for mutations, private/no-store responses and audit logging:

- `GET /api/v1/admin/articles/{id}/publication-reviews` — private append-only review history.
- `POST /api/v1/admin/articles/{id}/technical-review` — record `approved` or `changes_required` for the current revision.
- `POST /api/v1/admin/articles/{id}/technical-review/{reviewId}/withdraw` — withdraw the reviewer's own current approval.
- `POST /api/v1/admin/articles/{id}/editorial-approval` — record separate editorial `approved` or `rejected` decision for the current revision.

If the relevant allowlist is empty, the operation returns a non-success fail-closed response. It must not silently fall back to ordinary admin authorization.

## 8. Required regression tests

- Publish is rejected when technical approval is missing.
- Publish is rejected when editorial approval is missing.
- Only allowlisted technical reviewers can record a technical decision.
- Only allowlisted editorial approvers can record editorial approval.
- Empty allowlists fail closed.
- Qualification statement, actor, revision hash, outcome, timestamp and notes are recorded.
- Content edit invalidates both prior approvals; a previously published article becomes Draft in the same transaction.
- A reviewer can withdraw their own approval; another user cannot withdraw it.
- Rejected/withdrawn/stale approvals block publication.
- Public list/detail/category responses exclude articles without both current approvals, including legacy rows with null hashes.
- Public responses and sitemap input exclude future-dated, draft and archived articles.
- Review events are append-only and cannot be mutated/deleted through the API.
- Concurrent edit/review/publish operations do not publish a revision different from the one reviewed.

## 9. Rollout and acceptance

1. Owner approves reviewer qualification/authority policy and separately identifies editorial approval authority.
2. Add migration, revision hashing, append-only events, guarded endpoints, public visibility filtering and UI states.
3. Update OpenAPI, API field contracts, database design, admin UX, threat/privacy docs, requirement matrix and handoff.
4. Run PHP 8.4 + MySQL 8 tests, authorization/transaction tests, frontend tests, public route/sitemap tests and exact-head CI.
5. Keep all eight current articles non-public until each receives a valid technical review and separate editorial approval.
6. Manual review and G4 remain separate from automated tests.

This document is an implementation proposal and safety contract. It does not itself approve reviewer qualifications, approve any article, activate the CMS, authorize Staging or authorize Production.


## Implementation candidate — 2026-12-31

Backend implementation is now tracked in Draft PR [#113](https://github.com/telar-lab/hossein-mahdavi-services/pull/113), stacked on Backend PR #86. The candidate adds canonical revision hashing, immutable technical/editorial review events, separate empty-by-default reviewer/approver allowlists, publication guards, and public list/detail/category filters. Material edits reset a published article to Draft while retaining stale approval events for audit.

The allowlists remain empty. No reviewer qualification/authority policy has been approved or configured, and no article has been approved or published by this implementation. Exact-head PHP/MySQL/Documentation CI and independent source review are still required; frontend review-state UI remains a separate follow-up. CMS stays disabled.
