import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #460: the sales toy. A fish dragged to the customer sells (3 coins each, 4 sales make
// 12), and the widget question never locks after a wrong check.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

async function openToy(page: Page) {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["sales"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".lesson-body .stage-wrap").first();
  for (let i = 0; i < 80 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();
}

async function dragFishToCustomer(page: Page) {
  const fish = page.locator(".sales-wrap g[style*='grab']");
  const drop = page.locator(".sales-drop-text");
  const from = (await fish.boundingBox())!;
  const to = (await drop.boundingBox())!;
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 12 });
  await page.mouse.up();
}

test("sales toy: four sales make twelve coins", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await openToy(page);
  const metric = page.locator(".sales-metric-val");
  await expect(metric.nth(1)).toHaveText("0 coins");
  for (let n = 1; n <= 4; n += 1) {
    await dragFishToCustomer(page);
    await expect(metric.nth(0)).toHaveText(String(n));
    await expect(metric.nth(1)).toHaveText(`${n * 3} coins`);
    if (n < 4) await page.getByRole("button", { name: "Next customer" }).click();
  }
  await expect(page.getByText("You served 4 customers")).toBeVisible();
});

test("sales toy: a fish dropped away from the customer is not sold", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await openToy(page);
  const fish = page.locator(".sales-wrap g[style*='grab']");
  const from = (await fish.boundingBox())!;
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(from.x - 150, from.y - 20, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator(".sales-metric-val").nth(0)).toHaveText("0");
  await expect(fish).toBeVisible();
});

test("sales widget question can be retried after a wrong check", async ({ page }) => {
  await openToy(page);
  for (let n = 1; n <= 4; n += 1) {
    await dragFishToCustomer(page);
    if (n < 4) await page.getByRole("button", { name: "Next customer" }).click();
  }
  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").first().click();
  const next = page.getByRole("button", { name: "Next", exact: true });
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await dragFishToCustomer(page);
  await check.click();
  await expect(next).toBeVisible();
});
