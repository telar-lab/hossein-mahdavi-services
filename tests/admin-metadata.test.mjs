import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("admin routes use a dedicated title template and remain non-indexable", async () => {
  const adminLayout = await read("../src/app/admin/layout.tsx");
  const loginLayout = await read("../src/app/admin/login/layout.tsx");
  const publicLayout = await read("../src/app/layout.tsx");

  assert.match(adminLayout, /default: "پنل مدیریت دما گستر"/);
  assert.match(adminLayout, /template: "%s | پنل مدیریت دما گستر"/);
  assert.match(adminLayout, /robots: \{ index: false, follow: false \}/);
  assert.match(loginLayout, /title: "ورود مدیر"/);
  assert.match(publicLayout, /title: \{ default: siteInfo\.siteTitle/);
  assert.doesNotMatch(publicLayout, /پنل مدیریت دما گستر/);
});
