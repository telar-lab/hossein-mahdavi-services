# Project Roadmap — HM-SERVICE-001

**Project:** Hussein Mahdavi Service Platform  
**Project ID:** HM-SERVICE-001  
**Version:** 1.0.0  
**Status:** Planning baseline — textual wireframe specifications 10.1–10.5 prepared  
**Last reviewed:** 2026-12-07  
**Repository:** telar-lab/hossein-mahdavi-services

## 1. Purpose and status semantics

This roadmap records the design and delivery sequence, current evidence, dependencies, and next work. The repository is the canonical project record.

Status meanings:
- **Prepared:** A specification or artifact exists; review may still be required.
- **Textual specification complete:** The structural/behavioral wireframe is documented. This does not imply a Figma file or high-fidelity visual design.
- **Pending visual design:** Final visual design, prototype, or Figma handoff has not been produced/approved.
- **Blocked / Needs verification:** A dependency or decision must be resolved before the affected implementation can proceed.
- **Implemented / Tested:** Use only after code exists and relevant tests have actually been run and inspected.

## 2. Current baseline

- Project scope: Phase 1 public Persian RTL service website, basic admin panel, service request intake, content management, basic technical SEO, and production deployment.
- No application feature implementation is confirmed in this repository at this planning stage.
- Backend direction is Laravel + Sanctum + MySQL, pending target-host verification.
- SEO-capable frontend rendering/deployment remains dependent on hosting evidence.
- No Figma file, visual mockup, application test run, Staging deployment, or Production deployment is claimed by this roadmap.

## 3. Public website design sequence

| Stage | Page / deliverable | Textual wireframe status | Visual design status |
|---|---|---|---|
| 10.1 | Home | Prepared | Pending separate visual-design review |
| 10.2 | Service Request Form | Prepared; aligned with PRD | Pending separate visual-design review |
| 10.3 | Services Listing and Detail | Prepared | Pending separate visual-design review |
| 10.4 | Portfolio Listing and Detail | Textual structural specification completed | Pending separate visual-design/Figma deliverable |
| 10.5 | Blog Listing and Article Detail | Specification prepared; see `docs/02-ux/WIREFRAME-10-5-BLOG.md` | Pending separate visual-design/Figma deliverable |
| 10.6 | About page | Not started | Not started |
| 10.7 | Contact page | Not started | Not started |
| 10.8 | Shared public shell, global navigation/footer, shared states and responsive behavior | Not started | Not started |

### 3.1 Immediate next stage — 10.6 About page

Expected scope:
- About page goals and verified business narrative.
- Page information architecture and desktop/tablet/mobile textual wireframes.
- Business introduction, experience/credentials only when confirmed, working approach, service links, contact/request CTA.
- Content integrity rules and omission behavior for unknown facts.
- Loading/error behavior only where data is dynamic.
- SEO, accessibility, RTL, responsive behavior, Design System mapping, content inputs, and testable acceptance criteria.

Do not invent company history, years of experience, certifications, team size, brands, service areas, or customer testimonials.

### 3.2 Subsequent public stages
- 10.7 Contact: confirmed phone/WhatsApp/address/hours/service areas, map only if a verified address is supplied, contact form or links only within approved scope, privacy and accessibility behavior.
- 10.8 Shared shell: header/navigation/mobile menu, footer, breadcrumbs, global CTA patterns, page containers, global loading/error/404 states, responsive and RTL consistency. Avoid duplicating decisions already governed by the Design System.

## 4. Admin design sequence

After public-page design is sufficiently stable, define detailed admin wireframes and flows:
1. Admin Login.
2. Dashboard.
3. Service Requests list, filters, details, status updates, and history.
4. Services management (list, create/edit, draft/publish, active/inactive).
5. Portfolio management (list, create/edit, media/gallery, publish lifecycle).
6. Blog management (list, create/edit, category/media, draft/publish).
7. General Settings.

Each admin stage must define authorization assumptions, data dependencies, validation, destructive confirmations, responsive table/list behavior, empty/loading/error/success states, accessibility, acceptance criteria, and tests. No multi-user roles or out-of-scope CRM features are implied.

## 5. Cross-cutting workstreams and gates

### Product and content
- Obtain client-approved brand/display name, logo, service catalogue, service areas, contact details, hours, business introduction, real portfolio, article copy, and media permissions.
- Keep unconfirmed content marked as pending; never publish placeholders.

### Architecture and hosting
- Verify PHP/MySQL/Node capabilities, SSH/Composer, cron, storage, rewrite rules, SSL, resource limits, backup support, and deployment process of the target host.
- Finalize frontend rendering strategy based on verified host support.
- Reconcile Sanctum session, cookie domain, CORS, CSRF, private file delivery, and cache invalidation before implementation.

### Data and API
- Reconcile article/service/portfolio content lifecycle, media references, redirects, request retention, and publication behavior across database/API/UX documents.
- Do not create migrations or endpoints solely from wireframes; update approved technical contracts first.

### Quality and delivery
- Every implementation work item requires an Issue with scope, explicit non-goals, acceptance criteria, dependencies, and test plan.
- Add appropriate unit/integration/E2E/accessibility/SEO/security tests.
- Do not delete, skip, weaken, mute, or bypass tests to make CI green.
- Failed tests/CI block completion until investigated, fixed, and rerun.
- Report only checks actually run and inspected.
- Use short-lived branches and PRs; keep docs synchronized.
- Staging precedes Production. Production requires explicit project-owner authorization.

## 6. Next implementation-readiness gates

Before application implementation begins:
- [ ] Client confirms business identity, service catalogue, coverage, contact details, and public content.
- [ ] Hosting capabilities are verified with evidence.
- [ ] Frontend rendering/deployment architecture is selected.
- [ ] Backend/API/database/security contracts are reconciled and approved.
- [ ] Media storage and upload security rules are finalized.
- [ ] Admin and public UX specifications are reviewed.
- [ ] Test commands/toolchain are established from actual manifests.
- [ ] CI workflows and required checks are configured and verified.
- [ ] Staging environment and rollback approach are documented.

## 7. Change log

- 2026-12-07 — Initial roadmap created. Recorded textual wireframe progress through 10.5, distinguished textual specifications from pending visual-design/Figma deliverables, and identified 10.6 About as the next design stage.
