import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("automation toy: safety tools unlock questions and the widget can retry", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["automation"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".automation-toy").first();
  for (let i = 0; i < 48 && (await toy.count()) === 0; i += 1) await next.click();

  const ready = page.locator(".lesson-body .row.nav .btn:not(.btn-toy)");
  await expect(toy).toBeVisible();
  await expect(ready).toBeDisabled();
  await expect(toy.getByText("Not safe yet", { exact: true })).toBeVisible();

  await toy.getByRole("button", { name: "Turn on sensor", exact: true }).click();
  await toy.getByRole("button", { name: "Turn on light curtain", exact: true }).click();
  await expect(toy.getByText("Protected and waiting", { exact: true })).toBeVisible();
  await toy.getByRole("button", { name: "Run robot safely", exact: true }).click();
  await expect(toy.getByText("Safe", { exact: true })).toBeVisible();
  await expect(ready).toBeEnabled();

  await ready.click();
  const choices = page.locator(".choices .choice");
  await choices.nth(1).click();
  await expect(page.getByText("Robots can do heavy or hot jobs")).toBeVisible();
  await choices.nth(0).click();
  await next.click();
  await choices.nth(0).click();
  await expect(page.getByText("The light beams tell the robot")).toBeVisible();
  await choices.nth(1).click();
  await next.click();

  const widget = page.locator(".automation-toy").last();
  await widget.getByRole("button", { name: "Check", exact: true }).click();
  await expect(widget.getByText("The robot needs both safety tools")).toBeVisible();
  await widget.getByRole("button", { name: "Turn on sensor", exact: true }).click();
  await widget.getByRole("button", { name: "Turn on light curtain", exact: true }).click();
  await widget.getByRole("button", { name: "Run robot safely", exact: true }).click();
  await widget.getByRole("button", { name: "Check", exact: true }).click();
  await expect(next).toBeVisible();
});
