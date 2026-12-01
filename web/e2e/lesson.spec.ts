import { expect, test } from "@playwright/test";
import { LABEL, fakeFamily, openLessonFromMap, openTrail, steps, type Lang } from "./evidence";

// CI passes the ids of lessons whose src/content/<id>.* files changed.
const fromEnv = (process.env.LESSON_IDS ?? "")
  .split(",")
  .map((id) => id.trim())
  .filter(Boolean);
const LESSON_IDS = fromEnv.length > 0 ? fromEnv : ["money"];
const LANGS: Lang[] = ["en", "de", "pl"];
// A story has far fewer lines than this; the cap only stops an endless loop.
const MAX_STORY_STEPS = 80;

test("lesson header: settings controls and progress fit 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  await expect(page.locator(".lesson-title")).toBeVisible();

  await page.getByRole("button", { name: "Settings", exact: true }).click();
  const restart = page.getByRole("button", { name: "Start over", exact: true });
  await expect(restart).toBeDisabled();

  // The sound switch works inside the lesson.
  await page.getByRole("button", { name: "Sound on", exact: true }).click();
  await expect(page.getByRole("button", { name: "Sound off", exact: true })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await page.getByRole("button", { name: "Done", exact: true }).click();

  // One progress indicator: no in-scene step dots, and the bar fills during the story.
  await expect(page.locator(".steps")).toHaveCount(0);
  const next = page.getByRole("button", { name: "Next", exact: true });
  await next.click();
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await expect(restart).toBeEnabled();
  await page.getByRole("button", { name: "Done", exact: true }).click();
  const fill = await page.locator(".dots .dot-now").getAttribute("data-fill");
  expect(Number(fill)).toBeGreaterThanOrEqual(0);

  const widths = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    window.innerWidth,
  ]);
  expect(widths[0]).toBe(widths[1]);
});

for (const width of [360, 390, 1366]) {
  test(`money toy: drag line, clear Drop here, fish inside scene, ready hint at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"], muted: true }] });
    await openTrail(page);
    await openLessonFromMap(page);
    const next = page.getByRole("button", { name: "Next", exact: true });
    const toy = page.locator(".lesson-body .stage-wrap").first();
    for (let i = 0; i < MAX_STORY_STEPS && (await toy.count()) === 0; i += 1) {
      await next.click();
    }
    await expect(toy).toBeVisible();

    await expect(page.locator(".lesson-body .hello")).toContainText("Drag");
    await expect(page.locator(".lesson-body .hello")).not.toContainText("action button");

    const label = await page.getByTestId("drop-Bea").boundingBox();
    const name = await page.getByTestId("name-Bea").boundingBox();
    expect(label && name).toBeTruthy();
    expect(label!.y).toBeGreaterThanOrEqual(name!.y + name!.height);

    const fish = await page.getByTestId("fish-chip").boundingBox();
    const scene = await page.locator(".lesson-body .stage-wrap svg.diagram").boundingBox();
    expect(fish!.y + fish!.height).toBeLessThanOrEqual(scene!.y + scene!.height);
    expect(fish!.x).toBeGreaterThanOrEqual(scene!.x);

    await expect(page.locator(".lesson-body .row.nav .btn")).toBeDisabled();
    await expect(page.locator("#ready-hint")).toBeVisible();

    const widths = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      window.innerWidth,
    ]);
    expect(widths[0]).toBe(widths[1]);
  });
}

test("rates toy: changing the key rate unlocks questions", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["rates"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".rates-toy");
  for (let i = 0; i < MAX_STORY_STEPS && (await toy.count()) === 0; i += 1) await next.click();

  await expect(toy).toBeVisible();
  const quiz = page.locator(".lesson-body .row.nav .btn:not(.btn-toy)");
  await expect(quiz).toBeDisabled();
  const slider = toy.locator('input[type="range"]');
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(quiz).toBeEnabled();
  await expect(toy.locator(".rates-meter-track")).toHaveCount(2);
});

test("spice trade toy: sea route and summer wind unlock questions", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["spicetrade"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);

  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".spicetrade-wrap").first();
  for (let i = 0; i < MAX_STORY_STEPS && (await toy.count()) === 0; i += 1) await next.click();

  const quiz = page.locator(".lesson-body .row.nav .btn:not(.btn-toy)");
  await expect(toy).toBeVisible();
  await expect(quiz).toBeDisabled();
  await toy.getByRole("button", { name: "Use sea route", exact: true }).click();
  await toy.getByRole("button", { name: "Use summer wind", exact: true }).click();
  await expect(toy.locator(".spicetrade-ready")).toBeVisible();
  await expect(quiz).toBeEnabled();

  const widths = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    window.innerWidth,
  ]);
  expect(widths[0]).toBe(widths[1]);
});

for (const id of LESSON_IDS) {
  for (const lang of LANGS) {
    test(`lesson: ${id} story to toy in ${lang}`, async ({ page }) => {
      const step = await steps(page, `lesson-${id}-${lang}`);
      // A badge for this lesson makes it the one "done" stop, so it is open on the trail.
      await fakeFamily(page, { kids: [{ lang, badges: [id] }] });
      await openTrail(page);

      await expect(page.locator(".map-stone-done")).toHaveCount(1);
      await page.locator(".map-stone-done").scrollIntoViewIfNeeded();
      await step();
      await openLessonFromMap(page);

      await expect(page.locator(".lesson-title")).toBeVisible();
      await page
        .getByRole("button", {
          name: ({ en: "Settings", de: "Einstellungen", pl: "Ustawienia" } as const)[lang],
          exact: true,
        })
        .click();
      await expect(
        page.getByRole("button", { name: lang.toUpperCase(), exact: true }),
      ).toHaveAttribute("aria-pressed", "true");
      await page.keyboard.press("Escape");
      const dots = page.locator(".dots");
      await expect(dots).toHaveAttribute("aria-label", /^1 \/ \d+$/);
      await step();

      // Walk the story until the toy shows up.
      const toy = page.locator(".lesson-body .stage-wrap").first();
      const next = page.getByRole("button", { name: LABEL.next[lang], exact: true });
      let clicks = 0;
      while ((await toy.count()) === 0) {
        expect(clicks, "story should reach the toy").toBeLessThan(MAX_STORY_STEPS);
        await expect(page.locator(".lesson-body .hello")).not.toBeEmpty();
        await next.click();
        clicks += 1;
        await step();
      }

      // Toy screen: the quiz stays locked until the child plays.
      await expect(toy).toBeVisible();
      await expect(page.locator(".lesson-body .row.nav .btn:not(.btn-toy)")).toBeDisabled();
      if (id === "bonds") {
        await expect(toy.locator('input[type="range"]')).toBeVisible();
        await expect(toy.getByRole("button").first()).toBeEnabled();
      }
      expect(clicks).toBeGreaterThan(1);
    });
  }
}

test("gold toy: storm vault unlocks questions", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["gold"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".gold-toy");
  for (let i = 0; i < MAX_STORY_STEPS && (await toy.count()) === 0; i += 1) await next.click();
  const quiz = page.locator(".lesson-body .row.nav .btn:not(.btn-toy)");
  await expect(quiz).toBeDisabled();
  await toy.getByRole("button", { name: "Start storm", exact: true }).click();
  for (let i = 0; i < 3; i += 1)
    await toy.getByRole("button", { name: "Place one coin", exact: true }).click();
  await expect(quiz).toBeEnabled();
});
