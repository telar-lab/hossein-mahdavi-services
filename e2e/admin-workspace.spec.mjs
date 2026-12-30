import { test, expect } from "@playwright/test";

const adminIdentity = {
  id: "1",
  name: "مدیر سامانه",
  email: "admin@example.test",
  role: "admin",
};

test("admin login is isolated from public chrome and exposes labelled credentials", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/admin/login");

  await expect(page).toHaveTitle("ورود مدیر | پنل مدیریت دما گستر");
  await expect(page.locator("main.admin-root")).toBeVisible();
  await expect(page.getByRole("heading", { name: "ورود مدیر" })).toBeVisible();
  await expect(page.getByLabel("ایمیل یا شناسه ورود")).toBeVisible();
  await expect(page.getByLabel("گذرواژه")).toHaveAttribute("type", "password");
  await expect(page.locator(".site-header, .site-footer")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "ورود امن" })).toBeEnabled();
});

test("private admin routes redirect unauthenticated sessions to login", async ({ page }) => {
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({
      status: 401,
      contentType: "application/json",
      body: JSON.stringify({ success: false, code: "UNAUTHENTICATED", message: "Authentication is required." }),
    }),
  );

  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await expect(page.getByRole("heading", { name: "ورود مدیر" })).toBeVisible();
});

test("authenticated admin sees the private dashboard and can end the session", async ({ page }) => {
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true, data: adminIdentity }),
    }),
  );
  await page.route("**/api/v1/admin/dashboard", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: {
          summary: {
            total_requests: 3,
            new_requests: 1,
            reviewing_requests: 1,
            in_progress_requests: 1,
            completed_requests: 0,
          },
          recent_requests: [],
          generated_at: "2026-12-29T07:00:00Z",
        },
      }),
    }),
  );
  await page.route("**/api/v1/auth/logout", (route) => route.fulfill({ status: 204 }));

  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: "داشبورد" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "ناوبری مدیریت" })).toBeVisible();
  await expect(page.getByText("مدیر سامانه").first()).toBeVisible();
  await page.getByRole("button", { name: "خروج امن" }).click();
  await expect(page).toHaveURL(/\/admin\/login$/);
});

test("admin service editor loads an existing record and saves an update", async ({ page }) => {
  let savedPayload = null;
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/services?per_page=50", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true, data: [{ id: "10", title: "خدمت نمونه", slug: "sample-service", summary: "خلاصه", status: "draft", is_active: false }] }),
    }),
  );
  await page.route("**/api/v1/admin/services/10", async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, data: { id: "10", title: "خدمت نمونه", slug: "sample-service", summary: "خلاصه", description: "<p>شرح فعلی</p>", status: "draft", is_active: false } }),
      });
      return;
    }
    if (route.request().method() === "PATCH") {
      savedPayload = route.request().postDataJSON();
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, data: { id: "10", title: savedPayload.title, slug: savedPayload.slug, summary: savedPayload.summary, status: "draft", is_active: false } }),
      });
      return;
    }
    await route.fallback();
  });

  await page.goto("/admin/services");
  await page.getByRole("button", { name: "ویرایش خدمت نمونه" }).click();
  await expect(page.getByRole("heading", { name: "ویرایش خدمت" })).toBeVisible();
  await page.getByLabel("عنوان").fill("خدمت نمونه ویرایش‌شده");
  await page.getByRole("button", { name: "ذخیره تغییرات" }).click();
  await expect(page.getByRole("status")).toContainText("تغییرات خدمت ذخیره شد.");
  expect(savedPayload).toMatchObject({ title: "خدمت نمونه ویرایش‌شده", slug: "sample-service", description: "<p>شرح فعلی</p>" });
});

test("admin service archive requires confirmation and updates the list", async ({ page }) => {
  let status = "published";
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/services?per_page=50", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true, data: [{ id: "10", title: "خدمت نمونه", slug: "sample-service", summary: "خلاصه", status, is_active: true }] }),
    }),
  );
  await page.route("**/api/v1/admin/services/10/archive", (route) => {
    status = "archived";
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: { id: "10", status } }) });
  });
  page.on("dialog", (dialog) => dialog.accept());

  await page.goto("/admin/services");
  await page.getByRole("button", { name: "بایگانی" }).click();
  await expect(page.getByRole("row", { name: /خدمت نمونه/ })).toContainText("archived");
});

async function mockAdminWorkspaceApi(page) {
  await page.route("**/api/v1/**", async (route) => {
    const path = new URL(route.request().url()).pathname.replace("/api/v1", "");
    const payloads = {
      "/auth/me": { success: true, data: adminIdentity },
      "/admin/dashboard": {
        success: true,
        data: {
          summary: { total_requests: 0, new_requests: 0, reviewing_requests: 0, in_progress_requests: 0, completed_requests: 0 },
          recent_requests: [],
          generated_at: "2026-12-30T09:00:00Z",
        },
      },
      "/admin/services": { success: true, data: [] },
      "/admin/articles": { success: true, data: [] },
      "/admin/portfolio": { success: true, data: [] },
      "/admin/service-requests": { success: true, data: [] },
      "/admin/notification-settings": {
        success: true,
        data: { provider: null, connection_state: "not_configured", global_enabled: false, environment: "local", event_rules: [] },
      },
      "/admin/notification-recipients": { success: true, data: [] },
      "/admin/notifications": { success: true, data: [] },
      "/admin/settings": {
        success: true,
        data: {
          business_name: "Dama Gostar",
          short_description: "",
          primary_phone: "",
          business_email: "",
          address: "",
          address_city: "",
          address_is_public: false,
          whatsapp_enabled: false,
          whatsapp_phone: "",
        },
      },
    };
    const payload = payloads[path];
    if (!payload) {
      await route.fulfill({
        status: 404,
        contentType: "application/json",
        body: JSON.stringify({ success: false, message: "Unexpected test API request." }),
      });
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(payload),
    });
  });
}

test("every authenticated admin module renders its initial state with isolated API fixtures", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await mockAdminWorkspaceApi(page);

  const modules = [
    { path: "/admin", heading: "داشبورد", ready: "کل درخواست‌ها" },
    { path: "/admin/requests", heading: "درخواست‌های مشتریان", ready: "درخواستی برای نمایش وجود ندارد." },
    { path: "/admin/services", heading: "مدیریت خدمات", ready: "هنوز خدمتی ثبت نشده است." },
    { path: "/admin/articles", heading: "مقالات و راهنما", ready: "مقاله‌ای ثبت نشده است." },
    { path: "/admin/portfolio", heading: "نمونه‌کارها", ready: "نمونه‌کاری ثبت نشده است." },
    { path: "/admin/notifications", heading: "اعلان‌ها و پیامک", ready: "انتخاب نشده" },
    { path: "/admin/settings", heading: "تنظیمات کسب‌وکار", ready: "نام کسب‌وکار" },
  ];

  for (const adminModule of modules) {
    await page.goto(adminModule.path);
    await expect(page.locator("main.admin-root")).toBeVisible();
    await expect(page.getByRole("heading", { name: adminModule.heading, exact: true })).toBeVisible();
    if (adminModule.path === "/admin/settings") {
      await expect(page.getByLabel(adminModule.ready)).toHaveValue("Dama Gostar");
    } else {
      await expect(page.getByText(adminModule.ready, { exact: false }).first()).toBeVisible();
    }
    await expect(page.getByRole("navigation", { name: "ناوبری مدیریت" })).toBeVisible();
    await expect(page.locator(".site-header, .site-footer")).toHaveCount(0);
    await expect(page.locator('[role="alert"]').filter({ hasText: /\S/ })).toHaveCount(0);
  }

  expect(pageErrors).toEqual([]);
});

const responsiveAdminRoutes = ["/admin/login", "/admin", "/admin/requests", "/admin/services", "/admin/articles", "/admin/portfolio", "/admin/notifications", "/admin/settings"];
const responsiveAdminWidths = [320, 375, 430, 768, 1024, 1440, 1920];

for (const route of responsiveAdminRoutes) {
  test(`admin route ${route} remains within the viewport across representative widths`, async ({ page }) => {
    await mockAdminWorkspaceApi(page);
    for (const width of responsiveAdminWidths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await expect(page.locator("main.admin-root")).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      expect(dimensions.document, `Admin document overflow at ${width}px on ${route}`).toBeLessThanOrEqual(dimensions.viewport);
      expect(dimensions.body, `Admin body overflow at ${width}px on ${route}`).toBeLessThanOrEqual(dimensions.viewport);
    }
  });
}


test("admin navigation items remain fully readable inside the responsive nav at all key widths", async ({ page }, testInfo) => {
  await mockAdminWorkspaceApi(page);
  const widths = [320, 360, 375, 390, 414, 430, 640, 768, 820, 900, 1024, 1280];

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/admin");
    const nav = page.getByRole("navigation", { name: "ناوبری مدیریت" });
    await expect(nav).toBeVisible();
    if (width === 360) {
      await page.screenshot({ path: testInfo.outputPath("admin-navigation-mobile-360.png"), fullPage: false });
    }

    const geometry = await nav.evaluate((element) => {
      const navRect = element.getBoundingClientRect();
      return [...element.querySelectorAll("a")].map((link) => {
        const rect = link.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(link);
        const textRect = range.getBoundingClientRect();
        return {
          navLeft: navRect.left,
          navRight: navRect.right,
          left: rect.left,
          right: rect.right,
          textLeft: textRect.left,
          textRight: textRect.right,
          scrollWidth: link.scrollWidth,
          clientWidth: link.clientWidth,
        };
      });
    });

    expect(geometry).toHaveLength(7);
    for (const [index, item] of geometry.entries()) {
      expect(item.left, `Admin nav item ${index} left edge at ${width}px`).toBeGreaterThanOrEqual(item.navLeft - 1);
      expect(item.right, `Admin nav item ${index} right edge at ${width}px`).toBeLessThanOrEqual(item.navRight + 1);
      expect(item.textLeft, `Admin nav text ${index} left edge at ${width}px`).toBeGreaterThanOrEqual(item.left - 1);
      expect(item.textRight, `Admin nav text ${index} right edge at ${width}px`).toBeLessThanOrEqual(item.right + 1);
      expect(item.scrollWidth, `Admin nav item ${index} horizontal clipping at ${width}px`).toBeLessThanOrEqual(item.clientWidth + 1);
    }
  }
});
