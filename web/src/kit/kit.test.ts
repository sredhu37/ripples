import { describe, expect, it } from "vitest";
import { KIT_ICON_NAMES } from "../components/KitIcon";
import { OTTO_POSES } from "../components/Otto";

// The app uses the kit's files, not redrawn copies (ADR 0018). Fails when a copy drifts.
// Vite needs the glob options written out in every call.
const mine = {
  tokens: import.meta.glob<string>("./tokens.css", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
  otto: import.meta.glob<string>("./otto/*.svg", { query: "?raw", import: "default", eager: true }),
  icons: import.meta.glob<string>("./icons/*.svg", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
  maps: import.meta.glob<string>("./maps/*.svg", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
  lessons: import.meta.glob<string>("./lessons.json", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
};
const kit = {
  tokens: import.meta.glob<string>("../../../docs/design-kit/tokens/tokens.css", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
  otto: import.meta.glob<string>("../../../docs/design-kit/assets/otto/*.svg", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
  icons: import.meta.glob<string>("../../../docs/design-kit/assets/icons/*.svg", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
  maps: import.meta.glob<string>("../../../docs/design-kit/assets/illustrations/map-*.svg", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
  lessons: import.meta.glob<string>("../../../docs/design-kit/content/lessons.json", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
};
const fontsCss = import.meta.glob<string>("./fonts/fonts.css", {
  query: "?raw",
  import: "default",
  eager: true,
})["./fonts/fonts.css"];
const fontFiles = Object.keys(import.meta.glob("./fonts/*.woff2")).map((p) => p.slice(8));

const byFile = (files: Record<string, string>) =>
  Object.fromEntries(Object.entries(files).map(([p, text]) => [p.replace(/^.*\//, ""), text]));
const groupMapFiles = (files: Record<string, string>) =>
  Object.fromEntries(Object.entries(files).filter(([p]) => !p.includes("map-background")));

describe("design kit copies", () => {
  for (const part of ["tokens", "otto", "icons", "maps", "lessons"] as const) {
    it(`${part}: same files as docs/design-kit, byte for byte`, () => {
      const kitFiles = byFile(kit[part]);
      const mineFiles = byFile(mine[part]);
      const expected = part === "maps" ? groupMapFiles(kitFiles) : kitFiles;
      const actual = part === "maps" ? groupMapFiles(mineFiles) : mineFiles;
      expect(Object.keys(expected).length).toBeGreaterThan(0);
      for (const text of Object.values(expected)) expect(text.length).toBeGreaterThan(100);
      expect(actual).toEqual(expected);
    });
  }

  it("illustration files match the source kit", () => {
    const app = import.meta.glob<string>("./{people,objects}/**/*.svg", {
      query: "?raw",
      import: "default",
      eager: true,
    });
    const kit = import.meta.glob<string>(
      "../../../docs/design-kit/assets/illustrations/{people,objects}/**/*.svg",
      { query: "?raw", import: "default", eager: true },
    );
    const normalize = (files: Record<string, string>) =>
      Object.fromEntries(
        Object.entries(files).map(([path, text]) => [
          path.slice(
            path.indexOf("/people/") >= 0 ? path.indexOf("/people/") : path.indexOf("/objects/"),
          ),
          text,
        ]),
      );
    expect(Object.keys(app)).toHaveLength(101);
    expect(normalize(app)).toEqual(normalize(kit));
  });

  it("every Otto pose and icon name has its file", () => {
    expect(OTTO_POSES.map((p) => `otto-${p}.svg`).sort()).toEqual(
      Object.keys(byFile(mine.otto)).sort(),
    );
    expect(KIT_ICON_NAMES.map((n) => `${n}.svg`).sort()).toEqual(
      Object.keys(byFile(mine.icons)).sort(),
    );
  });

  it("fonts.css points at the built font files", () => {
    const urls = [...fontsCss.matchAll(/url\("\.\/([^"]+)"\)/g)].map((m) => m[1]).sort();
    expect(urls).toEqual(["Fredoka-600.woff2", "Fredoka-700.woff2", "Nunito.woff2"]);
    expect(fontFiles.sort()).toEqual(urls);
  });
});
