import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, steps } from "./evidence";

const SIZES = [
  { name: "phone", width: 390, height: 844, columns: 4 },
  { name: "tablet-portrait", width: 834, height: 1194, columns: 4 },
  { name: "tablet-landscape", width: 1194, height: 834, columns: 6 },
  { name: "desktop", width: 1440, height: 900, columns: 6 },
];

/** Opens the first-kid screen: a logged-in family with no kid. */
async function openFirstKid(page: Page) {
  const api = await fakeFamily(page, { kids: [] });
  await page.goto("./");
  await expect(page.getByRole("heading", { name: "Who is learning with Otto?" })).toBeVisible();
  return api;
}

/** Number of pictures in the first row of the grid, from their positions. */
async function columns(page: Page) {
  const tops = await page
    .locator(".picture")
    .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
  return tops.filter((top) => top === tops[0]).length;
}

test("first kid: empty state, the picture grid and the disabled button", async ({ page }) => {
  const step = await steps(page, "first-kid");
  await openFirstKid(page);

  // Child wording, one short intro and the promise of more kids later.
  await expect(page.getByText("Hi, I am Otto! Type a nickname and pick a picture.")).toBeVisible();
  await expect(page.getByText("You can add more kids later.")).toBeVisible();

  // 11 people, no Otto, named for screen readers only. The first one is picked.
  const pictures = page.locator(".picture");
  await expect(pictures).toHaveCount(11);
  await expect(page.getByRole("group", { name: "Pick your picture" })).toBeVisible();
  for (let i = 1; i <= 11; i++) {
    await expect(page.getByRole("button", { name: `Picture ${i} of 11` })).toBeVisible();
  }
  await expect(page.locator(".picture-grid")).toHaveText("");
  await expect(page.getByRole("button", { name: "Picture 1 of 11" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator(".picture-tick")).toHaveCount(1);

  // The button waits for a nickname. The counter and the hint are there.
  const go = page.getByRole("button", { name: "Let's go!", exact: true });
  await expect(go).toBeDisabled();
  await expect(page.getByText("0 / 20")).toBeVisible();
  await expect(page.getByText("A real name is not needed.")).toBeVisible();
  await expect(page.getByPlaceholder("Type here")).toBeVisible();
  await step();

  // Typing a nickname enables it. A blank one does not.
  await page.getByLabel("Your nickname").fill("   ");
  await expect(go).toBeDisabled();
  await page.getByLabel("Your nickname").fill("Skye");
  await expect(page.getByText("4 / 20")).toBeVisible();
  await expect(go).toBeEnabled();

  // The larger copy next to the field follows the pick.
  const preview = page.getByRole("img", { name: "Your picture" });
  await expect(preview.locator("image")).toHaveAttribute("href", /finn-portrait-excited/);
  await page.getByRole("button", { name: "Picture 11 of 11" }).click();
  await expect(preview.locator("image")).toHaveAttribute("href", /mira-portrait-excited/);
  await expect(page.locator(".picture-tick")).toHaveCount(1);
  await step();
});

test("first kid: saves the stored avatar value and moves on to the picker", async ({ page }) => {
  const api = await openFirstKid(page);
  await page.getByLabel("Your nickname").fill("Skye");
  await page.getByRole("button", { name: "Picture 11 of 11" }).click();
  await page.getByRole("button", { name: "Let's go!", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Who is playing?" })).toBeVisible();
  expect(api.profiles.map((p) => [p.nickname, p.avatar])).toEqual([["Skye", "Mira"]]);
});

test("first kid: keyboard reaches the picture grid and Space picks", async ({ page }) => {
  await openFirstKid(page);
  await page.getByLabel("Your nickname").focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Picture 1 of 11" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Picture 2 of 11" })).toBeFocused();
  await page.keyboard.press("Space");
  await expect(page.getByRole("button", { name: "Picture 2 of 11" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("button", { name: "Picture 1 of 11" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
});

test("first kid: a failed save shows a calm yellow panel with Otto encouraging, no red", async ({
  page,
}) => {
  const step = await steps(page, "first-kid-error");
  const api = await openFirstKid(page);
  api.failWrites = true;
  await page.getByLabel("Your nickname").fill("Skye");
  await page.getByRole("button", { name: "Picture 11 of 11" }).click();
  await page.getByRole("button", { name: "Let's go!", exact: true }).click();
  const panel = page.getByRole("alert").filter({ hasText: "That did not save." });
  await expect(panel).toHaveText("That did not save. Try again in a minute.");
  await expect(page.locator(".otto")).toHaveAttribute("data-pose", "encourage");
  // Not red: the panel and its border are not in the red range.
  const colours = await panel.evaluate((el) => {
    const style = getComputedStyle(el);
    return [style.backgroundColor, style.borderTopColor, style.color];
  });
  for (const colour of colours) {
    const [r, g, b] = colour.match(/\d+/g)!.map(Number);
    expect(r > 170 && g < 100 && b < 100, `${colour} is red`).toBe(false);
  }
  await expect(panel).toHaveCSS("border-top-style", "dashed");
  // The nickname and the picture stay, and a second try works.
  await expect(page.getByLabel("Your nickname")).toHaveValue("Skye");
  await expect(page.getByRole("button", { name: "Picture 11 of 11" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await step();
  api.failWrites = false;
  await page.getByRole("button", { name: "Let's go!", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Who is playing?" })).toBeVisible();
});

for (const size of SIZES) {
  test(`first kid: fits the ${size.name} screen with ${size.columns} pictures a row`, async ({
    page,
  }) => {
    const step = await steps(page, `first-kid-${size.name}`);
    await page.setViewportSize({ width: size.width, height: size.height });
    await openFirstKid(page);
    expect(await columns(page)).toBe(size.columns);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(size.width);
    // Every picture is a round, tappable target of at least 44 px.
    const boxes = await page
      .locator(".picture")
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()));
    for (const box of boxes) {
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(Math.abs(box.width - box.height)).toBeLessThan(1);
    }
    await page.getByLabel("Your nickname").fill("Skye");
    await step();
  });
}

for (const lang of ["de", "pl"] as const) {
  test(`first kid: ${lang} text fits a 390 px phone`, async ({ page }) => {
    const step = await steps(page, `first-kid-${lang}`);
    await page.setViewportSize({ width: 390, height: 844 });
    await openFirstKid(page);
    await page.getByRole("button", { name: lang.toUpperCase(), exact: true }).click();
    await page.getByRole("textbox").fill("Skye");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    // No text is cut off: nothing inside the card or the head is wider than its box.
    const clipped = await page.evaluate(() =>
      Array.from(document.querySelectorAll("main *"))
        .filter((el) => el.children.length === 0 && el.textContent?.trim())
        .filter((el) => el.scrollWidth > el.clientWidth + 1)
        .map((el) => el.textContent),
    );
    expect(clipped).toEqual([]);
    const go = page.locator("form button[type=submit]");
    const box = await go.boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(390);
    await step();
  });
}
