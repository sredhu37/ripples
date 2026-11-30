/**
 * How the river map is laid out and scaled. The map is a picture in kit pixels (the "stage");
 * the whole stage is scaled with one factor, so stones, labels, Otto and the card never move
 * on their own. Spec: docs/design-kit/README.md, section Map.
 */

export type MapMode = "landscape" | "tablet" | "phone";

/** Kit breakpoints by viewport width: phone < 600, tablet portrait 600 to 1023, landscape >= 1024. */
export function modeForWidth(viewportWidth: number): MapMode {
  if (viewportWidth >= 1024) return "landscape";
  if (viewportWidth >= 600) return "tablet";
  return "phone";
}

export const STAGE_LANDSCAPE = { width: 1194, height: 834 } as const;

/** Stone diameter in stage pixels at scale 1 (kit: 64 landscape, 56 phone). */
export const STONE_BASE: Record<MapMode, number> = { landscape: 64, tablet: 64, phone: 56 };

/** The smallest a tappable thing may be on screen, in CSS px. */
export const MIN_TAP = 44;

/** Stone diameter in stage pixels: never under `MIN_TAP` on screen. */
export function stoneSize(mode: MapMode, scale: number): number {
  return Math.max(STONE_BASE[mode], MIN_TAP / scale);
}

interface ScaleInput {
  mode: MapMode;
  /** Width of the box the map may use, in CSS px. 0 or less means not measured yet. */
  frameWidth: number;
  /** Height from the top of the map to the bottom of the viewport, in CSS px. */
  availableHeight: number;
  stage: { width: number; height: number };
}

/**
 * The scale of the stage. Phone and tablet portrait fill the frame width. Landscape also fits the
 * whole map into the viewport height. Not measured yet (no layout, as in jsdom): 1.
 */
export function stageScale({ mode, frameWidth, availableHeight, stage }: ScaleInput): number {
  if (!(frameWidth > 0)) return 1;
  const byWidth = frameWidth / stage.width;
  if (mode !== "landscape") return byWidth;
  // A very short window still gets a readable map; the page scrolls instead.
  const byHeight = Math.max(availableHeight, 320) / stage.height;
  return Math.min(byWidth, byHeight);
}
