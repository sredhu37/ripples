import { Box } from "../components/icons";
import type { IconProps } from "../components/icons";

/**
 * Pictures only the Deficit lesson needs, drawn in code in the flat kit style.
 * Each icon sits in a 100x100 box like the shared icons. Colours are kit tokens.
 */

const INK = "var(--color-ink)";

const OBJECTS = import.meta.glob<string>("../kit/objects/*.svg", {
  eager: true,
  import: "default",
  query: "?url",
});

type ObjectName = "coin" | "coin-gone" | "coins" | "fish";

const NATIVE: Record<ObjectName, [number, number]> = {
  coin: [48, 48],
  "coin-gone": [48, 48],
  coins: [96, 72],
  fish: [84, 44],
};

/** A shared kit object (web/src/kit/objects) drawn inside an SVG diagram. `w` is the width. */
function KitObj({
  name,
  x = 0,
  y = 0,
  w,
}: {
  name: ObjectName;
  x?: number;
  y?: number;
  w?: number;
}) {
  const [nw, nh] = NATIVE[name];
  const width = w ?? nw;
  return (
    <image
      x={x}
      y={y}
      width={width}
      height={(width * nh) / nw}
      href={OBJECTS[`../kit/objects/${name}.svg`]}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    />
  );
}

interface Pos {
  x?: number;
  y?: number;
  size?: number;
}

/** Story money: the kit coin. `size` is the width and the height. */
export function Coin({ x = 0, y = 0, size = 40 }: Pos) {
  return <KitObj name="coin" x={x} y={y} w={size} />;
}

/** A coin that is gone: the kit's dashed outline. */
export function CoinGone({ x = 0, y = 0, size = 40 }: Pos) {
  return <KitObj name="coin-gone" x={x} y={y} w={size} />;
}

/** The kit's small heap of coins. `size` is the width. */
export function CoinHeap({ x = 0, y = 0, size = 80 }: Pos) {
  return <KitObj name="coins" x={x} y={y} w={size} />;
}

/** The kit fish, `size` is the width. */
export function Fish({ x = 0, y = 0, size = 60 }: Pos) {
  return <KitObj name="fish" x={x} y={y} w={size} />;
}

export function School(pos: IconProps) {
  return (
    <Box {...pos}>
      <rect x="12" y="46" width="76" height="42" rx="3" fill="var(--color-amber)" />
      <path d="M5 48 L50 20 L95 48 Z" fill="var(--color-accent)" />
      <path d="M50 20 V6" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M50 6 L66 11 L50 16 Z" fill="var(--color-sea)" />
      <circle cx="50" cy="37" r="6.5" fill="var(--color-surface)" stroke={INK} strokeWidth="2.5" />
      <path d="M50 33 V37 H54" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="42" y="62" width="16" height="26" rx="2" fill="var(--color-ink-subtle)" />
      <rect
        x="19"
        y="58"
        width="15"
        height="15"
        rx="2"
        fill="var(--color-teal-tint)"
        stroke={INK}
        strokeWidth="2.5"
      />
      <rect
        x="66"
        y="58"
        width="15"
        height="15"
        rx="2"
        fill="var(--color-teal-tint)"
        stroke={INK}
        strokeWidth="2.5"
      />
    </Box>
  );
}

/** A stretch of road on grass. */
export function Road(pos: IconProps) {
  return (
    <Box {...pos}>
      <rect x="8" y="12" width="84" height="78" rx="12" fill="var(--color-meadow)" />
      <path d="M28 90 L43 12 H57 L72 90 Z" fill="var(--color-ink-muted)" />
      <g stroke="var(--color-surface-sunken)" strokeWidth="4" strokeLinecap="round">
        <path d="M50 20 V30" />
        <path d="M50 44 V56" />
        <path d="M50 70 V82" />
      </g>
    </Box>
  );
}

/** Two trees on a patch of grass. */
export function Park(pos: IconProps) {
  return (
    <Box {...pos}>
      <ellipse cx="50" cy="86" rx="44" ry="9" fill="var(--color-meadow)" />
      <rect x="27" y="52" width="9" height="34" rx="3" fill="var(--color-ink-subtle)" />
      <circle cx="31" cy="38" r="21" fill="var(--deficit-leaf)" />
      <circle cx="19" cy="48" r="13" fill="var(--deficit-leaf)" />
      <circle cx="43" cy="46" r="13" fill="var(--deficit-leaf-dark)" />
      <rect x="68" y="58" width="8" height="28" rx="3" fill="var(--color-ink-subtle)" />
      <circle cx="72" cy="46" r="16" fill="var(--deficit-leaf)" />
      <circle cx="80" cy="54" r="9" fill="var(--deficit-leaf-dark)" />
      <circle cx="56" cy="82" r="2.5" fill="var(--color-sun)" />
      <circle cx="90" cy="80" r="2.5" fill="var(--color-accent)" />
    </Box>
  );
}

/** A stone wall with the sea in front of it. */
export function HarbourWall(pos: IconProps) {
  return (
    <Box {...pos}>
      <rect x="4" y="24" width="92" height="12" rx="4" fill="var(--color-ink-subtle)" />
      <rect x="8" y="36" width="84" height="44" rx="3" fill="var(--color-stone-locked-shadow)" />
      <g stroke="var(--color-ink-subtle)" strokeWidth="2.5" strokeLinecap="round">
        <path d="M8 51 H92" />
        <path d="M8 66 H92" />
        <path d="M36 36 V51 M66 36 V51" />
        <path d="M22 51 V66 M52 51 V66 M80 51 V66" />
        <path d="M36 66 V80 M66 66 V80" />
      </g>
      <path d="M0 82 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 V100 H0 Z" fill="var(--color-sea)" />
    </Box>
  );
}

/** A town bond: a paper with lines and a seal. */
export function Bond(pos: IconProps) {
  return (
    <Box {...pos}>
      <rect
        x="14"
        y="10"
        width="72"
        height="80"
        rx="6"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="3.5"
      />
      <g stroke="var(--color-stone-locked-shadow)" strokeWidth="4" strokeLinecap="round">
        <path d="M28 28 H72" />
        <path d="M28 42 H72" />
        <path d="M28 56 H52" />
      </g>
      <path d="M60 74 L56 94 L66 88 L76 94 L72 74 Z" fill="var(--color-accent-shadow)" />
      <circle cx="66" cy="68" r="11" fill="var(--color-accent)" />
      <circle cx="66" cy="68" r="5" fill="var(--color-accent-tint)" />
    </Box>
  );
}

/** A plan: a paper with a check list. */
export function Plan(pos: IconProps) {
  return (
    <Box {...pos}>
      <rect
        x="16"
        y="8"
        width="68"
        height="84"
        rx="6"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="3.5"
      />
      <g
        stroke="var(--deficit-leaf-dark)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M26 28 L31 33 L40 22" />
        <path d="M26 52 L31 57 L40 46" />
      </g>
      <g stroke="var(--color-stone-locked-shadow)" strokeWidth="4" strokeLinecap="round">
        <path d="M48 28 H72" />
        <path d="M48 52 H72" />
        <path d="M26 74 H72" />
      </g>
    </Box>
  );
}

/** The shared pot. `heap` is how many coins show on top (0 to 3). */
export function Pot({ heap = 0, ...pos }: IconProps & { heap?: 0 | 1 | 2 | 3 }) {
  return (
    <Box {...pos}>
      <g stroke="var(--color-teal-shadow)" strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M22 50 C8 50 8 68 24 68" />
        <path d="M78 50 C92 50 92 68 76 68" />
      </g>
      {heap >= 1 && (
        <g fill="var(--color-sun)" stroke="var(--color-sun-shadow)" strokeWidth="2">
          <circle cx="50" cy="34" r="10" />
          {heap >= 2 && <circle cx="34" cy="38" r="9" />}
          {heap >= 2 && <circle cx="66" cy="38" r="9" />}
          {heap >= 3 && <circle cx="42" cy="24" r="9" />}
          {heap >= 3 && <circle cx="60" cy="24" r="9" />}
        </g>
      )}
      <path d="M20 42 C12 66 22 90 50 90 C78 90 88 66 80 42 Z" fill="var(--color-teal)" />
      <ellipse cx="50" cy="42" rx="31" ry="9" fill="var(--color-teal-shadow)" />
      <ellipse cx="50" cy="43" rx="24" ry="5.5" fill="var(--color-teal-shadow)" />
      <path
        d="M26 58 C24 68 28 78 36 82"
        stroke="var(--color-river)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="56"
        cy="66"
        r="10"
        fill="var(--color-sun)"
        stroke="var(--color-sun-shadow)"
        strokeWidth="2.5"
      />
      <path
        d="M56 61 V71 M52 66 H60"
        stroke="var(--color-sun-shadow)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </Box>
  );
}

/** An oil lamp: the oil burns up. */
export function OilLamp(pos: IconProps) {
  return (
    <Box {...pos}>
      <path
        d="M38 58 C28 44 34 28 40 22 H60 C66 28 72 44 62 58 Z"
        fill="var(--color-teal-tint)"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M50 54 C41 46 46 36 50 28 C54 36 59 46 50 54 Z" fill="var(--color-sun)" />
      <path d="M50 54 C46 49 48 44 50 40 C52 44 54 49 50 54 Z" fill="var(--color-accent)" />
      <rect x="36" y="56" width="28" height="6" rx="2" fill="var(--color-ink-subtle)" />
      <path
        d="M22 74 C22 64 78 64 78 74 C78 86 66 92 50 92 C34 92 22 86 22 74 Z"
        fill="var(--color-amber)"
      />
      <path
        d="M78 72 C92 70 92 84 76 84"
        stroke="var(--color-sun-shadow)"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
    </Box>
  );
}

/** Water: two rows of waves. */
export function Waves(pos: IconProps) {
  return (
    <Box {...pos}>
      <g stroke="var(--color-sea)" strokeWidth="9" fill="none" strokeLinecap="round">
        <path d="M2 36 q12 -18 24 0 t24 0 t24 0 t24 0" />
        <path d="M2 68 q12 -18 24 0 t24 0 t24 0 t24 0" />
      </g>
    </Box>
  );
}

/** Green circle with a check mark. */
export function Tick(pos: IconProps) {
  return (
    <Box {...pos}>
      <circle cx="50" cy="50" r="44" fill="var(--deficit-leaf-dark)" />
      <path
        d="M27 52 L43 68 L74 34"
        stroke="var(--color-surface)"
        strokeWidth="11"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Box>
  );
}

/** Red circle with a cross. */
export function Cross(pos: IconProps) {
  return (
    <Box {...pos}>
      <circle cx="50" cy="50" r="44" fill="var(--color-accent)" />
      <path
        d="M32 32 L68 68 M68 32 L32 68"
        stroke="var(--color-surface)"
        strokeWidth="11"
        fill="none"
        strokeLinecap="round"
      />
    </Box>
  );
}

/** One block of debt: a flat teal brick. Width and height are in diagram units. */
export function DebtBrick({
  x,
  y,
  w = 100,
  h = 30,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y="3" width={w} height={h} rx="8" fill="var(--color-teal-shadow)" />
      <rect width={w} height={h} rx="8" fill="var(--color-teal)" />
    </g>
  );
}

/** One block of deficit: a flat red brick. */
export function GapBrick({
  x,
  y,
  w = 100,
  h = 30,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y="3" width={w} height={h} rx="8" fill="var(--color-accent-shadow)" />
      <rect width={w} height={h} rx="8" fill="var(--color-accent)" />
    </g>
  );
}
