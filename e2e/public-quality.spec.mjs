import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/blog",
  "/blog/building-systems-preventive-maintenance",
  "/blog/air-conditioner-running-not-cooling",
  "/blog/heating-system-cold-season-readiness",
  "/blog/ventilation-is-not-the-same-as-cooling",
  "/blog/choosing-hvac-air-filter-correctly",
  "/blog/why-one-room-is-always-warmer",
  "/blog/hvac-noise-vibration-warning-signs",
  "/blog/building-energy-use-operating-schedule",
  "/contact",
  "/request-service",
];

test("all public routes render one main heading without runtime errors", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  for (const route of publicRoutes) {
    const response = await page.goto(route);
    expect(response?.ok(), `Route failed: ${route}`).toBeTruthy();
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("main h1")).toHaveCount(1);
  }

  expect(pageErrors).toEqual([]);
});

test("homepage and primary routes reflow without horizontal overflow", async ({ page }) => {
  const widths = [320, 360, 390, 768, 1024, 1280, 1440];
  const routes = ["/", "/services", "/contact", "/blog", "/blog/building-systems-preventive-maintenance"];

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      expect(dimensions.document, `Document overflow at ${width}px on ${route}`).toBeLessThanOrEqual(dimensions.viewport);
      expect(dimensions.body, `Body overflow at ${width}px on ${route}`).toBeLessThanOrEqual(dimensions.viewport);
    }
  }
});

test("mobile navigation opens by keyboard, closes on Escape and follows links", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");

  const toggle = page.locator(".mobile-menu-toggle");
  const panel = page.locator("#mobile-primary-navigation");

  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toBeVisible();
  await expect(panel.getByRole("navigation", { name: "ناوبری موبایل" })).toBeVisible();
  await expect(panel.getByRole("link", { name: "خدمات" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(panel).toBeHidden();
  await expect(toggle).toBeFocused();

  await toggle.click();
  await panel.getByRole("link", { name: "خدمات" }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/services");
  await expect(panel).toBeHidden();
});

test("public routes meet automated WCAG 2.2 AA axe checks", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "Axe accessibility scan runs once in Chromium.");
  for (const route of publicRoutes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations,
      `WCAG 2.2 AA violations on ${route}: ${JSON.stringify(results.violations.map((item) => ({ id: item.id, impact: item.impact, nodes: item.nodes.map((node) => ({
          target: node.target,
          contrast: node.any?.map((check) => ({
            fgColor: check.data?.fgColor,
            bgColor: check.data?.bgColor,
            contrastRatio: check.data?.contrastRatio,
            expectedContrastRatio: check.data?.expectedContrastRatio,
            fontSize: check.data?.fontSize,
          })),
        })) }))) }`,
    ).toEqual([]);
  }
});

test("responsive visual evidence is captured for key public pages", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "Reference screenshots are captured once in Chromium.");
  const pages = ["/", "/services", "/about", "/contact", "/portfolio", "/blog", "/blog/building-systems-preventive-maintenance"];
  const viewports = [
    { name: "mobile-360", width: 360, height: 800 },
    { name: "tablet-768", width: 768, height: 1024 },
    { name: "desktop-1440", width: 1440, height: 1000 },
  ];
  await mkdir("test-results/screenshots", { recursive: true });

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    for (const route of pages) {
      await page.goto(route);
      const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
      await page.screenshot({
        path: `test-results/screenshots/${slug}-${viewport.name}.png`,
        fullPage: true,
      });
    }
  }
});


test("production responses include the configured baseline security headers", async ({ request }) => {
  for (const route of publicRoutes) {
    const response = await request.get(route);
    expect(response.ok(), `Route failed while checking headers: ${route}`).toBeTruthy();
    const headers = response.headers();

    expect(headers["x-content-type-options"], route).toBe("nosniff");
    expect(headers["x-frame-options"], route).toBe("DENY");
    expect(headers["referrer-policy"], route).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"], route).toBe("camera=(), microphone=(), geolocation=()");
    expect(headers["cross-origin-opener-policy"], route).toBe("same-origin");
    expect(headers["strict-transport-security"], route).toBe("max-age=31536000");
  }
});

test("browser metadata uses the configured HTTPS canonical origin and keeps indexing disabled", async ({ page }) => {
  const canonicalRoutes = ["/", "/about", "/services", "/contact", "/blog", "/blog/building-systems-preventive-maintenance"];

  for (const route of publicRoutes) {
    await page.goto(route);
    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robots, `Robots metadata on ${route}`).toContain("noindex");
  }

  for (const route of canonicalRoutes) {
    await page.goto(route);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical, `Canonical URL on ${route}`).toBeTruthy();
    const parsed = new URL(canonical);
    expect(parsed.origin).toBe("https://example.com");
    expect(parsed.pathname).toBe(route);
  }

  const robotsResponse = await page.request.get("/robots.txt");
  expect(robotsResponse.ok()).toBeTruthy();
  expect(await robotsResponse.text()).toContain("Disallow: /");

  const sitemapResponse = await page.request.get("/sitemap.xml");
  expect(sitemapResponse.ok()).toBeTruthy();
  expect(await sitemapResponse.text()).not.toContain("<loc>");
});

test("unapproved service detail slugs are not publicly routable", async ({ request }) => {
  const response = await request.get("/services/cooling-systems");
  expect(response.status()).toBe(404);
});


test("approved article slugs render unique, index-gated educational content", async ({ page, request }) => {
  const slugs = [
    "building-systems-preventive-maintenance",
    "air-conditioner-running-not-cooling",
    "heating-system-cold-season-readiness",
    "ventilation-is-not-the-same-as-cooling",
    "choosing-hvac-air-filter-correctly",
    "why-one-room-is-always-warmer",
    "hvac-noise-vibration-warning-signs",
    "building-energy-use-operating-schedule",
  ];
  for (const slug of slugs) {
    const response = await request.get("/blog/" + slug);
    expect(response.status(), slug).toBe(200);
    const body = await response.text();
    expect(body).toContain("<h1");
    expect(body).toContain("منابع و مراجع فنی");
    expect(body).not.toMatch(/lorem ipsum|TODO|نمونه مقاله/i);
    await page.goto("/blog/" + slug);
    const related = page.locator(".article-related-card");
    await expect(related).toHaveCount(3);
    const relatedHrefs = await related.evaluateAll((items) => items.map((item) => item.getAttribute("href")));
    expect(relatedHrefs).not.toContain("/blog/" + slug);
    expect(new Set(relatedHrefs).size).toBe(3);
  }
  await page.goto("/blog");
  await expect(page.locator(".journal-article-card")).toHaveCount(8);
  await expect(page.getByRole("heading", { name: "دانش فنی، برای تصمیم‌های روشن‌تر." })).toBeVisible();
});

test("unapproved portfolio detail slugs remain 404s", async ({ request }) => {
  const response = await request.get("/portfolio/unapproved-project");
  expect(response.status()).toBe(404);
});

test("unknown article slugs remain indistinguishable 404s", async ({ request }) => {
  const response = await request.get("/blog/unpublished-random-slug");
  expect(response.status()).toBe(404);
  const body = await response.text();
  expect(body).not.toMatch(/unpublished-random-slug|private article|draft content/i);
});

test("disabled contact CTA does not imply public request tracking", async ({ page }) => {
  await page.goto("/contact");
  const cta = page.getByRole("link", { name: "اطلاع از وضعیت فعال‌سازی فرم" });

  await expect(cta).toHaveAttribute("href", "/request-service");
  await expect(page.getByText("ثبت آنلاین درخواست تا تکمیل زیرساخت امن دریافت و نگهداری اطلاعات فعال نیست.")).toBeVisible();

  await cta.click();
  await expect(page).toHaveURL(/\/request-service$/);
  await expect(page.getByRole("heading", { name: "فرم دریافت اطلاعات هنوز فعال نیست." })).toBeVisible();
  await expect(page.getByText("در حال حاضر هیچ اطلاعاتی از طریق این صفحه دریافت یا ذخیره نمی‌شود.")).toBeVisible();
});

test("global header omits request CTA while online intake is disabled", async ({ page }) => {
  await page.goto("/");
  const header = page.locator(".site-header");

  await expect(header.getByRole("link", { name: "ثبت درخواست خدمات" })).toHaveCount(0);
  await expect(header.locator(".header-call")).toBeVisible();
});
