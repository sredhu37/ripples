import { describe, expect, it } from "vitest";
import { CURRICULUM_GROUPS, CURRICULUM_ORDER } from "../lessons";
import { emptyProgress } from "../progress";
import { unlockedAfterCompletion } from "./completion";

describe("completion unlock", () => {
  it("uses the next visible lesson and its number within its map", () => {
    const first = CURRICULUM_GROUPS[0].lessonIds;
    const progress = { ...emptyProgress(), disabledLessons: [first[1]] };
    expect(unlockedAfterCompletion(first[0], progress, new Set())).toEqual({
      id: first[2],
      number: 2,
    });
  });

  it("crosses map boundaries and skips paused lessons", () => {
    const first = CURRICULUM_GROUPS[0].lessonIds;
    const second = CURRICULUM_GROUPS[1].lessonIds;
    const progress = { ...emptyProgress(), badges: first.slice(0, -1) };
    expect(unlockedAfterCompletion(first.at(-1)!, progress, new Set([second[0]]))).toEqual({
      id: second[1],
      number: 1,
    });
  });

  it("shows the next visible lesson on replay and nothing after the final lesson", () => {
    const last = CURRICULUM_ORDER.at(-1)!;
    expect(
      unlockedAfterCompletion(
        last,
        { ...emptyProgress(), badges: CURRICULUM_ORDER.slice(0, -1) },
        new Set(),
      ),
    ).toBeNull();
    expect(
      unlockedAfterCompletion(
        CURRICULUM_ORDER[0],
        { ...emptyProgress(), badges: [CURRICULUM_ORDER[0]] },
        new Set(),
      ),
    ).toEqual({ id: CURRICULUM_ORDER[1], number: 2 });
  });
});
