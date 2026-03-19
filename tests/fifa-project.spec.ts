// Tutorials from https://www.youtube.com/watch?v=Ov9e_F8I5zc&t=3633s

import { test, expect } from "@playwright/test";

// test block
// test("Open home page and verify title", { tag: "@smoke" }, async ({ page }) => {
//   // go to website
//   await page.goto("https://www.fifa.com/");

//   // assertions
//   await expect(page).toHaveTitle("FIFA | The Home of Football");
// });

// new test block
// test("Verify logo is visible and has correct attributes", async ({ page }) => {
//   await page.goto("https://www.fifa.com/en/home");

//   const logoImg = page.locator("a[href='/en/home'] img");

//   await expect(logoImg).toBeVisible();
//   await expect(logoImg).toHaveAttribute("alt", "FIFA");
//   await expect(logoImg).toHaveAttribute("title", "FIFA");
// });

// new test block
// test("Menu Links", async ({ page }) => {
//   const expectedLinks: string[] = [];

//   await page.goto("https://www.fifa.com/en/home");

//   const navLinks = page.locator("#mainLinksID");

//   await page.waitForTimeout(3000);

//   expect(navLinks.allInnerTexts()).toEqual(expectedLinks);
// });
