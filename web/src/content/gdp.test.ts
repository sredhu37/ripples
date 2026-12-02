import { describe, expect, it } from "vitest";
import { BREAD_PRICE, FISH_PRICE, MAX_GDP, coinsWordPl, toyStep, townGdp } from "./gdp.logic";

describe("town GDP", () => {
  it("counts a sold item at its price", () => {
    expect(townGdp({ fish: 3, bread: 0, breadSold: true })).toBe(3 * FISH_PRICE);
    expect(townGdp({ fish: 0, bread: 4, breadSold: true })).toBe(4 * BREAD_PRICE);
  });

  it("adds nothing for an item that is given away", () => {
    expect(townGdp({ fish: 0, bread: 6, breadSold: false })).toBe(0);
  });

  it("adds only the sold items when both are present", () => {
    expect(townGdp({ fish: 4, bread: 5, breadSold: false })).toBe(8);
    expect(townGdp({ fish: 4, bread: 5, breadSold: true })).toBe(18);
  });

  it("has a largest possible total", () => {
    expect(townGdp({ fish: 10, bread: 10, breadSold: true })).toBe(MAX_GDP);
  });

  it("matches the sums the story tells: 6 + 8 + 8 is 22", () => {
    const finn = 3 * 2;
    const bea = 4 * 2;
    const sam = 2 * 4;
    expect([finn, bea, sam]).toEqual([6, 8, 8]);
    expect(finn + bea + sam).toBe(22);
  });
});

describe("toy prompt", () => {
  const none = { fishMoved: false, gaveAway: false, breadMovedWhileGiven: false };

  it("walks from fish to give to bread to done", () => {
    expect(toyStep(none)).toBe("fish");
    expect(toyStep({ ...none, fishMoved: true })).toBe("give");
    expect(toyStep({ ...none, fishMoved: true, gaveAway: true })).toBe("bread");
    expect(toyStep({ fishMoved: true, gaveAway: true, breadMovedWhileGiven: true })).toBe("done");
  });
});

describe("Polish coins", () => {
  it("picks the plural form", () => {
    expect(coinsWordPl(1)).toBe("moneta");
    expect(coinsWordPl(2)).toBe("monety");
    expect(coinsWordPl(4)).toBe("monety");
    expect(coinsWordPl(5)).toBe("monet");
    expect(coinsWordPl(8)).toBe("monet");
    expect(coinsWordPl(12)).toBe("monet");
    expect(coinsWordPl(22)).toBe("monety");
    expect(coinsWordPl(0)).toBe("monet");
  });
});
