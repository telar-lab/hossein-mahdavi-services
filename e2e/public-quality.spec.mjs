import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/blog",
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
  const routes = ["/", "/services", "/contact", "/blog"];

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
  const pages = ["/", "/services", "/about", "/contact", "/portfolio", "/blog"];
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
  const canonicalRoutes = ["/", "/about", "/services", "/contact", "/blog"];

  for (const route of publicRoutes) {
    await page.goto(route);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(1);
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


test("unreviewed article fixtures stay unavailable until CMS publication is approved", async ({ page, request }) => {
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
    expect(response.status(), slug).toBe(404);
  }
  await page.goto("/blog");
  await expect(page.locator(".journal-article-card")).toHaveCount(0);
  await expect(page.getByText("در حال حاضر مقاله‌ای برای نمایش در دسترس نیست.")).toBeVisible();
});

test("unapproved portfolio detail slugs remain 404s", async ({ request }) => {
  const response = await request.get("/portfolio/unapproved-project");
  expect(response.status()).toBe(404);
});

test("unknown article slugs remain indistinguishable 404s", async ({ request }) => {
  const response = await request.get("/blog/unpublished-random-slug");
  expect(response.status()).toBe(404);
  const body = await response.text();
  expect(body).not.toMatch(/private article|draft content|secret editorial text/i);
});

test("contact and global navigation expose the request CTA only when the intake build flag is enabled", async ({ page }) => {
  await page.goto("/contact");
  const cta = page.locator(".contact-request-v2").getByRole("link", { name: "ثبت درخواست خدمات" });
  await expect(cta).toHaveAttribute("href", "/request-service");
  await expect(page.getByText("می‌توانید اطلاعات اولیه درخواست را از طریق فرم امن ثبت کنید.")).toBeVisible();
  await expect(page.locator(".site-header").getByRole("link", { name: "ثبت درخواست خدمات" })).toBeVisible();
  await cta.click();
  await expect(page).toHaveURL(/\/request-service$/);
  await expect(page.getByRole("heading", { name: "فرم درخواست خدمات" })).toBeVisible();
});


test("editorial review routes expose six service drafts and eight article drafts without indexing", async ({ page }) => {
  await page.goto("/services?review=1");
  await expect(page.getByRole("heading", { name: "حوزه‌های پیشنهادی فعالیت دما گستر" })).toBeVisible();
  await expect(page.locator(".dg-services-feature")).toHaveCount(6);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await page.locator('a[href="/services/split-window-air-conditioner-installation?review=1"]').click();
  await expect(page).toHaveURL(/\/services\/split-window-air-conditioner-installation\?review=1$/);
  await expect(page.getByRole("heading", { name: "دامنه پیشنهادی" })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

  await page.goto("/about?review=1");
  await expect(page.getByText("پیش‌نویس پیشنهادی برای بررسی مالک و مشتری")).toBeVisible();
  await expect(page.getByRole("heading", { name: "شناخت مسئله، پیش از انتخاب راهکار" })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

  await page.goto("/blog?review=1");
  await expect(page.locator(".journal-article-card")).toHaveCount(8);
  await expect(page.getByText("۸ مقاله پیشنهادی — نسخه بازبینی محتوا")).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await page.getByRole("link", { name: /کولر روشن است اما فضا خنک نمی‌شود/ }).click();
  await expect(page.getByRole("heading", { name: "منابع و مطالعه بیشتر" })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});


test("homepage service discovery links do not point to missing category anchors", async ({ page }) => {
  await page.goto("/");
  const links = page.locator('a[href^="/services"]');
  const count = await links.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i += 1) {
    const href = await links.nth(i).getAttribute("href");
    expect(href).toBe("/services");
  }
});
