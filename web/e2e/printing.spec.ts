import { expect, test } from "@playwright/test";
import { LABEL, fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test("printing: toy shows price effects and keeps questions usable", async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 1194, height: 834 });
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["printing"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: LABEL.next.en, exact: true });
  const toy = page.locator(".lesson-body .stage-wrap").first();
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();

  const say = page.locator(".pr-say");
  await page.getByRole("button", { name: "Print 10 new coins" }).click();
  await page.getByRole("button", { name: "Print 10 new coins" }).click();
  await expect(say).toContainText("Prices go up");
  await page.getByRole("button", { name: "Bea bakes 5 more loaves" }).click();
  await page.getByRole("button", { name: "Bea bakes 5 more loaves" }).click();
  await expect(say).toContainText("price stays at 2 coins");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  const choices = page.locator(".lesson-body .choice");
  await expect(choices).toHaveCount(3);
  await choices.nth(0).click();
  await expect(choices.nth(1)).toBeEnabled();
  await choices.nth(1).click();
  await next.click();

  await page.getByRole("button", { name: "Check", exact: true }).click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.getByRole("button", { name: "Print 10 new coins" }).click();
  await page.getByRole("button", { name: "Print 10 new coins" }).click();
  await page.getByRole("button", { name: "Bea bakes 5 more loaves" }).click();
  await page.getByRole("button", { name: "Bea bakes 5 more loaves" }).click();
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await expect(next).toBeVisible();
});
