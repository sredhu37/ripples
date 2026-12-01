import { CastPerson } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import { NoSign } from "../components/icons";
import type { DiagramProps } from "../lesson/types";
import bankUrl from "../kit/objects/bank.svg";
import coinUrl from "../kit/objects/coin.svg";
import "./bailouts.css";

/** Animated diagrams for the Bailouts lesson, one per story beat. `step` is how many taps so far. */

const INK = "var(--color-ink)";
const ACCENT = "var(--color-accent)";
const BANK_COLOR = "var(--color-sun)";
const SHOP_COLOR = "var(--color-teal)";

export const FLOOR = 238;

const alt = (en: string, de: string, pl: string, lang: DiagramProps["lang"]) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

/** The builder in the story. Each language gets a name that fits it. */
const builderName = (lang: DiagramProps["lang"]) =>
  lang === "pl" ? "Antoni" : lang === "de" ? "Felix" : "Karan";

export function Coin({ x, y, size = 44 }: { x: number; y: number; size?: number }) {
  return <image href={coinUrl} x={x} y={y} width={size} height={size} aria-hidden="true" />;
}

/** The kit bank. `size` is the width, the picture is a little wider than tall. */
export function Bank({ x, y, size = 140 }: { x: number; y: number; size?: number }) {
  return (
    <image href={bankUrl} x={x} y={y} width={size} height={(size * 6) / 7} aria-hidden="true" />
  );
}

/** A small shop with a striped roof. Sits in a 100 x 90 box. */
export function Shop({ x, y, size = 100 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 100})`} aria-hidden="true">
      <rect
        x="10"
        y="30"
        width="80"
        height="58"
        rx="8"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="4"
      />
      <path
        d="M2 34 L14 6 H86 L98 34 Z"
        fill={SHOP_COLOR}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M38 8 L34 34 M62 8 L66 34" stroke="var(--color-surface)" strokeWidth="6" />
      <rect
        x="22"
        y="48"
        width="26"
        height="22"
        rx="4"
        fill="var(--color-teal-tint)"
        stroke={INK}
        strokeWidth="3"
      />
      <rect
        x="58"
        y="48"
        width="20"
        height="40"
        rx="4"
        fill="var(--color-sun)"
        stroke={INK}
        strokeWidth="3"
      />
    </g>
  );
}

/** A tall building. `crooked` means it is leaning and cracked. */
export function Tower({
  x,
  y,
  size = 130,
  crooked = false,
}: {
  x: number;
  y: number;
  size?: number;
  crooked?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 130})`} aria-hidden="true">
      <g
        className="bo-tower"
        style={{
          transform: crooked ? "rotate(-10deg)" : "none",
          transformOrigin: "40px 130px",
        }}
      >
        <rect
          x="10"
          y="44"
          width="60"
          height="86"
          rx="6"
          fill="var(--color-surface-sunken)"
          stroke={INK}
          strokeWidth="4"
        />
        <path
          d="M2 48 L40 4 L78 48 Z"
          fill={ACCENT}
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="30" r="7" fill={BANK_COLOR} stroke={INK} strokeWidth="3" />
        {[60, 84, 108].map((wy) => (
          <g key={wy}>
            <rect
              x="20"
              y={wy}
              width="14"
              height="14"
              rx="3"
              fill="var(--color-river)"
              stroke={INK}
              strokeWidth="3"
            />
            <rect
              x="46"
              y={wy}
              width="14"
              height="14"
              rx="3"
              fill="var(--color-river)"
              stroke={INK}
              strokeWidth="3"
            />
          </g>
        ))}
        {crooked && (
          <path
            d="M40 48 L32 68 L46 82 L34 102 L44 130"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}
      </g>
    </g>
  );
}

/** The town box: a wooden chest with a coin slot. Sits in a 90 x 70 box. */
export function TownBox({ x, y, size = 90 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 90})`} aria-hidden="true">
      <rect
        x="4"
        y="26"
        width="82"
        height="42"
        rx="8"
        fill="var(--color-accent-shadow)"
        stroke={INK}
        strokeWidth="4"
      />
      <path
        d="M4 32 Q4 6 45 6 Q86 6 86 32 Z"
        fill={ACCENT}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="30" y="14" width="30" height="6" rx="3" fill={INK} />
      <rect
        x="37"
        y="30"
        width="16"
        height="18"
        rx="4"
        fill={BANK_COLOR}
        stroke={INK}
        strokeWidth="3"
      />
    </g>
  );
}

/** The buffer wall: a short thick wall with a coin on it. Its base is on the floor. */
export function Wall({ x, h = 112 }: { x: number; h?: number }) {
  return (
    <g className="bo-wall" aria-hidden="true">
      <rect
        x={x}
        y={FLOOR - h}
        width="22"
        height={h}
        rx="6"
        fill="var(--color-accent-shadow)"
        stroke={INK}
        strokeWidth="4"
      />
      <Coin x={x - 11} y={FLOOR - h / 2 - 22} size={44} />
    </g>
  );
}

/** One domino standing on the floor with its left edge at x, or lying flat when `down`. */
export function Domino({
  x,
  w = 34,
  h = 80,
  down = false,
  color,
  delay = 0,
}: {
  x: number;
  w?: number;
  h?: number;
  down?: boolean;
  color: string;
  delay?: number;
}) {
  return (
    <g
      className={down ? "bo-domino bo-fallen" : "bo-domino"}
      style={{
        transform: down ? "rotate(80deg)" : "none",
        transformOrigin: `${x + w}px ${FLOOR}px`,
        transition: `transform 0.35s ease ${delay}s`,
      }}
    >
      <rect
        x={x}
        y={FLOOR - h}
        width={w}
        height={h}
        rx="7"
        fill={color}
        stroke={INK}
        strokeWidth="4"
      />
      <path d={`M${x + 4} ${FLOOR - h / 2} H${x + w - 4}`} stroke={INK} strokeWidth="3" />
      <circle cx={x + w / 2} cy={FLOOR - h * 0.75} r="3.5" fill={INK} />
      <circle cx={x + w / 2} cy={FLOOR - h * 0.25} r="3.5" fill={INK} />
    </g>
  );
}

/** A row of `count` dominoes. The first `fallen` lie down, one after the other. The first `banks` are bank coloured. */
export function Row({
  count,
  fallen,
  banks,
  from = 20,
  gap = 74,
  w = 34,
  h = 80,
}: {
  count: number;
  fallen: number;
  banks: number;
  from?: number;
  gap?: number;
  w?: number;
  h?: number;
}) {
  return (
    <>
      <rect
        x={from - 10}
        y={FLOOR}
        width={(count - 1) * gap + w + 20}
        height="8"
        rx="4"
        fill="var(--color-choice-shadow)"
      />
      {Array.from({ length: count }, (_, i) => (
        <Domino
          key={i}
          x={from + i * gap}
          w={w}
          h={h}
          down={i < fallen}
          color={i < banks ? BANK_COLOR : SHOP_COLOR}
          delay={i * 0.12}
        />
      ))}
    </>
  );
}

function Builder({
  lang,
  x,
  y,
  sad,
}: {
  lang: DiagramProps["lang"];
  x: number;
  y: number;
  sad?: boolean;
}) {
  return (
    <Pop x={x} y={y}>
      <CastPerson who="Leo" size={112} mood={sad ? "sad" : "think"} />
      <text className="diagram-name" x="56" y="134" textAnchor="middle">
        {builderName(lang)}
      </text>
    </Pop>
  );
}

/** Beat 1: a row of dominoes, one push, all fall. */
export function DominoRowDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "A row of dominoes. The first one falls and knocks over all the others.",
        "Eine Reihe Dominosteine. Der erste fällt und stößt alle anderen um.",
        "Rząd kostek domina. Pierwsza upada i przewraca wszystkie pozostałe.",
        lang,
      )}
    >
      <Row
        count={8}
        fallen={step >= 3 ? 8 : step >= 2 ? 1 : 0}
        banks={0}
        from={30}
        gap={72}
        w={38}
        h={110}
      />
      {step >= 2 && <Arrow from={[24, 90]} to={[84, 130]} color={ACCENT} width={8} head={20} />}
    </DiagramCanvas>
  );
}

/** Beat 2: a big bank and two small ones, Bea's coins, shops and workers. */
export function BigBankDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Ripple Town has one big bank and two small ones. Bea keeps coins in the big bank. The banks lend coins to shops.",
        "Ripple Town hat eine große und zwei kleine Banken. Bea bewahrt Münzen in der großen auf. Die Banken leihen Läden Münzen.",
        "Ripple Town ma jeden duży bank i dwa małe. Bea trzyma monety w dużym. Banki pożyczają monety sklepom.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <Bank x={190} y={36} size={150} />
          </Pop>
          <Pop>
            <Bank x={346} y={96} size={76} />
          </Pop>
          <Pop>
            <Bank x={424} y={96} size={76} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop x={4} y={46}>
            <CastPerson who="Bea" size={124} />
          </Pop>
          <Arrow from={[128, 128]} to={[186, 128]} color={INK} />
          <Pop>
            <Coin x={132} y={72} size={40} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[506, 132]} to={[540, 132]} color={INK} />
          <Pop>
            <Shop x={542} y={64} size={92} />
          </Pop>
        </>
      )}
      {step >= 4 && <Row count={8} fallen={0} banks={3} from={20} gap={74} h={50} />}
    </DiagramCanvas>
  );
}

/** Beat 3: the builder cannot pay, the bank fails and the dominoes fall. */
export function BankFailsDiagram({ lang, step }: DiagramProps) {
  const fallen = step >= 6 ? 8 : step >= 5 ? 3 : step >= 4 ? 1 : 0;
  return (
    <DiagramCanvas
      label={alt(
        "The bank lends coins to a builder. The tower does not work out, the bank fails and its domino falls, then the shop dominoes.",
        "Die Bank leiht einem Bauherrn Münzen. Der Turm gelingt nicht, die Bank scheitert und ihr Stein fällt, dann die Laden-Steine.",
        "Bank pożycza monety budowniczemu. Wieża się nie udaje, bank upada i jego kostka się przewraca, potem kostki sklepów.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Builder lang={lang} x={6} y={34} sad={step >= 3} />
          <Pop>
            <Tower x={150} y={22} size={136} crooked={step >= 3} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop>
            <Bank x={420} y={34} size={130} />
          </Pop>
          <Arrow from={[416, 90]} to={[300, 90]} color={INK} />
          <Pop>
            <Coin x={340} y={34} size={40} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <Pop>
          <NoSign x={296} y={60} size={64} />
        </Pop>
      )}
      {step >= 3 && <Row count={8} fallen={fallen} banks={3} from={20} gap={74} h={50} />}
    </DiagramCanvas>
  );
}

/** Beat 4: Moss pays from the town box. This is a bailout. */
export function BailoutDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Mayor Moss gives coins from the town box to the bank. This is a bailout. The box is filled with taxes.",
        "Bürgermeister Moss gibt der Bank Münzen aus der Stadtkasse. Das ist eine Rettung. Die Kasse füllt sich mit Steuern.",
        "Burmistrz Moss daje bankowi monety ze wspólnej kasy. To jest ratunek. Kasę wypełniają podatki.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop x={0} y={30}>
            <CastPerson who="Moss" size={120} />
          </Pop>
          <Pop>
            <TownBox x={122} y={98} size={80} />
          </Pop>
          <Arrow from={[208, 130]} to={[250, 130]} color={INK} />
          <Pop>
            <Coin x={212} y={78} size={36} />
          </Pop>
          <Pop>
            <Bank x={256} y={40} size={130} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <TermChip x={392} y={24} w={244}>
          {alt("Bailout", "Bankenrettung", "Ratowanie banku", lang)}
        </TermChip>
      )}
      {step >= 3 && <Row count={8} fallen={0} banks={3} from={20} gap={74} h={50} />}
      {step >= 4 && (
        <>
          <Pop>
            <Coin x={140} y={50} size={30} />
            <Coin x={168} y={66} size={30} />
          </Pop>
          <Pop x={122} y={6}>
            <rect
              width="100"
              height="34"
              rx="17"
              fill="var(--color-sun-tint)"
              stroke={INK}
              strokeWidth="3"
            />
            <text className="diagram-name" x="50" y="25" textAnchor="middle">
              {alt("Taxes", "Steuern", "Podatki", lang)}
            </text>
          </Pop>
        </>
      )}
      {step >= 5 && (
        <>
          <Pop x={420} y={84}>
            <CastPerson who="Finn" size={100} mood="happy" />
          </Pop>
          <Pop x={520} y={84}>
            <CastPerson who="Sam" size={100} mood="sad" />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: the bank may take bigger risks because Moss might help. */
export function MoralHazardDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The bank thinks Moss may help again, so it could take bigger risks.",
        "Die Bank denkt, Moss hilft vielleicht wieder, und könnte größere Risiken eingehen.",
        "Bank myśli, że Moss może znów pomóc, więc mógłby ryzykować więcej.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <Bank x={40} y={72} size={150} />
          </Pop>
          <Bubble x={200} y={8} w={172} h={104} thought tail="bottom-left">
            <CastPerson who="Moss" x={8} y={2} size={100} />
            <Coin x={112} y={30} size={44} />
          </Bubble>
        </>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[200, 190]} to={[388, 190]} color={ACCENT} />
          <Pop>
            <Tower x={410} y={36} size={160} crooked />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <TermChip x={300} y={214} w={250}>
          {alt("Moral hazard", "Leichtsinn", "Pokusa ryzyka", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 6: the buffer is a pile of the bank's own coins and works like a wall. */
export function BufferDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The bank keeps a pile of its own coins, a buffer. The buffer works like a wall and stops the falling dominoes.",
        "Die Bank behält einen Haufen eigener Münzen, einen Puffer. Der Puffer wirkt wie eine Wand und stoppt die fallenden Steine.",
        "Bank trzyma stos własnych monet, czyli bufor. Bufor działa jak ściana i zatrzymuje spadające kostki.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop x={4} y={28}>
            <CastPerson who="Moss" size={124} />
          </Pop>
          <Pop>
            <Bank x={150} y={30} size={140} />
          </Pop>
          <Pop>
            <Coin x={300} y={122} size={40} />
            <Coin x={300} y={92} size={40} />
            <Coin x={338} y={122} size={40} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <TermChip x={410} y={30} w={200}>
          {alt("Buffer", "Puffer", "Bufor", lang)}
        </TermChip>
      )}
      {step >= 1 && (
        <Row count={8} fallen={step >= 3 ? 3 : 0} banks={3} from={20} gap={74} h={50} />
      )}
      {step >= 3 && (
        <Pop>
          <Wall x={250} h={80} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 7: if a bank still fails, its owners lose their coins first (bail-in). */
export function BailInDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "A bank fails. Its owners lose their coins first. This is a bail-in.",
        "Eine Bank scheitert. Ihre Besitzer verlieren zuerst ihre Münzen. Das ist ein Bail-in.",
        "Bank upada. Najpierw tracą monety jego właściciele. To jest bail-in.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <Bank x={250} y={44} size={170} />
          </Pop>
          <Pop>
            <NoSign x={298} y={74} size={74} />
          </Pop>
          <Pop x={0} y={40}>
            <CastPerson who="Clara" size={130} />
            <text className="diagram-name" x="70" y="164" textAnchor="middle">
              {alt("Owners", "Besitzer", "Właściciele", lang)}
            </text>
          </Pop>
          <Pop x={96} y={40}>
            <CastPerson who="Luca" size={130} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <TermChip x={444} y={30} w={180}>
          Bail-in
        </TermChip>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[216, 124]} to={[262, 124]} color={ACCENT} />
          <Pop>
            <Coin x={212} y={68} size={40} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}
