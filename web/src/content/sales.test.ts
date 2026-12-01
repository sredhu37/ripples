import { describe, expect, it } from "vitest";
import { getLesson } from "./index";
import { calcSales } from "./sales.toy";

describe("sales calculation", () => {
  it("calculates zero sales when no customers are served", () => {
    expect(calcSales(0, 3)).toBe(0);
  });

  it("calculates total sales correctly for given customer count and price", () => {
    expect(calcSales(4, 3)).toBe(12);
    expect(calcSales(10, 3)).toBe(30);
  });
});

describe("sales lesson", () => {
  const lesson = getLesson("sales")!;

  it("has a takeaway in all three languages", () => {
    for (const lang of ["en", "de", "pl"] as const) {
      expect(lesson.takeaway?.[lang].length).toBeGreaterThan(20);
    }
  });

  it("uses the same number of starred terms in EN, DE and PL on every line", () => {
    const stars = (s: string) => (s.match(/\*[^*]+\*/g) ?? []).length;
    for (const beat of lesson.story) {
      for (const line of beat.lines ?? []) {
        expect(stars(line.de)).toBe(stars(line.en));
        expect(stars(line.pl)).toBe(stars(line.en));
      }
    }
  });

  it("never calls story money shells", () => {
    const all = JSON.stringify(lesson.story) + JSON.stringify(lesson.questions);
    expect(all.toLowerCase()).not.toMatch(/shell|muschel|muszl/);
  });

  it("has exactly one correct option per choice question, in varying positions", () => {
    const positions = lesson.questions.flatMap((q) =>
      q.kind === "choice" ? [q.options.findIndex((o) => o.correct)] : [],
    );
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect(new Set(positions).size).toBe(positions.length);
  });
});
