import { expect, test, type Page } from "@playwright/test";
import { CURRICULUM_ORDER } from "../src/lessons";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

async function finishPilot(page: Page) {
  const next = page.getByRole("button", { name: "Next", exact: true });
  const ready = page.getByRole("button", { name: "I'm ready for questions" });
  for (let i = 0; i < 60 && !(await ready.isVisible()); i++) await next.click();
  await expect(ready).toBeDisabled();
  await page.getByRole("button", { name: "Fewer", exact: true }).first().click();
  await ready.click();
  for (let q = 0; q < 2; q++) {
    await page.locator(".choices .choice").first().click();
    await next.click();
  }
  await page.getByRole("button", { name: "It goes up", exact: true }).click();
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await next.click(); // quiz -> real life
  await next.click(); // real life -> Meanwhile or Ask Dad
  if (await page.locator(".card.meanwhile").isVisible()) await next.click();
  await page.getByRole("button", { name: "Get my badge", exact: true }).click();
  await expect(page.locator(".celebration")).toBeVisible();
}

test("first completion unlocks the next visible lesson and replay names it without claiming a new unlock", async ({
  page,
}) => {
  test.setTimeout(240_000);
  const enabled = ["supply_demand", "scarcity_prices"];
  const family = await fakeFamily(page, {
    kids: [{ lang: "en", disabledLessons: CURRICULUM_ORDER.filter((id) => !enabled.includes(id)) }],
  });
  await openTrail(page);
  await openLessonFromMap(page, "Prices and Scarcity");
  await finishPilot(page);
  await expect(page.locator(".celebration-unlocked")).toContainText("New lesson unlocked");
  await expect(page.locator(".celebration-unlocked")).toContainText("Salaries and Assets");
  await expect.poll(() => family.profiles[0].badges).toContain("supply_demand");
  await page.getByRole("button", { name: "Play again", exact: true }).click();
  await finishPilot(page);
  await expect(page.locator(".celebration-unlocked")).toContainText("Next lesson");
  await expect(page.locator(".celebration-unlocked")).toContainText("Salaries and Assets");
});

test("the last visible lesson has no next lesson card", async ({ page }) => {
  test.setTimeout(180_000);
  await fakeFamily(page, {
    kids: [
      { lang: "en", disabledLessons: CURRICULUM_ORDER.filter((id) => id !== "supply_demand") },
    ],
  });
  await openTrail(page);
  await openLessonFromMap(page, "Prices and Scarcity");
  await finishPilot(page);
  await expect(page.locator(".celebration-unlocked")).toHaveCount(0);
});
