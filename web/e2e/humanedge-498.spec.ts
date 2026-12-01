import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("human edge toy shows the garden trip and the widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["humanedge"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const scene = page.locator(".humanedge-scene");
  for (let i = 0; i < 40 && (await scene.count()) === 0; i += 1) await next.click();
  await expect(scene).toBeVisible();

  // Speed first: the helper is fast but the flowers are squashed.
  await page.getByRole("button", { name: "Speed first", exact: true }).click();
  await expect(page.locator(".flourishing-dashboard.imbalanced")).toBeVisible();
  // Care for people with a powerful helper: the team works well.
  await page.getByRole("button", { name: "Powerful helper", exact: true }).click();
  await page.getByRole("button", { name: "Care for people", exact: true }).click();
  await expect(page.locator(".flourishing-dashboard.flourishing")).toBeVisible();

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  const choices = page.locator(".choices .choice");
  await choices.nth(0).click();
  await next.click();
  await choices.nth(0).click();
  await next.click();

  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".humanedge-feedback.warning")).toBeVisible();
  await page.getByRole("button", { name: "Care for people", exact: true }).click();
  await check.click();
  await expect(next).toBeVisible();
});
