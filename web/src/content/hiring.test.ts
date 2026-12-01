import { describe, expect, it } from "vitest";
import { calcHiringDay } from "./hiring.toy";

describe("hiring calculations", () => {
  it("calculates solo baker metrics", () => {
    const sunnySolo = calcHiringDay(false, "sunny");
    expect(sunnySolo.loavesSold).toBe(4);
    expect(sunnySolo.wage).toBe(0);
    expect(sunnySolo.profit).toBe(8);

    const stormySolo = calcHiringDay(false, "stormy");
    expect(stormySolo.loavesSold).toBe(2);
    expect(stormySolo.wage).toBe(0);
    expect(stormySolo.profit).toBe(4);
  });

  it("calculates hired metrics on sunny day with high capacity", () => {
    const sunnyHired = calcHiringDay(true, "sunny");
    expect(sunnyHired.loavesSold).toBe(8);
    expect(sunnyHired.wage).toBe(5);
    expect(sunnyHired.profit).toBe(11);
  });

  it("calculates hired metrics on stormy day showing fixed wage risk", () => {
    const stormyHired = calcHiringDay(true, "stormy");
    expect(stormyHired.loavesSold).toBe(2);
    expect(stormyHired.wage).toBe(5);
    expect(stormyHired.profit).toBe(-1); // 1 coin loss paid from reserves
  });
});

describe("hiring reserve", () => {
  it("needs one coin from the piggy bank on a stormy day, none on a sunny day", async () => {
    const { reserveNeeded } = await import("./hiring.toy");
    expect(reserveNeeded("stormy")).toBe(1);
    expect(reserveNeeded("sunny")).toBe(0);
  });
});

describe("hiring coin words", () => {
  it("uses the right plural in each language", async () => {
    const { coinText } = await import("./hiring.toy");
    expect(coinText(1, "en")).toBe("1 coin");
    expect(coinText(-1, "de")).toBe("-1 Münze");
    expect(coinText(5, "de")).toBe("5 Münzen");
    expect(coinText(1, "pl")).toBe("1 moneta");
    expect(coinText(4, "pl")).toBe("4 monety");
    expect(coinText(5, "pl")).toBe("5 monet");
    expect(coinText(12, "pl")).toBe("12 monet");
    expect(coinText(32, "pl")).toBe("32 monety");
  });
});
