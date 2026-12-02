import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #501: the bailouts toy. A buffer or a bailout keeps the shop dominoes standing,
// and a wrong answer never locks a choice or the widget question.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("bailouts toy: buffer wall, bailout and questions can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["bailouts"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".bo");
  for (let i = 0; i < 60 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();

  const ready = page.getByRole("button", { name: "I'm ready for questions" });
  const push = toy.getByRole("button", { name: "Push the bank domino" });
  const status = toy.getByRole("status");
  await expect(ready).toBeDisabled();

  // No buffer: every domino falls and the questions stay locked.
  await push.click();
  await expect(toy.locator(".bo-fallen")).toHaveCount(8);
  await expect(status).toContainText("Add more buffer");
  await expect(toy).toContainText("0 / 5");
  await expect(ready).toBeDisabled();

  // A big enough buffer builds a wall: only the 2 bank dominoes fall.
  await toy.getByRole("slider").fill("3");
  await push.click();
  await expect(toy.locator(".bo-wall")).toHaveCount(1);
  await expect(toy.locator(".bo-fallen")).toHaveCount(2);
  await expect(status).toContainText("The wall holds");
  await expect(toy).toContainText("5 / 5");

  // A bailout also saves the shops, and the toy says the town paid.
  await toy.getByRole("slider").fill("0");
  const moss = toy.getByRole("button", { name: "Let Moss help" });
  await moss.click();
  await expect(moss).toHaveAttribute("aria-pressed", "true");
  await push.click();
  await expect(toy.locator(".bo-fallen")).toHaveCount(0);
  await expect(status).toContainText("The whole town paid");
  await expect(ready).toBeEnabled();

  await ready.click();
  const choices = page.locator(".choices .choice");
  await choices.nth(0).click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(choices.nth(1)).toBeEnabled();
  await expect(choices.nth(2)).toBeEnabled();
  await choices.nth(1).click();
  await next.click();
  await choices.nth(0).click();
  await expect(choices.nth(2)).toBeEnabled();
  await choices.nth(2).click();
  await next.click();

  // Widget question: too small a buffer shows a hint, then a bigger one passes.
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.locator(".bo").getByRole("slider").fill("3");
  await check.click();
  await expect(next).toBeVisible();
});
