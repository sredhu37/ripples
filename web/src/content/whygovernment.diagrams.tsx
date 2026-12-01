import type { ReactNode } from "react";
import { CastPerson, Villager } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import coinUrl from "../kit/objects/coin.svg?url";
import { town } from "./whygovernment.logic";
import "./whygovernment.css";

/** Animated diagrams for the Why Government lesson, one per story beat. `step` is how many taps so far. */

const alt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

const INK = "var(--color-ink)";
const INK_MUTED = "var(--color-ink-muted)";
const PAPER = "var(--color-surface)";
const SUNKEN = "var(--color-surface-sunken)";
const TEAL = "var(--color-teal)";
const ACCENT = "var(--color-accent)";
const ACCENT_DARK = "var(--color-accent-shadow)";
const SUN = "var(--color-sun)";
const SUN_TINT = "var(--color-sun-tint)";
const SUN_DARK = "var(--color-sun-shadow)";
const WATER = "var(--color-river)";
const MEADOW = "var(--color-meadow)";

/** The village well. Local size 140 x 120, drawn at `s` times that size. */
export function Well({
  x,
  y,
  s = 1,
  cracked = false,
  muddy = false,
}: {
  x: number;
  y: number;
  s?: number;
  cracked?: boolean;
  muddy?: boolean;
}) {
  return (
    <Pop x={x} y={y}>
      <g transform={`scale(${s})`}>
        <rect x="14" y="36" width="8" height="46" fill={ACCENT_DARK} />
        <rect x="118" y="36" width="8" height="46" fill={ACCENT_DARK} />
        <path
          d="M-4 42 L70 2 L144 42 Z"
          fill={ACCENT}
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <rect x="24" y="62" width="92" height="22" fill={muddy ? SUN_DARK : WATER} />
        <path d="M70 42 V64" stroke={INK} strokeWidth="3" />
        <rect
          x="2"
          y="78"
          width="136"
          height="40"
          rx="12"
          fill={SUNKEN}
          stroke={INK}
          strokeWidth="4"
        />
        <path
          d="M46 80 V116 M94 80 V116 M2 98 H138"
          stroke={INK_MUTED}
          strokeWidth="2"
          opacity="0.5"
        />
        {cracked && (
          <path
            d="M72 78 L62 94 L76 104 L66 118"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>
    </Pop>
  );
}

/** A cart that faces right, or left with `flip`. Local size 84 x 50. */
export function Cart({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <Pop x={x} y={y}>
      <g transform={flip ? "translate(84 0) scale(-1 1)" : undefined}>
        <circle cx="30" cy="8" r="9" fill={SUN_TINT} stroke={INK} strokeWidth="3" />
        <circle cx="46" cy="9" r="8" fill={SUN_TINT} stroke={INK} strokeWidth="3" />
        <rect
          x="6"
          y="12"
          width="62"
          height="24"
          rx="5"
          fill={ACCENT_DARK}
          stroke={INK}
          strokeWidth="3"
        />
        <path d="M68 24 L84 14" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <circle cx="22" cy="38" r="11" fill={INK} />
        <circle cx="52" cy="38" r="11" fill={INK} />
        <circle cx="22" cy="38" r="4" fill={SUNKEN} />
        <circle cx="52" cy="38" r="4" fill={SUNKEN} />
      </g>
    </Pop>
  );
}

/** A road across the picture, from `x` for `w` units. */
export function Road({
  x = 0,
  y,
  w = 640,
  pothole,
}: {
  x?: number;
  y: number;
  w?: number;
  pothole?: number;
}) {
  return (
    <Pop>
      <rect x={x} y={y} width={w} height="54" rx="10" fill={INK_MUTED} />
      <path
        d={`M${x + 16} ${y + 27} H${x + w - 16}`}
        stroke={SUNKEN}
        strokeWidth="4"
        strokeDasharray="26 22"
        strokeLinecap="round"
      />
      {pothole !== undefined && (
        <g>
          <ellipse cx={pothole} cy={y + 30} rx="28" ry="12" fill={INK} />
          <ellipse cx={pothole} cy={y + 33} rx="23" ry="9" fill={INK} />
        </g>
      )}
    </Pop>
  );
}

/** The bump when two carts crash. */
export function Burst({ x, y }: { x: number; y: number }) {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 === 0 ? 30 : 15;
    return `${(x + Math.cos(a) * r).toFixed(1)},${(y + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <Pop>
      <polygon points={pts} fill={SUN} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    </Pop>
  );
}

/** A small road sign. `arrow` draws a right arrow, otherwise a bar. Local size 40 x 52. */
export function Sign({
  x,
  y,
  arrow = false,
  s = 1,
}: {
  x: number;
  y: number;
  arrow?: boolean;
  s?: number;
}) {
  return (
    <Pop x={x} y={y}>
      <g transform={`scale(${s})`}>
        <rect x="17" y="24" width="6" height="28" fill={INK_MUTED} />
        <circle cx="20" cy="20" r="19" fill={arrow ? TEAL : ACCENT} stroke={INK} strokeWidth="3" />
        {arrow ? (
          <path
            d="M8 20 H30 M22 12 L31 20 L22 28"
            fill="none"
            stroke={PAPER}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <rect x="8" y="16" width="24" height="8" rx="3" fill={PAPER} />
        )}
      </g>
    </Pop>
  );
}

/** A hammer. Local size 56 x 56. */
export function Hammer({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect
        x="24"
        y="18"
        width="9"
        height="38"
        rx="3"
        fill={ACCENT_DARK}
        stroke={INK}
        strokeWidth="2"
        transform="rotate(25 28 37)"
      />
      <rect
        x="6"
        y="4"
        width="40"
        height="18"
        rx="4"
        fill={INK_MUTED}
        stroke={INK}
        strokeWidth="3"
      />
    </Pop>
  );
}

/** The shared town pot. Local size 140 x 100. */
export function Pot({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <path
        d="M14 28 C0 60 22 98 70 98 C118 98 140 60 126 28 Z"
        fill={TEAL}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <ellipse cx="70" cy="28" rx="60" ry="14" fill={SUNKEN} stroke={INK} strokeWidth="4" />
      <ellipse cx="70" cy="30" rx="48" ry="9" fill={INK_MUTED} />
      <image x="48" y="14" width="44" height="44" href={coinUrl} aria-hidden="true" />
    </Pop>
  );
}

/** A scroll with lines on it, for rules. Local size 80 x 90. */
export function Scroll({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect x="6" y="4" width="68" height="82" rx="10" fill={PAPER} stroke={INK} strokeWidth="4" />
      <path
        d="M20 26 H60 M20 42 H60 M20 58 H46"
        stroke={INK_MUTED}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </Pop>
  );
}

function Coin({ x, y, size = 30 }: { x: number; y: number; size?: number }) {
  return (
    <Pop>
      <image x={x} y={y} width={size} height={size} href={coinUrl} aria-hidden="true" />
    </Pop>
  );
}

function Ground({ children }: { children?: ReactNode }) {
  return (
    <>
      <rect x="0" y="0" width="640" height="280" fill={MEADOW} opacity="0.55" />
      {children}
    </>
  );
}

function Question({ x, y }: { x: number; y: number }) {
  return (
    <Bubble x={x} y={y} w={70} h={44} thought>
      <text x="35" y="32" textAnchor="middle" className="diagram-name">
        ?
      </text>
    </Bubble>
  );
}

/** Beat 1: one well, three villagers, nobody mends it. */
export function WellDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "One village well. Finn, Bea and Sam each think someone else will mend it. Then the well cracks.",
        "Ein Dorfbrunnen. Finn, Bea und Sam denken, ein anderer repariert ihn. Dann bekommt er einen Riss.",
        "Jedna wiejska studnia. Finn, Bea i Sam myślą, że naprawi ją ktoś inny. Potem studnia pęka.",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && <Well x={24} y={70} s={1.5} cracked={step >= 4} muddy={step >= 4} />}
      {step >= 2 && (
        <>
          <Villager who="Finn" x={240} y={84} size={146} name="Finn" />
          <Villager who="Bea" x={350} y={84} size={146} name="Bea" />
          <Villager who="Sam" x={460} y={84} size={146} name="Sam" />
        </>
      )}
      {step >= 3 && step < 4 && (
        <>
          <Question x={285} y={6} />
          <Question x={395} y={6} />
          <Question x={505} y={6} />
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: one narrow road and two carts. */
export function RoadDiagram({ lang, step }: DiagramProps) {
  const crashed = step >= 3;
  return (
    <DiagramCanvas
      label={alt(
        "One narrow road. Two carts meet in the middle and crash. Other carts get stuck behind them.",
        "Eine schmale Straße. Zwei Karren treffen sich in der Mitte und stoßen zusammen. Andere Karren stecken fest.",
        "Jedna wąska droga. Dwa wozy spotykają się na środku i zderzają się. Inne wozy utknęły za nimi.",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && <Road y={140} />}
      {step >= 1 && <Cart key={crashed ? "l-crash" : "l"} x={crashed ? 232 : 40} y={138} />}
      {step >= 1 && step < 3 && <Arrow from={[40, 112]} to={[130, 112]} width={5} head={13} />}
      {step >= 2 && <Cart key={crashed ? "r-crash" : "r"} x={crashed ? 324 : 516} y={138} flip />}
      {step >= 2 && step < 3 && <Arrow from={[600, 112]} to={[510, 112]} width={5} head={13} />}
      {crashed && <Burst x={320} y={130} />}
      {step >= 4 && (
        <>
          <Cart x={142} y={138} />
          <Cart x={52} y={138} />
          <Cart x={416} y={138} flip />
          <Cart x={506} y={138} flip />
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 3: the broken well and road get a name. */
export function CommonsDiagram({ lang, step }: DiagramProps) {
  const broken = step >= 2;
  return (
    <DiagramCanvas
      label={alt(
        "The well and the road belong to everyone. Nobody looks after them, so they break. This is the tragedy of the commons.",
        "Der Brunnen und die Straße gehören allen. Niemand kümmert sich, also gehen sie kaputt. Das ist die Tragik der Allmende.",
        "Studnia i droga należą do wszystkich. Nikt o nie nie dba, więc się psują. To tragedia wspólnego pastwiska.",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && (
        <Well key={broken ? "w-b" : "w"} x={40} y={86} s={1.2} cracked={broken} muddy={broken} />
      )}
      {step >= 1 && <Road key="road" x={290} y={190} w={350} />}
      {broken && (
        <>
          <Cart x={348} y={188} />
          <Cart x={440} y={188} flip />
          <Burst x={438} y={176} />
        </>
      )}
      {step >= 3 && (
        <TermChip x={110} y={10} w={420}>
          {alt(
            "Tragedy of the commons",
            "Tragik der Allmende",
            "Tragedia wspólnego pastwiska",
            lang,
          )}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: Moss calls a meeting and the villagers choose a council. */
export function CouncilDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Mayor Moss calls everyone to the town square. The villagers choose a council. The council writes a rule: carts keep to the right.",
        "Bürgermeister Moss ruft alle auf den Dorfplatz. Die Dorfbewohner wählen einen Rat. Der Rat schreibt eine Regel: Karren fahren rechts.",
        "Burmistrz Moss zwołuje wszystkich na rynek. Mieszkańcy wybierają radę. Rada zapisuje zasadę: wozy jadą prawą stroną.",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && (
        <>
          <Villager who="Moss" x={10} y={20} size={200} name="Moss" />
          <Villager who="Finn" x={220} y={70} size={150} name="Finn" />
          <Villager who="Bea" x={310} y={70} size={150} name="Bea" />
          <Villager who="Sam" x={400} y={70} size={150} name="Sam" />
        </>
      )}
      {step === 2 && (
        <Bubble x={190} y={8} w={210} h={56}>
          <g transform="translate(24 4) scale(0.38)">
            <rect x="14" y="36" width="8" height="46" fill={ACCENT_DARK} />
            <rect x="118" y="36" width="8" height="46" fill={ACCENT_DARK} />
            <path d="M-4 42 L70 2 L144 42 Z" fill={ACCENT} />
            <rect
              x="2"
              y="78"
              width="136"
              height="40"
              rx="12"
              fill={SUNKEN}
              stroke={INK}
              strokeWidth="6"
            />
          </g>
          <g transform="translate(112 6) scale(0.58)">
            <rect x="6" y="12" width="62" height="24" rx="5" fill={ACCENT_DARK} />
            <circle cx="22" cy="38" r="11" fill={INK} />
            <circle cx="52" cy="38" r="11" fill={INK} />
          </g>
        </Bubble>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <rect
              x="224"
              y="76"
              width="290"
              height="190"
              rx="26"
              fill="none"
              stroke={TEAL}
              strokeWidth="4"
              strokeDasharray="12 10"
            />
          </Pop>
          <TermChip x={254} y={14} w={220}>
            {alt("Council", "Rat", "Rada", lang)}
          </TermChip>
        </>
      )}
      {step >= 4 && <Sign x={548} y={110} arrow s={1.6} />}
    </DiagramCanvas>
  );
}

/** Beat 5: families fill the town pot, the pot pays the mason. */
export function PotDiagram({ lang, step }: DiagramProps) {
  const fixed = step >= 4;
  return (
    <DiagramCanvas
      label={alt(
        "Every family puts coins into the shared town pot. The pot pays a mason who mends the well and the road.",
        "Jede Familie legt Münzen in den gemeinsamen Dorftopf. Der Topf bezahlt einen Maurer, der Brunnen und Straße repariert.",
        "Każda rodzina wrzuca monety do wspólnej kasy miasteczka. Z kasy opłacany jest mularz, który naprawia studnię i drogę.",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && <Pot x={250} y={148} />}
      {step >= 1 && (
        <Label x={320} y={274}>
          {alt("Town pot", "Dorftopf", "Kasa miasteczka", lang)}
        </Label>
      )}
      {step >= 2 && (
        <>
          <CastPerson who="Finn" x={150} y={-6} size={110} />
          <CastPerson who="Bea" x={265} y={-6} size={110} />
          <CastPerson who="Sam" x={380} y={-6} size={110} />
          <Arrow from={[200, 96]} to={[290, 146]} width={4} head={11} color={SUN_DARK} />
          <Arrow from={[320, 96]} to={[320, 140]} width={4} head={11} color={SUN_DARK} />
          <Arrow from={[440, 96]} to={[352, 146]} width={4} head={11} color={SUN_DARK} />
          <Coin x={205} y={100} />
          <Coin x={305} y={104} />
          <Coin x={400} y={100} />
        </>
      )}
      {step >= 3 && (
        <>
          <Well
            key={fixed ? "w-ok" : "w-bad"}
            x={40}
            y={140}
            s={0.8}
            cracked={!fixed}
            muddy={!fixed}
          />
          <Road
            key={fixed ? "r-ok" : "r-bad"}
            x={470}
            y={190}
            w={170}
            pothole={fixed ? undefined : 540}
          />
          <Arrow from={[246, 210]} to={[164, 210]} width={5} head={13} />
          <Arrow from={[394, 210]} to={[464, 210]} width={5} head={13} />
          {!fixed && <Hammer x={180} y={150} />}
        </>
      )}
      {fixed && <Cart x={500} y={168} />}
    </DiagramCanvas>
  );
}

/** Beat 6: what a government is. */
export function GovernmentDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "A government is a group of chosen people. It makes rules, helps settle arguments and looks after public goods like wells and roads.",
        "Eine Regierung sind gewählte Menschen. Sie macht Regeln, hilft bei Streit und sorgt für öffentliche Güter wie Brunnen und Straßen.",
        "Rząd to grupa wybranych ludzi. Ustala zasady, pomaga rozstrzygać spory i dba o dobra publiczne, jak studnie i drogi.",
        lang,
      )}
    >
      <Ground />
      {step >= 1 && (
        <>
          <Villager who="Moss" x={-20} y={64} size={176} name="" />
          <Villager who="Finn" x={65} y={64} size={176} name="" />
          <Villager who="Bea" x={150} y={64} size={176} name="" />
          <Villager who="Sam" x={235} y={64} size={176} name="" />
          <TermChip x={30} y={6} w={300}>
            {alt("Government", "Regierung", "Rząd", lang)}
          </TermChip>
        </>
      )}
      {step >= 2 && (
        <>
          <Scroll x={440} y={14} />
          <Label x={570} y={70}>
            {alt("Rules", "Regeln", "Zasady", lang)}
          </Label>
        </>
      )}
      {step >= 3 && (
        <>
          <Well x={430} y={150} s={0.6} />
          <Road x={524} y={168} w={110} />
          <Label x={535} y={262}>
            {alt("Public goods", "Öffentliche Güter", "Dobra publiczne", lang)}
          </Label>
        </>
      )}
    </DiagramCanvas>
  );
}

/** The toy scene: `level` is the rules slider, 0 to 4. */
export function TownScene({ lang, level }: { lang: Lang; level: number }) {
  const t = town(level);
  const signX = [210, 280, 350, 420, 490, 560];
  const jamCount = level >= 4 ? 5 : 4;
  return (
    <DiagramCanvas
      label={alt(
        "The town with the rules slider at the setting you chose: well, road, carts and signs.",
        "Das Dorf mit der gewählten Regel-Stufe: Brunnen, Straße, Karren und Schilder.",
        "Miasteczko przy wybranym poziomie zasad: studnia, droga, wozy i znaki.",
        lang,
      )}
    >
      <rect x="0" y="0" width="640" height="280" fill={MEADOW} opacity="0.55" />
      <Well x={24} y={52} s={0.95} cracked={t.muddy} muddy={t.muddy} />
      {t.mending && <Hammer x={140} y={56} />}
      <CastPerson who="Moss" x={490} y={-4} size={150} mood={t.crash || t.jam ? "sad" : "happy"} />
      <Road y={190} />
      {Array.from({ length: t.signs }, (_, i) => (
        <Sign key={i} x={signX[i]} y={140} s={0.9} />
      ))}
      {t.crash && (
        <>
          <Cart x={232} y={168} />
          <Cart x={324} y={168} flip />
          <Burst x={320} y={160} />
        </>
      )}
      {!t.crash && !t.jam && (
        <>
          <Cart x={110} y={168} />
          <Cart x={440} y={168} flip />
        </>
      )}
      {t.jam &&
        Array.from({ length: jamCount }, (_, i) => <Cart key={i} x={40 + i * 92} y={168} />)}
    </DiagramCanvas>
  );
}
