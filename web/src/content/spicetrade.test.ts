import { describe, expect, it } from "vitest";
import { calcSpiceVoyage, isFavorableSpiceRoute } from "./spicetrade.toy";

describe("spice trade route", () => {
  it("only treats the ocean route with the summer wind as favorable", () => {
    expect(isFavorableSpiceRoute("land", "winter")).toBe(false);
    expect(isFavorableSpiceRoute("land", "summer")).toBe(false);
    expect(isFavorableSpiceRoute("ocean", "winter")).toBe(false);
    expect(isFavorableSpiceRoute("ocean", "summer")).toBe(true);
  });

  it("keeps the existing route comparison for the history lesson", () => {
    expect(calcSpiceVoyage("land", "summer")).toMatchObject({
      months: 12,
      capacity: 10,
      tolls: 40,
      status: "slow",
    });
    expect(calcSpiceVoyage("ocean", "summer")).toMatchObject({
      months: 3,
      capacity: 50,
      tolls: 0,
      status: "favorable",
    });
  });
});
