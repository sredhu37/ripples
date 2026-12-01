import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

const MAX_STORY_STEPS = 80;

async function openInternetToy(page: import("@playwright/test").Page) {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["internet"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".internet-toy");
  for (let step = 0; step < MAX_STORY_STEPS && (await toy.count()) === 0; step += 1) {
    await next.click();
  }
  await expect(toy).toBeVisible();
  return toy;
}

test("internet toy sends packets one route at a time and unlocks questions", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  const toy = await openInternetToy(page);
  const quiz = page.locator(".lesson-body .row.nav .btn:not(.btn-toy)");

  await expect(quiz).toBeDisabled();
  await expect(toy.locator(".internet-progress")).toContainText("0 / 3");

  const send = toy.getByRole("button", { name: "Send next packet", exact: true });
  await send.click();
  await expect(toy.locator(".internet-progress")).toContainText("1 / 3");
  await send.click();
  await expect(toy.locator(".internet-progress")).toContainText("2 / 3");
  await send.click();

  await expect(toy.locator(".internet-status")).toContainText("All three packets arrived");
  await expect(quiz).toBeEnabled();

  const widths = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    window.innerWidth,
  ]);
  expect(widths[0]).toBe(widths[1]);
});

test("internet widget gives a hint after a wrong choice and lets the learner retry", async ({
  page,
}) => {
  const toy = await openInternetToy(page);
  const send = toy.getByRole("button", { name: "Send next packet", exact: true });
  await send.click();
  await send.click();
  await send.click();
  await page.locator(".lesson-body .row.nav .btn:not(.btn-toy)").click();

  await page
    .getByRole("button", { name: "So small pieces can travel and rejoin", exact: true })
    .click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "It chooses the next path", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();

  const packetOne = page.getByRole("button", { name: "Packet 1", exact: true });
  await page.getByRole("button", { name: "Packet 2", exact: true }).click();
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await expect(page.getByText("The numbers show the order. Start with packet 1.")).toBeVisible();
  await expect(packetOne).toBeEnabled();

  await packetOne.click();
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await expect(page.getByRole("button", { name: "Next", exact: true })).toBeEnabled();
});

test("internet toy fits the phone without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const toy = await openInternetToy(page);

  await expect(toy.locator(".internet-progress")).toBeVisible();
  const widths = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    window.innerWidth,
  ]);
  expect(widths[0]).toBe(widths[1]);
});
