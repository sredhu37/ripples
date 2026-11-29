/**
 * Inline markup of a kit SVG (web/src/kit/). The root <svg> loses its fixed width, height and
 * label: the wrapping element sizes and labels it.
 */
export function inlineSvg(raw: string): string {
  return raw.replace(/^<svg[^>]*>/, (tag) =>
    tag
      .replace(/\s(?:width|height|role|aria-label|aria-hidden)="[^"]*"/g, "")
      .replace("<svg", '<svg aria-hidden="true" focusable="false"'),
  );
}

/** Files of one kit folder by base name: "./otto/otto-wave.svg" becomes "otto-wave". */
export function byName(files: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(files).map(([path, raw]) => [
      path.replace(/^.*\//, "").replace(/\.svg$/, ""),
      inlineSvg(raw),
    ]),
  );
}
