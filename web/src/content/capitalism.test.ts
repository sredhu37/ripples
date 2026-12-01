import { describe, expect, it } from "vitest";
import { helperPay } from "./capitalism.diagrams";
import { isBestTown, MAX_RECIPES, MIN_RECIPES, promptStage } from "./capitalism.toy";

describe("capitalism toy", () => {
  it("pays the helper three coins with fair rules and one without", () => {
    expect(helperPay(true)).toBe(3);
    expect(helperPay(false)).toBe(1);
  });

  it("accepts only the full recipe list with fair rules on", () => {
    expect(isBestTown(MAX_RECIPES, true)).toBe(true);
    expect(isBestTown(MAX_RECIPES, false)).toBe(false);
    expect(isBestTown(MIN_RECIPES, true)).toBe(false);
    expect(isBestTown(MAX_RECIPES - 1, true)).toBe(false);
  });

  it("moves the prompt on as the child tries both controls", () => {
    expect(promptStage(false, false)).toBe(0);
    expect(promptStage(true, false)).toBe(1);
    expect(promptStage(false, true)).toBe(1);
    expect(promptStage(true, true)).toBe(2);
  });
});
