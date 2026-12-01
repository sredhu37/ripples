import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #483: the Mughals council table toy. Seating all four scholars and choosing to listen
// fills the harmony meter, and the widget question can be retried after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("mughals toy: council table builds harmony, widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["mughals"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const table = page.locator(".mughals-wrap");
  for (let i = 0; i < 40 && (await table.count()) === 0; i += 1) await next.click();

  const seats = page.getByRole("group", { name: "Who sits at the table" }).getByRole("button");
  const fill = page.locator(".mughals-fill").first();
  const status = page.locator(".mughals-message");
  for (let i = 0; i < 4; i += 1) await seats.nth(i).click();
  await expect(status).toContainText("Harmony grows");
  await expect(fill).toHaveCSS("width", /^\d/);

  await page.getByRole("button", { name: "Rule by Command Only" }).click();
  await expect(status).toContainText("stay silent");
  await page.getByRole("button", { name: "Listen and Learn Together" }).click();

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  for (const name of ["Philosophy", "Farming", "Trade"]) {
    await page.getByRole("button", { name, exact: true }).click();
  }
  await page.getByRole("button", { name: "Listen and Learn Together" }).click();
  await check.click();
  await expect(next).toBeVisible();
});
