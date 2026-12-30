import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("homepage presents building-services needs with original illustrative image assets", async () => {
  const home = await read("../src/app/page.tsx");
  const css = await read("../src/app/globals.css");
  assert.match(home, /dg-cover/);
  assert.match(home, /dg-need-grid/);
  assert.match(home, /کولر گازی و سرمایش/);
  assert.match(home, /پکیج و گرمایش/);
  assert.match(home, /شناخت سیستم‌های ساختمان/);
  assert.match(home, /مطالعه راهنماهای فنی/);
  assert.doesNotMatch(home, /لوله‌کشی|نصب تأسیسات ساختمانی|building-installations/);
  assert.match(home, /dg-home-systems\.svg/);
  assert.match(home, /dg-cooling-home\.svg/);
  assert.match(home, /dg-heating-home\.svg/);
    assert.doesNotMatch(home, /dg-plumbing-building/);
  assert.match(home, /dg-symptom-section/);
  assert.match(home, /کاهش سرمایش یا گرمایش/);
  assert.match(home, /صدای متفاوت دستگاه/);
  assert.match(home, /از روی یک نشانه به‌تنهایی نمی‌توان علت خرابی را مشخص کرد/);
  assert.match(home, /ارتباط مستقیم <span>\/ 07<\/span>/);
  assert.match(home, /<ScrollReveal>/);
  assert.match(css, /\.dg-art-image img/);
  assert.match(css, /\.dg-building-copy \.dg-text-link\{color:#dbe8f0\}/);
  assert.match(css, /\.dg-feature-visual img/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.doesNotMatch(home, /services\.map/);
});

test("services overview is CMS-backed and keeps the approved building-services boundary", async () => {
  const services = await read("../src/app/services/page.tsx");
  const css = await read("../src/app/globals.css");
  assert.match(services, /dg-services-intro/);
  assert.match(services, /dg-services-feature/);
  assert.match(services, /dg-services-index/);
  assert.match(services, /getPublicServices/);
  assert.match(services, /جزئیات خدمات در حال آماده‌سازی است/);
  assert.match(services, /تماس برای هماهنگی/);
  assert.match(services, /لازم نیست از قبل علت مشکل را بدانید/);
  assert.match(services, /انتشار این معرفی به معنی تضمین امکان ارائه خدمت/);
  assert.doesNotMatch(services, /لوله‌کشی|نصب تأسیسات ساختمانی|building-installations/);
  assert.doesNotMatch(services, /id: "maintenance-repair"/);
  assert.match(services, /robots:\s*\{\s*index:\s*indexing,\s*follow:\s*indexing\s*\}/);
  assert.match(css, /\.dg-services-feature/);
  assert.match(css, /\.dg-services-process/);
  assert.match(css, /\.dg-services-disclaimer/);
});

test("homepage and social metadata do not reuse the inconsistent promotional banner", async () => {
  const home = await read("../src/app/page.tsx");
  const layout = await read("../src/app/layout.tsx");
  assert.match(home, /dg-home-systems\.svg/);
  assert.match(layout, /dama-gostar-emblem\.jpeg/);
  assert.doesNotMatch(home, /dama-gostar-banner\.jpeg/);
  assert.doesNotMatch(layout, /dama-gostar-banner\.jpeg/);
});

test("public routes use distinct Art Direction v2 editorial compositions", async () => {
  const services = await read("../src/app/services/page.tsx");
  const about = await read("../src/app/about/page.tsx");
  const contact = await read("../src/app/contact/page.tsx");
  const portfolio = await read("../src/app/portfolio/page.tsx");
  const blog = await read("../src/app/blog/page.tsx");
  const request = await read("../src/app/request-service/page.tsx");
  const css = await read("../src/app/globals.css");

  assert.match(services, /dg-services-intro/);
  assert.match(services, /dg-services-feature/);
  assert.match(about, /about-cover-v2/);
  assert.match(about, /about-confirmation-v2/);
  assert.match(about, /اطلاعات معرفی مجموعه در حال تکمیل است/);
  assert.match(contact, /contact-direct-v2/);
  assert.match(contact, /contact-details-v2/);
  assert.match(portfolio, /portfolio-empty-v2/);
  assert.match(portfolio, /پروژه‌ای برای نمایش در دسترس نیست/);
  assert.match(blog, /journal-cover-v2/);
  assert.match(blog, /journal-library/);
  assert.match(blog, /journal-article-grid/);
  assert.match(request, /request-status-v2/);
  assert.match(request, /هیچ اطلاعاتی از طریق این صفحه دریافت یا ذخیره نمی‌شود/);

  for (const selector of [
    /\.dg-services-feature/,
    /\.about-confirmation-v2/,
    /\.contact-direct-v2/,
    /\.portfolio-empty-v2/,
    /\.journal-library/,
    /\.journal-article-card/,
    /\.request-status-v2/,
    /@media\(max-width:640px\)/,
  ]) assert.match(css, selector);
});

test("public information architecture avoids invented credentials and keeps editorial review boundaries", async () => {
  const about = await read("../src/app/about/page.tsx");
  const portfolio = await read("../src/app/portfolio/page.tsx");
  const blog = await read("../src/app/blog/page.tsx");
  const articles = await read("../src/lib/articles.ts");
  const register = await read("../docs/01-product/DAMA-GOSTAR-ARTICLE-REVIEW-REGISTER-2026-12-25.md");
  const articleDetail = await read("../src/app/blog/[slug]/page.tsx");
  assert.match(about, /شرح رسمی فعالیت، سوابق و اطلاعات تکمیلی پس از دریافت و تأیید نهایی/);
  assert.match(about, /جزئیات تأییدنشده‌ای درباره سابقه، تیم، مجوزها یا توان اجرایی منتشر نمی‌کند/);
  assert.doesNotMatch(about, /بیش از \d+ سال|پروژه‌های صنعتی|بزرگ‌ترین مجموعه|تیم متخصص و گسترده/);
  assert.match(portfolio, /مستند و مجاز به انتشار/);
  assert.match(blog, /در حال حاضر مقاله‌ای برای نمایش در دسترس نیست/);
  assert.match(register, /Pending Technical Review/);
  assert.match(articleDetail, /راهنمای آموزشی/);
  assert.doesNotMatch(articles, /author:/);
});


test("each editorial draft includes traceable HTTPS source references", async () => {
  const articles = await read("../src/lib/articles.ts");
  const sourceBlocks = [...articles.matchAll(/sources:\[([\s\S]*?)\]/g)];
  assert.equal(sourceBlocks.length, 8, "all eight editorial drafts must declare a sources array");
  for (const [index, match] of sourceBlocks.entries()) {
    assert.match(match[1], /label:/, `Article ${index + 1} is missing a source label`);
    assert.match(match[1], /organization:/, `Article ${index + 1} is missing source attribution`);
    assert.match(match[1], /url:\s*"https:\/\/\//, `Article ${index + 1} must use an HTTPS source URL`);
  }
});

test("public CMS listings are indexed only when published records exist", async () => {
  const services = await read("../src/app/services/page.tsx");
  const about = await read("../src/app/about/page.tsx");
  const portfolio = await read("../src/app/portfolio/page.tsx");
  const blog = await read("../src/app/blog/page.tsx");
  const request = await read("../src/app/request-service/page.tsx");
  const sitemap = await read("../src/app/sitemap.ts");
  for (const page of [services, portfolio, blog]) {
    assert.match(page, /generateMetadata/);
    assert.match(page, /isPublicIndexingEnabled\(\)/);
    assert.match(page, /length\s*>\s*0/);
  }
  assert.match(about, /index\s*:\s*false/);
  assert.match(request, /index\s*:\s*false/);
  assert.match(sitemap, /getPublicServices/);
  assert.match(sitemap, /getPublicArticles/);
  assert.match(sitemap, /getPublicPortfolio/);
  assert.match(sitemap, /projects.length/);
  assert.doesNotMatch(sitemap, /request-service/);
});

test("public routes use the single main landmark provided by the shared site frame", async () => {
  const layout = await read("../src/app/layout.tsx");
  const frame = await read("../src/components/site-frame.tsx");
  assert.match(layout, /<SiteFrame siteInfo=\{siteInfo\}>\{children\}<\/SiteFrame>/);
  assert.match(frame, /<main id="main-content">/);
  for (const path of [
    "../src/app/services/page.tsx",
    "../src/app/about/page.tsx",
    "../src/app/contact/page.tsx",
    "../src/app/portfolio/page.tsx",
    "../src/app/blog/page.tsx",
    "../src/app/request-service/page.tsx",
  ]) {
    const page = await read(path);
    assert.doesNotMatch(page, /<main(?:\s|>)/);
  }
});


test("mobile navigation stays hidden until explicitly opened and exposes a working close control", async () => {
  const header = await read("../src/components/site-header.tsx");
  const css = await read("../src/app/globals.css");
  assert.match(header, /const \[menuOpen, setMenuOpen\] = useState\(false\)/);
  assert.match(header, /aria-expanded=\{menuOpen\}/);
  assert.match(header, /hidden=\{!menuOpen\}/);
  assert.match(header, /onClick=\{\(\) => setMenuOpen\(\(open\) => !open\)\}/);
  assert.match(header, /className="mobile-menu-close"/);
  assert.match(header, /setMenuOpen\(false\)/);
  assert.match(css, /\.mobile-menu-panel\[hidden\]\s*\{\s*display:\s*none\s*!important\s*\}/);
});


test("unconfirmed plumbing/building installation work is not marketed as a service while educational content remains available", async () => {
  const home = await read("../src/app/page.tsx");
  const services = await read("../src/app/services/page.tsx");
  const articles = await read("../src/lib/articles.ts");

  assert.doesNotMatch(home, /لوله‌کشی|نصب تأسیسات ساختمانی|building-installations/);
  assert.doesNotMatch(services, /لوله‌کشی|نصب تأسیسات ساختمانی|building-installations/);
  assert.match(home, /href="\/blog"/);
  // Educational HVAC topics remain allowed; this test deliberately does not scan or ban article vocabulary.
  assert.match(articles, /تهویه/);
  assert.match(articles, /فیلتر/);
});
