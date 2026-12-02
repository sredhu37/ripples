import type { ReactNode } from "react";
import { Villager } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import {
  Bond,
  Coin,
  CoinGone,
  CoinHeap,
  Cross,
  DebtBrick,
  Fish,
  GapBrick,
  HarbourWall,
  OilLamp,
  Park,
  Plan,
  Pot,
  Road,
  School,
  Tick,
  Waves,
} from "./deficit.icons";
import "./deficit.css";

/** Animated diagrams for the Deficit lesson, one per story beat. `step` is how many taps so far. */

const alt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

/** What the four wishes cost. Together: 12 coins. */
const WISHES = [
  { id: "school", cost: 3 },
  { id: "road", cost: 3 },
  { id: "park", cost: 2 },
  { id: "wall", cost: 4 },
] as const;

function WishIcon({ id, x, y, size }: { id: string; x: number; y: number; size: number }) {
  if (id === "school") return <School x={x} y={y} size={size} />;
  if (id === "road") return <Road x={x} y={y} size={size} />;
  if (id === "park") return <Park x={x} y={y} size={size} />;
  return <HarbourWall x={x} y={y} size={size} />;
}

function Big({
  x,
  y,
  children,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text className="diagram-name deficit-big" x={x} y={y} textAnchor={anchor}>
      {children}
    </text>
  );
}

/** Beat 1: Mayor Moss, a pot of 10 coins and four wishes that cost 12. */
export function PotWishesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Mayor Moss has a pot of 10 coins. A school, a road, a park and a harbour wall cost 12 coins together.",
        "Bürgermeister Moss hat einen Topf mit 10 Münzen. Schule, Straße, Park und Hafenmauer kosten zusammen 12 Münzen.",
        "Burmistrz Moss ma garnek z 10 monetami. Szkoła, droga, park i mur w porcie kosztują razem 12 monet.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Moss" x={4} y={50} size={112} mood="think" />
          <Pop>
            <Pot x={124} y={70} size={104} heap={3} />
          </Pop>
          <Pop>
            <Coin x={132} y={196} size={40} />
            <Big x={184} y={228} anchor="start">
              10
            </Big>
          </Pop>
        </>
      )}
      {step >= 2 &&
        WISHES.map((w, i) => (
          <Pop key={w.id} x={262 + i * 94} y={30}>
            <WishIcon id={w.id} x={4} y={0} size={84} />
            <Coin x={8} y={92} size={30} />
            <text className="diagram-name" x={46} y={116}>
              {w.cost}
            </text>
          </Pop>
        ))}
      {step >= 3 && (
        <>
          <Pop>
            <path
              d="M268 168 V178 H620 V168"
              stroke="var(--color-accent)"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Coin x={410} y={190} size={44} />
            <Big x={466} y={226} anchor="start">
              12
            </Big>
          </Pop>
          <Pop x={150} y={20}>
            <rect width="72" height="40" rx="20" fill="var(--color-accent)" />
            <text className="chip-text" x="36" y="29" textAnchor="middle">
              -2
            </text>
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

const SLOT = 50;
const COIN = 44;
const SLOTS_X = 20;

/** A row of coin slots. `gapFrom` is the first slot drawn as a missing coin. */
function CoinRow({ y, count, gapFrom = count }: { y: number; count: number; gapFrom?: number }) {
  return (
    <Pop>
      {Array.from({ length: count }, (_, i) =>
        i < gapFrom ? (
          <Coin key={i} x={SLOTS_X + i * SLOT} y={y} size={COIN} />
        ) : (
          <g key={i}>
            <circle
              cx={SLOTS_X + i * SLOT + COIN / 2}
              cy={y + COIN / 2}
              r={COIN / 2 + 2}
              fill="var(--color-accent-tint)"
              stroke="var(--color-accent)"
              strokeWidth="3.5"
            />
            <Coin x={SLOTS_X + i * SLOT} y={y} size={COIN} />
          </g>
        ),
      )}
    </Pop>
  );
}

/** Beat 2: collects 10, spends 12. The gap is a deficit. */
export function DeficitDiagram({ lang, step }: DiagramProps) {
  const collects = alt("Collects", "Einnahmen", "Wpływy", lang);
  const spends = alt("Spends", "Ausgaben", "Wydatki", lang);
  const gapLeft = SLOTS_X + 10 * SLOT;
  const gapRight = SLOTS_X + 11 * SLOT + COIN;
  return (
    <DiagramCanvas
      label={alt(
        "The town collects 10 coins and spends 12. The 2 coins in between are the deficit.",
        "Die Stadt nimmt 10 Münzen ein und gibt 12 aus. Die 2 Münzen dazwischen sind das Defizit.",
        "Miasteczko zbiera 10 monet i wydaje 12. Te 2 monety różnicy to deficyt.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <text className="diagram-name deficit-row-label" x={SLOTS_X} y="34">
              {collects}
            </text>
          </Pop>
          <CoinRow y={46} count={10} />
          <Pop>
            <text className="diagram-name deficit-row-label" x={SLOTS_X} y="132">
              {spends}
            </text>
          </Pop>
          <CoinRow y={144} count={12} gapFrom={10} />
        </>
      )}
      {step >= 2 && (
        <>
          <TermChip x={290} y={212} w={190}>
            {alt("Deficit", "Defizit", "Deficyt", lang)}
          </TermChip>
          <Arrow
            from={[484, 224]}
            to={[gapLeft + 40, 204]}
            color="var(--color-accent)"
            width={5}
            head={13}
          />
        </>
      )}
      {step >= 3 && (
        <Pop>
          <path
            d={`M${gapLeft} 200 V208 H${gapRight} V200`}
            stroke="var(--color-accent)"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Big x={(gapLeft + gapRight) / 2} y={256} anchor="middle">
            2
          </Big>
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 3: Bea lends 2 coins and gets a bond. The town owes 2. */
export function BorrowDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Bea lends the town 2 coins and gets a town bond. The school is built. The town now owes 2 coins.",
        "Bea leiht der Stadt 2 Münzen und bekommt eine Stadt-Anleihe. Die Schule wird gebaut. Die Stadt schuldet jetzt 2 Münzen.",
        "Bea pożycza miasteczku 2 monety i dostaje miejską obligację. Szkoła powstaje. Miasteczko jest teraz winne 2 monety.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Moss" x={10} y={34} size={112} mood={step >= 3 ? "happy" : "think"} />
          <Pop>
            <School x={150} y={10} size={96} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Villager who="Bea" x={520} y={96} size={104} />
          <Pop>
            <Bond x={440} y={134} size={64} />
          </Pop>
          <Arrow from={[510, 214]} to={[150, 214]} width={5} head={14} />
          <Pop>
            <Coin x={300} y={160} size={44} />
            <Coin x={348} y={160} size={44} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <WishIcon id="road" x={250} y={10} size={96} />
          </Pop>
          <Pop>
            <WishIcon id="park" x={350} y={10} size={96} />
          </Pop>
          <Pop>
            <WishIcon id="wall" x={450} y={10} size={96} />
          </Pop>
          {[150, 250, 350, 450].map((x) => (
            <Pop key={x}>
              <Tick x={x + 62} y={0} size={34} />
            </Pop>
          ))}
        </>
      )}
      {step >= 4 && (
        <Pop>
          <DebtBrick x={22} y={218} w={96} />
          <DebtBrick x={22} y={188} w={96} />
          <Big x={132} y={244} anchor="start">
            2
          </Big>
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: gaps pile up into the debt. A deficit is one year, the debt is all of them. */
export function DebtGrowsDiagram({ lang, step }: DiagramProps) {
  const year = (n: number) => alt(`Year ${n}`, `Jahr ${n}`, `Rok ${n}`, lang);
  return (
    <DiagramCanvas
      label={alt(
        "Each year the town borrows 2 more coins. The bricks pile up into the national debt, 4 coins so far.",
        "Jedes Jahr leiht sich die Stadt 2 Münzen mehr. Die Klötze türmen sich zu den Staatsschulden, bisher 4 Münzen.",
        "Co roku miasteczko pożycza jeszcze 2 monety. Klocki układają się w dług publiczny, na razie 4 monety.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <GapBrick x={36} y={214} w={110} />
          <GapBrick x={36} y={180} w={110} />
          <Pop>
            <text className="diagram-name" x="91" y="274" textAnchor="middle">
              {year(1)}
            </text>
          </Pop>
          <Pop>
            <rect
              x="176"
              y="172"
              width="110"
              height="80"
              rx="10"
              fill="none"
              stroke="var(--color-stone-locked-shadow)"
              strokeWidth="3"
              strokeDasharray="9 7"
            />
            <text className="diagram-name" x="231" y="274" textAnchor="middle">
              {year(2)}
            </text>
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <GapBrick x={176} y={214} w={110} />
          <GapBrick x={176} y={180} w={110} />
          <Arrow from={[300, 214]} to={[410, 214]} width={5} head={14} />
          {[214, 180, 146, 112].map((y) => (
            <DebtBrick key={y} x={430} y={y} w={110} />
          ))}
          <Big x={560} y={208} anchor="start">
            4
          </Big>
        </>
      )}
      {step >= 3 && (
        <>
          <TermChip x={146} y={84} w={170}>
            {alt("Deficit", "Defizit", "Deficyt", lang)}
          </TermChip>
          <Pop>
            <Arrow
              from={[231, 140]}
              to={[231, 166]}
              color="var(--color-accent)"
              width={4}
              head={10}
            />
          </Pop>
        </>
      )}
      {step === 3 && (
        <Pop>
          <text className="diagram-name" x="485" y="98" textAnchor="middle">
            {alt("Debt", "Schulden", "Dług", lang)}
          </text>
        </Pop>
      )}
      {step >= 4 && (
        <TermChip key="nd" x={385} y={34} w={240}>
          {alt("National debt", "Staatsschulden", "Dług publiczny", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: interest takes a coin from the pot, so the school gets less. */
export function InterestDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The town pays 1 coin of interest to Bea. Only 9 coins stay in the pot for the school.",
        "Die Stadt zahlt 1 Münze Zinsen an Bea. Nur 9 Münzen bleiben im Topf für die Schule.",
        "Miasteczko płaci Bei 1 monetę odsetek. W garnku zostaje 9 monet na szkołę.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <Pot x={10} y={14} size={120} heap={step >= 3 ? 2 : 3} />
          </Pop>
          <Big x={150} y={104} anchor="start">
            {step >= 3 ? "9" : "10"}
          </Big>
          <Villager who="Bea" x={514} y={40} size={110} />
          <Bubble x={380} y={8} w={110} h={72} tail="bottom-right">
            <Coin x={33} y={14} size={44} />
          </Bubble>
        </>
      )}
      {step >= 2 && (
        <>
          {[246, 216, 186, 156].map((y) => (
            <DebtBrick key={y} x={260} y={y} w={96} h={26} />
          ))}
          <Pop>
            <text className="diagram-name" x="308" y="144" textAnchor="middle">
              {alt("Debt", "Schulden", "Dług", lang)}
            </text>
          </Pop>
          <Arrow from={[372, 200]} to={[506, 160]} width={5} head={14} />
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow
            from={[214, 112]}
            to={[500, 112]}
            color="var(--color-accent)"
            width={6}
            head={15}
          />
          <Pop>
            <Coin x={300} y={72} size={40} />
          </Pop>
          <Pop x={216} y={58}>
            <rect width="64" height="36" rx="18" fill="var(--color-accent)" />
            <text className="chip-text" x="32" y="26" textAnchor="middle">
              -1
            </text>
          </Pop>
        </>
      )}
      {step >= 4 && (
        <>
          <Arrow from={[70, 146]} to={[70, 182]} color="var(--color-accent)" width={5} head={12} />
          <Pop>
            <School x={26} y={186} size={88} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 6: borrowing for a wall that pays back, against lamp oil that is used up. */
export function WallVsLampDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "A harbour wall helps Finn catch more fish for years. Lamp oil is used up and nothing is left.",
        "Eine Hafenmauer hilft Finn, viele Jahre mehr Fische zu fangen. Lampenöl ist aufgebraucht und nichts bleibt.",
        "Mur w porcie pomaga Finnowi łowić więcej ryb przez lata. Olej do lamp się zużywa i nic nie zostaje.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <rect
            x="8"
            y="8"
            width="306"
            height="264"
            rx="22"
            fill="var(--color-teal-tint)"
            stroke="var(--color-teal)"
            strokeWidth="4"
          />
          <rect
            x="326"
            y="8"
            width="306"
            height="264"
            rx="22"
            fill="var(--color-surface-sunken)"
            stroke="var(--color-ink-subtle)"
            strokeWidth="4"
            strokeDasharray="10 8"
          />
        </>
      )}
      {step >= 2 && (
        <>
          <Pop>
            <HarbourWall x={26} y={150} size={104} />
          </Pop>
          <Villager who="Finn" x={170} y={14} size={130} name="" />
          <Pop>
            <Fish x={36} y={52} size={64} />
            <Fish x={112} y={30} size={56} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[140, 206]} to={[196, 206]} color="var(--color-teal)" width={5} head={13} />
          <Pop>
            <CoinHeap x={206} y={176} size={92} />
          </Pop>
        </>
      )}
      {step >= 4 && (
        <>
          <Pop>
            <OilLamp x={348} y={70} size={120} />
          </Pop>
          <Pop>
            <CoinGone x={500} y={110} size={72} />
          </Pop>
        </>
      )}
      {step >= 5 && (
        <>
          <Pop>
            <Tick x={242} y={18} size={52} />
          </Pop>
          <Pop>
            <Cross x={560} y={18} size={52} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 7: a limit line stops the debt. The flood exception, with a plan to pay back. */
export function BrakeDiagram({ lang, step }: DiagramProps) {
  const heights = [40, 74, 108, 142, 176];
  const limit = 130;
  const base = 250;
  const shown = (h: number) => (step >= 2 ? Math.min(h, limit) : h);
  return (
    <DiagramCanvas
      label={alt(
        "Debt bricks pile up, then a limit line stops them. In a flood the town may borrow more, with a plan to pay back.",
        "Schuldenklötze türmen sich, dann stoppt sie eine Grenzlinie. Bei einer Flut darf die Stadt mehr leihen, mit einem Plan zum Zurückzahlen.",
        "Klocki długu rosną, potem zatrzymuje je linia limitu. Przy powodzi miasteczko może pożyczyć więcej, z planem spłaty.",
        lang,
      )}
    >
      {step >= 1 &&
        heights.map((h, i) => (
          <DebtBrick
            key={`${i}-${shown(h)}`}
            x={20 + i * 70}
            y={base - shown(h)}
            w={56}
            h={shown(h)}
          />
        ))}
      {step >= 2 && (
        <>
          <Pop>
            <path
              d={`M8 ${base - limit} H470`}
              stroke="var(--color-accent)"
              strokeWidth="6"
              strokeDasharray="14 9"
              strokeLinecap="round"
            />
          </Pop>
          <Villager who="Moss" x={490} y={92} size={110} name="" />
        </>
      )}
      {step >= 3 && (
        <TermChip x={12} y={14} w={236}>
          {alt("Debt brake", "Schuldenbremse", "Hamulec zadłużenia", lang)}
        </TermChip>
      )}
      {step >= 4 && (
        <>
          <Pop>
            <GapBrick x={380} y={base - 190} w={56} h={190} />
          </Pop>
          <Pop>
            <Waves x={450} y={176} size={120} />
          </Pop>
        </>
      )}
      {step >= 5 && (
        <Pop>
          <Plan x={548} y={0} size={80} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}
