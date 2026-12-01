import { describe, expect, it } from "vitest";
import {
  DOMINO_COUNT,
  SHOP_DOMINOES,
  bailoutUsed,
  fallenCount,
  fallenWith,
  outcome,
  shopsAreSafe,
  shopsStanding,
} from "./bailouts.logic";

describe("bailouts domino logic", () => {
  it("topples the whole row with no buffer", () => {
    expect(fallenCount(0)).toBe(DOMINO_COUNT);
    expect(shopsAreSafe(0)).toBe(false);
  });

  it("saves 2 dominoes per buffer step and never fewer than 1 falls", () => {
    expect(fallenCount(1)).toBe(6);
    expect(fallenCount(2)).toBe(4);
    expect(fallenCount(4)).toBe(1);
    expect(fallenCount(99)).toBe(1);
    expect(fallenCount(-5)).toBe(DOMINO_COUNT);
  });

  it("protects the shops from buffer 3 up", () => {
    expect(shopsAreSafe(2)).toBe(false);
    expect(shopsAreSafe(3)).toBe(true);
    expect(shopsAreSafe(4)).toBe(true);
  });

  it("a bailout stops the fall only when the buffer is too small", () => {
    expect(bailoutUsed(0, true)).toBe(true);
    expect(bailoutUsed(3, true)).toBe(false);
    expect(bailoutUsed(0, false)).toBe(false);
    expect(fallenWith(0, true)).toBe(0);
    expect(fallenWith(0, false)).toBe(DOMINO_COUNT);
    expect(fallenWith(3, true)).toBe(fallenCount(3));
  });

  it("counts the shops left standing", () => {
    expect(shopsStanding(0, false)).toBe(0);
    expect(shopsStanding(2, false)).toBe(SHOP_DOMINOES - 1);
    expect(shopsStanding(3, false)).toBe(SHOP_DOMINOES);
    expect(shopsStanding(0, true)).toBe(SHOP_DOMINOES);
  });

  it("names who saved the shops", () => {
    expect(outcome(4, false)).toBe("buffer");
    expect(outcome(4, true)).toBe("buffer");
    expect(outcome(1, true)).toBe("bailout");
    expect(outcome(1, false)).toBe("fall");
  });
});
