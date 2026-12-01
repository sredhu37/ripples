import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #481: the coat desk toy. The child sends eight coats to two villages, asks what they
// need, and the widget question never locks after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("communism toy: ask the villages first, widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["communism"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".communism-toy");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();

  const slider = toy.locator("input[type=range]");
  const villages = toy.locator(".communism-village");
  await expect(villages.nth(0)).toContainText("The desk cannot see");
  await page.getByRole("button", { name: "Ask the villages" }).click();
  await expect(villages.nth(0)).toContainText("cold, short by 2");
  await expect(villages.nth(1)).toContainText("left over: 2");
  await slider.fill("6");
  await expect(villages.nth(0)).toContainText("just right");
  await expect(villages.nth(1)).toContainText("just right");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(0).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.getByRole("button", { name: "Ask the villages" }).click();
  await toy.locator("input[type=range]").fill("6");
  await check.click();
  await expect(next).toBeVisible();
});
