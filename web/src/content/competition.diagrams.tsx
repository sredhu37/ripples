import type { ReactNode } from "react";
import { CastPerson } from "../components/cast";
import type { CastName } from "../components/cast";
import { Arrow, DiagramCanvas, Pop } from "../components/diagram";
import type { Mood } from "../components/icons";
import breadUrl from "../kit/objects/bread.svg?url";
import coinUrl from "../kit/objects/coin.svg?url";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";

export function txt(lang: Lang, en: string, de: string, pl: string): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

const INK = "var(--color-ink)";
const SURFACE = "var(--color-surface)";
const ACCENT = "var(--color-accent)";
const TEAL = "var(--color-teal)";

export type Side = "bea" | "luca";

/** Bea's shop is warm red, Luca's is teal. Every picture in this lesson keeps that pairing. */
const SIDE: Record<Side, { who: CastName; color: string }> = {
  bea: { who: "Bea", color: ACCENT },
  luca: { who: "Luca", color: TEAL },
};

export function Loaf({ x, y, w = 60 }: { x: number; y: number; w?: number }) {
  return <image x={x} y={y} width={w} height={(w * 56) / 80} href={breadUrl} aria-hidden="true" />;
}

export function CoinPic({ x, y, size = 26 }: { x: number; y: number; size?: number }) {
  return <image x={x} y={y} width={size} height={size} href={coinUrl} aria-hidden="true" />;
}

/** One shop: striped awning, owner behind a counter, goods on it. 180 wide, about 160 tall. */
export function Shop({
  side,
  x,
  y = 20,
  mood = "happy",
  goods,
  children,
}: {
  side: Side;
  x: number;
  y?: number;
  mood?: Mood;
  goods?: ReactNode;
  children?: ReactNode;
}) {
  const s = SIDE[side];
  return (
    <Pop x={x} y={y}>
      <rect x="6" y="20" width="6" height="104" rx="3" fill={INK} opacity="0.55" />
      <rect x="168" y="20" width="6" height="104" rx="3" fill={INK} opacity="0.55" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={i * 30}
          y="0"
          width="30"
          height="26"
          fill={i % 2 === 0 ? s.color : SURFACE}
          stroke={INK}
          strokeWidth="1.5"
        />
      ))}
      <CastPerson who={s.who} mood={mood} x={14} y={22} size={96} />
      <rect
        x="0"
        y="104"
        width="180"
        height="20"
        rx="8"
        fill="var(--color-sun-shadow)"
        stroke={INK}
        strokeWidth="2"
      />
      {goods}
      <text className="diagram-name" x="90" y="152" textAnchor="middle">
        {s.who}
      </text>
      {children}
    </Pop>
  );
}

/** A small villager: head and body in the colour of the shop they walk to. */
export function Buyer({ x, y, side }: { x: number; y: number; side: Side }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <ellipse cx="0" cy="12" rx="9" ry="11" fill={SIDE[side].color} />
      <circle cx="0" cy="-5" r="7" fill="var(--color-sun)" stroke={INK} strokeWidth="1.5" />
    </g>
  );
}

/** Up to nine buyers in a 3 by 3 grid. */
export function BuyerGroup({
  x,
  y,
  side,
  count,
}: {
  x: number;
  y: number;
  side: Side;
  count: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: count }, (_, i) => (
        <Buyer key={i} x={(i % 3) * 32} y={Math.floor(i / 3) * 44} side={side} />
      ))}
    </g>
  );
}

/** The pill that names a new word. Uses kit colours. */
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

export function Caption({
  x,
  y,
  w,
  children,
}: {
  x: number;
  y: number;
  w: number;
  children: ReactNode;
}) {
  return (
    <Pop x={x} y={y}>
      <rect width={w} height="36" rx="12" fill={SURFACE} stroke={INK} strokeWidth="2" />
      <text x={w / 2} y="25" textAnchor="middle" className="diagram-name" style={{ fontSize: 17 }}>
        {children}
      </text>
    </Pop>
  );
}

export function SoleBakerDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Bea is the only baker",
        "Bea ist die einzige Bäckerin",
        "Bea jest jedyną piekarką",
      )}
    >
      <Shop side="bea" x={60} goods={step >= 2 ? <Loaf x={108} y={64} w={56} /> : undefined} />
      {step >= 2 && (
        <Caption x={50} y={216} w={200}>
          {txt(lang, "Plain, cold bread", "Einfaches, kaltes Brot", "Zwykły, zimny chleb")}
        </Caption>
      )}
      {step >= 3 && (
        <>
          <Pop x={390} y={70}>
            <CastPerson who="Pip" size={100} />
            <text className="diagram-name" x="50" y="130" textAnchor="middle">
              Pip
            </text>
          </Pop>
          <Pop x={490} y={70}>
            <CastPerson who="Sam" size={100} />
            <text className="diagram-name" x="50" y="130" textAnchor="middle">
              Sam
            </text>
          </Pop>
          <Arrow from={[380, 130]} to={[270, 130]} color="var(--color-ink)" />
          <Caption x={380} y={216} w={200}>
            {txt(lang, "Only one bakery", "Nur eine Bäckerei", "Tylko jedna piekarnia")}
          </Caption>
        </>
      )}
    </DiagramCanvas>
  );
}

export function NewBakerArrivesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Luca opens a second bakery",
        "Luca eröffnet eine zweite Bäckerei",
        "Luca otwiera drugą piekarnię",
      )}
    >
      <Shop side="bea" x={20} goods={<Loaf x={108} y={64} w={56} />} />
      {step >= 1 && (
        <Shop side="luca" x={440} goods={step >= 2 ? <Loaf x={108} y={64} w={56} /> : undefined} />
      )}
      {step >= 2 && (
        <Caption x={420} y={216} w={220}>
          {txt(lang, "Warm sesame rolls", "Warme Sesambrötchen", "Ciepłe bułki sezamowe")}
        </Caption>
      )}
      {step >= 3 && (
        <Term x={210} y={100} w={220}>
          {txt(lang, "competitor", "Konkurrent", "konkurent")}
        </Term>
      )}
    </DiagramCanvas>
  );
}

export function CustomersSwitchDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(lang, "Buyers walk to Luca", "Kunden gehen zu Luca", "Klienci idą do Luci")}
    >
      <Shop
        side="bea"
        x={20}
        mood={step >= 3 ? "sad" : "happy"}
        goods={
          <>
            <Loaf x={106} y={64} w={56} />
            {step >= 3 && <Loaf x={64} y={64} w={40} />}
          </>
        }
      />
      <Shop side="luca" x={440} goods={<Loaf x={108} y={64} w={56} />} />
      {step >= 1 && (
        <>
          <Pop x={235} y={90}>
            <CastPerson who="Pip" size={90} />
          </Pop>
          <Pop x={315} y={90}>
            <CastPerson who="Sam" size={90} />
          </Pop>
        </>
      )}
      {step >= 2 && <Arrow from={[300, 215]} to={[420, 215]} color={TEAL} />}
      {step >= 3 && (
        <Caption x={20} y={216} w={200}>
          {txt(lang, "Loaves unsold", "Brote bleiben liegen", "Niesprzedany chleb")}
        </Caption>
      )}
    </DiagramCanvas>
  );
}

export function BeaImprovesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Bea bakes a better bread",
        "Bea backt ein besseres Brot",
        "Bea piecze lepszy chleb",
      )}
    >
      <Shop
        side="bea"
        x={30}
        mood="think"
        goods={step >= 2 ? <Loaf x={108} y={64} w={56} /> : undefined}
      />
      {step >= 2 && (
        <Caption x={20} y={216} w={200}>
          {txt(lang, "Honey and raisins", "Honig und Rosinen", "Miód i rodzynki")}
        </Caption>
      )}
      {step >= 3 && (
        <Pop x={270} y={70}>
          <ellipse
            cx="90"
            cy="100"
            rx="90"
            ry="16"
            fill="var(--color-sun-tint)"
            stroke={INK}
            strokeWidth="2"
          />
          <Loaf x={20} y={54} w={44} />
          <Loaf x={68} y={54} w={44} />
          <Loaf x={116} y={54} w={44} />
          <text
            className="diagram-name"
            x="90"
            y="146"
            textAnchor="middle"
            style={{ fontSize: 18 }}
          >
            {txt(lang, "Free samples", "Gratis-Proben", "Darmowa próbka")}
          </text>
        </Pop>
      )}
      {step >= 4 && (
        <Term x={440} y={80} w={190}>
          {txt(lang, "competition", "Wettbewerb", "konkurencja")}
        </Term>
      )}
    </DiagramCanvas>
  );
}

export function BothBakeriesBusyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Both bakeries are busy",
        "Beide Bäckereien haben zu tun",
        "Obie piekarnie mają klientów",
      )}
    >
      <Shop side="bea" x={20} goods={<Loaf x={108} y={64} w={56} />} />
      <Shop side="luca" x={440} goods={<Loaf x={108} y={64} w={56} />} />
      {step >= 1 && (
        <Pop x={0} y={0}>
          <BuyerGroup x={235} y={100} side="bea" count={3} />
          <BuyerGroup x={340} y={100} side="luca" count={3} />
        </Pop>
      )}
      {step >= 2 && (
        <>
          <Caption x={20} y={216} w={200}>
            {txt(lang, "Honey bread", "Honigbrot", "Chleb miodowy")}
          </Caption>
          <Caption x={420} y={216} w={220}>
            {txt(lang, "Sesame rolls", "Sesambrötchen", "Bułki sezamowe")}
          </Caption>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop x={80} y={0}>
            <CoinPic x={0} y={0} size={34} />
            <CoinPic x={34} y={0} size={34} />
          </Pop>
          <Pop x={500} y={0}>
            <CoinPic x={0} y={0} size={34} />
            <CoinPic x={34} y={0} size={34} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

function Card({ x, title, children }: { x: number; title: string; children: ReactNode }) {
  return (
    <Pop x={x} y={40}>
      <rect width="190" height="190" rx="20" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      {children}
      <text className="diagram-name" x="95" y="168" textAnchor="middle" style={{ fontSize: 19 }}>
        {title}
      </text>
    </Pop>
  );
}

export function CompetitionBenefitsAllDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Competition helps the whole town",
        "Wettbewerb hilft dem ganzen Ort",
        "Konkurencja pomaga całemu miastu",
      )}
    >
      {step >= 1 && (
        <Card x={10} title={txt(lang, "Better bread", "Besseres Brot", "Lepszy chleb")}>
          <Loaf x={55} y={22} w={80} />
          <CastPerson who="Bea" size={70} x={10} y={72} />
          <CastPerson who="Luca" size={70} x={110} y={72} />
        </Card>
      )}
      {step >= 2 && (
        <Card x={225} title={txt(lang, "Fair prices", "Faire Preise", "Uczciwe ceny")}>
          <CoinPic x={65} y={40} size={60} />
          <CoinPic x={30} y={92} size={50} />
          <CoinPic x={110} y={92} size={50} />
        </Card>
      )}
      {step >= 3 && (
        <Card x={440} title={txt(lang, "A happy town", "Ein froher Ort", "Zadowolone miasto")}>
          <CastPerson who="Pip" size={80} x={10} y={50} />
          <CastPerson who="Sam" size={80} x={100} y={50} />
        </Card>
      )}
    </DiagramCanvas>
  );
}
