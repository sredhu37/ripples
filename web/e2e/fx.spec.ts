import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("fx: the same money buys the toy in week 1, falls short in week 2, and the widget can be retried", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["fx"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".fx-toy");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();

  // The toy is not solved on load: the way on stays shut until one swap and buy round is done.
  const ready = page.locator(".lesson-body .row.nav .btn:not(.btn-toy)");
  await expect(ready).toBeDisabled();
  await expect(toy.getByRole("status")).toContainText("Pick a week");

  await toy.getByRole("button", { name: "Swap my rupees" }).click();
  await expect(toy.getByRole("status")).toContainText("Now try to buy the toy");
  await toy.getByRole("button", { name: "Buy the toy" }).click();
  await expect(toy.getByRole("status")).toContainText("You bought the toy");
  await expect(ready).toBeEnabled();

  await toy.getByRole("button", { name: "Week 2", exact: true }).click();
  await expect(toy.getByRole("button", { name: "Week 2", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await toy.getByRole("button", { name: "Swap my rupees" }).click();
  await toy.getByRole("button", { name: "Buy the toy" }).click();
  await expect(toy.getByRole("status")).toContainText("Not enough euros");
  await ready.click();

  // Question 1: a wrong answer shows a hint and never locks the other choices.
  const choices = page.locator(".choices .choice");
  await choices.nth(0).click();
  await expect(page.getByText("Only the swap price, the exchange rate, moved.")).toBeVisible();
  await choices.nth(1).click();
  await next.click();

  // Question 2: the widget. Check on the week that affords the toy is not right; try again.
  const check = page.getByRole("button", { name: "Check", exact: true });
  await page.getByRole("button", { name: "Swap my rupees" }).click();
  await page.getByRole("button", { name: "Buy the toy" }).click();
  await check.click();
  await expect(page.getByText("Try each week.")).toBeVisible();
  await page.getByRole("button", { name: "Week 2", exact: true }).click();
  await page.getByRole("button", { name: "Swap my rupees" }).click();
  await page.getByRole("button", { name: "Buy the toy" }).click();
  await check.click();
  await expect(next).toBeVisible();
  await next.click();

  // Question 3, then the badge screen shows the takeaway from the story.
  await choices.nth(2).click();
  await next.click();
  for (let i = 0; i < 4 && (await page.locator(".celebration-takeaway").count()) === 0; i += 1) {
    await page.locator(".lesson-body .row.nav .btn:not(.btn-toy)").last().click();
  }
  await expect(page.locator(".celebration-takeaway")).toContainText("exchange rate");
});

test("fx: German toy swaps euros for rupees and the story names Lena", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "de", badges: ["fx"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Weiter", exact: true });
  await expect(page.locator(".lesson-body")).toContainText("Lena");
  const toy = page.locator(".fx-toy");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();
  await expect(toy).toBeVisible();
  await toy.getByRole("button", { name: "Woche 2", exact: true }).click();
  await toy.getByRole("button", { name: "Euro tauschen" }).click();
  await toy.getByRole("button", { name: "Spielzeug kaufen" }).click();
  await expect(toy.getByRole("status")).toContainText("Zu wenig Rupien");
});
