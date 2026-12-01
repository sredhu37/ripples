import { describe, expect, it } from "vitest";
import { getLesson } from "./index";
import { calcDerivativeOutcome, coins } from "./derivatives.toy";

describe("derivatives outcome", () => {
  it("shows both sides in danger without the promise in a stormy year", () => {
    expect(calcDerivativeOutcome("drought", false).beaStatus).toBe("danger");
    expect(calcDerivativeOutcome("flood", false).mayaProfitPerSack).toBe(-2);
  });

  it("the promise fixes the price at four coins in every weather", () => {
    for (const w of ["drought", "normal", "flood"] as const) {
      const o = calcDerivativeOutcome(w, true);
      expect(o.effectivePrice).toBe(4);
      expect(o.mayaStatus).toBe("safe");
      expect(o.beaStatus).toBe("safe");
    }
  });
});

describe("coin words", () => {
  it("uses the right plural in each language", () => {
    expect(coins(1, "en")).toBe("1 coin");
    expect(coins(5, "en")).toBe("5 coins");
    expect(coins(1, "de")).toBe("1 Münze");
    expect(coins(2, "de")).toBe("2 Münzen");
    expect(coins(1, "pl")).toBe("1 moneta");
    expect(coins(2, "pl")).toBe("2 monety");
    expect(coins(5, "pl")).toBe("5 monet");
    expect(coins(8, "pl")).toBe("8 monet");
  });
});

describe("derivatives lesson", () => {
  const lesson = getLesson("derivatives")!;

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

  it("has no digits in lines Otto reads aloud, so no spoken versions are needed", () => {
    const spoken = JSON.stringify(lesson.story) + JSON.stringify(lesson.toyIntro);
    expect(spoken).not.toMatch(/\d/);
  });

  it("never calls story money shells", () => {
    const all = JSON.stringify(lesson.story) + JSON.stringify(lesson.questions);
    expect(all.toLowerCase()).not.toMatch(/shell|muschel|muszl/);
  });

  it("has one correct option per choice question, in different positions", () => {
    const positions = lesson.questions.flatMap((q) =>
      q.kind === "choice" ? [q.options.findIndex((o) => o.correct)] : [],
    );
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect(new Set(positions).size).toBe(positions.length);
  });
});
