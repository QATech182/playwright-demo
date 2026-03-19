import { test, expect } from "@playwright/test";

test(
  "Demo Login Test 1",
  {
    tag: "@smoke",
  },
  async ({ page }) => {
    await page.goto("https://demo.applitools.com");
    await page.pause();
  },
);
