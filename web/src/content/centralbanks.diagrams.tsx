import type { ReactNode } from "react";
import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import bankUrl from "../kit/objects/bank.svg?url";
import breadUrl from "../kit/objects/bread.svg?url";
import coinGoneUrl from "../kit/objects/coin-gone.svg?url";
import coinUrl from "../kit/objects/coin.svg?url";
import shoeUrl from "../kit/objects/shoe.svg?url";

/** Animated diagrams for the Central banks lesson, one per story beat. `step` is how many taps so far. */

const INK = "var(--color-ink)";
const PAPER = "var(--color-surface)";
const TEAL = "var(--color-teal)";
const RED = "var(--color-accent)";
const RED_TINT = "var(--color-accent-tint)";
const SUN = "var(--color-sun)";

const alt = (en: string, de: string, pl: string, lang: DiagramProps["lang"]) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

interface PicProps {
  x?: number;
  y?: number;
  size?: number;
}

/* ---------- Pictures for this lesson (flat, kit tokens) ---------- */

/** Story money from the kit. */
export function Coin({ x = 0, y = 0, size = 48 }: PicProps) {
  return <image href={coinUrl} x={x} y={y} width={size} height={size} aria-hidden="true" />;
}

/** A coin spot that is empty now. */
export function CoinGone({ x = 0, y = 0, size = 48 }: PicProps) {
  return <image href={coinGoneUrl} x={x} y={y} width={size} height={size} aria-hidden="true" />;
}

export function Bread({ x = 0, y = 0, size = 56 }: PicProps) {
  return <image href={breadUrl} x={x} y={y} width={size} height={size} aria-hidden="true" />;
}

export function Shoe({ x = 0, y = 0, size = 56 }: PicProps) {
  return <image href={shoeUrl} x={x} y={y} width={size} height={size} aria-hidden="true" />;
}

/** A normal bank from the kit. */
export function Bank({ x = 0, y = 0, size = 120 }: PicProps) {
  return <image href={bankUrl} x={x} y={y} width={size} height={size} aria-hidden="true" />;
}

/** The central bank: the kit bank, bigger, with a sun-yellow star badge. */
export function CentralBank({ x = 0, y = 0, size = 150 }: PicProps) {
  const r = size * 0.1;
  return (
    <g>
      <Bank x={x} y={y} size={size} />
      <g transform={`translate(${x + size * 0.86} ${y + size * 0.3})`}>
        <circle r={r} fill={SUN} stroke={INK} strokeWidth="3" />
        <path
          d="M0 -8 L2.4 -2.6 L8 -2.2 L3.8 1.6 L5 7.4 L0 4.4 L-5 7.4 L-3.8 1.6 L-8 -2.2 L-2.4 -2.6 Z"
          fill={INK}
          transform={`scale(${r / 11})`}
        />
      </g>
    </g>
  );
}

/** A flat shield with a tick: the central bank is protected from pressure. */
export function Shield({ x = 0, y = 0, size = 70 }: PicProps) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 6 L88 20 V50 C88 74 70 88 50 96 C30 88 12 74 12 50 V20 Z"
        fill={TEAL}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M30 52 L45 67 L72 36"
        fill="none"
        stroke={PAPER}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Red circle with a bar, drawn on top of something to say no. */
export function No({ x = 0, y = 0, size = 90 }: PicProps) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="40" fill="none" stroke={RED} strokeWidth="10" />
      <path d="M22 22 L78 78" stroke={RED} strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}

/** A tick badge: this is fine. */
export function Tick({ x = 0, y = 0, size = 34 }: PicProps) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill={TEAL} stroke={INK} strokeWidth="6" />
      <path
        d="M26 52 L43 68 L75 34"
        fill="none"
        stroke={PAPER}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A house: good collateral. */
export function House({ x = 0, y = 0, size = 80 }: PicProps) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <rect x="16" y="46" width="68" height="44" fill={SUN} stroke={INK} strokeWidth="5" />
      <path
        d="M8 50 L50 14 L92 50 Z"
        fill={RED}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="42" y="62" width="16" height="28" rx="3" fill={PAPER} stroke={INK} strokeWidth="4" />
      <rect x="22" y="56" width="14" height="14" rx="2" fill={PAPER} stroke={INK} strokeWidth="3" />
      <rect x="64" y="56" width="14" height="14" rx="2" fill={PAPER} stroke={INK} strokeWidth="3" />
    </svg>
  );
}

/** A child's drawing on paper: it is worth nothing as collateral. */
export function Drawing({ x = 0, y = 0, size = 80 }: PicProps) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <rect
        x="14"
        y="12"
        width="72"
        height="76"
        rx="6"
        fill={PAPER}
        stroke={INK}
        strokeWidth="5"
        transform="rotate(-4 50 50)"
      />
      <path
        d="M28 64 C36 30 46 80 56 46 C62 28 70 62 76 40"
        fill="none"
        stroke={RED}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="34" cy="30" r="6" fill={SUN} stroke={INK} strokeWidth="3" />
    </svg>
  );
}

/** A wrapped present: the mayor's gift. */
function Gift({ x = 0, y = 0, size = 60 }: PicProps) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <rect x="14" y="40" width="72" height="50" rx="5" fill={RED} stroke={INK} strokeWidth="5" />
      <rect
        x="8"
        y="28"
        width="84"
        height="18"
        rx="5"
        fill={RED_TINT}
        stroke={INK}
        strokeWidth="5"
      />
      <path d="M50 28 V90" stroke={INK} strokeWidth="8" />
      <path
        d="M50 28 C34 4 18 12 28 24 C34 30 46 28 50 28 C54 28 66 30 72 24 C82 12 66 4 50 28 Z"
        fill={SUN}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** An order paper with lines on it: what a government may not hand to the central bank. */
function Order({ x = 0, y = 0, size = 60 }: PicProps) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <rect x="18" y="8" width="64" height="84" rx="7" fill={PAPER} stroke={INK} strokeWidth="5" />
      <path
        d="M30 30 H70 M30 48 H70 M30 66 H54"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A round rate dial with a needle in the middle zone. */
export function RateDial({ x = 0, y = 0, size = 110 }: PicProps) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="52" r="42" fill={PAPER} stroke={INK} strokeWidth="5" />
      <path
        d="M16 52 A34 34 0 0 1 36 21"
        fill="none"
        stroke={RED}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M40 18 A34 34 0 0 1 60 18"
        fill="none"
        stroke={TEAL}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M64 21 A34 34 0 0 1 84 52"
        fill="none"
        stroke="var(--color-river)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M50 52 L54 26" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <circle cx="50" cy="52" r="8" fill={SUN} stroke={INK} strokeWidth="4" />
    </svg>
  );
}

/** A price tag with bread on it and a number. `up` adds a red arrow. */
export function PriceTag({
  x = 0,
  y = 0,
  value,
  up,
}: {
  x?: number;
  y?: number;
  value?: ReactNode;
  up?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="170"
        height="120"
        rx="22"
        fill={up ? RED_TINT : PAPER}
        stroke={up ? RED : INK}
        strokeWidth="5"
      />
      <Bread x={12} y={16} size={72} />
      <Coin x={118} y={64} size={40} />
      {value !== undefined && (
        <text
          x={110}
          y={50}
          textAnchor="middle"
          fontFamily="var(--font-heading)"
          fontSize="38"
          fontWeight="800"
          fill={INK}
        >
          {value}
        </text>
      )}
      {up && (
        <path
          d={
            value === undefined
              ? "M112 36 V86 M92 56 L112 32 L132 56"
              : "M96 100 V76 M86 86 L96 74 L106 86"
          }
          fill="none"
          stroke={RED}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

/** A speech bubble in kit colours. Children are placed from (0, 0). */
export function Speech({
  x,
  y,
  w,
  h,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  children: ReactNode;
}) {
  return (
    <Pop x={x} y={y}>
      <rect width={w} height={h} rx="26" fill={PAPER} stroke={INK} strokeWidth="4" />
      <path
        d={`M16 ${h - 2} L-8 ${h + 22} L40 ${h - 2}`}
        fill={PAPER}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="14" y={h - 5} width="28" height="8" fill={PAPER} />
      {children}
    </Pop>
  );
}

/** A bold label under a picture. */
function Label({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <Pop x={x} y={y}>
      <text className="diagram-name" textAnchor="middle">
        {children}
      </text>
    </Pop>
  );
}

/* ---------- Story diagrams ---------- */

/** Beat 1: Bea uses a bank, and the banks use the central bank. */
export function BankForBanksDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Bea brings coins to a bank. The bank brings coins to the central bank, the bank for banks.",
        "Bea bringt Münzen zu einer Bank. Die Bank bringt Münzen zur Zentralbank, der Bank für Banken.",
        "Bea niesie monety do banku. Bank niesie monety do banku centralnego, czyli banku dla banków.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <CastPerson who="Bea" x={0} y={80} size={170} />
          </Pop>
          <Pop>
            <Coin x={150} y={118} size={44} />
          </Pop>
          <Arrow from={[140, 190]} to={[236, 190]} color={TEAL} />
          <Pop>
            <Bank x={240} y={100} size={120} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop>
            <Coin x={380} y={118} size={44} />
          </Pop>
          <Arrow from={[366, 190]} to={[452, 190]} color={TEAL} />
          <Pop>
            <CentralBank x={456} y={64} size={170} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <TermChip x={400} y={6} w={230}>
          {alt("Central bank", "Zentralbank", "Bank centralny", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: prices grow only a little each year. */
export function SteadyPricesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "A loaf of bread costs 100 coins. A year later it costs 102 coins. The central bank watches over this.",
        "Ein Brot kostet 100 Münzen. Ein Jahr später kostet es 102 Münzen. Die Zentralbank wacht darüber.",
        "Chleb kosztuje 100 monet. Rok później kosztuje 102 monety. Bank centralny tego pilnuje.",
        lang,
      )}
    >
      {step >= 1 && (
        <Pop>
          <PriceTag x={20} y={70} value="100" />
        </Pop>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[200, 130]} to={[268, 130]} color={TEAL} />
          <Label x={234} y={164}>
            {alt("1 year", "1 Jahr", "1 rok", lang)}
          </Label>
          <Pop>
            <PriceTag x={276} y={70} value="102" />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <CentralBank x={470} y={50} size={150} />
          </Pop>
          <TermChip x={470} y={206} w={150}>
            {alt("2 in 100", "2 von 100", "2 na 100", lang)}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 3: the mayor wants coins printed before the vote, and the central bank says no. */
export function PressureDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Mayor Moss asks to print many coins for gifts before the vote. Prices would rise. The independent central bank says no.",
        "Bürgermeister Moss will vor der Wahl viele Münzen für Geschenke drucken. Die Preise würden steigen. Die unabhängige Zentralbank sagt nein.",
        "Burmistrz Moss chce przed wyborami wydrukować dużo monet na prezenty. Ceny by wzrosły. Niezależny bank centralny mówi nie.",
        lang,
      )}
    >
      {step >= 1 && (
        <Pop>
          <CastPerson who="Moss" x={-4} y={80} size={180} mood={step >= 4 ? "sad" : "happy"} />
        </Pop>
      )}
      {step >= 2 && (
        <Speech x={150} y={14} w={200} h={92}>
          <Coin x={14} y={20} size={52} />
          <Coin x={64} y={20} size={52} />
          <Gift x={128} y={14} size={60} />
        </Speech>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <Coin x={168} y={182} size={46} />
            <Coin x={214} y={196} size={46} />
            <Coin x={260} y={182} size={46} />
          </Pop>
          <Pop>
            <PriceTag x={330} y={130} up />
          </Pop>
        </>
      )}
      {step >= 4 && (
        <>
          <Pop>
            <CentralBank x={510} y={90} size={120} />
            <Shield x={560} y={170} size={60} />
          </Pop>
          <Pop>
            <No x={186} y={150} size={120} />
          </Pop>
          <TermChip x={380} y={12} w={240}>
            {alt("Independent", "Unabhängig", "Niezależny", lang)}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: no orders from the government, no loans to the government. */
export function RulesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The central bank takes no orders from the government and lends it no coins.",
        "Die Zentralbank nimmt keine Befehle von der Regierung an und leiht ihr keine Münzen.",
        "Bank centralny nie przyjmuje poleceń od rządu i nie pożycza mu monet.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <CentralBank x={20} y={70} size={160} />
          </Pop>
          <Pop>
            <CastPerson who="Moss" x={470} y={80} size={180} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[480, 100]} to={[200, 100]} color={INK} />
          <Pop>
            <Order x={300} y={40} size={60} />
            <No x={290} y={30} size={80} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[200, 220]} to={[480, 220]} color={TEAL} />
          <Pop>
            <Coin x={318} y={158} size={44} />
            <No x={298} y={146} size={84} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: a rumor makes everybody run to the bank. */
export function PanicDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Pim hears a rumor that the bank has no coins. Many people rush to the bank. The bank has no coins left to give.",
        "Pim hört ein Gerücht, dass die Bank keine Münzen hat. Viele Leute rennen zur Bank. Die Bank hat keine Münzen mehr.",
        "Pim słyszy plotkę, że bank nie ma monet. Wielu ludzi biegnie do banku. W banku brakuje monet.",
        lang,
      )}
    >
      <Pop>
        <Bank x={14} y={70} size={180} />
      </Pop>
      {step >= 1 && (
        <>
          <Pop>
            <CastPerson who="Pim" x={480} y={90} size={170} mood="think" />
          </Pop>
          <Speech x={400} y={10} w={200} h={84}>
            <Coin x={30} y={16} size={50} />
            <No x={108} y={10} size={62} />
          </Speech>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop>
            <CastPerson who="Finn" x={340} y={110} size={140} mood="sad" />
            <CastPerson who="Bea" x={250} y={110} size={140} mood="sad" />
          </Pop>
          <Arrow from={[330, 262]} to={[210, 262]} color={RED} />
        </>
      )}
      {step >= 3 && (
        <Pop>
          <CoinGone x={196} y={130} size={46} />
          <CoinGone x={196} y={180} size={46} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 6: the emergency loan against collateral. */
export function WindowDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The central bank lends coins to a bank in trouble. In return it keeps a valuable house safe as collateral. A drawing would not do.",
        "Die Zentralbank leiht einer Bank in Not Münzen. Dafür hält sie ein wertvolles Haus als Pfand sicher. Eine Zeichnung würde nicht reichen.",
        "Bank centralny pożycza monety bankowi w kłopocie. W zamian trzyma w bezpiecznym miejscu cenny dom jako zastaw. Rysunek by nie wystarczył.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <CentralBank x={10} y={70} size={140} />
          </Pop>
          <Pop>
            <Bank x={500} y={80} size={130} />
          </Pop>
          <Arrow from={[160, 120]} to={[490, 120]} color={TEAL} />
          <Pop>
            <Coin x={300} y={64} size={46} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[490, 200]} to={[160, 200]} color={INK} />
          <Pop>
            <House x={236} y={136} size={70} />
          </Pop>
          <TermChip x={200} y={222} w={190}>
            {alt("Collateral", "Pfand", "Zastaw", lang)}
          </TermChip>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <Tick x={296} y={134} size={34} />
          </Pop>
          <Pop>
            <Drawing x={376} y={132} size={72} />
            <No x={414} y={128} size={40} />
          </Pop>
        </>
      )}
      {step >= 4 && (
        <TermChip x={160} y={6} w={320}>
          {alt("Last-resort lender", "Letzte Instanz", "Ostatnia instancja", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 7: three tools, three jobs. */
export function RecapDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Three jobs of the central bank: the rate dial steers prices, independence stops printing for votes, the emergency loan stops a panic.",
        "Drei Aufgaben der Zentralbank: Der Zinsregler steuert die Preise, Unabhängigkeit stoppt das Drucken für Stimmen, der Notkredit stoppt die Panik.",
        "Trzy zadania banku centralnego: pokrętło stóp steruje cenami, niezależność zatrzymuje druk dla głosów, pożyczka awaryjna zatrzymuje panikę.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <RateDial x={60} y={50} size={130} />
          </Pop>
          <Label x={125} y={228}>
            {alt("Rate dial", "Zinsregler", "Pokrętło stóp", lang)}
          </Label>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop>
            <Shield x={255} y={50} size={130} />
          </Pop>
          <Label x={320} y={228}>
            {alt("Independent", "Unabhängig", "Niezależny", lang)}
          </Label>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <House x={440} y={56} size={100} />
            <Coin x={520} y={100} size={60} />
          </Pop>
          <Label x={515} y={228}>
            {alt("Emergency loan", "Notkredit", "Pożyczka", lang)}
          </Label>
        </>
      )}
    </DiagramCanvas>
  );
}
