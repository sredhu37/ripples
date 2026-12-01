import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #475: the rules toy. Too few rules crash the carts, too many jam the road, a few clear
// rules work. The widget question can be retried after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

async function setRules(page: Page, value: number) {
  await page.locator("input[type=range]").evaluate((el: HTMLInputElement, v) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    set.call(el, String(v));
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
}

test("why government toy: rules from none to everything, widget can be retried", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["whygovernment"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const status = page.locator(".wg-status");
  for (let i = 0; i < 40 && (await status.count()) === 0; i += 1) await next.click();

  await expect(status).toContainText("No rules");
  await setRules(page, 4);
  await expect(status).toContainText("jammed");
  await setRules(page, 2);
  await expect(status).toContainText("carts roll and the well is clean");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await setRules(page, 2);
  await check.click();
  await expect(next).toBeVisible();
});
