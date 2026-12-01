import { CastPerson } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import breadGone from "../kit/objects/bread-gone.svg";

const text = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

const INK = "var(--color-ink)";

/** A flat crown. (x, y) is the top left corner of a 60 x 40 crown, scaled by s. */
export function Crown({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <polygon
        points="0,40 0,8 15,24 30,0 45,24 60,8 60,40"
        fill="var(--color-sun)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="26" r="5" fill="var(--color-accent)" stroke={INK} strokeWidth="2" />
    </g>
  );
}

function House({ x, y, w = 76, fill }: { x: number; y: number; w?: number; fill: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="64" rx="6" fill={fill} stroke={INK} strokeWidth="4" />
      <polygon
        points={`${x - 8},${y + 2} ${x + w / 2},${y - 34} ${x + w + 8},${y + 2}`}
        fill="var(--color-accent)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect
        x={x + w / 2 - 9}
        y={y + 28}
        width="18"
        height="36"
        rx="4"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="3"
      />
    </g>
  );
}

function Newspaper({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="96"
        height="72"
        rx="8"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="4"
      />
      <rect x={x + 12} y={y + 12} width="34" height="26" rx="4" fill="var(--color-river)" />
      <g stroke="var(--color-ink-subtle)" strokeWidth="5" strokeLinecap="round">
        <line x1={x + 54} y1={y + 18} x2={x + 84} y2={y + 18} />
        <line x1={x + 54} y1={y + 32} x2={x + 84} y2={y + 32} />
        <line x1={x + 12} y1={y + 50} x2={x + 84} y2={y + 50} />
        <line x1={x + 12} y1={y + 62} x2={x + 70} y2={y + 62} />
      </g>
    </g>
  );
}

function Ballot({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect
        x={x + 20}
        y={y - 6}
        width="48"
        height="30"
        rx="4"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="3"
        transform={`rotate(-8 ${x + 44} ${y + 8})`}
      />
      <rect
        x={x}
        y={y + 16}
        width="88"
        height="62"
        rx="10"
        fill="var(--color-teal)"
        stroke={INK}
        strokeWidth="4"
      />
      <rect x={x + 20} y={y + 26} width="48" height="8" rx="4" fill={INK} />
    </g>
  );
}

export function Scales({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x + 45} y1={y} x2={x + 45} y2={y + 70} />
      <line x1={x + 8} y1={y + 10} x2={x + 82} y2={y + 10} />
      <rect x={x + 22} y={y + 68} width="46" height="10" rx="5" fill="var(--color-teal)" />
      <path d={`M${x - 4} ${y + 40} h24 a12 8 0 0 1 -24 0 Z`} fill="var(--color-sun)" />
      <path d={`M${x + 70} ${y + 40} h24 a12 8 0 0 1 -24 0 Z`} fill="var(--color-sun)" />
      <path d={`M${x + 8} ${y + 10} L${x - 2} ${y + 40}`} />
      <path d={`M${x + 8} ${y + 10} L${x + 20} ${y + 40}`} />
      <path d={`M${x + 82} ${y + 10} L${x + 72} ${y + 40}`} />
      <path d={`M${x + 82} ${y + 10} L${x + 94} ${y + 40}`} />
    </g>
  );
}

/** A red cross that says "not allowed" or "does not work". Centered on (x, y). */
function Cross({ x, y, r = 34 }: { x: number; y: number; r?: number }) {
  return (
    <Pop x={x} y={y}>
      <g stroke="var(--color-accent)" strokeWidth="10" strokeLinecap="round">
        <line x1={-r} y1={-r} x2={r} y2={r} />
        <line x1={-r} y1={r} x2={r} y2={-r} />
      </g>
    </Pop>
  );
}

function Drop({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -18 C12 -2 14 6 8 14 C3 20 -3 20 -8 14 C-14 6 -12 -2 0 -18 Z"
      fill="var(--color-river)"
      stroke="var(--color-sea)"
      strokeWidth="3"
    />
  );
}

/** The ground strip with the water pipe underneath. The street is at y = 195. */
function Underground() {
  return (
    <>
      <path
        d="M30 195 H610 V206 a34 34 0 0 1 -34 34 H64 a34 34 0 0 1 -34 -34 Z"
        fill="var(--color-stone-locked)"
      />
      <rect x="30" y="193" width="580" height="5" fill={INK} />
      <rect
        x="50"
        y="205"
        width="540"
        height="22"
        rx="11"
        fill="var(--color-teal)"
        stroke={INK}
        strokeWidth="4"
      />
    </>
  );
}

function Crack({ x }: { x: number }) {
  return (
    <polyline
      points={`${x - 14},206 ${x - 4},216 ${x + 4},208 ${x + 14},226`}
      fill="none"
      stroke="var(--color-accent)"
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  );
}

function Puddle({ x, w }: { x: number; w: number }) {
  return (
    <Pop x={x} y={188}>
      <ellipse rx={w} ry="12" fill="var(--color-river)" stroke="var(--color-sea)" strokeWidth="4" />
    </Pop>
  );
}

function Wrench({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <g transform="rotate(-35)" stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <rect x="-8" y="-6" width="16" height="64" rx="8" fill="var(--color-sun)" />
        <circle cx="0" cy="-10" r="17" fill="var(--color-sun)" />
        <rect x="-6" y="-34" width="12" height="20" fill="var(--color-teal-tint)" stroke="none" />
      </g>
    </Pop>
  );
}

function Check({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <circle r="24" fill="var(--color-meadow)" stroke={INK} strokeWidth="4" />
      <path
        d="M-11 0 L-3 9 L12 -9"
        fill="none"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Pop>
  );
}

export function TownRulerDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "A town and its ruler",
        "Eine Stadt und ihr Herrscher",
        "Miasto i jego władca",
      )}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-sun-tint)" />
      <path
        d="M30 205 H610 V206 a34 34 0 0 1 -34 34 H64 a34 34 0 0 1 -34 -34 Z"
        fill="var(--color-river-light)"
      />
      <rect x="30" y="203" width="580" height="4" fill={INK} />
      {step >= 1 && (
        <Pop>
          <House x={70} y={140} fill="var(--color-surface)" />
          <House x={160} y={140} fill="var(--color-surface-sunken)" />
          <House x={250} y={140} fill="var(--color-surface)" />
        </Pop>
      )}
      {step >= 2 && (
        <Pop>
          <Crown x={460} y={55} s={1.8} />
          <Arrow from={[445, 110]} to={[345, 150]} />
        </Pop>
      )}
      {step >= 3 && (
        <TermChip x={70} y={50} w={250}>
          {text(lang, "dictatorship", "Diktatur", "dyktatura")}
        </TermChip>
      )}
      {step >= 4 && (
        <Pop>
          <g opacity="0.55">
            <Scales x={480} y={150} />
          </g>
          <Cross x={525} y={185} r={28} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function SilencedDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "The paper and the vote stop",
        "Zeitung und Wahl enden",
        "Gazeta i głosowanie znikają",
      )}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-teal-tint)" />
      {step >= 1 && (
        <>
          <CastPerson who="Sam" mood="happy" x={50} y={80} size={150} />
          <CastPerson who="Finn" mood="happy" x={160} y={80} size={150} />
          <Pop x={330} y={118}>
            <Newspaper x={0} y={0} />
          </Pop>
        </>
      )}
      {step >= 2 && <Cross x={378} y={154} r={38} />}
      {step >= 3 && (
        <>
          <Pop x={475} y={112}>
            <Ballot x={0} y={0} />
          </Pop>
          <Cross x={519} y={152} r={38} />
        </>
      )}
    </DiagramCanvas>
  );
}

export function LeakDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "A cracked water pipe",
        "Ein gesprungenes Wasserrohr",
        "Pęknięta rura z wodą",
      )}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-teal-tint)" />
      <Underground />
      {step >= 1 && (
        <>
          <CastPerson who="Sam" mood={step >= 3 ? "sad" : "think"} x={50} y={45} size={150} />
          <Puddle x={370} w={44} />
        </>
      )}
      {step >= 2 && (
        <Pop>
          <Crack x={370} />
          <Drop x={370} y={168} s={0.9} />
        </Pop>
      )}
      {step >= 3 && <Crown x={510} y={80} s={1.4} />}
      {step >= 4 && (
        <>
          <CastPerson who="Finn" mood="sad" x={150} y={45} size={150} />
          <Bubble x={250} y={50} w={110} h={64} tail="bottom-left">
            <text
              x="55"
              y="44"
              textAnchor="middle"
              fontSize="40"
              fontWeight="800"
              fill={INK}
              letterSpacing="4"
            >
              ...
            </text>
          </Bubble>
        </>
      )}
    </DiagramCanvas>
  );
}

export function FloodDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Water fills the cellars",
        "Wasser füllt die Keller",
        "Woda zalewa piwnice",
      )}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-teal-tint)" />
      <Underground />
      <Crack x={370} />
      <Puddle x={370} w={step >= 1 ? 80 : 44} />
      {step >= 2 && (
        <Pop>
          <House x={210} y={131} w={96} fill="var(--color-surface)" />
          <rect
            x="210"
            y="198"
            width="96"
            height="38"
            rx="6"
            fill="var(--color-river)"
            stroke={INK}
            strokeWidth="3"
          />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <CastPerson who="Bea" mood="sad" x={445} y={45} size={150} />
          <image href={breadGone} x="535" y="108" width="76" height="76" />
        </>
      )}
      {step >= 4 && (
        <>
          <Crown x={60} y={110} s={1.2} />
          <Bubble x={44} y={36} w={90} h={56} tail="bottom-left">
            <text x="45" y="42" textAnchor="middle" fontSize="38" fontWeight="800" fill={INK}>
              ?
            </text>
          </Bubble>
        </>
      )}
    </DiagramCanvas>
  );
}

export function FreeTownDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "A free town fixes the pipe",
        "Eine freie Stadt repariert das Rohr",
        "Wolne miasto naprawia rurę",
      )}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-meadow)" />
      <Underground />
      {step >= 1 && (
        <>
          <CastPerson who="Sam" mood={step >= 5 ? "happy" : "think"} x={50} y={45} size={150} />
          {step < 5 && <Puddle x={370} w={44} />}
          {step < 5 && <Crack x={370} />}
        </>
      )}
      {step >= 2 && (
        <Bubble x={170} y={46} w={110} h={64} tail="bottom-left">
          <g transform="translate(55 34)">
            <Drop x={0} y={4} s={1.3} />
          </g>
        </Bubble>
      )}
      {step >= 3 && (
        <TermChip x={310} y={46} w={270}>
          {text(lang, "freedom of speech", "Meinungsfreiheit", "wolność słowa")}
        </TermChip>
      )}
      {step >= 4 && step < 5 && (
        <>
          <Pop x={480} y={112}>
            <Newspaper x={0} y={0} />
          </Pop>
          <Wrench x={425} y={150} />
        </>
      )}
      {step >= 5 && <Check x={370} y={166} />}
    </DiagramCanvas>
  );
}

export function SafeguardsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Rules that keep power in check",
        "Regeln gegen zu viel Macht",
        "Zasady pilnujące władzy",
      )}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-sun-tint)" />
      {step >= 1 && (
        <TermChip x={175} y={44} w={290}>
          {text(lang, "safeguards", "Schutzregeln", "zabezpieczenia")}
        </TermChip>
      )}
      {step >= 2 && (
        <Pop>
          <Scales x={80} y={115} />
          <Label x={125} y={228}>
            {text(lang, "Courts", "Gerichte", "Sądy")}
          </Label>
        </Pop>
      )}
      {step >= 3 && (
        <Pop>
          <Newspaper x={272} y={125} />
          <Label x={320} y={228}>
            {text(lang, "Free press", "Freie Presse", "Wolna prasa")}
          </Label>
        </Pop>
      )}
      {step >= 4 && (
        <Pop>
          <Ballot x={452} y={118} />
          <Label x={496} y={228}>
            {text(lang, "Elections", "Wahlen", "Wybory")}
          </Label>
        </Pop>
      )}
    </DiagramCanvas>
  );
}
