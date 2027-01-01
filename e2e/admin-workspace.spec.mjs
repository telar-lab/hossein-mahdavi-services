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

test("article publication requires a revision-bound technical decision and separate editorial approval", async ({ page }) => {
  let article = {
    id: "10",
    title: "مقاله فنی نمونه",
    slug: "technical-article",
    summary: "خلاصه",
    content: "<p>متن فنی</p>",
    status: "draft",
    published_at: null,
    technical_review: {
      status: "draft",
      current_approval: false,
      editorial_approved_at: null,
      editorial_approved_by_user_id: null,
    },
  };
  let history = [];
  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: adminIdentity }) }),
  );
  await page.route("**/api/v1/admin/articles?per_page=50", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: [article] }) }),
  );
  await page.route("**/api/v1/admin/articles/10", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: article }) }),
  );
  await page.route("**/api/v1/admin/articles/10/submit-for-technical-review", async (route) => {
    article = { ...article, status: "pending_technical_review", technical_review: { ...article.technical_review, status: "pending_technical_review" } };
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: article }) });
  });
  await page.route("**/api/v1/admin/articles/10/technical-reviews", async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: history }) });
      return;
    }
    history = [{
      id: "55",
      reviewer: { id: "2", name: "بازبین فنی" },
      qualification_snapshot: "کارشناس تأسیسات",
      qualification_evidence_reference: "evidence:55",
      qualification_policy_version: "article-review-v1",
      owner_approval_reference: "owner-approval:55",
      eligibility_approved_by_user_id: "1",
      content_revision: "a".repeat(64),
      outcome: "approved",
      decision_notes: "ادعاهای فنی و شواهد پشتیبان بررسی شدند.",
      decided_at: "2027-01-01T10:00:00Z",
      revoked_at: null,
      is_current: true,
    }];
    article = { ...article, status: "approved_for_publication", technical_review: { ...article.technical_review, status: "approved_for_publication", current_approval: true } };
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: article }) });
  });
  await page.route("**/api/v1/admin/articles/10/editorial-approval", async (route) => {
    article = { ...article, technical_review: { ...article.technical_review, editorial_approved_at: "2027-01-01T11:00:00Z", editorial_approved_by_user_id: "1" } };
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: article }) });
  });
  await page.route("**/api/v1/admin/articles/10/publish", async (route) => {
    article = { ...article, status: "published", published_at: "2027-01-01T12:00:00Z" };
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, data: { id: article.id, status: article.status, published_at: article.published_at } }) });
  });

  await page.goto("/admin/articles");
  await page.getByRole("button", { name: "ارسال برای بازبینی فنی" }).click();
  await expect(page.getByText("در انتظار بازبینی فنی").first()).toBeVisible();
  await page.getByRole("button", { name: "ثبت بازبینی فنی" }).click();
  await page.getByLabel("دلایل و شواهد تصمیم (حداقل ۱۰ نویسه)").fill("ادعاهای فنی و شواهد پشتیبان بررسی شدند.");
  await page.getByRole("button", { name: "ثبت تصمیم فنی" }).click();
  await expect(page.getByText("آماده تأیید تحریریه").first()).toBeVisible();
  await expect(page.getByText(/مرجع تأیید مالک/)).toBeVisible();
  await page.getByRole("button", { name: "تأیید تحریریه" }).click();
  await page.getByRole("button", { name: "انتشار" }).click();
  await expect(page.getByRole("row", { name: /مقاله فنی نمونه/ })).toContainText("منتشرشده");
});
