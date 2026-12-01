import type { ReactNode } from "react";
import { Box } from "../components/icons";
import type { IconProps } from "../components/icons";

/** Flat SVG icons only the Inflation lesson needs. Each sits in a 100x100 box and uses the kit colours. */

const INK = "var(--color-ink)";
const SURFACE = "var(--color-surface)";
export const RISE = "var(--color-accent)";
export const FALL = "var(--color-teal)";
const CONE = "#D9954A";
const CONE_LINE = "#B8742E";
const SCOOP = "#F2A7A0";
const SCOOP_LIGHT = "#FBD2CE";

/** A cone with a pink scoop. `half` shows half a scoop (the other half dashed). `opacity` fades it out. */
export function IceCream({
  half,
  opacity = 1,
  ...pos
}: IconProps & { half?: boolean; opacity?: number }) {
  return (
    <Box {...pos}>
      <g opacity={opacity}>
        <path
          d="M30 54 L70 54 L50 96 Z"
          fill={CONE}
          stroke={CONE_LINE}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M40 64 H60 M44 76 H56" stroke={CONE_LINE} strokeWidth="3" strokeLinecap="round" />
        {half ? (
          <>
            <path d="M50 10 A26 26 0 0 0 50 62 Z" fill={SCOOP} />
            <circle
              cx="50"
              cy="36"
              r="26"
              fill="none"
              stroke={INK}
              strokeWidth="3"
              strokeDasharray="6 5"
            />
          </>
        ) : (
          <>
            <circle cx="50" cy="36" r="26" fill={SCOOP} />
            <path d="M26 50 C30 60 38 56 42 52 Z" fill={SCOOP} />
          </>
        )}
        <path
          d="M30 28 C32 22 36 18 41 16"
          stroke={SCOOP_LIGHT}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </Box>
  );
}

/** A milk carton. */
export function Milk(pos: IconProps) {
  return (
    <Box {...pos}>
      <path
        d="M28 34 L50 10 L72 34 Z"
        fill="var(--color-teal-tint)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect
        x="28"
        y="34"
        width="44"
        height="58"
        rx="3"
        fill={SURFACE}
        stroke={INK}
        strokeWidth="4"
      />
      <path d="M50 48 C42 60 42 70 50 74 C58 70 58 60 50 48 Z" fill="var(--color-sea)" />
    </Box>
  );
}

/** Three sugar cubes. */
export function Sugar(pos: IconProps) {
  const cube = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect
        x={x}
        y={y}
        width="36"
        height="30"
        rx="5"
        fill={SURFACE}
        stroke="var(--color-ink-subtle)"
        strokeWidth="3"
      />
      <path
        d={`M${x + 6} ${y + 8} H${x + 18}`}
        stroke="var(--color-surface-sunken)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
  return (
    <Box {...pos}>
      {cube(12, 62)}
      {cube(52, 62)}
      {cube(32, 30)}
    </Box>
  );
}

/** A glass jar with coins in it. */
export function Jar(pos: IconProps) {
  return (
    <Box {...pos}>
      <rect x="26" y="8" width="48" height="14" rx="5" fill="var(--color-accent-shadow)" />
      <path
        d="M30 22 H70 V82 Q70 92 60 92 H40 Q30 92 30 82 Z"
        fill="var(--color-teal-tint)"
        fillOpacity="0.8"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <g fill="#EDAE3A" stroke="#B9822A" strokeWidth="3">
        <circle cx="42" cy="80" r="9" />
        <circle cx="58" cy="80" r="9" />
        <circle cx="50" cy="64" r="9" />
        <circle cx="42" cy="48" r="9" />
        <circle cx="58" cy="48" r="9" />
      </g>
    </Box>
  );
}

/** A thick arrow pointing up (price rises) or down (price falls). */
export function Trend({ down, color, ...pos }: IconProps & { down?: boolean; color?: string }) {
  const c = color ?? (down ? FALL : RISE);
  return (
    <Box {...pos}>
      <g transform={down ? "rotate(180 50 50)" : undefined}>
        <polygon
          points="50,10 86,50 64,50 64,90 36,90 36,50 14,50"
          fill={c}
          stroke={c}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
    </Box>
  );
}

/** A door with a handle: a worker leaving. */
export function Door(pos: IconProps) {
  return (
    <Box {...pos}>
      <rect
        x="22"
        y="8"
        width="56"
        height="86"
        rx="4"
        fill="var(--color-accent-shadow)"
        stroke={INK}
        strokeWidth="4"
      />
      <rect x="32" y="20" width="36" height="30" rx="3" fill="var(--color-accent)" opacity="0.7" />
      <circle cx="66" cy="60" r="4.5" fill="var(--color-sun)" />
    </Box>
  );
}

/** A clock: time passes. */
export function Clock(pos: IconProps) {
  return (
    <Box {...pos}>
      <circle cx="50" cy="50" r="40" fill={SURFACE} stroke={INK} strokeWidth="6" />
      <path
        d="M50 24 V50 L68 60"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Box>
  );
}

/** A price tag. Put a coin picture or a trend arrow in `children` (drawn in the 100x100 box). */
export function PriceTagShape({ children, ...pos }: IconProps & { children?: ReactNode }) {
  return (
    <Box {...pos}>
      <path
        d="M8 50 L30 20 H90 V80 H30 Z"
        fill={SURFACE}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="50" r="6" fill="var(--color-river-light)" stroke={INK} strokeWidth="4" />
      {children}
    </Box>
  );
}
