# Dama Gostar — Eight-Article Technical Review Register

**Project:** HM-SERVICE-001 — Dama Gostar  
**Date:** 2026-12-25  
**Source:** `src/lib/articles.ts` on PR #79 branch  
**Policy:** `docs/01-product/DAMA-GOSTAR-EDITORIAL-GOVERNANCE-V1.md`

## Scope assessment

The current eight articles concern building mechanical systems, heating/cooling, HVAC operation and closely related building-operation topics. None is about elevators or vertical transportation. The subjects are relevant to Dama Gostar as educational content, but an article topic is not proof that the business offers the corresponding specialist service.

## Article-by-article register

| # | Slug | Current title | Domain relationship | Risk | Technical review state |
|---|---|---|---|---|---|
| 01 | `building-systems-preventive-maintenance` | سرویس پیشگیرانه تأسیسات مکانیکی ساختمان؛ هزینه‌ای اضافه یا تصمیمی هوشمندانه؟ | Core: building mechanical systems maintenance | L2 | Pending |
| 02 | `air-conditioner-running-not-cooling` | کولر روشن است اما فضا خنک نمی‌شود؛ از کجا باید شروع کرد؟ | Core: air-conditioning/cooling troubleshooting | L2 | Pending |
| 03 | `heating-system-cold-season-readiness` | پیش از شروع فصل سرما، سیستم گرمایش ساختمان را چطور آماده کنیم؟ | Core: heating systems/packages; gas/combustion safety wording needs heightened scrutiny | L2 — heightened safety check | Pending |
| 04 | `ventilation-is-not-the-same-as-cooling` | هوای خنک با هوای تازه فرق دارد؛ تهویه را با سرمایش اشتباه نگیریم | Adjacent educational: ventilation and indoor-air quality | L2 | Pending |
| 05 | `choosing-hvac-air-filter-correctly` | فیلتر هوا را چطور انتخاب کنیم؟ قوی‌تر همیشه بهتر نیست | Adjacent educational: HVAC filtration and equipment compatibility | L2 | Pending |
| 06 | `why-one-room-is-always-warmer` | چرا یک اتاق همیشه گرم‌تر یا سردتر از بقیه است؟ | Core/adjacent: airflow distribution and thermal comfort | L2 | Pending |
| 07 | `hvac-noise-vibration-warning-signs` | صدای تازه از دستگاه می‌آید؛ کدام نشانه‌ها را باید جدی بگیریم؟ | Core: HVAC fault symptoms; safe-stop language needs heightened scrutiny | L2 — heightened safety check | Pending |
| 08 | `building-energy-use-operating-schedule` | مصرف انرژی ساختمان را از کجا کنترل کنیم؟ از برنامه بهره‌برداری شروع کنید | Adjacent educational: building operation and energy-use awareness | L2 | Pending |

## Findings

1. The original first title said «تأسیسات ساختمان», which could be read more broadly than the business's actual domain. The implementation title has been narrowed to «تأسیسات مکانیکی ساختمان». The stable slug is retained to avoid an unnecessary URL change.
2. Articles 04, 05 and 08 are adjacent educational subjects. They must not be used to imply that Dama Gostar offers indoor-air testing, specialist filter supply, energy audits or building automation.
3. Article 03 discusses heating readiness and gas-fired/combustion equipment. Keep it observational and non-procedural; no instructions for gas, flue, combustion or safety-device adjustment.
4. Article 07 discusses unusual noise/vibration. Keep it symptom-led; do not provide component-level diagnosis or instructions to open equipment.
5. The current source references are primarily DOE, EPA and GSA publications. These are useful explanatory references but are not Iranian legal requirements. Local code claims require a separately checked Iranian source and applicable edition.
6. The current eight article records have no named qualified human technical reviewer and no exact-version owner publication-approval record.

## Required review evidence per article

- [ ] Technical reviewer identity and relevant competence/qualification evidence.
- [ ] Exact article slug/version and date reviewed.
- [ ] Technical claim-by-claim outcome and corrections.
- [ ] Source validity and jurisdiction/applicability check.
- [ ] Safety boundary review, including hazardous DIY instructions.
- [ ] Editorial/SEO review and business-scope check.
- [ ] Content-owner approval for the exact final version.
- [ ] Last-reviewed and next-review dates.

## Current decision

All eight articles remain **Pending Technical Review**. Automated Web/Browser/Documentation CI and Preview validation are implementation evidence only; they do not close this register. No reviewer identity or publication approval has been fabricated.


## Local-source additions

- Article 03 now links the Office of National Building Regulations page for Mبحث ۱۷, fifth edition (1403), as a local reference for gas-system and combustion-safety context. This is not a clause interpretation or authorization to perform gas work.
- Article 08 now links the fifth-edition Mبحث ۱۹ (1404) publication and the official engineering-organization notice permitting concurrent use of editions 1399 and 1404 through 29 Esfand 1405. The article remains general operating-schedule education, not a compliance assessment.
- Mبحث ۱۴, third edition (1396), is recorded as a relevant research reference only. Confirm current applicability before relying on it in any compliance statement.
- The DOE/EPA/GSA sources remain supplementary explanatory material and must not be presented as Iranian law.

Sources were added to improve traceability; all eight articles remain L2 / Pending Technical Review.


## Research pass — 2026-12-30

The eight existing drafts were inspected by title, structure, scope and current source list. Their subject matter remains relevant to Dama Gostar's building-services positioning. They are educational content and must not imply additional service lines such as IAQ testing, specialist filter sales, energy audits or building automation.

Additional source mapping is now present in `src/lib/articles.ts`:
- Article 01: ENERGY STAR HVAC maintenance checklist and DOE O&M guide.
- Article 02: DOE air-conditioner maintenance and Daikin troubleshooting.
- Article 03: Iranian Mبحث 22 maintenance reference and Mبحث 17 (1403) gas-system context.
- Article 04: EPA indoor-air-quality guidance.
- Article 05: ASHRAE residential space-conditioning/filter compatibility and Daikin maintenance guidance.
- Article 06: DOE facility energy checklist and ASHRAE airflow/system context.
- Article 07: Daikin troubleshooting and DOE O&M guide.
- Article 08: DOE facility energy checklist and Iranian Mبحث 19 reference already recorded above.

International sources are explanatory technical references, not Iranian legal requirements. The cited Iranian code editions must be checked for current applicability before compliance language is written. No exact numeric savings, universal maintenance interval, fault diagnosis or warranty claim is added.

The local drafts are now rendered only through review mode `/blog?review=1` and `/blog/[slug]?review=1`; those pages explicitly label content as draft and emit noindex. The source file's historic date fields are not presented as publication dates in review mode.

**Review state remains unchanged:** all eight articles require a named qualified human technical reviewer and exact-version owner/client approval under Issue #108. This research pass is not a substitute for that review.
