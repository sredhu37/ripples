import type { ReactNode } from "react";
import { CastPerson } from "../components/cast";
import type { CastName } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { Mood } from "../components/icons";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import "./capitalism.css";

const FILES = import.meta.glob<string>("../kit/objects/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

type ObjectName = "bread" | "coin" | "fish" | "fish-gone";

const NATIVE: Record<ObjectName, [number, number]> = {
  bread: [80, 56],
  coin: [48, 48],
  fish: [80, 52],
  "fish-gone": [80, 52],
};

const BRICK = "#B8562F";
const BRICK_DARK = "#8E3F20";
const WOOD = "#8A5A3B";
const COUNTER_TOP = "#A86B32";
const COUNTER = "#C98B4E";
const ASH = "#8C8579";
const MUD = "#9C8B63";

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
function Coin({ x = 0, y = 0, size = 34 }: { x?: number; y?: number; size?: number }) {
  return <Obj name="coin" x={x} y={y} w={size} />;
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

/** A four point sparkle centred on (x, y). */
function Spark({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <path
      d={`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`}
    />
  );
}

/** A brick oven with a chimney. `x` and `y` are the top left of the oven body. */
function Oven({ x, y, shine = false }: { x: number; y: number; shine?: boolean }) {
  return (
    <Pop x={x} y={y}>
      <rect x="54" y="-34" width="18" height="40" fill={BRICK_DARK} />
      <rect x="0" y="0" width="100" height="76" rx="8" fill={BRICK} />
      <path
        d="M0 26 H100 M0 52 H100 M33 0 V26 M66 26 V52 M33 52 V76"
        stroke={BRICK_DARK}
        strokeWidth="3"
      />
      <path d="M26 76 V50 Q26 34 50 34 Q74 34 74 50 V76 Z" fill="var(--color-ink)" />
      <path d="M36 76 V54 Q36 46 50 46 Q64 46 64 54 V76 Z" fill="var(--color-sun)" />
      {shine && (
        <g fill="var(--color-sun)" stroke="var(--color-ink)" strokeWidth="2" strokeLinejoin="round">
          <Spark x={-8} y={-6} s={13} />
          <Spark x={108} y={14} s={10} />
        </g>
      )}
    </Pop>
  );
}

/** A plank on legs with goods on it. `x` is the left end of the 150 wide counter. */
function ShopCounter({ x, y = 190, children }: { x: number; y?: number; children?: ReactNode }) {
  return (
    <Pop x={x} y={y}>
      <rect x="0" y="0" width="150" height="10" rx="5" fill={COUNTER_TOP} />
      <rect x="6" y="10" width="138" height="30" rx="5" fill={COUNTER} />
      {children}
    </Pop>
  );
}

function Boat({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <path
        d="M0 0 H120 L100 30 H20 Z"
        fill="var(--color-teal)"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="58" y="-62" width="5" height="62" fill={WOOD} />
      <path
        d="M66 -62 L106 -8 H66 Z"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </Pop>
  );
}

function SesameRoll({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse
        cx="24"
        cy="24"
        rx="24"
        ry="17"
        fill="#DD9A50"
        stroke="var(--color-ink)"
        strokeWidth="2.5"
      />
      <g fill="var(--color-surface)">
        <ellipse cx="14" cy="18" rx="3" ry="1.6" />
        <ellipse cx="26" cy="14" rx="3" ry="1.6" />
        <ellipse cx="36" cy="21" rx="3" ry="1.6" />
        <ellipse cx="22" cy="26" rx="3" ry="1.6" />
        <ellipse cx="32" cy="30" rx="3" ry="1.6" />
      </g>
    </g>
  );
}

function Drop({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -22 C10 -8 16 -1 16 8 A16 16 0 0 1 -16 8 C-16 -1 -10 -8 0 -22 Z"
      fill="var(--color-river)"
      stroke="var(--color-ink)"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}

function Check({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} l12 14 l24 -30`}
      fill="none"
      stroke="var(--color-teal)"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Wavy({ y, color }: { y: number; color: string }) {
  return (
    <path
      className="cap-river"
      d={`M-640 ${y} Q-600 ${y - 10} -560 ${y} T-480 ${y} T-400 ${y} T-320 ${y} T-240 ${y} T-160 ${y} T-80 ${y} T0 ${y} Q40 ${y - 10} 80 ${y} T160 ${y} T240 ${y} T320 ${y} T400 ${y} T480 ${y} T560 ${y} T640 ${y} T720 ${y} T800 ${y} T880 ${y} T960 ${y} T1040 ${y} T1120 ${y} T1200 ${y} V280 H-640 Z`}
      style={{ fill: color }}
    />
  );
}

function Price({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <Pop x={x} y={y}>
      <rect
        width="96"
        height="42"
        rx="21"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      <Coin x={8} y={4} size={34} />
      <text className="cap-price" x="66" y="29" textAnchor="middle">
        {n}
      </text>
    </Pop>
  );
}

/** Beat 1: Bea owns her oven, Finn owns his boat. Owning has a name, then the system has a name. */
export function OwnershipDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Bea owns an oven, Finn owns a boat",
        "Bea besitzt einen Ofen, Finn ein Boot",
        "Bea ma piec, Finn ma łódź",
        lang,
      )}
    >
      <Ground />
      <Person who="Bea" x={20} />
      <Oven x={186} y={150} />
      {step >= 2 && (
        <g>
          <Person who="Finn" x={395} />
          <Boat x={510} y={188} />
          <Obj name="fish" x={530} y={150} w={60} />
        </g>
      )}
      {step >= 3 && (
        <TermChip x={170} y={0} w={300}>
          {txt("private ownership", "Privateigentum", "własność prywatna", lang)}
        </TermChip>
      )}
      {step >= 4 && (
        <TermChip x={200} y={54} w={240}>
          {txt("capitalism", "Kapitalismus", "kapitalizm", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: Bea keeps her coins, tries a new recipe, looks after her oven. */
export function KeepDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Bea keeps her coins and tries a new roll",
        "Bea behält ihre Münzen und probiert ein neues Brötchen",
        "Bea zachowuje monety i próbuje nowej bułki",
        lang,
      )}
    >
      <Ground />
      <Person who="Bea" x={30} mood={step >= 2 ? "think" : "happy"} />
      <ShopCounter x={190}>
        <Obj name="bread" x={14} y={-40} w={56} />
        <Obj name="bread" x={76} y={-40} w={56} />
      </ShopCounter>
      {step >= 1 && (
        <g>
          <Pop x={0} y={0}>
            <rect
              x="350"
              y="176"
              width="120"
              height="52"
              rx="12"
              fill="var(--color-sun-tint)"
              stroke="var(--color-ink)"
              strokeWidth="3"
            />
            <Arrow from={[344, 204]} to={[336, 204]} color="var(--color-ink)" width={5} head={12} />
          </Pop>
          <Coin x={358} y={170} size={40} />
          <Coin x={394} y={184} size={40} />
          <Coin x={422} y={168} size={40} />
        </g>
      )}
      {step >= 2 && (
        <Pop x={200} y={4}>
          <rect
            width="150"
            height="80"
            rx="30"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="3"
          />
          <circle
            cx="40"
            cy="96"
            r="8"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="3"
          />
          <circle
            cx="24"
            cy="114"
            r="5"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="3"
          />
          <SesameRoll x={52} y={20} s={1.1} />
        </Pop>
      )}
      {step >= 3 && <Oven x={520} y={150} shine />}
    </DiagramCanvas>
  );
}

/** Beat 3: Leo opens a second bakery. Shoppers can choose, so prices stay fair. */
export function CompetitionDiagram({ lang, step }: DiagramProps) {
  const beaPrice = step >= 4 ? 3 : step >= 3 ? 5 : null;
  const leoPrice = step >= 3 ? 3 : null;
  return (
    <DiagramCanvas
      label={txt(
        "Two bakeries across the street, shoppers choose",
        "Zwei Bäckereien gegenüber, Kunden wählen",
        "Dwie piekarnie naprzeciw siebie, klienci wybierają",
        lang,
      )}
    >
      <Ground />
      <rect x="-600" y="244" width="1840" height="22" fill="var(--color-stone-locked)" />
      <Person who="Bea" x={-14} y={96} size={130} name="" />
      <ShopCounter x={100} y={176}>
        <Obj name="bread" x={14} y={-40} w={56} />
      </ShopCounter>
      {beaPrice !== null && <Price x={120} y={104} n={beaPrice} />}
      {step >= 2 && (
        <g>
          <Person who="Leo" x={524} y={96} size={130} name="" />
          <ShopCounter x={380} y={176}>
            <Obj name="bread" x={78} y={-40} w={56} />
          </ShopCounter>
        </g>
      )}
      {leoPrice !== null && <Price x={400} y={104} n={leoPrice} />}
      {step >= 2 && <Person who="Pim" x={268} y={106} size={110} name="" />}
      {step >= 2 && (
        <TermChip x={180} y={6} w={280}>
          {txt("competition", "Konkurrenz", "konkurencja", lang)}
        </TermChip>
      )}
      {step === 3 && (
        <Pop x={0} y={0}>
          <Arrow
            from={[352, 176]}
            to={[388, 176]}
            color="var(--color-accent)"
            width={6}
            head={16}
          />
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={0} y={0}>
          <Arrow from={[268, 176]} to={[236, 176]} color="var(--color-teal)" width={6} head={16} />
          <Arrow from={[352, 176]} to={[384, 176]} color="var(--color-teal)" width={6} head={16} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: no rules at all. Ash in the river, a helper with one coin, a warning sign. */
export function ProblemDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Ash in the river and a helper with one coin",
        "Asche im Fluss und ein Helfer mit einer Münze",
        "Popiół w rzece i pomocnik z jedną monetą",
        lang,
      )}
    >
      <Ground />
      <Wavy y={240} color={step >= 1 ? MUD : "var(--color-river)"} />
      <Oven x={40} y={150} />
      {step >= 1 && (
        <Pop x={0} y={0}>
          <circle cx="168" cy="244" r="10" fill={ASH} />
          <circle cx="192" cy="252" r="8" fill={ASH} />
          <circle cx="144" cy="254" r="7" fill={ASH} />
          <rect x="130" y="196" width="10" height="38" fill={ASH} />
          <rect x="100" y="186" width="40" height="10" fill={BRICK_DARK} />
        </Pop>
      )}
      {step >= 2 && (
        <g>
          <Pop x={0} y={0}>
            <rect
              x="230"
              y="150"
              width="96"
              height="76"
              rx="12"
              fill="var(--color-sun-tint)"
              stroke="var(--color-ink)"
              strokeWidth="3"
            />
          </Pop>
          {[0, 1, 2, 3].map((i) => (
            <Coin key={i} x={240 + (i % 2) * 40} y={158 + Math.floor(i / 2) * 32} size={34} />
          ))}
          <Person who="Pim" x={410} y={80} size={146} mood="sad" />
          <Coin x={540} y={170} size={44} />
        </g>
      )}
      {step >= 3 && (
        <Pop x={350} y={8}>
          <path
            d="M34 4 L66 62 H2 Z"
            fill="var(--color-sun)"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <rect x="31" y="22" width="6" height="22" rx="3" fill="var(--color-ink)" />
          <circle cx="34" cy="52" r="4" fill="var(--color-ink)" />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: Mayor Moss and the town agree on fair rules. The mix has a name in Germany. */
export function RulesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        "Mayor Moss with three fair rules",
        "Bürgermeister Moss mit drei fairen Regeln",
        "Burmistrz Moss i trzy uczciwe zasady",
        lang,
      )}
    >
      <Ground />
      <Person who="Moss" x={30} />
      {step >= 2 && (
        <Pop x={220} y={6}>
          <rect
            width="250"
            height="186"
            rx="18"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="4"
          />
          <Coin x={20} y={12} size={46} />
          <Check x={170} y={42} />
          <Drop x={44} y={96} s={1} />
          <Check x={170} y={96} />
          <Obj name="bread" x={14} y={126} w={50} />
          <Obj name="bread" x={72} y={126} w={50} />
          <Check x={170} y={152} />
        </Pop>
      )}
      {step >= 3 && (
        <TermChip x={190} y={226} w={450}>
          {txt(
            "Social Market Economy",
            "Soziale Marktwirtschaft",
            "społeczna gospodarka rynkowa",
            lang,
          )}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 6: a balance. Free shops on one side, fair rules on the other. */
export function BalanceDiagram({ lang, step }: DiagramProps) {
  const ink = "var(--color-ink)";
  return (
    <DiagramCanvas
      label={txt(
        "A balance: free shops on one side, fair rules on the other",
        "Eine Waage: freie Läden auf der einen, faire Regeln auf der anderen Seite",
        "Waga: wolne sklepy z jednej strony, uczciwe zasady z drugiej",
        lang,
      )}
    >
      <Ground />
      <rect x="306" y="40" width="28" height="186" rx="8" fill={WOOD} />
      <rect x="250" y="216" width="140" height="14" rx="7" fill={COUNTER_TOP} />
      <Pop x={0} y={0}>
        <path d="M110 40 H530" stroke={ink} strokeWidth="8" strokeLinecap="round" />
        <circle cx="320" cy="40" r="12" fill="var(--color-sun)" stroke={ink} strokeWidth="4" />
        <path d="M110 40 L56 200 M110 40 L164 200" fill="none" stroke={ink} strokeWidth="4" />
        <Oven x={56} y={124} />
        <Obj name="bread" x={128} y={162} w={46} />
        <rect x="40" y="200" width="140" height="14" rx="7" fill={COUNTER_TOP} />
      </Pop>
      {step >= 2 && (
        <Pop x={0} y={0}>
          <path d="M530 40 L476 200 M530 40 L584 200" fill="none" stroke={ink} strokeWidth="4" />
          <Drop x={510} y={176} s={1} />
          <Coin x={532} y={164} size={36} />
          <rect x="460" y="200" width="140" height="14" rx="7" fill={COUNTER_TOP} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <g fill="var(--color-sun)" stroke={ink} strokeWidth="2.5" strokeLinejoin="round">
            <Spark x={262} y={92} s={14} />
            <Spark x={380} y={92} s={14} />
            <Spark x={320} y={120} s={20} />
          </g>
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** What the toy can show: how many recipes Bea has, and whether the fair rules are on. */
export interface TownState {
  recipes: number;
  fair: boolean;
}

/** Helper pay in coins: fair rules pay three coins, no rules pay one. */
export function helperPay(fair: boolean): number {
  return fair ? 3 : 1;
}

/** The toy picture: Bea's counter, a helper with coins, a river with a fish or ash. */
export function TownScene({ lang, recipes, fair }: TownState & { lang: Lang }) {
  const pay = helperPay(fair);
  return (
    <svg
      className="diagram"
      viewBox="0 70 640 210"
      role="img"
      aria-label={txt(
        "Bea's counter, a helper with coins and the river",
        "Beas Theke, ein Helfer mit Münzen und der Fluss",
        "Lada Bei, pomocnik z monetami i rzeka",
        lang,
      )}
    >
      <Ground />
      <Wavy y={240} color={fair ? "var(--color-river)" : MUD} />
      <Person who="Bea" x={-10} y={96} size={130} name="" />
      <ShopCounter x={110} y={170}>
        {Array.from({ length: recipes }, (_, i) =>
          i % 2 === 0 ? (
            <Obj key={i} name="bread" x={4 + i * 32} y={-40} w={46} />
          ) : (
            <SesameRoll key={i} x={6 + i * 32} y={-34} s={0.85} />
          ),
        )}
      </ShopCounter>
      <Person who="Pim" x={282} y={96} size={130} name="" mood={fair ? "happy" : "sad"} />
      <rect
        x="396"
        y="148"
        width="108"
        height="78"
        rx="12"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      {Array.from({ length: pay }, (_, i) => (
        <Coin
          key={i}
          x={406 + (i % 2) * 48 + (i === 2 ? 24 : 0)}
          y={156 + Math.floor(i / 2) * 32}
          size={44}
        />
      ))}
      <Oven x={532} y={150} />
      {!fair && (
        <g className="cap-ash">
          <rect x="546" y="196" width="10" height="34" fill={ASH} />
          <circle cx="551" cy="240" r="9" fill={ASH} />
          <circle cx="572" cy="250" r="7" fill={ASH} />
          <circle cx="528" cy="252" r="6" fill={ASH} />
        </g>
      )}
      <Obj name={fair ? "fish" : "fish-gone"} x={290} y={240} w={64} />
    </svg>
  );
}
