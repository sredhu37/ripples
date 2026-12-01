import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #467: the supply and demand toy. A high price leaves fish, a low price leaves buyers
// without fish, and the widget question never locks after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

async function setPrice(page: Page, value: number) {
  await page.locator("input[type=range]").evaluate((el: HTMLInputElement, v) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    set.call(el, String(v));
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
}

test("supply and demand toy: price shows leftovers or shortage, widget can be retried", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["supplydemand"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const status = page.locator(".supplydemand-status");
  for (let i = 0; i < 40 && (await status.count()) === 0; i += 1) await next.click();

  await setPrice(page, 8);
  await expect(status).toHaveText("Fish left over");
  await setPrice(page, 1);
  await expect(status).toHaveText("Not enough fish");
  await setPrice(page, 4);
  await expect(status).toHaveText("Perfect match");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await setPrice(page, 3);
  await check.click();
  await expect(next).toBeVisible();
});
