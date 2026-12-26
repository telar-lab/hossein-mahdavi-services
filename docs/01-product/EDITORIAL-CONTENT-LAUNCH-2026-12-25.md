# راه‌اندازی کتابخانه محتوایی دما گستر — 2026-12-25

**Project:** HM-SERVICE-001 — Dama Gostar  
**Change:** PR #79 — feature/79-original-blog-library  
**Status:** Code-bearing head ba9adc1e833267076116e6524f11699347de9392 passed exact-head Web, Browser and Documentation Quality checks.

## تصمیم و محدوده

به درخواست صریح مالک پروژه، صفحه خالی دانش و راهنما با هشت مقاله آموزشی اصیل جایگزین شد. این تصمیم فقط مجوز انتشار محتوای آموزشی عمومی است و به معنی تأیید فهرست نهایی خدمات، معرفی‌نامه شرکت، سوابق اجرایی، محدوده پوشش، نمونه‌کار، گواهی، قیمت یا تعهد تجاری جدید نیست.

مقاله‌ها با نام نویسنده انسانی ساختگی، تجربه میدانی ادعایی یا نمونه‌کار ساختگی منتشر نشده‌اند. تاریخ انتشار ثبت‌شده، تاریخ ورود محتوا به این نسخه است. عنوان نویسنده انسانی نمایش داده نمی‌شود؛ فقط برچسب «راهنمای آموزشی» استفاده شده است.

## فهرست مقاله‌ها

| # | Slug | موضوع |
|---|---|---|
| 01 | building-systems-preventive-maintenance | نگهداری پیشگیرانه تأسیسات ساختمان |
| 02 | air-conditioner-running-not-cooling | سرمایش ضعیف کولر و مسیر بررسی اولیه |
| 03 | heating-system-cold-season-readiness | آماده‌سازی سیستم گرمایش برای فصل سرد |
| 04 | ventilation-is-not-the-same-as-cooling | تفاوت تهویه و سرمایش |
| 05 | choosing-hvac-air-filter-correctly | انتخاب فیلتر هوا و سازگاری با دستگاه |
| 06 | why-one-room-is-always-warmer | اختلاف دمای اتاق‌ها و توزیع هوا |
| 07 | hvac-noise-vibration-warning-signs | صدا و لرزش غیرعادی تجهیزات |
| 08 | building-energy-use-operating-schedule | برنامه بهره‌برداری و مصرف انرژی |

## استاندارد محتوایی

- محتوای فارسی، مستقل و مسئله‌محور؛ هر مقاله زاویه و پرسش متمایز دارد.
- تفکیک مشاهده اولیه از تشخیص قطعی؛ هیچ علامت منفردی به‌عنوان تشخیص خرابی معرفی نشده است.
- منع توصیه به بازکردن محفظه برقی، دست‌کاری مدار مبرد، تجهیزات احتراقی یا سامانه‌های ایمنی توسط کاربر عادی.
- عدم وعده درصد صرفه‌جویی، عمر تضمینی، قیمت، زمان پاسخ‌گویی یا نتیجه قطعی.
- استفاده از منابع عمومی فنی مانند U.S. Department of Energy، U.S. Environmental Protection Agency و U.S. General Services Administration؛ این منابع جایگزین مقررات محلی، دفترچه سازنده یا ارزیابی متخصص نیستند.
- تصاویر فوتورئال یا عکس پروژه استفاده نشده است؛ هیچ تصویر عمومی به‌عنوان پروژه یا تجهیز واقعی دما گستر جا زده نمی‌شود. به‌جای آن، تصویرسازی برداری اختصاصی و تزئینی در خود رابط ساخته شده است.
- هر مقاله دارای عنوان، توضیح متا، زمان مطالعه، تاریخ انتشار، خلاصه کاربردی، ساختار تیترها و منابع است.

## پیاده‌سازی

- منبع داده ایستا و تایپ‌شده: src/lib/articles.ts
- فهرست عمومی: /blog
- جزئیات ایستا و محدود به slugهای شناخته‌شده: /blog/[slug]
- تصویرسازی محلی و بدون وابستگی به سرویس تصویر خارجی: src/components/article-artwork.tsx
- canonical و robots وابسته به گیت عمومی‌سازی سایت.
- sitemap فقط در صورت فعال بودن indexing و origin معتبر، مسیر مقاله‌های منتشرشده را اضافه می‌کند.
- slug ناشناخته همچنان 404 است.
- هیچ backend، CMS، admin publishing یا database جدیدی ایجاد نشده؛ این مقاله‌ها فعلاً در کد نگهداری می‌شوند و برای مدیریت از پنل به قراردادهای Issue #42 وابسته‌اند.

## منابع مرجع

- U.S. DOE — Operations & Maintenance Best Practices Guide: https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf
- U.S. DOE — Facility Energy Checklist: https://www.energy.gov/cmei/femp/facility-energy-checklist
- U.S. DOE — HVAC Retrofit: https://www.energy.gov/cmei/buildings/hvac-retrofit
- U.S. DOE — Screening a Building for Re-tuning Potential: https://www.energy.gov/cmei/femp/screening-building-re-tuning-potential-0
- U.S. EPA — Improving Indoor Air Quality: https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality
- U.S. GSA — HVAC / Filters: https://www.gsa.gov/governmentwide-initiatives/federal-highperformance-buildings/highperformance-building-clearinghouse/energy/hvac

## پذیرش و انتشار

- انتشار در candidate branch/PR به معنی Production deployment نیست.
- indexing فقط وقتی فعال می‌شود که گیت محیط Production (PUBLIC_INDEXING_ENABLED و origin معتبر) فعال باشد.
- PR #79 باید روی exact head از Web, Browser و Documentation Quality عبور کند.
- تا پایان QA، PR در حالت Draft باقی می‌ماند؛ merge و Production deployment انجام نمی‌شود.


## Exact-head validation record

- Code-bearing SHA: ba9adc1e833267076116e6524f11699347de9392.
- Web Quality run 51816273235: SUCCESS; 43 source tests passed, zero failed; dependency audit reported zero vulnerabilities; lint, type-check and production build succeeded.
- Browser Quality run 51816273229: SUCCESS; 29 passed and 4 expected skips. All eight published article routes returned successfully, unknown article slugs remained 404, responsive checks passed and Chromium axe WCAG 2.2 AA reported no violations. Screenshot/trace evidence artifact: 17860297392.
- Documentation Quality run 51816273202: SUCCESS; 7 documentation validator tests and repository documentation validation passed.
- A separate Vercel Preview could not be created because the Vercel deployment API daily quota was exhausted. This does not alter the GitHub-hosted CI results. No Production deployment was made.


## Final latest-head confirmation

- Latest docs-synchronized SHA `965a262c4fb60d0072a8514ad9b52c80242619a6` has all three exact-head workflows completed successfully: Web #51816628685, Documentation #51816628684 and Browser #51816628675 (job #160193745312; browser checks and screenshot/trace upload succeeded).
- The earlier Browser-in-progress note above is superseded by this final confirmation.


## Final editorial quality and preview confirmation — 2026-12-25

- Final code-bearing SHA: \`d22e40e90ea36fde62c432318ac594877c4697a7\`.
- Article source audit found one reference PDF whose accessibility could not be verified. It was replaced with the accessible U.S. Department of Energy page **HVAC Design and Implementation Guidance**: https://www.energy.gov/cmei/buildings/hvac-design-and-implementation-guidance.
- Article detail pages now select the next three related articles in a circular order, excluding the current article. Playwright verifies three unique related links and no self-link on all eight article routes.
- Eight distinct subject-specific vector illustrations replace the earlier shared generic illustration.
- Exact-head Web Quality #51823954599: SUCCESS (source tests, dependency audit, lint, TypeScript, production build).
- Exact-head Documentation Quality #51823954565: SUCCESS (7 validator tests and repository documentation validation).
- Exact-head Browser Quality #51823954580: SUCCESS — 29 passed / 4 expected skips; eight article routes, related-article recommendations, unknown slug 404, responsive checks and Chromium axe WCAG 2.2 AA passed. Screenshot/trace evidence artifact: 17863572870.
- Vercel Preview deployment \`dpl_HWjDqcFKk1ycUvwbLY3kyrae2pHs\` is READY for the exact SHA. URL: https://hossein-mahdavi-services-bdyjff3da-mohammad-goli-talari.vercel.app. Build completed; only a non-blocking npm warning for the existing \`cache-dir\` environment setting was observed.
- No Production deployment occurred. PR #79 remains Draft/open/unmerged and stacked on PR #78. CMS/admin publication, database persistence and media management remain gated by Issue #42.


## Responsive article-detail visual QA — 2026-12-25

- Extended the browser screenshot evidence matrix to include the first article detail route, \`/blog/building-systems-preventive-maintenance\`, at 360px mobile, 768px tablet and 1440px desktop.
- Exact test commit: \`f57dcb07acf8f10837e3d9456ea8da4f22ddd189\`.
- Browser Quality #51830985241 — SUCCESS: 29 passed / 4 expected skips. The route matrix, responsive overflow checks, all eight article routes, related links, 404 handling, and Chromium axe WCAG 2.2 AA checks passed. Screenshot/trace artifact: \`17866531748\`.
- Manual review of the captured article detail screenshots confirmed the desktop two-column reading layout, tablet/mobile single-column reflow, article illustration, takeaways panel, source list, related links and contact band. No visible clipping or horizontal overflow was observed in the reviewed screenshots.
- Web Quality #51830985196 — SUCCESS (source tests, dependency audit, lint, TypeScript, production build).
- Documentation Integrity #51830985176 — SUCCESS.
- Vercel Preview deployment \`dpl_21i6zyogPZau6Fj8TRdun36nxP1c\` is READY for the exact test commit. URL: https://hossein-mahdavi-services-c5zn07pq1-mohammad-goli-talari.vercel.app. It is Preview only; no Production deployment.
- No application behavior changed in this increment; only responsive screenshot coverage was expanded. PR #79 remains Draft/open/unmerged and stacked on PR #78.

## Current exact-head and Production reconciliation — 2026-12-25

- Latest docs-synchronized PR #79 head: `9ee713d15bcce3a4b5b1643020a260853fb7193d`.
- Web Quality #51831493729: SUCCESS; Documentation Quality #51831493618: SUCCESS; Browser Quality #51831493637: SUCCESS (29 passed / 4 expected skips).
- Exact Preview deployment `dpl_DTyBx5WxcUo1WNj7TYDLjZQHqxXx` is READY for this exact SHA. URL: https://hossein-mahdavi-services-pcig2ka75-mohammad-goli-talari.vercel.app. It is Preview only and SSO-protected.
- The Vercel project's current `main` Production-target build is ERROR (`missing_root_layout`) and the public alias `hossein-mahdavi-services.vercel.app` remains attached to an older feature-branch deployment. No Production deployment of the eight articles exists.
- No Vercel Production environment variables are currently listed. Indexing must remain disabled until a valid HTTPS canonical origin and explicit Production indexing setting are configured and verified.
- PR #79 remains Draft/unmerged. The articles are static code-managed content; CMS/admin publication, database persistence and media management are not part of this increment. No Production promotion or alias change was performed.

## Final exact-head validation and editorial approval gate — 2026-12-25

- Consolidated release PR #79 targets `main`; exact head `b215275c22d69cf217b081a06bad1e0d777dea3d`.
- Web #51839755488 SUCCESS: 43/43 source tests, zero dependency vulnerabilities at high threshold, lint, TypeScript and production build; 19 routes generated.
- Docs #51839755405 SUCCESS: 7 validator/policy tests and repository documentation validation.
- Browser #51839755431 SUCCESS: 29 passed / 4 expected skips; all eight article routes, related links, 404, responsive checks and Chromium axe WCAG 2.2 AA passed. The four expected skips are Firefox/WebKit axe and screenshot tests, which are Chromium-only. Artifact #17869676981 (21 files).
- Exact Preview deployment `dpl_FpYKBpDX8M3RVjfvxYK91VPoRrgC` READY for this SHA. URL: https://hossein-mahdivi-services-7ufl2xxzx-mohammad-goli-talari.vercel.app. Preview only.
- The eight articles are static/code-managed educational content. Technical references and automated checks were source-reviewed, but the content playbook separately requires a named human technical reviewer and recorded publication approval. No such reviewer/approval record has yet been added to the project. Do not imply CI is editorial approval.
- No Production deployment exists for this candidate. Main's Production-target build is ERROR; the public Vercel alias still maps to an older feature-branch deployment; project-level Production environment lookup returned no variables. AzarOnline plan/runtime, domain/DNS, staging, backup/restore, rollback and operational handoff remain unverified.
- PR #79 remains Draft/unmerged. Do not enable public indexing until technical/editorial approval and a valid Production HTTPS origin are recorded.


## Domain-scope and technical editorial audit — 2026-12-25

The eight articles were checked against the Dama Gostar client content baseline, not against another project. The business domain is building mechanical services with a focus on heating/cooling systems and air-conditioning. Ventilation/indoor-air quality, filtration, airflow/thermal comfort and building energy-use schedules are relevant adjacent educational topics; they are not proof that Dama Gostar sells specialist testing, filtration, energy-audit or automation services.

Elevators and vertical transportation are explicitly outside this project and belong to the separate Sania Elevator project. Industrial/process HVAC, factories and large-scale industrial contracting are not supported by the Dama Gostar baseline. Plumbing/building installations appear in the original introduction but remain unconfirmed for public service claims.

The first article title was narrowed to «سرویس پیشگیرانه تأسیسات مکانیکی ساختمان؛ هزینه‌ای اضافه یا تصمیمی هوشمندانه؟»; its existing slug remains unchanged.

Review records:
- Governance: `docs/01-product/DAMA-GOSTAR-EDITORIAL-GOVERNANCE-V1.md`.
- Article-by-article register: `docs/01-product/DAMA-GOSTAR-ARTICLE-REVIEW-REGISTER-2026-12-25.md`.
- All eight articles are L2 and **Pending Technical Review**. Articles 03 and 07 require heightened scrutiny of safety wording.
- No qualified reviewer identity, competence evidence or exact-version owner publication approval is recorded. Do not claim expert review or editorial approval.
- DOE/EPA/GSA sources support general explanations but are not Iranian legal requirements. Local compliance claims require verified Iranian regulations and applicable editions.

This audit does not authorize new service claims or Production publication. PR #79 remains Draft and the separate release/origin/hosting gates remain in force.


## Iranian reference-source traceability update — 2026-12-25

- Article 03 now links the official Office of National Building Regulations page for Mبحث ۱۷, fifth edition (1403), for the gas-system/combustion-safety context: https://inbr.ir/?p=6070.
- Article 08 now links the fifth-edition Mبحث ۱۹ publication (1404) and the notice permitting concurrent use of editions 1399 and 1404 through 29 Esfand 1405: https://static0.irceo.ir/servev2/OGNkNAT8Ewpf/lgax4Op8x6k5CUTWbZszXbbJmCHlw5ISu1nbqwkXWZy6TtQwfVyWBCMwERybPv4CM9_AR0Jt85wcIyAAhsJNNA%2C%2C/file.pdf ; https://irceo.ir/fa/news/36375/تمدید-اجرای-همزمان-ویرایش-چهارم-و-پنجم-مبحث-نوزدهم.
- Mبحث ۱۴ third edition (1396) is retained as a research reference only; verify current applicability before any compliance claim.
- These source additions do not amount to technical review or regulatory interpretation. All eight articles remain L2 / Pending Technical Review.
