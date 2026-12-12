import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("service detail route is statically generated from a finite catalog", async () => {
  const route = await readFile(new URL("../src/app/services/[slug]/page.tsx", import.meta.url), "utf8");
  const catalog = await readFile(new URL("../src/lib/services.ts", import.meta.url), "utf8");
  assert.match(route, /generateStaticParams/);
  assert.match(route, /notFound\(\)/);
  assert.match(catalog, /cooling-systems/);
  assert.match(catalog, /heating-systems/);
  assert.match(catalog, /building-mechanical/);
});
