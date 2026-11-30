import { expect, test } from "@playwright/test";
import { fakeFamily, openTrail, steps } from "./evidence";

// Design kit foundation (ADR 0018, #431): self-hosted kit fonts with the Polish letters, and
// Otto drawn from the kit in the pose that fits the moment.

const POLISH = "ąęśżźćńĄĘŚŻŹĆŃł";

test("kit: fonts come from the app and draw every Polish letter in Fredoka and Nunito", async ({
  page,
}) => {
  const step = await steps(page, "kit-fonts");
  const external: string[] = [];
  page.on("request", (r) => {
    if (/fonts\.(googleapis|gstatic)\.com/.test(r.url())) external.push(r.url());
  });
  await page.setViewportSize({ width: 1194, height: 834 });
  await fakeFamily(page, { kids: [{ nickname: "Zofia", lang: "pl", badges: [], muted: true }] });
  await openTrail(page, "Zofia");
  await expect(page.locator(".map-logo .kit-icon-ripples-logo svg")).toBeVisible();
  await expect(page.locator(".map-shells .kit-icon-shell svg")).toBeVisible();
  await page.evaluate(async () => {
    await document.fonts.load(`600 30px Fredoka`);
    await document.fonts.load(`700 30px Fredoka`);
    await document.fonts.load(`700 18px Nunito`);
    await document.fonts.ready;
  });

  // Headings use Fredoka, body text Nunito, as in the kit tokens.
  const heading = await page
    .locator("h1, h2, .logo")
    .first()
    .evaluate((el) => getComputedStyle(el).fontFamily);
  expect(heading).toMatch(/^Fredoka/);
  expect(await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toMatch(/^Nunito/);

  // A letter the font lacks falls back to monospace and then measures exactly like monospace.
  const fallbacks = await page.evaluate((letters) => {
    const ctx = document.createElement("canvas").getContext("2d")!;
    const width = (font: string, text: string) => {
      ctx.font = font;
      return ctx.measureText(text).width;
    };
    const missing: string[] = [];
    for (const [family, weight] of [
      ["Fredoka", 600],
      ["Fredoka", 700],
      ["Nunito", 700],
    ] as const) {
      for (const ch of letters) {
        const mine = width(`${weight} 40px ${family}, monospace`, ch);
        const mono = width(`${weight} 40px monospace`, ch);
        if (Math.abs(mine - mono) < 0.01) missing.push(`${family} ${weight} ${ch}`);
      }
    }
    return missing;
  }, POLISH);
  expect(fallbacks, "letters drawn by a fallback font").toEqual([]);
  expect(external, "requests to Google Fonts").toEqual([]);
  await step();
});

test("kit: Otto points at the next stone on the map, then at a question, encourages and cheers", async ({
  page,
}) => {
  const step = await steps(page, "kit-otto");
  await page.setViewportSize({ width: 1194, height: 834 });
  // Every lesson before supply_demand is done, so Continue opens it.
  await fakeFamily(page, {
    kids: [{ nickname: "Ava", lang: "en", badges: PRIOR_BADGES, muted: true }],
  });
  await openTrail(page);
  await expect(page.locator('.otto[data-pose="point"]')).toHaveCount(1);
  await expect(page.locator(".otto")).toHaveCount(1);
  await step();

  await page.locator(".continue").click();
  await expect(page.locator(".lesson-title")).toBeVisible();
  await expect(page.locator(".lesson-body .otto")).toHaveAttribute("data-pose", /^(point|think)$/);
  await step();

  const next = page.getByRole("button", { name: "Next", exact: true });
  for (let i = 0; i < 40 && (await next.isVisible()); i += 1) await next.click();
  const ready = page.getByRole("button", { name: "I'm ready for questions" });
  await expect(ready).toBeDisabled();
  await page.getByRole("button", { name: "Fewer", exact: true }).first().click();
  await expect(page.getByText("Not enough apples: price goes up!")).toBeVisible();
  await expect(ready).toBeEnabled();
  await ready.click();

  const otto = page.locator(".lesson-body .otto");
  await expect(otto).toHaveAttribute("data-pose", "point");
  const choices = page.locator(".choice");
  let sawCheer = false;
  for (let i = 0; i < (await choices.count()) && !sawCheer; i += 1) {
    await choices.nth(i).click();
    if (await page.locator(".try-again").isVisible()) {
      await expect(otto).toHaveAttribute("data-pose", "encourage");
      await step();
    } else {
      await expect(otto).toHaveAttribute("data-pose", "cheer");
      sawCheer = true;
      await step();
    }
  }
  expect(sawCheer, "one choice is right").toBe(true);
});

const PRIOR_BADGES = [
  "money",
  "work",
  "savings",
  "business",
  "equity",
  "loans",
  "banks",
  "interest",
  "taxes",
  "inflation",
  "printing",
  "rates",
  "profit",
  "sales",
  "ticketsize",
  "marketshare",
  "competition",
  "marketing",
  "hiring",
  "scale",
  "supplydemand",
  "commodities",
  "gold",
  "currencies",
  "fx",
  "stocks",
  "bonds",
  "stocksvsbonds",
  "derivatives",
  "philanthropy",
];
