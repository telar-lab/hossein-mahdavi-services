# Project Status and Baseline

**Version:** 3.0.0  
**Status:** Public/Admin textual UX baseline established; owner approvals recorded in PRs #32/#34; architecture and documentation CI baseline in PR #37; visual handoff in PR #38; implementation backlog in PR #40  
**Last reviewed:** 2026-12-12  
**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otagh Lab

## 1. Purpose

Build a Persian, RTL, responsive website for the Dama Gostar service brand, with a basic admin panel for service-request intake and public content management.

## 2. Client and business context

Content source: Amirhossein Mahdavi (provided the initial business information). The client/brand owner and final publication approver remain as defined in the project agreement.

Public brand/display name: «دما گستر»; tagline: «مهندسی دمای مطلوب، آسایش پایدار». The internal project ID HM-SERVICE-001 and repository name remain unchanged. Use and public adaptation of both supplied brand images were approved by the owner on 2026-12-11; retain canonical originals and store derivatives separately.

Client-supplied About copy describes building mechanical installations, HVAC, cooling/heating systems, installation/commissioning, servicing, troubleshooting, and specialized repair of air conditioners, heating packages, and related equipment. Edited draft and source provenance are recorded in docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md.

Service areas received: Sari, Qaemshahr, Neka, Behshahr, Babol, Juybar, and areas near Sari. Confirmed public hours: 08:00–20:00 Asia/Tehran on working days except holidays; holiday exclusions follow the applicable official/announced holiday calendar. Two supplied brand images are present in PR #32 and approved for public use and adaptation. The corrected public phone number `09054945338` is owner-confirmed in PR #41. WhatsApp, email, public address, social links, detailed service catalogue, and remaining final copy approvals must be verified before publication.

Target audiences: household and commercial customers.

## 3. Commercial baseline

- Phase 1 development agreement: 30,000,000 toman.
- Domain, hosting/server, and third-party service charges are separate.
- Estimated Phase 1 duration: 18–28 working days, dependent on timely client inputs and approvals.
- Technical warranty: 60 days after handover, limited to defects in agreed and delivered functionality.
- Optional monthly support was discussed at 1,200,000 toman with limited scope; binding only if present in the final agreement.
- Production setup/deployment work is part of Phase 1; domain and hosting purchases are separate.
- Future phases require separate discovery, scope, and pricing.
- Do not record payment collection arrangements in client-facing documents.
- The signed/final agreement takes precedence over this project summary.

## 4. Phase 1 scope

Included: public Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, Service Request; admin Login, Dashboard, Requests/Details, Services, Portfolio, Blog, General Settings; server-validated request intake; content management; basic technical SEO; responsive implementation; Production deployment.

Request fields: full name, phone, service, city, and area required; exact address, description, image, and preferred contact time optional.

Initial statuses: New, Reviewing, Contact Needed, In Progress, Completed, Cancelled.

Excluded: full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp/call capture, mobile app, AI/advanced automation, ongoing SEO services, monthly content production, and advertising.

Calls and WhatsApp conversations are not automatically captured. Only website-submitted requests are stored.

## 5. Document baseline

Original source texts 1–9 were supplied in the project conversation. Reconciled repository baselines are present. See DOCUMENT-TRANSFER-REGISTER.md and BASELINE-RECONCILIATION-REPORT.md. Reconciled documents are not represented as verbatim transcripts.

## 6. Verified technical evidence and unresolved decisions

Otragh repository inspection confirms Laravel 13.8, Sanctum 4.3, PHP constraint ^8.3, Composer platform PHP 8.4.1, MySQL selected in its environment template, and a React 19/Vite 6/Tailwind 4 SPA frontend.

ADR-0001 in PR #37 records the accepted Phase 1 architecture: Modular Monolith; Next.js App Router + TypeScript (SSR/SSG/ISR); Laravel 13 + PHP 8.4; MySQL 8; REST `/api/v1`; Laravel Sanctum; target hosting direction AzarOnline cPanel. Hosting-plan checks are operational deployment gates, not architecture-selection gates. Do not silently substitute the approved stack.

Open gates:
- Verify target hosting PHP/MySQL/Node capabilities, SSH/Composer, cron, storage, rewrites, SSL, backups, and resource limits.
- Select SEO-capable frontend rendering/deployment based on host evidence.
- Finalize frontend/API cookie domain, CORS, CSRF, and Sanctum stateful-domain behavior.
- Finalize private file serving, session policy, request retention/deletion, and preferred-contact-time representation.
- Define production monitoring, log retention, backup/restore ownership, and incident/rollback procedure.

## 7. Client information pending

Confirm remaining publishable About copy, WhatsApp/email/public address/social links, detailed service catalogue and any claims about brands/equipment/credentials, portfolio permissions, and exact hosting/domain details. Brand name/tagline, public phone `09054945338`, working hours, holiday rule, and public use/adaptation of supplied images have been confirmed in owner-approved PR branches; these branches remain unmerged. See DAMA-GOSTAR-CONTENT-BASELINE.md.

No unconfirmed content may reach Production.

## 8. Public UX design progress

| Stage | Area | Actual status |
|---|---|---|
| 10.1 | Home | Existing structural/textual specification; prior acceptance is recorded in project history |
| 10.2 | Service Request Form | Existing structural/textual specification aligned with PRD |
| 10.3 | Services Listing and Detail | Existing structural/textual specification |
| 10.4 | Portfolio Listing and Detail | Implementation-ready UX specification merged in PR #8 |
| 10.5 | Blog Listing and Article Detail | Implementation-ready UX specification merged in PR #9 |
| 10.6 | About | Implementation-ready UX specification merged in PR #11 |
| 10.7 | Contact | Implementation-ready UX specification merged in PR #13 |
| 10.8 | Shared public shell and global states | Implementation-ready UX specification merged in PR #15 |

Textual specifications are not Figma source files, deployed UI, or proof of application implementation. The owner does not require separate visual previews in chat; implementation-ready design decisions are recorded in the specifications.

## 9. Admin UX design progress

- Admin Login, shared Admin Shell, and Dashboard: specifications merged in PR #17.
- Requests list/detail/status workflow: specification merged in PR #19.
- Services list/create/edit: specification merged in PR #21.
- Portfolio list/create/edit: specification merged in PR #23.
- Blog list/create/edit: specification merged in PR #25.
- General Settings: specification merged in PR #27.

Phase 1 has one administrator account. No public registration, customer accounts, multi-user role matrix, technician accounts, or full CRM are included.

## 10. Engineering delivery model

The project is led through explicit product, architecture, implementation, QA, CI, and DevOps gates. See `docs/04-architecture/ENGINEERING-DELIVERY-BASELINE.md`.

Required controls:
- Issue-first scope and acceptance criteria.
- Separate feature/fix branches and pull requests; no direct development on `main`.
- Diff review and security review for sensitive changes.
- Automated CI on the exact PR head commit; failed required checks block merge.
- Unit, integration, end-to-end, accessibility, SEO/rendering, security, and manual QA as applicable.
- Staging before Production; explicit owner authorization for Production.
- Backups, tested restore procedure, monitoring, logs, rollback, and release records.
- Documentation, implementation, tests, and project status updated together.

## 11. Current implementation and CI state

The inspected default branch contains project documentation and no confirmed application source tree or runnable application package manifests. No application feature implementation is confirmed.

PR #37 head `801d4fe87345cf8c6966e64db3c01c8072e3dd01` has a successful exact-head `Documentation quality` run. This is documentation validation only. The default branch currently has no verified application source/manifests, application tests, application build, Staging environment, or deployment evidence. PR #37 records ADR-0001; PR #38 contains textual visual handoff/component specifications, not Figma or browser QA. PR #40 adds a dependency-ordered implementation backlog. PR #32/#34/#41 record owner approvals for brand assets, hours, and corrected phone, but remain open/unmerged. No workflow run was found for exact fetched heads of #32, #34, #38, #40, or #41 at the 2026-12-12 review. Branch protection and required checks remain pending owner/admin action and API verification.

## 12. Immediate next actions

1. Reconcile and obtain owner review/merge authorization for the open architecture, content, design, and backlog PRs; no merge is implied by this status update.
2. Complete Issue #42's database/API/privacy/security contracts and OpenAPI/contract-test gates.
3. Verify branch protection/required checks with repository-owner access and record the result.
4. Verify the exact AzarOnline cPanel plan and domain capabilities without changing ADR-0001.
5. Establish the approved monorepo, executable CI, automated tests, and local development environment; then implement the first end-to-end service-request slice.
6. Release to isolated Staging only after evidence-based gates; Production remains separately owner-authorized.

## 13. Release and truthfulness rules

Every change needs an Issue, testable acceptance criteria, appropriate tests, review, and documentation updates. Never delete, skip, weaken, or bypass tests to make CI green. Failed tests/CI block completion until investigated, fixed, and rerun. Report only tests actually executed and inspected. Production requires explicit project-owner authorization.
