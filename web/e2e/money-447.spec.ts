import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #447: the money lesson pay widget. Coins can always be moved back, so it never locks.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

async function dragFish(page: Page, from: string, to: string) {
  const a = (await page.getByTestId(from).boundingBox())!;
  const b = (await page.getByTestId(to).boundingBox())!;
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2, b.y - 30, { steps: 10 });
  await page.mouse.up();
}

async function reachPayWidget(page: Page) {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".lesson-body .stage-wrap").first();
  for (let i = 0; i < 80 && (await toy.count()) === 0; i += 1) await next.click();
  await dragFish(page, "fish-chip", "name-Bea");
  await page.getByRole("button", { name: "Bring coins to town" }).click();
  await dragFish(page, "fish-chip", "name-Sam");
  await dragFish(page, "coins-chip", "name-Bea");
  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
}

test("pay widget: wrong amount shows a hint, coins move back, exact price passes", async ({
  page,
}) => {
  await reachPayWidget(page);
  const purse = page.locator(".mn-pay-coins:not(.mn-counter) .mn-coin");
  const counter = page.locator(".mn-counter .mn-coin");
  const check = page.getByRole("button", { name: "Check", exact: true });

  await expect(check).toHaveCount(0);
  for (let i = 0; i < 3; i += 1) await purse.first().click();
  await expect(counter).toHaveCount(3);
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();

  // Nothing is locked: take a coin back and check again.
  await counter.first().click();
  await expect(counter).toHaveCount(2);
  await expect(purse).toHaveCount(3);
  await check.click();
  await expect(page.getByRole("button", { name: "Next", exact: true })).toBeVisible();
});
