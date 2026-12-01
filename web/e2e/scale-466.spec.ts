import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #466: the scale toy. A big leather order drops the price per sheet, both boot orders
// show who makes them, and the widget question can be retried after a wrong answer.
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
  "profit",
  "sales",
  "ticketsize",
  "marketshare",
  "competition",
  "marketing",
  "hiring",
];

async function setSheets(page: Page, value: number) {
  await page.locator("input[type=range]").evaluate((el: HTMLInputElement, v) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    set.call(el, String(v));
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
}

test("scale toy: bulk price drops, orders route, widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: BEFORE, muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page, "Big and small business");
  const next = page.getByRole("button", { name: "Next", exact: true });
  const plain = page.getByRole("button", { name: "Maya: 40 plain boots" });
  for (let i = 0; i < 40 && (await plain.count()) === 0; i += 1) await next.click();

  const stage = page.getByRole("group", { name: "Leather order" });
  await expect(stage).toContainText("2");
  await setSheets(page, 20);
  await expect(stage).toContainText("Total: 20 coins");
  await setSheets(page, 5);
  await expect(stage).toContainText("Total: 10 coins");

  await plain.click();
  await expect(page.locator(".scale-verdict")).toContainText("The factory is faster");
  await page.getByRole("button", { name: "Moss: one special pair" }).click();
  await expect(page.locator(".scale-verdict")).toContainText("Only Sam");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await page.getByRole("button", { name: "The factory", exact: true }).click();
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.getByRole("button", { name: "Sam's workshop" }).click();
  await check.click();
  await expect(next).toBeVisible();
});
