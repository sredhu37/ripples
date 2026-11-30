import { byName } from "./kitSvg";

/** UI icons from the design kit. Stroke icons take the text color; the others carry their own. */
export const KIT_ICON_NAMES = [
  "apple",
  "apple-empty",
  "arrow-down",
  "arrow-left",
  "arrow-right",
  "arrow-up",
  "bulb",
  "chat",
  "check",
  "chevron-right",
  "equals",
  "gear",
  "globe",
  "link-out",
  "lock",
  "medal",
  "minus",
  "otter-buyer",
  "pin",
  "plus",
  "restart",
  "ripples-logo",
  "shell",
  "speaker",
  "speaker-off",
  "storm",
  "timeline",
  "unlock",
] as const;
export type KitIconName = (typeof KIT_ICON_NAMES)[number];

const SVG = byName(
  import.meta.glob<string>("../kit/icons/*.svg", { query: "?raw", import: "default", eager: true }),
);

interface KitIconProps {
  name: KitIconName;
  size?: number | string;
  /** Spoken name; without it the icon is decoration next to a visible word. */
  label?: string;
}

export function KitIcon({ name, size = 24, label }: KitIconProps) {
  return (
    <span
      className={`kit-icon kit-icon-${name}`}
      style={{ width: size, height: size }}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      // Static files from web/src/kit, checked against the kit by kit.test.ts.
      dangerouslySetInnerHTML={{ __html: SVG[name] }}
    />
  );
}
