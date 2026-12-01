import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #479: the cracked pipe toy. Sam speaking up keeps the cellars dry, and the widget
// question never locks after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

async function setDays(page: Page, value: number) {
  await page.locator("input[type=range]").evaluate((el: HTMLInputElement, v) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    set.call(el, String(v));
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
}

test("dictatorship toy: silence floods the cellars, speaking up keeps them dry", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["dictatorship"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const readout = page.locator(".dict-readout");
  for (let i = 0; i < 40 && (await readout.count()) === 0; i += 1) await next.click();

  const buttons = page.locator(".dict-toggle .btn");
  await setDays(page, 5);
  await expect(readout).toHaveText("Water in the cellars: 75%");
  await buttons.nth(1).click();
  await expect(readout).toHaveText("Water in the cellars: 10%");
  await expect(page.locator(".dict-pipe")).toHaveText("Pipe: fixed");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(0).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.locator(".dict-toggle .btn").nth(1).click();
  await setDays(page, 6);
  await check.click();
  await expect(next).toBeVisible();
});
