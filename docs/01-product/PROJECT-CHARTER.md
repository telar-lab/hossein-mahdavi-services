# Project Charter — Phase 1

**Project:** Hussein Mahdavi Service Platform  
**Project ID:** HM-SERVICE-001  
**Client:** Hossein Mahdavi — Sari, Iran  
**Delivery team:** Telar Otragh Lab  
**Version:** 1.0.0 — reconciled baseline  
**Status:** Baseline; client business facts remain subject to confirmation.

## 1. Project definition

Design and develop a Persian RTL responsive website and initial administrator panel for a technical-services business. The product must introduce the business, present verified services and real work examples, provide contact paths, and receive/store/manage service requests. Architecture should allow later expansion without implementing future modules in Phase 1.

## 2. Business context and audience

Initial reported services include installation, service, and repair of heating packages/boilers, air conditioners, heating systems, plumbing, and building installations. The final list and descriptions require client confirmation.

Audiences: household customers, building managers, commercial businesses, and other customers seeking technical services. Initial geographic focus is Sari and any additional areas confirmed by the client.

## 3. Objectives

- Establish a credible online presence.
- Make verified services easy to discover.
- Provide simple phone, WhatsApp, and website request paths.
- Store website-submitted requests and make them manageable in an admin panel.
- Allow the owner to manage service, portfolio, and article content without code changes.
- Meet responsive, accessibility, security, performance, and technical SEO requirements.
- Prepare an extensible foundation for separately scoped future phases.

## 4. Phase 1 scope

Public pages: Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, and Service Request.

Admin: Login, Dashboard, Request List/Detail, Services, Portfolio, Blog, and General Settings.

Request form fields: full name, phone, service type, city, and area required; exact address, description, image, and preferred contact time optional.

Only one administrator (Hossein) uses the Phase 1 panel. Calls and WhatsApp conversations are not automatically captured. Only website form submissions are stored.

## 5. Out of scope

Full CRM, customer accounts, technician roles/dispatch, appointments, work orders, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp/call ingestion, mobile application, AI/advanced automation, ongoing SEO services, monthly content production, and advertising.

## 6. Commercial baseline

- Phase 1 development amount: 30,000,000 toman.
- Domain, hosting/server, and third-party service charges are separate.
- Estimated duration: 18–28 working days, dependent on timely client inputs and approvals.
- Technical warranty: 60 days after handover, limited to defects in agreed and delivered functionality.
- Production setup/deployment work is included in Phase 1; domain and hosting purchases are separate.
- Future phases require separate discovery, scope, and pricing.
- The final signed agreement takes precedence over this baseline.
- Do not put payment collection arrangements in client-facing documents.

## 7. Acceptance summary

All agreed pages and routes work responsively; public content is verified; the request form validates and persists data; admin access is protected; the admin can manage requests and agreed content; SEO and accessibility checks are completed; backup and restore are documented; Staging is accepted; and Production is released only after explicit authorization.

## 8. Client dependencies

Approved business name/logo, introduction, service catalogue, service descriptions, brands/equipment, contact details, service areas, hours, address if any, real portfolio photographs and publication permissions, prices if to be displayed, domain/hosting information, and timely review/approval.

No unverified claims or placeholder content may reach Production.

## 9. Governance

Every implementation item requires an Issue, testable acceptance criteria, appropriate tests, review, and documentation updates. Failed CI blocks completion. Staging precedes Production. Production requires explicit project-owner authorization.
