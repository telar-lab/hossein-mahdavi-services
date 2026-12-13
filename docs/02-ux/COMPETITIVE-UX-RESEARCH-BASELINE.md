# Dama Gostar — Competitive UX Research Baseline

**Project:** HM-SERVICE-001  
**Research date:** 2026-12-13  
**Status:** Preliminary evidence-based baseline; not a full competitor audit or client-approved positioning  
**Scope:** HVAC, cooling/heating repair and installation, and building technical services. Elevator manufacturers are explicitly out of category.

## 1. Research question

How should a Persian-first local HVAC/building-services website help a household customer or commercial/building manager understand the relevant service, assess credibility without unsupported claims, and submit a useful request with minimal friction?

## 2. Evidence reviewed

### HVAC website patterns

- Jobber's current HVAC website examples describe dedicated service-request paths, a concise request form, distinct service pages, service-area information, reviews only when real, and measurement of calls and request submissions. It specifically warns against complicated forms, competing CTAs, broken links, and thin service pages. Source: https://www.getjobber.com/academy/hvac/hvac-website-examples/
- Leads4Build's October–November 2026 review of 30 HVAC homepages reports that booking/estimate CTAs were visible on all reviewed sites and that many showed a phone number and verified review evidence above the fold. The article explicitly says it did not measure conversion outcomes; these are observable design patterns, not proof of effectiveness. Source: https://leads4build.com/insights/hvac-website-design-examples
- Replo's review of 12 HVAC sites highlights the role of clear booking actions, proof, and relevant offers; this is a secondary curated sample, not a controlled study. Source: https://www.replo.app/examples/websites/hvac

### Local category landscape (Sari / Mazandaran)

Search results surfaced local service listings including Sari Warm (boiler/package repair), Tasisat Latifi (heating/cooling equipment and technical supplies), and several package/heating service providers. Public listing data is incomplete and does not establish their actual service quality, website quality, market share, or conversion performance. These are category context only, not endorsements or verified direct competitors.

## 3. Repeated patterns worth adapting

1. **One dominant next step:** service request / request a visit or estimate. Phone is a secondary urgent-contact route, not a repeated decorative CTA.
2. **Service-specific landing pages:** each confirmed service needs its own useful explanation, symptoms/needs it addresses, process, prerequisites, and a relevant request action. Do not publish detail until client facts are approved.
3. **Short first-step request form:** ask only for information needed to route the inquiry; collect additional detail during follow-up. Suggested first step: name, phone, service category, city/area, concise description. Optional photo and preferred contact time only if operationally useful and supported by backend contracts.
4. **Trust through evidence:** real team/work photos, verified reviews, documented credentials, precise service area and transparent process. No invented ratings, guarantees, years, partners, certifications, response times, project counts, or portfolio.
5. **Distinct customer intents:** urgent repair, planned installation/replacement, and periodic maintenance need different information and calls to action. Commercial/building managers may need a distinct route from household customers.
6. **Mobile-first operation:** reachable request action, readable service information, tap-safe controls, low typing burden, and no crowded mobile header.
7. **Measurable conversion:** after analytics consent/privacy decisions, measure service-page engagement, request starts/completions, click-to-call, and qualified inquiry outcomes. Do not claim conversion improvement without baseline and observed data.

## 4. Design implications for Dama Gostar

- Position the website as a local technical-services provider, not an equipment manufacturer or generic marketplace.
- Use an editorial, service-led visual language; avoid defaulting every section to identical icon cards.
- Homepage hierarchy should quickly answer: what work is handled (only approved scope), who is served, where service is available (once confirmed), why the visitor can trust the provider (real evidence only), and how to request help.
- Use separate entry points for urgent contact and non-urgent service requests without repeating phone details in every section.
- Service detail templates must support different content lengths and service-specific media rather than cloning one generic page.
- Portfolio and testimonial areas remain unpublished/hidden until genuine material and usage rights are supplied.
- Contact and request pages must not imply live booking, scheduling, or submission persistence unless the relevant API is implemented and verified.

## 5. Research limitations and next validation

- No full desktop/mobile teardown of the referenced sites has yet been completed.
- The local listing results are not a representative competitor census and do not verify competitor websites or service claims.
- No customer interviews, analytics, search-console data, inquiry logs, or client brand assets were available in this research pass.
- Next: inspect a curated set of direct local/regional service-provider sites and 3–5 international HVAC references on desktop and mobile; compare information architecture, first-screen hierarchy, service detail structure, form friction, evidence quality, accessibility, and mobile navigation. Then produce a page-by-page UX architecture and content evidence matrix.

## 6. Decision boundary

This document is a research baseline, not a visual direction approval. The existing Figma file is retained as exploratory material only until the research, information architecture, and competing visual concepts are completed and reviewed.


## 7. Direct website teardown — selected references

This pass inspected the live page structure and publicly rendered content available through the web index. It is a content/IA teardown, not a pixel-perfect screenshot audit; viewport-specific visual behavior and accessibility still require browser capture.

| Reference | Observable pattern | Transferable lesson | Do not copy without evidence |
|---|---|---|---|
| Guin Service — https://www.guinservice.com/ | Multi-service architecture; separate HVAC, plumbing, water-heater and generator branches; service-area pages; booking/quote actions; testimonials and maintenance plan | Group services into a comprehensible taxonomy; connect service pages to one clear next step; create location pages only when coverage is real | 24/7 availability, 65+ years, licenses, guarantees, review statements, maintenance plan and other proof claims |
| Hargrave Heating — https://hargraveheating.com/ | Distinct Heating/Cooling/Ductwork/Hydronic/Air Quality services; maintenance plan; partner-brand section; visible Book Now; review widget with source attribution | Service taxonomy and trust evidence should be specific and sourced; distinguish actual service scope from broad positioning | Brand partnerships, licensed technician claims, awards, review totals, financing and maintenance coverage |
| Lozier Heating & Cooling — https://www.lozierheatingcooling.com/ | Explicit Residential/Commercial segmentation; separate commercial service paths; request quote flow changes by customer type and equipment category | Consider a lightweight household/commercial intent choice if it materially changes the questions and follow-up process | 24-hour emergency claims, response-time promise, product catalog and long multi-step fields without operational need |
| Taunton Trades — https://tauntontrades.ca/ | Work/project showcase, services, supplier list, location coverage, contact CTA | A genuine project library can serve as visual proof and explain capabilities when the business has documented examples | Supplier relationships, licensing/insurance, years of experience, service regions or project volume |
| Evergreen Home Heating — https://evergreenhomeheatingandenergy.com/ | Strong category-led hero, clear estimate/service split, segmented service taxonomy, review totals and process video | First screen should identify category and next action; offer separate paths for planned estimate versus existing-service need | Review scores/counts, operating since date, rebates, financing, 24/7 service, or quantified experience |

### 7.1 Cross-reference findings

- **Service architecture:** Guin, Hargrave, Lozier and Evergreen all expose service-specific pathways rather than hiding all work under one generic “Services” page. Dama Gostar should use distinct service detail routes once the client confirms the exact catalogue.
- **Residential vs commercial:** Lozier makes the distinction explicit before quote intake. This supports evaluating a simple customer-type selector for Dama Gostar, but the form should not be expanded until the client's response workflow is known.
- **Evidence-led trust:** Hargrave and Evergreen attach reviews to a named third-party source; Guin shows testimonials and maintenance claims; Taunton uses project evidence. The lesson is provenance, not adding decorative stars or claims.
- **Different conversion intents:** Evergreen distinguishes free estimate from scheduling a service; Guin distinguishes schedule from instant quote. Dama Gostar's Phase 1 has request intake but not live scheduling, so use “request service” and “contact” rather than “book appointment”.
- **Content depth:** service pages should explain actual scope and customer need. Do not copy the competitor's broad service taxonomy; the client's confirmed service list is the sole source for what Dama Gostar offers.

### 7.2 Research decisions updated

1. Keep the public sitemap service-led and create individual service detail pages only for confirmed services.
2. Keep the service-request path distinct from direct phone contact; no live calendar or booking language.
3. Test a household/commercial selector in UX exploration, but keep it optional until the owner confirms the operational difference.
4. Reserve trust and portfolio sections for verifiable evidence with source/permission records.
5. The three visual directions must explore different editorial compositions and image strategies, not simply recolor the same template.



## Local Sari market scan — 2026-12-13

### Evidence and limitations

A preliminary local scan was run for Sari, Mazandaran using business listings and indexed local directories. This is a market-discovery pass, not a complete census, verified competitor interview, or full website teardown. Directory categories, hours, phone numbers, review counts and service descriptions can be stale or user-submitted; confirm directly before relying on them.

### Visible local landscape

- **Mixed-scope mechanical/building-services providers:** Sahand Mechanical Installations / تاسیسات سهند is listed as a local mechanical/building-services contractor in Sari, with HVAC/plumbing/building-installation categories. Public map listing includes an address in Laleh Ave and a phone number. This suggests that broad installation capability is already represented locally; do not claim category uniqueness.
- **HVAC specialists and repair-led listings:** Bana Sazan Avijeh is categorized as an HVAC contractor and has a listed website, http://www.avijehconst.com/; Term Fix, تاسیسات لطیفی, تهویه مطبوع روشنی, and multiple package-repair listings appear in local map/directories. Service scope should be verified before classifying each as a direct competitor.
- **Package/boiler repair density:** Bilbooard's Sari repair directory reports 15 package/water-heater repair listings and 10 air-conditioner installation/repair listings within its 193 businesses/11 subcategories. This is directory inventory, not audited active market share.
- **Retail and supply overlap:** جمالکاران سپید (پلیمر صنعت), پارس پلیمر نوین, آبی سازه, and تاسیسات رویگر are listed in the heating/cooling/building-installations supply ecosystem. These are not necessarily service competitors, but they influence customer discovery, product trust and referral pathways.
- **General small-service listings:** Local classified ads describe broad on-site plumbing, pump, heating and AC repair work. This indicates fragmented individual-provider competition alongside more formal contractors.

### Strategic implications for Dama Gostar

1. Avoid positioning based only on "we install and repair package/AC"; that is not a defensible differentiator in a market with many listings.
2. Build the public experience around clarity and accountability: service-specific pages, what information is needed, how request review works, how contact/coordination happens, and what the customer should expect next.
3. Distinguish the business only with evidence the client can supply: actual team/technician identities, training, brands/authorizations, real projects, before/after photos, service coverage, response commitments and warranty terms. No such claims should be invented.
4. Consider separating household service requests from commercial/building-project inquiries only if the business can operationally handle both paths.
5. The strongest immediate digital opportunity may be better information architecture and request conversion rather than visual novelty alone: many visible local competitors appear primarily through directory/map listings, while a polished, useful owned website could provide better service explanation and lead qualification. This remains a hypothesis until the named competitors' own sites and customer search journeys are directly inspected.
6. Treat local retailers/suppliers as possible referral/partner ecosystem actors, not as direct service competitors by default.

### Sources

- [Sari repair directory — Bilbooard](https://bilbooard.ir/sari/c/appliance-device-repair) — local category/subcategory counts and visible listing examples.
- [Sari construction and building-services directory — Irangaah](https://irangaah.ir/business/construction/sari) — includes mechanical/building-installation and HVAC categories.
- [Sahand Mechanical Installations — map listing](https://www.google.com/maps/search/?api=1&query=Sahand+Mechanical+Installations+Sari+Iran) — map listing metadata.
- [Bana Sazan Avijeh — listed website](http://www.avijehconst.com/) — listed by local business data; website content still needs direct inspection.
- [Jamalakaran Sepid / Polymer Sanat](https://irangaah.ir/business/stores/sari/jamalakaran-sepid-polymer-sanat) — local heating/cooling supply listing.
- [Pars Polymer Novin](https://irangaah.ir/business/stores/sari/pars-polymer-novin) — local building-services supply listing.
- [Abi Saze](https://irangaah.ir/business/stores/sari/abi-saze) — local installation supply listing.
- [Ruygar installations and fittings](https://www.google.com/maps/search/?api=1&query=تاسیسات+رویگر+ساری) — map listing; retail rather than confirmed service competitor.
- [Local on-site building repairs listing — Kardorost](https://kardoroost.ir/p/انجام-انواع-خدمات-فنی-و-تعمیرات-جزئی-ساختمان/2276) — classified-service description.

### Follow-up required

- Verify active status, exact services, geographic coverage and customer type for the named local contractors.
- Inspect the Avijeh website and any other first-party competitor sites that can be reliably identified.
- Ask the client which local providers they encounter most often and what they consider their real differentiators.
- Do not publish a market-leadership, competitor-comparison or "best in Sari" claim based on this scan.
