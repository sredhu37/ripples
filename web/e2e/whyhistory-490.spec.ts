import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #490: the museum box toy matches clues to what they tell us, and the sorting question
// never locks after a wrong Check.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("whyhistory toy matches clues and the sorting widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["whyhistory"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".whyhistory-columns");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();

  const note = page.locator(".whyhistory-note");
  await toy.getByRole("button", { name: "Diary" }).click();
  await toy.getByRole("button", { name: "Where people went" }).click();
  await expect(note).toContainText("Not this one");
  await toy.getByRole("button", { name: "What someone felt" }).click();
  await expect(note).toContainText("A diary shows what someone felt");

  const pairs = [
    ["Map", "Where people went"],
    ["Seal", "Who made a promise"],
    ["Old shoe", "What people wore"],
  ];
  for (const [clue, target] of pairs) {
    await toy.getByRole("button", { name: clue }).click();
    await toy.getByRole("button", { name: target }).click();
  }
  await expect(page.locator(".whyhistory-toy-head")).toContainText("4 of 4 matched");
  await expect(note).toContainText("All four clues matched");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();

  const check = page.getByRole("button", { name: "Check", exact: true });
  await page.getByRole("button", { name: /^Film/ }).click();
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(page.getByRole("button", { name: /^Film/ })).toBeEnabled();
  await page.getByRole("button", { name: /^Film/ }).click();
  await page.getByRole("button", { name: /^Diary/ }).click();
  await page.getByRole("button", { name: /^Old shoe/ }).click();
  await check.click();
  await expect(next).toBeVisible();
});
