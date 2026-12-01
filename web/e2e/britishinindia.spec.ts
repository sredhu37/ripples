import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail, steps } from "./evidence";

const MAX_STORY_STEPS = 80;

test("British in India toy unlocks questions when rules become equal", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["britishinindia"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const step = await steps(page, "britishinindia-equal-rules");
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".british-toy");
  for (let i = 0; i < MAX_STORY_STEPS && (await toy.count()) === 0; i += 1) {
    await next.click();
    await step();
  }

  await expect(toy).toBeVisible();
  const quiz = page.locator(".lesson-body .row.nav .btn:not(.btn-toy)");
  await expect(quiz).toBeDisabled();
  await toy.getByRole("button", { name: "Equal rules", exact: true }).click();
  await expect(toy.getByRole("status")).toContainText("Both workshops can work");
  await expect(quiz).toBeEnabled();
});
