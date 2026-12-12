import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("unapproved service catalogue remains empty and public detail slugs are disabled", async () => {
  const route = await readFile(new URL("../src/app/services/[slug]/page.tsx", import.meta.url), "utf8");
  const catalog = await readFile(new URL("../src/lib/services.ts", import.meta.url), "utf8");
  const listing = await readFile(new URL("../src/app/services/page.tsx", import.meta.url), "utf8");
  const home = await readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8");

  assert.match(catalog, /services = \[\] as const/);
  assert.match(catalog, /until the client approves/);
  assert.match(route, /export const dynamicParams = false/);
  assert.match(route, /return \[\]/);
  assert.match(route, /notFound\(\)/);
  assert.match(listing, /فهرست نهایی خدمات و توضیحات آن‌ها هنوز برای انتشار عمومی تأیید نشده است/);
  assert.doesNotMatch(home, /services\.map/);
  assert.doesNotMatch(home, /جزئیات خدمات/);
});
