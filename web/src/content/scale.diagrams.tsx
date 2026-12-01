import { Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import coinUrl from "../kit/objects/coin.svg";
import shoeUrl from "../kit/objects/shoe.svg";

const INK = "var(--color-ink)";
const PAPER = "var(--color-surface)";
const TEAL = "var(--color-teal)";
const SEA = "var(--color-sea)";
const ACCENT = "var(--color-accent)";
const SUN = "var(--color-sun)";
const LEATHER = "var(--color-amber)";
const alt = (en: string, de: string, pl: string, lang: DiagramProps["lang"]) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

const LABEL_STYLE = {
  fill: INK,
  fontFamily: "var(--font-heading)",
  fontSize: 20,
  fontWeight: 700,
} as const;

const NUMBER_STYLE = {
  fill: INK,
  fontFamily: "var(--font-heading)",
  fontSize: 30,
  fontWeight: 700,
} as const;

export function Coin({ x, y, size = 44 }: { x: number; y: number; size?: number }) {
  return <image x={x} y={y} width={size} height={size} href={coinUrl} aria-hidden="true" />;
}

/** The kit shoe. `w` is the width, the height follows. */
export function Boot({ x, y, w = 70 }: { x: number; y: number; w?: number }) {
  return <image x={x} y={y} width={w} height={(w * 52) / 80} href={shoeUrl} aria-hidden="true" />;
}

/** A sheet of leather: a flat brown piece with a stitched edge. */
export function Sheet({ x, y, w = 40 }: { x: number; y: number; w?: number }) {
  const h = w * 0.7;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={w * 0.1}
        fill={LEATHER}
        stroke={INK}
        strokeWidth={2.5}
      />
      <rect
        x={x + w * 0.12}
        y={y + h * 0.16}
        width={w * 0.76}
        height={h * 0.68}
        rx={w * 0.06}
        fill="none"
        stroke={INK}
        strokeWidth={1.5}
        strokeDasharray="4 3"
        opacity={0.55}
      />
    </g>
  );
}

/** A small label pill. */
export function Tag({
  x,
  y,
  w,
  tone = "paper",
  children,
}: {
  x: number;
  y: number;
  w: number;
  tone?: "paper" | "sun" | "teal" | "accent";
  children: string;
}) {
  const fill = tone === "sun" ? SUN : tone === "teal" ? TEAL : tone === "accent" ? ACCENT : PAPER;
  const text = tone === "teal" || tone === "accent" ? "#fff" : INK;
  return (
    <Pop x={x} y={y}>
      <rect width={w} height={38} rx={19} fill={fill} stroke={INK} strokeWidth={2.5} />
      <text
        x={w / 2}
        y={26}
        textAnchor="middle"
        style={{ ...LABEL_STYLE, fill: text, fontSize: 19 }}
      >
        {children}
      </text>
    </Pop>
  );
}

/** The factory: a flat building with a chimney, a sawtooth roof and a door. */
export function Factory({ x, y, size = 190 }: { x: number; y: number; size?: number }) {
  const s = size / 190;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      <rect x={128} y={6} width={22} height={52} fill={SEA} stroke={INK} strokeWidth={4} />
      <rect
        x={8}
        y={68}
        width={172}
        height={92}
        rx={6}
        fill={SUN}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path
        d="M8 70 L8 52 L52 74 L52 52 L96 74 L96 52 L140 74 L140 68 Z"
        fill={SEA}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <rect x={22} y={92} width={28} height={24} rx={4} fill={PAPER} stroke={INK} strokeWidth={3} />
      <rect x={62} y={92} width={28} height={24} rx={4} fill={PAPER} stroke={INK} strokeWidth={3} />
      <rect
        x={118}
        y={106}
        width={44}
        height={54}
        rx={4}
        fill={ACCENT}
        stroke={INK}
        strokeWidth={3}
      />
    </g>
  );
}

/** A belt with identical boots on it. */
function BootRow({ x, y, count, w = 54 }: { x: number; y: number; count: number; w?: number }) {
  return (
    <g>
      <rect x={x - 6} y={y + w * 0.62} width={count * (w + 8) + 4} height={12} rx={6} fill={INK} />
      {Array.from({ length: count }, (_, i) => (
        <Boot key={i} x={x + i * (w + 8)} y={y} w={w} />
      ))}
    </g>
  );
}

function BigNumber({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" style={NUMBER_STYLE}>
      {children}
    </text>
  );
}

export function SamWorkshopDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Sam makes boots by hand.",
        "Sam macht Stiefel von Hand.",
        "Sam szyje buty ręcznie.",
        lang,
      )}
    >
      <Villager who="Sam" x={40} y={90} />
      {step >= 2 && (
        <Pop>
          <rect
            x={230}
            y={122}
            width={170}
            height={20}
            rx={6}
            fill={SUN}
            stroke={INK}
            strokeWidth={3}
          />
          {[250, 280, 310, 340, 370].map((tx) => (
            <line key={tx} x1={tx} y1={122} x2={tx} y2={134} stroke={INK} strokeWidth={3} />
          ))}
          <Boot x={266} y={80} w={96} />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[420, 130]} to={[470, 130]} color={INK} />
          <BigNumber x={540} y={118}>
            1
          </BigNumber>
          <Tag x={470} y={134} w={150}>
            {alt("a week", "pro Woche", "tygodniowo", lang)}
          </Tag>
        </>
      )}
    </DiagramCanvas>
  );
}

export function GrandHarborFactoryDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "A boot factory opens across the bay.",
        "Eine Stiefelfabrik eröffnet in der Bucht.",
        "Fabryka butów otwiera się w zatoce.",
        lang,
      )}
    >
      <Pop>
        <Factory x={40} y={40} size={210} />
      </Pop>
      {step >= 2 && (
        <>
          <BootRow x={290} y={92} count={4} w={72} />
          <BigNumber x={440} y={72}>
            100
          </BigNumber>
          <Tag x={380} y={218} w={190}>
            {alt("every day", "jeden Tag", "każdego dnia", lang)}
          </Tag>
        </>
      )}
      {step >= 3 && (
        <Tag x={330} y={170} w={260} tone="sun">
          {alt("all the same", "alle gleich", "wszystkie takie same", lang)}
        </Tag>
      )}
    </DiagramCanvas>
  );
}

export function LeatherDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Leather costs less in a big order.",
        "Leder ist in großen Mengen günstiger.",
        "Skóra jest tańsza w dużym zamówieniu.",
        lang,
      )}
    >
      <Pop>
        <Sheet x={250} y={200} w={56} />
        <Sheet x={256} y={190} w={56} />
        <Sheet x={250} y={180} w={56} />
      </Pop>
      {step >= 2 && (
        <>
          <Villager who="Sam" x={24} y={50} size={120} />
          <Sheet x={160} y={130} w={46} />
          <Coin x={150} y={170} size={36} />
          <Coin x={190} y={170} size={36} />
        </>
      )}
      {step >= 3 && (
        <Pop>
          <Factory x={340} y={60} size={120} />
          {Array.from({ length: 12 }, (_, i) => (
            <Sheet key={i} x={494 + (i % 4) * 34} y={110 + Math.floor(i / 4) * 24} w={30} />
          ))}
          <BigNumber x={560} y={82}>
            100
          </BigNumber>
        </Pop>
      )}
      {step >= 4 && (
        <>
          <Coin x={440} y={222} size={36} />
          <Tag x={486} y={222} w={140} tone="teal">
            {alt("1 coin each", "je 1 Münze", "po 1 monecie", lang)}
          </Tag>
        </>
      )}
    </DiagramCanvas>
  );
}

export function ScaleTermDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "More boots, cheaper each.",
        "Mehr Stiefel, je günstiger.",
        "Więcej butów, taniej za parę.",
        lang,
      )}
    >
      <Pop>
        <Boot x={50} y={140} w={80} />
        <Coin x={60} y={74} size={64} />
      </Pop>
      {step >= 2 && (
        <>
          <Arrow from={[170, 150]} to={[270, 150]} color={INK} />
          <BootRow x={300} y={150} count={4} w={60} />
          <Coin x={380} y={74} size={34} />
          <Coin x={420} y={74} size={34} />
        </>
      )}
      {step >= 3 && (
        <TermChip x={180} y={214} w={300}>
          {alt("economies of scale", "Skaleneffekt", "korzyści skali", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function MayaBulkOrderDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Maya orders 40 pairs of boots.",
        "Maya bestellt 40 Paar Stiefel.",
        "Maya zamawia 40 par butów.",
        lang,
      )}
    >
      <Villager who="Maya" x={24} y={90} />
      <Pop>
        <Boot x={170} y={118} w={64} />
        <BigNumber x={202} y={104}>
          40
        </BigNumber>
      </Pop>
      {step >= 2 && (
        <>
          <Villager who="Sam" x={290} y={90} size={110} mood="think" />
          <Tag x={266} y={34} w={170} tone="accent">
            {alt("40 weeks", "40 Wochen", "40 tygodni", lang)}
          </Tag>
        </>
      )}
      {step >= 3 && (
        <>
          <Factory x={456} y={96} size={150} />
          <Tag x={456} y={34} w={150} tone="teal">
            {alt("1 day", "1 Tag", "1 dzień", lang)}
          </Tag>
        </>
      )}
      {step >= 4 && (
        <>
          <Coin x={480} y={236} size={36} />
          <BigNumber x={550} y={266}>
            3
          </BigNumber>
        </>
      )}
    </DiagramCanvas>
  );
}

export function MossCustomOrderDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Moss orders special boots.",
        "Moss bestellt besondere Stiefel.",
        "Moss zamawia wyjątkowe buty.",
        lang,
      )}
    >
      <Villager who="Moss" x={24} y={90} />
      {step >= 2 && (
        <Pop>
          <Boot x={190} y={106} w={110} />
          <rect
            x={248}
            y={104}
            width={20}
            height={16}
            rx={3}
            fill={SUN}
            stroke={INK}
            strokeWidth={3}
          />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Tag x={150} y={190} w={240} tone="sun">
            {alt("one of a kind", "ein Unikat", "jedyne w swoim rodzaju", lang)}
          </Tag>
          <Villager who="Sam" x={430} y={90} />
        </>
      )}
      {step >= 4 && (
        <>
          <Coin x={436} y={34} size={44} />
          <BigNumber x={510} y={68}>
            12
          </BigNumber>
        </>
      )}
    </DiagramCanvas>
  );
}

export function BothThriveDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The town needs both.",
        "Der Ort braucht beide.",
        "Miasteczko potrzebuje obu.",
        lang,
      )}
    >
      <Pop>
        <Factory x={40} y={50} size={190} />
      </Pop>
      {step >= 2 && (
        <Tag x={30} y={226} w={210} tone="teal">
          {alt("many, low price", "viele, günstig", "dużo, tanio", lang)}
        </Tag>
      )}
      {step >= 3 && (
        <>
          <Villager who="Sam" x={380} y={44} size={120} />
          <Boot x={510} y={100} w={80} />
          <Tag x={370} y={226} w={240} tone="accent">
            {alt("special, made to fit", "besonders, auf Maß", "wyjątkowe, na miarę", lang)}
          </Tag>
        </>
      )}
      {step >= 4 && (
        <Tag x={252} y={14} w={136} tone="sun">
          {alt("both help", "beide helfen", "oba pomagają", lang)}
        </Tag>
      )}
    </DiagramCanvas>
  );
}
