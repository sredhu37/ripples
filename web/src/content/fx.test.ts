import { describe, expect, it } from "vitest";
import { getLesson } from "./index";
import { TRIPS, canAfford, leftOver, shortBy, swapCoins } from "./fx.logic";

describe("fx swap and afford check", () => {
  it("swaps whole coins only", () => {
    expect(swapCoins(600, { home: 100, away: 1 })).toBe(6);
    expect(swapCoins(600, { home: 80, away: 1 })).toBe(7);
    expect(swapCoins(6, { home: 1, away: 100 })).toBe(600);
  });

  it("same home coins and price: affordable on one rate, short on another", () => {
    const { homeCoins, price } = TRIPS.en;
    expect(canAfford(homeCoins, { home: 100, away: 1 }, price)).toBe(true);
    expect(canAfford(homeCoins, { home: 120, away: 1 }, price)).toBe(false);
  });

  it("every trip: week 1 and week 3 afford the toy, week 2 does not", () => {
    for (const trip of Object.values(TRIPS)) {
      const results = trip.rates.map((r) => canAfford(trip.homeCoins, r, trip.price));
      expect(results).toEqual([true, false, true]);
    }
  });

  it("says how much is missing in week 2 and how much is left in week 3", () => {
    expect(shortBy(600, { home: 120, away: 1 }, 6)).toBe(1);
    expect(shortBy(6, { home: 1, away: 80 }, 600)).toBe(120);
    expect(shortBy(30, { home: 1, away: 16 }, 600)).toBe(120);
    expect(leftOver(600, { home: 80, away: 1 }, 6)).toBe(1);
    expect(leftOver(6, { home: 1, away: 120 }, 600)).toBe(120);
    expect(leftOver(30, { home: 1, away: 24 }, 600)).toBe(120);
    expect(leftOver(600, { home: 100, away: 1 }, 6)).toBe(0);
    expect(shortBy(600, { home: 100, away: 1 }, 6)).toBe(0);
  });
});

describe("fx lesson", () => {
  const lesson = getLesson("fx");

  it("has a takeaway in all three languages, with no dashes", () => {
    const t = lesson?.takeaway;
    expect(t?.en && t.de && t.pl).toBeTruthy();
    expect(`${t?.en}${t?.de}${t?.pl}`).not.toMatch(/[\u2013\u2014]/);
  });

  it("has seven story beats, each with a diagram", () => {
    expect(lesson?.story).toHaveLength(7);
    expect(lesson?.story.every((b) => b.Diagram && (b.lines?.length ?? 0) >= 3)).toBe(true);
  });

  it("has three questions, one of them a widget, and the right answer is not always first", () => {
    const questions = lesson?.questions ?? [];
    expect(questions).toHaveLength(3);
    expect(questions.filter((q) => q.kind === "widget")).toHaveLength(1);
    const positions = questions.flatMap((q) =>
      q.kind === "choice" ? [q.options.findIndex((o) => o.correct)] : [],
    );
    expect(new Set(positions).size).toBe(positions.length);
  });

  it("uses the same number of starred terms on every line in all three languages", () => {
    const stars = (s: string) => (s.match(/\*[^*]+\*/g) ?? []).length;
    for (const beat of lesson?.story ?? []) {
      for (const line of beat.lines ?? []) {
        expect(stars(line.de)).toBe(stars(line.en));
        expect(stars(line.pl)).toBe(stars(line.en));
      }
    }
  });

  it("keeps story money out of the shell vocabulary and names the traveller per language", () => {
    const all = JSON.stringify(lesson?.story);
    expect(all).not.toMatch(/shell|Muschel|muszl/i);
    const lines = (lang: "en" | "de" | "pl") =>
      (lesson?.story ?? []).flatMap((b) => (b.lines ?? []).map((l) => l[lang])).join(" ");
    expect(lines("en")).toContain("Aarav");
    expect(lines("de")).toContain("Lena");
    expect(lines("pl")).toContain("Zofia");
    expect(lines("de")).not.toContain("Aarav");
    expect(lines("pl")).not.toContain("Aarav");
  });
});
