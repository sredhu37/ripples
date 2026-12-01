import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("mass production toy needs the full line, and the widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["massproduction"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".mp-toy");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();

  const ready = page.locator(".lesson-body .row.nav .btn:not(.btn-toy)");
  await expect(ready).toBeDisabled();
  await expect(toy.getByRole("status")).toContainText("One bike costs 500 coins");

  await toy.getByRole("button", { name: "Assembly line", exact: true }).click();
  const stations = toy.locator("input[type=range]");
  await stations.fill("2");
  await expect(toy.getByRole("status")).toContainText("One bike costs 71 coins");
  await expect(ready).toBeDisabled();
  await stations.fill("3");
  await expect(toy.getByRole("status")).toContainText("Pip can buy a bike!");
  await expect(ready).toBeEnabled();
  await ready.click();

  const choices = page.locator(".choices .choice");
  await choices.nth(0).click();
  await choices.nth(1).click();
  await next.click();
  await choices.nth(0).click();
  await choices.nth(2).click();
  await next.click();

  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.getByText("Not yet. Use the assembly line")).toBeVisible();
  await page.getByRole("button", { name: "Assembly line", exact: true }).click();
  await page.locator("input[type=range]").fill("3");
  await check.click();
  await expect(next).toBeVisible();
});
