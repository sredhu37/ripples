import { describe, expect, it } from "vitest";
import kit from "./lessons.json";

// The stones on each group map come from the kit's data. These checks catch a stone that leaves the
// map, two stones too close to tap apart, or a stone under the top bar, the stone card or Otto.
// Where the stones sit on the river is checked in the browser: web/e2e/map-geometry.spec.ts.

type Point = { x: number; y: number };
type Zone = { x1: number; y1: number; x2: number; y2: number };
type Layout = { size: { width: number; height: number }; overlayZones: Record<string, Zone> };
type Group = {
  id: string;
  lessons: { slug: string; map: Point; mapPortrait: Point }[];
  map: Layout;
  mapPortrait: Layout;
};

const groups = kit.groups as unknown as Group[];
const MIN_DISTANCE = 64;

const inside = (p: Point, z: Zone) => p.x >= z.x1 && p.x <= z.x2 && p.y >= z.y1 && p.y <= z.y2;

describe("kit map data", () => {
  it("has the six group maps", () => {
    expect(groups.map((group) => group.id)).toEqual([
      "money",
      "business",
      "markets",
      "government",
      "history",
      "technology",
    ]);
  });

  for (const [key, label] of [
    ["map", "landscape"],
    ["mapPortrait", "phone"],
  ] as const) {
    describe(`${label} map`, () => {
      it("keeps every stone inside the map", () => {
        for (const group of groups) {
          const { width, height } = group[key].size;
          for (const lesson of group.lessons) {
            const p = lesson[key];
            expect(p.x, `${group.id} ${lesson.slug} x`).toBeGreaterThanOrEqual(0);
            expect(p.x, `${group.id} ${lesson.slug} x`).toBeLessThanOrEqual(width);
            expect(p.y, `${group.id} ${lesson.slug} y`).toBeGreaterThanOrEqual(0);
            expect(p.y, `${group.id} ${lesson.slug} y`).toBeLessThanOrEqual(height);
          }
        }
      });

      it(`keeps stones at least ${MIN_DISTANCE} px apart`, () => {
        for (const group of groups) {
          const points = group.lessons.map((lesson) => ({ slug: lesson.slug, ...lesson[key] }));
          for (const [i, a] of points.entries()) {
            for (const b of points.slice(i + 1)) {
              const distance = Math.hypot(a.x - b.x, a.y - b.y);
              expect(distance, `${group.id}: ${a.slug} and ${b.slug}`).toBeGreaterThanOrEqual(
                MIN_DISTANCE,
              );
            }
          }
        }
      });
    });
  }

  it("keeps landscape stones out of the top bar, the stone card and Otto's zone", () => {
    for (const group of groups) {
      const zones = Object.entries(group.map.overlayZones);
      expect(zones.map(([name]) => name).sort()).toEqual(["otto", "stoneCard", "topBar"]);
      for (const lesson of group.lessons) {
        for (const [name, zone] of zones) {
          expect(inside(lesson.map, zone), `${group.id} ${lesson.slug} is in ${name}`).toBe(false);
        }
      }
    }
  });

  it("has a landscape map of 1194 x 834 and a phone map 390 wide", () => {
    for (const group of groups) {
      expect(group.map.size).toEqual({ width: 1194, height: 834 });
      expect(group.mapPortrait.size.width).toBe(390);
    }
  });
});
