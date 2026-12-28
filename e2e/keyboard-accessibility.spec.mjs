import { test, expect } from "@playwright/test";

test("keyboard users can reveal and activate the skip-to-content link", async ({ page }) => {
  await page.goto("/");
  const skipLink = page.locator(".skip-link");

  await expect(skipLink).toHaveAttribute("href", "#main-content");
  const initialTransform = await skipLink.evaluate((element) => getComputedStyle(element).transform);
  expect(initialTransform).not.toBe("none");

  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();

  // Assert the keyboard-accessible outcome, not a browser-specific transform serialization.
  await expect(skipLink).toBeInViewport({ ratio: 1 });
  const focusedStyle = await skipLink.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
      outlineColor: style.outlineColor,
    };
  });

  expect(focusedStyle.outlineStyle).toBe("solid");
  expect(Number.parseFloat(focusedStyle.outlineWidth)).toBeGreaterThanOrEqual(3);
  expect(focusedStyle.outlineColor).not.toBe("rgba(0, 0, 0, 0)");

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator("#main-content")).toBeVisible();
});

test("keyboard focus indicators remain visible on primary links and controls", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab"); // Skip link
  await page.keyboard.press("Enter"); // Move to main content
  await page.keyboard.press("Tab");

  const focused = page.locator(":focus");
  await expect(focused).toHaveCount(1);
  const indicator = await focused.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
      outlineColor: style.outlineColor,
    };
  });

  expect(indicator.outlineStyle).toBe("solid");
  expect(Number.parseFloat(indicator.outlineWidth)).toBeGreaterThanOrEqual(3);
  expect(indicator.outlineColor).not.toBe("rgba(0, 0, 0, 0)");
});

test("reduced-motion preference disables smooth scrolling and long transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const motion = await page.evaluate(() => ({
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    buttonTransitionDuration: getComputedStyle(document.querySelector(".button")).transitionDuration,
  }));

  expect(motion.scrollBehavior).toBe("auto");
  const durations = motion.buttonTransitionDuration.split(",").map((value) => Number.parseFloat(value));
  expect(durations.every((duration) => duration <= 0.01)).toBeTruthy();
});
