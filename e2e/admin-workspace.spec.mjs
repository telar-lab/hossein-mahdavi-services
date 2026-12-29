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
