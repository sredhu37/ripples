import { expect, test } from "@playwright/test";
import { fakeFamily, openTrail } from "./evidence";

const NAME = {
  en: "Ripples, back to the map",
  de: "Ripples, zurück zur Karte",
  pl: "Ripples, wróć na mapę",
};

for (const size of [
  { width: 390, height: 844 },
  { width: 820, height: 1180 },
  { width: 1194, height: 834 },
]) {
  test(`logo: a button that keeps the kid on the map, progress kept, at ${size.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"] }] });
    await openTrail(page);

    const logo = page.getByRole("button", { name: NAME.en });
    await expect(logo).toBeVisible();
    // Size and place inside the header, so the map's own scroll does not matter.
    const place = () =>
      logo.evaluate((el) => {
        const h = el.closest("header")!.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        return { x: r.x - h.x, y: r.y - h.y, w: r.width, h: r.height };
      });
    const before = await place();
    expect(before.h).toBeGreaterThanOrEqual(60);

    // Reachable by keyboard, with a visible focus ring.
    await logo.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(logo).toBeFocused();
    const outline = await logo.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe("none");
    // Focus does not move the header.
    expect(await place()).toEqual(before);

    // Scroll away, press Enter: back at the top of the map, badge still earned.
    await page.evaluate(() => window.scrollTo(0, 400));
    await page.keyboard.press("Enter");
    await expect(page.locator(".map-stone").first()).toBeVisible();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.getByRole("button", { name: "Medals" })).toBeVisible();
    await logo.click();
    await expect(page.getByRole("img", { name: /shell/ })).toBeVisible();
  });
}

for (const lang of ["de", "pl"] as const) {
  test(`logo: the spoken name is translated in ${lang}`, async ({ page }) => {
    await fakeFamily(page, { kids: [{ lang }] });
    await openTrail(page);
    await expect(page.getByRole("button", { name: NAME[lang] })).toBeVisible();
  });
}
