import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CAST, CastPerson } from "./cast";
import { illustrationUrl } from "./illustrations";

describe("illustration assets", () => {
  it("provides every saved cast ID in every supported mood and portrait", () => {
    expect(Object.keys(CAST)).toHaveLength(11);
    for (const id of Object.keys(CAST) as (keyof typeof CAST)[]) {
      for (const mood of ["happy", "sad", "think"] as const) {
        expect(illustrationUrl(id, mood, false)).toContain(".svg");
        expect(illustrationUrl(id, mood, true)).toContain(".svg");
      }
    }
  });

  it("keeps the position, size and mood of a named person", () => {
    const markup = renderToStaticMarkup(
      createElement(CastPerson, { who: "Bea", mood: "sad", x: 216, y: 4, size: 96 }),
    );
    expect(markup).toContain('x="216"');
    expect(markup).toContain('y="4"');
    expect(markup).toContain('width="96"');
    expect(markup).toContain('height="96"');
    expect(markup).toContain("bea-worried");
  });
});
