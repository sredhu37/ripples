import { describe, expect, it } from "vitest";
import { getLesson } from "./index";
import { islandState } from "./monarchy.toy";

describe("monarchy", () => {
  it("only an absolute careless ruler cracks the roads", () => {
    expect(islandState("alone", "wise")).toEqual({ cracked: false, coins: 3 });
    expect(islandState("alone", "careless")).toEqual({ cracked: true, coins: 8 });
    expect(islandState("council", "careless")).toEqual({ cracked: false, coins: 3 });
    expect(islandState("council", "wise")).toEqual({ cracked: false, coins: 3 });
  });

  it("has a takeaway in all three languages", () => {
    const t = getLesson("monarchy")?.takeaway;
    expect(t?.en && t.de && t.pl).toBeTruthy();
  });
});
