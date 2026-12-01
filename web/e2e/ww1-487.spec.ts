import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #487: the World War 1 toy. A crisis tips every block without a talk table, the talk table
// keeps them standing, and the widget question never locks after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("ww1 toy: crisis tips the blocks, talk table stops it, widget can be retried", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["ww1"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".ww1-toy");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();

  const blocks = toy.locator(".ww1-block");
  await expect(blocks).toHaveCount(6);
  const tipped = (n: number) => expect(blocks.nth(n)).toHaveAttribute("style", /rotate\(40deg\)/);
  const standing = (n: number) => expect(blocks.nth(n)).toHaveAttribute("style", /rotate\(0deg\)/);

  await page.getByRole("button", { name: "Start a crisis" }).click();
  for (let n = 0; n < 6; n += 1) await tipped(n);
  await expect(toy.locator(".action-prompt-text")).toContainText("pulled the others");

  await page.getByRole("button", { name: "Try again" }).click();
  for (let n = 0; n < 6; n += 1) await standing(n);

  await page.getByRole("button", { name: "Open the talk table" }).click();
  await page.getByRole("button", { name: "Start a crisis" }).click();
  await expect(toy.locator(".action-prompt-text")).toContainText("stopped the chain");
  for (let n = 0; n < 6; n += 1) await standing(n);

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.getByRole("button", { name: "Open the talk table" }).click();
  await page.getByRole("button", { name: "Start a crisis" }).click();
  await check.click();
  await expect(next).toBeVisible();
});
