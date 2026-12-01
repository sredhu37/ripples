import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import bread from "../kit/objects/bread.svg";
import breadGone from "../kit/objects/bread-gone.svg";
import coin from "../kit/objects/coin.svg";
import fish from "../kit/objects/fish.svg";
import shoe from "../kit/objects/shoe.svg";
import bulb from "../kit/icons/bulb.svg";

const text = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

/** A flat winter coat, 40 wide and 44 high before scaling. */
export function Coat({
  x,
  y,
  scale = 1,
  faded = false,
}: {
  x: number;
  y: number;
  scale?: number;
  faded?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={faded ? 0.45 : 1}>
      <path
        d="M10 4 L30 4 L40 14 L40 36 L32 36 L32 44 L8 44 L8 36 L0 36 L0 14 Z"
        fill="var(--color-accent)"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M20 4 L20 44" stroke="var(--color-ink)" strokeWidth="3" />
      <circle cx="26" cy="20" r="2.5" fill="var(--color-sun)" />
      <circle cx="26" cy="30" r="2.5" fill="var(--color-sun)" />
    </g>
  );
}

/** A row of coats; the last `faded` ones are drawn pale (not used). */
function CoatRow({
  count,
  x,
  y,
  gap = 46,
  scale = 1,
  faded = 0,
}: {
  count: number;
  x: number;
  y: number;
  gap?: number;
  scale?: number;
  faded?: number;
}) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Coat key={i} x={x + i * gap} y={y} scale={scale} faded={i >= count - faded} />
      ))}
    </>
  );
}

function Desk({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x + 14} y={y + 22} width="14" height="40" fill="#a86f3c" />
      <rect x={x + 122} y={y + 22} width="14" height="40" fill="#a86f3c" />
      <rect
        x={x}
        y={y}
        width="150"
        height="22"
        rx="8"
        fill="#a86f3c"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
    </g>
  );
}

function Village({ x, y, tint, title }: { x: number; y: number; tint: string; title: string }) {
  return (
    <Pop x={x} y={y}>
      <rect width="190" height="84" rx="22" fill={tint} stroke="var(--color-ink)" strokeWidth="4" />
      <text className="diagram-name" x="95" y="28" textAnchor="middle">
        {title}
      </text>
    </Pop>
  );
}

export function DeskDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "One desk plans the town",
        "Ein Schreibtisch plant",
        "Jedno biurko planuje",
      )}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-teal-tint)" />
      {step >= 1 && (
        <>
          <CastPerson who="Moss" mood="think" x={50} y={50} size={150} />
          <Desk x={50} y={150} />
        </>
      )}
      {step >= 2 && (
        <>
          <rect
            x="318"
            y="48"
            width="272"
            height="100"
            rx="22"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="4"
          />
          <image href={bread} x="336" y="62" width="72" height="72" />
          <image href={shoe} x="424" y="62" width="72" height="72" />
          <image href={fish} x="506" y="62" width="72" height="72" />
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[215, 150]} to={[308, 110]} />
        </>
      )}
      {step >= 4 && (
        <TermChip x={330} y={178} w={220}>
          {text(lang, "communism", "Kommunismus", "komunizm")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function PlanDiagram({ lang, step }: DiagramProps) {
  const hill = text(lang, "Hill Village", "Bergdorf", "Wioska w górach");
  const harbor = text(lang, "Harbor Village", "Hafendorf", "Wioska w porcie");
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Eight coats, two villages",
        "Acht Mäntel, zwei Dörfer",
        "Osiem płaszczy, dwie wioski",
      )}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-sun-tint)" />
      {step >= 1 && (
        <>
          <CastPerson who="Moss" mood="happy" x={46} y={90} size={130} />
          <Pop x={184} y={50}>
            <rect
              width="124"
              height="112"
              rx="22"
              fill="var(--color-surface)"
              stroke="var(--color-ink)"
              strokeWidth="4"
            />
            <CoatRow count={4} x={14} y={14} gap={27} scale={0.6} />
            <CoatRow count={4} x={14} y={62} gap={27} scale={0.6} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Village x={390} y={46} tint="var(--color-river-light)" title={hill} />
          <Village x={390} y={146} tint="var(--color-meadow)" title={harbor} />
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[316, 96]} to={[382, 88]} />
          <Arrow from={[316, 120]} to={[382, 188]} />
          <CoatRow count={4} x={412} y={78} gap={38} scale={0.66} />
          <CoatRow count={4} x={412} y={178} gap={38} scale={0.66} />
        </>
      )}
      {step >= 4 && (
        <TermChip x={160} y={178} w={190}>
          {text(lang, "central plan", "zentraler Plan", "centralny plan")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function MissDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Cold and warm villages",
        "Kaltes und warmes Dorf",
        "Zimna i ciepła wioska",
      )}
    >
      <rect x="30" y="28" width="280" height="212" rx="34" fill="var(--color-river-light)" />
      <rect x="330" y="28" width="280" height="212" rx="34" fill="var(--color-meadow)" />
      {step >= 1 && <CastPerson who="Pim" mood="sad" x={50} y={44} size={120} />}
      {step >= 2 && (
        <>
          <CoatRow count={4} x={62} y={178} gap={52} />
          <Pop x={168} y={64}>
            <rect width="134" height="52" rx="26" fill="var(--color-accent)" />
            <text className="chip-text" x="67" y="35" textAnchor="middle">
              {text(lang, "2 too few", "2 fehlen", "brakuje 2")}
            </text>
          </Pop>
        </>
      )}
      {step >= 3 && <CastPerson who="Pip" mood="happy" x={350} y={44} size={120} />}
      {step >= 4 && (
        <>
          <CoatRow count={4} x={362} y={178} gap={52} faded={2} />
          <Pop x={468} y={64}>
            <rect width="134" height="52" rx="26" fill="var(--color-teal)" />
            <text className="chip-text" x="67" y="35" textAnchor="middle">
              {text(lang, "2 left over", "2 übrig", "2 zbywają")}
            </text>
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

export function KnowledgeDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "A desk far from the villages",
        "Ein Schreibtisch weit weg",
        "Biurko daleko od wiosek",
      )}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-surface-sunken)" />
      {step >= 1 && <CastPerson who="Moss" mood="think" x={44} y={50} size={120} />}
      {step >= 2 && (
        <>
          <path
            d="M175 140 L330 140"
            stroke="var(--color-ink-muted)"
            strokeWidth="6"
            strokeDasharray="4 16"
            strokeLinecap="round"
          />
          <text
            x="252"
            y="122"
            textAnchor="middle"
            fontSize="44"
            fontWeight="800"
            fill="var(--color-accent)"
          >
            ?
          </text>
        </>
      )}
      {step >= 3 && (
        <>
          <CastPerson who="Pim" mood="sad" x={350} y={72} size={100} />
          <CastPerson who="Pip" mood="happy" x={480} y={72} size={100} />
          <image href={bulb} x="376" y="30" width="48" height="48" />
          <image href={bulb} x="506" y="30" width="48" height="48" />
        </>
      )}
      {step >= 4 && (
        <TermChip x={190} y={184} w={260}>
          {text(lang, "local knowledge", "Wissen vor Ort", "wiedza z miejsca")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function ShortageDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "An empty bread shelf", "Ein leeres Brotregal", "Pusta półka z chlebem")}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-accent-tint)" />
      {step >= 1 && (
        <>
          <rect x="60" y="58" width="250" height="14" rx="7" fill="#a86f3c" />
          <rect x="60" y="150" width="250" height="14" rx="7" fill="#a86f3c" />
          <image href={breadGone} x="76" y="80" width="68" height="68" />
          <image href={breadGone} x="156" y="80" width="68" height="68" />
          <image href={breadGone} x="236" y="80" width="68" height="68" />
        </>
      )}
      {step >= 2 && (
        <>
          <CastPerson who="Finn" mood="sad" x={330} y={84} size={110} />
          <CastPerson who="Sam" mood="sad" x={410} y={84} size={110} />
          <CastPerson who="Bea" mood="sad" x={490} y={84} size={110} />
        </>
      )}
      {step >= 3 && (
        <TermChip x={90} y={178} w={190}>
          {text(lang, "shortage", "Mangel", "niedobór")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function TwoWaysDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Two ways to decide",
        "Zwei Wege zu entscheiden",
        "Dwa sposoby decydowania",
      )}
    >
      <rect x="30" y="28" width="280" height="212" rx="34" fill="var(--color-teal-tint)" />
      <rect x="330" y="28" width="280" height="212" rx="34" fill="var(--color-sun-tint)" />
      {step >= 1 && (
        <>
          <CastPerson who="Moss" mood="happy" x={50} y={56} size={120} />
          <Desk x={48} y={140} />
          <image href={bread} x="218" y="96" width="64" height="64" />
        </>
      )}
      {step >= 2 && (
        <>
          <CastPerson who="Bea" mood="happy" x={350} y={50} size={120} />
          <image href={bread} x="478" y="70" width="64" height="64" />
          <image href={coin} x="546" y="100" width="48" height="48" />
        </>
      )}
      {step >= 3 && (
        <Pop x={278} y={40}>
          <circle
            cx="42"
            cy="30"
            r="40"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="4"
          />
          <image href={bulb} x="16" y="4" width="52" height="52" />
        </Pop>
      )}
    </DiagramCanvas>
  );
}
