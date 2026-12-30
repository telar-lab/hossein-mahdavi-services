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

test("all public routes reflow without document-level horizontal overflow across the viewport matrix", async ({ page }) => {
  const widths = [320, 375, 430, 768, 1024, 1440, 1920];

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of publicRoutes) {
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


test("mobile navigation keeps every item inside the panel across intermediate widths", async ({ page }, testInfo) => {
  for (const width of [320, 360, 375, 390, 414, 430, 640, 768, 820, 900]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const toggle = page.locator(".mobile-menu-toggle");
    const panel = page.locator("#mobile-primary-navigation");
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(panel).toBeVisible();
    if (width === 360) {
      await page.screenshot({ path: testInfo.outputPath("public-mobile-menu-open-360.png"), fullPage: false });
    }

    const geometry = await panel.evaluate((element) => {
      const panelRect = element.getBoundingClientRect();
      const links = [...element.querySelectorAll("nav a")].map((link) => {
        const rect = link.getBoundingClientRect();
        const label = link.querySelector("span:first-child");
        const labelRect = label?.getBoundingClientRect();
        return {
          left: rect.left,
          right: rect.right,
          scrollWidth: link.scrollWidth,
          clientWidth: link.clientWidth,
          labelLeft: labelRect?.left ?? rect.left,
          labelRight: labelRect?.right ?? rect.right,
          labelScrollWidth: label?.scrollWidth ?? 0,
          labelClientWidth: label?.clientWidth ?? 0,
        };
      });
      return {
        panelLeft: panelRect.left,
        panelRight: panelRect.right,
        viewport: document.documentElement.clientWidth,
        links,
      };
    });

    expect(geometry.panelLeft, `Panel left edge at ${width}px`).toBeGreaterThanOrEqual(0);
    expect(geometry.panelRight, `Panel right edge at ${width}px`).toBeLessThanOrEqual(geometry.viewport);
    expect(geometry.links.length).toBeGreaterThan(0);
    for (const [index, link] of geometry.links.entries()) {
      expect(link.left, `Navigation item ${index} left edge at ${width}px`).toBeGreaterThanOrEqual(geometry.panelLeft);
      expect(link.right, `Navigation item ${index} right edge at ${width}px`).toBeLessThanOrEqual(geometry.panelRight);
      expect(link.scrollWidth, `Navigation item ${index} horizontal clipping at ${width}px`).toBeLessThanOrEqual(link.clientWidth + 1);
      expect(link.labelLeft, `Navigation label ${index} left edge at ${width}px`).toBeGreaterThanOrEqual(link.left - 1);
      expect(link.labelRight, `Navigation label ${index} right edge at ${width}px`).toBeLessThanOrEqual(link.right + 1);
      expect(link.labelScrollWidth, `Navigation label ${index} clipping at ${width}px`).toBeLessThanOrEqual(link.labelClientWidth + 1);
    }
  }
});

test("mobile navigation remains usable in a short viewport with an internally scrollable panel", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 320, height: 360 });
  await page.goto("/");
  const toggle = page.locator(".mobile-menu-toggle");
  const panel = page.locator("#mobile-primary-navigation");
  await toggle.click();
  await expect(panel).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("public-mobile-menu-short-320x360.png"), fullPage: false });

  const metrics = await panel.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return {
      top: rect.top,
      bottom: rect.bottom,
      viewportHeight: document.documentElement.clientHeight,
      clientHeight: element.clientHeight,
      scrollHeight: element.scrollHeight,
      overflowY: style.overflowY,
    };
  });

  expect(metrics.top).toBeGreaterThanOrEqual(0);
  expect(metrics.bottom).toBeLessThanOrEqual(metrics.viewportHeight - 8);
  expect(["auto", "scroll"]).toContain(metrics.overflowY);
  expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight);

  await panel.locator("nav a").last().scrollIntoViewIfNeeded();
  await expect(panel.locator(".mobile-menu-close")).toBeInViewport();
  await panel.locator(".mobile-menu-close").click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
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
