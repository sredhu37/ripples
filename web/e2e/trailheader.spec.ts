import { expect, test, type Page } from "@playwright/test";
import { closeSheet, fakeFamily, openMedals, openSettings, openTrail, steps } from "./evidence";

const WIDTHS = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 820, height: 1180 },
  { width: 1194, height: 834 },
  { width: 1366, height: 900 },
];

for (const size of WIDTHS) {
  test(`map header: every control fits and is tappable at ${size.width}px`, async ({ page }) => {
    await page.setViewportSize(size);
    await fakeFamily(page);
    await page.goto("./");
    await page.getByRole("button", { name: "Ava", exact: true }).click();

    // The kid's villager is the profile switch. The name shows when there is room for it.
    const profile = page.getByRole("button", { name: "Switch profile: Ava" });
    await expect(profile).toBeVisible();
    await expect(profile.locator(".profile-face")).toHaveAttribute("data-avatar", "Finn");
    await expect(profile.locator(".profile-name")).toHaveText("Ava");
    await expect(page.getByText("Change kid")).toHaveCount(0);
    if (size.width >= 1100) {
      const clipped = await profile
        .locator(".profile-name")
        .evaluate((el) => el.scrollWidth > el.clientWidth);
      expect(clipped).toBe(false);
    }
    await expect(page.getByRole("heading", { level: 1, name: "Ripples" })).toBeVisible();

    // Progress and shells are plain pills with a spoken name, not buttons.
    const progress = page.getByRole("img", { name: "0 of 12 lessons finished" });
    const shells = page.getByRole("img", { name: "0 shells" });
    await expect(progress).toBeVisible();
    await expect(shells).toBeVisible();
    // The words after the number are hidden on small screens (innerText skips hidden text).
    const shown = (el: Element) => (el as HTMLElement).innerText.trim();
    expect(await progress.evaluate(shown)).toBe(size.width >= 800 ? "0 of 12 stones" : "0 of 12");
    expect(await shells.evaluate(shown)).toBe(size.width >= 800 ? "0 shells" : "0");
    for (const pill of [progress, shells]) {
      expect(await pill.evaluate((el) => getComputedStyle(el).cursor)).not.toBe("pointer");
      await expect(pill.locator("button, a, [tabindex]")).toHaveCount(0);
    }

    // The three icon buttons keep a spoken name. Language, sound and parents are not here.
    const icons = [
      page.getByRole("button", { name: "World Timeline" }),
      page.getByRole("button", { name: "Medals" }),
      page.getByRole("button", { name: "Settings" }),
    ];
    await expect(page.locator(".map-icon-btn")).toHaveCount(3);
    await expect(page.getByRole("button", { name: "EN", exact: true })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Sound on" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "For parents" })).toHaveCount(0);

    // No horizontal scroll.
    const widths = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      view: document.documentElement.clientWidth,
    }));
    expect(widths.scroll).toBe(widths.view);
    // The header itself does not spill out of the screen either.
    const header = await page
      .locator(".map-header")
      .evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(header).toBeLessThanOrEqual(0);

    // Every control is at least 60 px high and 44 px wide, and a click lands on it (no force).
    for (const c of [profile, ...icons]) {
      const box = await c.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(60);
      expect(box!.width).toBeGreaterThanOrEqual(44);
      await c.click({ trial: true });
    }

    // From 720 px the header is one row. A phone has two: the controls, then progress and shells
    // (at 360 px the logo mark gives way, there is no room beside three 60 px buttons).
    await page.evaluate(() => window.scrollTo(0, 0));
    const rows = await page.locator(".map-header > *").evaluateAll((els) => {
      const centers = els
        .filter((el) => el.getBoundingClientRect().width > 1)
        .map((el) => el.getBoundingClientRect().top + el.getBoundingClientRect().height / 2)
        .sort((a, b) => a - b);
      return centers.filter((c, i) => i === 0 || c - centers[i - 1] > 20).length;
    });
    expect(rows).toBe(size.width >= 720 ? 1 : 2);
    if (size.width >= 380) await expect(page.locator(".map-logo .kit-icon")).toBeVisible();

    // Tapping the profile switch opens the picker.
    await profile.click();
    await expect(page.getByRole("heading", { name: "Who is playing?" })).toBeVisible();
  });
}

for (const lang of ["de", "pl"] as const) {
  test(`map header: ${lang} text fits at 820px and 1194px`, async ({ page }) => {
    await fakeFamily(page, { kids: [{ lang, badges: ["money", "work"] }] });
    for (const width of [390, 820, 1194]) {
      await page.setViewportSize({ width, height: 834 });
      await openTrail(page);
      const over = await page.evaluate(() => ({
        page: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        header: (() => {
          const h = document.querySelector(".map-header")!;
          return h.scrollWidth - h.clientWidth;
        })(),
      }));
      expect(over, `${lang} ${width}`).toEqual({ page: 0, header: 0 });
      await page.reload();
    }
  });
}

async function focusInside(page: Page) {
  return page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'));
}

test("settings sheet: language, sound and parents, closes three ways, keeps focus", async ({
  page,
}) => {
  const step = await steps(page, "settings-sheet");
  const api = await fakeFamily(page, { kids: [{ muted: false }] });
  await openTrail(page);
  await openSettings(page);
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAttribute("aria-modal", "true");
  await expect(dialog.getByRole("button")).toHaveText([
    "Close",
    "EN",
    "DE",
    "PL",
    "Sound off",
    "For parents",
  ]);
  await step();

  // Language: EN to DE to PL, the page text follows.
  await dialog.getByRole("button", { name: "DE", exact: true }).click();
  await expect(
    page.getByText("Hallo Ava! Tippe auf den roten Stein, um zu starten."),
  ).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Einstellungen" })).toBeVisible();
  await dialog.getByRole("button", { name: "PL", exact: true }).click();
  await expect(
    page.getByText("Cześć Ava! Dotknij czerwonego kamienia, żeby zacząć."),
  ).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Ustawienia" })).toBeVisible();
  await dialog.getByRole("button", { name: "EN", exact: true }).click();
  await step();

  // Sound: the same switch as before, saved once.
  await dialog.getByRole("button", { name: "Sound off" }).click();
  await expect(dialog.getByRole("button", { name: "Sound on" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect.poll(() => api.writes.filter((w) => "muted" in (w.body as object)).length).toBe(1);

  // Close with the button, Escape and a tap outside: focus goes back to the gear each time.
  const gear = page.getByRole("button", { name: "Settings", exact: true });
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(gear).toBeFocused();
  await gear.click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(gear).toBeFocused();
  await gear.click();
  await page.mouse.click(4, 4);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(gear).toBeFocused();

  // Tab stays inside the sheet, forward and back.
  await gear.click();
  expect(await focusInside(page)).toBe(true);
  for (let i = 0; i < 9; i++) {
    await page.keyboard.press("Tab");
    expect(await focusInside(page)).toBe(true);
  }
  for (let i = 0; i < 9; i++) {
    await page.keyboard.press("Shift+Tab");
    expect(await focusInside(page)).toBe(true);
  }
  await page.keyboard.press("Escape");

  // Parents opens the maths gate.
  await openSettings(page);
  await page.getByRole("button", { name: "For parents" }).click();
  await expect(page.locator("form.panel p").first()).toContainText("×");
  await step();
});

test("medal sheet: badges and count, empty text, closes three ways, keeps focus", async ({
  page,
}) => {
  const step = await steps(page, "medal-sheet");
  await fakeFamily(page, {
    kids: [
      { nickname: "Ava", badges: ["money", "work"] },
      { nickname: "Ben", badges: [] },
    ],
  });
  await openTrail(page, "Ava");
  await openMedals(page);
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "My badges" })).toBeVisible();
  await expect(dialog.locator(".medal-count")).toHaveText(/^2 of \d+$/);
  await expect(dialog.locator(".medal-list .medal-on")).toHaveCount(2);
  await step();

  const medals = page.getByRole("button", { name: "Medals", exact: true });
  await closeSheet(page);
  await expect(medals).toBeFocused();
  await medals.click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(medals).toBeFocused();
  await medals.click();
  await page.mouse.click(4, 4);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(medals).toBeFocused();

  // Tab stays inside the sheet.
  await medals.click();
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press("Tab");
    expect(await focusInside(page)).toBe(true);
  }
  await page.keyboard.press("Escape");

  // A kid with no badge sees the empty text and no medals.
  await page.getByRole("button", { name: "Switch profile: Ava" }).click();
  await page.getByRole("button", { name: "Ben", exact: true }).click();
  await openMedals(page);
  await expect(page.locator(".medal-count")).toHaveText(/^0 of \d+$/);
  await expect(page.getByText("Your first badge is waiting")).toBeVisible();
  await expect(page.locator(".medal-list .medal")).toHaveCount(0);
  await step();
});

test("sheets: centred on a tablet, a bottom sheet on a phone", async ({ page }) => {
  await fakeFamily(page);
  await page.setViewportSize({ width: 1194, height: 834 });
  await openTrail(page);
  await openSettings(page);
  let box = (await page.getByRole("dialog").boundingBox())!;
  expect(Math.abs(box.x + box.width / 2 - 1194 / 2)).toBeLessThan(2);
  expect(box.y + box.height).toBeLessThan(834 - 20);
  await closeSheet(page);

  await page.setViewportSize({ width: 390, height: 844 });
  await openSettings(page);
  box = (await page.getByRole("dialog").boundingBox())!;
  expect(box.x).toBeLessThanOrEqual(1);
  expect(box.width).toBeGreaterThanOrEqual(389);
  expect(box.y + box.height).toBeGreaterThanOrEqual(843);
  // Sheet buttons are at least 48 px high (the language buttons are the smallest).
  for (const row of await page.getByRole("dialog").getByRole("button").all()) {
    expect((await row.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  }
});
