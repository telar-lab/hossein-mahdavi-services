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
    "../src/app/blog/page.tsx",
    "../src/app/contact/page.tsx",
    "../src/app/request-service/page.tsx",
    "../src/app/not-found.tsx",
  ];
  for (const route of routes) await access(new URL(route, import.meta.url));
});

test("root document declares Persian language and RTL direction", async () => {
  const layout = await read("../src/app/layout.tsx");
  assert.match(layout, /<html lang="fa" dir="rtl">/);
  assert.match(layout, /id="main-content"/);
});

test("confirmed primary contact number is consistent", async () => {
  const site = await read("../src/lib/site.ts");
  const contact = await read("../src/app/contact/page.tsx");
  const request = await read("../src/app/request-service/page.tsx");
  assert.match(site, /09054945338/);
  assert.match(contact, /site\.phone/);
  assert.doesNotMatch(contact, /serviceAreas|محدوده خدمات|شهرهای تحت پوشش/);
  const about = await read("../src/app/about/page.tsx");
  const footer = await read("../src/components/site-footer.tsx");
  for (const page of [about, footer]) assert.doesNotMatch(page, /serviceAreas|محدوده خدمات|محدوده ارائه خدمات/);
  assert.match(request, /09054945338/);
  assert.doesNotMatch(site, /0905\s+494\s+5338/);
});

test("unapproved portfolio and blog content are not fabricated", async () => {
  const portfolio = await read("../src/app/portfolio/page.tsx");
  const blog = await read("../src/app/blog/page.tsx");
  assert.match(portfolio, /پروژه‌ای برای نمایش عمومی تأیید و منتشر نشده/);
  assert.match(blog, /مقاله‌ای منتشر نشده است/);
  for (const page of [portfolio, blog]) {
    assert.ok(page.includes('href="/services"'));
    assert.ok(page.includes('href="/request-service"'));
    assert.match(page, /<Breadcrumbs/);
  }
});

test("service request does not claim successful submission before API exists", async () => {
  const request = await read("../src/app/request-service/page.tsx");
  assert.match(request, /ارسال درخواست هنوز فعال نشده است/);
  assert.doesNotMatch(request, /ثبت با موفقیت انجام شد/);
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
    read("../src/app/services/[slug]/page.tsx"),
  ]);
  const breadcrumbs = await read("../src/components/breadcrumbs.tsx");
  for (const page of pages) assert.match(page, /<Breadcrumbs/);
  assert.match(breadcrumbs, /<nav className="breadcrumbs" aria-label="مسیر صفحه">/);
  assert.match(breadcrumbs, /<ol>/);
  assert.match(breadcrumbs, /aria-current={index === items.length - 1 \? "page" : undefined}/);
  assert.match(breadcrumbs, /<Link href={item.href}>/);
});
