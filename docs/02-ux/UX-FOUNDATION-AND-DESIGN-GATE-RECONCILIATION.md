# Dama Gostar — UX Foundation & Design Gate Reconciliation

**Version:** 1.0.0  
**Status:** WORKING BASELINE — NOT APPROVED FOR IMPLEMENTATION HANDOFF  
**Date:** 2026-12-14  
**Related:** Issue #35, PR #48, Central System Conformance Check 2026-12-14

## 1. Purpose and governing rules

This document reconciles the existing Dama Gostar product, UX and design records with the central Engineering System and the project-local product-design Skills. It is an evidence-based working baseline, not a client approval, design sign-off or authorization to implement additional UI.

Governing sources:
- Central approved Engineering System v1.0.0, immutable SHA `66d6cc02784a8145c165dcae26908dd74da2dedc`.
- Central `docs/16-product-design-ux.md`, `docs/05-quality.md`, `docs/12-controls-evidence.md`, `docs/17-skills-governance.md`.
- Project `AGENTS.md`, `PROJECT_RULES.md`, `docs/project-profile.md`, Issue #35 and current UX records.
- Project-local provisional Skills under `.agents/skills/`, used as required by project AGENTS. Their pilot provenance and non-approved status are documented in `docs/engineering/SKILLS-ADOPTION.md`.

No design artifact or code is accepted solely because it exists, compiles, or was previously described as premium.

## 2. Verified product boundaries

### Confirmed at repository baseline
- Product: Persian-first, RTL, responsive public website and planned single-administrator panel for Dama Gostar.
- Public visitor and one administrator are the recorded user roles.
- General service areas recorded: split AC/cooling; heating/package equipment; plumbing/building installations; service and repair.
- Phase 1 includes public content pages and planned admin content/request management as described in `PROJECT_RULES.md` and `docs/project-profile.md`.
- Current request submission is not operational; backend, privacy, upload, retention and security contracts remain approval-gated.
- No CRM, dispatch, scheduling, ecommerce, payments, automated SMS/WhatsApp ingestion, accounting, inventory or AI automation in Phase 1.
- Real service details, coverage, hours, prices, credentials, testimonials, project proof, contact methods and publication content require client confirmation.

### Unknown / not approved
- Final service taxonomy at the level of specific repair/install/maintenance tasks.
- Actual service coverage, response commitments, availability and accepted request types.
- Client-approved service copy, portfolio, editorial articles, project photography and business differentiators.
- Client authority for final content, visual acceptance and publication, where not evidenced by signed agreement.
- Final privacy/retention/upload requirements and production request workflow.

Never turn a proposed audience segment or journey into a public service claim without evidence.

## 3. Audience and task matrix

| Audience hypothesis | User intent / job | Information needed | Safe next action | Evidence status |
|---|---|---|---|---|
| Household visitor | Understand cooling/AC options | Device/system type, broad service scope, what to prepare | Read approved overview or call | Service area recorded; detailed catalogue requires confirmation |
| Household visitor | Understand heating/package options | System type, building context, symptoms or installation need | Read approved overview or call | Service area recorded; detailed catalogue requires confirmation |
| Building occupant/owner | Understand plumbing/building installation help | Type of building, location, nature and scale of request | Call to describe scope | Broad area recorded; exact work types unconfirmed |
| Equipment owner | Explain a malfunction or maintenance need | Device, observed symptom, when it occurs, location | Call; no remote diagnosis promise | Intake guidance only; no diagnosis from symptom alone |
| Commercial/building manager | Ask about a building-level request | Building type, scope, location, desired outcome | Contact for initial discussion | Audience is a hypothesis; capability/segment acceptance unknown |
| Administrator | Review and manage submitted requests | Request details, status, timestamps, authorized actions | Admin workflow after auth/API approval | Planned Phase 1; not currently implemented |
| Administrator | Maintain public content | Approved copy, images, publication status | Admin workflow after backend approval | Planned Phase 1; not currently implemented |

The commercial/building-manager row is not a verified target segment or a claim that the business accepts commercial contracts. Validate it before adding audience-specific navigation or copy.

## 4. Public information architecture — recommended gated baseline

### Core navigation candidates
1. Home
2. Services overview
3. About
4. Contact

### Conditional destinations
- Portfolio and project detail: publish only when authentic, client-approved project evidence exists.
- Knowledge / Blog and article detail: publish only when reviewed useful content, authorship and editorial ownership exist.
- Service detail pages: keep disabled/noindex until exact service taxonomy, copy and acceptance are confirmed.
- Service request: keep non-operational until secure API, privacy, retention, upload and security contracts are approved and implemented.

Do not expose speculative industries, building segments, service categories or empty archive destinations merely to make navigation appear larger.

## 5. Critical journeys and acceptance paths

### Journey A — visitor identifies a need
Entry: Home or direct landing page.  
Intent: understand whether Dama Gostar's recorded service areas are relevant.  
Path: identify need → open the relevant approved overview → understand what information to prepare → call/contact.  
Failure/recovery: if the request does not fit the published scope, make no promise; invite a direct inquiry only where the contact channel is verified.  
Acceptance: visitor can identify the broad service area and next step without guessing.

### Journey B — visitor describes a malfunction
Entry: Home, Services or Contact.  
Intent: explain an equipment issue.  
Path: choose service/repair context → read a clear note that symptoms alone do not establish diagnosis → prepare device/location/symptom information → contact.  
Acceptance: no false remote diagnosis, guaranteed repair or unsupported response-time claim.

### Journey C — visitor asks about a building installation
Entry: Home or Services.  
Intent: explain a building-level requirement.  
Path: broad installation overview → identify location, building type and scope → direct contact.  
Acceptance: the UI does not imply engineering design, supervision, industrial contracting or guaranteed project acceptance unless confirmed.

### Journey D — request form (future, inactive)
Entry: approved request CTA.  
Intent: submit a structured request.  
Path: explain data use → collect minimum required fields → validate → submit → show clear success/reference or recoverable error.  
Acceptance gate: no activation until API, authentication boundary, privacy notice, retention, upload security, rate limiting, storage access and recovery contracts are approved and tested.

### Journey E — administrator request handling (future, design-only)
Entry: authenticated admin.  
Intent: understand new requests and update status.  
Path: dashboard summary → filter/list → detail → authorized status transition → confirmation and audit feedback.  
Acceptance gate: role/auth/session/CSRF/API/data model and allowed status transitions approved before implementation.

### Journey F — administrator content management (future, design-only)
Entry: authenticated admin.  
Intent: create/edit public content safely.  
Path: list → edit/create → preview → validate → save/draft/publish under explicit permission.  
Acceptance gate: content schema, image handling, publication workflow, authorization and audit semantics approved before implementation.

## 6. Home page storyboard — working proposal

This is a content and composition plan, not an accepted visual handoff.

1. **Signature cover:** strong brand-led composition; concise truthful statement; one primary contact action and one service-discovery route.
2. **Need selector:** direct paths for cooling, heating, building installations and service/repair, only at the level verified by client.
3. **Cooling editorial feature:** meaningful explanatory content and conceptual/approved equipment imagery; no fabricated project scene.
4. **Heating editorial feature:** distinct composition, useful context and preparation information.
5. **Building systems feature:** residential/building-scale explanation; explicitly avoid industrial scale or unconfirmed design/contracting claims.
6. **Service/repair guidance:** symptoms as information to describe, not diagnosis; no safety advice without technical review.
7. **How to start:** only the confirmed communication steps; no implied guaranteed inspection, quotation time or service acceptance.
8. **Preparation panel:** location, device/system and request context; keep information genuinely useful.
9. **Knowledge feature:** include only when an approved, useful article and editorial owner exist; otherwise omit rather than fabricate.
10. **Contact close:** one clear contact action with verified phone/hours/channels only.

Each module needs a unique purpose and visual rhythm. Do not solve richness by adding repeated generic cards, empty modules, fake metrics or decorative engineering data.

## 7. Visual direction and design-system status

### Binding constraints
- Preserve canonical logo/banner originals unchanged.
- Use only the brand-aligned navy / technical blue / restrained orange / accessible deep-orange / silver / neutral direction recorded in `BRAND-COLOR-IMPLEMENTATION.md`; exploratory green/sage/ivory/copper is superseded.
- Do not use the banner prominently until its embedded wording is verified against the canonical public name.
- Conceptual SVGs and generated visuals are illustrative, never completed project proof.
- Use residential/building-scale imagery, not industrial plants or factory systems.
- Preserve the approved Next.js/Laravel/MySQL architecture; no UI library replacement without ADR.

### Required direction-selection work
The current Art Direction v2 is a proposal and implementation blueprint; it is not owner-approved merely because code has been written. The owner-feedback reset asks for three genuinely distinct concepts. Prepare and compare:
- **Direction A — Architectural editorial:** large architectural compositions, asymmetric editorial typography, strong material/space imagery and restrained technical overlays.
- **Direction B — Precision systems atlas:** diagrammatic building/system visualization, structured navigation and technical information hierarchy, without fake measurements or industrial scale.
- **Direction C — Human service journal:** warm residential context, practical service storytelling, close-up equipment details and approachable editorial modules.

These are design exploration labels only. No direction is selected or approved in this document. Compare each against brand authenticity, task clarity, asset feasibility, mobile behavior, accessibility, content depth and realistic business scale. Obtain owner selection before locking visual design.

### Design system deliverables
- Source asset inventory and provenance.
- Semantic color token map with rendered WCAG 2.2 AA contrast results.
- Persian typography scale, font source/license and mixed bidi behavior.
- Spacing, grid, container, breakpoints, radius, elevation and motion tokens.
- Header/footer/navigation, CTA, service feature, content module, form, list/detail, notice and admin patterns.
- Complete default/hover/focus/pressed/selected/disabled/loading/empty/validation/error/success/permission states.
- RTL icon behavior, touch targets, zoom/reflow and reduced-motion behavior.
- Mapping from approved design source to CSS variables/components and version/change log.

The existing design-system v1 and exploratory Figma/MagicPath concepts must be reconciled with the approved canonical brand palette and owner feedback before they can be used as the implementation source.

## 8. Required responsive and accessibility handoff

At minimum, design and verify 360, 390, 640, 768, 900, 1024, 1280 and 1440 CSS-pixel widths, plus content-driven intermediate widths where layout transitions occur.

For each critical route/state:
- Desktop and mobile compositions, not just scaled desktop.
- No horizontal overflow or clipped Persian text.
- Bidi-safe phone, Latin identifiers, URLs and punctuation.
- Semantic heading/landmark structure and accessible names.
- Keyboard-complete navigation and visible focus.
- Logical focus order and focus management for menus/dialogs.
- Rendered text/non-text contrast, including hover/focus/disabled states.
- Screen-reader announcement of status, validation and async outcomes.
- Touch-target and zoom/reflow review.
- Reduced-motion behavior and meaningful non-animated fallback.
- Loading, empty, error, success, disabled and permission states where applicable.

## 9. G4 design handoff checklist

- [ ] Owner/audience/task matrix reconciled with client-confirmed service scope.
- [ ] Sitemap/navigation and content taxonomy approved.
- [ ] Critical visitor/admin journeys and recovery states documented.
- [ ] Three distinct visual directions compared; one explicitly selected by owner.
- [ ] Canonical asset inventory and content evidence matrix complete.
- [ ] Semantic design tokens and typography documented.
- [ ] Desktop/mobile critical screens and full Home composition complete.
- [ ] Component inventory, variants and interaction states complete.
- [ ] RTL, responsive, keyboard and accessibility notes complete.
- [ ] Approved source/version, owner and design-to-code mapping recorded.
- [ ] UX/UI Review template completed with evidence and decision.
- [ ] Critical/High findings closed or authorized time-bounded exception recorded.

Until this checklist is accepted, G4 remains BLOCKED and no further material UI implementation is authorized by this working document.

## 10. Verification and governance

- Every implementation increment must trace requirement → Issue → design/handoff → PR → exact SHA → tests/checks → UX/UI evidence → handoff.
- Exact-SHA CI is mandatory; runner allocation failure is BLOCKED/NOT VERIFIED, not PASS.
- Browser QA must capture route/state/viewport/browser/environment/SHA. Screenshots alone do not prove task completion or accessibility.
- Use `templates/ux-ui-review.md` and record UX-01…UX-10 in the project control register.
- Keep PR #48 Draft until design acceptance, exact-head CI, rendered responsive/accessibility QA and independent review are complete.
- This document does not approve client content, visual direction, public publication, backend activation, merge, Production or external configuration changes.

## 11. Change log

- 2026-12-14: Initial reconciliation of central Engineering System, project instructions, local Skills, product boundaries, audience/task hypotheses, IA, critical journeys, Home storyboard, visual direction options and G4 handoff requirements.


## Supersession notice — customer-accepted homepage baseline — 2026-12-26

The earlier exploratory A/B/C selection gate in this working document is superseded by OWNER-ACCEPTED-HOMEPAGE-BASELINE.md. The customer has already reviewed and liked the current homepage/template; preserve its composition and extend its visual language through route-specific page templates. Do not block G4 on choosing A/B/C. G4 is IN PROGRESS, not BLOCKED: source-derived handoff and automated screenshot/axe evidence exist, while manual screen-reader, 200% zoom/reflow, remaining interaction states, original client screenshot comparison and client/owner visual acceptance remain open.
