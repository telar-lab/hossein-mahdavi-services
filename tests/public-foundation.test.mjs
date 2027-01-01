import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { access } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("all agreed initial public route entrypoints exist", async () => {
  const routes = [
    "../src/app/page.tsx",
    "../src/app/about/page.tsx",
    "../src/app/services/page.tsx",
    "../src/app/portfolio/page.tsx",
    "../src/app/portfolio/[slug]/page.tsx",
    "../src/app/blog/page.tsx",
    "../src/app/blog/[slug]/page.tsx",
    "../src/app/contact/page.tsx",
    "../src/app/request-service/page.tsx",
    "../src/app/not-found.tsx",
  ];
  for (const route of routes) await access(new URL(route, import.meta.url));
});

test("root document declares Persian language and RTL direction", async () => {
  const layout = await read("../src/app/layout.tsx");
  const frame = await read("../src/components/site-frame.tsx");
  assert.match(layout, /<html lang="fa" dir="rtl">/);
  assert.match(layout, /<SiteFrame siteInfo=\{siteInfo\}>\{children\}<\/SiteFrame>/);
  assert.match(frame, /<main id="main-content"/);
});

test("confirmed primary contact number is consistent", async () => {
  const site = await read("../src/lib/site.ts");
  const contact = await read("../src/app/contact/page.tsx");
  const request = await read("../src/app/request-service/page.tsx");
  assert.match(site, /09054945338/);
  assert.match(contact, /siteInfo\.phone/);
  assert.match(contact, /siteInfo\.serviceAreas/);
  const about = await read("../src/app/about/page.tsx");
  const footer = await read("../src/components/site-footer.tsx");
  for (const page of [about, footer]) assert.doesNotMatch(page, /serviceAreas|محدوده خدمات|محدوده ارائه خدمات/);
  assert.match(request, /siteInfo\.phone/);
  assert.doesNotMatch(site, /0905\s+494\s+5338/);
});

test("unapproved portfolio content remains unpublished", async () => {
  const portfolio = await read("../src/app/portfolio/page.tsx");
  assert.match(portfolio, /در حال حاضر پروژه‌ای برای نمایش در دسترس نیست/);
  assert.ok(portfolio.includes('href="/services"'));
  assert.ok(portfolio.includes('href="/contact"'));
  assert.match(portfolio, /<Breadcrumbs/);
});

test("public blog is driven only by published CMS records; local drafts are not imported by public routes", async () => {
  const articles = await read("../src/lib/articles.ts");
  const blog = await read("../src/app/blog/page.tsx");
  const detail = await read("../src/app/blog/[slug]/page.tsx");
  const register = await read("../docs/01-product/DAMA-GOSTAR-ARTICLE-REVIEW-REGISTER-2026-12-25.md").catch(() => "");
  assert.match(blog, /getPublicArticles/);
  assert.match(detail, /getPublicArticle/);
  assert.match(detail, /dangerouslySetInnerHTML/);
  assert.doesNotMatch(blog, /review=1|searchParams|from "@\/lib\/articles"/);
  assert.doesNotMatch(detail, /review=1|searchParams|getArticleBySlug|from "@\/lib\/articles"/);
  assert.match(articles, /building-systems-preventive-maintenance/);
  if (register) assert.match(register, /Pending Technical Review/);
});

test("CMS article routes use canonical metadata and the public indexing gate", async () => {
  const blog = await read("../src/app/blog/page.tsx");
  const detail = await read("../src/app/blog/[slug]/page.tsx");
  const sitemap = await read("../src/app/sitemap.ts");
  for (const page of [blog, detail]) {
    assert.match(page, /getCanonicalUrl/);
    assert.match(page, /isPublicIndexingEnabled/);
    assert.match(page, /index\s*:\s*indexing/);
  }
  assert.match(sitemap, /getPublicArticles/);
  assert.match(sitemap, /article\.slug/);
  assert.doesNotMatch(sitemap, /@\/lib\/articles/);
});

test("public request intake is disabled by default and only rendered behind the explicit environment gate", async () => {
  const request = await read("../src/app/request-service/page.tsx");
  const form = await read("../src/components/request-service-form.tsx");
  assert.match(request, /NEXT_PUBLIC_REQUEST_INTAKE_ENABLED === "true"/);
  assert.match(request, /فرم دریافت اطلاعات هنوز فعال نیست/);
  assert.match(request, /RequestServiceForm/);
  assert.match(form, /Idempotency-Key/);
  assert.match(form, /credentials: "omit"/);
  assert.doesNotMatch(form, /localStorage|sessionStorage|type="file"/);
});
test("approved Dama Gostar emblem is present and used by the shared header", async () => {
  const header = await read("../src/components/site-header.tsx");
  await access(new URL("../public/brand/dama-gostar-emblem.jpeg", import.meta.url));
  assert.ok(header.includes('src="/brand/dama-gostar-emblem.jpeg"'));
  assert.match(header, /alt=""/);
});
test("all inner public pages use the shared accessible breadcrumb component", async () => {
  const pages = await Promise.all([
    read("../src/app/about/page.tsx"),
    read("../src/app/blog/page.tsx"),
    read("../src/app/contact/page.tsx"),
    read("../src/app/portfolio/page.tsx"),
    read("../src/app/request-service/page.tsx"),
    read("../src/app/services/page.tsx"),
  ]);
  const breadcrumbs = await read("../src/components/breadcrumbs.tsx");
  for (const page of pages) assert.match(page, /<Breadcrumbs/);
  assert.match(breadcrumbs, /<nav className="breadcrumbs" aria-label="مسیر صفحه">/);
  assert.match(breadcrumbs, /<ol>/);
  assert.match(breadcrumbs, /aria-current={index === items.length - 1 \? "page" : undefined}/);
  assert.match(breadcrumbs, /<Link href={item.href}>/);
});

test("homepage uses confirmed service domains and a real contact-first conversion path", async () => {
  const home = await read("../src/app/page.tsx");
  await access(new URL("../public/brand/dama-gostar-emblem.jpeg", import.meta.url));
  assert.match(home, /dg-home-systems\.svg/);
  assert.doesNotMatch(home, /dama-gostar-banner\.jpeg/);
  assert.match(home, /href={siteInfo\.phoneHref}/);
  assert.doesNotMatch(home, /services\.map/);
  assert.doesNotMatch(home, /نصب و راه‌اندازی کولر گازی|نصب و راه‌اندازی پکیج|عیب‌یابی و تعمیرات مرتبط/);
});

test("navigation exposes the current route and uses an accessible controlled mobile menu", async () => {
  const header = await read("../src/components/site-header.tsx");
  const css = await read("../src/app/globals.css");
  assert.match(header, /usePathname\(\)/);
  assert.match(header, /aria-current=\{pathname === item\.href \? "page" : undefined\}/);
  assert.match(header, /aria-expanded=\{menuOpen\}/);
  assert.match(header, /aria-controls="mobile-primary-navigation"/);
  assert.match(header, /setMenuOpen\(false\)/);
  assert.match(header, /event\.key === "Escape"/);
  assert.match(header, /useRef<HTMLButtonElement>\(null\)/);
  assert.match(header, /ref=\{menuToggleRef\}/);
  assert.match(header, /menuToggleRef\.current\?\.focus\(\)/);
  assert.match(header, /href=\{siteInfo\.phoneHref\}/);
  assert.match(css, /\.mobile-menu-panel nav a\[aria-current=page\]/);
});

test("mobile navigation uses icon controls and a compact responsive disclosure", async () => {
  const header = await read("../src/components/site-header.tsx");
  const css = await read("../src/app/globals.css");
  assert.match(header, /className="mobile-menu-toggle"/);
  assert.match(header, /aria-label=\{menuOpen \? "بستن منوی صفحات" : "باز کردن منوی صفحات"\}/);
  assert.match(css, /\.mobile-menu-toggle/);
  assert.match(css, /\.mobile-menu-panel\[hidden\]\{display:none!important\}/);
  assert.match(css, /@media\(max-width:640px\)/);
  assert.doesNotMatch(header, /<summary/);
});

test("footer provides a responsive brand, navigation and verified contact hierarchy", async () => {
  const footer = await read("../src/components/site-footer.tsx");
  const css = await read("../src/app/globals.css");
  assert.match(footer, /footer-brand-lockup/);
  assert.match(footer, /footer-primary-contact/);
  assert.match(footer, /footer-navigation/);
  assert.match(footer, /footer-contact/);
  assert.match(footer, /siteInfo\.phone/);
  assert.match(footer, /siteInfo\.hours/);
  assert.match(css, /\.footer-main/);
  assert.match(css, /@media\(max-width:640px\)/);
});

test("public indexing is gated and empty or inactive routes are not indexable", async () => {
  const home = await read("../src/app/page.tsx");
  const contact = await read("../src/app/contact/page.tsx");
  const origin = await read("../src/lib/site-origin.ts");
  const robots = await read("../src/app/robots.ts");
  const sitemap = await read("../src/app/sitemap.ts");
  const portfolio = await read("../src/app/portfolio/page.tsx");
  const blog = await read("../src/app/blog/page.tsx");
  const services = await read("../src/app/services/page.tsx");
  const request = await read("../src/app/request-service/page.tsx");
  assert.match(home, /isPublicIndexingEnabled\(\)/);
  assert.match(contact, /isPublicIndexingEnabled\(\)/);
  assert.match(origin, /PUBLIC_INDEXING_ENABLED/);
  assert.match(robots, /disallow: "\/"/);
  assert.match(sitemap, /isPublicIndexingEnabled\(\)/);
  assert.match(sitemap, /projects\.length/);
  assert.doesNotMatch(sitemap, /request-service/);
  for (const page of [portfolio, blog, services, request]) assert.match(page, /index\s*:\s*(?:false|indexing)/);
});

test("shared metadata uses only broad verified business positioning", async () => {
  const site = await read("../src/lib/site.ts");
  assert.doesNotMatch(site, /tagline:/);
  assert.match(site, /دما گستر بر سیستم‌های سرمایش و گرمایش ساختمان و تجهیزات مکانیکی مرتبط تمرکز دارد/);
  assert.doesNotMatch(site, /لوله‌کشی|نصب تأسیسات ساختمانی/);
  assert.doesNotMatch(site, /نصب، سرویس و تعمیر کولر گازی|نصب و راه‌اندازی پکیج|تعمیرات مرتبط/);
});

test("production browser security headers are configured", async () => {
  const config = await read("../next.config.ts");
  for (const header of [
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Referrer-Policy",
    "Permissions-Policy",
    "Cross-Origin-Opener-Policy",
    "Strict-Transport-Security",
  ]) assert.ok(config.includes(header), `Missing security header: ${header}`);
});

test("CMS detail routes are server-rendered and unavailable content fails closed", async () => {
  const about = await read("../src/app/about/page.tsx");
  const services = await read("../src/app/services/page.tsx");
  const contact = await read("../src/app/contact/page.tsx");
  const request = await read("../src/app/request-service/page.tsx");
  for (const page of [about, services, contact]) assert.match(page, /canonical/);
  const detail = await read("../src/app/services/[slug]/page.tsx");
  assert.match(detail, /dynamic = "force-dynamic"/);
  assert.match(detail, /getPublicService/);
  assert.match(detail, /notFound\(\)/);
  assert.match(request, /index: false/);
});

test("inactive request form is not used as a primary conversion action", async () => {
  const home = await read("../src/app/page.tsx");
  const services = await read("../src/app/services/page.tsx");
  const portfolio = await read("../src/app/portfolio/page.tsx");
  const blog = await read("../src/app/blog/page.tsx");
  for (const page of [home, services, portfolio, blog]) assert.doesNotMatch(page, /href="\/request-service"/);
  assert.match(services, /href={site\.phoneHref}/);
});

test("canonical public origin fails closed unless configured as a clean HTTPS origin", async () => {
  const helper = await read("../src/lib/site-origin.ts");
  assert.match(helper, /origin\.protocol !== "https:"/);
  assert.match(helper, /origin\.username/);
  assert.match(helper, /origin\.password/);
  const layout = await read("../src/app/layout.tsx");
  const robots = await read("../src/app/robots.ts");
  const sitemap = await read("../src/app/sitemap.ts");
  for (const file of [layout, robots, sitemap]) assert.match(file, /getPublicSiteOrigin/);
});

test("licensed Persian variable font is self-hosted and loaded with Next font optimization", async () => {
  const layout = await read("../src/app/layout.tsx");
  const css = await read("../src/app/globals.css");
  await access(new URL("../public/fonts/Vazirmatn-Variable.woff2", import.meta.url));
  await access(new URL("../public/fonts/OFL.txt", import.meta.url));
  assert.match(layout, /next\/font\/local/);
  assert.match(layout, /preload: true/);
  assert.match(css, /var\(--font-vazirmatn\)/);
});

test("confirmed contact facts are rendered from the single site configuration", async () => {
  const home = await read("../src/app/page.tsx");
  const contact = await read("../src/app/contact/page.tsx");
  const request = await read("../src/app/request-service/page.tsx");
  const footer = await read("../src/components/site-footer.tsx");
  for (const page of [home, contact, request, footer]) {
    assert.match(page, /siteInfo\.phone|siteInfo\.phoneHref/);
  }
  for (const page of [home, contact, footer]) assert.match(page, /siteInfo\.hours/);
});

test("unapproved About and service catalog content is excluded from indexing and sitemap", async () => {
  const about = await read("../src/app/about/page.tsx");
  const services = await read("../src/app/services/page.tsx");
  const detail = await read("../src/app/services/[slug]/page.tsx");
  const sitemap = await read("../src/app/sitemap.ts");
  assert.match(about, /index\s*:\s*false/);
  assert.match(services, /getPublicServices/);
  assert.match(services, /published\.length\s*>\s*0/);
  assert.match(detail, /getPublicService/);
  assert.match(detail, /notFound\(\)/);
  assert.match(about, /اطلاعات معرفی مجموعه در حال تکمیل است/);
  assert.doesNotMatch(about, /searchParams|review=1/);
  assert.doesNotMatch(services, /serviceDrafts|searchParams|review=1/);
  assert.doesNotMatch(detail, /serviceDrafts|searchParams|review=1/);
  assert.doesNotMatch(services, /نصب و راه‌اندازی کولر گازی|نصب و راه‌اندازی پکیج|سرویس و نگهداری تجهیزات|تعمیرات مرتبط/);
  assert.match(sitemap, /service\.slug/);
  assert.match(sitemap, /article\.slug/);
  assert.match(sitemap, /project\.slug/);
});

test("mobile header has compact 360px-safe layout rules", async () => {
  const css = await read("../src/app/globals.css");
  assert.match(css, /@media\(max-width:640px\)/);
  assert.match(css, /\.brand-copy small\{display:none\}/);
  assert.match(css, /\.header-call\{min-height:42px/);
});

test("indexing metadata is disabled unless production indexing and a valid canonical origin are both configured", async () => {
  const home = await read("../src/app/page.tsx");
  const contact = await read("../src/app/contact/page.tsx");
  const origin = await read("../src/lib/site-origin.ts");
  assert.ok(home.includes("isPublicIndexingEnabled()"));
  assert.ok(contact.includes("isPublicIndexingEnabled()"));
  assert.ok(origin.includes("PUBLIC_INDEXING_ENABLED"));
  assert.ok(origin.includes("getPublicSiteOrigin() !== null"));
  const layout = await read("../src/app/layout.tsx");
  assert.ok(layout.includes('alternates: metadataBase ? { canonical: "/" } : undefined'));
});

test("page canonical URLs are absolute and omitted when no valid public origin exists", async () => {
  const helper = await read("../src/lib/site-origin.ts");
  assert.ok(helper.includes("export function getCanonicalUrl(path: string): string | undefined"));
  assert.ok(helper.includes("new URL(path, origin).toString()"));
  assert.ok(helper.includes('path.startsWith("//")'));
  for (const path of ["../src/app/about/page.tsx", "../src/app/services/page.tsx", "../src/app/contact/page.tsx"]) {
    const page = await read(path);
    assert.ok(page.includes("getCanonicalUrl"));
  }
});


test("premium public art direction avoids publishing the unapproved tagline and preserves Persian tracking", async () => {
  const home = await read("../src/app/page.tsx");
  const css = await read("../src/app/globals.css");
  assert.doesNotMatch(home, /مهندسی دمای مطلوب، آسایش پایدار/);
  assert.doesNotMatch(css, /\.dg-cover h1[^}]*letter-spacing:\s*-/);
  assert.match(css, /\.dg-cover h1[^}]*letter-spacing:normal/);
  assert.match(css, /--color-blue:#1768a8/);
  assert.match(css, /--color-navy:#101923/);
});


test("static pending states use labelled sections instead of live status announcements", async () => {
  const services = await read("../src/app/services/page.tsx");
  const request = await read("../src/app/request-service/page.tsx");
  assert.match(services, /aria-labelledby="services-disclaimer-title"/);
  assert.match(services, /id="services-disclaimer-title"/);
  assert.match(request, /aria-labelledby="request-status-title"/);
  assert.match(request, /id="request-status-title"/);
  assert.doesNotMatch(request, /role="status"/);
});

test("digital brand tokens follow the supplied Dama Gostar artwork palette", async () => {
  const css = await read("../src/app/globals.css");
  assert.match(css, /--color-navy:\s*#101923/i);
  assert.match(css, /--color-blue:\s*#1768a8/i);
  assert.match(css, /--color-orange:\s*#f39a4a/i);
  assert.match(css, /--color-focus:\s*#b85b16/i);
  assert.match(css, /activity-editorial-mark[^}]*color:var\(--color-blue\)/i);
  assert.match(css, /--color-line-strong:\s*#aab9c5/i);
  assert.doesNotMatch(css, /#173b32|#214b40|#527b66|#3f6653|#c77d52|#132f29|#edf3ee|#f6f5ef/i);
});


test("portfolio detail route reads only published CMS records and fails closed on missing slugs", async () => {
  const portfolio = await read("../src/app/portfolio/[slug]/page.tsx");
  assert.match(portfolio, /dynamic = "force-dynamic"/);
  assert.match(portfolio, /getPublicPortfolioItem/);
  assert.match(portfolio, /notFound\(\)/);
  assert.match(portfolio, /redirect\("\/portfolio\/"/);
  assert.match(portfolio, /robots: \{ index: false, follow: false \}/);
});


test("shared brand and social metadata use the approved cooling/heating scope", async () => {
  const header = await read("../src/components/site-header.tsx");
  const layout = await read("../src/app/layout.tsx");
  const services = await read("../src/app/services/page.tsx");

  assert.match(header, /سیستم‌های سرمایش و گرمایش ساختمان/);
  assert.ok(header.includes('aria-label={siteInfo.name + "، سیستم‌های سرمایش و گرمایش ساختمان، صفحه اصلی"}'));
  assert.doesNotMatch(header, /خدمات تأسیسات ساختمانی/);
  assert.ok(layout.includes("twitter: {"));
  assert.ok(layout.includes('const title = siteInfo.siteTitle + " | سیستم‌های سرمایش و گرمایش ساختمان"'));
  assert.doesNotMatch(layout, /خدمات تأسیسات ساختمان/);
  assert.ok(services.includes("دما گستر / سیستم‌های مکانیکی ساختمان"));
  assert.ok(!services.includes("دما گستر / خدمات ساختمانی"));
});
