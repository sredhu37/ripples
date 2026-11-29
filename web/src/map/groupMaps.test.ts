import { describe, expect, it } from "vitest";
import { CURRICULUM_GROUPS } from "../lessons";
import { groupMaps } from "./groupMaps";

describe("group map data", () => {
  it("joins every app group and lesson to both kit map coordinates in order", () => {
    expect(groupMaps).toHaveLength(CURRICULUM_GROUPS.length);

    for (const [index, appGroup] of CURRICULUM_GROUPS.entries()) {
      const group = groupMaps[index];
      expect(group.number).toBe(index + 1);
      expect(group.lessonIds).toEqual(appGroup.lessonIds);
      expect(group.lessons.map((lesson) => lesson.id)).toEqual(appGroup.lessonIds);
      expect(group.lessons.every((lesson) => lesson.map.x >= 0 && lesson.map.y >= 0)).toBe(true);
      expect(
        group.lessons.every((lesson) => lesson.mapPortrait.x >= 0 && lesson.mapPortrait.y >= 0),
      ).toBe(true);
      expect(group.lessons.map((lesson) => lesson.map.x)).not.toEqual(
        group.lessons.map((lesson) => lesson.mapPortrait.x),
      );
    }
  });

  it("fails loudly through a complete, named map for every group", () => {
    expect(groupMaps.map((group) => group.id)).toEqual([
      "money",
      "business",
      "markets",
      "government",
      "history",
      "technology",
    ]);
    expect(groupMaps.every((group) => group.background && group.backgroundPortrait)).toBe(true);
  });
});
