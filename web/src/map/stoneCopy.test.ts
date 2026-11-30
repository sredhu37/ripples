import { describe, expect, it } from "vitest";
import { CURRICULUM_ORDER } from "../lessons";
import { stoneCopy } from "./stoneCopy";

const LANGS = ["en", "de", "pl"] as const;

function hasForbiddenDash(text: string): boolean {
  return /[—–]/u.test(text);
}

describe("map stone copy", () => {
  it("covers every curriculum lesson with a translated place name", () => {
    expect(Object.keys(stoneCopy).sort()).toEqual([...CURRICULUM_ORDER].sort());
    for (const id of CURRICULUM_ORDER) {
      const copy = stoneCopy[id];
      expect(copy).toBeDefined();
      for (const lang of LANGS) expect(copy.place[lang]).toBeTruthy();
    }
  });

  it("keeps only the place name: nothing on the map shows a summary or a teaser", () => {
    for (const copy of Object.values(stoneCopy)) expect(Object.keys(copy)).toEqual(["place"]);
  });

  it("keeps every translated place name free of forbidden dashes", () => {
    for (const copy of Object.values(stoneCopy)) {
      for (const lang of LANGS) expect(hasForbiddenDash(copy.place[lang])).toBe(false);
    }
  });
});
