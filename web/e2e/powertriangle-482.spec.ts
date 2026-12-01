import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail, type Lang } from "./evidence";

// Issue #482: the Power Triangle lesson. The sliders resize the three people, the status line names
// what is wrong, and the widget question never locks after a wrong answer.
// Set EVIDENCE_DIR to save screenshots of every step.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

const NEXT: Record<Lang, string> = { en: "Next", de: "Weiter", pl: "Dalej" };
const READY: Record<Lang, string> = {
  en: "I'm ready for questions",
  de: "Ich bin bereit für Fragen",
  pl: "Mogę odpowiadać na pytania",
};
const BADGE: Record<Lang, string> = {
  en: "Get my badge",
  de: "Abzeichen holen",
  pl: "Odbierz odznakę",
};
const CHECK: Record<Lang, string> = {
  en: "Check",
  de: "Prüfen",
  pl: "Sprawdź",
};

async function shot(page: Page, tag: string, name: string) {
  const dir = process.env.EVIDENCE_DIR;
  if (!dir) return;
  fs.mkdirSync(dir, { recursive: true });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(dir, `${tag}-${name}.png`) });
}

async function setSlider(page: Page, index: number, value: number) {
  await page
    .locator(".pt-sliders input[type=range]")
    .nth(index)
    .evaluate((el, v) => {
      const input = el as HTMLInputElement;
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
      set.call(input, String(v));
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }, value);
}

async function walk(page: Page, lang: Lang, tag: string) {
  await fakeFamily(page, {
    kids: [{ lang, badges: ["powertriangle"], muted: true }],
  });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: NEXT[lang], exact: true });
  const ready = page.getByRole("button", { name: READY[lang] });
  const sliders = page.locator(".pt-sliders input[type=range]");
  let k = 0;
  for (let i = 0; i < 40 && (await sliders.count()) === 0; i += 1) {
    await shot(page, tag, `story-${String(k).padStart(2, "0")}`);
    k += 1;
    await next.click();
  }

  // Toy: starts balanced. Pushing Government up tips the town, bringing it back balances it.
  const status = page.locator(".pt-status");
  await expect(status).toHaveClass(/is-balanced/);
  await shot(page, tag, "toy-start");
  await setSlider(page, 0, 95);
  await expect(status).not.toHaveClass(/is-balanced/);
  await shot(page, tag, "toy-tipped");
  await setSlider(page, 0, 50);
  await expect(status).toHaveClass(/is-balanced/);
  await shot(page, tag, "toy-back");

  await ready.click();
  const choices = page.locator(".choices .choice");
  await shot(page, tag, "question-1");
  await choices.nth(0).click();
  await shot(page, tag, "question-1-wrong");
  await choices.nth(1).click();
  await next.click();
  await shot(page, tag, "question-2");
  await choices.nth(0).click();
  await shot(page, tag, "question-2-wrong");
  await choices.nth(2).click();
  await next.click();

  // Widget: the question starts with Government far too big. A wrong answer keeps it open.
  const check = page.getByRole("button", { name: CHECK[lang], exact: true });
  await expect(status).not.toHaveClass(/is-balanced/);
  await shot(page, tag, "question-3");
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await shot(page, tag, "question-3-wrong");
  await setSlider(page, 0, 55);
  await expect(status).toHaveClass(/is-balanced/);
  await check.click();
  await expect(next).toBeVisible();
  await shot(page, tag, "question-3-right");
  await next.click();
  await shot(page, tag, "after-questions");
  for (let i = 0; i < 4; i += 1) {
    if ((await next.count()) === 0) break;
    await next.click();
    await shot(page, tag, `end-${i}`);
  }
  await page.getByRole("button", { name: BADGE[lang] }).click();
  await shot(page, tag, "lesson-complete");
  await expect(page.locator(".celebration-takeaway")).toBeVisible();
}

test("powertriangle lesson, English, tablet", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "en", "en-tablet");
});

test("powertriangle lesson, English, phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await walk(page, "en", "en-phone");
});

test("powertriangle lesson, German", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "de", "de-tablet");
});

test("powertriangle lesson, Polish", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "pl", "pl-tablet");
});
