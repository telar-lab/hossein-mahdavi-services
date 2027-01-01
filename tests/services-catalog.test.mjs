import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("service catalogue reads published CMS records and keeps unknown details unavailable", async () => {
  const route = await readFile(new URL("../src/app/services/[slug]/page.tsx", import.meta.url), "utf8");
  const listing = await readFile(new URL("../src/app/services/page.tsx", import.meta.url), "utf8");
  const home = await readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8");
  const publicContent = await readFile(new URL("../src/lib/public-content.ts", import.meta.url), "utf8");
  const previewGate = await readFile(new URL("../src/lib/editorial-preview.ts", import.meta.url), "utf8");
  const about = await readFile(new URL("../src/app/about/page.tsx", import.meta.url), "utf8");
  const env = await readFile(new URL("../.env.example", import.meta.url), "utf8");

  assert.match(route, /dynamic = "force-dynamic"/);
  assert.match(route, /getPublicService/);
  assert.match(route, /"redirect_to" in service/);
  assert.match(route, /permanentRedirect\("\/services\/"\+service\.redirect_to\)/);
  assert.match(publicContent, /Promise<PublicService \| \{ redirect_to: string \} \| null>/);
  assert.match(previewGate, /EDITORIAL_REVIEW_PREVIEW_ENABLED === "true"/);
  assert.match(route, /isEditorialReviewPreviewEnabled/);
  assert.match(about, /isEditorialReviewPreviewEnabled/);
  assert.match(about, /if\(reviewRequested&&!review\)notFound\(\)/);
  assert.match(env, /EDITORIAL_REVIEW_PREVIEW_ENABLED=false/);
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

test("public service article and portfolio slug changes use permanent browser redirects", async () => {
  const service = await readFile(new URL("../src/app/services/[slug]/page.tsx", import.meta.url), "utf8");
  const article = await readFile(new URL("../src/app/blog/[slug]/page.tsx", import.meta.url), "utf8");
  const portfolio = await readFile(new URL("../src/app/portfolio/[slug]/page.tsx", import.meta.url), "utf8");

  assert.match(service, /permanentRedirect\("\/services\/"\+service\.redirect_to\)/);
  assert.match(article, /permanentRedirect\("\/blog\/"\+item\.redirect_to\)/);
  assert.match(portfolio, /permanentRedirect\("\/portfolio\/" \+ project\.redirect_to\)/);
  assert.match(service, /import \{notFound,permanentRedirect\} from "next\/navigation"/);
  assert.match(article, /import \{notFound,permanentRedirect\} from "next\/navigation"/);
  assert.match(portfolio, /import \{ notFound, permanentRedirect \} from "next\/navigation"/);
});

