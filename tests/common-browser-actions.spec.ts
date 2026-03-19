import { test, expect } from "@playwright/test";

test(
  "selectors practice - basic interactions",
  { tag: ["@smoke"] },
  async ({ page }) => {
    // navigate to the new website
    await page.goto("https://selectors-practice.onrender.com/");

    // wait for main heading to be visible
    await page.waitForSelector("h2[title='login-form']");

    // Assertion - verify page title text
    const heading = await page.textContent("h2[title='login-form']");
    expect(heading).toEqual("Login Form");

    // fill input using ID selector
    await page.fill("#username", "Alexa");

    // fill email field using placeholder selector
    await page.fill("input[placeholder='Password']", "john@example.com");

    // click button using xpath attribute and text selector
    await page.click('//button[@type="submit"][text()="Login"]');

    // ⏳ Wait for success message
    await page.waitForSelector("#loginMessage");

    const successMessage = await page.textContent("#loginMessage");

    // ✅ Assertion – Verify success message contains username
    expect(successMessage).toContain("Alexa");
  },
);
