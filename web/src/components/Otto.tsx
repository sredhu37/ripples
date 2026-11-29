import { byName } from "./kitSvg";

/** Otto's poses from the design kit (docs/design-kit/screens/otto-character-sheet.png). */
export const OTTO_POSES = ["avatar", "cheer", "encourage", "point", "think", "wave"] as const;
export type OttoPose = Exclude<(typeof OTTO_POSES)[number], "avatar">;

const SVG = byName(
  import.meta.glob<string>("../kit/otto/*.svg", { query: "?raw", import: "default", eager: true }),
);

/** Below this height the kit uses the round avatar instead of a full pose. */
export const AVATAR_BELOW = 64;

interface OttoProps {
  /** Height in px. */
  size?: number;
  /**
   * wave: greeting; point: explaining, a question is open; cheer: right answer;
   * encourage: wrong answer, try again; think: Otto wonders. Never sad or angry.
   */
  pose?: OttoPose;
}

/** Otto the otter, drawn from the kit's SVG. */
export function Otto({ size = 140, pose = "wave" }: OttoProps) {
  const avatar = size < AVATAR_BELOW;
  const name = avatar ? "avatar" : pose;
  // Poses are 160 x 180, the avatar is square.
  const width = avatar ? size : Math.round((size * 160) / 180);
  return (
    <span
      className={`otto otto-${name}`}
      role="img"
      aria-label="Otto the otter"
      data-pose={name}
      style={{ width, height: size }}
      // Static files from web/src/kit, checked against the kit by kit.test.ts.
      dangerouslySetInnerHTML={{ __html: SVG[`otto-${name}`] }}
    />
  );
}
