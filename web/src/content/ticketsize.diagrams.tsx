import type { ReactNode } from "react";
import { Villager } from "../components/cast";
import { Pop } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import { Obj } from "./money.kit";

export function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

/** "1 coin", "2 coins" in the three languages (Polish has three forms). */
export function coinsText(n: number, lang: Lang): string {
  if (lang === "de") return `${n} ${n === 1 ? "Münze" : "Münzen"}`;
  if (lang === "pl") {
    const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14);
    return `${n} ${n === 1 ? "moneta" : few ? "monety" : "monet"}`;
  }
  return `${n} ${n === 1 ? "coin" : "coins"}`;
}

/**
 * A story canvas cropped to the drawing, so it is centred and as large as the stage allows.
 * `fit` is the box [left, top, right, bottom] of the finished drawing in the 640 x 280 grid.
 */
function Canvas({
  label,
  fit,
  children,
}: {
  label: string;
  fit: [number, number, number, number];
  children: ReactNode;
}) {
  const pad = 14;
  const [l, t, r, b] = fit;
  return (
    <svg
      className="diagram"
      viewBox={`${l - pad} ${t - pad} ${r - l + 2 * pad} ${b - t + 2 * pad}`}
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

const BUYER_COLORS = [
  "var(--color-teal)",
  "var(--color-accent)",
  "var(--color-sea)",
  "var(--color-sun-shadow)",
];

/** One buyer as a simple person pictogram, `size` tall. */
function Buyer({ x, y, size, tone }: { x: number; y: number; size: number; tone: number }) {
  const color = BUYER_COLORS[tone % BUYER_COLORS.length];
  const head = size * 0.22;
  return (
    <g transform={`translate(${x} ${y})`} fill={color}>
      <circle cx={size * 0.3} cy={head} r={head} />
      <path
        d={`M${size * 0.02} ${size} V${size * 0.62} Q${size * 0.02} ${size * 0.48} ${size * 0.16} ${size * 0.48} H${size * 0.44} Q${size * 0.58} ${size * 0.48} ${size * 0.58} ${size * 0.62} V${size} Z`}
      />
    </g>
  );
}

/** A block of buyers, filled row by row. `gap` is the distance between two buyers. */
export function Buyers({
  x,
  y,
  count,
  cols,
  gap,
  size,
}: {
  x: number;
  y: number;
  count: number;
  cols: number;
  gap: number;
  size: number;
}) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <Buyer
          key={i}
          x={x + (i % cols) * gap}
          y={y + Math.floor(i / cols) * gap}
          size={size}
          tone={i}
        />
      ))}
    </g>
  );
}

/** A block of story coins, filled row by row. */
export function CoinGrid({
  x,
  y,
  count,
  cols,
  gap,
  w,
}: {
  x: number;
  y: number;
  count: number;
  cols: number;
  gap: number;
  w: number;
}) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <Obj
          key={i}
          name="coin"
          x={x + (i % cols) * gap}
          y={y + Math.floor(i / cols) * gap}
          w={w}
        />
      ))}
    </g>
  );
}

/** A price tag: a pill with the price inside. */
export function PriceTag({
  x,
  y,
  w,
  h = 38,
  children,
  size = 20,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  children: ReactNode;
  size?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height={h}
        rx={h / 2}
        fill="var(--color-sun-tint)"
        stroke="var(--color-sun-shadow)"
        strokeWidth="3"
      />
      <text
        x={w / 2}
        y={h / 2 + size * 0.35}
        textAnchor="middle"
        fontSize={size}
        className="ticketsize-num"
      >
        {children}
      </text>
    </g>
  );
}

/** The pill that names a new word, in kit colours. */
function TermPill({ x, y, w, children }: { x: number; y: number; w: number; children: ReactNode }) {
  return (
    <Pop x={x} y={y}>
      <rect width={w} height="48" rx="24" fill="var(--color-teal)" />
      <text
        x={w / 2}
        y="32"
        textAnchor="middle"
        fontSize="24"
        className="ticketsize-num"
        style={{ fill: "var(--color-surface)" }}
      >
        {children}
      </text>
    </Pop>
  );
}

function Ground({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <rect
      x={x1}
      y={y}
      width={x2 - x1}
      height="8"
      rx="4"
      fill="var(--color-choice-border)"
      aria-hidden="true"
    />
  );
}

/** Beat 1: Bea and Sam open their shops. */
export function MorningMarketDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Bea and Sam open their shops",
    "Bea und Sam öffnen ihre Läden",
    "Bea i Sam otwierają swoje sklepy",
    lang,
  );
  return (
    <Canvas label={label} fit={[60, 40, 600, 236]}>
      <Ground x1={60} x2={600} y={190} />
      <Villager who="Bea" x={70} y={50} size={140} />
      <Villager who="Sam" x={430} y={50} size={140} />
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Obj name="bread" x={205} y={148} w={64} />
          <Obj name="bread" x={272} y={148} w={64} />
          <Obj name="bread" x={238} y={110} w={64} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <Obj name="shoe" x={340} y={148} w={56} />
          <Obj name="shoe" x={395} y={148} w={56} />
          <Obj name="shoe" x={368} y={112} w={56} />
        </Pop>
      )}
    </Canvas>
  );
}

/** Beat 2: Bea sells 30 rolls for 1 coin each. */
export function BeaSalesDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Bea sells 30 rolls for 1 coin each",
    "Bea verkauft 30 Brötchen für je 1 Münze",
    "Bea sprzedaje 30 bułek po 1 monecie",
    lang,
  );
  return (
    <Canvas label={label} fit={[20, 10, 600, 270]}>
      <Villager who="Bea" x={20} y={50} size={130} />
      <Pop x={0} y={0}>
        <Obj name="bread" x={155} y={120} w={80} />
        <PriceTag x={150} y={185} w={96}>
          {coinsText(1, lang)}
        </PriceTag>
      </Pop>
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Buyers x={290} y={14} count={30} cols={10} gap={31} size={26} />
          <text x={445} y={130} textAnchor="middle" fontSize="23" className="ticketsize-note">
            {txt("30 villagers", "30 Leute", "30 mieszkańców", lang)}
          </text>
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <CoinGrid x={290} y={150} count={30} cols={10} gap={31} w={26} />
          <text x={445} y={262} textAnchor="middle" fontSize="23" className="ticketsize-note">
            {coinsText(30, lang)}
          </text>
        </Pop>
      )}
    </Canvas>
  );
}

/** Beat 3: Sam sells one pair of boots to Moss for 30 coins. */
export function SamSalesDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Sam sells one pair of boots to Moss for 30 coins",
    "Sam verkauft ein Paar Stiefel an Moss für 30 Münzen",
    "Sam sprzedaje Mossowi parę butów za 30 monet",
    lang,
  );
  return (
    <Canvas label={label} fit={[20, 50, 600, 250]}>
      <Villager who="Sam" x={20} y={50} size={130} />
      <Villager who="Moss" x={470} y={50} size={130} />
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Obj name="shoe" x={160} y={110} w={100} />
          <PriceTag x={150} y={185} w={124}>
            {coinsText(30, lang)}
          </PriceTag>
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <CoinGrid x={300} y={70} count={30} cols={6} gap={29} w={25} />
        </Pop>
      )}
    </Canvas>
  );
}

/** Beat 4: both counted 30 coins. */
export function SameCoinsDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Bea and Sam both have 30 coins",
    "Bea und Sam haben beide 30 Münzen",
    "Bea i Sam mają po 30 monet",
    lang,
  );
  return (
    <Canvas label={label} fit={[20, 40, 610, 272]}>
      <Villager who="Bea" x={20} y={50} size={120} />
      <Pop x={0} y={0}>
        <CoinGrid x={150} y={50} count={30} cols={5} gap={29} w={25} />
      </Pop>
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Villager who="Sam" x={490} y={50} size={120} />
          <CoinGrid x={333} y={50} count={30} cols={5} gap={29} w={25} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <rect x={303} y={118} width={18} height={8} rx={4} fill="var(--color-ink)" />
          <rect x={303} y={136} width={18} height={8} rx={4} fill="var(--color-ink)" />
          <PriceTag x={208} y={234} w={204}>
            {txt("Same coins!", "Gleich viele!", "Tyle samo!", lang)}
          </PriceTag>
        </Pop>
      )}
    </Canvas>
  );
}

/** Beat 5: ticket size is the price of one sale. */
export function TicketSizeDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Ticket size: the price of one sale",
    "Ticketgröße: der Preis eines Verkaufs",
    "Wartość transakcji: cena jednej sprzedaży",
    lang,
  );
  return (
    <Canvas label={label} fit={[30, 10, 610, 250]}>
      <TermPill x={150} y={10} w={340}>
        {txt("Ticket size", "Ticketgröße", "Wartość transakcji", lang)}
      </TermPill>
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Villager who="Bea" x={30} y={80} size={110} />
          <Obj name="bread" x={150} y={150} w={64} />
          <PriceTag x={146} y={196} w={100} h={34} size={18}>
            {coinsText(1, lang)}
          </PriceTag>
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <Villager who="Sam" x={350} y={80} size={110} />
          <Obj name="shoe" x={470} y={140} w={90} />
          <PriceTag x={450} y={190} w={140} h={48} size={24}>
            {coinsText(30, lang)}
          </PriceTag>
        </Pop>
      )}
    </Canvas>
  );
}

/** Beat 6: volume is how many were sold. */
export function VolumeDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Volume: how many were sold",
    "Menge: wie viele verkauft wurden",
    "Wolumen: ile sprzedano",
    lang,
  );
  return (
    <Canvas label={label} fit={[30, 10, 610, 270]}>
      <TermPill x={190} y={10} w={260}>
        {txt("Volume", "Menge", "Wolumen", lang)}
      </TermPill>
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Villager who="Bea" x={30} y={80} size={100} />
          <Buyers x={140} y={110} count={30} cols={10} gap={20} size={18} />
          <PriceTag x={92} y={228} w={180} h={40} size={20}>
            {txt("High volume", "Hohe Menge", "Duży wolumen", lang)}
          </PriceTag>
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <Villager who="Sam" x={380} y={80} size={100} />
          <Buyers x={510} y={110} count={1} cols={1} gap={0} size={64} />
          <PriceTag x={410} y={228} w={180} h={40} size={20}>
            {txt("Low volume", "Niedrige Menge", "Mały wolumen", lang)}
          </PriceTag>
        </Pop>
      )}
    </Canvas>
  );
}

/** Beat 7: small price times many sales equals big price times few sales. */
export function BothWaysDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "1 times 30 and 30 times 1 are both 30",
    "1 mal 30 und 30 mal 1 sind beide 30",
    "1 razy 30 i 30 razy 1 to w obu przypadkach 30",
    lang,
  );
  return (
    <Canvas label={label} fit={[30, 10, 610, 280]}>
      <Pop x={0} y={0}>
        <Obj name="bread" x={40} y={50} w={70} />
        <Buyers x={140} y={26} count={30} cols={10} gap={24} size={20} />
        <Obj name="shoe" x={40} y={160} w={70} />
        <Buyers x={140} y={166} count={1} cols={1} gap={0} size={46} />
      </Pop>
      {step >= 2 && (
        <Pop x={0} y={0}>
          <text x={500} y={86} textAnchor="middle" fontSize="38" className="ticketsize-num">
            1 × 30 = 30
          </text>
          <text x={500} y={196} textAnchor="middle" fontSize="38" className="ticketsize-num">
            30 × 1 = 30
          </text>
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <PriceTag x={190} y={230} w={260} h={44} size={22}>
            {txt("Same coins!", "Gleich viele!", "Tyle samo!", lang)}
          </PriceTag>
        </Pop>
      )}
    </Canvas>
  );
}

/** Position of a block of `count` items so that it sits in the middle of a panel (x0, width, y 30 to 215). */
function centered(
  x0: number,
  panelW: number,
  count: number,
  cols: number,
  size: number,
  spread = 1.15,
) {
  const gap = size * spread;
  const across = Math.min(count, cols);
  const rows = Math.ceil(count / cols);
  const w = (across - 1) * gap + size;
  const h = (rows - 1) * gap + size;
  return { x: x0 + (panelW - w) / 2, y: 30 + (185 - h) / 2, gap, size, w: size };
}

/**
 * The toy picture: one shop, one item, the buyers it needs and the coins they bring.
 * Used by the toy and by the widget question.
 */
export function MarketScene({
  lang,
  price,
  buyers,
  goal,
  item,
}: {
  lang: Lang;
  price: number;
  buyers: number;
  goal: number;
  item: "bread" | "shoe";
}) {
  const coins = price * buyers;
  const label = txt(
    `${coinsText(price, lang)} each, ${buyers} buyers, ${coinsText(coins, lang)}`,
    `${coinsText(price, lang)} pro Stück, ${buyers} Käufer, ${coinsText(coins, lang)}`,
    `${coinsText(price, lang)} za sztukę, ${buyers} kupujących, ${coinsText(coins, lang)}`,
    lang,
  );
  const hit = coins === goal;
  return (
    <svg className="diagram" viewBox="0 0 640 280" role="img" aria-label={label}>
      <rect
        x="14"
        y="14"
        width="170"
        height="252"
        rx="22"
        fill="var(--color-surface)"
        stroke="var(--color-choice-border)"
        strokeWidth="3"
      />
      <Obj name={item} x={42} y={50} w={114} />
      <PriceTag x={24} y={150} w={150} h={52} size={26}>
        {coinsText(price, lang)}
      </PriceTag>
      <text x="99" y="238" textAnchor="middle" fontSize="23" className="ticketsize-note">
        {txt("Price", "Preis", "Cena", lang)}
      </text>

      <rect
        x="204"
        y="14"
        width="212"
        height="252"
        rx="22"
        fill="var(--color-surface)"
        stroke="var(--color-choice-border)"
        strokeWidth="3"
      />
      <Buyers
        {...centered(204, 212, buyers, 6, buyers <= 3 ? 56 : 28, 1.1)}
        count={buyers}
        cols={6}
      />
      <text x="310" y="238" textAnchor="middle" fontSize="23" className="ticketsize-note">
        {txt("Buyers", "Käufer", "Kupujący", lang)}: {buyers}
      </text>

      <rect
        x="436"
        y="14"
        width="190"
        height="252"
        rx="22"
        fill={hit ? "var(--color-teal-tint)" : "var(--color-surface)"}
        stroke={hit ? "var(--color-teal)" : "var(--color-choice-border)"}
        strokeWidth="3"
      />
      <CoinGrid {...centered(436, 190, coins, 6, 26, 1.1)} count={coins} cols={6} />
      <text x="531" y="238" textAnchor="middle" fontSize="23" className="ticketsize-note">
        {txt("Coins", "Münzen", "Monety", lang)}: {coins} / {goal}
      </text>
    </svg>
  );
}
