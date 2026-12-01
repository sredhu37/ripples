import { describe, expect, it } from "vitest";
import { laneEnds, personSize } from "./powertriangle.diagrams";
import { isBalanced, stateMessage, townState } from "./powertriangle.toy";

describe("powertriangle toy", () => {
  it("is balanced only when every corner is in the middle zone", () => {
    expect(isBalanced({ gov: 50, cit: 50, biz: 50 })).toBe(true);
    expect(isBalanced({ gov: 35, cit: 65, biz: 50 })).toBe(true);
    expect(isBalanced({ gov: 90, cit: 50, biz: 50 })).toBe(false);
    expect(isBalanced({ gov: 50, cit: 30, biz: 50 })).toBe(false);
  });

  it("names the corner with too much say, then the corner with too little", () => {
    expect(townState({ gov: 90, cit: 50, biz: 50 })).toBe("gov-high");
    expect(townState({ gov: 50, cit: 50, biz: 85 })).toBe("biz-high");
    expect(townState({ gov: 50, cit: 80, biz: 50 })).toBe("cit-high");
    expect(townState({ gov: 20, cit: 50, biz: 50 })).toBe("gov-low");
    expect(townState({ gov: 50, cit: 50, biz: 30 })).toBe("biz-low");
  });

  it("starts the question unbalanced and gives every state a message in all languages", () => {
    expect(townState({ gov: 90, cit: 50, biz: 50 })).not.toBe("balanced");
    for (const lang of ["en", "de", "pl"] as const) {
      for (const c of ["gov", "cit", "biz"] as const) {
        for (const s of ["high", "low"] as const) {
          expect(stateMessage(`${c}-${s}`, lang).length).toBeGreaterThan(10);
        }
      }
      expect(stateMessage("balanced", lang).length).toBeGreaterThan(10);
    }
  });
});

describe("powertriangle picture", () => {
  it("makes a person bigger with more power, and keeps the biggest inside the picture", () => {
    expect(personSize(100)).toBeGreaterThan(personSize(10));
    expect(personSize(100)).toBeLessThanOrEqual(150);
  });

  it("draws every arrow lane inside the 640 x 280 picture", () => {
    for (const a of ["gov", "cit", "biz"] as const) {
      for (const b of ["gov", "cit", "biz"] as const) {
        if (a === b) continue;
        const { from, to } = laneEnds(a, b);
        for (const p of [from, to]) {
          expect(p.x).toBeGreaterThan(0);
          expect(p.x).toBeLessThan(640);
          expect(p.y).toBeGreaterThan(0);
          expect(p.y).toBeLessThan(280);
        }
      }
    }
  });
});
