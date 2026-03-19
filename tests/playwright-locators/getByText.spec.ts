import { expect, test } from "@playwright/test";

test("getByText()", async ({ page }) => {
  await page.goto("https://selectors-practice.onrender.com/");
  await page.pause();

  const text = await page
    .getByText("This is a sample text for Playwright assertions.")
    .isVisible();

  // Verify that text has a truthy value - correct data type and format

  // If text is truthy → test passes
  // If text is falsy → test fails

  /*
    Truthy in Javascript

    "hello"
    "Login"
    123
    []
    {}
    true

    Falsy in Javascript

    false
    0
    ""
    null
    undefined
    NaN

  */

  expect(text).toBeTruthy();
});
