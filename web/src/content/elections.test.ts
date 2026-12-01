import { describe, expect, it } from "vitest";
import { flipVote, START_VOTES, tally, winner } from "./elections.toy";

describe("elections toy", () => {
  it("starts with the story result, three to two for the pier", () => {
    expect(tally(START_VOTES)).toEqual({ pier: 3, pavilion: 2 });
    expect(winner(START_VOTES)).toBe("pier");
  });

  it("lets one changed vote turn the result around", () => {
    const next = flipVote(START_VOTES, "Finn");
    expect(tally(next)).toEqual({ pier: 2, pavilion: 3 });
    expect(winner(next)).toBe("pavilion");
  });

  it("does not change the other votes", () => {
    const next = flipVote(START_VOTES, "Bea");
    expect(next.Finn).toBe("pier");
    expect(START_VOTES.Bea).toBe("pavilion");
  });

  it("reports a tie", () => {
    expect(winner({ A: "pier", B: "pavilion" })).toBe("tie");
  });
});
