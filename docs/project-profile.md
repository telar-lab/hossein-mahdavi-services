# Project Engineering Profile — Dama Gostar Service Platform

Project ID: HM-SERVICE-001
Profile version: 1.4.0
Prepared: 2026-12-24
Audit outcome: PARTIAL — initial adoption baseline; project execution evidence remains incomplete.
Repository: https://github.com/telar-lab/hossein-mahdavi-services
Default branch: main
Main SHA at assessment: a03d92bcb0641ef04a9918cb415603df199d483a
Central standard: Telar Otragh Lab Engineering System v1.0.0 — Approved baseline, untagged.
Immutable central baseline: 66d6cc02784a8145c165dcae26908dd74da2dedc
Central main observed: 0fa89419c6a5965b3920a72350006d34ce23c131 (current main at assessment; not a substitute for the immutable baseline).

## 1. Identity and authority

| Role / fact | Current record | Confidence / action |
|---|---|---|
| Product / project | Dama Gostar Service Platform | Verified in repository |
| Client / business context | Hossein Mahdavi Services Platform | Project identity in repository; legal entity and contract authority must be verified against signed agreement |
| Business-content source | Amirhossein Mahdavi | Recorded in Project Status; does not by itself establish client approval authority |
| Delivery organization | Telar Otragh Lab | Verified in repository |
| Company Engineering System Owner | Mohammad Goli Talari | Central governance record |
| Project Product Owner / day-to-day approver | UNKNOWN / verify in project agreement | Do not infer from GitHub admin access |
| Client acceptance / publication authority | UNKNOWN / verify in signed agreement | Required before customer-facing acceptance or publication |
| Technical Owner / release operator | Project-specific assignment pending confirmation | Do not infer from team-wide role descriptions |
| Data Owner / custodian | Client ownership is the documented principle; exact contractual allocation pending | Verify agreement and data-processing responsibilities |
| Support / incident contact | UNKNOWN | Must be named before operation |

## 2. Product, users and scope

Outcome: Persian, RTL, responsive service website with a basic single-administrator panel for service-request intake and public content management.

User roles: public visitor/requester; one administrator. No public customer account or multi-tenant model.

Critical journeys:
1. Visitor discovers a service and reads accurate service information.
2. Visitor submits a service request with required name, phone, service, city and area; optional address, description, image and preferred contact time remain optional.
3. Administrator securely accesses the panel, reviews a request and updates its status under approved transition rules.
4. Administrator manages approved public service, portfolio, blog and general-settings content.

Phase 1 includes Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, Service Request; admin Login, Dashboard, Requests/Details, Services, Portfolio, Blog and General Settings; server-validated request intake, content management, technical SEO, responsive implementation and a separately authorized Production release.

Explicit exclusions: full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp ingestion, mobile app, AI/advanced automation, ongoing SEO services and advertising.

The signed/final agreement takes precedence over repository summaries. Scope changes require a change record with cost, schedule, dependency and acceptance impact.

## 3. Capability tailoring and risk

Applicable profiles: Corporate / content website; public lead and service-request intake; internal admin operations; file upload/private attachment handling (planned).

Not applicable in Phase 1: ecommerce/payment, SaaS/multi-tenant, AI agent autonomy, accounting/inventory, automated customer messaging.

Project baseline risk: R2 because the intended system handles personal contact/request data and includes administrator authentication, authorization and private request access. This is a planning baseline, not a claim that those controls are implemented.

Change risk is assessed per change: isolated presentation-only changes may be R1; API/database/auth/privacy/upload changes are at least R2; actual Production release, destructive data operations, access/secret changes or external customer messaging are R3.

R3 operations require exact human authorization for action, target, environment, SHA, timing, operator and recovery plan.

## 4. Architecture and implementation state

Approved architecture recorded in ADR-0001, merged through PR #37:
- Modular Monolith.
- Frontend: Next.js App Router + TypeScript with SSR/SSG/ISR.
- Backend: Laravel 13 + PHP 8.4.
- Database: MySQL 8.
- REST JSON API under /api/v1.
- Laravel Sanctum SPA/session authentication.
- Target hosting direction: AzarOnline cPanel.

Architecture approval does not prove that the purchased hosting plan supports the required Node/PHP runtime, extensions, process model, workers, storage, database version or deployment topology. Exact hosting plan evidence is not yet available; this is a deployment gate, not permission to silently replace the approved stack.

Repository implementation state at 2026-12-24:
- Current main SHA is `a03d92bcb0641ef04a9918cb415603df199d483a`; it contains project documentation and the Documentation Quality workflow, not the frontend application.
- PR #45 remains Draft/open/unmerged at head `863a42e79ab88b879759bb9e8ba09314cf3de989`, based on a main SHA four commits behind current main. It contains Next.js App Router source, `package-lock.json`, source tests, Web/Browser workflows and npm ci. Exact-head Web #49017972479, Browser #49017972514 and Docs #49017972486 failed before executable steps (`steps=null`); no current test PASS is evidenced.
- PR #48 remains Draft/open/unmerged at head `92b0a9fe5dc2e72c7080ada5ae991b9e0e6a04bb`, stacked on PR #45. Its exact-head Web #49282362567, Browser #49282362508 and Docs #49282362536 also failed before executable steps. G4 visual handoff and owner acceptance remain BLOCKED.
- PR #63 (head `61f8f20091df18829186f544322fc0a267c726a1`) routes Documentation, Web and Browser workflows to the private runner; runs #51615139170, #51615139151 and #51615139537 were queued at last check. No PASS is claimed.
- No Laravel application, migrations, live API, admin authentication, request persistence, Staging environment or Production release is evidenced on main.
- Browser/visual/accessibility acceptance is not verified on the current PR heads.

## 5. Data, security and privacy

Known planned request data: full name, phone, service, city, area; optional address, description, image and preferred contact time. Admin account/session data will also be processed. Treat request records and attachments as confidential personal data; do not copy real customer records into Git, test fixtures or central governance records.

Data Owner: client/business owner, subject to signed agreement.
Data custodian/processor responsibilities: confirm in agreement before live collection.
Retention, deletion, anonymization, export, backup retention and incident-notification responsibilities: PENDING OWNER/CONTRACT DECISION.
Admin auth, session topology, CSRF/CORS, cookies, rate limits, upload constraints, private attachment authorization and recovery: design/contract work remains open under Issue #42 / PR #43.
Secrets must remain in approved secret-management locations; record references and owners only, never values.
No production personal data or secrets were inspected during this baseline audit.

## 6. Environments, quality and operations

| Area | Verified state |
|---|---|
| Local frontend source | Exists on PR #45 only; not merged to main |
| Documentation CI | Active on main after PR #61; exact-head run #50778828916 passed on MSI WSL; post-merge run not observed |
| Frontend CI | Web/Browser workflows exist on PR #45/#48; current exact-head runs failed before steps; PR #63 private-runner runs queued |
| Backend / database CI | Not present / not assessed because application source is not on main |
| GitHub main protection | Last recorded observation was `protected=false` on 2026-12-12; current protection endpoint returned 403 to the connected integration, so current enforcement is NOT VERIFIED |
| Staging | Not evidenced |
| Production | Not evidenced; no Production authorization granted |
| Hosting plan / runtime | AzarOnline cPanel target direction; purchased plan and capabilities unverified |
| Domain / DNS / SSL | Ownership and operational configuration unverified |
| Monitoring / backups / restore | Not evidenced |
| Support / incident response | Named owner and runbook pending |

## 7. Central Engineering System adoption

Central source: https://github.com/telar-lab/engineering-system
Adopted policy baseline: v1.0.0, immutable SHA 66d6cc02784a8145c165dcae26908dd74da2dedc, labelled Approved baseline — untagged (no GitHub tag/release object was published at assessment).
Current central main is recorded separately for navigation and change awareness; project conformance is pinned to the immutable approved baseline.
Project-local tailoring is recorded in this profile and the control register.
No central policy exception is requested by this profile.
Adoption outcome: PARTIAL. Project-local baseline from PR #46 is merged. Central POL-20 v1.0.0 is approved, but local adoption remains proposed in open PR #58 (head `cf6423f6d2ca104be1386ac9ec787ff532cde9d4`); no exact-head workflow run was returned. Controls remain unverified where current technical evidence is absent.

## 8. Review

Adoption owner: Company Engineering System Owner, with project-specific authority to be verified.
Last assessed: 2026-12-24.
Next review: after PR #63 exact-head CI, G4 visual handoff, Issue #42 contract decisions, client content approvals in PRs #32/#34/#41, and confirmation of hosting/authority facts.
This profile is not a client acceptance record, production readiness declaration or legal opinion.

## 9. Live governance and high-impact findings — 2026-12-24

- PR #61 merged to main at `a03d92bcb0641ef04a9918cb415603df199d483a`; Documentation Quality exact-head run #50778828916 passed on the private MSI WSL runner. This is docs-only evidence.
- PR #58 local POL-20 adoption is open/unmerged and has no exact-head workflow run. The assistant is following the central policy and Skill, but project-local adoption is not claimed.
- PR #63 is a Draft CI workstream on PR #48; three workflow runs are queued, not passed.
- PR #60 records a commercial contract baseline from conversation only; the exact final DOCX/PDF and signature/execution status are unverified. It does not establish the legal signatory, client approval authority or executed terms.
- PRs #32/#34/#41 client content and asset approvals remain open/unmerged. Do not publish from those branches as canonical main content.
- PR #43 and child proposals #53/#54/#56 remain open and unverified; Issue #42 is open and blocks backend, API, DB, auth, private upload and live request persistence.
- **R3 / DEP-018:** a prior Vercel audit recorded a Production-target deployment from feature branch `feat/44-phase1-application-foundation` at SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a`, with Production approval and branch configuration unverified. This record is not revalidated in this refresh. Do not pause, rollback, promote, reassign aliases, change domains or alter Production settings without exact human approval.
- The connected GitHub integration cannot currently read branch-protection details (403); last known observation from 2026-12-12 was unprotected. Treat current enforcement as unknown.
- No Staging or Production deployment, DNS change, migration, data operation, paid commitment or client communication occurred.


## Application CI live checkpoint — 2026-12-24 19:02 UTC

PR #63 exact head `61f8f20091df18829186f544322fc0a267c726a1`: Web Quality #51615139151 was cancelled before executable application steps; Documentation Quality #51615139170 completed setup/checkout but cancelled during Python setup, with validator steps skipped; Browser Quality #51615139537 remained at `npm ci` at last inspection. Browser log retrieval returned BlobNotFound/404. No current app test/build/browser/accessibility PASS is evidenced and no root cause is established. This supersedes the earlier “all three queued” snapshot only for these exact runs. G4 and Issue #42 gates remain unchanged.


## PR #63 final execution checkpoint — 2026-12-24 19:05 UTC

All three private-runner workflows on exact head `61f8f20091df18829186f544322fc0a267c726a1` completed as cancelled. Web Quality exposed no executable app step; Documentation Quality was cancelled during Python setup before its validator; Browser Quality was cancelled during `npm ci` before Playwright/browser installation or tests. Browser log records cancellation at 19:03:40 UTC; Docs at 17:58:03 UTC. The Web log endpoint returned BlobNotFound/404. No cancellation initiator or reason is known. Application CI remains NOT VERIFIED; no app defect or runner root cause is inferred. Do not auto-rerun until cancellation intent and runner readiness are checked. G4 and Issue #42 remain unchanged.


## Public repository security and deployment checkpoint — 2026-12-24

- [Issue #68](https://github.com/telar-lab/hossein-mahdavi-services/issues/68) tracks public-fork CI safety. [PR #69](https://github.com/telar-lab/hossein-mahdavi-services/pull/69) applies fork-to-hosted routing to main Documentation quality; [PR #63](https://github.com/telar-lab/hossein-mahdavi-services/pull/63) applies it to Docs/Web/Browser. Exact-head CI is not yet complete.
- [PR #67](https://github.com/telar-lab/hossein-mahdavi-services/pull/67) contract docs latest head passed Documentation Quality run #51649469872; documentation-only validation.
- Vercel Production target: old READY deployment from feature branch at SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a` with verified `hossein-mahdavi-services.vercel.app` alias; current main Production-target deployment failed `missing_root_layout`. PR #63 code branch has READY Preview on SHA `f02612702000071fbbef6e96d90ebbc17d959702`. SSO protection `all_except_custom_domains`; public reachability not verified; no Production action.
- Main branch is unprotected and has no rulesets; GitHub Free public now supports both, but integration admin permission is unavailable.

## Source correction branch checkpoint — 2026-12-24 19:18 UTC

Branch `fix/phase1-content-integrity-mobile-nav` (base PR #63 head `61f8f20091df18829186f544322fc0a267c726a1`, latest commit `22031f4a84299a9918534b4ec1d9a46c7c57b614`) contains content-integrity and accessibility fixes without selecting a new visual direction: About is a noindex placeholder until approved copy exists; Home/Services expose broad domains only; mobile navigation CSS now matches the button markup and honors `hidden`; CTA selector and Persian heading tracking are corrected; Services/request sections are labelled. The updated source assertions passed 25/25 in a dedicated source-level harness, and logo/font/license assets were verified. Full Node/npm tests, build, browser/axe and visual QA remain unrun. No PR, CI, merge or deployment yet. G4 and Issue #42 remain blocked.


## Public-repository and content correction handoff — 2026-12-24

- PR #69 main Documentation workflow: fork PRs to GitHub-hosted Ubuntu; same-repo trusted events to MSI.
- PR #63 Docs/Web/Browser workflows: same routing; exact head `f02612702000071fbbef6e96d90ebbc17d959702`; Browser #51649680864 in progress at npm ci, Web #51649681004 and Docs #51649680933 queued.
- PR #70 content-integrity/mobile accessibility fix: exact head `e8a6e9d1604b82bd8d6dd99017f6cd6fde50fc3d`; Web #51650873757, Browser #51650873787 and Docs #51650873735 queued; Vercel Preview READY `dpl_jVv4ymuTB5bAcLwHcoVuESueKBVx`.
- PR #67 docs exact-head PASS #51649469872; documentation only.
- Main protection absent; public GitHub Free supports branch protection/rulesets, but connector lacks admin write/read. Issue #33 open.
- Existing Production-target deployment from feature branch remains owner-approval blocked; main production-target build failed due missing app source; public reachability not verified.
- No backend, migrations, auth, request persistence, private uploads, Staging/Production, DNS, alias, Vercel settings or client content publication. G4 and Issue #42 remain blocked.

## Runner identity correction — 2026-12-24

- The Dama repository's completed PR #69 Documentation Quality run #51649693681 reports runner `telar-private-ci-dama`, Linux/X64. Its underlying physical host is not established by the GitHub job log; previous references to MSI are superseded.
- Browser Quality now uses free GitHub-hosted Ubuntu for all events. Web/Docs trusted same-repository runs use the repository-scoped `telar-private-ci-dama` runner; public forks use hosted.
- PR #63 current head `1c92c8caae1ebb99846dce84cf4e790e68e179fa`: Browser #51652643904 in progress; Web #51652644175 and Docs #51652643974 queued.
- PR #70 current head `9b24613c0f0c3dc62650834d61bf95c38cb56369`: Browser #51652833514 in progress; Web #51652833457 and Docs #51652833446 queued.
- PR #69 exact-head Docs Quality #51649693681 passed.
- No runner host or permissions changed.

## Current execution profile — 2026-12-24 19:47 UTC

- Repository: public, main SHA `a03d92bcb0641ef04a9918cb415603df199d483a`; 47 branches, 23 open PRs, 11 open Issues; main has no branch protection/rulesets.
- Active app ancestry: #45 → #48 → #63 → #70. PR #70 current head `fd17ddd`, 5 ahead / 1 behind parent; exact-head Web queued, Browser in progress, Docs pending. Prior Web run had audit 0 vulnerabilities and tests 39/39; lint failure fixed in current head. Do not claim all green.
- PR #63 current head `481ddcf`: Browser in progress, Web/Docs queued. Same-repository Web/Docs use private runner; fork PRs hosted; Browser hosted. Actual runner identity `telar-private-ci-dama` Linux/X64; physical host unknown.
- PR #69 Docs run succeeded but security PR remains Draft/unmerged; no real fork test. Main still has old workflow.
- About/Home axe contrast defects were corrected without weakening checks; latest all-route browser scan remains in progress.
- Vercel free daily deployment cap reached; avoid repeated previews. G4 and Issue #42 remain blockers. No backend, migrations, auth, request persistence, private uploads, Production, DNS or Vercel settings changed.


## Validated parent feature checkpoint — 2026-12-24 20:00 UTC

- PR #70 merged into PR #63 only, merge `cbbc419dc801c7a9dbbc760ea0f114b8eef6ae22`.
- PR #63 exact head passed Web #51657134948 (39 tests, audit, lint, typecheck, build), Browser #51657134888 (20 passed, 4 skipped, public-route axe and artifacts), Docs #51657135009 (validator and repository docs).
- PR #63 remains Draft, 21 ahead / 0 behind PR #48. G4 and Issue #42 remain blocked; no main merge or Production action.
- Inventory: 47 branches; 22 open PRs; 11 open Issues. PR #62 Docs retry passed; PR #64 previous Docs check passed and this update needs a new run.
- Main unprotected; PR #69 Draft/unmerged and public-fork workflow exposure on main remains. Vercel daily free cap reached. No backend, migrations, auth, data, DNS, domain, Vercel settings, secrets or runner permissions changed.
