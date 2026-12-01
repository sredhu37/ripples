import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test.use({ launchOptions: { slowMo: 0 }, video: "off" });

async function setRange(page: Page, index: number, value: number) {
  await page
    .locator("input[type=range]")
    .nth(index)
    .evaluate((el: HTMLInputElement, next) => {
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
      set.call(el, String(next));
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }, value);
}

test("scarcity prices toy changes pay and lets the widget retry", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["scarcity_prices"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".scp-toy");
  for (let i = 0; i < 48 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();

  await setRange(page, 0, 1);
  await setRange(page, 1, 4);
  await expect(page.locator(".scp-status")).toHaveText("Pay a week: 16 coins");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(0).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();

  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(check).toBeVisible();

  await setRange(page, 0, 1);
  await setRange(page, 1, 4);
  await check.click();
  await expect(next).toBeVisible();
});
