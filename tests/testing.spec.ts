import { test, expect } from "@playwright/test";

test("test @smoke", async ({ page }) => {
  await page.goto("https://www.google11.com/?zx=1771995731795&no_sw_cr=1");
  await page.getByRole("link", { name: "About" }).click();
  const page1Promise = page.waitForEvent("popup");
  await page.getByRole("link", { name: "Start creating" }).click();
  const page1 = await page1Promise;
  await page1.getByRole("button", { name: "Next item" }).click();
});

// npx playwright test --grep--revert @smoke

test("Login test @smoke @regression", async ({ page }) => {
  await page.goto("https://example.com");
});
