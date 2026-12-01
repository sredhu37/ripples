import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #459: the profit toy. A low price shows a loss, a high price shows profit, and the
// widget question never locks after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

const BEFORE = [
  "money",
  "work",
  "savings",
  "business",
  "equity",
  "loans",
  "banks",
  "interest",
  "taxes",
  "inflation",
  "printing",
  "rates",
];

async function setPrice(page: import("@playwright/test").Page, value: number) {
  await page.locator("input[type=range]").evaluate((el: HTMLInputElement, v) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    set.call(el, String(v));
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
}

test("profit toy: low price loses, high price profits, widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: BEFORE, muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page, "Costs and profit");
  const next = page.getByRole("button", { name: "Next", exact: true });
  const bake = page.getByRole("button", { name: "Bake and sell" });
  for (let i = 0; i < 40 && (await bake.count()) === 0; i += 1) await next.click();

  await setPrice(page, 1);
  await bake.click();
  await expect(page.locator(".profit-result")).toContainText("Loss: -2");
  await setPrice(page, 5);
  await bake.click();
  await expect(page.locator(".profit-result")).toContainText("Profit: +2");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").first().click();
  await next.click();
  await page.locator(".choices .choice").first().click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await setPrice(page, 5);
  await check.click();
  await expect(next).toBeVisible();
});
