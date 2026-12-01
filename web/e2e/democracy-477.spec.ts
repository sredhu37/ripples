import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #477: the democracy toy. Coins move from the chest to three wishes, a person smiles at
// two coins, and the widget question never locks after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

async function give(page: Page, who: string, times: number) {
  const plus = page.getByRole("button", { name: `More coins for ${who}` });
  for (let i = 0; i < times; i += 1) await plus.click();
}

test("democracy toy: share ten coins, everyone needs two, widget can be retried", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["democracy"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".democracy-toy");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();

  const cards = toy.locator(".democracy-card");
  await expect(cards.first()).toHaveAttribute("data-happy", "false");
  await give(page, "Finn", 2);
  await expect(cards.first()).toHaveAttribute("data-happy", "true");
  await give(page, "Finn", 2);
  await give(page, "Bea", 3);
  await give(page, "Pip", 3);
  await expect(page.getByRole("button", { name: "More coins for Pip" })).toBeDisabled();
  await expect(toy.locator(".action-prompt-text")).toContainText("compromise");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await give(page, "Finn", 4);
  await give(page, "Bea", 3);
  await give(page, "Pip", 3);
  await check.click();
  await expect(next).toBeVisible();
});
