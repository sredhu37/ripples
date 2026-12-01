import type { ReactNode } from "react";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";

const INK = "var(--color-ink)";
const INK_SOFT = "var(--color-ink-muted)";
const PAPER = "var(--color-surface)";
const TEAL = "var(--color-teal)";
const SEA = "var(--color-sea)";
const ACCENT = "var(--color-accent)";
const ACCENT_TINT = "var(--color-accent-tint)";
const SUN = "var(--color-sun)";
const SUN_TINT = "var(--color-sun-tint)";
const AMBER = "var(--color-amber)";
const RIVER = "var(--color-river)";
const RIVER_LIGHT = "var(--color-river-light)";
const MEADOW = "var(--color-meadow)";
const GROUND = "var(--color-surface-sunken)";
const RUBBLE = "var(--color-stone-locked)";

/** Three parts close the gap between the banks. */
export const BRIDGE_PARTS = 3;

const pick = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

const LABEL_STYLE = {
  fill: INK,
  fontFamily: "var(--font-heading)",
  fontSize: 26,
  fontWeight: 700,
} as const;

/** A small label pill. */
function Tag({ x, y, w, children }: { x: number; y: number; w: number; children: string }) {
  return (
    <Pop x={x} y={y}>
      <rect width={w} height={44} rx={22} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <text x={w / 2} y={32} textAnchor="middle" style={LABEL_STYLE}>
        {children}
      </text>
    </Pop>
  );
}

/** Width of a Tag that fits its text. */
const tagWidth = (text: string) => Math.max(100, text.length * 15 + 36);

/** A word under a picture. */
function Caption({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <Pop x={x} y={y}>
      <text textAnchor="middle" style={LABEL_STYLE}>
        {children}
      </text>
    </Pop>
  );
}

/** A little house. Whole, or a ruin with a broken wall and no roof. `x`, `y` is the top left of a 60 x 56 box. */
export function House({
  x,
  y,
  ruin,
  scale = 1,
}: {
  x: number;
  y: number;
  ruin?: boolean;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true">
      {ruin ? (
        <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
          <path d="M4 56 L4 24 L16 30 L24 18 L34 28 L44 22 L56 36 L56 56 Z" fill={RUBBLE} />
          <path d="M24 56 L24 40 L38 40 L38 56" fill={PAPER} />
          <path d="M30 32 L26 40 L32 44" fill="none" strokeWidth={2.5} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
          <rect x={6} y={26} width={48} height={30} fill={ACCENT_TINT} />
          <path d="M0 28 L30 4 L60 28 Z" fill={ACCENT} />
          <rect x={25} y={38} width={12} height={18} fill={SEA} />
          <rect x={10} y={32} width={10} height={9} fill={PAPER} strokeWidth={2.5} />
          <rect x={40} y={32} width={10} height={9} fill={PAPER} strokeWidth={2.5} />
        </g>
      )}
    </g>
  );
}

/** A pile of coal. 60 x 40 box. */
export function CoalPile({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true">
      <path
        d="M0 40 C0 20 12 10 30 12 C48 10 60 20 60 40 Z"
        fill={INK}
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      <circle cx={20} cy={26} r={9} fill={INK_SOFT} stroke={INK} strokeWidth={3} />
      <circle cx={40} cy={30} r={8} fill={INK_SOFT} stroke={INK} strokeWidth={3} />
      <path
        d="M16 22 L20 20 M36 26 L40 25"
        stroke={PAPER}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </g>
  );
}

/** A stack of three steel beams. 60 x 40 box. */
export function SteelStack({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      stroke={INK}
      strokeWidth={3}
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {[0, 14, 28].map((dy) => (
        <g key={dy}>
          <rect x={0} y={dy} width={60} height={12} rx={2} fill={SEA} />
          <path d={`M4 ${dy + 6} H56`} fill="none" strokeWidth={2} stroke={PAPER} />
        </g>
      ))}
    </g>
  );
}

/** A small train: engine and one car. About 104 wide, 50 tall, wheels at the bottom. */
export function Train({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
        <rect x={6} y={2} width={10} height={12} fill={INK} />
        <rect x={0} y={12} width={62} height={26} rx={4} fill={ACCENT} />
        <rect x={42} y={2} width={22} height={36} rx={3} fill={ACCENT} />
        <rect x={47} y={8} width={12} height={10} fill={PAPER} strokeWidth={2.5} />
        <rect x={68} y={16} width={34} height={22} rx={3} fill={SUN} />
        <path d="M62 30 H68" fill="none" />
      </g>
      {[14, 48, 84].map((cx) => (
        <circle key={cx} cx={cx} cy={42} r={8} fill={PAPER} stroke={INK} strokeWidth={3.5} />
      ))}
    </g>
  );
}

/** A round person. The robe colour tells people apart. `x`, `y` is the top left of the box, size is its width. */
export function Person({
  x,
  y,
  size = 80,
  robe = TEAL,
  glad = true,
}: {
  x: number;
  y: number;
  size?: number;
  robe?: string;
  glad?: boolean;
}) {
  const s = size / 80;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      <path
        d="M12 80 C12 50 24 44 40 44 C56 44 68 50 68 80 Z"
        fill={robe}
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      <circle cx={40} cy={28} r={16} fill={AMBER} stroke={INK} strokeWidth={3.5} />
      <path
        d="M24 24 C24 6 56 6 56 24 C48 18 32 18 24 24 Z"
        fill={INK}
        stroke={INK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <circle cx={34} cy={30} r={2} fill={INK} />
      <circle cx={46} cy={30} r={2} fill={INK} />
      <path
        d={glad ? "M34 36 Q40 42 46 36" : "M35 39 Q40 35 45 39"}
        stroke={INK}
        strokeWidth={2.5}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

function Heart({ x, y, size = 50 }: { x: number; y: number; size?: number }) {
  const s = size / 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      <path
        d="M25 44 C6 30 2 20 6 12 C11 3 22 5 25 14 C28 5 39 3 44 12 C48 20 44 30 25 44 Z"
        fill={ACCENT}
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
    </g>
  );
}

function Star({ x, y, size = 24 }: { x: number; y: number; size?: number }) {
  const s = size / 30;
  return (
    <polygon
      transform={`translate(${x} ${y}) scale(${s})`}
      points="15,2 19,11 28,12 21,18 23,27 15,22 7,27 9,18 2,12 11,11"
      fill={SUN}
      stroke={INK}
      strokeWidth={2.5 / s}
      strokeLinejoin="round"
      aria-hidden="true"
    />
  );
}

/** Two river banks and the river between them. The banks run off the canvas. */
function Banks() {
  return (
    <g aria-hidden="true">
      <rect x={190} y={214} width={260} height={70} fill={RIVER} />
      <path
        d="M205 238 q10 -8 20 0 t20 0 M300 256 q10 -8 20 0 t20 0 M395 238 q10 -8 20 0 t20 0"
        stroke={RIVER_LIGHT}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      <rect x={-10} y={190} width={200} height={100} fill={MEADOW} stroke={INK} strokeWidth={4} />
      <rect x={450} y={190} width={200} height={100} fill={MEADOW} stroke={INK} strokeWidth={4} />
    </g>
  );
}

/** One bridge part in its place. */
function BridgePart({ index }: { index: number }) {
  const x = 194 + index * 86;
  return (
    <g aria-hidden="true">
      <rect
        x={x}
        y={190}
        width={82}
        height={22}
        rx={3}
        fill={SEA}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path
        d={`M${x + 6} 194 L${x + 41} 208 L${x + 76} 194 M${x + 6} 208 L${x + 41} 194 L${x + 76} 208`}
        stroke={PAPER}
        strokeWidth={2.5}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

/** The empty place for a bridge part. */
function EmptyPart({ index }: { index: number }) {
  const x = 194 + index * 86;
  return (
    <rect
      x={x}
      y={190}
      width={82}
      height={22}
      rx={3}
      fill="none"
      stroke={INK_SOFT}
      strokeWidth={3}
      strokeDasharray="8 6"
      aria-hidden="true"
    />
  );
}

/** A red cross over something that cannot happen. */
function Cross({ x, y, size = 40 }: { x: number; y: number; size?: number }) {
  return (
    <g stroke={ACCENT} strokeWidth={8} strokeLinecap="round" aria-hidden="true">
      <line x1={x} y1={y} x2={x + size} y2={y + size} />
      <line x1={x + size} y1={y} x2={x} y2={y + size} />
    </g>
  );
}

/**
 * The toy: two countries with a river between them. Alone, the gap stays open.
 * When they share coal and steel, bridge parts fit one by one and the train crosses.
 */
export function BridgeScene({
  lang,
  sharing,
  connected,
  bumps,
}: {
  lang: Lang;
  sharing: boolean;
  connected: number;
  bumps: number;
}) {
  const ready = connected >= BRIDGE_PARTS;
  const france = pick("France", "Frankreich", "Francja", lang);
  const germany = pick("Germany", "Deutschland", "Niemcy", lang);
  return (
    <DiagramCanvas
      label={pick(
        "Two countries and a river",
        "Zwei Länder und ein Fluss",
        "Dwa kraje i rzeka",
        lang,
      )}
    >
      <Banks />
      {[0, 1, 2].map((i) =>
        i < connected ? <BridgePart key={i} index={i} /> : <EmptyPart key={i} index={i} />,
      )}
      <House x={8} y={134} />
      <House x={572} y={134} />
      <CoalPile x={16} y={214} />
      <SteelStack x={86} y={220} />
      <CoalPile x={500} y={214} />
      <SteelStack x={568} y={220} />
      <g className="rebuilding-train" style={{ transform: `translateX(${ready ? 360 : 0}px)` }}>
        <Train x={76} y={140} />
      </g>
      <g>
        <rect
          x={20}
          y={84}
          width={tagWidth(france)}
          height={44}
          rx={22}
          fill={PAPER}
          stroke={INK}
          strokeWidth={2.5}
        />
        <text x={20 + tagWidth(france) / 2} y={116} textAnchor="middle" style={LABEL_STYLE}>
          {france}
        </text>
        <rect
          x={620 - tagWidth(germany)}
          y={84}
          width={tagWidth(germany)}
          height={44}
          rx={22}
          fill={PAPER}
          stroke={INK}
          strokeWidth={2.5}
        />
        <text x={620 - tagWidth(germany) / 2} y={116} textAnchor="middle" style={LABEL_STYLE}>
          {germany}
        </text>
      </g>
      {sharing ? (
        <g aria-hidden="true">
          <Arrow from={[150, 236]} to={[236, 236]} color={TEAL} width={5} head={14} />
          <Arrow from={[490, 236]} to={[404, 236]} color={TEAL} width={5} head={14} />
        </g>
      ) : (
        <g key={bumps} className={bumps > 0 ? "rebuilding-bump" : undefined}>
          <Cross x={300} y={150} size={40} />
        </g>
      )}
    </DiagramCanvas>
  );
}

function Ground({ y = 232 }: { y?: number }) {
  return <rect x={0} y={y} width={640} height={280 - y} fill={GROUND} />;
}

/** Beat 1: the war is over, things are broken. */
export function RuinsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={pick(
        "Broken houses and a broken bridge",
        "Kaputte Häuser und eine kaputte Brücke",
        "Zniszczone domy i zniszczony most",
        lang,
      )}
    >
      <Banks />
      {step >= 1 && (
        <Pop>
          <House x={4} y={117} scale={1.3} ruin />
          <House x={548} y={117} scale={1.3} ruin />
        </Pop>
      )}
      {step >= 1 && (
        <Tag x={24} y={12} w={100}>
          1945
        </Tag>
      )}
      {step >= 2 && (
        <Pop>
          <rect x={190} y={190} width={36} height={22} fill={SEA} stroke={INK} strokeWidth={4} />
          <rect x={414} y={190} width={36} height={22} fill={SEA} stroke={INK} strokeWidth={4} />
          <g transform="rotate(24 244 226)">
            <rect x={228} y={218} width={40} height={20} fill={SEA} stroke={INK} strokeWidth={4} />
          </g>
          <g transform="rotate(-18 392 232)">
            <rect x={372} y={224} width={40} height={20} fill={SEA} stroke={INK} strokeWidth={4} />
          </g>
          <path
            d="M470 190 V150 L482 156 L490 142 L498 190"
            fill={RUBBLE}
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <Person x={470} y={206} size={60} robe={ACCENT} glad={false} />
            <Person x={526} y={206} size={60} robe={SUN} glad={false} />
            <Person x={584} y={226} size={40} robe={TEAL} glad={false} />
          </Pop>
          <Pop>
            <Train x={88} y={140} />
          </Pop>
        </>
      )}
      {step >= 4 && (
        <TermChip x={250} y={8} w={220}>
          {pick("rebuild", "wiederaufbauen", "odbudować", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: coal and steel, and the two countries that each have their own. */
export function CoalSteelDiagram({ lang, step }: DiagramProps) {
  const bubble = (x: number, children: ReactNode) => (
    <Pop x={x} y={58}>
      <rect width={130} height={96} rx={26} fill={PAPER} stroke={INK} strokeWidth={4} />
      <path
        d="M16 94 L22 118 L44 94"
        fill={PAPER}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <rect x={14} y={91} width={32} height={7} fill={PAPER} />
      {children}
    </Pop>
  );
  return (
    <DiagramCanvas label={pick("Coal and steel", "Kohle und Stahl", "Węgiel i stal", lang)}>
      <Ground y={206} />
      {step >= 1 && (
        <Pop>
          <CoalPile x={36} y={180} scale={1.5} />
          <SteelStack x={146} y={180} scale={1.5} />
          <CoalPile x={366} y={180} scale={1.5} />
          <SteelStack x={476} y={180} scale={1.5} />
        </Pop>
      )}
      {step >= 1 && (
        <>
          <Caption x={81} y={270}>
            {pick("coal", "Kohle", "węgiel", lang)}
          </Caption>
          <Caption x={191} y={270}>
            {pick("steel", "Stahl", "stal", lang)}
          </Caption>
        </>
      )}
      {step >= 2 &&
        bubble(
          40,
          <g transform="translate(30 18)">
            <House x={0} y={6} />
            <path
              d="M72 30 q10 -10 0 -20 M86 34 q10 -12 0 -24"
              stroke={ACCENT}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
            />
          </g>,
        )}
      {step >= 3 &&
        bubble(
          462,
          <g transform="translate(12 22)">
            <Train x={0} y={0} />
          </g>,
        )}
      {step >= 4 && (
        <>
          <Pop>
            <path
              d="M320 30 V270"
              stroke={INK_SOFT}
              strokeWidth={4}
              strokeDasharray="10 8"
              fill="none"
              strokeLinecap="round"
            />
          </Pop>
          <Tag x={20} y={8} w={tagWidth(pick("France", "Frankreich", "Francja", lang))}>
            {pick("France", "Frankreich", "Francja", lang)}
          </Tag>
          <Tag
            x={620 - tagWidth(pick("Germany", "Deutschland", "Niemcy", lang))}
            y={8}
            w={tagWidth(pick("Germany", "Deutschland", "Niemcy", lang))}
          >
            {pick("Germany", "Deutschland", "Niemcy", lang)}
          </Tag>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 3: Schuman's plan, pooling coal and steel. */
export function SchumanDiagram({ lang, step }: DiagramProps) {
  const date = pick("9 May 1950", "9. Mai 1950", "9 maja 1950", lang);
  const france = pick("France", "Frankreich", "Francja", lang);
  const germany = pick("Germany", "Deutschland", "Niemcy", lang);
  return (
    <DiagramCanvas label={pick("Schuman's plan", "Schumans Plan", "Plan Schumana", lang)}>
      <Ground y={240} />
      {step >= 1 && (
        <>
          <Pop>
            <Person x={20} y={90} size={150} robe={SEA} />
          </Pop>
          <Tag x={20} y={10} w={tagWidth(date)}>
            {date}
          </Tag>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop>
            <rect
              x={270}
              y={140}
              width={210}
              height={100}
              rx={8}
              fill={SUN_TINT}
              stroke={INK}
              strokeWidth={4}
            />
            <CoalPile x={286} y={176} scale={1.3} />
            <SteelStack x={382} y={182} scale={1.3} />
          </Pop>
          <Tag x={190} y={86} w={tagWidth(france)}>
            {france}
          </Tag>
          <Tag x={600 - tagWidth(germany)} y={86} w={tagWidth(germany)}>
            {germany}
          </Tag>
          <Pop>
            <Arrow from={[262, 122]} to={[310, 148]} color={TEAL} width={5} head={14} />
            <Arrow from={[520, 122]} to={[444, 148]} color={TEAL} width={5} head={14} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <TermChip x={330} y={10} w={250}>
          {pick("pooling", "bündeln", "wspólna pula", lang)}
        </TermChip>
      )}
      {step >= 4 && (
        <>
          <Pop>
            <Person x={540} y={160} size={80} robe={AMBER} />
          </Pop>
          <Pop>
            <Arrow from={[536, 214]} to={[490, 214]} color={INK} width={5} head={14} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

const ROBES = [TEAL, SEA, ACCENT, AMBER, SUN, INK_SOFT];

/** Beat 4: six countries sign the treaty of 1951 and found the ECSC. */
export function TreatyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={pick(
        "Six countries sign a treaty",
        "Sechs Länder unterschreiben einen Vertrag",
        "Sześć krajów podpisuje traktat",
        lang,
      )}
    >
      <Ground y={268} />
      {step >= 1 && (
        <>
          <Tag x={24} y={12} w={100}>
            1951
          </Tag>
          <Pop x={250} y={12}>
            <rect width={140} height={84} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} />
            <path
              d="M18 24 H122 M18 40 H122 M18 56 H80"
              stroke={INK_SOFT}
              strokeWidth={4}
              strokeLinecap="round"
              fill="none"
            />
            <circle cx={112} cy={64} r={12} fill={ACCENT} stroke={INK} strokeWidth={3.5} />
          </Pop>
        </>
      )}
      {step >= 2 &&
        ROBES.map((robe, i) => (
          <Pop key={i}>
            <Person x={30 + i * 100} y={100} size={84} robe={robe} />
          </Pop>
        ))}
      {step >= 3 && (
        <>
          <Pop>
            <path
              d="M40 200 H600 M40 200 V190 M600 200 V190"
              stroke={SUN}
              strokeWidth={9}
              strokeLinecap="round"
              fill="none"
            />
            <CoalPile x={246} y={216} scale={1.2} />
            <SteelStack x={328} y={220} scale={1.2} />
          </Pop>
          <TermChip x={420} y={8} w={190}>
            {pick("ECSC", "EGKS", "EWWiS", lang)}
          </TermChip>
        </>
      )}
      {step >= 4 && (
        <Pop x={440} y={212}>
          <rect width={54} height={50} rx={5} fill={PAPER} stroke={INK} strokeWidth={4} />
          <path
            d="M10 14 H44 M10 26 H44 M10 38 H32"
            stroke={INK_SOFT}
            strokeWidth={4}
            strokeLinecap="round"
            fill="none"
          />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: a rebuilt bridge, and the friendship treaty of 1963. */
export function BridgeDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={pick(
        "A new bridge between two countries",
        "Eine neue Brücke zwischen zwei Ländern",
        "Nowy most między dwoma krajami",
        lang,
      )}
    >
      <Banks />
      {step >= 1 && (
        <Pop>
          <House x={8} y={123} scale={1.2} />
          <House x={548} y={123} scale={1.2} />
          <SteelStack x={30} y={222} />
          <SteelStack x={550} y={222} />
        </Pop>
      )}
      {step >= 2 && (
        <>
          <Pop>
            {[0, 1, 2].map((i) => (
              <BridgePart key={i} index={i} />
            ))}
          </Pop>
          <Pop>
            <Train x={268} y={140} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Tag x={24} y={14} w={108}>
            1963
          </Tag>
          <Pop>
            <Person x={100} y={110} size={80} robe={SEA} />
            <Person x={462} y={110} size={80} robe={ACCENT} />
          </Pop>
        </>
      )}
      {step >= 4 && (
        <>
          <Pop>
            <Heart x={295} y={80} size={50} />
          </Pop>
          <TermChip x={200} y={10} w={240}>
            {pick("reconciliation", "Versöhnung", "pojednanie", lang)}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 6: the European Union, the Nobel prize, Schengen. */
export function UnionDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={pick(
        "The European Union today",
        "Die Europäische Union heute",
        "Unia Europejska dzisiaj",
        lang,
      )}
    >
      <Ground y={250} />
      {step >= 1 && (
        <Pop x={200} y={12}>
          <rect width={240} height={150} rx={14} fill={SEA} stroke={INK} strokeWidth={4} />
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            return (
              <Star
                key={i}
                x={120 + 52 * Math.cos(angle) - 12}
                y={75 + 52 * Math.sin(angle) - 12}
                size={24}
              />
            );
          })}
        </Pop>
      )}
      {step >= 2 && (
        <>
          <Pop x={494} y={30}>
            <path
              d="M-14 62 L-24 100 L-6 92 L2 108 L10 66 Z"
              fill={ACCENT}
              stroke={INK}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
            <path
              d="M44 62 L54 100 L36 92 L28 108 L20 66 Z"
              fill={ACCENT}
              stroke={INK}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
            <circle cx={16} cy={34} r={40} fill={SUN} stroke={INK} strokeWidth={4} />
            <Star x={0} y={18} size={32} />
          </Pop>
          <Tag x={460} y={150} w={100}>
            2012
          </Tag>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <path
              d="M0 238 H200"
              stroke={INK_SOFT}
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
            />
            <rect
              x={14}
              y={176}
              width={10}
              height={62}
              fill={PAPER}
              stroke={INK}
              strokeWidth={3.5}
            />
            <g transform="rotate(-38 19 180)">
              <rect
                x={19}
                y={175}
                width={80}
                height={10}
                fill={ACCENT}
                stroke={INK}
                strokeWidth={3.5}
              />
              <path d="M44 175 V185 M70 175 V185" stroke={PAPER} strokeWidth={5} />
            </g>
            <rect
              x={96}
              y={212}
              width={74}
              height={24}
              rx={8}
              fill={SUN}
              stroke={INK}
              strokeWidth={3.5}
            />
            <circle cx={112} cy={238} r={7} fill={PAPER} stroke={INK} strokeWidth={3.5} />
            <circle cx={154} cy={238} r={7} fill={PAPER} stroke={INK} strokeWidth={3.5} />
          </Pop>
          <Tag x={14} y={118} w={tagWidth("Schengen")}>
            Schengen
          </Tag>
        </>
      )}
      {step >= 4 && (
        <Pop>
          <Person x={256} y={190} size={64} robe={SEA} />
          <Person x={320} y={190} size={64} robe={ACCENT} />
          <Heart x={305} y={168} size={30} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}
