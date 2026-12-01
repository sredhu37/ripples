import { expect, test, type Page } from "@playwright/test";
import { LABEL, fakeFamily, openLessonFromMap, openTrail, steps } from "./evidence";

async function toToy(page: Page) {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["centralbanks"] }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const toy = page.locator(".lesson-body .stage-wrap");
  const next = page.getByRole("button", { name: LABEL.next.en, exact: true });
  for (let i = 0; i < 40 && (await toy.count()) === 0; i++) await next.click();
  await expect(toy).toBeVisible();
  return next;
}

test("centralbanks: say no to the mayor, then lend only against collateral", async ({ page }) => {
  const step = await steps(page, "centralbanks-toy");
  await toToy(page);
  await step();

  const quiz = page.locator(".lesson-body .row.nav .btn");
  await expect(quiz).toBeDisabled();
  const price = page.getByTestId("cb-price");

  // Printing coins raises the bread price. Try again starts the round over.
  await page.getByRole("button", { name: "Print coins" }).click();
  await expect(price).toHaveText("13");
  await page.getByRole("button", { name: "Say no" }).click();
  await page.getByRole("button", { name: "Say no" }).click();
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(price).toHaveText("10");

  // Refuse three times, so bread keeps its price.
  for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "Say no" }).click();
  await expect(price).toHaveText("10");
  await step();
  await page.getByRole("button", { name: "Next: the loan window" }).click();

  // Round 2: the quiz unlocks only after every bank has an answer.
  await page.getByRole("button", { name: "Lend coins: A house" }).click();
  await page.getByRole("button", { name: "Lend coins: A pile of shoes" }).click();
  await expect(quiz).toBeDisabled();
  await page.getByRole("button", { name: "Refuse: A drawing" }).click();
  await expect(quiz).toBeEnabled();
  await expect(page.getByText("Good. A drawing is not collateral.")).toBeVisible();
  await step();
});

test("centralbanks: a wrong widget answer explains and never locks the choices", async ({
  page,
}) => {
  const next = await toToy(page);
  for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "Say no" }).click();
  await page.getByRole("button", { name: "Next: the loan window" }).click();
  await page.getByRole("button", { name: "Lend coins: A house" }).click();
  await page.getByRole("button", { name: "Lend coins: A pile of shoes" }).click();
  await page.getByRole("button", { name: "Refuse: A drawing" }).click();
  await page.locator(".lesson-body .row.nav .btn").click();

  // Question 1: wrong first, the hint appears and the other choices stay usable.
  const choices = page.locator(".lesson-body .choice");
  await expect(choices).toHaveCount(3);
  await choices.nth(0).click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(choices.nth(1)).toBeEnabled();
  await choices.nth(1).click();
  await next.click();

  // Question 2.
  await choices.nth(0).click();
  await next.click();

  // Question 3, the widget: lending to the drawing is wrong, the buttons stay usable.
  const check = page.getByRole("button", { name: "Check", exact: true });
  await page.getByRole("button", { name: "Lend coins: A drawing" }).click();
  await page.getByRole("button", { name: "Lend coins: A house" }).click();
  await page.getByRole("button", { name: "Lend coins: A pile of shoes" }).click();
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  const refuseDrawing = page.getByRole("button", { name: "Refuse: A drawing" });
  await expect(refuseDrawing).toBeEnabled();
  await refuseDrawing.click();
  await check.click();
  await expect(next).toBeVisible();
});
