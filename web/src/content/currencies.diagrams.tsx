import type { ReactNode } from "react";
import { CastPerson } from "../components/cast";
import type { CastName } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { Mood } from "../components/icons";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import { shopTakesNote, SHOPS } from "./currencies.logic";
import "./currencies.css";

const FILES = import.meta.glob<string>("../kit/objects/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

type ObjectName = "bread" | "coin" | "coins" | "bank" | "shoe" | "ice-cream-cart";

const NATIVE: Record<ObjectName, [number, number]> = {
  bread: [80, 56],
  coin: [48, 48],
  coins: [96, 72],
  bank: [140, 120],
  shoe: [80, 52],
  "ice-cream-cart": [120, 120],
};

const SACK = "#C9A46A";
const SACK_SHADE = "#A98448";
const WOOD = "#8A5A3B";
const COUNTER = "#C98B4E";
const NOTE_GREEN = "#CFE3A2";
const NOTE_EDGE = "#A9C777";
const SKIN = "#E8C9A4";

export function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

/** A shared kit object (web/src/kit/objects) drawn inside an SVG diagram. `w` is the width. */
function Obj({
  name,
  x = 0,
  y = 0,
  w = NATIVE[name][0],
}: {
  name: ObjectName;
  x?: number;
  y?: number;
  w?: number;
}) {
  const h = (w * NATIVE[name][1]) / NATIVE[name][0];
  return (
    <image
      x={x}
      y={y}
      width={w}
      height={h}
      href={FILES[`../kit/objects/${name}.svg`]}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    />
  );
}

/** Story money: the kit coin, `size` is the width. */
function Coin({ x = 0, y = 0, size = 40 }: { x?: number; y?: number; size?: number }) {
  return <Obj name="coin" x={x} y={y} w={size} />;
}

function Person({
  who,
  x,
  y = 52,
  size = 160,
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
  return <rect x="-600" y="212" width="1840" height="68" fill="var(--color-meadow)" />;
}

/** A paper note, drawn flat. (x, y) is the top left corner, `w` the width. */
function Note({ x, y, w = 90 }: { x: number; y: number; w?: number }) {
  const h = w * 0.55;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y={h * 0.08} width={w} height={h} rx={w * 0.07} fill={NOTE_EDGE} />
      <rect width={w} height={h} rx={w * 0.07} fill={NOTE_GREEN} />
      <rect
        x={w * 0.06}
        y={h * 0.14}
        width={w * 0.88}
        height={h * 0.72}
        rx={w * 0.04}
        fill="none"
        stroke={NOTE_EDGE}
        strokeWidth={Math.max(2, w * 0.025)}
      />
      <circle cx={w / 2} cy={h / 2} r={h * 0.26} fill={NOTE_EDGE} />
    </g>
  );
}

/** A strong box with a round door. 150 wide and 130 tall. `open` shows the gold inside. */
function Vault({
  x,
  y,
  s = 1,
  open = false,
}: {
  x: number;
  y: number;
  s?: number;
  open?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="22" y="120" width="22" height="10" rx="3" fill="var(--color-ink-muted)" />
      <rect x="106" y="120" width="22" height="10" rx="3" fill="var(--color-ink-muted)" />
      <rect width="150" height="124" rx="16" fill="var(--color-ink-subtle)" />
      <rect x="8" y="8" width="134" height="108" rx="11" fill="var(--color-stone-locked-shadow)" />
      {open ? (
        <g>
          <circle cx="72" cy="62" r="40" fill="var(--color-ink)" />
          <g transform="translate(40 40)">
            <Obj name="coins" w={64} />
          </g>
          <ellipse cx="126" cy="62" rx="13" ry="38" fill="var(--color-stone-locked)" />
          <circle cx="126" cy="62" r="5" fill="var(--color-ink)" />
        </g>
      ) : (
        <g>
          <circle cx="75" cy="62" r="40" fill="var(--color-stone-locked)" />
          <circle
            cx="75"
            cy="62"
            r="29"
            fill="none"
            stroke="var(--color-stone-locked-shadow)"
            strokeWidth="5"
          />
          <path
            d="M75 46 V78 M59 62 H91"
            stroke="var(--color-ink)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="75" cy="62" r="8" fill="var(--color-ink)" />
        </g>
      )}
    </g>
  );
}

/** A heavy sack of gold coins. 100 wide and 100 tall. */
function Sack({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform="translate(34 2)">
        <Obj name="coin" w={32} />
      </g>
      <path d="M18 40 Q-4 72 10 94 Q50 106 90 94 Q104 72 82 40 Z" fill={SACK_SHADE} />
      <path d="M18 40 Q0 70 12 88 Q50 98 88 88 Q100 70 82 40 Z" fill={SACK} />
      <path d="M30 36 Q20 16 36 20 L50 30 L64 20 Q80 16 70 36 Z" fill={SACK} />
      <rect x="28" y="34" width="44" height="10" rx="5" fill={WOOD} />
      <circle cx="50" cy="66" r="13" fill={SACK_SHADE} />
      <circle cx="50" cy="66" r="8" fill={SACK} />
    </g>
  );
}

/** A masked thief, running. About 100 wide and 140 tall. */
function Thief({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M34 96 L18 134 M58 96 L74 128"
        stroke="var(--color-ink)"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path d="M30 66 L-4 74" stroke="var(--color-ink)" strokeWidth="11" strokeLinecap="round" />
      <path d="M62 66 L82 84" stroke="var(--color-ink)" strokeWidth="11" strokeLinecap="round" />
      <rect x="22" y="54" width="52" height="54" rx="20" fill="var(--color-ink-muted)" />
      <circle cx="48" cy="34" r="25" fill={SKIN} />
      <path d="M23 32 Q24 6 48 6 Q72 6 73 32 Z" fill="var(--color-ink)" />
      <rect x="25" y="28" width="46" height="16" rx="8" fill="var(--color-ink)" />
      <circle cx="38" cy="36" r="3.6" fill="var(--color-surface)" />
      <circle cx="58" cy="36" r="3.6" fill="var(--color-surface)" />
    </g>
  );
}

/** A round sign with a tick or a cross inside, centred on (x, y). */
function Mark({ x, y, kind, r = 15 }: { x: number; y: number; kind: "yes" | "no"; r?: number }) {
  const color = kind === "yes" ? "var(--color-teal)" : "var(--color-accent)";
  const d =
    kind === "yes"
      ? `M${x - r * 0.45} ${y} l${r * 0.32} ${r * 0.38} l${r * 0.6} ${-r * 0.8}`
      : `M${x - r * 0.38} ${y - r * 0.38} L${x + r * 0.38} ${y + r * 0.38} M${x + r * 0.38} ${y - r * 0.38} L${x - r * 0.38} ${y + r * 0.38}`;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} />
      <path
        d={d}
        fill="none"
        stroke="var(--color-surface)"
        strokeWidth={r * 0.28}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A "no" sign: a ring with a slash, drawn over something. Centred on (x, y). */
function NoSign({ x, y, r = 34 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill="var(--color-surface)"
        fillOpacity="0.85"
        stroke="var(--color-accent)"
        strokeWidth="8"
      />
      <path
        d={`M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7}`}
        stroke="var(--color-accent)"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </g>
  );
}

/** A thought bubble. `tail` is where the first small circle sits. Children start at (0, 0). */
function Thought({
  x,
  y,
  w,
  h,
  tail,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tail: [number, number];
  children: ReactNode;
}) {
  return (
    <Pop x={x} y={y}>
      <rect
        width={w}
        height={h}
        rx={h / 2}
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      <circle
        cx={tail[0]}
        cy={tail[1]}
        r="7"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      <circle
        cx={tail[0] + 8}
        cy={tail[1] + 16}
        r="4.5"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      {children}
    </Pop>
  );
}

/** A plank on legs. `x` is the left end of the 150 wide counter. */
function ShopCounter({ x, y = 188, children }: { x: number; y?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width="150" height="10" rx="5" fill="var(--color-amber)" />
      <rect x="8" y="10" width="134" height="24" rx="5" fill={COUNTER} />
      {children}
    </g>
  );
}

/** Beat 1: gold coins are heavy and risky to carry. Then the word currency. */
export function HeavyGoldDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Finn has gold coins. The heavy sack pulls on him and a thief wants it.",
        "Finn hat Goldmünzen. Der schwere Sack zieht an ihm und ein Dieb will ihn.",
        "Finn ma złote monety. Ciężki worek go ciągnie, a złodziej chce go zabrać.",
        lang,
      )}
    >
      <Ground />
      <Person who="Finn" x={30} mood={step >= 2 ? "sad" : "happy"} />
      {step === 1 && (
        <Pop x={200} y={142}>
          <Obj name="coins" w={110} />
        </Pop>
      )}
      {step >= 2 && (
        <g>
          <Pop x={196} y={82}>
            <Sack x={0} y={0} s={1.3} />
          </Pop>
          <Arrow from={[260, 66]} to={[260, 90]} color="var(--color-accent)" width={7} head={14} />
        </g>
      )}
      {step >= 3 && (
        <g>
          <Pop x={450} y={62}>
            <Thief x={0} y={0} />
          </Pop>
          <Arrow
            from={[442, 150]}
            to={[340, 160]}
            color="var(--color-accent)"
            width={6}
            head={16}
          />
          <Pop x={400} y={110}>
            <circle r="17" fill="var(--color-accent)" />
            <text className="cur-bang" y="9" textAnchor="middle">
              !
            </text>
          </Pop>
        </g>
      )}
      {step >= 4 && (
        <TermChip x={170} y={6} w={300}>
          {txt("currency", "Währung", "waluta", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: the vault keeps the gold and hands out a paper note. */
export function VaultNoteDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Finn's gold goes into the vault. The vault gives out a paper note.",
        "Finns Gold geht in den Tresor. Der Tresor gibt einen Geldschein heraus.",
        "Złoto Finna trafia do skarbca. Skarbiec wydaje papierowy banknot.",
        lang,
      )}
    >
      <Ground />
      <Person who="Finn" x={-6} size={150} y={62} />
      <Pop x={128} y={146}>
        <Obj name="coins" w={90} />
      </Pop>
      {step >= 1 && (
        <g>
          <Arrow from={[222, 160]} to={[292, 150]} width={6} head={14} />
          <Pop x={300} y={82}>
            <Vault x={0} y={0} open={step < 2} />
          </Pop>
        </g>
      )}
      {step >= 3 && (
        <g>
          <Arrow from={[458, 148]} to={[506, 148]} width={6} head={14} />
          <Pop x={516} y={118}>
            <Note x={0} y={0} w={100} />
          </Pop>
        </g>
      )}
      {step >= 4 && (
        <TermChip x={170} y={6} w={300}>
          {txt("banknote", "Geldschein", "banknot", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 3: Finn buys bread with the light note. Bea trusts the vault. */
export function NoteBuysBreadDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Finn gives Bea the light note. Bea gives Finn bread.",
        "Finn gibt Bea den leichten Schein. Bea gibt Finn Brot.",
        "Finn daje Bei lekki banknot. Bea daje Finnowi chleb.",
        lang,
      )}
    >
      <Ground />
      <Person who="Finn" x={0} />
      {step >= 1 && (
        <Pop x={116} y={118}>
          <Note x={0} y={0} w={70} />
        </Pop>
      )}
      {step >= 2 && (
        <g>
          <Person who="Bea" x={470} />
          <ShopCounter x={440}>
            <Obj name="bread" x={14} y={-40} w={56} />
          </ShopCounter>
          <Arrow from={[200, 112]} to={[428, 112]} width={6} head={14} />
          <Pop x={296} y={72}>
            <Note x={0} y={0} w={64} />
          </Pop>
          <Thought x={330} y={2} w={170} h={60} tail={[514, 72]}>
            <g transform="translate(22 10) scale(0.34)">
              <Vault x={0} y={0} />
            </g>
            <Arrow from={[84, 31]} to={[112, 31]} width={4} head={9} />
            <Coin x={118} y={14} size={32} />
          </Thought>
        </g>
      )}
      {step >= 3 && (
        <g>
          <Arrow from={[428, 178]} to={[200, 178]} width={6} head={14} />
          <Pop x={298} y={124}>
            <Obj name="bread" w={64} />
          </Pop>
        </g>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: a note is a promise to swap back for gold, one coin for each note. */
export function GoldStandardDiagram({ lang, step }: DiagramProps) {
  const rows = [60, 108, 156];
  return (
    <DiagramCanvas
      label={txt(
        "Every note can be swapped for one gold coin in the vault.",
        "Jeden Schein kann man im Tresor gegen eine Goldmünze tauschen.",
        "Każdy banknot można w skarbcu wymienić na jedną złotą monetę.",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && (
        <Pop x={245} y={82}>
          <Vault x={0} y={0} open />
        </Pop>
      )}
      {step >= 2 &&
        rows.map((y) => (
          <g key={y}>
            <Pop x={40} y={y}>
              <Note x={0} y={0} w={78} />
            </Pop>
            <Arrow from={[126, y + 22]} to={[238, 148]} width={4} head={11} />
            <Arrow from={[402, 148]} to={[496, y + 24]} width={4} head={11} />
            <Pop x={504} y={y}>
              <Coin x={0} y={0} size={48} />
            </Pop>
          </g>
        ))}
      {step >= 3 && (
        <TermChip x={170} y={6} w={300}>
          {txt("gold standard", "Goldstandard", "standard złota", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: in 1971 the swap for gold ends, but the notes still buy bread. */
export function PromiseEndsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "In 1971 the United States stops swapping notes for gold. Notes still buy bread.",
        "1971 hören die USA auf, Scheine gegen Gold zu tauschen. Scheine kaufen weiter Brot.",
        "W 1971 roku USA przestają wymieniać banknoty na złoto. Banknoty nadal kupują chleb.",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && (
        <g>
          <Pop x={20} y={64}>
            <Obj name="bank" w={150} />
            <text className="diagram-name" x="75" y="152" textAnchor="middle">
              {txt("United States", "USA", "USA", lang)}
            </text>
          </Pop>
          <Pop x={236} y={8}>
            <rect
              width="168"
              height="60"
              rx="14"
              fill="var(--color-surface)"
              stroke="var(--color-ink)"
              strokeWidth="3"
            />
            <path
              d="M0 18 V14 A14 14 0 0 1 14 0 H154 A14 14 0 0 1 168 14 V18 Z"
              fill="var(--color-accent)"
            />
            <text className="cur-year" x="84" y="49" textAnchor="middle">
              1971
            </text>
          </Pop>
        </g>
      )}
      {step >= 2 && (
        <g>
          <Pop x={226} y={110}>
            <Note x={0} y={0} w={92} />
          </Pop>
          <Arrow from={[330, 134]} to={[470, 134]} width={6} head={14} />
          <Pop x={486} y={108}>
            <Coin x={0} y={0} size={54} />
          </Pop>
        </g>
      )}
      {step >= 3 && (
        <Pop x={400} y={134}>
          <NoSign x={0} y={0} r={32} />
        </Pop>
      )}
      {step >= 4 && (
        <g>
          <Pop x={226} y={172}>
            <Note x={0} y={0} w={62} />
          </Pop>
          <Arrow from={[300, 192]} to={[394, 192]} width={5} head={12} />
          <Pop x={404} y={160}>
            <Obj name="bread" w={64} />
          </Pop>
          <Mark x={500} y={186} kind="yes" r={16} />
        </g>
      )}
    </DiagramCanvas>
  );
}

/** Beat 6: trust, not gold, gives the note its worth. */
export function TrustDiagram({ lang, step }: DiagramProps) {
  const folks: { who: CastName; x: number }[] = [
    { who: "Finn", x: 30 },
    { who: "Bea", x: 250 },
    { who: "Sam", x: 470 },
  ];
  return (
    <DiagramCanvas
      label={txt(
        "Everyone in town takes the note, so it is worth something.",
        "Alle in der Stadt nehmen den Schein, darum ist er etwas wert.",
        "Wszyscy w mieście biorą banknot, dlatego jest coś wart.",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && step < 4 && (
        <Pop x={270} y={6}>
          <Note x={0} y={0} w={100} />
          <text className="cur-bang cur-question" x="50" y="43" textAnchor="middle">
            ?
          </text>
        </Pop>
      )}
      {step >= 2 &&
        folks.map((f) => (
          <g key={f.who}>
            <Person who={f.who} x={f.x} y={72} size={140} />
            <Pop x={f.x + 112} y={104}>
              <Mark x={0} y={0} kind="yes" r={15} />
            </Pop>
          </g>
        ))}
      {step >= 3 && (
        <g>
          <Arrow from={[176, 150]} to={[250, 150]} width={5} head={13} />
          <Pop x={192} y={112}>
            <Note x={0} y={0} w={44} />
          </Pop>
          <Arrow from={[396, 150]} to={[466, 150]} width={5} head={13} />
          <Pop x={412} y={112}>
            <Note x={0} y={0} w={44} />
          </Pop>
        </g>
      )}
      {step >= 4 && (
        <TermChip x={170} y={6} w={300}>
          {txt("fiat money", "Fiatgeld", "pieniądz fiducjarny", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** A bread with a price tag showing one coin. */
function PricedBread({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1.15)`}>
      <Obj name="bread" w={60} />
      <rect
        x="62"
        y="2"
        width="46"
        height="40"
        rx="10"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      <Coin x={69} y={8} size={32} />
    </g>
  );
}

/** Beat 7: the central bank looks after the money and keeps prices steady. */
export function CentralBankDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "The central bank is like a vault for a whole country. It keeps prices steady.",
        "Die Zentralbank ist wie ein Tresor für ein ganzes Land. Sie hält die Preise stabil.",
        "Bank centralny jest jak skarbiec całego kraju. Dba o stabilne ceny.",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && (
        <g>
          <Pop x={6} y={46}>
            <Obj name="bank" w={176} />
          </Pop>
          <TermChip x={170} y={6} w={300}>
            {txt("central bank", "Zentralbank", "bank centralny", lang)}
          </TermChip>
        </g>
      )}
      {step >= 2 && (
        <g>
          <Pop x={186} y={124}>
            <path
              d="M0 8 H34 M0 24 H34"
              stroke="var(--color-ink)"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </Pop>
          <Pop x={224} y={80}>
            <Vault x={0} y={0} s={0.74} />
          </Pop>
        </g>
      )}
      {step >= 3 && (
        <g>
          <Pop x={340} y={102}>
            <PricedBread x={0} y={0} />
          </Pop>
          <Pop x={470} y={122}>
            <path
              d="M0 8 H32 M0 24 H32"
              stroke="var(--color-teal)"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </Pop>
          <Pop x={506} y={102}>
            <PricedBread x={0} y={0} />
          </Pop>
        </g>
      )}
    </DiagramCanvas>
  );
}

const GOODS: ObjectName[] = ["bread", "shoe", "ice-cream-cart"];
const SHOP_X = [6, 162, 318];

/** What Finn holds in a basket slot: the good, sized to fit. */
function SlotGood({ index }: { index: number }) {
  return GOODS[index] === "ice-cream-cart" ? (
    <Obj name="ice-cream-cart" x={14} y={-6} w={44} />
  ) : (
    <Obj name={GOODS[index]} x={6} y={4} w={52} />
  );
}

/** The toy picture: the vault, Finn with his note and basket, and three shops. */
export function TownScene({ lang, swapOn, shops }: { lang: Lang; swapOn: boolean; shops: number }) {
  return (
    <svg
      className="diagram cur-scene"
      viewBox="0 0 480 336"
      role="img"
      aria-label={txt(
        `The vault swaps notes for gold: ${swapOn ? "yes" : "no"}. Shops that take the note: ${shops} of ${SHOPS.length}.`,
        `Der Tresor tauscht Scheine gegen Gold: ${swapOn ? "ja" : "nein"}. Läden, die den Schein nehmen: ${shops} von ${SHOPS.length}.`,
        `Skarbiec wymienia banknoty na złoto: ${swapOn ? "tak" : "nie"}. Sklepy, które biorą banknot: ${shops} z ${SHOPS.length}.`,
        lang,
      )}
    >
      <rect width="480" height="336" rx="22" fill="var(--color-surface-sunken)" />
      <path d="M0 148 H480 V314 Q480 336 458 336 H22 Q0 336 0 314 Z" fill="var(--color-meadow)" />
      <Vault x={6} y={50} s={0.76} open={swapOn} />
      <text className="diagram-name" x="56" y="168" textAnchor="middle">
        {txt("Vault", "Tresor", "Skarbiec", lang)}
      </text>
      <Note x={122} y={42} w={46} />
      {swapOn ? (
        <g>
          <Arrow from={[176, 56]} to={[202, 56]} width={4} head={9} />
          <Arrow from={[204, 70]} to={[178, 70]} width={4} head={9} />
        </g>
      ) : (
        <NoSign x={188} y={62} r={18} />
      )}
      <Coin x={210} y={38} size={36} />
      <CastPerson who="Finn" x={262} y={20} size={130} mood="happy" />
      <text className="diagram-name" x="327" y="168" textAnchor="middle">
        Finn
      </text>
      <Note x={338} y={92} w={46} />
      {SHOPS.map((_, i) => {
        const have = shopTakesNote(i, shops);
        return (
          <g key={`slot-${i}`} transform={`translate(${404} ${24 + i * 44})`}>
            <rect
              width="64"
              height="38"
              rx="10"
              fill={have ? "var(--color-sun-tint)" : "none"}
              stroke="var(--color-ink-subtle)"
              strokeWidth="2.5"
              strokeDasharray={have ? undefined : "6 5"}
            />
            {have && <SlotGood index={i} />}
          </g>
        );
      })}
      {SHOPS.map((who, i) => {
        const takes = shopTakesNote(i, shops);
        return (
          <g key={who}>
            <CastPerson who={who} x={SHOP_X[i]} y={194} size={120} mood={takes ? "happy" : "sad"} />
            <rect
              x={SHOP_X[i] + 76}
              y={262}
              width={76}
              height={9}
              rx={4.5}
              fill="var(--color-amber)"
            />
            <rect x={SHOP_X[i] + 80} y={271} width={68} height={26} rx={5} fill={COUNTER} />
            {GOODS[i] === "ice-cream-cart" ? (
              <Obj name="ice-cream-cart" x={SHOP_X[i] + 90} y={216} w={46} />
            ) : (
              <Obj name={GOODS[i]} x={SHOP_X[i] + 87} y={GOODS[i] === "bread" ? 224 : 227} w={54} />
            )}
            <Mark x={SHOP_X[i] + 60} y={196} kind={takes ? "yes" : "no"} r={14} />
            <text className="diagram-name" x={SHOP_X[i] + 76} y="327" textAnchor="middle">
              {who}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
