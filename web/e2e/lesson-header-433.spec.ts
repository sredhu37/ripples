import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test("story has a read aloud header action and local story dots, not an overall lesson bar", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  await expect(
    page.locator(".lesson-head").getByRole("button", { name: "Read to me" }),
  ).toBeVisible();
  await expect(page.locator(".lesson-head .dots")).toHaveCount(0);
  await expect(page.locator(".story-dots")).toBeVisible();
});
