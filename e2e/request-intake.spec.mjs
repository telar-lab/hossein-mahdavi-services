import { test, expect } from "@playwright/test";

test("feature-gated public intake loads approved services and submits an idempotent request", async ({ page }) => {
  let submittedPayload = null;
  let idempotencyKey = null;

  await page.route("**/api/v1/services?per_page=100", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: [{ id: 7, title: "سرویس و تعمیر سیستم سرمایش", slug: "cooling-service" }],
      }),
    }),
  );
  await page.route("**/api/v1/service-requests", async (route) => {
    submittedPayload = route.request().postDataJSON();
    idempotencyKey = route.request().headers()["idempotency-key"];
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        message: "Your request has been received.",
        data: { request_reference: "DG-7K2M9P4Q8R6T3V5W", status: "new", created_at: "2026-12-29T07:00:00Z" },
      }),
    });
  });

  await page.goto("/request-service");
  await expect(page.getByRole("heading", { name: "فرم درخواست خدمات" })).toBeVisible();
  await page.getByLabel("نام و نام خانوادگی").fill("کاربر آزمایشی");
  await page.getByLabel("شماره تماس").fill("09123456789");
  await page.getByLabel("خدمت موردنیاز").selectOption("7");
  await page.getByLabel("شهر").fill("ساری");
  await page.getByLabel("محله یا منطقه").fill("مرکز");
  await page.getByLabel("زمان مناسب تماس (اختیاری)").selectOption("morning");
  await page.getByLabel("نشانی (اختیاری)").fill("خیابان نمونه");
  await page.getByLabel("شرح کوتاه درخواست (اختیاری)").fill("بررسی و سرویس دستگاه");
  await page.getByRole("button", { name: "ثبت درخواست" }).click();

  await expect(page.getByRole("status")).toContainText("DG-7K2M9P4Q8R6T3V5W");
  expect(idempotencyKey).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
  expect(submittedPayload).toMatchObject({
    full_name: "کاربر آزمایشی",
    phone: "09123456789",
    service_id: 7,
    city: "ساری",
    area: "مرکز",
    preferred_contact_time: "morning",
  });
  await expect(page.locator('input[type="file"]')).toHaveCount(0);
  await expect(page.getByRole("link", { name: /جست‌وجوی عمومی/ })).toHaveCount(0);
});
