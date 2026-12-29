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
  assert.equal((helper.match(/\^\[a-z0-9\]\+/g) ?? []).length >= 3, true);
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
  assert.match(blog, /مقاله تأییدشده‌ای برای انتشار وجود ندارد/);
  assert.match(portfolio, /getPublicPortfolio/);
  assert.match(portfolio, /هنوز پروژه‌ای برای انتشار تأیید نشده است/);
  for (const page of [services, blog, portfolio]) assert.match(page, /dynamic = "force-dynamic"/);
});

test("CMS rich text is rendered only in the article detail surface with backend sanitization contract documented", async () => {
  const article = await read("../src/app/blog/[slug]/page.tsx");
  const backend = await read("../apps/api/app/Domain/Content/RichTextSanitizer.php");
  assert.match(article, /dangerouslySetInnerHTML/);
  assert.match(article, /Laravel API sanitizes CMS rich text/);
  assert.match(backend, /ALLOWED_TAGS/);
  assert.match(backend, /DROP_WITH_CONTENT/);
  assert.match(backend, /safeHref/);
  assert.doesNotMatch(backend, /script.*allowed/i);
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
