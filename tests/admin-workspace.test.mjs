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
    assert.match(source, /adminApi<\{ data: [A-Za-z]+Detail \}>/);
    assert.match(source, /"\/admin\//);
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

test("nested minimatch tooling dependencies stay on patched releases", () => {
  const lock = JSON.parse(read("package-lock.json"));
  assert.equal(
    lock.packages["node_modules/@typescript-eslint/typescript-estree/node_modules/minimatch"]?.version,
    "11.0.31",
  );
  assert.equal(
    lock.packages["node_modules/@isaacs/nonrecursive-glob-match"]?.version,
    "1.1.14",
  );
  assert.equal(lock.packages["node_modules/@typescript-eslint/typescript-estree/node_modules/brace-expansion"]?.version, "5.1.6");
  assert.equal(
    lock.packages["node_modules/@typescript-eslint/typescript-estree/node_modules/minimatch"]?.dependencies?.["@isaacs/nonrecursive-glob-match"],
    "^1.1.14",
  );
  assert.equal(
    lock.packages["node_modules/@typescript-eslint/typescript-estree/node_modules/minimatch"]?.dependencies?.["brace-expansion"],
    "^5.1.6",
  );
  assert.equal(lock.packages["node_modules/minimatch"]?.version, "3.1.5");
});

test("article publication controls require current technical and editorial approvals", () => {
  const page = read("src/app/admin/articles/page.tsx");
  assert.match(page, /technical_approved_for_current_revision/);
  assert.match(page, /editorial_approved_for_current_revision/);
  assert.match(page, /disabled={!canPublish}/);
  assert.match(page, /\/technical-review/);
  assert.match(page, /\/editorial-approval/);
  assert.match(page, /\/withdraw/);
  assert.match(page, /reviewer_user_id === identity\?\.id/);
  assert.match(page, /سیاست صلاحیت بازبین/);
});
