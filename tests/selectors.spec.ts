import { test, expect } from "@playwright/test";

test("Selectors Demo", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  // using any object property
  await page.click("id=user-name");
  await page.locator("id=user-name").fill("standard_user");
  // await page.locator("[id='user-name']").fill("Eric");
  // using CSS selector
  // await page.locator("#login-button").click();

  // using XPath
  //*[@id="user-name"]
  //*[@id="login-button"]
  //*[@id="user-name"]
  // await page.locator("xpath=//*[@id='user-name']").fill("Eric");
  // await page.locator("//*[@id='user-name']").fill("Eric2");
  await page.locator("//*[@id='password']").fill("secret_sauce");

  await page.pause();

  // using Text
  // await page.click("id=password");
  // await page.click("id=login-button");

  // using Text
  //await page.locator("text=password").click();
  // await page.locator("input:has-text('LOGIN')").click();

  await page.locator("text=Login").click();
  // await page.locator("has-text('LOGIN')").click();

  // verify logged in
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

  // open burger menu
  await page.locator("#react-burger-menu-btn").click();

  // wait until logout link is visible (menu animation)
  await page.waitForSelector("#logout_sidebar_link", { state: "visible" });

  // click logout
  await page.click("#logout_sidebar_link");

  // verify you're back on login page
  await expect(page).toHaveURL("https://www.saucedemo1.com");
  await expect(page.locator("#login-button")).toBeVisible();
});
