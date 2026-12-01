import { describe, expect, it } from "vitest";
import {
  isTrustTown,
  itemsBought,
  MAX_SHOPS,
  MIN_SHOPS,
  promptStage,
  shopTakesNote,
  SHOPS,
  START_SHOPS,
} from "./currencies.logic";

describe("currencies toy", () => {
  it("has three shops and starts with one taking the note", () => {
    expect(SHOPS).toHaveLength(3);
    expect(MIN_SHOPS).toBe(0);
    expect(MAX_SHOPS).toBe(3);
    expect(START_SHOPS).toBe(1);
  });

  it("buys one thing per shop that takes the note, whatever the vault does", () => {
    expect(itemsBought(0)).toBe(0);
    expect(itemsBought(2)).toBe(2);
    expect(itemsBought(3)).toBe(3);
    expect(itemsBought(7)).toBe(3);
    expect(itemsBought(-1)).toBe(0);
  });

  it("lets shops take the note in order", () => {
    expect([0, 1, 2].map((i) => shopTakesNote(i, 2))).toEqual([true, true, false]);
    expect([0, 1, 2].map((i) => shopTakesNote(i, 0))).toEqual([false, false, false]);
  });

  it("accepts only no gold swap with every shop taking the note", () => {
    expect(isTrustTown(false, MAX_SHOPS)).toBe(true);
    expect(isTrustTown(true, MAX_SHOPS)).toBe(false);
    expect(isTrustTown(false, MAX_SHOPS - 1)).toBe(false);
    expect(isTrustTown(true, MIN_SHOPS)).toBe(false);
  });

  it("moves the prompt on as the child tries both controls", () => {
    expect(promptStage(false, false)).toBe(0);
    expect(promptStage(true, false)).toBe(1);
    expect(promptStage(false, true)).toBe(1);
    expect(promptStage(true, true)).toBe(2);
  });
});
