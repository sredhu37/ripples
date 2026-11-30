import { Box } from "../components/icons";
import type { IconProps } from "../components/icons";
import coinUrl from "../kit/objects/coin.svg";
import piggyUrl from "../kit/objects/piggy-bank.svg";

/**
 * Pictures that only the savings lesson needs. Same 100x100 box as the shared icons.
 * Colours are kit tokens (web/src/kit/tokens.css), so the pictures follow the kit palette.
 */

const INK = "var(--color-ink)";
const PAPER = "var(--color-surface)";
const RED = "var(--color-accent)";
const SUN = "var(--color-sun)";
const WATER_DEEP = "var(--color-sea)";
const WOOD = "var(--color-ink-muted)";

/** The kit coin (story money). */
export function KitCoin({ x = 0, y = 0, size = 48 }: IconProps) {
  return <image x={x} y={y} width={size} height={size} href={coinUrl} aria-hidden="true" />;
}

/** The kit piggy bank. Its picture is wider than tall, so it sits in the middle of the box. */
export function KitPiggy({ x = 0, y = 0, size = 100 }: IconProps) {
  return (
    <image
      x={x}
      y={y}
      width={size}
      height={size}
      href={piggyUrl}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    />
  );
}

export function Bike(pos: IconProps) {
  return (
    <Box {...pos}>
      <circle cx="22" cy="68" r="17" fill={PAPER} stroke={INK} strokeWidth="5" />
      <circle cx="78" cy="68" r="17" fill={PAPER} stroke={INK} strokeWidth="5" />
      <circle cx="22" cy="68" r="3.5" fill={INK} />
      <circle cx="78" cy="68" r="3.5" fill={INK} />
      <path
        d="M22 68 L40 40 L66 40 L48 68 Z"
        fill="none"
        stroke={RED}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M66 40 L78 68" stroke={RED} strokeWidth="6" strokeLinecap="round" />
      <path d="M31 33 H49" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M40 40 V34" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path
        d="M66 40 L61 26 H73"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="48" cy="68" r="5" fill={SUN} />
    </Box>
  );
}

/** A wrapped sweet. */
export function Candy(pos: IconProps) {
  return (
    <Box {...pos}>
      <path d="M32 50 L8 34 L8 66 Z" fill="var(--color-accent-tint)" stroke={RED} strokeWidth="3" />
      <path
        d="M68 50 L92 34 L92 66 Z"
        fill="var(--color-accent-tint)"
        stroke={RED}
        strokeWidth="3"
      />
      <circle cx="50" cy="50" r="23" fill={RED} />
      <path d="M38 36 L51 66" stroke={PAPER} strokeWidth="6" strokeLinecap="round" />
      <path d="M53 32 L64 56" stroke={PAPER} strokeWidth="6" strokeLinecap="round" />
    </Box>
  );
}

export function RainCloud(pos: IconProps) {
  return (
    <Box {...pos}>
      <path
        d="M26 62 C12 62 8 44 24 40 C24 24 46 18 54 32 C64 22 84 30 80 46 C94 48 92 62 78 62 Z"
        fill="var(--color-teal-tint)"
        stroke={WATER_DEEP}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <g stroke={WATER_DEEP} strokeWidth="5.5" strokeLinecap="round">
        <path d="M30 72 L25 86" />
        <path d="M50 72 L45 86" />
        <path d="M70 72 L65 86" />
      </g>
    </Box>
  );
}

export function Calendar(pos: IconProps) {
  return (
    <Box {...pos}>
      <rect x="12" y="20" width="76" height="68" rx="9" fill={PAPER} stroke={INK} strokeWidth="5" />
      <path d="M12 29 A9 9 0 0 1 21 20 H79 A9 9 0 0 1 88 29 V42 H12 Z" fill={RED} />
      <rect x="29" y="10" width="8" height="18" rx="4" fill={INK} />
      <rect x="63" y="10" width="8" height="18" rx="4" fill={INK} />
      <g fill="var(--color-choice-border)">
        <rect x="24" y="52" width="11" height="10" rx="2" />
        <rect x="44" y="52" width="11" height="10" rx="2" />
        <rect x="64" y="52" width="11" height="10" rx="2" />
        <rect x="24" y="69" width="11" height="10" rx="2" />
        <rect x="44" y="69" width="11" height="10" rx="2" />
      </g>
    </Box>
  );
}

/** A glass jar with coins at the bottom and a rain cloud on the front: the rainy-day jar. */
export function RainyJar(pos: IconProps) {
  return (
    <Box {...pos}>
      <path
        d="M26 28 H74 V80 Q74 90 64 90 H36 Q26 90 26 80 Z"
        fill="var(--color-teal-tint)"
        stroke={INK}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <rect x="22" y="12" width="56" height="16" rx="5" fill={WOOD} stroke={INK} strokeWidth="4" />
      <KitCoin x={29} y={62} size={26} />
      <KitCoin x={45} y={58} size={26} />
      <RainCloud x={32} y={30} size={36} />
    </Box>
  );
}

/** The piggy bank with a small bike on it: the bike savings. */
export function BikePiggy(pos: IconProps) {
  return (
    <Box {...pos}>
      <KitPiggy x={0} y={0} size={100} />
      <circle cx="72" cy="72" r="26" fill={PAPER} stroke={INK} strokeWidth="4" />
      <Bike x={51} y={51} size={42} />
    </Box>
  );
}

function bootShape() {
  return (
    <>
      <path d="M30 14 H58 V50 C58 58 72 60 84 64 C92 67 94 78 86 80 H30 Z" fill={WOOD} />
      <rect x="30" y="14" width="28" height="12" fill={INK} opacity="0.35" />
      <rect x="26" y="76" width="68" height="10" rx="5" fill={INK} />
      <g stroke={PAPER} strokeWidth="3" strokeLinecap="round">
        <path d="M58 54 L68 58" />
        <path d="M58 63 L70 67" />
      </g>
    </>
  );
}

export function Boot(pos: IconProps) {
  return <Box {...pos}>{bootShape()}</Box>;
}

/** A boot with a jagged tear in it. */
export function BrokenBoot(pos: IconProps) {
  return (
    <Box {...pos}>
      {bootShape()}
      <path
        d="M30 34 L42 40 L37 48 L50 54 L45 62 L58 68"
        stroke={PAPER}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <g stroke={RED} strokeWidth="4" strokeLinecap="round">
        <path d="M70 22 L80 12" />
        <path d="M76 34 L90 32" />
        <path d="M64 14 L64 4" />
      </g>
    </Box>
  );
}

/** Circle with a check mark: done, goal reached. */
export function CheckMark(pos: IconProps) {
  return (
    <Box {...pos}>
      <circle cx="50" cy="50" r="42" fill="var(--color-teal)" />
      <path
        d="M28 52 L44 68 L72 34"
        stroke={PAPER}
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Box>
  );
}
