import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #473: the contracts toy. The weather sets the market price, the promise fixes it at four
// coins, and the widget question never locks after a wrong check.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

async function openToy(page: Page) {
  await fakeFamily(page, {
    kids: [{ lang: "en", badges: ["derivatives"], muted: true }],
  });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".derivatives-wrap").first();
  for (let i = 0; i < 80 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();
}

test("derivatives toy: weather moves the price, the promise holds it at four", async ({ page }) => {
  await openToy(page);
  const results = page.locator(".derivatives-result");
  await expect(results.nth(0)).toHaveText("Maya keeps 1 coin per sack");
  await page.getByRole("button", { name: "Drought" }).click();
  await expect(results.nth(0)).toHaveText("Maya keeps 5 coins per sack");
  await expect(results.nth(1)).toHaveText("Bea pays 8 coins per sack");
  await page.getByRole("button", { name: "Big harvest" }).click();
  await expect(results.nth(0)).toHaveText("Maya loses 2 coins per sack");
  await expect(results.nth(1)).toHaveText("Bea pays 1 coin per sack");
  await page.getByRole("button", { name: "Make the promise" }).click();
  await expect(results.nth(0)).toHaveText("Maya keeps 1 coin per sack");
  await expect(results.nth(1)).toHaveText("Bea pays 4 coins per sack");
});

test("derivatives widget question can be retried after a wrong check", async ({ page }) => {
  await openToy(page);
  await page.getByRole("button", { name: "Drought" }).click();
  await page.getByRole("button", { name: "Make the promise" }).click();
  await page.getByRole("button", { name: "Promise: four coins" }).click();
  await page.getByRole("button", { name: "Big harvest" }).click();
  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  const next = page.getByRole("button", { name: "Next", exact: true });
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(check).toBeVisible();
  await page.getByRole("button", { name: "Make the promise" }).click();
  await check.click();
  await expect(next).toBeVisible();
});
