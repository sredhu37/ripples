import { describe, expect, it } from "vitest";
import { CURRICULUM_ORDER } from "../lessons";
import { stoneCopy } from "./stoneCopy";

const LANGS = ["en", "de", "pl"] as const;

function hasForbiddenDash(text: string): boolean {
  return /[—–]/u.test(text);
}

describe("map stone copy", () => {
  it("covers every curriculum lesson with translated summary and teaser copy", () => {
    expect(Object.keys(stoneCopy).sort()).toEqual([...CURRICULUM_ORDER].sort());
    for (const id of CURRICULUM_ORDER) {
      const copy = stoneCopy[id];
      expect(copy).toBeDefined();
      for (const field of ["summary", "teaser"] as const) {
        for (const lang of LANGS) {
          expect(copy[field][lang]).toBeTruthy();
          expect(hasForbiddenDash(copy[field][lang])).toBe(false);
        }
      }
    }
  });

  it("keeps every translated place name free of forbidden dashes", () => {
    for (const copy of Object.values(stoneCopy)) {
      for (const lang of LANGS) expect(hasForbiddenDash(copy.place[lang])).toBe(false);
    }
  });
});
