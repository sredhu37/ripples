import { Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import breadUrl from "../kit/objects/bread.svg";
import coinUrl from "../kit/objects/coin.svg";
import piggyUrl from "../kit/objects/piggy-bank.svg";

const INK = "var(--color-ink)";
const PAPER = "var(--color-surface)";
const TEAL = "var(--color-teal)";
const ACCENT = "var(--color-accent)";
const SUN = "var(--color-sun)";
const alt = (en: string, de: string, pl: string, lang: DiagramProps["lang"]) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

const numberStyle = {
  fill: INK,
  fontFamily: "var(--font-heading)",
  fontSize: 30,
  fontWeight: 700,
} as const;

export function Loaf({
  x,
  y,
  size = 56,
}: {
  x: number;
  y: number;
  size?: number;
}) {
  return (
    <image
      x={x}
      y={y}
      width={size}
      height={size}
      href={breadUrl}
      aria-hidden="true"
    />
  );
}
export function Coin({
  x,
  y,
  size = 44,
}: {
  x: number;
  y: number;
  size?: number;
}) {
  return (
    <image
      x={x}
      y={y}
      width={size}
      height={size}
      href={coinUrl}
      aria-hidden="true"
    />
  );
}
export function Piggy({
  x,
  y,
  size = 120,
}: {
  x: number;
  y: number;
  size?: number;
}) {
  return (
    <image
      x={x}
      y={y}
      width={size}
      height={size}
      href={piggyUrl}
      aria-hidden="true"
    />
  );
}

/** A flat sun, drawn for this lesson. */
export function Sun({
  x,
  y,
  size = 80,
}: {
  x: number;
  y: number;
  size?: number;
}) {
  const s = size / 80;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      <g stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path d="M40 4 V14 M40 66 V76 M4 40 H14 M66 40 H76 M14 14 L21 21 M59 59 L66 66 M66 14 L59 21 M21 59 L14 66" />
      </g>
      <circle cx="40" cy="40" r="19" fill={SUN} stroke={INK} strokeWidth="5" />
    </g>
  );
}

/** A flat rain cloud, drawn for this lesson. */
export function RainCloud({
  x,
  y,
  size = 100,
}: {
  x: number;
  y: number;
  size?: number;
}) {
  const s = size / 100;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      <path
        d="M24 56 C8 56 6 34 22 30 C24 12 50 8 58 24 C72 14 90 26 84 42 C96 46 94 56 82 56 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M30 68 L24 82 M52 68 L46 82 M74 68 L68 82"
        stroke={TEAL}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Coins in rows of five, growing upwards from (x, y). */
function CoinPile({ x, y, count }: { x: number; y: number; count: number }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <Coin
          key={i}
          x={x + (i % 5) * 26}
          y={y - Math.floor(i / 5) * 24}
          size={32}
        />
      ))}
    </g>
  );
}

export function BeaAloneDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Bea bakes alone and a line of people waits.",
        "Bea backt allein und eine Schlange wartet.",
        "Bea piecze sama i kolejka czeka.",
        lang,
      )}
    >
      <Villager who="Bea" x={24} y={90} />
      {step >= 2 && (
        <>
          <Pop x={190} y={104}>
            <Loaf x={0} y={0} />
            <Loaf x={62} y={0} />
            <Loaf x={0} y={58} />
            <Loaf x={62} y={58} />
          </Pop>
          <TermChip x={170} y={20} w={190}>
            {alt(
              "4 loaves a day",
              "4 Brote am Tag",
              "4 bochenki dziennie",
              lang,
            )}
          </TermChip>
        </>
      )}
      {step >= 3 && (
        <>
          <Villager who="Sam" x={410} y={100} size={110} />
          <Villager who="Pim" x={520} y={100} size={110} />
        </>
      )}
    </DiagramCanvas>
  );
}

export function HireLeoDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Bea hires Leo and they bake eight loaves.",
        "Bea stellt Leo ein und sie backen acht Brote.",
        "Bea zatrudnia Leo i pieką osiem bochenków.",
        lang,
      )}
    >
      <Villager who="Bea" x={24} y={90} />
      {step >= 2 && (
        <TermChip x={24} y={20} w={150}>
          {alt("hire", "einstellen", "zatrudnić", lang)}
        </TermChip>
      )}
      {step >= 2 && <Villager who="Leo" x={170} y={90} />}
      {step >= 3 && (
        <Pop x={340} y={96}>
          {[0, 1, 2, 3].map((i) => (
            <Loaf key={`a${i}`} x={i * 56} y={0} size={52} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <Loaf key={`b${i}`} x={i * 56} y={56} size={52} />
          ))}
        </Pop>
      )}
      {step >= 4 && (
        <>
          <TermChip x={400} y={20} w={220}>
            {alt("wage: 5 coins", "Gehalt: 5 Münzen", "płaca: 5 monet", lang)}
          </TermChip>
          <Pop x={400} y={228}>
            <CoinPile x={0} y={0} count={5} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** One line of a day's sums: icon, sign and number. */
function SumRow({
  x,
  y,
  sign,
  value,
  color,
  icon,
}: {
  x: number;
  y: number;
  sign: string;
  value: number;
  color: string;
  icon: "coin" | "loaf";
}) {
  return (
    <Pop x={x} y={y}>
      {icon === "coin" ? (
        <Coin x={0} y={-32} size={40} />
      ) : (
        <Loaf x={-4} y={-34} size={48} />
      )}
      <text x="64" y="0" style={{ ...numberStyle, fill: color }}>
        {sign}
        {value}
      </text>
    </Pop>
  );
}

export function SunnyDayDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Sunny day: Bea sells eight loaves and keeps 11 coins.",
        "Sonniger Tag: Bea verkauft acht Brote und behält 11 Münzen.",
        "Słoneczny dzień: Bea sprzedaje osiem bochenków i zostaje jej 11 monet.",
        lang,
      )}
    >
      <Pop x={50} y={16}>
        <Sun x={0} y={0} size={86} />
      </Pop>
      <Villager who="Bea" x={10} y={120} size={110} name="" />
      <Villager who="Leo" x={120} y={120} size={110} name="" />
      <Pop x={250} y={16}>
        <rect
          width="360"
          height="248"
          rx="22"
          fill={PAPER}
          stroke={INK}
          strokeWidth="4"
        />
      </Pop>
      {step >= 2 && (
        <SumRow x={290} y={76} sign="+" value={32} color={TEAL} icon="coin" />
      )}
      {step >= 3 && (
        <SumRow
          x={290}
          y={130}
          sign="-"
          value={16}
          color={ACCENT}
          icon="loaf"
        />
      )}
      {step >= 3 && (
        <SumRow x={290} y={180} sign="-" value={5} color={ACCENT} icon="coin" />
      )}
      {step >= 3 && (
        <Pop x={290} y={238}>
          <rect
            x="-4"
            y="-36"
            width="290"
            height="46"
            rx="14"
            fill="var(--color-sun-tint)"
          />
          <Coin x={4} y={-32} size={38} />
          <text x="64" y="0" style={{ ...numberStyle, fill: TEAL }}>
            = 11
          </text>
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function StormDayDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "A storm keeps people home and Bea sells two loaves.",
        "Ein Sturm hält alle zu Hause, Bea verkauft zwei Brote.",
        "Burza trzyma wszystkich w domu, Bea sprzedaje dwa bochenki.",
        lang,
      )}
    >
      <Pop x={40} y={10}>
        <RainCloud x={0} y={0} size={140} />
      </Pop>
      {step >= 2 && (
        <Pop x={230} y={50}>
          <rect
            x="0"
            y="44"
            width="130"
            height="110"
            rx="12"
            fill="var(--color-sun-tint)"
            stroke={INK}
            strokeWidth="4"
          />
          <path
            d="M-8 48 L65 0 L138 48 Z"
            fill={ACCENT}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <rect
            x="50"
            y="90"
            width="30"
            height="64"
            rx="4"
            fill={TEAL}
            stroke={INK}
            strokeWidth="4"
          />
        </Pop>
      )}
      {step >= 3 && <Villager who="Bea" x={20} y={130} size={100} name="" />}
      {step >= 3 && (
        <Villager who="Leo" x={120} y={130} size={100} name="" mood="think" />
      )}
      {step >= 3 && (
        <Pop x={430} y={100}>
          <Loaf x={0} y={0} size={64} />
          <Loaf x={76} y={0} size={64} />
          <text x="0" y="110" style={numberStyle}>
            {alt("2 loaves", "2 Brote", "2 bochenki", lang)}
          </text>
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function RiskDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The stormy day ends with 1 coin less.",
        "Der Sturmtag endet mit 1 Münze weniger.",
        "Burzowy dzień kończy się stratą 1 monety.",
        lang,
      )}
    >
      <Villager who="Leo" x={24} y={90} />
      {step >= 2 && (
        <>
          <Arrow from={[168, 150]} to={[290, 150]} color={INK} />
          <Pop x={314} y={112}>
            <CoinPile x={0} y={30} count={5} />
            <text x="0" y="86" style={numberStyle}>
              {alt("wage: 5", "Gehalt: 5", "płaca: 5", lang)}
            </text>
          </Pop>
        </>
      )}
      {step >= 3 && (
        <Pop x={480} y={74}>
          <rect
            width="136"
            height="150"
            rx="20"
            fill="var(--color-accent-tint)"
            stroke={INK}
            strokeWidth="4"
          />
          <text
            x="68"
            y="78"
            textAnchor="middle"
            style={{ ...numberStyle, fill: ACCENT, fontSize: 52 }}
          >
            -1
          </text>
          <Coin x={48} y={92} size={42} />
        </Pop>
      )}
      {step >= 4 && (
        <TermChip x={470} y={12} w={150}>
          {alt("risk", "Risiko", "ryzyko", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function ReserveDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Bea saves coins in a piggy bank to pay Leo later.",
        "Bea spart Münzen im Sparschwein, um Leo später zu bezahlen.",
        "Bea odkłada monety do skarbonki, żeby zapłacić Leo.",
        lang,
      )}
    >
      <Villager who="Bea" x={24} y={90} />
      {step >= 1 && (
        <>
          <Pop x={180} y={70}>
            <Sun x={0} y={0} size={60} />
          </Pop>
          <Arrow from={[196, 170]} to={[290, 170]} color={INK} />
          <Coin x={226} y={186} size={36} />
          <Piggy x={300} y={100} size={150} />
        </>
      )}
      {step >= 2 && (
        <TermChip x={290} y={16} w={170}>
          {alt("reserve", "Rücklage", "rezerwa", lang)}
        </TermChip>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[456, 170]} to={[508, 170]} color={INK} />
          <Villager who="Leo" x={510} y={90} size={110} />
        </>
      )}
    </DiagramCanvas>
  );
}
