import { describe, expect, it } from "vitest";
import { calcGoldPrice } from "./gold.toy";
describe("gold toy", () => {
  it("makes the storm price higher", () => {
    expect(calcGoldPrice("storm", 3).price).toBeGreaterThan(calcGoldPrice("calm", 3).price);
  });
  it("shows bakery losses during a storm", () => {
    expect(calcGoldPrice("storm", 0).businessProfit).toBeLessThan(0);
  });
});
