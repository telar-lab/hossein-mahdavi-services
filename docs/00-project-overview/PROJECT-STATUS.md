# Project Status and Baseline

**Version:** 2.7.0  
**Status:** Public/Admin textual UX specifications established; quality-gate CI introduced in PR #37; visual design and application implementation remain in progress  
**Last reviewed:** 2026-12-11  
**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otagh Lab

## 1. Purpose

Build a Persian, RTL, responsive website for the Dama Gostar service brand, with a basic admin panel for service-request intake and public content management.

## 2. Client and business context

Content source: Amirhossein Mahdavi (provided the initial business information). The client/brand owner and final publication approver remain as defined in the project agreement.

Public brand/display name: «دما گستر»; tagline: «مهندسی دمای مطلوب، آسایش پایدار». Use the supplied logo/banner artwork unchanged; wording embedded in the images is not to be edited in this phase. The internal project ID HM-SERVICE-001 and repository name remain unchanged.

Client-supplied About copy describes building mechanical installations, HVAC, cooling/heating systems, installation/commissioning, servicing, troubleshooting, and specialized repair of air conditioners, heating packages, and related equipment. Edited draft and source provenance are recorded in docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md.

Service areas received: Sari, Qaemshahr, Neka, Behshahr, Babol, Juybar, and areas near Sari. Working hours and the all-working-days-except-holidays rule are confirmed in open PR #34; public use/adaptation permission for the two supplied brand images is also recorded in #34, with source assets in PR #32. Primary business phone is recorded in open PR #41, stacked on #34. These client-content changes are not yet merged to main. WhatsApp enablement, email, public address, social links, exact service catalogue, and final copy approval remain pending.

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

Laravel + Sanctum + MySQL remains a preferred backend direction, not a final implementation decision. Next.js with server rendering/static generation remains a frontend candidate because public SEO pages must be crawlable. Neither choice is approved for implementation until target-host capabilities and deployment constraints are verified.

Open gates:
- Verify target hosting PHP/MySQL/Node capabilities, SSH/Composer, cron, storage, rewrites, SSL, backups, and resource limits.
- Select SEO-capable frontend rendering/deployment based on host evidence.
- Finalize frontend/API cookie domain, CORS, CSRF, and Sanctum stateful-domain behavior.
- Finalize private file serving, session policy, request retention/deletion, and preferred-contact-time representation.
- Define production monitoring, log retention, backup/restore ownership, and incident/rollback procedure.

## 7. Client information pending

Confirm exact «دما گستر» spelling and tagline; approve edited About copy; verify service areas and working days/hours; provide actual logo/banner files and usage rights; supply verified phone/WhatsApp/email/public address/social links if they should be public; confirm service catalogue, brands/equipment/credentials, portfolio permissions, domain/hosting details. See DAMA-GOSTAR-CONTENT-BASELINE.md.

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

PR #37 introduces a documentation-integrity GitHub Actions workflow and unit tests for its validator. The workflow's successful run proves only validator unit tests and documentation checks passed, not application build/test coverage. Exact-head status must be verified on the current PR head before merge. Frontend, backend, database, API, browser, accessibility, SEO, and application security checks are not yet executable because application source/manifests are not present. No Staging or Production deployment is evidenced. GitHub branch protection for `main` was observed disabled; required checks are therefore not yet enforced as a repository merge gate.

## 12. Immediate next actions

1. Complete PR #37 review and verify CI on its final exact head SHA.
2. Reconcile all architecture, API, database, and security specifications with ADR-0001.
3. Complete the visual design handoff for Portfolio listing/detail and Blog listing/article detail using the supplied artwork unchanged.
4. Implement in small, reviewable increments with real frontend/backend tests, Staging, and explicit Production authorization.

## 13. Release and truthfulness rules

Every change needs an Issue, testable acceptance criteria, appropriate tests, review, and documentation updates. Never delete, skip, weaken, or bypass tests to make CI green. Failed tests/CI block completion until investigated, fixed, and rerun. Report only tests actually executed and inspected. Production requires explicit project-owner authorization.


## 14. Live repository and CI status — 2026-12-25

The repository is intentionally public during the current development period to use GitHub-hosted Actions runners. This is a temporary delivery choice, not a change to the product architecture or a commitment to keep the repository public permanently.

- Current base `main` SHA at this update: `a03d92bcb0641ef04a9918cb415603df199d483a`.
- The current main tree is documentation-first and contains no confirmed application source tree or runnable application package manifest. Earlier frontend source and quality evidence belongs to unmerged feature branches/PRs and is not canonical on main.
- Main's Documentation Quality workflow still references self-hosted labels at the base SHA. PR #71 proposes `ubuntu-24.04` and adds a static regression test to prevent self-hosted labels from returning to that workflow. Final exact-head Documentation Quality #51704502960 passed on `9e123820df8460398841b4e0f37f470b0e4b7af1`; main integration remains pending.
- During public mode, all project workflows (Docs, Web, Browser and future Backend/API/Database/Security checks) must use GitHub-hosted runners. Mac/MSI/UTM/WSL runner work is separate and out of scope for this project.
- Do not automatically switch to self-hosted runners if repository visibility changes. Require separate runner qualification, security review and explicit approval.
- This status update does not claim that Frontend, Backend, Database, Admin UI, Staging or Production are ready. See the current feature PRs and their exact-head evidence before treating proposed code as integrated product functionality.

Issue #68 and PR #71 track the runner-policy change. Main branch protection remains a separate unresolved governance control; this PR does not change repository settings.


### Exact feature-branch quality evidence — 2026-12-25

The latest application-quality evidence is on unmerged PR #63 head `9d053ddd99a6ffaf4d9735cf9394b6106a18650c`, not on main:

- Web Quality #51703951741: SUCCESS — 39/39 source tests, npm audit 0 vulnerabilities, ESLint, TypeScript and Next.js production build.
- Browser Quality #51703951857: SUCCESS — 20 passed, 4 intentional skips; Chromium axe WCAG 2.2 AA checks passed; artifact #17816506143 uploaded.
- Documentation Quality #51703951715: SUCCESS — documentation validation and hosted-only runner policy regression tests.
- All three ran on GitHub-hosted Ubuntu 24.04 with `contents: read`.

PR #63 remains Draft and stacked on PR #48. This is not a merge, G4 design acceptance, Staging verification or Production readiness. Main remains documentation-first until the frontend PR chain is safely integrated.


### Final main-workflow CI fix validation — 2026-12-25

PR #71 final head `2d30f3c138376fd42fa16116865ddba499299c9b` passed Documentation Quality #51704406051 on GitHub-hosted Ubuntu 24.04. Six Python tests passed; documentation validation passed (required files, UTF-8, local links); token permissions were `contents: read`. PR #71 remains Draft/unmerged, so main's current workflow is not yet changed. No application build or Production readiness is implied.
