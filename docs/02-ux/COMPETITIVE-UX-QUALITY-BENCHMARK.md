# Competitive UX Benchmark and Quality Gates — Dama Gostar

**Project:** HM-SERVICE-001  
**Version:** 1.7.0  
**Reviewed:** 2026-12-12  
**Status:** Research-backed implementation guidance; not a claim of visual QA or final brand approval

## 1. Purpose

This document translates patterns observed in leading HVAC, building-systems, and technical-service websites into practical requirements for Dama Gostar. The goal is to learn from strong information architecture, product/service discovery, visual storytelling, and trust-building—not to copy another company's visual identity or unsupported business claims.

## 2. Reference review

The following public websites were reviewed at the content/structure level on 2026-12-12:

| Reference | Observed strength | Transferable lesson | Boundary |
|---|---|---|---|
| Daikin Global / Daikin Comfort | Clear distinction between solution areas, products, customer guidance, and after-sales support; scenario-oriented entry points for different customer needs | Organize the service journey around the visitor's problem, not only an internal list of trades; make next actions obvious | Do not copy Daikin claims, scale, product catalogue, rebates, warranties, or global footprint |
| Carrier | Audience/industry segmentation and solution-led navigation; clear separation of residential and commercial pathways | As the content matures, provide distinct routes for household and commercial visitors without fragmenting the Phase 1 scope | Do not imply Dama Gostar has Carrier's capabilities, equipment range, or enterprise references |
| Mitsubishi Electric HVAC | Customer stories/case studies organized as a browsable evidence library | Build portfolio pages around real, approved projects with context, problem, work performed, and permitted imagery | No invented case studies, project photos, outcomes, client names, or quantified results |
| KONE | Strong corporate narrative, clear lifecycle/service positioning, and visual storytelling around people and technical work | Present the business with a coherent point of view and explain service continuity where verified | Avoid unsupported years, workforce, coverage, safety guarantees, response SLAs, or market leadership claims |

### Sources

- Daikin Global: https://www.daikin.com/
- Daikin Comfort: https://daikincomfort.com/
- Carrier: https://www.carrier.com/us/en/
- Mitsubishi Electric HVAC customer stories: https://www.mitsubishicomfort.com/case-studies
- KONE Global: https://www.kone.com/

This is a qualitative public-site content/structure review. It is not a screenshot-based visual audit, a usability study, or evidence that Dama Gostar's rendered pages match these references.

## 3. Decisions applied to the current frontend

- The first screenshot review showed the supplied banner's embedded text competing with the live hero headline. The hero was corrected to use the approved emblem as a subtle watermark on the opposite side of the headline; the promotional banner remains available for Open Graph/social previews rather than as a text-heavy background.
- The hero's primary action is now the confirmed phone contact. The website request route is not presented as a working form while submission is disabled.
- The detailed service catalogue is withheld until client approval. The homepage uses only the confirmed broad activity description and a contact-first path; the Services page displays a pending-approval state and service-detail slugs return 404.
- The Vazirmatn variable WOFF2 font is self-hosted with the upstream SIL OFL and author attribution; Next.js local-font optimization preloads it without a third-party font request.
- Browser Quality workflow captures 18 Chromium screenshots across six routes and mobile/tablet/desktop sizes, tests keyboard mobile navigation and layout overflow at six viewport widths, and runs axe checks tagged for WCAG 2.2 A/AA. On current PR head `165ab6fac15ebd5feba79cf639ab4e4e04f69d5e`, route rendering, responsive overflow, keyboard navigation, security headers and SEO behavior passed in Chromium, Firefox and WebKit. Exact-head Browser Quality run #49006119999 (run 43) completed with 20 passed and 4 intentional skips; axe and screenshot evidence are intentionally Chromium-only. The axe assertion fails on every WCAG-tagged violation, and no violations were reported.
- A compact fact strip exposes only confirmed phone, business hours, and broad activity categories.
- Mobile navigation uses a native details/summary disclosure rather than a horizontally scrolling six-link menu.
- The footer now includes a dedicated quick-navigation group and direct phone contact.
- Unverified service-area claims remain withheld from all public surfaces.
- Empty Portfolio/Blog, inactive request, and unapproved About/service-catalogue routes are excluded from indexing. The XML sitemap currently exposes only Home and Contact, pending final approval of the remaining public copy.
- Sitemap output remains disabled unless Production, an explicit indexing flag, and a canonical site origin are all configured.

## 4. Visual quality requirements

The implementation must be reviewed against the following before approval:

1. **Brand fidelity:** sample exact colors from canonical supplied artwork; keep tokens provisional until source sampling and owner approval. Do not select brand colors by intuition alone.
2. **Typography:** self-host a licensed Persian font with only required weights; verify Persian shaping, numerals, mixed Latin/Persian strings, punctuation, and fallback behavior.
3. **Composition:** create a clear visual hierarchy, controlled content width, consistent spacing, intentional imagery, balanced negative space, and distinct section rhythm. Avoid generic gradients, decorative shapes, and card grids as substitutes for real art direction.
4. **Responsive layouts:** validate 360px, 390px, 768px, 1024px, 1280px, and 1440px widths plus intermediate widths; no horizontal overflow or clipped controls.
5. **Interaction states:** verify default, hover, focus-visible, active, disabled, loading, empty, validation, error, success, and recovery states wherever applicable.
6. **RTL and content:** test phone numbers, Latin technical terms, URLs, dates, and mixed-direction text; use logical CSS properties.
7. **Accessibility:** target WCAG 2.2 AA, including keyboard-only use, visible focus, contrast, semantics, zoom/reflow, touch targets, reduced motion, and screen-reader announcements.
8. **Imagery:** use approved brand assets and genuine service/project imagery only; optimize derivatives, preserve aspect ratio, provide meaningful alt text when informative, and prevent layout shift.

## 5. Experience and conversion requirements

- Visitors should understand the business domain and primary contact route without scrolling through decorative content.
- Household and commercial needs should be recognizable in page copy, but only confirmed services may be promised.
- Service detail pages should explain scope, constraints, and the next step; where the website form is inactive, offer the verified phone action instead of a dead-end form CTA.
- Contact details must be consistent across header, home, Contact, and footer.
- The request form must not imply submission, tracking, response time, or data retention until the API and privacy contract are implemented.
- Portfolio and editorial content must be evidence-led; empty states are preferable to fabricated proof.
- No fake ratings, reviews, guarantees, badges, certifications, years of experience, or geographic coverage.

## 6. Technical quality gates

### SEO and rendering

- Public pages must render meaningful HTML without requiring client-side JavaScript for core content.
- Each indexable route needs a unique title, useful description, canonical URL, and intentional index/follow policy.
- Empty/thin pages and inactive workflows must not be added to the sitemap or indexed.
- Use valid structured data only when the underlying business facts and required fields are verified. Do not fabricate a LocalBusiness address or service area.
- Configure canonical production origin before enabling indexing.
- Validate robots.txt, sitemap.xml, metadata, Open Graph, internal links, 404 handling, redirects, and Persian search snippets.
- No guarantee of ranking or indexing is possible; follow Search Essentials and build useful, original content.

### Performance

Target Core Web Vitals at the 75th percentile when field data becomes available:
- LCP ≤ 2.5 seconds
- INP ≤ 200 milliseconds
- CLS ≤ 0.1

Use production-like Lighthouse runs as diagnostics, not substitutes for field data. Optimize images, local fonts, JavaScript, caching, and layout stability. Record baselines and regressions.

### Security

Use OWASP ASVS 5.0.0 as the security verification baseline for applicable web controls. Before Production, review:
- secure headers and a deliberately designed Content Security Policy;
- authentication/session/CSRF/CORS/cookie topology;
- server-side authorization for every admin operation;
- server-side validation, output encoding, and safe error handling;
- upload MIME/content inspection, size limits, private storage, and authorization;
- rate limiting, idempotency, audit events, secrets handling, dependency and supply-chain checks;
- backup/restore, log privacy, monitoring, and incident/rollback readiness.

The initial browser security headers added in this frontend increment are defense-in-depth only. They do not constitute a security audit or complete CSP.

## 7. Automated and manual acceptance

Automated CI should cover:
- source and unit tests;
- ESLint and TypeScript;
- production build;
- route metadata, canonical, robots, and sitemap behavior;
- security-header configuration;
- accessibility checks with automated tooling;
- link and route integrity;
- dependency and secret scanning where supported.

Manual/browser evidence is separately required for:
- desktop/tablet/mobile visual review;
- keyboard and screen-reader journeys;
- contrast of rendered states;
- form usability and error recovery;
- image crop, focus, and content hierarchy;
- production-like performance and browser console/network errors.

No automated test or green CI run alone can close the visual, accessibility, security, or production-readiness gates. The current Browser Quality workflow exercises Chromium, Firefox, and WebKit for route rendering, responsive overflow, and keyboard navigation. Automated axe and screenshot evidence is Chromium-only. Real screen-reader testing, rendered contrast sampling, final brand palette approval, and full design sign-off remain required.

## 8. Current limits and next dependencies

- The banner asset is an exact copy of the approved original; the canonical original remains preserved in PR #32. Its use as a decorative hero background must be visually checked for crop, legibility, and any embedded text.
- The final palette is still provisional; exact sampling and approval remain open.
- The local Vazirmatn font is integrated; rendered Persian shaping, numeral metrics, Latin fallback, and final typography approval still require browser verification.
- The exact canonical domain is not yet verified.
- Chromium screenshot capture and visual review have been performed. Automated Firefox/WebKit smoke, responsive, and keyboard checks passed on PR head `612f167a4306351b0527598135c9d9c9b1e2a1f2`. Real assistive-technology testing, manual contrast sampling, and complete interaction-state design review remain outstanding.
- Backend, request persistence, admin authentication, private media, and API security remain blocked by Issue #42 contracts.
- Do not merge or deploy until the applicable design, browser QA, contract, hosting, security, and owner-approval gates are closed.

## 9. Authoritative implementation references

- [Next.js Production Checklist](https://nextjs.org/docs/app/guides/production-checklist): local font and image optimization, security headers/CSP, metadata, robots/sitemap, Lighthouse, Core Web Vitals, and bundle analysis.
- [Next.js Metadata and OG Images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images): canonical metadata, metadataBase, Open Graph, and social preview handling.
- [Google Search Central SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide): useful, discoverable content and Search Essentials; no guaranteed ranking.
- [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals): LCP, INP, and CLS field thresholds and measurement guidance.
- [OWASP Application Security Verification Standard](https://asvs.owasp.org/): stable ASVS 5.0.0 verification baseline.
- [Vazirmatn upstream repository](https://github.com/rastikerdar/vazirmatn) and its [SIL Open Font License](https://github.com/rastikerdar/vazirmatn/blob/master/OFL.txt): source of the self-hosted variable font and bundled license/author files.

- [W3C Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/): normative accessibility requirements and success criteria.
- [Playwright Test documentation](https://playwright.dev/docs/test-intro): browser automation, viewport emulation, and screenshot evidence.
- [axe-core](https://github.com/dequelabs/axe-core): automated accessibility rules engine used through the Playwright integration.


## Latest exact-head visual and quality evidence — 2026-12-12

Last validated code-bearing PR #45 SHA: 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e. Subsequent branch updates are documentation-only; last observed Actions runner-failure snapshot 69a95392e4fd07682d9f1ea4fb06a7ff6999724a had runner_id=0 and no executed steps. Web Quality #129, Documentation Quality #153 and Browser Quality #43 all passed on this exact SHA. Web Quality includes npm ci, 25 source tests, ESLint, TypeScript, Production Build and npm audit (0 vulnerabilities). Browser Quality reports 20 passed and 4 intentional skips. The current screenshot artifact is #16630760872 (18 screenshots, six routes, three viewport classes; expires 2026-12-26 17:52 UTC). Sample desktop/mobile screenshots were inspected; this is not a full visual sign-off.

Content-integrity gate: detailed service entries and About copy remain withheld until client approval; service detail slugs return 404. Do not reintroduce sample catalogue entries or promotional claims merely to fill the layout.

Open design gates remain: exact source-artwork color sampling and owner approval, typography approval, full rendered-state contrast checks, 200% zoom, manual screen-reader testing, and independent visual review against an approved high-fidelity design source. The browser test tooling itself is still installed with unpinned versions (DEP-013).
