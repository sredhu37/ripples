import { CastPerson, Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { CastName } from "../components/cast";
import type { DiagramProps } from "../lesson/types";
import coinUrl from "../kit/objects/coin.svg";
import shoeUrl from "../kit/objects/shoe.svg";

const INK = "var(--color-ink)";
const PAPER = "var(--color-surface)";
const TEAL = "var(--color-teal)";
const ACCENT = "var(--color-accent)";
const SUN = "var(--color-sun)";
const SUN_TINT = "var(--color-sun-tint)";
const GROUND = "var(--color-ground)";
const MUTED = "var(--color-ink-subtle)";
const WOOD = "var(--color-accent-shadow)";

const alt = (en: string, de: string, pl: string, lang: DiagramProps["lang"]) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

/**
 * Old boots icon. Kept unchanged because scale.diagrams.tsx still imports it;
 * remove it when the scale lesson is redone.
 */
export function BootsIcon({ x = 0, y = 0, size = 60 }: { x?: number; y?: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 100})`}>
      <path
        d="M25 20 L55 20 L55 60 C55 65 60 70 70 70 L80 70 C85 70 90 75 90 80 L90 85 C90 90 85 95 80 95 L20 95 C15 95 10 90 10 85 L10 65 C10 40 25 25 25 20 Z"
        fill="#854d0e"
        stroke="#451a03"
        strokeWidth="3"
      />
      <line x1="15" y1="85" x2="85" y2="85" stroke="#1c1917" strokeWidth="4" />
      <circle cx="35" cy="40" r="3" fill="#fef08a" />
      <circle cx="35" cy="55" r="3" fill="#fef08a" />
    </g>
  );
}

/** Sam's boots, drawn with the kit shoe. */
export function Boots({ x, y, size = 80 }: { x: number; y: number; size?: number }) {
  return (
    <image x={x} y={y} width={size} height={(size * 52) / 80} href={shoeUrl} aria-hidden="true" />
  );
}

function Coin({ x, y, size = 40 }: { x: number; y: number; size?: number }) {
  return <image x={x} y={y} width={size} height={size} href={coinUrl} aria-hidden="true" />;
}

function Ground() {
  return <rect x="16" y="238" width="608" height="34" rx="16" fill={GROUND} />;
}

/** A painted sign on a post. `bad` greys it out and crosses it. */
function Sign({ x, y, bad = false }: { x: number; y: number; bad?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="62" y="70" width="12" height="90" rx="4" fill={WOOD} />
      <rect
        x="0"
        y="0"
        width="136"
        height="84"
        rx="12"
        fill={bad ? "var(--color-surface-sunken)" : PAPER}
        stroke={INK}
        strokeWidth="5"
      />
      <Boots x={28} y={14} size={80} />
      {bad ? (
        <path
          d="M12 12 L124 72 M124 12 L12 72"
          stroke={ACCENT}
          strokeWidth="7"
          strokeLinecap="round"
        />
      ) : (
        <path d="M28 66 H108" stroke={TEAL} strokeWidth="6" strokeLinecap="round" />
      )}
    </g>
  );
}

function Puddle({ x, y, w = 130 }: { x: number; y: number; w?: number }) {
  return <ellipse cx={x} cy={y} rx={w / 2} ry={w / 8} fill="var(--color-river)" opacity="0.9" />;
}

function Shop({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="0"
        y="40"
        width="190"
        height="130"
        rx="8"
        fill={SUN_TINT}
        stroke={INK}
        strokeWidth="5"
      />
      <path
        d="M-10 46 L95 -4 L200 46 Z"
        fill={ACCENT}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="74" y="92" width="42" height="78" rx="6" fill={WOOD} />
    </g>
  );
}

function Shelf({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width="130" height="10" rx="4" fill={WOOD} />
      <rect x="10" y="10" width="8" height="22" fill={WOOD} />
      <rect x="112" y="10" width="8" height="22" fill={WOOD} />
    </g>
  );
}

function QuestionMark({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="18" fill={PAPER} stroke={MUTED} strokeWidth="3" />
      <text
        x="0"
        y="8"
        textAnchor="middle"
        fontFamily="var(--font-heading)"
        fontWeight="700"
        fontSize="24"
        fill={MUTED}
      >
        ?
      </text>
    </g>
  );
}

export function NewBootsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Sam has made new boots that keep feet dry.",
        "Sam hat neue Stiefel gemacht, die Füße trocken halten.",
        "Sam zrobił nowe buty, które chronią stopy przed wodą.",
        lang,
      )}
    >
      <Ground />
      <Villager who="Sam" x={50} y={90} />
      {step >= 2 && (
        <Pop>
          <Puddle x={420} y={246} w={200} />
          <Boots x={360} y={150} size={120} />
          <path
            d="M392 126 q-8 -14 0 -26 q8 12 0 26 M436 120 q-8 -14 0 -26 q8 12 0 26"
            fill="var(--color-river)"
            stroke={TEAL}
            strokeWidth="2.5"
          />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={500} y={60}>
          <path
            d="M30 0 L38 20 L60 22 L43 36 L49 58 L30 46 L11 58 L17 36 L0 22 L22 20 Z"
            fill={SUN}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function EmptyShopDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The boots sit on a shelf in an empty shop. Nobody knows about them.",
        "Die Stiefel stehen im leeren Laden im Regal. Niemand weiß davon.",
        "Buty stoją na półce w pustym sklepie. Nikt o nich nie wie.",
        lang,
      )}
    >
      <Ground />
      <Shop x={40} y={60} />
      <Villager who="Sam" x={90} y={100} size={110} name="" />
      {step >= 2 && (
        <Pop>
          <Shelf x={250} y={116} />
          <Boots x={290} y={78} size={80} />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <QuestionMark x={430} y={150} />
          <QuestionMark x={490} y={120} />
          <QuestionMark x={550} y={150} />
        </>
      )}
    </DiagramCanvas>
  );
}

export function SignDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Sam paints a sign with a boot on it and hangs it at the harbor.",
        "Sam malt ein Schild mit einem Stiefel und hängt es am Hafen auf.",
        "Sam maluje szyld z butem i wiesza go w porcie.",
        lang,
      )}
    >
      <Ground />
      <Villager who="Sam" x={30} y={90} />
      {step >= 2 && (
        <Pop>
          <Sign x={250} y={36} />
        </Pop>
      )}
      {step >= 3 && (
        <TermChip x={410} y={110} w={200}>
          {alt("marketing", "Marketing", "marketing", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function FinnWearsDiagram({ lang, step }: DiagramProps) {
  const crowd: CastName[] = ["Bea", "Pim", "Pip"];
  return (
    <DiagramCanvas
      label={alt(
        "Finn walks through puddles in Sam's boots while the villagers watch.",
        "Finn geht in Sams Stiefeln durch Pfützen und die Leute sehen zu.",
        "Finn chodzi po kałużach w butach Sama, a mieszkańcy patrzą.",
        lang,
      )}
    >
      <Ground />
      <Puddle x={300} y={250} w={190} />
      <Villager who="Finn" x={110} y={80} />
      {step >= 2 && (
        <Pop>
          <Boots x={268} y={208} size={64} />
        </Pop>
      )}
      {step >= 3 && (
        <>
          {crowd.map((who, i) => (
            <Pop key={who} x={330 + i * 92} y={110}>
              <CastPerson who={who} size={100} />
            </Pop>
          ))}
          <TermChip x={380} y={10} w={200}>
            {alt("advertising", "Werbung", "reklama", lang)}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}

export function QueueDiagram({ lang, step }: DiagramProps) {
  const queue: CastName[] = ["Bea", "Pim", "Pip"];
  return (
    <DiagramCanvas
      label={alt(
        "A line of villagers waits at Sam's shop and pays coins for boots.",
        "Eine Schlange von Leuten wartet vor Sams Laden und zahlt Münzen für Stiefel.",
        "Kolejka mieszkańców czeka przed sklepem Sama i płaci monetami za buty.",
        lang,
      )}
    >
      <Ground />
      <Pop>
        <Shop x={20} y={50} />
      </Pop>
      <Villager who="Sam" x={80} y={96} size={110} name="" />
      {step >= 2 &&
        queue.map((who, i) => (
          <Pop key={who} x={250 + i * 100} y={110}>
            <CastPerson who={who} size={110} />
          </Pop>
        ))}
      {step >= 3 && (
        <>
          <Arrow from={[300, 90]} to={[220, 90]} color={INK} />
          <Coin x={320} y={40} />
          <Coin x={366} y={32} />
          <Coin x={412} y={40} />
        </>
      )}
    </DiagramCanvas>
  );
}

export function TruthDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "A true sign brings customers back. A sign with a lie loses their trust.",
        "Ein wahres Schild bringt Kunden zurück. Ein Schild mit einer Lüge verliert ihr Vertrauen.",
        "Prawdziwy szyld przyciąga klientów. Szyld z kłamstwem traci ich zaufanie.",
        lang,
      )}
    >
      <Ground />
      <Pop>
        <Sign x={50} y={50} />
      </Pop>
      {step >= 2 && (
        <Pop>
          <Sign x={250} y={50} bad />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={450} y={60}>
          <CastPerson who="Bea" size={100} />
          <Coin x={90} y={50} size={44} />
          <rect x="10" y="130" width="130" height="40" rx="20" fill={TEAL} />
          <text x="75" y="157" textAnchor="middle" className="chip-text">
            {alt("trust", "Vertrauen", "zaufanie", lang)}
          </text>
        </Pop>
      )}
    </DiagramCanvas>
  );
}
