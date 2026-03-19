import { test } from "@playwright/test";

test("getByLabel()", async ({ page }) => {
  await page.goto("https://selectors-practice.onrender.com/");
  await page.pause();

  await page.getByLabel("Email").fill("test@gmail.com");
  await page.getByLabel("Password").fill("password123");
  await page.getByRole("button", { name: "Submit Form" }).click();
});
