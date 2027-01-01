# Dama Gostar — Proposed Service Catalogue and Page Copy

**Project:** HM-SERVICE-001  
**Version:** 1.0.0  
**Date:** 2026-12-30  
**Status:** Editorial proposal — owner/client approval required  
**Review route:** `/services?review=1`  
**Business-scope source:** `DAMA-GOSTAR-CONTENT-BASELINE.md`, initial client introduction and owner clarification.

## Research method and boundaries

This catalogue translates the received business scope into visitor-facing service pages. It does not add industrial work, emergency response, guaranteed availability, warranties, brand authorization, design certification, fixed pricing or geographic coverage. The six entries are proposals, not verified operational commitments.

Technical cross-checks:
- ENERGY STAR HVAC maintenance checklist: https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist
- U.S. DOE air-conditioner maintenance: https://www.energy.gov/energysaver/maintaining-your-air-conditioner
- Daikin maintenance guidance: https://www.daikin.com/products/ac/services/maintenance_tips
- Daikin troubleshooting: https://www.daikin.com/products/ac/services/troubleshooting
- Iranian National Building Regulations Mبحث 14: https://minagar.ir/wp-content/uploads/2023/10/mabhas-14-1396_minagar.ir_.pdf
- Iranian National Building Regulations Mبحث 22: https://minagar.ir/wp-content/uploads/2023/10/mabhas-22-1392_minagar.ir_.pdf
- Iranian National Building Regulations Office, Mبحث 17 (1403): https://inbr.ir/?p=6070

International manufacturer/government guidance is explanatory, not Iranian law. The applicability of Iranian code editions must be verified before any compliance claim. Gas-related work is not advertised as an unrestricted service; qualifications and applicable requirements must be confirmed.

## Proposed catalogue

| Proposed service | Slug | Category | Scope and key confirmation |
|---|---|---|---|
| نصب و راه‌اندازی کولر گازی اسپلیت و پنجره‌ای | `split-window-air-conditioner-installation` | سرمایش | Confirm both types, capacity/model limits, and whether electrical/piping/structural scope is included or subcontracted. |
| سرویس و نگهداری کولر گازی | `split-window-air-conditioner-maintenance` | سرمایش | Confirm service checklist and excluded specialist tasks. No universal service interval or automatic refrigerant top-up. |
| عیب‌یابی و تعمیر کولر گازی | `air-conditioner-troubleshooting-repair` | سرمایش | Confirm repair capability and equipment limits. No remote definitive diagnosis or default assumption of refrigerant shortage. |
| سرویس و نگهداری کولر آبی | `evaporative-water-cooler-service` | سرمایش | Seasonal inspection of pads, water distribution, pump, fan and belt; confirm parts/repair scope. |
| سرویس و تعمیر پکیج و سیستم‌های گرمایشی | `heating-package-and-heating-system-service` | گرمایش | Confirm supported equipment and relevant qualifications. No user instructions for gas, burner, combustion, flue or safety-device adjustment. |
| تأسیسات مکانیکی و لوله‌کشی ساختمان | `building-mechanical-installations-plumbing` | تأسیسات مکانیکی ساختمان | Confirm exact plumbing systems/materials and new-installation vs repair. Do not imply gas piping, fire protection, structural work, stamped design or engineering sign-off. |

## Page structure

Each service page includes: clear title and summary; explanation of the visitor need; proposed scope; boundaries/exclusions; information to prepare; a short FAQ; contact CTA; related services. No fabricated pricing, guarantees, response times, credentials or service-area claims.

## Publication rules

- All six entries are stored as editorial drafts in `src/lib/services.ts`.
- Review index: `/services?review=1`; detail links open review-only pages.
- Review pages are noindex and visibly marked as proposals.
- Normal public routes continue to read active/published CMS records only.
- No service is automatically imported, activated, published or made selectable in the request form.
- Exact service capability, supported equipment, exclusions and geographic coverage require owner/client confirmation.

## Approval checklist

- [ ] Confirm all six proposed service families.
- [ ] Confirm split/window AC installation scope and supported models.
- [ ] Confirm AC service/repair capability and exclusions.
- [ ] Confirm water-cooler service and seasonal scope.
- [ ] Confirm package/heating equipment and relevant qualifications.
- [ ] Confirm exact mechanical/plumbing work and exclusions.
- [ ] Confirm equipment limits and service areas.
- [ ] Approve Persian copy and SEO titles/descriptions.
- [ ] Qualified technical review of safety-critical wording.
- [ ] Create CMS draft records only after API/DB contract is ready.
- [ ] Publish only after exact-version owner/client approval and technical/security/SEO gates.
