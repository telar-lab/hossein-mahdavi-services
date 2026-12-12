import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/services/cooling-systems",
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
  const widths = [360, 390, 768, 1024, 1280, 1440];
  const routes = ["/", "/services", "/contact"];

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

test("mobile navigation opens with keyboard and exposes its links", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const menu = page.locator("details.mobile-menu");
  const summary = menu.locator("summary");
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("open", "");
  await expect(menu.getByRole("navigation", { name: "ناوبری موبایل" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "خدمات" })).toBeVisible();
});

test("public routes meet automated WCAG 2.2 AA axe checks", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "Axe accessibility scan runs once in Chromium.");
  for (const route of publicRoutes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const serious = results.violations.filter((item) => ["critical", "serious"].includes(item.impact));
    expect(serious, `Accessibility violations on ${route}: ${JSON.stringify(serious.map((item) => ({ id: item.id, nodes: item.nodes.map((node) => node.target) }))) }`).toEqual([]);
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
