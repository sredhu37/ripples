import { CastPerson } from "../components/cast";
import type { CastName } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { Mood } from "../components/icons";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import { coinWord, MAX_DEMAND, MAX_SUPPLY, priceFor } from "./scarcity_prices.logic";
import type { Thing } from "./scarcity_prices.logic";
import "./scarcity_prices.css";

const FILES = import.meta.glob<string>("../kit/objects/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

const WOOD = "var(--color-accent-shadow)";
const COUNTER_TOP = "var(--color-accent)";
const CARDBOARD = "var(--color-amber)";
const INK = "var(--color-ink)";

export function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

/** Story money: the kit coin. `size` is the width. */
function Coin({ x = 0, y = 0, size = 34 }: { x?: number; y?: number; size?: number }) {
  return (
    <image
      x={x}
      y={y}
      width={size}
      height={size}
      href={FILES["../kit/objects/coin.svg"]}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    />
  );
}

function Person({
  who,
  x,
  y = 80,
  size = 146,
  mood = "happy",
  name,
}: {
  who: CastName;
  x: number;
  y?: number;
  size?: number;
  mood?: Mood;
  name?: string;
}) {
  return (
    <Pop x={x} y={y}>
      <CastPerson who={who} size={size} mood={mood} />
      {name !== "" && (
        <text className="diagram-name" x={size / 2} y={size + 26} textAnchor="middle">
          {name ?? who}
        </text>
      )}
    </Pop>
  );
}

function Ground() {
  return <rect x="-600" y="226" width="1840" height="54" fill="var(--color-meadow)" />;
}

/** A price pill: a coin and a number. `x` and `y` are its top left, it is 96 wide. */
function Price({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <Pop x={x} y={y}>
      <rect
        width="96"
        height="42"
        rx="21"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="3"
      />
      <Coin x={8} y={4} size={34} />
      <text className="scp-price" x="66" y="29" textAnchor="middle">
        {n}
      </text>
    </Pop>
  );
}

function Sparkle({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <path
      d={`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`}
    />
  );
}

/** A cardboard box with tape. `x` and `y` are the top left, `s` scales it (native 50 x 40). */
function Box({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect
        width="50"
        height="40"
        rx="4"
        fill={CARDBOARD}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect
        x="20"
        width="10"
        height="16"
        fill="var(--color-sun-tint)"
        stroke={INK}
        strokeWidth="2"
      />
    </g>
  );
}

/** A river pebble. The odd one has three bumps. Native size about 38 x 26. */
function Pebble({ x, y, s = 1, odd = false }: { x: number; y: number; s?: number; odd?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse
        cx="19"
        cy="14"
        rx="18"
        ry="12"
        fill="var(--color-stone-locked)"
        stroke={INK}
        strokeWidth="2.5"
      />
      {odd && (
        <g fill="var(--color-stone-locked)" stroke={INK} strokeWidth="2.5">
          <circle cx="8" cy="5" r="5" />
          <circle cx="20" cy="0" r="5" />
          <circle cx="31" cy="6" r="5" />
          <ellipse cx="19" cy="14" rx="14" ry="9" stroke="none" />
        </g>
      )}
      <ellipse cx="12" cy="11" rx="4" ry="2" fill="var(--color-surface)" opacity="0.7" />
    </g>
  );
}

/** A gold nugget. Native size about 40 x 32. */
function Nugget({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M2 20 L10 4 L24 0 L36 8 L40 22 L28 32 L8 31 Z"
        fill="var(--color-sun)"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M12 9 L22 6 L16 16 Z" fill="var(--color-sun-tint)" />
      <path d="M26 20 L34 18 L30 27 Z" fill="var(--color-sun-shadow)" />
    </g>
  );
}

/** One share of Bea's bakery: a paper card with a slice. Native size 44 x 52. */
function ShareCard({
  x,
  y,
  s = 1,
  ghost = false,
}: {
  x: number;
  y: number;
  s?: number;
  ghost?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {ghost ? (
        <rect
          width="44"
          height="52"
          rx="6"
          fill="none"
          stroke="var(--color-stone-locked-shadow)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
      ) : (
        <g>
          <rect
            width="44"
            height="52"
            rx="6"
            fill="var(--color-surface)"
            stroke={INK}
            strokeWidth="2.5"
          />
          <circle
            cx="22"
            cy="24"
            r="12"
            fill="var(--color-sun-tint)"
            stroke={INK}
            strokeWidth="2"
          />
          <path d="M22 24 V12 A12 12 0 0 1 34 24 Z" fill="var(--color-accent)" />
          <rect x="8" y="42" width="28" height="4" rx="2" fill="var(--color-choice-border)" />
        </g>
      )}
    </g>
  );
}

/** A person who has the skill, as a plain figure. Native size 44 x 48. */
function SkillFigure({
  x,
  y,
  s = 1,
  ghost = false,
}: {
  x: number;
  y: number;
  s?: number;
  ghost?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {ghost ? (
        <g
          fill="none"
          stroke="var(--color-stone-locked-shadow)"
          strokeWidth="2"
          strokeDasharray="5 4"
        >
          <circle cx="22" cy="12" r="10" />
          <path d="M4 48 Q4 27 22 27 Q40 27 40 48 Z" />
        </g>
      ) : (
        <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
          <circle cx="22" cy="12" r="10" fill="var(--color-teal-tint)" />
          <path d="M4 48 Q4 27 22 27 Q40 27 40 48 Z" fill="var(--color-teal)" />
        </g>
      )}
    </g>
  );
}

/** A ring spanner. `x` and `y` are the centre of the ring. */
function Wrench({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
      <path d="M-26 34 L-4 8" stroke={INK} strokeWidth="14" />
      <path d="M-26 34 L-4 8" stroke="var(--color-sun)" strokeWidth="8" />
      <circle r="13" stroke={INK} strokeWidth="14" />
      <circle r="13" stroke="var(--color-sun)" strokeWidth="8" />
    </g>
  );
}

/** A stack of `n` books. `x` and `y` are the top left of the bottom book. */
function Books({ x, y, n }: { x: number; y: number; n: number }) {
  const colors = [
    "var(--color-accent)",
    "var(--color-teal)",
    "var(--color-sun)",
    "var(--color-river)",
  ];
  return (
    <Pop x={x} y={y}>
      {Array.from({ length: n }, (_, i) => (
        <rect
          key={i}
          x={i % 2 === 0 ? 0 : 6}
          y={-i * 20}
          width="80"
          height="18"
          rx="4"
          fill={colors[i % colors.length]}
          stroke={INK}
          strokeWidth="2.5"
        />
      ))}
    </Pop>
  );
}

/** A broken boat engine with smoke. `x` and `y` are the left end of the boat's top edge. */
function BrokenBoat({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <path
        d="M0 0 H130 L110 32 H20 Z"
        fill="var(--color-teal)"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect
        x="126"
        y="-22"
        width="34"
        height="34"
        rx="7"
        fill="var(--color-accent)"
        stroke={INK}
        strokeWidth="3"
      />
      <rect x="136" y="-12" width="14" height="6" rx="3" fill="var(--color-surface)" />
      <g fill="var(--color-stone-locked)" stroke={INK} strokeWidth="2.5">
        <circle cx="136" cy="-40" r="9" />
        <circle cx="152" cy="-56" r="12" />
        <circle cx="136" cy="-76" r="8" />
      </g>
    </Pop>
  );
}

function Clock({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <circle r="26" fill="var(--color-surface)" stroke={INK} strokeWidth="3.5" />
      <path d="M0 0 V-15 M0 0 L11 7" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </Pop>
  );
}

/** Beat 1: Pim carries light boxes. Many helpers can do it, so the pay is small. */
export function BoxesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Pim carries a box while many helpers wait, pay is two coins",
        "Pim trägt eine Kiste, viele Helfer warten, der Lohn ist zwei Münzen",
        "Pim nosi skrzynkę, wielu pomocników czeka, płaca to dwie monety",
        lang,
      )}
    >
      <Ground />
      <Person who="Pim" x={10} y={84} size={140} />
      <Pop x={0} y={0}>
        <Box x={150} y={172} s={1.1} />
        <Box x={206} y={190} s={0.9} />
      </Pop>
      {step >= 2 && (
        <g>
          <Clock x={196} y={112} />
          <Pop x={230} y={98}>
            <text className="scp-note" y="20">
              {txt("10 minutes", "10 Minuten", "10 minut", lang)}
            </text>
          </Pop>
        </g>
      )}
      {step >= 3 && (
        <g>
          <Person who="Pip" x={300} y={120} size={98} name="" />
          <Person who="Clara" x={364} y={120} size={98} name="" />
          <Person who="Luca" x={428} y={120} size={98} name="" />
          <Person who="Leo" x={492} y={120} size={98} name="" />
          <Price x={500} y={30} n={2} />
        </g>
      )}
      {step >= 4 && (
        <TermChip x={236} y={4} w={180}>
          {txt("skill", "Fähigkeit", "umiejętność", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: Finn's engine breaks. Only Mira can fix it, after years of practice. */
export function EngineDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Finn's boat engine is broken and only Mira can fix it",
        "Finns Bootsmotor ist kaputt und nur Mira kann ihn reparieren",
        "Silnik łodzi Finna jest zepsuty i tylko Mira może go naprawić",
        lang,
      )}
    >
      <Ground />
      <Person who="Finn" x={20} y={90} size={130} mood={step >= 3 ? "sad" : "happy"} />
      <BrokenBoat x={180} y={182} />
      {step >= 2 && (
        <g>
          <Person who="Mira" x={400} y={70} size={150} />
          <Books x={548} y={206} n={4} />
          <Pop x={0} y={0}>
            <Wrench x={410} y={190} s={1.1} />
          </Pop>
        </g>
      )}
      {step >= 3 && (
        <TermChip x={200} y={4} w={220}>
          {txt("scarce", "knapp", "rzadkie", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 3: three shops want Mira and offer more coins. Pay for a job is a salary. */
export function OffersDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Three shops offer six, eight and ten coins a week to Mira",
        "Drei Läden bieten Mira sechs, acht und zehn Münzen pro Woche",
        "Trzy sklepy proponują Mirze sześć, osiem i dziesięć monet tygodniowo",
        lang,
      )}
    >
      <Ground />
      <Person who="Mira" x={14} y={84} size={150} />
      {step >= 1 && (
        <g>
          <Person who="Finn" x={236} y={100} size={100} />
          <Person who="Bea" x={352} y={100} size={100} />
          <Person who="Sam" x={468} y={100} size={100} />
        </g>
      )}
      {step >= 2 && (
        <g>
          <Price x={238} y={46} n={6} />
          <Price x={354} y={46} n={8} />
        </g>
      )}
      {step >= 3 && <Price x={470} y={46} n={10} />}
      {step >= 4 && (
        <TermChip x={4} y={4} w={200}>
          {txt("salary", "Gehalt", "pensja", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: pebbles are free, a gold nugget costs many coins. Owning it makes it an asset. */
export function PebblesDiagram({ lang, step }: DiagramProps) {
  const spots: [number, number, number][] = [
    [190, 238, 1],
    [236, 246, 0.8],
    [282, 236, 1.1],
    [330, 248, 0.9],
    [376, 238, 1],
    [424, 246, 0.8],
  ];
  return (
    <DiagramCanvas
      label={txt(
        "Pebbles cost nothing, a gold nugget costs many coins",
        "Kiesel kosten nichts, ein Goldklumpen kostet viele Münzen",
        "Kamyki nic nie kosztują, bryłka złota kosztuje wiele monet",
        lang,
      )}
    >
      <Ground />
      <Person who="Pip" x={14} y={84} size={140} />
      {step >= 1 && (
        <Pop x={0} y={0}>
          {spots.map(([x, y, s]) => (
            <Pebble key={x} x={x} y={y} s={s} />
          ))}
        </Pop>
      )}
      {step >= 2 && <Price x={280} y={150} n={0} />}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <Nugget x={520} y={196} s={1.7} />
          <g fill="var(--color-sun)" stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <Sparkle x={514} y={190} s={11} />
            <Sparkle x={604} y={206} s={9} />
          </g>
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={0} y={0}>
          <Coin x={520} y={86} size={44} />
          <Coin x={556} y={74} size={44} />
          <Coin x={540} y={116} size={44} />
        </Pop>
      )}
      {step >= 5 && (
        <TermChip x={190} y={4} w={220}>
          {txt("asset", "Vermögenswert", "aktywo", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: Bea sells ten shares, many people want one, the price climbs and can fall. */
export function SharesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Bea has ten shares and many people want one",
        "Bea hat zehn Aktien und viele Menschen wollen eine",
        "Bea ma dziesięć akcji i wielu ludzi chce jedną",
        lang,
      )}
    >
      <Ground />
      <Person who="Bea" x={4} y={84} size={140} />
      <Pop x={0} y={0}>
        {Array.from({ length: 10 }, (_, i) => (
          <ShareCard key={i} x={156 + (i % 5) * 46} y={82 + Math.floor(i / 5) * 64} s={0.82} />
        ))}
      </Pop>
      {step >= 2 && (
        <TermChip x={156} y={6} w={230}>
          {txt("share", "Aktie", "akcja", lang)}
        </TermChip>
      )}
      {step >= 3 && (
        <g>
          <Person who="Pim" x={400} y={150} size={76} name="" />
          <Person who="Pip" x={452} y={150} size={76} name="" />
          <Person who="Clara" x={504} y={150} size={76} name="" />
          <Person who="Luca" x={556} y={150} size={76} name="" />
        </g>
      )}
      {step >= 4 && (
        <g>
          <Price x={420} y={50} n={9} />
          <Pop x={0} y={0}>
            <Arrow from={[550, 92]} to={[550, 54]} color="var(--color-teal)" width={6} head={16} />
          </Pop>
        </g>
      )}
      {step >= 5 && (
        <Pop x={0} y={0}>
          <Arrow from={[590, 54]} to={[590, 92]} color="var(--color-accent)" width={6} head={16} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 6: a one of a kind pebble that nobody wants is worth nothing. */
export function OddPebbleDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "A rare odd pebble that nobody wants costs zero coins",
        "Ein seltener, seltsamer Kiesel, den niemand will, kostet null Münzen",
        "Rzadki, dziwny kamyk, którego nikt nie chce, kosztuje zero monet",
        lang,
      )}
    >
      <Ground />
      <Person
        who="Pip"
        x={14}
        y={84}
        size={140}
        mood={step >= 3 ? "sad" : step >= 1 ? "think" : "happy"}
      />
      {step >= 2 && (
        <Pop x={0} y={0}>
          {[190, 230, 270, 460, 500, 540, 580].map((x, i) => (
            <Pebble key={x} x={x} y={i % 2 === 0 ? 238 : 244} s={0.7} />
          ))}
        </Pop>
      )}
      {step >= 1 && (
        <Pop x={0} y={0}>
          <Pebble x={318} y={168} s={2.4} odd />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <ellipse
            cx="364"
            cy="196"
            rx="66"
            ry="48"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="4"
            strokeDasharray="8 7"
          />
        </Pop>
      )}
      {step >= 3 && <Price x={450} y={140} n={0} />}
      {step >= 4 && (
        <TermChip x={160} y={4} w={320}>
          {txt("rare and wanted", "selten und gefragt", "rzadkie i pożądane", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 7: Mira's skill took years. Pip can practise too. Rare and wanted things earn more. */
export function YourSkillDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Mira's books, Pip practising, and gold and shares that people want",
        "Miras Bücher, Pip beim Üben, und Gold und Aktien, die Menschen wollen",
        "Książki Miry, Pip ćwiczy, a ludzie chcą złota i akcji",
        lang,
      )}
    >
      <Ground />
      <Person who="Mira" x={10} y={84} size={140} />
      <Books x={156} y={206} n={4} />
      {step >= 2 && (
        <g>
          <Person who="Pip" x={270} y={110} size={110} />
          <Books x={380} y={206} n={2} />
          <Pop x={0} y={0}>
            <Arrow
              from={[420, 150]}
              to={[420, 108]}
              color="var(--color-teal)"
              width={6}
              head={16}
            />
          </Pop>
        </g>
      )}
      {step >= 3 && (
        <g>
          <Pop x={0} y={0}>
            <Nugget x={500} y={178} s={1.2} />
            <ShareCard x={566} y={170} s={0.95} />
            <Coin x={508} y={110} size={40} />
            <Coin x={570} y={110} size={40} />
          </Pop>
          <TermChip x={380} y={4} w={250}>
            {txt("rare and wanted", "selten und gefragt", "rzadkie i pożądane", lang)}
          </TermChip>
        </g>
      )}
    </DiagramCanvas>
  );
}

const SLOT_X = [0, 1, 2, 3].map((i) => 28 + i * 58);

function ThingIcon({ kind, x, y, ghost }: { kind: Thing; x: number; y: number; ghost: boolean }) {
  if (kind === "gold") {
    return ghost ? (
      <ellipse
        cx={x + 20}
        cy={y + 28}
        rx="19"
        ry="14"
        fill="none"
        stroke="var(--color-stone-locked-shadow)"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
    ) : (
      <Nugget x={x} y={y + 8} s={1.05} />
    );
  }
  if (kind === "share") return <ShareCard x={x} y={y} s={0.85} ghost={ghost} />;
  return <SkillFigure x={x} y={y} ghost={ghost} />;
}

const BUYERS: CastName[] = ["Finn", "Bea", "Sam", "Pim"];

/** The toy picture: things on two shelves on the left, a price in the middle, buyers on the right. */
export function MarketScene({
  lang,
  kind,
  supply,
  demand,
}: {
  lang: Lang;
  kind: Thing;
  supply: number;
  demand: number;
}) {
  const price = priceFor(supply, demand);
  return (
    <svg
      className="diagram"
      viewBox="0 0 640 280"
      role="img"
      aria-label={txt(
        `${supply} for sale, ${demand} people want one, the price is ${price}`,
        `${supply} zu haben, ${demand} Menschen wollen eines, der Preis ist ${price}`,
        `Jest ${supply}, chce ${demand} osób, cena to ${price}`,
        lang,
      )}
    >
      <Ground />
      {[0, 1].map((row) => (
        <rect
          key={row}
          x="14"
          y={row === 0 ? 112 : 184}
          width="240"
          height="9"
          rx="4.5"
          fill={COUNTER_TOP}
        />
      ))}
      <rect x="22" y="121" width="6" height="106" fill={WOOD} />
      <rect x="240" y="121" width="6" height="106" fill={WOOD} />
      {Array.from({ length: MAX_SUPPLY }, (_, i) => {
        const row = Math.floor(i / 4);
        return (
          <ThingIcon
            key={i}
            kind={kind}
            x={SLOT_X[i % 4] + 4}
            y={row === 0 ? 56 : 128}
            ghost={i >= supply}
          />
        );
      })}
      <g>
        <rect
          x="268"
          y="86"
          width="112"
          height="86"
          rx="16"
          fill="var(--color-sun-tint)"
          stroke={INK}
          strokeWidth="3"
        />
        <Coin x={288} y={96} size={36} />
        <text className="scp-price scp-price-big" x="350" y="124" textAnchor="middle">
          {price}
        </text>
        <text className="scp-note" x="324" y="156" textAnchor="middle">
          {coinWord(lang, price)}
        </text>
      </g>
      {Array.from({ length: MAX_DEMAND }, (_, i) => {
        const x = 396 + i * 60;
        const wants = i < demand;
        return (
          <g key={i} opacity={wants ? 1 : 0.28}>
            <CastPerson who={BUYERS[i]} x={x} y={158} size={70} mood={wants ? "happy" : "think"} />
            {wants && <Coin x={x + 16} y={124} size={32} />}
          </g>
        );
      })}
    </svg>
  );
}
