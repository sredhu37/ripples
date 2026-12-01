import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("ww2 toy lifts the roof with three pillars and the widget can be retried", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["ww2"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".ww2-toy");
  for (let i = 0; i < 60 && (await toy.count()) === 0; i += 1) await next.click();

  const pillars = page.locator(".ww2-buttons button");
  await expect(pillars).toHaveCount(3);
  const ready = page.getByRole("button", { name: "I'm ready for questions" });
  await expect(ready).toBeDisabled();

  await pillars.nth(0).click();
  await pillars.nth(1).click();
  await expect(page.locator(".ww2-count")).toContainText("2 of 3");
  await expect(ready).toBeDisabled();
  await pillars.nth(2).click();
  await expect(page.locator(".ww2-count")).toContainText("3 of 3");
  await expect(page.locator(".ww2-status-done")).toContainText("Dignity is protected");
  await expect(ready).toBeEnabled();

  await ready.click();
  const choices = page.locator(".choices .choice");
  await choices.nth(0).click();
  await choices.nth(1).click();
  await next.click();
  await choices.nth(0).click();
  await choices.nth(1).click();
  await choices.nth(2).click();
  await next.click();

  // Widget question: a wrong check must never lock the pillars or the Check button.
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(check).toBeEnabled();
  await pillars.nth(1).click();
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await pillars.nth(1).click();
  await pillars.nth(0).click();
  await check.click();
  await expect(next).toBeVisible();
});
