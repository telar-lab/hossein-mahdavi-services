import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("service catalogue reads published CMS records and keeps unknown details unavailable", async () => {
  const route = await readFile(new URL("../src/app/services/[slug]/page.tsx", import.meta.url), "utf8");
  const listing = await readFile(new URL("../src/app/services/page.tsx", import.meta.url), "utf8");
  const home = await readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8");
  const publicContent = await readFile(new URL("../src/lib/public-content.ts", import.meta.url), "utf8");
  const previewGate = await readFile(new URL("../src/lib/editorial-preview.ts", import.meta.url), "utf8");

  assert.match(route, /dynamic = "force-dynamic"/);
  assert.match(route, /getPublicService/);
  assert.match(route, /"redirect_to" in service/);
  assert.match(route, /redirect\("\/services\/"+service\.redirect_to\)/);
  assert.match(publicContent, /Promise<PublicService \| \{ redirect_to: string \} \| null>/);
  assert.match(previewGate, /EDITORIAL_REVIEW_PREVIEW_ENABLED === "true"/);
  assert.match(route, /isEditorialReviewPreviewEnabled/);
  assert.match(route, /notFound\(\)/);
  assert.match(route, /robots:\s*\{\s*index:\s*false,\s*follow:\s*false\s*\}/);
  assert.match(listing, /getPublicServices/);
  assert.match(listing, /isEditorialReviewPreviewEnabled/);
  assert.match(listing, /published\.length\s*>\s*0/);
  assert.match(listing, /جزئیات خدمات در حال آماده‌سازی است/);
  assert.match(listing, /برای آسایش ساختمان، از کجا شروع کنیم/);
  assert.match(listing, /تماس برای هماهنگی/);
  assert.doesNotMatch(listing, /لوله‌کشی|نصب تأسیسات ساختمانی|building-installations/);
  assert.doesNotMatch(listing, /کولر گازی و سیستم‌های سرمایشی/);
  assert.doesNotMatch(listing, /پکیج و تجهیزات گرمایشی/);
  assert.match(listing, /لازم نیست از قبل علت مشکل را بدانید/);
  assert.match(home, /کولر گازی و سرمایش/);
  assert.match(home, /پکیج و گرمایش/);
  assert.match(home, /شناخت سیستم‌های ساختمان/);
  assert.match(home, /href="\/blog"/);
  assert.doesNotMatch(home, /لوله‌کشی|نصب تأسیسات ساختمانی|building-installations/);
  assert.doesNotMatch(home, /services\.map/);
});
