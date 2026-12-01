import type { ReactNode } from "react";
import { CastPerson } from "../components/cast";
import type { CastName } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import { Clock, NoSign } from "../components/icons";
import type { Mood } from "../components/icons";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import { MAX_BIKES, PIP_COINS, bikesPerDay, pipCanBuy, priceOfBike } from "./massproduction.logic";
import type { Method } from "./massproduction.logic";
import "./massproduction.css";

const FILES = import.meta.glob<string>("../kit/objects/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

const BENCH_TOP = "#A86B32";
const BENCH = "#C98B4E";
const FRAME = "var(--color-accent)";
const INK = "var(--color-ink)";
const TIRE = "var(--color-ink)";
const SPOKE = "var(--color-ink-muted)";

export function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

/** Story money: the shared kit coin. `size` is the width. */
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
  size = 140,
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

function Wheel({
  cx,
  cy,
  r = 17,
  width = 5,
}: {
  cx: number;
  cy: number;
  r?: number;
  width?: number;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--color-surface)" stroke={TIRE} strokeWidth={width} />
      <path
        d={`M${cx - r + 3} ${cy} H${cx + r - 3} M${cx} ${cy - r + 3} V${cy + r - 3}`}
        stroke={SPOKE}
        strokeWidth={Math.max(1.2, width / 3)}
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r={Math.max(2.5, r / 6)} fill={TIRE} />
    </g>
  );
}

/** A flat side view bike in a 100 x 60 box. `w` is the width. */
function Bike({
  x = 0,
  y = 0,
  w = 100,
  frame = FRAME,
  rear = true,
  front = true,
  ghost = false,
}: {
  x?: number;
  y?: number;
  w?: number;
  frame?: string;
  rear?: boolean;
  front?: boolean;
  ghost?: boolean;
}) {
  if (ghost) {
    return (
      <g transform={`translate(${x} ${y}) scale(${w / 100})`}>
        <rect
          x="4"
          y="4"
          width="92"
          height="52"
          rx="12"
          fill="none"
          stroke="var(--color-stone-locked-shadow)"
          strokeWidth="3"
          strokeDasharray="7 6"
        />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 100})`}>
      {rear && <Wheel cx={22} cy={40} />}
      {front && <Wheel cx={78} cy={40} />}
      <path
        d="M22 40 L40 18 L68 18 L78 40 M46 40 L40 18 M46 40 L68 18 M22 40 L46 40"
        stroke={frame}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M33 12 H46 M68 18 L66 8 H77"
        stroke={INK}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}

/** A flat side view car in a 100 x 44 box. `w` is the width. */
function Car({ x = 0, y = 0, w = 100 }: { x?: number; y?: number; w?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 100})`}>
      <path
        d="M4 32 V24 Q4 20 9 19 L24 16 L36 4 Q38 2 42 2 H64 Q68 2 70 4 L82 17 L92 20 Q97 21 97 26 V32 Z"
        fill={FRAME}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M30 17 L40 7 H48 V17 Z M53 17 V7 H63 L73 17 Z" fill="var(--color-teal-tint)" />
      <circle cx="26" cy="33" r="9" fill={TIRE} />
      <circle cx="26" cy="33" r="3.5" fill="var(--color-surface)" />
      <circle cx="74" cy="33" r="9" fill={TIRE} />
      <circle cx="74" cy="33" r="3.5" fill="var(--color-surface)" />
    </g>
  );
}

/** A moving belt. Its top edge is at `y`. */
function Belt({ x, y, w }: { x: number; y: number; w: number }) {
  const dots = Math.floor((w - 20) / 40);
  return (
    <g>
      <rect x={x} y={y} width={w} height="20" rx="10" fill="var(--color-ink-muted)" />
      {Array.from({ length: dots + 1 }, (_, i) => (
        <circle key={i} cx={x + 18 + i * 40} cy={y + 10} r="4" fill="var(--color-surface-sunken)" />
      ))}
    </g>
  );
}

function Bench({
  x,
  y,
  w = 250,
  floor = 226,
}: {
  x: number;
  y: number;
  w?: number;
  floor?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="14" rx="6" fill={BENCH_TOP} />
      <rect x={x + 12} y={y + 14} width="16" height={floor - y - 14} fill={BENCH} />
      <rect x={x + w - 28} y={y + 14} width="16" height={floor - y - 14} fill={BENCH} />
    </g>
  );
}

function PriceTag({
  x,
  y,
  price,
  w = 130,
  tone = "sun",
  crossed = false,
}: {
  x: number;
  y: number;
  price: number;
  w?: number;
  tone?: "sun" | "teal";
  crossed?: boolean;
}) {
  const fill = tone === "teal" ? "var(--color-teal-tint)" : "var(--color-sun-tint)";
  const edge = tone === "teal" ? "var(--color-teal)" : "var(--color-ink)";
  return (
    <Pop x={x} y={y}>
      <rect width={w} height="70" rx="14" fill={fill} stroke={edge} strokeWidth="4" />
      <circle cx="16" cy="16" r="5" fill="var(--color-surface)" stroke={edge} strokeWidth="3" />
      <text className="mp-price" x={w / 2 + 6} y="46" textAnchor="middle">
        {price}
      </text>
      <Coin x={w - 34} y={-14} size={34} />
      {crossed && (
        <path
          d={`M10 60 L${w - 10} 10`}
          stroke="var(--color-accent)"
          strokeWidth="6"
          strokeLinecap="round"
        />
      )}
    </Pop>
  );
}

function CheckBadge({ x, y, size = 44 }: { x: number; y: number; size?: number }) {
  return (
    <Pop x={x} y={y}>
      <circle cx={size / 2} cy={size / 2} r={size / 2} fill="var(--color-teal)" />
      <path
        d={`M${size * 0.27} ${size * 0.52} L${size * 0.44} ${size * 0.68} L${size * 0.74} ${size * 0.34}`}
        stroke="#fff"
        strokeWidth={size * 0.12}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Pop>
  );
}

function Pill({
  x,
  y,
  w,
  children,
  tone = "sun",
}: {
  x: number;
  y: number;
  w: number;
  children: ReactNode;
  tone?: "sun" | "teal";
}) {
  return (
    <Pop x={x} y={y}>
      <rect
        width={w}
        height="46"
        rx="23"
        fill={tone === "teal" ? "var(--color-teal-tint)" : "var(--color-sun-tint)"}
        stroke={tone === "teal" ? "var(--color-teal)" : "var(--color-hint-border)"}
        strokeWidth="3"
      />
      <text className="diagram-name" x={w / 2} y="31" textAnchor="middle">
        {children}
      </text>
    </Pop>
  );
}

/** One bike wheel drawn a little different each time, like a handmade part. */
function HandmadeWheel({
  cx,
  cy,
  r,
  spokes,
}: {
  cx: number;
  cy: number;
  r: number;
  spokes: number;
}) {
  const lines = Array.from({ length: spokes }, (_, i) => {
    const a = (Math.PI * i) / spokes;
    return `M${(cx - (r - 4) * Math.cos(a)).toFixed(1)} ${(cy - (r - 4) * Math.sin(a)).toFixed(1)} L${(cx + (r - 4) * Math.cos(a)).toFixed(1)} ${(cy + (r - 4) * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--color-surface)" stroke={TIRE} strokeWidth="6" />
      <path d={lines} stroke={SPOKE} strokeWidth="2" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="4" fill={TIRE} />
    </g>
  );
}

export function WorkshopDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={txt("Maya's workshop", "Mayas Werkstatt", "Warsztat Mai", lang)}>
      <Ground />
      {step >= 1 && <Person who="Maya" x={40} y={56} size={170} name="Maya" />}
      <Bench x={200} y={170} w={270} />
      {step >= 2 && (
        <Pop x={0} y={0}>
          <HandmadeWheel cx={262} cy={134} r={32} spokes={3} />
          <Bike x={320} y={96} w={120} rear={false} front={false} />
        </Pop>
      )}
      {step >= 3 && (
        <Pill x={236} y={20} w={250}>
          {txt("Fits one bike only", "Passt nur hier", "Pasuje tylko tu", lang)}
        </Pill>
      )}
      {step >= 4 && (
        <Pop x={0} y={0}>
          <Clock x={510} y={78} size={100} />
          <text className="diagram-name" x={560} y={206} textAnchor="middle">
            {txt("Many days", "Viele Tage", "Wiele dni", lang)}
          </text>
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function PriceDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt("A bike costs a lot", "Ein Fahrrad kostet viel", "Rower jest drogi", lang)}
    >
      <Ground />
      {step >= 1 && (
        <Pop x={0} y={0}>
          <Bench x={30} y={190} w={260} />
          <Bike x={60} y={92} w={170} />
        </Pop>
      )}
      {step >= 2 && <PriceTag x={296} y={50} price={500} />}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <Coin x={330} y={156} size={46} />
          <text className="mp-price" x={386} y={192}>
            {PIP_COINS}
          </text>
        </Pop>
      )}
      {step >= 3 && (
        <Person who="Pip" x={480} y={76} size={150} mood={step >= 4 ? "sad" : "think"} />
      )}
      {step >= 4 && (
        <Pop x={0} y={0}>
          <NoSign x={168} y={84} size={74} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function InterchangeableDiagram({ lang, step }: DiagramProps) {
  const same = step >= 3;
  return (
    <DiagramCanvas
      label={txt("Parts that are the same", "Gleiche Teile", "Takie same części", lang)}
    >
      <Ground />
      {step >= 4 && (
        <TermChip x={60} y={14} w={300}>
          {txt("interchangeable parts", "austauschbare Teile", "części wymienne", lang)}
        </TermChip>
      )}
      {step >= 1 && !same && (
        <Pop x={0} y={0}>
          <HandmadeWheel cx={70} cy={160} r={26} spokes={3} />
          <HandmadeWheel cx={170} cy={156} r={34} spokes={5} />
          <HandmadeWheel cx={274} cy={162} r={30} spokes={4} />
        </Pop>
      )}
      {same && (
        <Pop x={0} y={0}>
          {[70, 170, 270].map((cx) => (
            <Wheel key={cx} cx={cx} cy={158} r={32} width={6} />
          ))}
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Bike x={400} y={104} w={200} front={step >= 5} />
        </Pop>
      )}
      {step >= 2 && step < 5 && (
        <Pop x={0} y={0}>
          <NoSign x={510} y={150} size={70} />
        </Pop>
      )}
      {step >= 5 && (
        <Pop x={0} y={0}>
          <path
            d="M322 122 Q440 36 545 144"
            stroke="var(--color-teal)"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <polygon
            points="552,152 530,142 546,128"
            fill="var(--color-teal)"
            stroke="var(--color-teal)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </Pop>
      )}
      {step >= 5 && <CheckBadge x={560} y={80} size={52} />}
    </DiagramCanvas>
  );
}

const STATION_X = [150, 320, 490];
const STATION_WHO: CastName[] = ["Sam", "Finn", "Bea"];

function stationNames(lang: Lang): string[] {
  return [
    txt("Frame", "Rahmen", "Rama", lang),
    txt("Wheels", "Räder", "Koła", lang),
    txt("Inspect", "Prüfen", "Kontrola", lang),
  ];
}

export function AssemblyLineDiagram({ lang, step }: DiagramProps) {
  const names = stationNames(lang);
  return (
    <DiagramCanvas label={txt("An assembly line", "Ein Fließband", "Taśma montażowa", lang)}>
      <Ground />
      {step >= 3 &&
        STATION_X.map((cx, i) => (
          <Person key={cx} who={STATION_WHO[i]} x={cx - 65} y={68} size={130} name="" />
        ))}
      {step >= 1 && (
        <Pop x={0} y={0}>
          <Belt x={30} y={190} w={580} />
        </Pop>
      )}
      {step >= 1 && (
        <TermChip x={170} y={12} w={300}>
          {txt("assembly line", "Fließband", "taśma montażowa", lang)}
        </TermChip>
      )}
      {step === 2 && (
        <Pop x={0} y={0}>
          <Bike x={100} y={130} w={100} />
          <Arrow from={[230, 160]} to={[330, 160]} color="var(--color-teal)" width={6} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <Bike x={100} y={130} w={100} rear={false} front={false} />
          <Bike x={270} y={130} w={100} front={false} />
          <Bike x={440} y={130} w={100} />
        </Pop>
      )}
      {step >= 4 &&
        STATION_X.map((cx, i) => (
          <Pop key={cx} x={cx} y={0}>
            <text className="diagram-name" y={250} textAnchor="middle">
              {i + 1}. {names[i]}
            </text>
          </Pop>
        ))}
    </DiagramCanvas>
  );
}

export function FordDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt("Cars on a moving line", "Autos am Fließband", "Samochody na taśmie", lang)}
    >
      {step >= 1 && (
        <Pop x={0} y={0}>
          <Belt x={30} y={116} w={340} />
          <Car x={40} y={34} w={170} />
          <Car x={220} y={34} w={170} />
        </Pop>
      )}
      {step >= 1 && (
        <Pop x={430} y={46}>
          <rect width="160" height="56" rx="28" fill="var(--color-accent)" />
          <text className="chip-text" x="80" y="38" textAnchor="middle">
            1913
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <rect
            x="40"
            y="160"
            width="560"
            height="38"
            rx="12"
            fill="var(--color-accent-tint)"
            stroke="var(--color-accent)"
            strokeWidth="3"
          />
          <text className="diagram-name" x="60" y="186">
            {txt("Over 12 hours", "Über 12 Stunden", "Ponad 12 godzin", lang)}
          </text>
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <rect x="40" y="212" width="74" height="38" rx="12" fill="var(--color-teal)" />
          <text className="diagram-name" x="132" y="238">
            {txt("About 93 minutes", "Etwa 93 Minuten", "Około 93 minut", lang)}
          </text>
        </Pop>
      )}
      {step >= 4 && <CheckBadge x={560} y={206} size={50} />}
    </DiagramCanvas>
  );
}

export function MassProductionDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Many bikes, lower price",
        "Viele Fahrräder, niedriger Preis",
        "Dużo rowerów, niższa cena",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && (
        <TermChip x={30} y={12} w={300}>
          {txt("mass production", "Massenfertigung", "produkcja masowa", lang)}
        </TermChip>
      )}
      {step >= 1 && (
        <Pop x={0} y={0}>
          <Belt x={20} y={186} w={340} />
          <Bike x={34} y={128} w={96} />
          <Bike x={140} y={128} w={96} />
          <Bike x={246} y={128} w={96} />
        </Pop>
      )}
      {step >= 2 && <PriceTag x={384} y={24} price={500} w={104} crossed />}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <path
            d="M436 104 V132 M424 122 L436 134 L448 122"
            stroke="var(--color-teal)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Pop>
      )}
      {step >= 3 && <PriceTag x={384} y={146} price={50} w={104} tone="teal" />}
      {step >= 4 && <Person who="Pip" x={508} y={56} size={140} mood="happy" name="" />}
      {step >= 4 && (
        <Pop x={0} y={0}>
          <Bike x={492} y={160} w={112} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

interface SceneLayout {
  w: number;
  h: number;
  stationX: number[];
  stationW: number;
  personSize: number;
  beltX: number;
  beltW: number;
  mayaX: number;
  benchX: number;
  benchW: number;
  labelX: number;
  labelY: number;
  gridX: number;
  gridY: number;
  bikeW: number;
  tag: { x: number; y: number; w: number; h: number; price: number; coins: number };
  pip: { x: number; y: number; size: number };
  purse: { x: number; y: number; text: number };
}

const WIDE: SceneLayout = {
  w: 640,
  h: 320,
  stationX: [235, 335, 435],
  stationW: 96,
  personSize: 100,
  beltX: 180,
  beltW: 310,
  mayaX: 275,
  benchX: 190,
  benchW: 290,
  labelX: 335,
  labelY: 198,
  gridX: 170,
  gridY: 210,
  bikeW: 60,
  tag: { x: 500, y: 64, w: 134, h: 130, price: 80, coins: 112 },
  pip: { x: 14, y: 56, size: 140 },
  purse: { x: 26, y: 212, text: 248 },
};

/** A tall layout for phones: the same parts, stacked, so they stay big. */
const COMPACT: SceneLayout = {
  w: 360,
  h: 430,
  stationX: [62, 180, 298],
  stationW: 104,
  personSize: 100,
  beltX: 0,
  beltW: 360,
  mayaX: 115,
  benchX: 60,
  benchW: 240,
  labelX: 180,
  labelY: 196,
  gridX: 13,
  gridY: 208,
  bikeW: 62,
  tag: { x: 204, y: 318, w: 146, h: 104, price: 66, coins: 96 },
  pip: { x: 0, y: 306, size: 116 },
  purse: { x: 92, y: 340, text: 372 },
};

/** The toy picture: Maya at her bench or the line, the bikes of one day, and the price Pip sees. */
export function BikeFactoryScene({
  lang,
  method,
  stations,
  compact = false,
}: {
  lang: Lang;
  method: Method;
  stations: number;
  compact?: boolean;
}) {
  const L = compact ? COMPACT : WIDE;
  const bikes = bikesPerDay(method, stations);
  const price = priceOfBike(bikes);
  const affordable = pipCanBuy(price);
  const names = stationNames(lang);
  const pitch = L.bikeW + 6;
  return (
    <svg
      className="diagram"
      viewBox={`0 0 ${L.w} ${L.h}`}
      role="img"
      aria-label={txt("The bike factory", "Die Fahrradfabrik", "Fabryka rowerów", lang)}
    >
      {method === "hand" ? (
        <g key="hand">
          <Person who="Maya" x={L.mayaX} y={26} size={130} name="" />
          <Bench x={L.benchX} y={118} w={L.benchW} floor={176} />
        </g>
      ) : (
        <g key="line">
          {L.stationX.map((cx, i) => {
            const on = i < stations;
            return (
              <g key={cx}>
                {on && (
                  <Person
                    who={STATION_WHO[i]}
                    x={cx - L.personSize / 2}
                    y={4}
                    size={L.personSize}
                    name=""
                  />
                )}
                <rect
                  x={cx - L.stationW / 2}
                  y={104}
                  width={L.stationW}
                  height="34"
                  rx="10"
                  fill={on ? "var(--color-teal-tint)" : "var(--color-surface-sunken)"}
                  stroke={on ? "var(--color-teal)" : "var(--color-stone-locked-shadow)"}
                  strokeWidth="3"
                  strokeDasharray={on ? undefined : "6 5"}
                />
                <text className="mp-station" x={cx} y={127} textAnchor="middle">
                  {names[i]}
                </text>
              </g>
            );
          })}
          <Belt x={L.beltX} y={142} w={L.beltW} />
        </g>
      )}
      <text className="mp-label" x={L.labelX} y={L.labelY} textAnchor="middle">
        {txt("Bikes in one day", "Fahrräder an einem Tag", "Rowery w jeden dzień", lang)}
      </text>
      {Array.from({ length: MAX_BIKES }, (_, i) => {
        const bx = L.gridX + (i % 5) * pitch;
        const by = L.gridY + Math.floor(i / 5) * 46;
        return i < bikes ? (
          <Pop key={`b${i}`} x={bx} y={by}>
            <Bike w={L.bikeW} />
          </Pop>
        ) : (
          <g key={`g${i}`}>
            <Bike x={bx} y={by} w={L.bikeW} ghost />
          </g>
        );
      })}
      <Pop x={L.tag.x} y={L.tag.y}>
        <rect
          width={L.tag.w}
          height={L.tag.h}
          rx="18"
          fill={affordable ? "var(--color-teal-tint)" : "var(--color-sun-tint)"}
          stroke={affordable ? "var(--color-teal)" : "var(--color-ink)"}
          strokeWidth="4"
        />
        <circle cx="20" cy="20" r="6" fill="var(--color-surface)" stroke={INK} strokeWidth="3" />
        <text
          className="mp-price mp-price-big"
          x={L.tag.w / 2}
          y={L.tag.price}
          textAnchor="middle"
          style={compact ? { fontSize: 46 } : undefined}
        >
          {price}
        </text>
        <text className="mp-label" x={L.tag.w / 2} y={L.tag.coins} textAnchor="middle">
          {txt("coins", "Münzen", "monet", lang)}
        </text>
      </Pop>
      <Person
        who="Pip"
        x={L.pip.x}
        y={L.pip.y}
        size={L.pip.size}
        mood={affordable ? "happy" : "sad"}
        name=""
      />
      <Coin x={L.purse.x} y={L.purse.y} size={46} />
      <text className="mp-price" x={L.purse.x + 56} y={L.purse.y + 36}>
        {PIP_COINS}
      </text>
    </svg>
  );
}
