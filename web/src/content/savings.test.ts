import { describe, expect, it } from "vitest";
import { lesson, plan } from "./savings";

describe("savings planner", () => {
  it("buys the bike after 4 weeks when saving 3 coins a week", () => {
    const p = plan(3, false, false);
    expect(p.bikeWeek).toBe(4);
    expect(p.treats).toBe(1);
  });

  it("takes 6 weeks with 2 coins and 3 weeks with 4 coins", () => {
    expect(plan(2, false, false).bikeWeek).toBe(6);
    expect(plan(4, false, false).bikeWeek).toBe(3);
    expect(plan(4, false, false).treats).toBe(0);
  });

  it("never buys the bike when saving nothing", () => {
    expect(plan(0, false, false).bikeWeek).toBeNull();
  });

  it("rain without a rainy-day jar takes coins from the bike jar", () => {
    const p = plan(3, false, true);
    expect(p.rainPaidBy).toBe("bike");
    expect(p.weeks[3].bike).toBe(9);
    expect(p.bikeWeek).toBe(5);
  });

  it("rain with a rainy-day jar leaves the bike jar alone", () => {
    const p = plan(3, true, true);
    expect(p.rainPaidBy).toBe("rainy");
    expect(p.weeks[3].rainy).toBe(1);
    expect(p.bikeWeek).toBe(4);
    expect(p.treats).toBe(0);
  });

  it("is short if the bike was bought and no rainy-day jar exists", () => {
    expect(plan(4, false, true).rainPaidBy).toBe("short");
  });

  it("limits saving to 3 coins when the rainy-day jar takes 1", () => {
    expect(plan(4, true, false).saved).toBe(3);
  });

  it("has a takeaway in all three languages", () => {
    for (const lang of ["en", "de", "pl"] as const) {
      expect(lesson.takeaway?.[lang].length).toBeGreaterThan(10);
    }
  });

  it("tells the story in 5 to 8 beats", () => {
    expect(lesson.story.length).toBeGreaterThanOrEqual(5);
    expect(lesson.story.length).toBeLessThanOrEqual(8);
  });

  it("has the same number of starred terms in EN, DE and PL on every line", () => {
    const stars = (t: string) => (t.match(/\*[^*]+\*/g) ?? []).length;
    for (const beat of lesson.story) {
      for (const line of beat.lines ?? []) {
        expect(stars(line.de)).toBe(stars(line.en));
        expect(stars(line.pl)).toBe(stars(line.en));
      }
    }
  });

  it("keeps the old Pip story numbers: 12 coin bike, 4 coin pocket money", () => {
    const all = lesson.story.map((b) => b.text.en).join(" ");
    expect(all).toContain("12 coins");
    expect(all).toContain("4 coins");
  });
});
