// What are Assertions?
// Checks or Verification Statement
// Steps to check if actual = expected

import { test, expect } from "@playwright/test";

test("Assertions", { tag: "@assertions" }, async ({ page }) => {
  await page.goto("https://kitchen.applitools.com/");

  // Check element Present/Not present
  await expect(page.locator("text=The Kitchen")).toHaveCount(1);
  await expect(page.locator("text=The Kitchen")).toBeVisible();

  //  Check element Visible/Hidden
  await expect(page.locator("text=The Kitchen")).toBeVisible();
  await expect.soft(page.locator("text=The Kitchen")).toBeHidden();

  //  Check element  Enabled/Disabled
  await expect(page.locator("text=The Kitchen")).toBeEnabled();
  await expect(page.locator("text=The Kitchen")).toBeDisabled();

  // How to add Soft Assertions
  // do not terminate test execution
  // mark the test as failed
  await expect.soft(page.locator("text=The Kitchen")).toHaveText("XYZ");

  // Check element Text matches value or not
  await expect(page.locator("text=The Kitchen")).toHaveText("The Kitchen");
  await expect(page.locator("text=The Kitchen")).not.toHaveText("ABCD");

  // *Assert Element attribute
  await expect(page.locator("selector")).toHaveAttribute("class", /.*value/);
  await expect(page.locator).toHaveClass("selected row");

  // *Screenshot Moment

  // Check Url of the page
  await expect(page).toHaveURL(/kitchen.applitools.com/);

  // Check Title of the page
  await expect(page).toHaveTitle(/.*Kitchen/);

  // Check Page matches screenshot Visual Validation
  await expect(page).toHaveScreenshot();
});
