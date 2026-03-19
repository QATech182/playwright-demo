// { } -> name exports and playwright can exports many things
import { test, expect } from "@playwright/test";

// test is the core Playwright test runner function
// test is used to define test cases
test("homepage loads", async ({ page }) => {
  await page.goto("https://selectors-practice.onrender.com/");

  await page.waitForSelector("h2[title='login-form']");

  const heading = await page.textContent("h2[title='login-form']");
  expect(heading).toEqual("Login Form");

  // await page.goto("https://www.google.com/");

  // expect is used to perform assertions and valide test results
  // await expect(page).toHaveTitle("Google");

  // 1. Generic Assertions (Like Jest)
  // expect(value).toBe()
  // expect(value).toEqual()
  // expect(value).toContain()
  // expect(value).toBeTruthy()
  // expect(value).toBeFalsy()
  // expect(value).toBeNull()
  // expect(value).toBeUndefined()
  // expect(value).toBeGreaterThan()
  // expect(value).toBeLessThan()
  // expect(value).toMatch()
  expect(2 + 2).toBe(4);
  expect("Aung").toContain("Au");

  // 2. Locator Assertions
  // await expect(locator).toBeVisible();
  // toBeVisible()
  // toBeHidden()
  // toBeEnabled()
  // toBeDisabled()
  // toBeEditable()
  // toBeChecked()
  // toHaveText()
  // toContainText()
  // toHaveValue()
  // toHaveAttribute()
  // toHaveClass()
  // toHaveCount()
  // toHaveCSS()
  // toHaveJSProperty()
  // await expect(page.getByText("Login")).toBeVisible();
  // await expect(page.locator("#email")).toHaveValue("test@gmail.com");
  // 💡 These auto-wait until condition matches.

  // 3. Page Assertions
  // await expect(page).toHaveTitle();
  // await expect(page).toHaveURL();

  //4. API Response Assertions
  // await expect(response).toBeOK();
});
