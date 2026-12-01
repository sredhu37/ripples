import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #462: the market share toy. The buttons move shoppers between the stalls, and the
// widget question never locks after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("marketshare toy: buttons move shoppers, widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["marketshare"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const buttons = page.locator(".ms-buttons .btn");
  for (let i = 0; i < 40 && (await buttons.count()) === 0; i += 1) await next.click();

  const status = page.locator(".ms-status");
  await expect(status).toHaveText("Finn 5, Clara 5");
  await buttons.nth(0).click();
  await buttons.nth(0).click();
  await expect(status).toHaveText("Finn 7, Clara 3");
  await expect(page.locator(".ms-tag").first()).toHaveText("70%");
  for (let i = 0; i < 4; i += 1) await buttons.nth(1).click();
  await expect(status).toHaveText("Finn 3, Clara 7");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  for (let i = 0; i < 3; i += 1) await page.locator(".ms-buttons .btn").nth(1).click();
  await check.click();
  await expect(next).toBeVisible();
});
