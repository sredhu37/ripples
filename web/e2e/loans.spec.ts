import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

const SHOTS = process.env.LOANS_SHOTS;

for (const [name, width, height] of [
  ["phone", 390, 844],
  ["tablet", 1194, 834],
] as const) {
  test(`loans: toy, wrong then right answers and the takeaway on ${name}`, async ({ page }) => {
    test.setTimeout(240_000);
    await page.setViewportSize({ width, height });
    await fakeFamily(page, {
      kids: [{ badges: ["loans"], lang: "en", muted: true }],
    });
    await openTrail(page);
    await openLessonFromMap(page);
    const next = page.getByRole("button", { name: "Next", exact: true });
    const ready = page.getByRole("button", { name: "I'm ready for questions" });
    for (let i = 0; i < 60 && !(await ready.isVisible()); i++) await next.click();
    await expect(ready).toBeDisabled();

    // The toy: the picture stays big enough to read, also on a phone.
    const picture = page.locator(".loan-picture");
    await expect(picture).toBeVisible();
    const box = (await picture.boundingBox())!;
    expect(box.height).toBeGreaterThan(width < 500 ? 150 : 250);
    await page.locator(".loan input[type=range]").first().press("ArrowRight");
    await expect(ready).toBeEnabled();
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}-toy.png` });
    await ready.click();

    // Question 1: a wrong answer gives a hint and leaves the other choices open.
    const choices = page.locator(".choices .choice");
    await choices.nth(1).click();
    await expect(page.locator(".choices .choice:not([disabled])").first()).toBeVisible();
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}-q1-wrong.png` });
    await choices.first().click();
    await next.click();

    // Question 2 (widget): wrong first, then 40 coins over 8 weeks.
    const check = page.getByRole("button", { name: "Check", exact: true });
    await check.click();
    await expect(page.locator(".loan")).toBeVisible();
    await page.locator(".loan input[type=range]").first().fill("40");
    await page.locator(".loan input[type=range]").nth(1).fill("8");
    await check.click();
    await next.click();

    // Question 3.
    await choices.nth(0).click();
    await choices.nth(2).click();
    await next.click();
    await expect(page.locator(".card.real")).toBeVisible();
    await next.click();
    if (await page.locator(".card.meanwhile").isVisible()) await next.click();
    await expect(page.locator(".card.dad")).toBeVisible();
    await page.getByRole("button", { name: "Get my badge", exact: true }).click();
    await expect(page.locator(".celebration-takeaway")).toContainText(
      "Bea borrows 40 coins from Pim for an oven.",
    );
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}-complete.png` });
  });
}
