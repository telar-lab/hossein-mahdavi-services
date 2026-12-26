import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("unapproved service detail routes remain disabled and the service overview stays non-indexable", async () => {
  const route = await readFile(new URL("../src/app/services/[slug]/page.tsx", import.meta.url), "utf8");
  const catalog = await readFile(new URL("../src/lib/services.ts", import.meta.url), "utf8");
  const listing = await readFile(new URL("../src/app/services/page.tsx", import.meta.url), "utf8");
  const home = await readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8");

  assert.match(catalog, /services = \[\] as const/);
  assert.match(catalog, /until the client approves/);
  assert.match(route, /export const dynamicParams = false/);
  assert.match(route, /return \[\]/);
  assert.match(route, /notFound\(\)/);
  assert.match(listing, /robots: \{ index: false, follow: true \}/);
  assert.match(listing, /برای آسایش ساختمان، از کجا شروع کنیم/);
  assert.match(listing, /کولر گازی و سیستم‌های سرمایشی/);
  assert.match(listing, /پکیج و تجهیزات گرمایشی/);
  assert.doesNotMatch(listing, /لوله‌کشی|نصب تأسیسات ساختمانی|building-installations/);
  assert.match(listing, /لازم نیست از قبل علت مشکل را بدانید/);
  assert.match(listing, /فهرست دقیق خدمات، شرایط پذیرش، محدوده پوشش و جزئیات اجرایی تا زمان تأیید نهایی مجموعه منتشر نمی‌شوند/);
  assert.match(listing, /این صفحه به‌تنهایی به معنی پذیرش قطعی هر درخواست یا امکان ارائه خدمت در هر محل نیست/);
  assert.match(listing, /aria-label="دسترسی سریع به حوزه‌های خدمات"/);
  assert.match(listing, /dg-cooling-home\.svg/);
  assert.match(listing, /dg-heating-home\.svg/);
    assert.match(listing, /dg-home-systems\.svg/);
  assert.match(home, /کولر گازی و سرمایش/);
  assert.match(home, /پکیج و گرمایش/);
  assert.match(home, /شناخت سیستم‌های ساختمان/);
  assert.match(home, /href="\/blog"/);
  assert.doesNotMatch(home, /لوله‌کشی|نصب تأسیسات ساختمانی|building-installations/);
  assert.doesNotMatch(home, /services\.map/);
  assert.doesNotMatch(home, /جزئیات خدمات/);
});
