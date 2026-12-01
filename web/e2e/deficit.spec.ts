import { expect, test } from "@playwright/test";
import { LABEL, fakeFamily, openLessonFromMap, openTrail, steps } from "./evidence";

test("deficit: a gap adds to the debt, interest takes a slice, a wrong check can be retried, the takeaway shows", async ({
  page,
}) => {
  const step = await steps(page, "deficit-toy");
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["deficit"] }] });
  await openTrail(page);

  await openLessonFromMap(page);
  await expect(page.locator(".lesson-title")).toBeVisible();

  // Walk the story until the toy shows up.
  const toy = page.locator(".lesson-body .stage-wrap");
  const next = page.getByRole("button", { name: LABEL.next.en, exact: true });
  let clicks = 0;
  while ((await toy.count()) === 0) {
    expect(clicks).toBeLessThan(80);
    await next.click();
    clicks += 1;
  }
  await expect(toy).toBeVisible();
  const nav = page.locator(".lesson-body .row.nav .btn");
  await expect(nav).toBeDisabled();
  await step();

  // Closing a year with nothing built does not unlock the questions.
  await page.getByRole("button", { name: "Close the year" }).click();
  await expect(page.getByText("Year 2 of 3")).toBeVisible();
  await expect(nav).toBeDisabled();

  // Year 2: build everything (12 coins) against a pot of 10. The gap is 2.
  for (const name of ["School (3)", "Road (3)", "Park (2)", "Harbour wall (4)"]) {
    await page.getByRole("button", { name }).click();
  }
  await expect(page.getByRole("status").filter({ hasText: "borrows 2" })).toBeVisible();
  await expect(page.getByText("Deficit", { exact: true })).toBeVisible();
  await expect(nav).toBeDisabled();
  await step();

  // Year 3: the debt of 2 costs 1 coin of interest. Build only the school: balanced.
  await page.getByRole("button", { name: "Close the year" }).click();
  await expect(page.getByText("Year 3 of 3")).toBeVisible();
  await expect(page.getByText("Interest takes 1 from the pot.")).toBeVisible();
  await page.getByRole("button", { name: "School (3)" }).click();
  await expect(page.getByRole("status").filter({ hasText: "The year balances" })).toBeVisible();
  await page.getByRole("button", { name: "Close the year" }).click();
  await expect(page.getByText("After 3 years the town owes 2.")).toBeVisible();
  await expect(nav).toBeEnabled();
  await step();

  // Question 1: a wrong answer shows the hint and leaves the other answers open.
  await nav.click();
  const choices = page.locator(".choice");
  await choices.nth(0).click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(choices.nth(1)).toBeEnabled();
  await expect(choices.nth(2)).toBeEnabled();
  await choices.nth(1).click();
  await next.click();

  // Question 2: the correct answer is the third one.
  await choices.nth(2).click();
  await next.click();

  // Question 3: school, road and wall make a gap. Check says try again, and the toy stays open.
  const check = page.getByRole("button", { name: "Check", exact: true });
  const items = page.locator(".stage-wrap .deficit-items button");
  await items.nth(0).click();
  await items.nth(1).click();
  await items.nth(3).click();
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(items.nth(3)).toBeEnabled();
  await step();
  await items.nth(3).click();
  await check.click();
  await next.click();

  // The takeaway is on the Lesson complete screen.
  await next.click();
  await page.getByRole("button", { name: "Get my badge" }).click();
  await expect(page.locator(".celebration-takeaway")).toContainText(
    "A deficit is the gap in one year.",
  );
  await step();
});
