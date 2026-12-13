# Dama Gostar — UX Architecture, Journeys & Content Evidence Matrix

**Project:** HM-SERVICE-001  
**Version:** 0.1.0  
**Date:** 2026-12-13  
**Status:** Proposed architecture baseline; client facts and final content remain unverified  
**Depends on:** `COMPETITIVE-UX-RESEARCH-BASELINE.md`, `UI-UX-SPECIFICATION.md`, `PROJECT-CHARTER.md`

## 1. Product outcome

Help household and commercial visitors in the confirmed service area understand whether Dama Gostar handles their technical need, find trustworthy supporting information, and submit a clear service inquiry with minimal effort. Give the sole administrator a reliable way to triage website-submitted requests and maintain approved public content.

This is a request-intake website and lightweight owner panel, not a live scheduling system, full CRM, technician dispatch system, marketplace, or ecommerce product.

## 2. Audience intent models

### A. Household customer — urgent repair
- Trigger: equipment stopped, poor performance, leak, unusual noise, or loss of heating/cooling.
- Primary question: does the business handle this problem and how do I contact it?
- Needs: service category, concise explanation of scope, confirmed coverage, direct contact option, simple request path.
- UX risk: burying the contact action under brand storytelling or asking for too much information.

### B. Household customer — planned installation or replacement
- Trigger: new equipment, renovation, replacement, or a planned upgrade.
- Primary question: what systems and installation work are supported, what information is needed for an estimate?
- Needs: service-specific explanation, prerequisites, real examples if available, request form.
- UX risk: implying product availability, pricing, brands, guarantees, or technical compatibility without evidence.

### C. Household customer — periodic maintenance
- Trigger: seasonal preparation or routine servicing.
- Primary question: is maintenance offered and what does it include?
- Needs: only client-confirmed maintenance scope and a way to ask for service.
- UX risk: inventing service packages, schedules, maintenance plans, or recurring subscriptions.

### D. Commercial customer / building manager
- Trigger: building, office, shop, or multi-unit technical issue or planned work.
- Primary question: can the provider assess a commercial/building requirement and what details should be submitted?
- Needs: business/building context, issue description, location, optional photo, callback preference.
- UX risk: presenting unverified commercial project capability or suggesting formal SLA/emergency coverage.

## 3. Proposed public information architecture

- **Home** `/`
  - Clear business/service category statement (approved copy only)
  - Primary action: request a service
  - Secondary action: explore services
  - Approved service categories
  - How the request process works (only actual operating steps)
  - Evidence-led trust section (hidden until proof is supplied)
  - Contact and confirmed service-area summary
- **About** `/about`
  - Business introduction, approach, team/owner details, real photos — all client supplied/approved
- **Services** `/services`
  - Service categories and concise descriptions
- **Service detail** `/services/[slug]`
  - Service-specific explanation, included/excluded scope, suitable customer need, prerequisites, FAQ where verified, related services, request CTA
- **Portfolio** `/portfolio`
  - Only approved real projects; otherwise intentionally empty/hidden rather than fabricated
- **Portfolio detail** `/portfolio/[slug]`
  - Actual work description, location at safe granularity, scope, images and publication permission
- **Blog** `/blog`
  - Only approved, useful, technically reviewed articles
- **Article detail** `/blog/[slug]`
- **Contact** `/contact`
  - Confirmed phone, WhatsApp if verified, hours, address/map only if confirmed
- **Service request** `/request-service`
  - Short, accessible inquiry form; no live slot selection or booking promise

Global navigation should remain compact. On mobile: brand + menu control; do not put a repeated phone number into the header. Primary CTA should be request-service. Phone contact belongs in the contact page and in a deliberate urgent-contact context only.

## 4. Core journeys

### Journey 1 — urgent household need
Home / Search landing → identify relevant confirmed service → inspect short service explanation → choose call or request → submit minimal form → success only after persistence is confirmed → administrator reviews request.

### Journey 2 — planned installation
Search/service page → review service scope and prerequisites → review genuine portfolio evidence if available → request service/estimate → provide system/location/context → administrator follows up outside the website.

### Journey 3 — commercial/building inquiry
Home or relevant service page → commercial/building context → request form → select service category and customer type if approved → provide site area and issue summary → optional photo → admin triage.

### Journey 4 — owner request management
Admin login → request list → search/filter by status/service/date → request detail → review submitted data and attachment safely → change status with confirmation and history → contact customer outside the application. No automated SMS/WhatsApp is implied.

### Journey 5 — owner content maintenance
Admin login → relevant content section → create/edit draft → preview → validate required fields and media → publish/unpublish with confirmation. Only supported content types and fields are included in Phase 1.

## 5. Request form architecture

Required fields from the project charter:
- Full name
- Phone number
- Service type
- City
- Area

Optional fields:
- Exact address
- Short description
- Image attachment
- Preferred contact time

UX rules:
- Explain why each requested field is needed where it is not self-evident.
- Use correct Persian input direction and numeric handling.
- Preserve valid values after recoverable errors.
- Show field-level validation and accessible summary.
- Prevent accidental duplicate submission.
- Restrict file types/size according to the eventual security contract.
- Never show a success state or tracking code until backend persistence confirms it.
- Do not ask for preferred appointment slots; the Phase 1 product does not include scheduling.
- Keep optional fields visually optional and do not force image upload.

## 6. Content evidence matrix

| Content / claim | Current status | Release rule |
|---|---|---|
| Business name / spelling | Needs client confirmation | Confirm exact public form |
| Logo / brand colors | Source files not yet verified | Do not lock palette until assets reviewed |
| Service categories | Initial list exists in charter; final list pending | Publish only approved categories |
| Service descriptions / technical scope | Pending | No detailed copy before client approval |
| Service areas | Not confirmed in this baseline | No city/area SEO landing pages until confirmed |
| Working hours | Prior project records report 08:00–20:00; days need confirmation | Reconfirm before display |
| Phone number | Supplied in project materials; verify exact public formatting | Use only in intentional contact locations |
| WhatsApp / social links | Not verified | Hide until account/link confirmed |
| Address / map | Not verified | Do not display or embed |
| Portfolio | No verified work evidence in this baseline | Hide empty section or use truthful empty state |
| Reviews / ratings | No approved source | Never fabricate or import unverified ratings |
| Credentials / guarantees / brands | Pending | Publish only with evidence and permission |
| Team / technician photos | Pending | No AI concept art as real team imagery |
| Articles | No approved editorial corpus | Do not publish placeholder expertise claims |

## 7. Page-level composition principles

- **Home:** strong editorial hero, meaningful service overview, distinct proof/process sections, and a single dominant request action. Avoid stacking generic card grids.
- **Services index:** structured service taxonomy with enough context to choose; vary composition based on actual category count.
- **Service detail:** content-led, service-specific layout; no template filler or unsupported FAQ.
- **About:** narrative and human evidence; do not pad with fake milestones or values claims.
- **Portfolio:** image-led only when genuine assets exist; no fabricated case studies.
- **Blog:** reading-first editorial layout; only reviewed articles.
- **Contact:** simple contact choices and confirmed availability details.
- **Request:** calm, focused form with clear field groups and a transparent next-step explanation.
- **Admin:** operational density distinct from the public site; clear list/detail hierarchy, status semantics, safe attachment access, and confirmation for consequential actions.

## 8. Shared state and accessibility requirements

All relevant screens must specify loading, empty, error, success, not-found, and unauthorized states. Forms need field errors, recoverable failure, pending/disabled submit, and confirmed success. Admin destructive actions need confirmation and clear feedback.

Target WCAG 2.2 AA: keyboard operation, visible focus, semantic landmarks/headings, accessible names, contrast, zoom/reflow, touch target size, reduced motion, and screen-reader announcements for dynamic status changes.

## 9. Responsive design matrix

- Mobile baseline: 360–430 px.
- Tablet: 640–900 px.
- Desktop: 1024–1440 px.
- Wide: 1600 px where layout warrants it.

Design mobile as a first-class composition, not a compressed desktop. Validate Persian line breaks, mixed RTL/LTR phone and email values, long service titles, form errors, menu behavior, image crops, and admin list-to-card transformations.

## 10. Design decision gates

Before high-fidelity design:
- complete direct competitor teardown and record screenshots/observations;
- confirm brand assets and verified client content;
- settle service taxonomy and service-area policy;
- establish whether household/commercial routing requires an explicit customer-type choice.

Then create three distinct visual directions and compare them against the same UX architecture. Do not select a visual direction by changing only color or typography. Each concept must materially differ in composition, typography, image treatment, navigation, and section rhythm.

## 11. Open questions reserved for client/owner

These are not blockers to architecture or visual exploration, but must be answered before final copy/content lock:
- exact approved service catalogue and technical boundaries;
- exact service areas and any exclusions;
- working days and emergency/after-hours availability;
- final brand spelling, logo files, colors, and permitted imagery;
- confirmed contact channels and public address (if any);
- whether commercial customers need a distinct request form path;
- what real portfolio/review/credential evidence can be published.

## 12. Acceptance criteria for this architecture

- Every public route has a clear audience intent and primary next action.
- No page relies on invented facts or generic filler.
- Request journey does not promise scheduling or persistence that is not implemented.
- Public navigation is simple and mobile-friendly.
- Admin journeys match Phase 1 single-owner scope.
- Each page has responsive behavior, interaction states, accessibility requirements, content dependencies, and testable acceptance criteria.
