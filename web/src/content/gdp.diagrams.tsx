import type { ReactNode } from "react";
import { CastPerson, Villager } from "../components/cast";
import { DiagramCanvas, Pop } from "../components/diagram";
import breadGoneUrl from "../kit/objects/bread-gone.svg?url";
import breadUrl from "../kit/objects/bread.svg?url";
import coinUrl from "../kit/objects/coin.svg?url";
import coinsUrl from "../kit/objects/coins.svg?url";
import fishUrl from "../kit/objects/fish.svg?url";
import shoeUrl from "../kit/objects/shoe.svg?url";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import { coinsWordPl } from "./gdp.logic";

/** Animated diagrams for the GDP lesson, one per story beat. `step` is how many taps so far. */

export function txt(lang: Lang, en: string, de: string, pl: string): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

const INK = "var(--color-ink)";
const SURFACE = "var(--color-surface)";
const SUNKEN = "var(--color-surface-sunken)";
const ACCENT = "var(--color-accent)";
const TEAL = "var(--color-teal)";
const SUN = "var(--color-sun)";
const RIVER = "var(--color-river)";

/** The kit objects with their native size, so a picture keeps its shape at any width. */
const OBJ = {
  fish: { url: fishUrl, w: 84, h: 44 },
  bread: { url: breadUrl, w: 80, h: 56 },
  breadGone: { url: breadGoneUrl, w: 80, h: 56 },
  shoe: { url: shoeUrl, w: 80, h: 52 },
  coin: { url: coinUrl, w: 48, h: 48 },
  coins: { url: coinsUrl, w: 96, h: 72 },
} as const;

export type ObjName = keyof typeof OBJ;

export function Obj({ name, x, y, w }: { name: ObjName; x: number; y: number; w: number }) {
  const o = OBJ[name];
  return <image x={x} y={y} width={w} height={(w * o.h) / o.w} href={o.url} aria-hidden="true" />;
}

/** `count` copies of one object in rows of `perRow`. */
export function Items({
  name,
  count,
  x,
  y,
  w,
  gapX,
  gapY,
  perRow = 5,
}: {
  name: ObjName;
  count: number;
  x: number;
  y: number;
  w: number;
  gapX: number;
  gapY: number;
  perRow?: number;
}) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <Obj
          key={i}
          name={name}
          x={x + (i % perRow) * gapX}
          y={y + Math.floor(i / perRow) * gapY}
          w={w}
        />
      ))}
    </g>
  );
}

export function coinsText(lang: Lang, n: number): string {
  const word =
    lang === "pl" ? coinsWordPl(n) : lang === "de" ? "Münzen" : n === 1 ? "coin" : "coins";
  return `${n} ${word}`;
}

/** A rounded label with a coin and a number: "8 coins". `w` is the pill width. */
export function CoinPill({
  x,
  y,
  w = 140,
  lang,
  n,
  short,
}: {
  x: number;
  y: number;
  w?: number;
  lang: Lang;
  n: number;
  /** Only the number next to the coin. */
  short?: boolean;
}) {
  return (
    <Pop x={x} y={y}>
      <rect width={w} height="40" rx="20" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <Obj name="coin" x={8} y={4} w={32} />
      <text className="diagram-name" x={(w + 36) / 2} y="27" textAnchor="middle">
        {short ? n : coinsText(lang, n)}
      </text>
    </Pop>
  );
}

/** A plain text label in a pill. */
export function Caption({
  x,
  y,
  w,
  children,
  color = SURFACE,
}: {
  x: number;
  y: number;
  w: number;
  children: ReactNode;
  color?: string;
}) {
  return (
    <Pop x={x} y={y}>
      <rect width={w} height="36" rx="12" fill={color} stroke={INK} strokeWidth="2" />
      <text x={w / 2} y="25" textAnchor="middle" className="diagram-name" style={{ fontSize: 17 }}>
        {children}
      </text>
    </Pop>
  );
}

/** The pill that names a new word. */
function Term({ x, y, w, children }: { x: number; y: number; w: number; children: ReactNode }) {
  return (
    <Pop x={x} y={y}>
      <rect width={w} height="52" rx="26" fill={ACCENT} />
      <text className="chip-text" x={w / 2} y="35" textAnchor="middle">
        {children}
      </text>
    </Pop>
  );
}

/** A red cross in a circle: not counted. 44 wide. */
function Cross({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <circle cx="22" cy="22" r="20" fill={SURFACE} stroke={ACCENT} strokeWidth="4" />
      <path
        d="M13 13 L31 31 M31 13 L13 31"
        stroke={ACCENT}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    </Pop>
  );
}

/** A teal tick in a circle: counted. 44 wide. */
function Tick({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <circle cx="22" cy="22" r="20" fill={SURFACE} stroke={TEAL} strokeWidth="4" />
      <path
        d="M12 23 L19 30 L33 15"
        stroke={TEAL}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Pop>
  );
}

/** A small calendar page for "one year". 100 wide. */
function Calendar({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="100" height="100" rx="14" fill={SURFACE} />
      <path d="M0 14 a14 14 0 0 1 14 -14 h72 a14 14 0 0 1 14 14 v20 h-100 z" fill={ACCENT} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={12 + c * 20}
            y={46 + r * 16}
            width="12"
            height="10"
            rx="2"
            fill={SUNKEN}
            stroke={INK}
            strokeWidth="1.5"
          />
        )),
      )}
      <rect width="100" height="100" rx="14" fill="none" stroke={INK} strokeWidth="3" />
    </Pop>
  );
}

/** A little house: bread made at home. 130 wide. */
function Home({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect
        x="10"
        y="44"
        width="110"
        height="76"
        rx="6"
        fill={SURFACE}
        stroke={INK}
        strokeWidth="3"
      />
      <path
        d="M0 48 L65 0 L130 48 Z"
        fill={ACCENT}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="52" y="76" width="26" height="44" rx="4" fill={SUN} stroke={INK} strokeWidth="2.5" />
    </Pop>
  );
}

/** A market stall: striped roof over a plank. 170 wide. */
function Stall({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect x="8" y="22" width="6" height="96" rx="3" fill={INK} opacity="0.55" />
      <rect x="156" y="22" width="6" height="96" rx="3" fill={INK} opacity="0.55" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={i * 34}
          y="0"
          width="34"
          height="24"
          fill={i % 2 === 0 ? TEAL : SURFACE}
          stroke={INK}
          strokeWidth="1.5"
        />
      ))}
      <rect
        x="0"
        y="104"
        width="170"
        height="16"
        rx="8"
        fill="var(--color-sun-shadow)"
        stroke={INK}
        strokeWidth="2"
      />
    </Pop>
  );
}

/** Beat 1: Finn sells 3 fish for 2 coins each. The fish are worth 6 coins. */
export function FishSumDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Finn sells 3 fish for 2 coins each. The fish are worth 6 coins.",
        "Finn verkauft 3 Fische für je 2 Münzen. Die Fische sind 6 Münzen wert.",
        "Finn sprzedaje 3 ryby po 2 monety. Ryby są warte 6 monet.",
      )}
    >
      {step >= 1 && (
        <>
          <Calendar x={24} y={50} />
          <Caption x={4} y={166} w={140}>
            {txt(lang, "One year", "Ein Jahr", "Jeden rok")}
          </Caption>
        </>
      )}
      {step >= 2 && <Villager who="Finn" x={160} y={24} size={140} />}
      {step >= 3 && (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Pop x={320 + i * 100} y={64}>
                <Obj name="fish" x={0} y={0} w={84} />
              </Pop>
              <CoinPill x={340 + i * 100} y={116} w={64} lang={lang} n={2} short />
            </g>
          ))}
        </>
      )}
      {step >= 4 && (
        <>
          <Pop x={330} y={190}>
            <Obj name="coins" x={0} y={0} w={80} />
          </Pop>
          <Caption x={430} y={200} w={190}>
            {`3 × 2 = ${coinsText(lang, 6)}`}
          </Caption>
        </>
      )}
    </DiagramCanvas>
  );
}

/** One maker's column: person, goods, value. 210 wide. */
function MakerColumn({
  x,
  who,
  goods,
  lang,
  n,
}: {
  x: number;
  who: "Finn" | "Bea" | "Sam";
  goods: ReactNode;
  lang: Lang;
  n: number;
}) {
  return (
    <g transform={`translate(${x} 0)`}>
      <Villager who={who} x={50} y={0} size={110} />
      <Pop x={0} y={158}>
        {goods}
      </Pop>
      <CoinPill x={25} y={226} w={160} lang={lang} n={n} />
    </g>
  );
}

/** Beat 2: Bea 8, Sam 8, Finn 6. */
export function ThreeMakersDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Bea sold 8 coins of bread, Sam 8 coins of shoes and Finn 6 coins of fish.",
        "Bea hat Brot für 8 Münzen verkauft, Sam Schuhe für 8 und Finn Fische für 6.",
        "Bea sprzedała chleb za 8 monet, Sam buty za 8, a Finn ryby za 6.",
      )}
    >
      {step >= 1 && (
        <MakerColumn
          x={0}
          who="Bea"
          lang={lang}
          n={8}
          goods={<Items name="bread" count={4} x={4} y={0} w={48} gapX={50} gapY={0} perRow={4} />}
        />
      )}
      {step >= 2 && (
        <MakerColumn
          x={215}
          who="Sam"
          lang={lang}
          n={8}
          goods={<Items name="shoe" count={2} x={30} y={0} w={72} gapX={80} gapY={0} perRow={2} />}
        />
      )}
      {step >= 3 && (
        <MakerColumn
          x={430}
          who="Finn"
          lang={lang}
          n={6}
          goods={<Items name="fish" count={3} x={4} y={0} w={64} gapX={68} gapY={0} perRow={3} />}
        />
      )}
    </DiagramCanvas>
  );
}

/** A big sum on the stage. */
function Big({
  x,
  y,
  children,
  color = INK,
}: {
  x: number;
  y: number;
  children: string;
  color?: string;
}) {
  return (
    <Pop x={x} y={y}>
      <text
        x="0"
        y="0"
        textAnchor="middle"
        fontSize="54"
        fontWeight="800"
        fill={color}
        fontFamily="inherit"
      >
        {children}
      </text>
    </Pop>
  );
}

/** Beat 3: add it all up. The total is the town's GDP. */
export function AddUpDiagram({ lang, step }: DiagramProps) {
  const crowd = Array.from({ length: 14 }, (_, i) => i);
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "6 plus 8 plus 8 is 22 coins. That is the GDP of the town. A country adds up millions of makers.",
        "6 plus 8 plus 8 sind 22 Münzen. Das ist das BIP der Stadt. Ein Land zählt Millionen Hersteller zusammen.",
        "6 plus 8 plus 8 to 22 monety. To jest PKB miasteczka. Kraj dodaje miliony wytwórców.",
      )}
    >
      {step >= 1 && (
        <>
          <Big x={320} y={54}>
            6 + 8 + 8
          </Big>
          <Pop x={160} y={72}>
            <Obj name="fish" x={0} y={0} w={64} />
          </Pop>
          <Pop x={296} y={70}>
            <Obj name="bread" x={0} y={0} w={54} />
          </Pop>
          <Pop x={420} y={70}>
            <Obj name="shoe" x={0} y={0} w={56} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Big x={320} y={152} color={ACCENT}>
            {"= 22"}
          </Big>
          <Pop x={430} y={104}>
            <Obj name="coins" x={0} y={0} w={84} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <Term x={110} y={110} w={140}>
          {txt(lang, "GDP", "BIP", "PKB")}
        </Term>
      )}
      {step >= 4 && (
        <>
          <Pop x={0} y={0}>
            <rect
              x="20"
              y="214"
              width="600"
              height="58"
              rx="14"
              fill={SUNKEN}
              stroke={INK}
              strokeWidth="2"
            />
            {crowd.map((i) => (
              <g key={i} transform={`translate(${52 + i * 40} 240)`} aria-hidden="true">
                <ellipse cx="0" cy="14" rx="9" ry="11" fill={i % 2 === 0 ? ACCENT : TEAL} />
                <circle cx="0" cy="-4" r="7" fill={SUN} stroke={INK} strokeWidth="1.5" />
              </g>
            ))}
          </Pop>
          <Caption x={200} y={170} w={240}>
            {txt(lang, "Millions of makers", "Millionen Hersteller", "Miliony wytwórców")}
          </Caption>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: only what is made to be sold counts. */
export function SoldOnlyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Bea's loaf at home is not counted. Bread made to sell is counted.",
        "Beas Brot zu Hause zählt nicht. Brot zum Verkaufen zählt.",
        "Chleb Bei w domu się nie liczy. Chleb na sprzedaż się liczy.",
      )}
    >
      {step >= 1 && (
        <>
          <Home x={60} y={8} />
          <Pop x={96} y={130}>
            <Obj name="bread" x={0} y={0} w={60} />
          </Pop>
          <Caption x={40} y={178} w={170}>
            {txt(lang, "At home", "Zu Hause", "W domu")}
          </Caption>
        </>
      )}
      {step >= 2 && (
        <>
          <Stall x={400} y={8} />
          <Pop x={450} y={58}>
            <Obj name="bread" x={0} y={0} w={60} />
          </Pop>
          <CoinPill x={410} y={128} w={150} lang={lang} n={2} />
          <Caption x={400} y={178} w={170}>
            {txt(lang, "To sell", "Zum Verkaufen", "Na sprzedaż")}
          </Caption>
        </>
      )}
      {step >= 3 && (
        <>
          <Cross x={40} y={226} />
          <Caption x={96} y={230} w={150} color="var(--color-accent-tint)">
            {txt(lang, "Left out", "Bleibt draußen", "Pominięty")}
          </Caption>
          <Tick x={400} y={226} />
          <Caption x={456} y={230} w={140} color="var(--color-teal-tint)">
            {txt(lang, "Counted", "Zählt", "Liczy się")}
          </Caption>
        </>
      )}
    </DiagramCanvas>
  );
}

/** A wooden fence, 176 wide. */
function Fence({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${i * 36 + 2} 28 L${i * 36 + 14} 14 L${i * 36 + 26} 28 V92 H${i * 36 + 2} Z`}
          fill="var(--color-sun-shadow)"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      ))}
      <rect x="0" y="40" width="176" height="10" rx="3" fill={SUN} stroke={INK} strokeWidth="2.5" />
      <rect x="0" y="68" width="176" height="10" rx="3" fill={SUN} stroke={INK} strokeWidth="2.5" />
    </Pop>
  );
}

/** A river with two wave lines, 190 wide. */
function River({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="190" height="96" rx="16" fill={RIVER} stroke={INK} strokeWidth="3" />
      <path
        d="M16 38 Q38 20 60 38 T104 38 T148 38 T176 38 M16 66 Q38 48 60 66 T104 66 T148 66 T176 66"
        fill="none"
        stroke={SURFACE}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </Pop>
  );
}

/** Beat 5: free help and a clean river are not counted. */
export function MissedDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A neighbour who mends a fence for free and a clean river are not counted in GDP.",
        "Ein Nachbar, der gratis einen Zaun repariert, und ein sauberer Fluss zählen nicht im BIP.",
        "Sąsiad, który za darmo naprawia płot, i czysta rzeka nie liczą się w PKB.",
      )}
    >
      {step >= 1 && (
        <>
          <Fence x={24} y={30} />
          <Villager who="Pim" x={206} y={4} size={130} name="" />
          <Caption x={30} y={150} w={190}>
            {txt(lang, "Help for free", "Gratis helfen", "Pomoc za darmo")}
          </Caption>
        </>
      )}
      {step >= 2 && (
        <>
          <River x={410} y={30} />
          <Caption x={410} y={150} w={190}>
            {txt(lang, "Clean river", "Sauberer Fluss", "Czysta rzeka")}
          </Caption>
        </>
      )}
      {step >= 3 && (
        <>
          <Cross x={98} y={206} />
          <Cross x={483} y={206} />
        </>
      )}
    </DiagramCanvas>
  );
}

/** One town card: a GDP chip over a cast person. 230 wide. */
function TownCard({
  x,
  who,
  mood,
  label,
  lang,
}: {
  x: number;
  who: "Pip" | "Clara";
  mood: "happy" | "sad";
  label: string;
  lang: Lang;
}) {
  return (
    <Pop x={x} y={64}>
      <rect width="230" height="200" rx="20" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <rect
        x="45"
        y="14"
        width="140"
        height="40"
        rx="20"
        fill={SUN}
        stroke={INK}
        strokeWidth="2.5"
      />
      <text className="diagram-name" x="115" y="41" textAnchor="middle">
        {`${txt(lang, "GDP", "BIP", "PKB")} 22`}
      </text>
      <CastPerson who={who} mood={mood} x={65} y={60} size={100} />
      <text className="diagram-name" x="115" y="184" textAnchor="middle" style={{ fontSize: 18 }}>
        {label}
      </text>
    </Pop>
  );
}

/** Beat 6: the same GDP, different lives. */
export function SameNumberDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Two towns with the same GDP. In one, people have time to play. In the other, they always rush.",
        "Zwei Städte mit demselben BIP. In einer haben die Menschen Zeit zum Spielen, in der anderen sind sie immer in Eile.",
        "Dwa miasteczka z tym samym PKB. W jednym ludzie mają czas na zabawę, w drugim wciąż się spieszą.",
      )}
    >
      {step >= 1 && (
        <Pop x={190} y={4}>
          <rect width="260" height="48" rx="24" fill={ACCENT} />
          <text className="chip-text" x="130" y="33" textAnchor="middle">
            {txt(lang, "A big GDP", "Ein großes BIP", "Duże PKB")}
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <>
          <TownCard
            x={50}
            who="Pip"
            mood="happy"
            lang={lang}
            label={txt(lang, "Time to play", "Zeit zum Spielen", "Czas na zabawę")}
          />
          <TownCard
            x={360}
            who="Clara"
            mood="sad"
            lang={lang}
            label={txt(lang, "Always rushing", "Immer in Eile", "Ciągły pośpiech")}
          />
        </>
      )}
      {step >= 3 && (
        <Pop x={280} y={134}>
          <circle cx="40" cy="30" r="30" fill={SUN} stroke={INK} strokeWidth="3" />
          <text
            x="40"
            y="43"
            textAnchor="middle"
            fontSize="38"
            fontWeight="800"
            fill={INK}
            fontFamily="inherit"
          >
            =
          </text>
        </Pop>
      )}
    </DiagramCanvas>
  );
}
