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


## Exact-head content publication and redirect checkpoint — 2026-12-31

### Current implementation candidates (all remain Draft / unmerged)

- **Backend article publication gate — PR #113**, branch `feat/108-revision-bound-article-review`, head `084921ff18e88e92757d16d51bf4a34c59fa29c4`: Backend Quality and Documentation Quality PASS on this exact SHA. Implements SHA-256 revision-bound approval pointers, append-only technical/editorial review events, separate empty-by-default reviewer/approver allowlists, publish guard, invalidation on content edits, automatic unpublish on rejection/withdrawal, public list/detail/category filters, and backend `PUBLIC_ARTICLES_ENABLED=false` kill switch. PHP 8.4 and MySQL 8 integration suite passed. No real reviewer or approver has been designated.
- **Public draft-preview closure — PR #114**, branch `fix/108-disable-public-article-review-preview`, head `3460501a7b947eeb41fd5ff2c338de51b91dfb7c`: Web, Browser and Documentation Quality PASS. Removed unauthenticated `?review=1` draft exposure from Blog, Services and About. Public routes now use only public CMS API readers; unapproved source drafts are not rendered by these routes.
- **Admin publication-review UI — PR #115**, branch `feat/108-admin-publication-review-ui`, head `bab6b9ae9d6c0ff68b73584208a136565bdb9bc2`: separate technical/editorial forms, revision state, review history, issuer-only latest technical withdrawal, and Publish disabled until both approvals match current revision. Web and Docs passed on the prior UI head; Browser found a strict locator collision and CSRF mock omission, both corrected. Exact-head checks for this latest SHA are queued/pending; do not mark accepted yet. Depends on PR #114 and backend endpoints in PR #113.
- **Atomic slug redirects — PR #116**, branch `feat/112-atomic-slug-redirect-lifecycle`, head `30f6388f08a1825251a007f792cb6fce1fb74c20`: Backend Quality (PHP 8.4 + MySQL 8 integration) and Documentation Quality PASS. Adds shared redirect manager, atomic rename+redirect transactions for Service/Article/Portfolio, direct target-ID one-hop resolution, collision 409, same-resource slug reclaim, and Service old-slug resolution. Depends on PR #113.
- **Frontend request management — PR #110**, branch `feat/109-admin-request-detail-history-filters`, head `8fac79f9598d9cff0b2b4dfb9e2f05e515ebec63`: Web, Browser and Docs PASS. Its API fixtures are not live Laravel/MySQL/Sanctum integration.
- **Backend foundation — PR #86**, branch `feat/phase1-laravel-request-domain`, head `a7c0466e6f847b1041734198e624dcc8d822da14`: Backend and Docs PASS. `apps/api/composer.lock` remains absent and CI resolves dependencies with `composer update`; locked deterministic installation remains a blocker.

### Content publication governance

All eight educational articles remain **Pending Technical Review / non-public**. Technical and editorial allowlists remain empty. Reviewer qualification, professional authority, identity and thresholds must be explicitly owner-approved before any user ID is configured. Frontend `PUBLIC_CMS_CONTENT_ENABLED=false` and backend `PUBLIC_ARTICLES_ENABLED=false` remain off. No article has been approved or published by these candidates.

### Dependencies and release boundary

- PR #113 stacks on PR #86; PR #116 stacks on PR #113.
- PR #114 stacks on PR #110; PR #115 stacks on PR #114 and calls PR #113 APIs.
- PR #107 remains Draft/open/unmerged. The 28/28 matrix count is traceability coverage only, not implementation acceptance.
- Issue #42 remains release-blocking for privacy/retention, auth/session/CSRF/CORS, rate limits, sanitizer/media/storage, AzarOnline runtime/isolation, worker/provider, backup/restore, monitoring and rollback.
- No Staging activation occurred. Staging requires explicit owner approval; Production requires successful final Staging tests and separate approval.
