import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("independence toy fills thread spools and the widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["independence"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".independence-toy");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();

  const turn = page.getByRole("button", { name: "Turn the wheel", exact: true });
  await turn.click();
  await turn.click();
  await turn.click();
  await expect(turn).toBeDisabled();
  await expect(page.locator(".independence-status-ready")).toContainText("All three spools");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  const choices = page.locator(".choices .choice");
  await choices.nth(0).click();
  await next.click();
  await choices.nth(2).click();
  await next.click();

  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".independence-feedback")).toContainText("Keep turning");
  await expect(turn).toBeEnabled();
  await turn.click();
  await turn.click();
  await turn.click();
  await check.click();
  await expect(next).toBeVisible();
});
