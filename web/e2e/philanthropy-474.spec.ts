import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #474: the foundation toy. Giving coins empties the tree, cutting the tree stops giving,
// and the widget question can be retried after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("philanthropy toy: give coins, cut the tree, retry the widget", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["philanthropy"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const give = page.getByRole("button", { name: "Give 10 coins" });
  for (let i = 0; i < 40 && (await give.count()) === 0; i += 1) await next.click();

  const left = page.locator(".ph-left strong");
  await expect(left).toHaveText("40");
  await give.nth(0).click();
  await give.nth(1).click();
  await expect(left).toHaveText("20");
  await page.getByRole("button", { name: "Spend the whole tree" }).click();
  await expect(give.first()).toBeDisabled();
  await page.getByRole("button", { name: "Plant the tree again" }).click();
  await expect(give.first()).toBeEnabled();
  await give.nth(2).click();
  await give.nth(2).click();
  await expect(left).toHaveText("0");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await give.nth(2).click();
  await give.nth(2).click();
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.getByRole("button", { name: "Start again" }).click();
  await give.nth(0).click();
  await give.nth(0).click();
  await give.nth(1).click();
  await give.nth(1).click();
  await check.click();
  await expect(next).toBeVisible();
});
