import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #493: the computers toy. Four switches (8, 4, 2, 1) make loaves for Bea, the toy takes a new
// order after a match, and a wrong answer never locks a choice or the widget question.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("computers toy: switches add up, new order works, questions can be retried", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["computers"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".computers-toy");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();

  const sw = (n: number) => toy.getByRole("button", { name: `Switch ${n}`, exact: true });
  const prompt = toy.locator(".action-prompt-text");

  await expect(prompt).toContainText("Flip a switch");
  await sw(8).click();
  await sw(4).click();
  await expect(sw(8)).toHaveAttribute("aria-pressed", "true");
  await expect(prompt).toContainText("You have 12 loaves. That is too many");
  await sw(8).click();
  await expect(prompt).toContainText("You have 4 loaves. Bea needs 5");
  await sw(1).click();
  await expect(prompt).toContainText("Yes! That is 5 loaves");

  await toy.getByRole("button", { name: "New order", exact: true }).click();
  await expect(sw(4)).toHaveAttribute("aria-pressed", "false");
  await expect(prompt).toContainText("Flip a switch");
  await sw(8).click();
  await sw(1).click();
  await expect(prompt).toContainText("Yes! That is 9 loaves");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  const choices = page.locator(".choices .choice");
  await choices.nth(0).click();
  await expect(page.getByText("An abacus has beads")).toBeVisible();
  await expect(choices.nth(1)).toBeEnabled();
  await expect(choices.nth(2)).toBeEnabled();
  await choices.nth(1).click();
  await next.click();
  await choices.nth(2).click();
  await next.click();

  const check = page.getByRole("button", { name: "Check", exact: true });
  await sw(8).click();
  await sw(4).click();
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await sw(4).click();
  await sw(2).click();
  await check.click();
  await expect(next).toBeVisible();
});
