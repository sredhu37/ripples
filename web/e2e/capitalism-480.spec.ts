import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #480: the capitalism toy. The slider adds recipes, the rules button changes the river and
// the helper's pay, and the widget question never locks after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

async function setRecipes(page: Page, value: number) {
  await page.locator("input[type=range]").evaluate((el: HTMLInputElement, v) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    set.call(el, String(v));
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
}

test("capitalism toy: recipes and fair rules change the town, widget can be retried", async ({
  page,
}) => {
  await fakeFamily(page, {
    kids: [{ lang: "en", badges: ["capitalism"], muted: true }],
  });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const status = page.locator(".cap-status");
  for (let i = 0; i < 40 && (await status.count()) === 0; i += 1) await next.click();

  await expect(status).toHaveText("Recipes: 2. Helper pay: 1 coin. River: dirty.");
  await setRecipes(page, 4);
  await expect(status).toHaveText("Recipes: 4. Helper pay: 1 coin. River: dirty.");
  await page.locator(".cap-controls .btn").click();
  await expect(status).toHaveText("Recipes: 4. Helper pay: 3 coins. River: clean.");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await setRecipes(page, 4);
  await page.locator(".cap-controls .btn").click();
  await check.click();
  await expect(next).toBeVisible();
});
