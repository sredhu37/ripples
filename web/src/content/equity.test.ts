import { describe, expect, it } from "vitest";
import { calculateSplit } from "./equity.toy";

describe("equity cart split", () => {
  it("splits the profit equally after costs", () => {
    expect(calculateSplit(32)).toEqual({ sales: 32, costs: 12, profit: 20, finn: 10, mira: 10 });
  });

  it("keeps both owners at zero when costs exceed sales", () => {
    expect(calculateSplit(4)).toEqual({ sales: 4, costs: 5, profit: 0, finn: 0, mira: 0 });
  });
});
