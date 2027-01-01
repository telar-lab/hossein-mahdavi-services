import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");

test("admin workspace includes every Phase 1 operator surface", () => {
  for (const path of [
    "src/app/admin/login/page.tsx",
    "src/app/admin/page.tsx",
    "src/app/admin/requests/page.tsx",
    "src/app/admin/services/page.tsx",
    "src/app/admin/articles/page.tsx",
    "src/app/admin/portfolio/page.tsx",
    "src/app/admin/settings/page.tsx",
    "src/app/admin/notifications/page.tsx",
  ]) assert.equal(existsSync(join(root, path)), true, path);
});

test("admin API client uses browser session cookies and CSRF without browser token storage", () => {
  const api = read("src/lib/admin-api.ts");
  assert.match(api, /credentials:\s*"include"/);
  assert.match(api, /X-XSRF-TOKEN/);
  assert.match(api, /XSRF-TOKEN/);
  assert.doesNotMatch(api, /localStorage|sessionStorage/);
});

test("admin route hides public chrome and protects private pages", () => {
  assert.match(read("src/components/site-frame.tsx"), /pathname\?\.startsWith\("\/admin"\)/);
  assert.match(read("src/components/admin/admin-route.tsx"), /\/auth\/me/);
  assert.match(read("src/components/admin/admin-route.tsx"), /\/auth\/logout/);
});

test("media and SMS actions are visibly gated instead of presented as operational", () => {
  assert.match(read("src/app/admin/portfolio/page.tsx"), /ذخیره‌سازی خصوصی/);
  assert.match(read("src/app/admin/notifications/page.tsx"), /ارسال واقعی/);
  assert.match(read("src/app/admin/notifications/page.tsx"), /بدون ارسال تأیید/);
});

test("service, article and portfolio editors load existing records and persist updates", () => {
  for (const path of [
    "src/app/admin/services/page.tsx",
    "src/app/admin/articles/page.tsx",
    "src/app/admin/portfolio/page.tsx",
  ]) {
    const source = read(path);
    assert.match(source, /adminApi<\{ data: [A-Za-z]+Detail \}>\("\/admin\//);
    assert.match(source, /method: editingId \? "PATCH" : "POST"/);
    assert.match(source, /لغو ویرایش/);
    assert.match(source, /aria-label=\{"ویرایش " \+ item\.title\}/);
  }
});

test("content managers expose explicit unpublish and archive lifecycle controls", () => {
  for (const path of [
    "src/app/admin/services/page.tsx",
    "src/app/admin/articles/page.tsx",
    "src/app/admin/portfolio/page.tsx",
  ]) {
    const source = read(path);
    assert.match(source, /action: "unpublish" \| "archive"/);
    assert.match(source, /window\.confirm/);
    assert.match(source, /لغو انتشار/);
    assert.match(source, /بایگانی/);
  }
});


test("notification UI does not imply a provider selection before client approval", () => {
  const page = read("src/app/admin/notifications/page.tsx");
  assert.match(page, /provider: string \| null/);
  assert.match(page, /انتخاب نشده/);
  assert.doesNotMatch(page, /sms_ir|SMS\.ir/);
});

test("article manager enforces technical review and separate editorial publication gates", () => {
  const page = read("src/app/admin/articles/page.tsx");
  assert.match(page, /submit-for-technical-review/);
  assert.match(page, /technical-reviews/);
  assert.match(page, /editorial-approval/);
  assert.match(page, /technical-reviews\/.*\/withdraw/);
  assert.match(page, /pending_technical_review/);
  assert.match(page, /approved_for_publication/);
  assert.match(page, /current_approval/);
  assert.match(page, /editorial_approved_at/);
  assert.doesNotMatch(page, /item\.status === "draft" \? <button[^>]+>انتشار/);
});
