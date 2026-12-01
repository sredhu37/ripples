import type { ReactNode } from "react";
import { Villager } from "../components/cast";
import { Arrow, Bubble, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import { Obj } from "./money.kit";

/** Animated diagrams for the Making sales lesson, one per story beat. `step` is how many taps so far. */

const INK = "var(--color-ink)";
const WOOD = "#A86F3C";
const WOOD_DARK = "#6F4627";

function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

/** Top of the dock planks. People and crates stand on this line. */
export const DOCK_Y = 206;

/** A story canvas cropped to the area of the 640 x 280 grid the drawing really uses. */
function Canvas({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg
      className="diagram"
      viewBox="-10 14 660 296"

      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

/** Water, waves and the dock plank. Static, so it is there from the first tap. */
export function Harbor() {
  return (
    <g>
      <rect x="-10" y={DOCK_Y + 8} width="660" height="110" fill="var(--color-river-light)" />
      <path
        d={`M-10 ${DOCK_Y + 36} q 40 -10 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`}
        stroke="var(--color-river)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="-10" y={DOCK_Y} width="660" height="14" rx="5" fill={WOOD} />
      <rect x="-10" y={DOCK_Y + 10} width="660" height="4" fill={WOOD_DARK} opacity="0.5" />
    </g>
  );
}

/** A small fishing boat on the water, with `fish` trout on deck. */
export function Boat({ x = 0, y = 0, fish = 0 }: { x?: number; y?: number; fish?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: fish }, (_, i) => (
        <Obj key={i} name="fish" x={22 + i * 30} y={-8 - (i % 2) * 10} w={56} />
      ))}
      <path
        d="M0 18 L150 18 L128 54 L24 54 Z"
        fill="var(--color-teal)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect
        x="6"
        y="18"
        width="138"
        height="8"
        rx="3"
        fill="var(--color-sun)"
        stroke={INK}
        strokeWidth="3"
      />
    </g>
  );
}

/** A wooden crate on the dock. `fish` trout lie on top (0 to 3). */
export function Crate({ x = 0, fish = 3, w = 124 }: { x?: number; fish?: number; w?: number }) {
  const top = DOCK_Y - 52;
  return (
    <g transform={`translate(${x} 0)`}>
      {Array.from({ length: fish }, (_, i) => (
        <Obj key={i} name="fish" x={8 + i * 18} y={top - 22 - (i % 2) * 8} w={64} />
      ))}
      <rect x="0" y={top} width={w} height="52" rx="6" fill={WOOD} stroke={INK} strokeWidth="4" />
      <rect x="0" y={top + 16} width={w} height="6" fill={WOOD_DARK} opacity="0.55" />
      <rect x="0" y={top + 34} width={w} height="6" fill={WOOD_DARK} opacity="0.55" />
    </g>
  );
}

/** Finn's table with a striped awning. `goods` sit on the plank. */
export function Stall({ x = 0, goods }: { x?: number; goods?: ReactNode }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="6" y={DOCK_Y - 60} width="8" height="60" fill={WOOD_DARK} />
      <rect x="166" y={DOCK_Y - 60} width="8" height="60" fill={WOOD_DARK} />
      <rect
        x="0"
        y={DOCK_Y - 62}
        width="180"
        height="14"
        rx="6"
        fill="var(--color-accent)"
        stroke={INK}
        strokeWidth="3"
      />
      <rect x="40" y={DOCK_Y - 62} width="30" height="14" fill="var(--color-surface)" />
      <rect x="110" y={DOCK_Y - 62} width="30" height="14" fill="var(--color-surface)" />
      <rect
        x="0"
        y={DOCK_Y - 34}
        width="180"
        height="14"
        rx="6"
        fill={WOOD}
        stroke={INK}
        strokeWidth="3"
      />
      {goods}
    </g>
  );
}

/** Finn's wooden coin box. `coins` coins lie in it (up to 12), in rows of four. */
export function CoinBox({
  x = 0,
  y = DOCK_Y - 100,
  coins = 0,
  total,
}: {
  x?: number;
  y?: number;
  coins?: number;
  /** A number badge above the box, for example the total in coins. */
  total?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: Math.min(coins, 12) }, (_, i) => (
        <Obj key={i} name="coin" x={8 + (i % 4) * 25} y={52 - Math.floor(i / 4) * 17} w={26} />
      ))}
      <rect x="0" y="54" width="112" height="46" rx="8" fill={WOOD} stroke={INK} strokeWidth="4" />
      <rect x="0" y="54" width="112" height="12" rx="5" fill={WOOD_DARK} opacity="0.55" />
      {total !== undefined && (
        <g transform="translate(56 -14)">
          <rect
            x="-34"
            y="-20"
            width="68"
            height="38"
            rx="19"
            fill="var(--color-surface)"
            stroke={INK}
            strokeWidth="3"
          />
          <text className="diagram-name" x="0" y="8" textAnchor="middle">
            {total}
          </text>
        </g>
      )}
    </g>
  );
}

/** The island ferry, a white boat with a blue cabin. */
export function Ferry({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="40"
        y="-6"
        width="92"
        height="40"
        rx="8"
        fill="var(--color-teal)"
        stroke={INK}
        strokeWidth="4"
      />
      <circle cx="68" cy="14" r="9" fill="var(--color-teal-tint)" stroke={INK} strokeWidth="3" />
      <circle cx="104" cy="14" r="9" fill="var(--color-teal-tint)" stroke={INK} strokeWidth="3" />
      <rect x="82" y="-24" width="12" height="20" fill={INK} />
      <path
        d="M0 34 L172 34 L150 68 L22 68 Z"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="22" y="44" width="128" height="8" fill="var(--color-accent)" />
    </g>
  );
}

/** An empty outline of a person: someone who is not there yet. */
function Ghost({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      fill="none"
      stroke="var(--color-stone-locked-shadow)"
      strokeWidth="5"
      strokeDasharray="9 9"
      strokeLinecap="round"
    >
      <circle cx="0" cy="-92" r="22" />
      <path d="M-34 0 Q-34 -60 0 -62 Q34 -60 34 0 Z" />
    </g>
  );
}

/** Three coins in a row, for a price bubble. */
function ThreeCoins({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Obj name="coin" x={0} y={0} w={34} />
      <Obj name="coin" x={38} y={0} w={34} />
      <Obj name="coin" x={76} y={0} w={34} />
    </g>
  );
}

export function CatchFishDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Finn brings his catch to the dock",
    "Finn bringt seinen Fang zum Steg",
    "Finn wiezie połów do pomostu",
    lang,
  );
  return (
    <Canvas label={label}>
      <Harbor />
      <Villager who="Finn" x={30} y={56} size={150} />
      {step >= 2 && (
        <Pop x={330} y={DOCK_Y + 4}>
          <Boat fish={3} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <Crate x={200} fish={3} />
        </Pop>
      )}
    </Canvas>
  );
}

export function EmptyDocksDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Finn waits, but nobody comes",
    "Finn wartet, aber niemand kommt",
    "Finn czeka, ale nikt nie przychodzi",
    lang,
  );
  return (
    <Canvas label={label}>
      <Harbor />
      <Villager who="Finn" x={20} y={56} size={150} mood="think" />
      <Pop x={0} y={0}>
        <Stall
          x={200}
          goods={
            <>
              <Obj name="fish" x={14} y={DOCK_Y - 62 + 24} w={60} />
              <Obj name="fish" x={92} y={DOCK_Y - 62 + 24} w={60} />
            </>
          }
        />
      </Pop>
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Ghost x={460} y={DOCK_Y} />
          <Ghost x={560} y={DOCK_Y} />
        </Pop>
      )}
    </Canvas>
  );
}

export function NoSalesDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Fish in a crate bring zero coins",
    "Fische in der Kiste bringen null Münzen",
    "Ryby w skrzynce dają zero monet",
    lang,
  );
  return (
    <Canvas label={label}>
      <Harbor />
      <Villager who="Finn" x={30} y={56} size={150} mood="think" />
      <Pop x={0} y={0}>
        <Crate x={230} fish={3} />
      </Pop>
      {step >= 2 && (
        <Pop x={0} y={0}>
          <CoinBox x={450} total={0} />
        </Pop>
      )}
    </Canvas>
  );
}

export function FerryArrivalDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "The ferry brings hungry customers",
    "Die Fähre bringt hungrige Kundschaft",
    "Prom przywozi głodnych klientów",
    lang,
  );
  const term = txt("customer", "Kundschaft", "klient", lang);
  return (
    <Canvas label={label}>
      <Harbor />
      <Pop x={0} y={0}>
        <Ferry x={20} y={DOCK_Y - 20} />
      </Pop>
      {step >= 2 && <Villager who="Pip" x={270} y={56} size={150} />}
      {step >= 2 && <Villager who="Sam" x={430} y={56} size={150} />}
      {step >= 3 && (
        <TermChip x={290} y={18} w={260}>
          {term}
        </TermChip>
      )}
    </Canvas>
  );
}

export function SalesExchangeDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Pip pays three coins for a trout",
    "Pip zahlt drei Münzen für eine Forelle",
    "Pip płaci trzy monety za pstrąga",
    lang,
  );
  const term = txt("sales", "Umsatz", "przychód ze sprzedaży", lang);
  return (
    <Canvas label={label}>
      <Harbor />
      <Villager who="Finn" x={10} y={56} size={150} />
      <Villager who="Pip" x={480} y={76} size={130} />
      <Bubble x={470} y={20} w={130} h={56} tail="bottom-left">
        <ThreeCoins x={10} y={11} />
      </Bubble>
      {step >= 2 && (
        <>
          <Pop x={0} y={0}>
            <Arrow from={[460, 120]} to={[310, 120]} color="var(--color-sun-shadow)" />
            <Obj name="coin" x={364} y={86} w={34} />
          </Pop>
          <Pop x={0} y={0}>
            <Arrow from={[310, 172]} to={[460, 172]} color="var(--color-teal)" />
            <Obj name="fish" x={353} y={140} w={56} />
          </Pop>
          <Pop x={0} y={0}>
            <CoinBox x={180} coins={3} total={3} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <TermChip x={160} y={18} w={290}>
          {term}
        </TermChip>
      )}
    </Canvas>
  );
}

export function BusinessSalesGoalDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Four sales fill Finn's coin box",
    "Vier Verkäufe füllen Finns Münzkasten",
    "Cztery sprzedaże napełniają kasetkę Finna",
    lang,
  );
  const crowd = ["Pip", "Sam", "Bea", "Pim"] as const;
  return (
    <Canvas label={label}>
      <Harbor />
      <Villager who="Finn" x={0} y={76} size={130} />
      <Pop x={0} y={0}>
        <CoinBox x={140} coins={step >= 2 ? 12 : 3} total={step >= 2 ? 12 : 3} />
      </Pop>
      {crowd.map((who, i) => (
        <Villager key={who} who={who} x={280 + i * 92} y={96} size={100} />
      ))}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <rect
            x="290"
            y="30"
            width="170"
            height="48"
            rx="24"
            fill="var(--color-sun-tint)"
            stroke={INK}
            strokeWidth="3"
          />
          <text className="diagram-name" x="375" y="63" textAnchor="middle">
            4×3=12
          </text>
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <Arrow from={[196, 226]} to={[150, 262]} color="var(--color-teal)" width={5} />
          <Boat x={70} y={DOCK_Y + 44} />
        </Pop>
      )}
    </Canvas>
  );
}
