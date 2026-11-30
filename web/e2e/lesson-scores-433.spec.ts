import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test("replaying the pilot keeps the best score across 2, 3, and 1 shells", async ({
  page,
}, testInfo) => {
  test.setTimeout(240_000);
  const family = await fakeFamily(page, { kids: [{ badges: ["supply_demand"], lang: "en" }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  for (const score of [2, 3, 1]) {
    for (
      let i = 0;
      i < 60 && !(await page.getByRole("button", { name: "I'm ready for questions" }).isVisible());
      i++
    )
      await next.click();
    const ready = page.getByRole("button", { name: "I'm ready for questions" });
    await expect(ready).toBeDisabled();
    await page.getByRole("button", { name: "Fewer", exact: true }).first().click();
    await ready.click();
    for (let q = 0; q < 2; q++) {
      const choices = page.locator(".choices .choice");
      if ((score === 2 && q === 0) || score === 1) await choices.nth(1).click();
      await choices.first().click();
      await next.click();
    }
    await page.getByRole("button", { name: "It goes up", exact: true }).click();
    await page.getByRole("button", { name: "Check", exact: true }).click();
    await next.click();
    await expect(page.locator(".card.real")).toBeVisible();
    await expect(page.locator(".celebration")).toHaveCount(0);
    await next.click();
    if (await page.locator(".card.meanwhile").isVisible()) await next.click();
    await expect(page.locator(".card.dad")).toBeVisible();
    await page.getByRole("button", { name: "Get my badge", exact: true }).click();
    await expect(page.locator(".celebration")).toBeVisible();
    const celebration = (await page.locator(".celebration").boundingBox())!;
    expect(celebration.x).toBe(0);
    expect(celebration.width).toBe(page.viewportSize()!.width);
    await expect(page.locator(".lesson-head")).toBeVisible();
    await expect(page.locator(".celebration-takeaway")).toContainText(
      "Anjali asks for more coins because she has fewer apples to sell.",
    );
    await expect(page.locator(".celebration")).toHaveCSS("background-color", "rgb(31, 107, 122)");
    const best = score === 2 ? 2 : 3;
    await expect(page.locator(".celebration .shell-slot-filled")).toHaveCount(best);
    await expect.poll(() => family.profiles[0].shells.supply_demand).toBe(best);
    if (score === 1) {
      for (const [name, width, height] of [
        ["phone", 390, 844],
        ["tablet-portrait", 834, 1194],
        ["tablet-landscape", 1194, 834],
        ["desktop", 1440, 900],
      ] as const) {
        await page.setViewportSize({ width, height });
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
        await expect(page.locator(".celebration-takeaway")).toBeVisible();
        const takeaway = (await page.locator(".celebration-takeaway").boundingBox())!;
        const otto = (await page.locator(".celebration-content > .otto").boundingBox())!;
        const reward = (await page.locator(".celebration-reward").boundingBox())!;
        if (name === "phone" || name === "tablet-portrait") {
          expect(reward.y).toBeLessThan(takeaway.y);
        } else {
          expect(takeaway.x).toBeLessThan(otto.x);
          expect(otto.x).toBeLessThan(reward.x);
        }
        await page.screenshot({
          path: testInfo.outputPath(`celebration-${name}.png`),
          fullPage: true,
        });
      }
    } else await page.getByRole("button", { name: "Play again", exact: true }).click();
  }
  expect(
    family.writes
      .filter((w) => w.path.endsWith("/shells"))
      .map((w) => (w.body as { score: number }).score),
  ).toEqual([2, 3, 1]);
});
