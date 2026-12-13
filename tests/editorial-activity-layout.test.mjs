import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("homepage presents activity areas as an editorial sequence rather than repeated cards", async () => {
  const home = await read("../src/app/page.tsx");
  const css = await read("../src/app/globals.css");
  assert.match(home, /home-activity-intro/);
  assert.match(home, /activity-editorial-list/);
  assert.match(home, /activity-editorial-row/);
  assert.doesNotMatch(home, /className="activity-grid"/);
  assert.match(css, /\.activity-editorial-row/);
});

test("services catalogue uses a distinct editorial layout and preserves its honest pending state", async () => {
  const services = await read("../src/app/services/page.tsx");
  const css = await read("../src/app/globals.css");
  assert.match(services, /services-editorial/);
  assert.match(services, /services-editorial-row/);
  assert.doesNotMatch(services, /className="activity-grid"/);
  assert.match(services, /فهرست تفصیلی خدمات هنوز منتشر نشده است/);
  assert.match(css, /\.services-editorial-row/);
});


test("homepage uses the new asymmetric brand-led cover instead of the rejected emblem-ring hero", async () => {
  const home = await read("../src/app/page.tsx");
  const css = await read("../src/app/globals.css");
  assert.match(home, /className="hero hero-v2"/);
  assert.match(home, /hero-v2-stage/);
  assert.match(home, /hero-v2-emblem-plate/);
  assert.match(home, /hero-v2-temperature-blue/);
  assert.doesNotMatch(home, /hero-visual-ring|hero-emblem-image|dama-gostar-banner\.jpeg/);
  assert.match(css, /\.hero-v2-stage::before/);
  assert.match(css, /\.hero-v2-emblem-plate/);
  assert.match(css, /\.hero-v2-grid/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /--color-focus:#b85b16/);
});
