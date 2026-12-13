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

test("services catalogue uses the Art Direction v2 editorial composition and preserves confirmed-information boundaries", async () => {
  const services = await read("../src/app/services/page.tsx");
  const css = await read("../src/app/globals.css");
  assert.match(services, /services-cover/);
  assert.match(services, /services-v2-row/);
  assert.match(services, /جزئیات تأییدنشده/);
  assert.doesNotMatch(services, /className="activity-grid"/);
  assert.match(css, /\\.services-v2-row/);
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


test("public routes use distinct Art Direction v2 editorial compositions", async () => {
  const services = await read("../src/app/services/page.tsx");
  const about = await read("../src/app/about/page.tsx");
  const contact = await read("../src/app/contact/page.tsx");
  const portfolio = await read("../src/app/portfolio/page.tsx");
  const blog = await read("../src/app/blog/page.tsx");
  const request = await read("../src/app/request-service/page.tsx");
  const css = await read("../src/app/globals.css");

  assert.match(services, /services-cover/);
  assert.match(services, /services-v2-row/);
  assert.match(about, /about-cover-v2/);
  assert.match(about, /about-principles-v2/);
  assert.match(contact, /contact-direct-v2/);
  assert.match(contact, /contact-details-v2/);
  assert.match(portfolio, /portfolio-empty-v2/);
  assert.match(portfolio, /پروژه‌ای برای انتشار تأیید نشده/);
  assert.match(blog, /journal-empty-v2/);
  assert.match(blog, /مقاله‌ای برای انتشار عمومی تأیید نشده/);
  assert.match(request, /request-status-v2/);
  assert.match(request, /هیچ اطلاعاتی از طریق این صفحه دریافت یا ذخیره نمی‌شود/);

  for (const selector of [
    /\.services-v2-row/,
    /\.about-principles-v2/,
    /\.contact-direct-v2/,
    /\.portfolio-empty-v2/,
    /\.journal-empty-v2/,
    /\.request-status-v2/,
    /@media\(max-width:640px\)/,
  ]) assert.match(css, selector);
});

test("public information architecture avoids invented credentials and project proof", async () => {
  const about = await read("../src/app/about/page.tsx");
  const portfolio = await read("../src/app/portfolio/page.tsx");
  const blog = await read("../src/app/blog/page.tsx");
  assert.match(about, /سوابق اجرایی، تاریخچه، اعضای تیم، مجوزها/);
  assert.match(portfolio, /مستند و مجاز به انتشار/);
  assert.match(blog, /عنوان، نویسنده یا تاریخ ساختگی/);
});


test("public routes use the single main landmark provided by the root layout", async () => {
  const layout = await read("../src/app/layout.tsx");
  assert.match(layout, /<main id="main-content">/);
  for (const path of [
    "../src/app/services/page.tsx",
    "../src/app/about/page.tsx",
    "../src/app/contact/page.tsx",
    "../src/app/portfolio/page.tsx",
    "../src/app/blog/page.tsx",
    "../src/app/request-service/page.tsx",
  ]) {
    const page = await read(path);
    assert.doesNotMatch(page, /<main(?:\\s|>)/);
  }
});
