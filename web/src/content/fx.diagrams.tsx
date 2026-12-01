import { useEffect, useState, type ReactNode } from "react";
import { CastPerson } from "../components/cast";
import type { CastName } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import { TRIPS, leftOver, shortBy, swapCoins, type Rate } from "./fx.logic";
import "./fx.css";

/** Animated diagrams for the Exchange rates lesson, one per story beat. `step` is how many taps so far. */

const INK = "var(--color-ink)";
const HOME_FILL = "var(--color-teal-tint)";
const HOME_EDGE = "var(--color-teal)";
const HOME_INK = "var(--color-teal-shadow)";
const AWAY_FILL = "var(--color-sun-tint)";
const AWAY_EDGE = "var(--color-sun-shadow)";
const AWAY_INK = "var(--color-hint-ink)";
const WOOD = "#C98B4E";
const WOOD_DARK = "#A86B32";

export function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

/** Money codes: INR rupee, EUR euro, PLN zloty. The same in every language, so the numbers carry the meaning. */
export const CODES: Record<Lang, { home: string; away: string }> = {
  en: { home: "INR", away: "EUR" },
  de: { home: "EUR", away: "INR" },
  pl: { home: "PLN", away: "INR" },
};

/** The child on the trip: name and the cast person who plays them. */
const TRAVELLER: Record<Lang, { name: string; who: CastName }> = {
  en: { name: "Aarav", who: "Leo" },
  de: { name: "Lena", who: "Pip" },
  pl: { name: "Zofia", who: "Clara" },
};

const COUNTRIES: Record<Lang, { home: string; away: string }> = {
  en: { home: "India", away: "Germany" },
  de: { home: "Deutschland", away: "Indien" },
  pl: { home: "Polska", away: "Indie" },
};

const WEEK = { en: "Week", de: "Woche", pl: "Tydzień" } as const;
const LEFT = { en: "left", de: "übrig", pl: "zostaje" } as const;

const TERM = {
  swapDesk: { en: "swap desk", de: "Tauschschalter", pl: "kantor" },
  rate: { en: "exchange rate", de: "Wechselkurs", pl: "kurs walutowy" },
} as const;

type Tone = "home" | "away";

/** A banknote with an amount and a money code. (x, y) is the top left corner. */
function Note({
  x,
  y,
  n,
  code,
  tone,
  w = 100,
  h = 58,
  ghost = false,
  mark,
}: {
  x: number;
  y: number;
  n: number | string;
  code: string;
  tone: Tone;
  w?: number;
  h?: number;
  ghost?: boolean;
  mark?: string;
}) {
  const fill = tone === "home" ? HOME_FILL : AWAY_FILL;
  const edge = tone === "home" ? HOME_EDGE : AWAY_EDGE;
  const ink = tone === "home" ? HOME_INK : AWAY_INK;
  return (
    <g transform={`translate(${x} ${y})`}>
      {ghost ? (
        <rect
          x="2"
          y="2"
          width={w - 4}
          height={h - 4}
          rx="12"
          fill="none"
          stroke="var(--color-stone-locked-shadow)"
          strokeWidth="3"
          strokeDasharray="8 6"
        />
      ) : (
        <>
          <rect y="5" width={w} height={h - 5} rx="12" fill={edge} />
          <rect width={w} height={h - 5} rx="12" fill={fill} />
          <circle cx="16" cy={(h - 5) / 2} r="6" fill={edge} opacity="0.35" />
        </>
      )}
      <text
        className="fx-n"
        x={w / 2 + 8}
        y={h / 2 - 4}
        textAnchor="middle"
        style={{ fill: ghost ? "var(--color-ink-subtle)" : ink }}
      >
        {mark ? `${mark}${n}` : n}
      </text>
      <text
        className="fx-c"
        x={w / 2 + 8}
        y={h / 2 + 15}
        textAnchor="middle"
        style={{ fill: ghost ? "var(--color-ink-subtle)" : ink }}
      >
        {code}
      </text>
    </g>
  );
}

/** A flat toy car, 100 wide. (x, y) is the top left corner of the 100 x 60 box. */
function Car({ x, y, w = 100 }: { x: number; y: number; w?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 100})`}>
      <ellipse cx="50" cy="58" rx="46" ry="3.5" fill={INK} opacity="0.1" />
      <path
        d="M4 42 Q4 32 14 30 L26 28 L36 12 Q39 8 45 8 L68 8 Q74 8 77 13 L84 28 Q96 30 96 42 L96 50 L4 50 Z"
        fill="var(--color-accent)"
      />
      <rect x="4" y="40" width="92" height="10" rx="3" fill="var(--color-accent-shadow)" />
      <path
        d="M33 28 L40 15 Q41 13 44 13 L50 13 L50 28 Z M56 13 L67 13 Q70 13 72 16 L77 28 L56 28 Z"
        fill="var(--color-river-light)"
      />
      <path
        d="M8 36 Q10 32 16 32"
        stroke="#fff"
        strokeOpacity="0.4"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="27" cy="50" r="10" fill={INK} />
      <circle cx="27" cy="50" r="4.5" fill="var(--color-surface-sunken)" />
      <circle cx="73" cy="50" r="10" fill={INK} />
      <circle cx="73" cy="50" r="4.5" fill="var(--color-surface-sunken)" />
    </g>
  );
}

/** A price tag with an amount and a code. (x, y) is the top left corner. */
function PriceTag({ x, y, lang, w = 88 }: { x: number; y: number; lang: Lang; w?: number }) {
  const trip = TRIPS[lang];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y="4" width={w} height="54" rx="12" fill="var(--color-choice-shadow)" />
      <rect width={w} height="54" rx="12" fill="var(--color-surface)" />
      <circle cx="14" cy="14" r="4" fill="var(--color-choice-shadow)" />
      <text className="fx-n" x={w / 2 + 6} y="28" textAnchor="middle" style={{ fill: INK }}>
        {trip.price}
      </text>
      <text className="fx-c" x={w / 2 + 6} y="46" textAnchor="middle" style={{ fill: INK }}>
        {CODES[lang].away}
      </text>
    </g>
  );
}

/** A shop with a striped awning and a counter. (x, y) is the top left of the 220 x 150 box. */
function Shop({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="10" y="30" width="6" height="120" rx="3" fill={WOOD_DARK} />
      <rect x="204" y="30" width="6" height="120" rx="3" fill={WOOD_DARK} />
      <rect x="6" y="100" width="208" height="50" rx="6" fill={WOOD} />
      <rect x="6" y="100" width="208" height="8" rx="4" fill={WOOD_DARK} />
      {Array.from({ length: 8 }, (_, i) => {
        const sx = i * 27.5;
        const c = i % 2 === 0 ? "var(--color-accent)" : "var(--color-sun)";
        return (
          <g key={i}>
            <rect x={sx} y="0" width="27.6" height="26" fill={c} />
            <path d={`M${sx} 26 a13.8 11 0 0 0 27.6 0 Z`} fill={c} />
          </g>
        );
      })}
    </g>
  );
}

/** The shop with the toy car on the counter and, when asked for, its price tag. */
function ShopWithCar({
  x,
  y,
  lang,
  tag = true,
}: {
  x: number;
  y: number;
  lang: Lang;
  tag?: boolean;
}) {
  return (
    <>
      <Pop x={x} y={y}>
        <Shop x={0} y={0} />
      </Pop>
      <Pop x={x + 22} y={y + 42}>
        <Car x={0} y={0} w={104} />
      </Pop>
      {tag && (
        <Pop x={x + 128} y={y + 52}>
          <PriceTag x={0} y={0} lang={lang} w={82} />
        </Pop>
      )}
    </>
  );
}

/** A circle with a slash: this does not work here. Centred on (cx, cy). */
function Ban({ cx, cy, r = 30 }: { cx: number; cy: number; r?: number }) {
  const d = r * 0.7;
  return (
    <Pop x={cx} y={cy}>
      <circle r={r} fill="var(--color-surface)" fillOpacity="0.3" />
      <circle r={r} fill="none" stroke="var(--color-accent)" strokeWidth="7" />
      <path
        d={`M${-d} ${-d} L${d} ${d}`}
        stroke="var(--color-accent)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </Pop>
  );
}

/** Two arrows that swap places, on a round badge. Centred on (cx, cy). */
function SwapBadge({ cx, cy, r = 22 }: { cx: number; cy: number; r?: number }) {
  const k = r / 22;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k})`}>
      <circle r="22" fill="var(--color-teal)" />
      <path
        d="M-11 -5 H10 M5 -10 L10 -5 L5 0 M11 6 H-10 M-5 1 L-10 6 L-5 11"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}

/** A tick on a round badge. Centred on (cx, cy). */
function TickBadge({ cx, cy, r = 20 }: { cx: number; cy: number; r?: number }) {
  const k = r / 20;
  return (
    <Pop x={cx} y={cy}>
      <g transform={`scale(${k})`}>
        <circle r="20" fill="var(--color-teal)" />
        <path
          d="M-9 1 L-3 8 L10 -8"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </Pop>
  );
}

/** An equals sign on a round badge: nothing changed here. Centred on (cx, cy). */
function SameBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <Pop x={cx} y={cy}>
      <circle r="18" fill="var(--color-teal-tint)" stroke="var(--color-teal)" strokeWidth="3" />
      <path
        d="M-8 -4 H8 M-8 4 H8"
        stroke="var(--color-teal-shadow)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </Pop>
  );
}

/** A pill with the name of a place. Centred on cx. */
function Place({ cx, y, children }: { cx: number; y: number; children: string }) {
  const w = Math.max(104, children.length * 13 + 40);
  return (
    <Pop x={cx - w / 2} y={y}>
      <rect
        width={w}
        height="40"
        rx="20"
        fill="var(--color-surface)"
        stroke="var(--color-teal)"
        strokeWidth="3"
      />
      <text className="fx-place" x={w / 2} y="27" textAnchor="middle">
        {children}
      </text>
    </Pop>
  );
}

function Person({
  lang,
  x,
  y = 86,
  size = 140,
  mood = "happy",
  name = true,
}: {
  lang: Lang;
  x: number;
  y?: number;
  size?: number;
  mood?: "happy" | "think" | "sad";
  name?: boolean;
}) {
  const who = TRAVELLER[lang];
  return (
    <Pop x={x} y={y}>
      <CastPerson who={who.who} size={size} mood={mood} />
      {name && (
        <text className="fx-name" x={size / 2} y={size + 26} textAnchor="middle">
          {who.name}
        </text>
      )}
    </Pop>
  );
}

/** The rate board of the swap desk: home money on the left, away money on the right. */
function Board({
  x,
  y,
  w = 340,
  lang,
  rate,
}: {
  x: number;
  y: number;
  w?: number;
  lang: Lang;
  rate: Rate;
}) {
  const c = CODES[lang];
  const left = w * 0.24;
  const right = w * 0.76;
  return (
    <Pop x={x} y={y}>
      <rect y="6" width={w} height="84" rx="16" fill="var(--color-ink-muted)" />
      <rect width={w} height="84" rx="16" fill={INK} />
      <rect
        x="6"
        y="6"
        width={w - 12}
        height="72"
        rx="11"
        fill="none"
        stroke="var(--color-sun)"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <text className="fx-board-n" x={left} y="46" textAnchor="middle">
        {rate.home}
      </text>
      <text className="fx-board-c" x={left} y="68" textAnchor="middle">
        {c.home}
      </text>
      <text className="fx-board-n" x={w / 2} y="52" textAnchor="middle">
        =
      </text>
      <text className="fx-board-n" x={right} y="46" textAnchor="middle">
        {rate.away}
      </text>
      <text className="fx-board-c" x={right} y="68" textAnchor="middle">
        {c.away}
      </text>
    </Pop>
  );
}

/** A tear-off calendar page that says which week it is. */
function Calendar({ x, y, week, lang }: { x: number; y: number; week: number; lang: Lang }) {
  const word = WEEK[lang];
  return (
    <Pop x={x} y={y}>
      <rect y="5" width="96" height="84" rx="14" fill="var(--color-choice-shadow)" />
      <rect width="96" height="84" rx="14" fill="var(--color-surface)" />
      <path d="M0 14 Q0 0 14 0 H82 Q96 0 96 14 V28 H0 Z" fill="var(--color-accent)" />
      <text className="fx-week" x="48" y="21" textAnchor="middle">
        {word}
      </text>
      <text className="fx-n" x="48" y="70" textAnchor="middle" style={{ fill: INK, fontSize: 38 }}>
        {week}
      </text>
    </Pop>
  );
}

/** The swap desk kiosk with a clerk behind the counter. (x, y) is the top left of the 200 x 160 box. */
function Desk({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <CastPerson who="Luca" x={34} y={-14} size={150} />
      <rect y="84" width="200" height="68" rx="8" fill={WOOD} />
      <rect y="84" width="200" height="10" rx="5" fill={WOOD_DARK} />
      <SwapBadge cx={100} cy={122} r={24} />
    </g>
  );
}

const PHONE = "(max-width: 560px)";

/** Phones get a tall picture so the figures and numbers stay big. */
export function useCompact(): boolean {
  const [compact, setCompact] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.(PHONE).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia?.(PHONE);
    if (!mq) return;
    const onChange = () => setCompact(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return compact;
}

type Pt = [number, number];

interface SceneLayout {
  w: number;
  h: number;
  ground: number;
  person: { x: number; y: number; size: number };
  calendar: Pt;
  board: { x: number; y: number; w: number };
  chip: { x: number; y: number };
  note: { w: number; h: number };
  home: Pt;
  arrow: [Pt, Pt];
  away: Pt;
  ghost: Pt;
  tag: { x: number; y: number; w: number };
  car: { x: number; y: number; w: number };
  tick: Pt;
  ban: Pt;
  carArrow: [Pt, Pt];
  extra: Pt;
  extraLabel: Pt;
}

const WIDE_SCENE: SceneLayout = {
  w: 640,
  h: 280,
  ground: 226,
  person: { x: 2, y: 86, size: 140 },
  calendar: [30, 4],
  board: { x: 170, y: 10, w: 340 },
  chip: { x: 170, y: 102 },
  note: { w: 100, h: 58 },
  home: [140, 166],
  arrow: [
    [246, 195],
    [274, 195],
  ],
  away: [282, 166],
  ghost: [390, 166],
  tag: { x: 514, y: 100, w: 92 },
  car: { x: 500, y: 168, w: 108 },
  tick: [612, 176],
  ban: [554, 198],
  carArrow: [
    [388, 195],
    [484, 195],
  ],
  extra: [282, 108],
  extraLabel: [382, 142],
};

const COMPACT_SCENE: SceneLayout = {
  w: 360,
  h: 420,
  ground: 252,
  person: { x: 0, y: 100, size: 160 },
  calendar: [8, 6],
  board: { x: 116, y: 6, w: 236 },
  chip: { x: 50, y: 366 },
  note: { w: 96, h: 58 },
  home: [8, 304],
  arrow: [
    [108, 333],
    [130, 333],
  ],
  away: [136, 304],
  ghost: [244, 304],
  tag: { x: 250, y: 100, w: 92 },
  car: { x: 240, y: 172, w: 112 },
  tick: [344, 180],
  ban: [296, 206],
  carArrow: [
    [232, 312],
    [282, 256],
  ],
  extra: [136, 366],
  extraLabel: [236, 398],
};

interface SceneProps {
  lang: Lang;
  week: 0 | 1 | 2;
  calendar?: boolean;
  board?: boolean;
  chip?: boolean;
  home?: boolean;
  /** Show the swapped money. "?" is an empty slot waiting for the swap. */
  away?: boolean | "?";
  car?: boolean;
  result?: "bought" | "short" | null;
  mood?: "happy" | "think" | "sad";
}

/**
 * One picture for the three shopping weeks: the child, the rate board, the money and the toy.
 * The story beats show it a part at a time. The toy shows all of it and changes the parts.
 */
export function RateScene({
  lang,
  week,
  calendar = true,
  board = true,
  chip = false,
  home = true,
  away = false,
  car = false,
  result = null,
  mood = "happy",
}: SceneProps) {
  const compact = useCompact();
  const L = compact ? COMPACT_SCENE : WIDE_SCENE;
  const trip = TRIPS[lang];
  const rate = trip.rates[week];
  const c = CODES[lang];
  const got = swapCoins(trip.homeCoins, rate);
  const missing = shortBy(trip.homeCoins, rate, trip.price);
  const extra = leftOver(trip.homeCoins, rate, trip.price);
  const { w: nw, h: nh } = L.note;
  const label = txt(
    "A shop trip: the child, the rate board and the money.",
    "Ein Einkauf: das Kind, die Kurstafel und das Geld.",
    "Zakupy: dziecko, tablica z kursem i pieniądze.",
    lang,
  );
  return (
    <svg className="diagram" viewBox={`0 0 ${L.w} ${L.h}`} role="img" aria-label={label}>
      <rect
        x="-600"
        y={L.ground}
        width="1840"
        height={L.h - L.ground + 4}
        fill="var(--color-meadow)"
      />
      <Person lang={lang} x={L.person.x} y={L.person.y} size={L.person.size} mood={mood} />
      {board && (
        <Board
          key={`board-${week}`}
          x={L.board.x}
          y={L.board.y}
          w={L.board.w}
          lang={lang}
          rate={rate}
        />
      )}
      {calendar && (
        <Calendar
          key={`cal-${week}`}
          x={L.calendar[0]}
          y={L.calendar[1]}
          week={week + 1}
          lang={lang}
        />
      )}
      {chip && (
        <TermChip x={L.chip.x} y={L.chip.y} w={260}>
          {txt(TERM.rate.en, TERM.rate.de, TERM.rate.pl, lang)}
        </TermChip>
      )}
      {home && (
        <Pop x={L.home[0]} y={L.home[1]}>
          <Note x={0} y={0} n={trip.homeCoins} code={c.home} tone="home" w={nw} h={nh} />
        </Pop>
      )}
      {away && (
        <g key={`away-${week}-${away}`}>
          <Arrow from={L.arrow[0]} to={L.arrow[1]} head={11} width={5} color={INK} />
          <Pop x={L.away[0]} y={L.away[1]}>
            <Note
              x={0}
              y={0}
              n={away === "?" ? "?" : got}
              code={c.away}
              tone="away"
              w={nw}
              h={nh}
              ghost={away === "?"}
            />
          </Pop>
        </g>
      )}
      {away === true && result === "bought" && extra > 0 && (
        <>
          <Pop x={L.extra[0]} y={L.extra[1]}>
            <Note x={0} y={0} n={extra} code={c.away} tone="away" w={nw - 8} h={nh - 4} />
          </Pop>
          <Pop x={L.extraLabel[0]} y={L.extraLabel[1]}>
            <text className="fx-name" textAnchor="start">
              {txt(LEFT.en, LEFT.de, LEFT.pl, lang)}
            </text>
          </Pop>
        </>
      )}
      {result === "short" && (
        <Pop x={L.ghost[0]} y={L.ghost[1]}>
          <Note x={0} y={0} n={missing} code={c.away} tone="away" w={nw} h={nh} ghost mark="+" />
        </Pop>
      )}
      {car && (
        <g key={`car-${week}-${result}`}>
          <Pop x={L.tag.x} y={L.tag.y}>
            <PriceTag x={0} y={0} lang={lang} w={L.tag.w} />
          </Pop>
          <Pop x={L.car.x} y={L.car.y}>
            <Car x={0} y={0} w={L.car.w} />
          </Pop>
          {result === "bought" && <TickBadge cx={L.tick[0]} cy={L.tick[1]} r={17} />}
          {result === "short" && <Ban cx={L.ban[0]} cy={L.ban[1]} r={26} />}
        </g>
      )}
      {result === "bought" && away === true && (
        <Arrow from={L.carArrow[0]} to={L.carArrow[1]} head={11} width={5} color={INK} />
      )}
    </svg>
  );
}

/** A canvas that is wide on tablets and laptops and tall on phones. */
function Canvas({
  label,
  compact,
  children,
}: {
  label: string;
  compact: boolean;
  children: ReactNode;
}) {
  if (!compact) return <DiagramCanvas label={label}>{children}</DiagramCanvas>;
  return (
    <svg className="diagram" viewBox="0 0 360 420" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/** Beat 1: the child visits another country with money and sees a toy car. */
export function TripDiagram({ lang, step }: DiagramProps) {
  const compact = useCompact();
  const trip = TRIPS[lang];
  const country = COUNTRIES[lang];
  const note = (
    <Note x={0} y={0} n={trip.homeCoins} code={CODES[lang].home} tone="home" w={108} h={62} />
  );
  return (
    <Canvas
      compact={compact}
      label={txt(
        "Aarav travels from India to Germany with 600 rupees and sees a toy car with a price in euros.",
        "Lena reist von Deutschland nach Indien mit 6 Euro und sieht ein Spielzeugauto mit Preis in Rupien.",
        "Zofia jedzie z Polski do Indii z 30 złotymi i widzi samochodzik z ceną w rupiach.",
        lang,
      )}
    >
      <rect x="-600" y={compact ? 246 : 226} width="1840" height="200" fill="var(--color-meadow)" />
      {step >= 1 && (
        <>
          <Person
            lang={lang}
            x={compact ? 0 : 14}
            y={compact ? 76 : 80}
            size={compact ? 170 : 150}
          />
          <Place cx={compact ? 84 : 89} y={compact ? 10 : 16}>
            {country.home}
          </Place>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop x={compact ? 8 : 186} y={compact ? 310 : 160}>
            {note}
          </Pop>
          <Arrow
            from={compact ? [124, 330] : [306, 190]}
            to={compact ? [196, 276] : [388, 190]}
            color={INK}
          />
          <Place cx={compact ? 262 : 510} y={compact ? 10 : 16}>
            {country.away}
          </Place>
        </>
      )}
      {step >= 3 && <ShopWithCar x={compact ? 136 : 402} y={compact ? 96 : 76} lang={lang} />}
    </Canvas>
  );
}

/** Beat 2: the shop will not take the child's money, so the child goes to a swap desk. */
export function NoHomeMoneyDiagram({ lang, step }: DiagramProps) {
  const compact = useCompact();
  const trip = TRIPS[lang];
  const note = (
    <Note x={0} y={0} n={trip.homeCoins} code={CODES[lang].home} tone="home" w={108} h={62} />
  );
  return (
    <Canvas
      compact={compact}
      label={txt(
        "The German shop does not take rupees, so Aarav goes to a swap desk.",
        "Der indische Laden nimmt keine Euro, also geht Lena zu einem Tauschschalter.",
        "Indyjski sklep nie bierze złotych, więc Zofia idzie do kantoru.",
        lang,
      )}
    >
      <rect x="-600" y={compact ? 410 : 226} width="1840" height="60" fill="var(--color-meadow)" />
      {step >= 1 && <ShopWithCar x={compact ? 136 : 8} y={compact ? 20 : 76} lang={lang} />}
      {step >= 2 && (
        <>
          <Pop x={compact ? 8 : 252} y={compact ? 88 : 158}>
            {note}
          </Pop>
          <Ban cx={compact ? 62 : 306} cy={compact ? 119 : 188} r={34} />
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow
            from={compact ? [30, 168] : [370, 140]}
            to={compact ? [30, 318] : [420, 140]}
            color={INK}
          />
          <Pop x={compact ? 56 : 430} y={compact ? 262 : 74}>
            <Desk x={0} y={0} />
          </Pop>
          <TermChip x={compact ? 76 : 405} y={compact ? 186 : 8} w={compact ? 250 : 225}>
            {txt(TERM.swapDesk.en, TERM.swapDesk.de, TERM.swapDesk.pl, lang)}
          </TermChip>
        </>
      )}
    </Canvas>
  );
}

/** Beat 3: week 1. The board shows the exchange rate, the child swaps and buys the toy. */
export function WeekOneDiagram({ lang, step }: DiagramProps) {
  return (
    <RateScene
      lang={lang}
      week={0}
      calendar={step >= 1}
      board={step >= 1}
      chip={step === 2 || step === 3}
      home={step >= 3}
      away={step >= 3}
      car={step >= 4}
      result={step >= 4 ? "bought" : null}
    />
  );
}

/** Beat 4: a week later the rate moved and the same money comes up short. */
export function WeekTwoDiagram({ lang, step }: DiagramProps) {
  return (
    <RateScene
      lang={lang}
      week={1}
      calendar={step >= 1}
      home={step >= 1}
      board={step >= 2}
      away={step >= 3}
      car={step >= 4}
      result={step >= 4 ? "short" : null}
      mood={step >= 4 ? "sad" : "think"}
    />
  );
}

/** Beat 5: nothing changed except the exchange rate. */
export function OnlyRateMovedDiagram({ lang, step }: DiagramProps) {
  const compact = useCompact();
  const trip = TRIPS[lang];
  const c = CODES[lang];
  const first = trip.rates[0];
  const second = trip.rates[1];
  return (
    <Canvas
      compact={compact}
      label={txt(
        "The same rupees, the same toy and the same price tag. Only the exchange rate moved.",
        "Dieselben Euro, dasselbe Spielzeug, dasselbe Preisschild. Nur der Wechselkurs hat sich bewegt.",
        "Te same złote, ta sama zabawka, ta sama cena. Zmienił się tylko kurs walutowy.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop x={compact ? 6 : 60} y={compact ? 224 : 112}>
            <Note
              x={0}
              y={0}
              n={trip.homeCoins}
              code={c.home}
              tone="home"
              w={compact ? 98 : 108}
              h={62}
            />
          </Pop>
          <Pop x={compact ? 126 : 268} y={compact ? 220 : 106}>
            <Car x={0} y={0} w={compact ? 96 : 104} />
          </Pop>
          <Pop x={compact ? 246 : 462} y={compact ? 224 : 112}>
            <PriceTag x={0} y={0} lang={lang} w={compact ? 90 : 92} />
          </Pop>
          <SameBadge cx={compact ? 55 : 114} cy={compact ? 310 : 196} />
          <SameBadge cx={compact ? 174 : 320} cy={compact ? 310 : 196} />
          <SameBadge cx={compact ? 291 : 508} cy={compact ? 310 : 196} />
        </>
      )}
      {step >= 2 && (
        <>
          <Board x={compact ? 60 : 14} y={4} w={compact ? 240 : 250} lang={lang} rate={first} />
          <Arrow
            from={compact ? [180, 102] : [272, 48]}
            to={compact ? [180, 138] : [364, 48]}
            color="var(--color-accent)"
          />
          <Board
            x={compact ? 60 : 376}
            y={compact ? 144 : 4}
            w={compact ? 240 : 250}
            lang={lang}
            rate={second}
          />
        </>
      )}
      {step >= 3 && (
        <TermChip x={compact ? 50 : 190} y={compact ? 350 : 226} w={260}>
          {txt(TERM.rate.en, TERM.rate.de, TERM.rate.pl, lang)}
        </TermChip>
      )}
    </Canvas>
  );
}

/** Beat 6: the rate moved the other way and the same money buys the toy with some left over. */
export function WeekThreeDiagram({ lang, step }: DiagramProps) {
  return (
    <RateScene
      lang={lang}
      week={2}
      calendar={step >= 1}
      home={step >= 1}
      board={step >= 2}
      away={step >= 3}
      car={step >= 4}
      result={step >= 4 ? "bought" : null}
    />
  );
}

/** One side of the closing picture: the same money, a rate, what it buys. */
function Reach({
  x,
  y,
  lang,
  week,
  good,
  compact,
}: {
  x: number;
  y: number;
  lang: Lang;
  week: 1 | 2;
  good: boolean;
  compact: boolean;
}) {
  const trip = TRIPS[lang];
  const c = CODES[lang];
  const got = swapCoins(trip.homeCoins, trip.rates[week]);
  const tone = good ? "var(--color-teal)" : "var(--color-accent)";
  const w = compact ? 340 : 290;
  const h = compact ? 170 : 196;
  const sideX = compact ? 16 : 20;
  const noteW = compact ? 96 : 100;
  const arrowD = compact
    ? "M120 41 H146 M137 32 L146 41 L137 50"
    : "M132 45 H162 M152 35 L162 45 L152 55";
  const secondX = compact ? 154 : 172;
  const noteY = compact ? 12 : 16;
  const carX = compact ? 20 : 34;
  const carY = compact ? 82 : 100;
  const badgeX = compact ? 170 : 196;
  const badgeY = compact ? 118 : 132;
  const upX = compact ? 292 : 250;
  const up = good
    ? `M${upX} ${compact ? 128 : 160} V${compact ? 60 : 124} M${upX - 12} ${compact ? 74 : 136} L${upX} ${compact ? 58 : 122} L${upX + 12} ${compact ? 74 : 136}`
    : `M${upX} ${compact ? 60 : 124} V${compact ? 128 : 160} M${upX - 12} ${compact ? 114 : 148} L${upX} ${compact ? 130 : 162} L${upX + 12} ${compact ? 114 : 148}`;
  return (
    <Pop x={x} y={y}>
      <rect
        width={w}
        height={h}
        rx="26"
        fill="var(--color-surface)"
        stroke={tone}
        strokeWidth="4"
      />
      <Note x={sideX} y={noteY} n={trip.homeCoins} code={c.home} tone="home" w={noteW} h={58} />
      <path
        d={arrowD}
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Note x={secondX} y={noteY} n={got} code={c.away} tone="away" w={noteW} h={58} />
      <g transform={`translate(${carX} ${carY})`}>
        <Car x={0} y={0} w={110} />
      </g>
      {good ? <TickBadge cx={badgeX} cy={badgeY} r={22} /> : <Ban cx={badgeX} cy={badgeY} r={24} />}
      <path
        d={up}
        stroke={tone}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Pop>
  );
}

/** Beat 7: more of the other money means your money reaches further. */
export function ReachFurtherDiagram({ lang, step }: DiagramProps) {
  const compact = useCompact();
  return (
    <Canvas
      compact={compact}
      label={txt(
        "More euros for the same rupees means the rupees reach further. Fewer euros means they buy less.",
        "Mehr Rupien für dieselben Euro heißt: Die Euro reichen weiter. Weniger Rupien heißt: Sie kaufen weniger.",
        "Więcej rupii za te same złote znaczy, że złote wystarczą na więcej. Mniej rupii znaczy, że kupią mniej.",
        lang,
      )}
    >
      {step >= 1 && (
        <Reach
          x={compact ? 10 : 14}
          y={compact ? 66 : 74}
          lang={lang}
          week={2}
          good
          compact={compact}
        />
      )}
      {step >= 2 && (
        <Reach
          x={compact ? 10 : 336}
          y={compact ? 244 : 74}
          lang={lang}
          week={1}
          good={false}
          compact={compact}
        />
      )}
      {step >= 3 && (
        <TermChip x={compact ? 50 : 190} y={compact ? 4 : 8} w={260}>
          {txt(TERM.rate.en, TERM.rate.de, TERM.rate.pl, lang)}
        </TermChip>
      )}
    </Canvas>
  );
}
