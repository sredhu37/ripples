import { describe, expect, it } from "vitest";
import { choices, shopperSpot } from "./marketshare.diagrams";
import { calcMarketShare, promptStage } from "./marketshare.toy";

describe("marketshare calculations", () => {
  it("calculates percentages for equal split", () => {
    const stats = calcMarketShare(5, 10);
    expect(stats.finnPercent).toBe(50);
    expect(stats.claraPercent).toBe(50);
  });

  it("calculates percentages for 7-3 split", () => {
    const stats = calcMarketShare(7, 10);
    expect(stats.finnPercent).toBe(70);
    expect(stats.claraPercent).toBe(30);
  });

  it("calculates 100-0 and 0-100 shares", () => {
    expect(calcMarketShare(10, 10).claraPercent).toBe(0);
    expect(calcMarketShare(0, 10).claraPercent).toBe(100);
  });
});

describe("marketshare picture", () => {
  it("sends the first shoppers to Finn, the next to Clara, the rest wait", () => {
    expect(choices(7, 3).join("")).toBe("fffffffccc");
    expect(choices(5, 3).join("")).toBe("fffffcccnn");
    expect(choices(0, 0).join("")).toBe("nnnnnnnnnn");
  });

  it("keeps every shopper inside the 640 x 280 picture, with no two on the same spot", () => {
    for (const [f, c] of [
      [10, 0],
      [0, 10],
      [5, 5],
      [7, 3],
      [3, 0],
    ]) {
      const list = choices(f, c);
      const spots = list.map((_, i) => shopperSpot(i, list, true));
      for (const s of spots) {
        expect(s.x).toBeGreaterThan(10);
        expect(s.x).toBeLessThan(630);
        expect(s.y).toBeLessThanOrEqual(280);
      }
      expect(new Set(spots.map((s) => `${s.x},${s.y}`)).size).toBe(10);
    }
  });

  it("puts shoppers in one row before a stall opens", () => {
    const list = choices(0, 0);
    const ys = new Set(list.map((_, i) => shopperSpot(i, list, false).y));
    expect(ys.size).toBe(1);
  });
});

describe("marketshare toy prompt", () => {
  it("moves on as the child tries both directions", () => {
    expect(promptStage(false, false)).toBe(0);
    expect(promptStage(true, false)).toBe(1);
    expect(promptStage(false, true)).toBe(1);
    expect(promptStage(true, true)).toBe(2);
  });
});
