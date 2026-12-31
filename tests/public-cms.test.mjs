import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("public CMS access is server-only and disabled unless explicitly enabled", async () => {
  const helper = await read("../src/lib/public-content.ts");
  const env = await read("../.env.example");
  assert.match(helper, /^import "server-only";/);
  assert.match(helper, /PUBLIC_CMS_CONTENT_ENABLED === "true"/);
  assert.match(env, /PUBLIC_CMS_CONTENT_ENABLED=false/);
  assert.match(helper, /process\.env\.API_BASE_URL/);
  assert.doesNotMatch(helper, /NEXT_PUBLIC_PUBLIC_CMS_CONTENT_ENABLED/);
});

test("public CMS fetches use no-store and reject unsafe or malformed API origins", async () => {
  const helper = await read("../src/lib/public-content.ts");
  assert.match(helper, /new URL\(configured\)/);
  assert.match(helper, /url\.username \|\| url\.password/);
  assert.match(helper, /response\.ok/);
  assert.match(helper, /cache: "no-store"/);
  assert.match(helper, /redirect: "manual"/);
  assert.match(helper, /catch \{/);
});

test("public CMS resources are limited to published API collections and safe slug paths", async () => {
  const helper = await read("../src/lib/public-content.ts");
  for (const route of ["/services?per_page=100", "/articles?per_page=100", "/portfolio?per_page=100"]) {
    assert.ok(helper.includes(route), route);
  }
  assert.ok(helper.split("^[a-z0-9]+").length - 1 >= 3);
  assert.match(helper, /encodeURIComponent\(slug\)/);
  assert.match(helper, /redirect_to/);
});

test("public CMS detail pages are dynamically rendered and handle missing or redirected records", async () => {
  for (const [path, getter, destination] of [
    ["../src/app/services/[slug]/page.tsx", "getPublicService", null],
    ["../src/app/blog/[slug]/page.tsx", "getPublicArticle", "/blog/"],
    ["../src/app/portfolio/[slug]/page.tsx", "getPublicPortfolioItem", "/portfolio/"],
  ]) {
    const page = await read(path);
    assert.match(page, /dynamic = "force-dynamic"/);
    assert.ok(page.includes(getter));
    assert.match(page, /notFound\(\)/);
    if (destination) assert.ok(page.includes(destination));
  }
});

test("public listings use CMS data and retain honest empty states", async () => {
  const services = await read("../src/app/services/page.tsx");
  const blog = await read("../src/app/blog/page.tsx");
  const portfolio = await read("../src/app/portfolio/page.tsx");
  assert.match(services, /getPublicServices/);
  assert.match(services, /جزئیات خدمات در حال آماده‌سازی است/);
  assert.match(blog, /getPublicArticles/);
  assert.match(blog, /در حال حاضر مقاله‌ای برای نمایش در دسترس نیست/);
  assert.match(portfolio, /getPublicPortfolio/);
  assert.match(portfolio, /در حال حاضر پروژه‌ای برای نمایش در دسترس نیست/);
  for (const page of [services, blog, portfolio]) assert.match(page, /dynamic = "force-dynamic"/);
});

test("CMS rich text is rendered only at the server article detail boundary", async () => {
  const article = await read("../src/app/blog/[slug]/page.tsx");
  const contract = await read("../docs/06-api/PUBLIC-CMS-FRONTEND-INTEGRATION.md");
  assert.match(article, /dangerouslySetInnerHTML/);
  assert.match(article, /dangerouslySetInnerHTML=\{\{__html:item\.content\}\}/);
  assert.match(contract, /sanitized rich-text output/);
  assert.match(contract, /allowlist and URL validation/);
});

test("sitemap contains only CMS-published service, article and portfolio detail URLs", async () => {
  const sitemap = await read("../src/app/sitemap.ts");
  assert.match(sitemap, /getPublicServices/);
  assert.match(sitemap, /getPublicArticles/);
  assert.match(sitemap, /getPublicPortfolio/);
  assert.match(sitemap, /isPublicIndexingEnabled/);
  assert.match(sitemap, /service\.slug/);
  assert.match(sitemap, /article\.slug/);
  assert.match(sitemap, /project\.slug/);
  assert.match(sitemap, /dynamic = "force-dynamic"/);
});

test("CMS server origin cannot fall back to a browser-visible API variable", async () => {
  const helper = await read("../src/lib/public-content.ts");
  assert.match(helper, /process\.env\.API_BASE_URL/);
  assert.doesNotMatch(helper, /NEXT_PUBLIC_API_BASE_URL/);
  assert.match(helper, /if \(!isPublicCmsEnabled\(\)\) return null/);
});


test("public business settings are fetched only on the server and use the explicit CMS gate", async () => {
  const helper = await read("../src/lib/public-content.ts");
  const site = await read("../src/lib/site.ts");
  const layout = await read("../src/app/layout.tsx");
  assert.match(helper, /getPublicSettings/);
  assert.match(helper, /\/settings\/public/);
  assert.match(helper, /status: "disabled"/);
  assert.match(helper, /status: "unavailable"/);
  assert.match(helper, /getPublicSitePresentation/);
  assert.match(layout, /getPublicSitePresentation/);
  assert.match(site, /safePhoneHref/);
  assert.match(site, /safeWhatsAppUrl/);
  assert.match(site, /url\.protocol === "https:"/);
  assert.match(site, /state\.status === "unavailable"/);
});

test("global shell and public contact surfaces use approved CMS settings without unsafe links", async () => {
  const frame = await read("../src/components/site-frame.tsx");
  const header = await read("../src/components/site-header.tsx");
  const footer = await read("../src/components/site-footer.tsx");
  const contact = await read("../src/app/contact/page.tsx");
  const home = await read("../src/app/page.tsx");
  for (const file of [frame, header, footer, contact, home]) assert.match(file, /siteInfo/);
  assert.match(header, /siteInfo\.phoneHref/);
  assert.match(footer, /siteInfo\.phoneHref/);
  assert.match(contact, /siteInfo\.socialLinks/);
  assert.match(contact, /rel="noopener noreferrer"/);
  assert.match(home, /getPublicSitePresentation/);
});

test("public routes never expose unapproved draft previews through a review query", async () => {
  const blog = await read("../src/app/blog/page.tsx");
  const article = await read("../src/app/blog/[slug]/page.tsx");
  const services = await read("../src/app/services/page.tsx");
  const service = await read("../src/app/services/[slug]/page.tsx");
  const about = await read("../src/app/about/page.tsx");

  for (const page of [blog, article, services, service, about]) {
    assert.doesNotMatch(page, /review=1|searchParams.*review|serviceDrafts|articles\.map\(\(a/);
  }
  assert.doesNotMatch(blog, /from "@\/lib\/articles"/);
  assert.doesNotMatch(article, /getArticleBySlug|from "@\/lib\/articles"/);
  assert.doesNotMatch(services, /from "@\/lib\/services"/);
  assert.doesNotMatch(service, /from "@\/lib\/services"/);
  assert.match(blog, /getPublicArticles/);
  assert.match(article, /getPublicArticle/);
  assert.match(services, /getPublicServices/);
  assert.match(service, /getPublicService/);
});
