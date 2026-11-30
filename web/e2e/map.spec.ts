import { expect, test, type Page } from "@playwright/test";
import { GOOD_CODE, fakeFamily, openTrail, steps } from "./evidence";

const stone = (page: Page, n: number) =>
  page.getByRole("button", { name: new RegExp(`^(Lesson|Lektion|Lekcja) ${n}: `) });

test("map: a Paused lesson is not on the trail and numbers stay consecutive", async ({ page }) => {
  await fakeFamily(page, {
    kids: [{ lang: "en", badges: ["money", "work", "savings", "business", "equity"] }],
  });
  await page.route("**/api/features", (route) => route.fulfill({ json: { "show-loans": false } }));
  await openTrail(page);
  const stones = page.locator(".map-stone");
  await expect(page.getByText("Loans", { exact: true })).toHaveCount(0);
  await expect(stones.nth(5)).toHaveAttribute("aria-label", /Lesson 6: Banks/);
});

test("map: group sections, badge count and the first stop above the fold on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await fakeFamily(page);
  await openTrail(page);
  await expect(page.locator(".shelf-count")).toHaveText(/^0 of \d+$/);
  await expect(page.locator(".shelf-row .medal")).toHaveCount(0);
  await expect(page.locator(".map-group-switcher")).toContainText("Money and Work");
  await expect(page.locator(".map-stone-locked")).toHaveCount(11);
  const viewportHeight = 844;
  const stoneBox = await page.locator(".map-stone").first().boundingBox();
  expect(stoneBox!.y + stoneBox!.height).toBeLessThanOrEqual(viewportHeight);
  for (const width of [360, 390, 820, 1366]) {
    await page.setViewportSize({ width, height: 844 });
    const right = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(right).toBeLessThanOrEqual(width);
  }
});

test("map: a new family logs in, adds a kid and sees the trail", async ({ page }) => {
  const step = await steps(page, "map");
  await fakeFamily(page, { loggedIn: false, kids: [] });
  await page.goto("./");

  // Log in. A family with no profile lands on the first-run screen.
  await page.getByLabel("Your email").fill("mum@example.com");
  await page.getByRole("button", { name: "Send my code" }).click();
  await page.getByLabel("6-digit code").fill(GOOD_CODE);
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Who is learning with Otto?" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Family settings" })).toHaveCount(0);
  await step();

  // An empty nickname cannot be sent.
  await expect(page.getByRole("button", { name: "Add", exact: true })).toBeDisabled();
  await page.getByLabel("Nickname").fill("Ava");
  await step();
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Who is playing?" })).toBeVisible();

  // The picker shows Ava; one tap opens her trail.
  await page.getByRole("button", { name: "Ava", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Ripples" })).toBeVisible();
  await expect(page.getByText("Hi Ava! Tap the red stone to start.")).toBeVisible();
  await expect(page.locator(".map-background")).toBeVisible();
  const stones = page.locator(".map-stone");
  await expect(stones).toHaveCount(12);
  await expect(stones.first()).toBeEnabled();
  await expect(page.locator(".map-stone-next")).toBeVisible();
  await expect(page.getByRole("button", { name: "Start", exact: true })).toBeVisible();
  await expect(page.locator(".map-group-switcher")).toContainText("Money and Work");
  await step();

  // Switch language: the trail and greeting follow.
  await page.getByRole("button", { name: "DE", exact: true }).click();
  await expect(
    page.getByText("Hallo Ava! Tippe auf den roten Stein, um zu starten."),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Starten", exact: true })).toBeVisible();
  await step();
  await page.getByRole("button", { name: "PL", exact: true }).click();
  await expect(
    page.getByText("Cześć Ava! Dotknij czerwonego kamienia, żeby zacząć."),
  ).toBeVisible();
  await page.locator(".map-screen").scrollIntoViewIfNeeded();
  await step();
});

test("map card: the open stone says Start, a locked stone points to the open lesson", async ({
  page,
}) => {
  const step = await steps(page, "map-card");
  await fakeFamily(page);
  await openTrail(page);
  const card = page.locator(".map-stone-card");

  // The open stone is selected when the map opens. One Otto says what to tap.
  await expect(card).toContainText("Lesson 1 of 12");
  await expect(card.getByRole("heading", { name: "What is money?" })).toBeVisible();
  await expect(card.getByRole("button", { name: "Start", exact: true })).toBeVisible();
  await expect(page.locator(".bubble")).toContainText("Hi Ava! Tap the red stone to start.");
  await expect(page.locator(".otto")).toHaveCount(1);
  await step();

  // A locked stone names the lesson that is open now, not the one before it.
  await stone(page, 2).click();
  await expect(card).toContainText("Lesson 2 of 12");
  await expect(card.getByRole("heading", { name: "Work and pay" })).toBeVisible();
  await expect(card).toContainText("Finish lesson 1 first");
  await expect(card.getByRole("button")).toHaveCount(0);
  await step();
  await stone(page, 5).click();
  await expect(card).toContainText("Lesson 5 of 12");
  await expect(card).toContainText("Finish lesson 1 first");
  await expect(card.getByRole("button")).toHaveCount(0);
  await step();
});

test("map card: tapping a done stone only selects it, the card button opens the lesson", async ({
  page,
}) => {
  const step = await steps(page, "map-card-done");
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"] }] });
  await openTrail(page);
  const card = page.locator(".map-stone-card");
  await expect(card).toContainText("Lesson 2 of 12");

  await stone(page, 1).click();
  await expect(page.locator(".lesson-title")).toHaveCount(0);
  await expect(card).toContainText("Lesson 1 of 12");
  await expect(card.getByRole("heading", { name: "What is money?" })).toBeVisible();
  await expect(card.getByRole("button", { name: "Play again", exact: true })).toBeVisible();
  await step();

  await card.getByRole("button", { name: "Play again", exact: true }).click();
  await expect(page.locator(".lesson-title")).toBeVisible();
  await step();
});

test("map card: German text", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "de" }] });
  await openTrail(page);
  const card = page.locator(".map-stone-card");
  await expect(card.getByRole("button", { name: "Starten", exact: true })).toBeVisible();
  await stone(page, 2).click();
  await expect(card).toContainText("Lektion 2 von 12");
  await expect(card).toContainText("Schließe zuerst Lektion 1 ab");
});

test("map: the layout follows the kit breakpoints", async ({ page }) => {
  const step = await steps(page, "map-breakpoints");
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["money", "work", "savings"] }] });
  const layouts = [
    { width: 390, height: 844, where: ".map-sheet", otto: ".map-sheet" }, // phone: the card is a bottom sheet
    { width: 834, height: 1194, where: ".map-panel", otto: ".map-panel" }, // tablet portrait: a panel under the map
    { width: 1194, height: 834, where: ".map-zone-card", otto: ".map-zone-otto" }, // tablet landscape: inside the map
    { width: 1440, height: 900, where: ".map-zone-card", otto: ".map-zone-otto" }, // desktop: inside the map
  ];
  for (const { width, height, where, otto } of layouts) {
    await page.setViewportSize({ width, height });
    await openTrail(page);
    // Lesson 4 is the open stone; the card and Otto sit where this size puts them.
    await expect(page.locator(`${where} .map-stone-card`)).toContainText("Lesson 4 of 12");
    await expect(page.locator(`${otto} .otto`)).toHaveCount(1);
    await expect(page.locator(".otto")).toHaveCount(1);
    await step();
  }
});

test("map: on a phone the badge shelf scrolls clear of the sheet", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await fakeFamily(page);
  await openTrail(page);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const shelf = await page.locator(".shelf").boundingBox();
  const sheet = await page.locator(".map-sheet").boundingBox();
  expect(shelf!.y + shelf!.height).toBeLessThanOrEqual(sheet!.y);
});
