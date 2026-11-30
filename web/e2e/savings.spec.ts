import { expect, test } from "@playwright/test";
import { LABEL, fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// The savings toy and its questions: the plan reacts to the slider, the rain and the rainy-day
// jar, and a wrong answer never locks the choices.
test("savings: toy plan and questions", async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 1194, height: 834 });
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["savings"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: LABEL.next.en, exact: true });
  const toy = page.locator(".lesson-body .stage-wrap").first();
  for (let i = 0; i < 60 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();

  const say = page.locator(".sv-say");
  const slider = page.locator(".lesson-body input[type=range]").first();
  await slider.fill("3");
  await expect(say).toContainText("buys the bike in week 4");
  await slider.fill("2");
  await expect(say).toContainText("buys the bike in week 6");

  await slider.fill("3");
  await page.getByRole("button", { name: "Rain in week 4" }).click();
  await expect(say).toContainText("bike piggy bank pays 3 coins");
  await page.getByRole("button", { name: "Rainy-day jar" }).click();
  await expect(say).toContainText("rainy-day jar pays 3 coins");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();

  // Question 1: a wrong choice shows the hint and the choices stay usable.
  const choices = page.locator(".lesson-body .choice");
  await expect(choices).toHaveCount(3);
  await choices.nth(0).click();
  await expect(choices.nth(1)).toBeEnabled();
  await expect(choices.nth(2)).toBeEnabled();
  await choices.nth(2).click();
  await next.click();

  // Question 2 (widget): 2 coins is wrong, 3 coins is right.
  const widgetSlider = page.locator(".lesson-body input[type=range]").first();
  await widgetSlider.fill("2");
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(next).toHaveCount(0);
  await widgetSlider.fill("3");
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await expect(next).toBeVisible();
});
