import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #472: the boat toy. The slider splits the coins (Bea first, Finn the rest), and the
// widget question never locks after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("stocksvsbonds toy: slider pays Bea first, widget can be retried", async ({ page }) => {
  await fakeFamily(page, {
    kids: [{ lang: "en", badges: ["stocksvsbonds"], muted: true }],
  });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const slider = page.locator(".svb-toy input[type=range]");
  for (let i = 0; i < 40 && (await slider.count()) === 0; i += 1) await next.click();

  const status = page.locator(".svb-status");
  await slider.fill("30");
  await expect(status).toContainText("Finn gets all the coins that are left");
  await expect(page.locator(".svb-scene")).toContainText("Finn 18");
  await expect(page.locator(".svb-scene")).toContainText("Bea 12");
  await slider.fill("5");
  await expect(status).toContainText("Bea is paid first");
  await expect(page.locator(".svb-scene")).toContainText("Finn 0");
  await expect(page.locator(".svb-scene")).toContainText("Bea 5");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();

  const check = page.getByRole("button", { name: "Check", exact: true });
  await page.getByRole("button", { name: "Give a coin to Finn" }).click();
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.getByRole("button", { name: "Start again" }).click();
  for (let i = 0; i < 8; i += 1)
    await page.getByRole("button", { name: "Give a coin to Bea" }).click();
  await expect(page.getByRole("button", { name: "Give a coin to Bea" })).toBeDisabled();
  await check.click();
  await expect(next).toBeVisible();
});
