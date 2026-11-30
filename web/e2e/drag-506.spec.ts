import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #506: dragging the fish from Finn to Sam sometimes did nothing.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

async function openToy(page: Page, id = "money") {
  await fakeFamily(page, { kids: [{ lang: "en", badges: [id], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".lesson-body .stage-wrap").first();
  for (let i = 0; i < 80 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();
}

async function center(page: Page, testId: string) {
  const box = await page.getByTestId(testId).boundingBox();
  return { x: box!.x + box!.width / 2, y: box!.y + box!.height / 2, box: box! };
}

async function dragFish(page: Page, to: { x: number; y: number }, steps: number) {
  const from = await center(page, "fish-chip");
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps });
  await page.mouse.up();
}

/** Plays the barter step so the toy reaches the "sell" phase. */
async function reachSellPhase(page: Page) {
  const bea = await center(page, "name-Bea");
  await dragFish(page, { x: bea.x, y: bea.y - 40 }, 10);
  await page.getByRole("button", { name: "Bring coins to town" }).click();
  await expect(page.getByTestId("drop-Sam")).toBeVisible();
}

// Points on Sam's drawn figure and its "Drop here" badge, as page coordinates.
async function samPoints(page: Page) {
  const name = await center(page, "name-Sam");
  const badge = await center(page, "drop-Sam");
  return [
    { label: "name", x: name.x, y: name.y },
    { label: "badge", x: badge.x, y: badge.y },
    // The head is about three name-to-badge distances above the name, at any scale.
    { label: "head", x: name.x, y: name.y - (badge.y - name.y) * 3 },
  ];
}

for (const size of [
  { width: 1280, height: 720 },
  { width: 1280, height: 1000 },
  { width: 390, height: 780 },
]) {
  test(`money: fish dropped on Sam's drawn area sells it at ${size.width}x${size.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await openToy(page);
    await reachSellPhase(page);
    const points = await samPoints(page);
    // Each point is inside the glowing "Drop here" box the child sees.
    for (const p of points) {
      await page.reload();
      await openToy(page);
      await reachSellPhase(page);
      const target = (await samPoints(page)).find((q) => q.label === p.label)!;
      await dragFish(page, target, 12);
      await expect(page.getByTestId("fish-chip"), `drop on ${p.label}`).toHaveCount(0);
    }
  });
}

// The sales toy had the same pointer mapping. Its drop box is wide, so this guard is green
// with and without the fix at this size; it only protects the shared helper path.
test("sales: fish dropped on the customer's box is delivered", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await openToy(page, "sales");
  const fish = page.locator(".sales-wrap g[style*='grab']");
  const drop = page.getByText("Drop fish here");
  await expect(drop).toBeVisible();
  const to = (await drop.boundingBox())!;
  const from = (await fish.boundingBox())!;
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 12 });
  await page.mouse.up();
  await expect(page.getByText("Drop fish here")).toHaveCount(0);
});
