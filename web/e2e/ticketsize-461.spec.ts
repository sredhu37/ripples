import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #461: the price toy. A higher price needs fewer buyers for the same coins, and the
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
  "profit",
  "sales",
];

async function setPrice(page: import("@playwright/test").Page, value: number) {
  await page.locator("input[type=range]").evaluate((el: HTMLInputElement, v) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    set.call(el, String(v));
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
}

test("price toy: high price needs one buyer, low price needs many, widget can be retried", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: BEFORE, muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page, "Small and big prices");
  const next = page.getByRole("button", { name: "Next", exact: true });
  const higher = page.getByRole("button", { name: "Higher price" });
  const lower = page.getByRole("button", { name: "Lower price" });
  for (let i = 0; i < 40 && (await higher.count()) === 0; i += 1) await next.click();

  const sum = page.locator(".ticketsize-sum");
  while (await higher.isEnabled()) await higher.click();
  await expect(sum).toHaveText("24 × 1 = 24");
  while (await lower.isEnabled()) await lower.click();
  await expect(sum).toHaveText("1 × 24 = 24");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").first().click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await setPrice(page, 6);
  await check.click();
  await expect(next).toBeVisible();
});
