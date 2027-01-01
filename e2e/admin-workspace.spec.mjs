import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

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
      "/admin/service-requests": { success: true, data: [], meta: { pagination: { page: 1, per_page: 10, total: 0, last_page: 1 } } },
      "/admin/service-requests/123": {
        success: true,
        data: {
          id: "123", request_reference: "DG-26000123", full_name: "مشتری نمونه", phone: "+989121234567",
          service_id: "10", service_title: "تعمیر کولر گازی", city: "ساری", area: "مرکز",
          address: "خیابان نمونه، پلاک ۱۲", description: "دستگاه روشن می‌شود اما خنک نمی‌کند.",
          preferred_contact_time: "عصر", status: "new", created_at: "2026-12-29T08:30:00Z",
        },
      },
      "/admin/service-requests/123/history": {
        success: true,
        data: [{
          id: "900", old_status: null, new_status: "new", actor_type: "system", actor_user_id: null,
          actor_label_snapshot: "سامانه", note: null, created_at: "2026-12-29T08:30:00Z",
        }],
        meta: { pagination: { page: 1, per_page: 20, total: 1, last_page: 1 } },
      },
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
    { path: "/admin/requests", heading: "درخواست‌های مشتریان", ready: "درخواستی با این مشخصات پیدا نشد." },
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

test("admin modules remain within the viewport at mobile, tablet and desktop widths", async ({ page }) => {
  await mockAdminWorkspaceApi(page);
  const routes = ["/admin", "/admin/requests", "/admin/services", "/admin/articles", "/admin/portfolio", "/admin/notifications", "/admin/settings"];

  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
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
  }
});


test("admin request filters use the documented query contract and paginate server results", async ({ page }) => {
  const seenQueries = [];
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/services?per_page=100", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: [{ id: "10", title: "تعمیر کولر گازی" }] }) }),
  );
  await page.route("**/api/v1/admin/service-requests?*", async (route) => {
    const url = new URL(route.request().url());
    seenQueries.push(url.searchParams);
    const filtered = url.searchParams.get("search") === "09121234567";
    const pageNumber = Number(url.searchParams.get("page") || "1");
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: [{
          id: "123", request_reference: "DG-26000123", full_name: "مشتری نمونه", phone: "+989121234567",
          service_id: "10", service_title: "تعمیر کولر گازی", city: "ساری", area: "مرکز",
          status: "new", created_at: "2026-12-29T08:30:00Z",
        }],
        meta: { pagination: { page: pageNumber, per_page: 10, total: filtered ? 11 : 1, last_page: filtered ? 2 : 1 } },
      }),
    });
  });

  await page.setViewportSize({ width: 360, height: 844 });
  await page.goto("/admin/requests");
  await expect(page.getByRole("heading", { name: "درخواست‌های مشتریان" })).toBeVisible();
  await page.getByLabel("جست‌وجوی نام یا شماره تلفن").fill("۰۹۱۲۱۲۳۴۵۶۷");
  await page.locator("#request-status-filter").selectOption("reviewing");
  await page.getByLabel("خدمت").selectOption("10");
  await page.getByLabel("از تاریخ").fill("2026-12-01");
  await page.getByLabel("تا تاریخ (شامل)").fill("2026-12-05");
  await page.getByRole("button", { name: "اعمال فیلترها" }).click();

  await expect(page.locator(".admin-request-mobile-card").getByText("DG-26000123")).toBeVisible();
  await expect(page.locator(".admin-request-mobile-card")).toBeVisible();
  await expect.poll(() => seenQueries.some((query) =>
    query.get("search") === "09121234567" &&
    query.get("status") === "reviewing" &&
    query.get("service_id") === "10" &&
    query.get("created_from") === "2026-12-01" &&
    query.get("created_to") === "2026-12-06"
  )).toBe(true);
  await expect(page).toHaveURL(/created_to=2026-12-05/);
  await page.getByRole("button", { name: "بعدی" }).click();
  await expect.poll(() => seenQueries.some((query) => query.get("page") === "2" && query.get("search") === "09121234567")).toBe(true);
  await expect(page).toHaveURL(/page=2/);
  await page.goBack();
  await expect(page).toHaveURL(/page=1/);
  await expect(page.getByLabel("جست‌وجوی نام یا شماره تلفن")).toHaveValue("۰۹۱۲۱۲۳۴۵۶۷");
});

test("admin request detail shows private fields and immutable event history; server conflict wins", async ({ page }) => {
  let currentStatus = "new";
  let patchAttempts = 0;
  let events = [{
    id: "900", old_status: null, new_status: "new", actor_type: "system", actor_user_id: null,
    actor_label_snapshot: "سامانه", note: null, created_at: "2026-12-29T08:30:00Z",
  }];

  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/service-requests/123", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: {
          id: "123", request_reference: "DG-26000123", full_name: "مشتری نمونه", phone: "+989121234567",
          service_id: "10", service_title: "تعمیر کولر گازی", city: "ساری", area: "مرکز",
          address: "خیابان نمونه، پلاک ۱۲", description: "دستگاه روشن می‌شود اما خنک نمی‌کند.",
          preferred_contact_time: "عصر", status: currentStatus, created_at: "2026-12-29T08:30:00Z",
        },
      }),
    }),
  );
  await page.route("**/api/v1/admin/service-requests/123/history**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true, data: events, meta: { pagination: { page: 1, per_page: 20, total: events.length, last_page: 1 } } }),
    }),
  );
  await page.route("**/api/v1/admin/service-requests/123/status", async (route) => {
    patchAttempts += 1;
    if (patchAttempts === 1) {
      await route.fulfill({ status: 409, contentType: "application/json", body: JSON.stringify({ success: false, code: "INVALID_STATUS_TRANSITION", message: "The requested status transition is not allowed." }) });
      return;
    }
    const payload = route.request().postDataJSON();
    currentStatus = payload.status;
    events = [{
      id: "901", old_status: "new", new_status: "reviewing", actor_type: "admin", actor_user_id: "1",
      actor_label_snapshot: "مدیر", note: payload.note, created_at: "2026-12-30T10:00:00Z",
    }, ...events];
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: { id: "123", status: currentStatus, history_event: events[0] } }) });
  });

  await page.setViewportSize({ width: 360, height: 844 });
  await page.goto("/admin/requests/123");
  await expect(page.getByRole("heading", { name: "جزئیات درخواست" })).toBeVisible();
  await expect(page.getByText("خیابان نمونه، پلاک ۱۲")).toBeVisible();
  await expect(page.getByText("دستگاه روشن می‌شود اما خنک نمی‌کند.")).toBeVisible();
  await expect(page.getByText("سامانه", { exact: true })).toBeVisible();
  await expect(page.getByText("ثبت اولیه ← جدید")).toBeVisible();

  await page.getByLabel("وضعیت بعدی").selectOption("reviewing");
  await page.getByLabel("یادداشت این رویداد (اختیاری)").fill("تماس اولیه انجام شد.");
  await page.getByRole("button", { name: "ثبت تغییر وضعیت" }).click();
  await expect(page.locator(".admin-alert-error")).toContainText("The requested status transition is not allowed.");
  await expect(page.locator(".admin-request-detail-heading .admin-badge")).toContainText("جدید");

  await page.getByLabel("وضعیت بعدی").selectOption("reviewing");
  await page.getByRole("button", { name: "ثبت تغییر وضعیت" }).click();
  await expect(page.getByRole("status")).toContainText("با موفقیت ثبت شد");
  await expect(page.locator(".admin-request-detail-heading .admin-badge")).toContainText("در حال بررسی");
  await expect(page.getByText("تماس اولیه انجام شد.")).toBeVisible();
  expect(patchAttempts).toBe(2);

  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test("private request detail redirects an unauthenticated session to admin login", async ({ page }) => {
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 401, contentType: "application/json", body: JSON.stringify({ success: false, code: "UNAUTHENTICATED" }) }),
  );
  await page.goto("/admin/requests/123");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await expect(page.getByRole("heading", { name: "ورود مدیر" })).toBeVisible();
});


test("admin request detail can retry after a transient initial detail failure", async ({ page }) => {
  let detailAttempts = 0;
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/service-requests/123", (route) => {
    detailAttempts += 1;
    if (detailAttempts === 1) {
      return route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ success: false, message: "Temporary detail outage" }) });
    }
    return route.fulfill({
      status: 200, contentType: "application/json",
      body: JSON.stringify({ success: true, data: {
        id: "123", request_reference: "DG-26000123", full_name: "مشتری نمونه", phone: "+989121234567",
        service_id: "10", service_title: "تعمیر کولر گازی", city: "ساری", area: "مرکز",
        address: "خیابان نمونه، پلاک ۱۲", description: "شرح درخواست", preferred_contact_time: null,
        status: "new", created_at: "2026-12-29T08:30:00Z",
      } }),
    });
  });
  await page.route("**/api/v1/admin/service-requests/123/history**", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: [], meta: { pagination: { page: 1, per_page: 20, total: 0, last_page: 1 } } }) }),
  );

  await page.goto("/admin/requests/123");
  await expect(page.locator('[role="alert"]').filter({ hasText: "Temporary detail outage" })).toHaveCount(1);
  await page.getByRole("button", { name: "تلاش دوباره برای دریافت جزئیات" }).click();
  await expect(page.getByRole("heading", { name: "جزئیات درخواست" })).toBeVisible();
  await expect(page.getByText("مشتری نمونه")).toBeVisible();
  expect(detailAttempts).toBe(2);
});

test("admin request history can retry its initial load independently", async ({ page }) => {
  let historyAttempts = 0;
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/service-requests/123", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: {
      id: "123", request_reference: "DG-26000123", full_name: "مشتری نمونه", phone: "+989121234567",
      service_id: "10", service_title: "تعمیر کولر گازی", city: "ساری", area: "مرکز",
      address: null, description: null, preferred_contact_time: null, status: "new", created_at: "2026-12-29T08:30:00Z",
    } }) }),
  );
  await page.route("**/api/v1/admin/service-requests/123/history**", (route) => {
    historyAttempts += 1;
    if (historyAttempts === 1) {
      return route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ success: false, message: "Temporary history outage" }) });
    }
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({
      success: true, data: [{ id: "900", old_status: null, new_status: "new", actor_type: "system", actor_user_id: null, actor_label_snapshot: "سامانه", note: null, created_at: "2026-12-29T08:30:00Z" }],
      meta: { pagination: { page: 1, per_page: 20, total: 1, last_page: 1 } },
    }) });
  });

  await page.goto("/admin/requests/123");
  await expect(page.getByRole("heading", { name: "جزئیات درخواست" })).toBeVisible();
  await expect(page.locator('[role="alert"]').filter({ hasText: "Temporary history outage" })).toHaveCount(1);
  await page.getByRole("button", { name: "تلاش دوباره برای دریافت تاریخچه" }).click();
  await expect(page.getByText("سامانه", { exact: true })).toBeVisible();
  expect(historyAttempts).toBe(2);
});

test("failed older-history pagination preserves loaded events and retries the same page", async ({ page }) => {
  let historyAttempts = 0;
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/service-requests/123", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: {
      id: "123", request_reference: "DG-26000123", full_name: "مشتری نمونه", phone: "+989121234567",
      service_id: "10", service_title: "تعمیر کولر گازی", city: "ساری", area: "مرکز",
      address: null, description: null, preferred_contact_time: null, status: "new", created_at: "2026-12-29T08:30:00Z",
    } }) }),
  );
  await page.route("**/api/v1/admin/service-requests/123/history**", (route) => {
    historyAttempts += 1;
    const url = new URL(route.request().url());
    if (url.searchParams.get("page") === "2" && historyAttempts === 2) {
      return route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ success: false, message: "Older history unavailable" }) });
    }
    const pageNumber = Number(url.searchParams.get("page") || "1");
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({
      success: true,
      data: pageNumber === 1
        ? [{ id: "900", old_status: null, new_status: "new", actor_type: "system", actor_user_id: null, actor_label_snapshot: "سامانه", note: null, created_at: "2026-12-29T08:30:00Z" }]
        : [{ id: "899", old_status: "new", new_status: "reviewing", actor_type: "admin", actor_user_id: "1", actor_label_snapshot: "مدیر", note: null, created_at: "2026-12-28T08:30:00Z" }],
      meta: { pagination: { page: pageNumber, per_page: 20, total: 2, last_page: 2 } },
    }) });
  });

  await page.goto("/admin/requests/123");
  await expect(page.getByText("سامانه", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "نمایش رویدادهای قدیمی‌تر" }).click();
  await expect(page.locator('[role="alert"]').filter({ hasText: "Older history unavailable" })).toHaveCount(1);
  await expect(page.getByText("سامانه", { exact: true })).toBeVisible();
  await expect(page.getByText("مدیر", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "تلاش دوباره برای دریافت تاریخچه" }).click();
  await expect(page.getByText("مدیر", { exact: true })).toBeVisible();
  await expect(page.getByText("سامانه", { exact: true })).toBeVisible();
  expect(historyAttempts).toBe(3);
});

test("dashboard shows all five PRD KPIs with canonical request filters and detail links", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/dashboard", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: {
          summary: { total_requests: 12, new_requests: 3, reviewing_requests: 2, in_progress_requests: 4, completed_requests: 3 },
          recent_requests: [{
            id: "123",
            request_reference: "DG-2026-00123",
            full_name: "کاربر آزمایشی",
            service_title: "سرویس سامانه سرمایش",
            status: "reviewing",
            created_at: "2026-12-30T08:30:00Z",
          }],
          generated_at: "2026-12-30T09:00:00Z",
        },
      }),
    }),
  );

  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: "داشبورد" })).toBeVisible();
  await expect(page.getByRole("link", { name: /کل درخواست‌ها/ })).toHaveAttribute("href", "/admin/requests");
  await expect(page.getByRole("link", { name: /جدید/ })).toHaveAttribute("href", "/admin/requests?status=new");
  await expect(page.getByRole("link", { name: /در حال بررسی/ })).toHaveAttribute("href", "/admin/requests?status=reviewing");
  await expect(page.getByRole("link", { name: /در حال انجام/ })).toHaveAttribute("href", "/admin/requests?status=in_progress");
  await expect(page.getByRole("link", { name: /تکمیل‌شده/ })).toHaveAttribute("href", "/admin/requests?status=completed");
  await expect(page.getByRole("link", { name: "مشاهده جزئیات درخواست DG-2026-00123" })).toHaveAttribute("href", "/admin/requests/123");
  await expect(page.locator(".admin-dashboard-desktop .admin-badge", { hasText: "در حال بررسی" })).toBeVisible();
});

test("dashboard preserves real zero counts and shows a useful empty state on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/dashboard", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: {
          summary: { total_requests: 0, new_requests: 0, reviewing_requests: 0, in_progress_requests: 0, completed_requests: 0 },
          recent_requests: [],
          generated_at: "2026-12-30T09:00:00Z",
        },
      }),
    }),
  );

  await page.goto("/admin");
  await expect(page.getByRole("link", { name: /کل درخواست‌ها: ۰/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /جدید: ۰/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /در حال بررسی: ۰/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /در حال انجام: ۰/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /تکمیل‌شده: ۰/ })).toBeVisible();
  await expect(page.getByText("هنوز درخواستی ثبت نشده است.")).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
});

test("dashboard exposes a retry action after an API failure and recovers", async ({ page }) => {
  let attempts = 0;
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/dashboard", (route) => {
    attempts += 1;
    if (attempts === 1) {
      return route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ success: false, message: "Temporarily unavailable." }) });
    }
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: {
          summary: { total_requests: 1, new_requests: 1, reviewing_requests: 0, in_progress_requests: 0, completed_requests: 0 },
          recent_requests: [],
          generated_at: "2026-12-30T09:00:00Z",
        },
      }),
    });
  });

  await page.goto("/admin");
  await expect(page.locator(".admin-dashboard-error[role='alert']")).toBeVisible();
  await page.getByRole("button", { name: "تلاش دوباره" }).click();
  await expect(page.getByRole("link", { name: /کل درخواست‌ها/ })).toBeVisible();
  expect(attempts).toBe(2);
});


test("dashboard uses stacked request cards on narrow mobile screens", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/dashboard", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: {
          summary: { total_requests: 1, new_requests: 0, reviewing_requests: 0, in_progress_requests: 1, completed_requests: 0 },
          recent_requests: [{
            id: "987",
            request_reference: "DG-2026-00987",
            full_name: "نام طولانی کاربر آزمایشی برای بررسی شکست متن در موبایل",
            service_title: "خدمت نمونه",
            status: "unrecognized-status",
            created_at: "2026-12-30T08:30:00Z",
          }],
          generated_at: "2026-12-30T09:00:00Z",
        },
      }),
    }),
  );

  await page.goto("/admin");
  await expect(page.locator(".admin-dashboard-mobile")).toBeVisible();
  await expect(page.locator(".admin-dashboard-desktop")).toBeHidden();
  await expect(page.locator(".admin-dashboard-mobile").getByText("وضعیت نامشخص")).toBeVisible();
  await expect(page.getByRole("link", { name: "مشاهده جزئیات درخواست DG-2026-00987" })).toHaveAttribute("href", "/admin/requests/987");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
});


test("dashboard distinguishes no requests from an empty recent-request result", async ({ page }) => {
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/dashboard", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: {
          summary: { total_requests: 8, new_requests: 1, reviewing_requests: 2, in_progress_requests: 3, completed_requests: 2 },
          recent_requests: [],
          generated_at: "2026-12-30T09:00:00Z",
        },
      }),
    }),
  );

  await page.goto("/admin");
  await expect(page.getByText("در حال حاضر درخواست اخیری برای نمایش در دسترس نیست.")).toBeVisible();
  await expect(page.getByText("هنوز درخواستی ثبت نشده است.")).toHaveCount(0);
});

test("admin request list ignores stale responses when filters change during an in-flight request", async ({ page }) => {
  let releaseInitial;
  let initialStarted;
  let filteredStarted;
  const initialGate = new Promise((resolve) => { releaseInitial = resolve; });
  const initialRequestStarted = new Promise((resolve) => { initialStarted = resolve; });
  const filteredRequestStarted = new Promise((resolve) => { filteredStarted = resolve; });

  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/services?per_page=100", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: [] }) }),
  );
  await page.route("**/api/v1/admin/service-requests?*", async (route) => {
    const url = new URL(route.request().url());
    if (url.searchParams.get("status") === "reviewing") {
      filteredStarted();
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          success: true,
          data: [{ id: "newer", request_reference: "DG-NEW", full_name: "نتیجه جدید", phone: "09120000000", service_id: "10", service_title: "خدمت جدید", city: "ساری", area: "مرکز", status: "reviewing", created_at: "2027-01-01T08:00:00Z" }],
          meta: { pagination: { page: 1, per_page: 10, total: 1, last_page: 1 } },
        }),
      });
      return;
    }
    initialStarted();
    await initialGate;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: [{ id: "old", request_reference: "DG-OLD", full_name: "نتیجه قدیمی", phone: "09121111111", service_id: "11", service_title: "خدمت قدیمی", city: "ساری", area: "مرکز", status: "new", created_at: "2026-12-01T08:00:00Z" }],
        meta: { pagination: { page: 1, per_page: 10, total: 1, last_page: 1 } },
      }),
    });
  });

  await page.goto("/admin/requests");
  await initialRequestStarted;
  await page.evaluate(() => {
    window.history.replaceState(null, "", "/admin/requests?status=reviewing&page=1&per_page=10");
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
  await filteredRequestStarted;
  const desktopResults = page.locator(".admin-request-table");
  await expect(desktopResults.getByText("نتیجه جدید")).toBeVisible();
  releaseInitial();
  await expect(desktopResults.getByText("نتیجه جدید")).toBeVisible();
  await expect(desktopResults.getByText("نتیجه قدیمی")).toHaveCount(0);
});

test("admin dashboard rendered evidence covers mobile tablet and desktop breakpoints", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "Dashboard reference screenshots are captured once in Chromium.");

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
            total_requests: 18,
            new_requests: 4,
            reviewing_requests: 5,
            in_progress_requests: 6,
            completed_requests: 3,
          },
          recent_requests: [
            {
              id: "501",
              request_reference: "DG-2027-00501",
              full_name: "مشتری نمونه اول",
              service_title: "سرویس و تعمیر سیستم سرمایشی",
              status: "new",
              created_at: "2027-01-01T08:30:00Z",
            },
            {
              id: "502",
              request_reference: "DG-2027-00502",
              full_name: "مشتری نمونه دوم با نام طولانی برای بررسی شکست متن",
              service_title: "نگهداری دوره‌ای تجهیزات گرمایشی و تأسیسات ساختمان",
              status: "in_progress",
              created_at: "2027-01-01T09:15:00Z",
            },
            {
              id: "503",
              request_reference: "DG-2027-00503",
              full_name: "مشتری نمونه سوم",
              service_title: "بررسی و سرویس پکیج",
              status: "completed",
              created_at: "2027-01-01T10:00:00Z",
            },
          ],
          generated_at: "2027-01-01T10:15:00Z",
        },
      }),
    }),
  );

  await mkdir("test-results/screenshots/admin-dashboard", { recursive: true });

  const viewports = [
    { name: "mobile-360", width: 360, height: 800 },
    { name: "tablet-768", width: 768, height: 1024 },
    { name: "desktop-1440", width: 1440, height: 1000 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "داشبورد" })).toBeVisible();
    await expect(page.locator(".admin-dashboard-grid")).toBeVisible();
    await expect(page.locator(".admin-dashboard-recent")).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    expect(dimensions.document, "Dashboard document overflow at " + viewport.name).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.body, "Dashboard body overflow at " + viewport.name).toBeLessThanOrEqual(dimensions.viewport);

    await page.screenshot({
      path: "test-results/screenshots/admin-dashboard/" + viewport.name + ".png",
      fullPage: true,
    });
  }
});

