import { CastPerson } from "../components/cast";
import type { CastName } from "../components/cast";
import { Arrow, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";

const OBJECTS = import.meta.glob<string>("../kit/objects/*.svg", {
  eager: true,
  import: "default",
  query: "?url",
});
const coinUrl = OBJECTS["../kit/objects/coin.svg"];

const text = (lang: Lang, en: string, de: string, pl: string) => ({ en, de, pl })[lang];

/** Story names per language (writing-lessons rule 4). */
export function names(lang: Lang) {
  return {
    king: text(lang, "Arjun", "Felix", "Jan"),
    heir: text(lang, "Karan", "Leon", "Antoni"),
    queen: text(lang, "Kriti", "Lena", "Maja"),
  };
}

const SKIN = "#d8a077";

/** A flat crown. (x, y) is the top left corner, `s` scales the 56 wide drawing. */
export function Crown({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M2 34 L6 6 L18 20 L28 2 L38 20 L50 6 L54 34 Z"
        fill="var(--color-sun)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="2" y="30" width="52" height="9" rx="4" fill="var(--color-sun-shadow)" />
      <circle cx="28" cy="20" r="4" fill="var(--color-accent)" />
    </g>
  );
}

/** A king, queen or heir drawn in the kit style. About 90 wide and 130 tall. */
export function Ruler({
  x,
  y,
  mood = "happy",
  robe = "var(--color-accent)",
  size = 1,
}: {
  x: number;
  y: number;
  mood?: "happy" | "sad";
  robe?: string;
  size?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path
        d="M6 130 Q6 72 45 70 Q84 72 84 130 Z"
        fill={robe}
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M45 72 L45 130" stroke="var(--color-sun)" strokeWidth="9" />
      <circle cx="45" cy="46" r="25" fill={SKIN} stroke="var(--color-ink)" strokeWidth="4" />
      <circle cx="36" cy="44" r="3.5" fill="var(--color-ink)" />
      <circle cx="54" cy="44" r="3.5" fill="var(--color-ink)" />
      <path
        d={mood === "happy" ? "M35 55 Q45 64 55 55" : "M35 60 Q45 51 55 60"}
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <Crown x={20} y={-8} s={0.9} />
    </g>
  );
}

export function Castle({ x, y }: { x: number; y: number }) {
  const stone = "var(--color-stone-locked)";
  const line = { stroke: "var(--color-ink)", strokeWidth: 4, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="30" width="38" height="100" fill={stone} {...line} />
      <rect x="112" y="30" width="38" height="100" fill={stone} {...line} />
      <rect x="28" y="50" width="94" height="80" fill={stone} {...line} />
      <path d="M0 30 L19 4 L38 30 Z" fill="var(--color-accent)" {...line} />
      <path d="M112 30 L131 4 L150 30 Z" fill="var(--color-accent)" {...line} />
      <path d="M62 130 V98 Q75 80 88 98 V130 Z" fill="var(--color-ink)" />
      <rect x="12" y="62" width="12" height="18" rx="6" fill="var(--color-ink)" />
      <rect x="126" y="62" width="12" height="18" rx="6" fill="var(--color-ink)" />
      <path d="M75 50 V22" stroke="var(--color-ink)" strokeWidth="4" strokeLinecap="round" />
      <path d="M75 22 L98 30 L75 38 Z" fill="var(--color-sun)" {...line} />
    </g>
  );
}

/** A pond with a pale island in it. */
function Island({ cx, cy, rx }: { cx: number; cy: number; rx: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 6} rx={rx + 44} ry="62" fill="var(--color-river-light)" />
      <ellipse cx={cx} cy={cy + 8} rx={rx} ry="44" fill="var(--color-meadow)" />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry="44"
        fill="var(--color-teal-tint)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
    </g>
  );
}

/** A patch of ground under a figure. */
function Ground({ cx, cy, rx = 70 }: { cx: number; cy: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry="12" fill="var(--color-ink)" opacity="0.1" />;
}

/** A road across the picture. Cracked roads show zigzag lines and a hole. */
export function Road({ x, y, w, cracked }: { x: number; y: number; w: number; cracked?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height="44"
        rx="10"
        fill="var(--color-ink-muted)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <path
        d={`M14 22 H${w - 14}`}
        stroke="var(--color-sun)"
        strokeWidth="5"
        strokeDasharray="22 16"
        strokeLinecap="round"
      />
      {cracked && (
        <g
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={`M${w * 0.2} 4 L${w * 0.24} 18 L${w * 0.18} 28 L${w * 0.23} 40`} />
          <path d={`M${w * 0.55} 4 L${w * 0.5} 16 L${w * 0.58} 26 L${w * 0.52} 40`} />
          <path d={`M${w * 0.82} 4 L${w * 0.86} 20 L${w * 0.8} 40`} />
          <ellipse cx={w * 0.38} cy="24" rx="14" ry="9" fill="var(--color-ink)" />
        </g>
      )}
    </g>
  );
}

/** Coins in rows of four. */
export function CoinGrid({
  x,
  y,
  count,
  size = 40,
}: {
  x: number;
  y: number;
  count: number;
  size?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: count }, (_, i) => (
        <image
          key={i}
          href={coinUrl}
          x={(i % 4) * (size + 6)}
          y={Math.floor(i / 4) * (size + 6)}
          width={size}
          height={size}
        />
      ))}
    </g>
  );
}

/** A ballot box with a slot. `crossed` draws a big cross over it. */
export function BallotBox({ x, y, crossed }: { x: number; y: number; crossed?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="0"
        y="22"
        width="76"
        height="58"
        rx="8"
        fill="var(--color-teal-tint)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <rect x="18" y="34" width="40" height="8" rx="4" fill="var(--color-ink)" />
      <rect
        x="26"
        y="0"
        width="26"
        height="30"
        rx="3"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      {crossed && (
        <path
          d="M-6 -4 L82 86 M82 -4 L-6 86"
          stroke="var(--color-accent)"
          strokeWidth="9"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

/** The book of written rules. */
export function RuleBook({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="70"
        height="84"
        rx="8"
        fill="var(--color-teal)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <rect x="10" y="0" width="8" height="84" fill="var(--color-teal-shadow)" />
      <path
        d="M28 28 H58 M28 44 H54 M28 60 H58"
        stroke="var(--color-surface)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Three council members from the Ripple Town cast. */
export function Council({
  x,
  y,
  size = 150,
  mood = "happy",
}: {
  x: number;
  y: number;
  size?: number;
  mood?: "happy" | "think";
}) {
  const who: CastName[] = ["Moss", "Clara", "Maya"];
  return (
    <g transform={`translate(${x} ${y})`}>
      {who.map((w, i) => (
        <CastPerson key={w} who={w} x={i * (size * 0.55)} y={0} size={size} mood={mood} />
      ))}
    </g>
  );
}

export function Ball({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="18" fill="var(--color-accent)" stroke="var(--color-ink)" strokeWidth="4" />
      <path d="M-16 -4 Q0 6 16 -4" fill="none" stroke="var(--color-surface)" strokeWidth="4" />
    </g>
  );
}

/** A scroll with lines, for a law. */
function Scroll({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="62"
        height="74"
        rx="8"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <path
        d="M14 22 H48 M14 38 H44 M14 54 H48"
        stroke="var(--color-ink-muted)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  );
}

export function CastleDiagram({ lang, step }: DiagramProps) {
  const n = names(lang);
  return (
    <DiagramCanvas label={text(lang, "Castle Island", "Schlossinsel", "Wyspa Zamkowa")}>
      {step >= 1 && (
        <Pop>
          <Island cx={175} cy={212} rx={125} />
          <Castle x={100} y={72} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={385} y={88}>
          <Ground cx={45} cy={130} />
          <Ruler x={0} y={0} />
          <text className="diagram-name" x="45" y="165" textAnchor="middle">
            {n.king}
          </text>
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Pop x={520} y={92}>
            <Ground cx={45} cy={130} />
            <Ruler x={0} y={0} robe="var(--color-teal)" />
          </Pop>
          <Arrow from={[516, 170]} to={[478, 170]} />
          <Label x={565} y={250}>
            {text(lang, "his mother", "seine Mutter", "jego mama")}
          </Label>
        </>
      )}
      {step >= 4 && (
        <TermChip x={185} y={8} w={270}>
          {text(lang, "monarchy", "Monarchie", "monarchia")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function AbsoluteDiagram({ lang, step }: DiagramProps) {
  const n = names(lang);
  return (
    <DiagramCanvas
      label={text(lang, "One ruler decides", "Ein Herrscher entscheidet", "Jeden władca decyduje")}
    >
      {step >= 1 && (
        <Pop x={50} y={80}>
          <Ruler x={0} y={0} size={1.2} />
          <text className="diagram-name" x="54" y="190" textAnchor="middle">
            {n.king}
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[170, 170]} to={[250, 195]} />
          <Pop>
            <Road x={260} y={178} w={360} />
            <CoinGrid x={380} y={92} count={3} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <TermChip x={165} y={8} w={310}>
          {text(lang, "absolute monarchy", "Absolute Monarchie", "monarchia absolutna")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function HeirDiagram({ lang, step }: DiagramProps) {
  const n = names(lang);
  return (
    <DiagramCanvas
      label={text(lang, "A careless ruler", "Ein sorgloser Herrscher", "Beztroski władca")}
    >
      {step >= 1 && (
        <Pop x={40} y={80}>
          <Ruler x={0} y={0} size={1.1} robe="var(--color-teal)" />
          <text className="diagram-name" x="50" y="175" textAnchor="middle">
            {n.heir}
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={185} y={200}>
          <Ball x={0} y={0} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop>
          <Road x={240} y={190} w={380} cracked />
          <CoinGrid x={260} y={60} count={8} size={36} />
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={490} y={50}>
          <BallotBox x={0} y={0} crossed />
          <text className="diagram-name" x="38" y="124" textAnchor="middle">
            {text(lang, "no vote", "keine Wahl", "brak wyboru")}
          </text>
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function CouncilDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "The islanders choose a council",
        "Die Insel wählt einen Rat",
        "Wyspa wybiera radę",
      )}
    >
      {step >= 1 && (
        <Pop x={0} y={70}>
          <CastPerson who="Pip" x={0} y={0} size={150} mood="think" />
          <CastPerson who="Mira" x={70} y={0} size={150} mood="think" />
          <CastPerson who="Luca" x={140} y={0} size={150} mood="think" />
        </Pop>
      )}
      {step === 1 && (
        <Pop x={440} y={50}>
          <path
            d="M64 6 L128 118 H0 Z"
            fill="var(--color-sun)"
            stroke="var(--color-ink)"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <text
            x="64"
            y="102"
            textAnchor="middle"
            style={{ fontSize: 64, fontWeight: 800, fill: "var(--color-ink)" }}
          >
            !
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[232, 150]} to={[276, 150]} />
          <Pop>
            <BallotBox x={284} y={110} />
          </Pop>
          <Arrow from={[372, 150]} to={[412, 150]} />
          <Pop x={420} y={70}>
            <Council x={0} y={0} size={150} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <RuleBook x={284} y={12} />
          </Pop>
          <TermChip x={200} y={222} w={240}>
            {text(lang, "constitution", "Verfassung", "konstytucja")}
          </TermChip>
        </>
      )}
      {step >= 4 && (
        <>
          <Pop x={400} y={14}>
            <Crown x={0} y={0} s={0.9} />
          </Pop>
          <Arrow from={[396, 44]} to={[364, 50]} head={12} />
        </>
      )}
    </DiagramCanvas>
  );
}

export function QueenDiagram({ lang, step }: DiagramProps) {
  const n = names(lang);
  return (
    <DiagramCanvas label={text(lang, "Queen and council", "Königin und Rat", "Królowa i rada")}>
      {step >= 1 && (
        <Pop x={30} y={85}>
          <Ruler x={0} y={0} size={1.1} />
          <text className="diagram-name" x="50" y="175" textAnchor="middle">
            {n.queen}
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <Pop>
          <CastPerson who="Pip" x={150} y={78} size={150} mood="happy" />
          <path
            d="M156 236 H234"
            stroke="var(--color-accent)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle
            cx="195"
            cy="236"
            r="9"
            fill="var(--color-sun)"
            stroke="var(--color-ink)"
            strokeWidth="3"
          />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Pop x={262} y={78}>
            <Council x={0} y={0} size={150} />
          </Pop>
          <Pop>
            <Scroll x={555} y={125} />
          </Pop>
          <Arrow from={[546, 160]} to={[500, 160]} />
        </>
      )}
      {step >= 4 && (
        <TermChip x={110} y={8} w={420}>
          {text(
            lang,
            "constitutional monarchy",
            "konstitutionelle Monarchie",
            "monarchia konstytucyjna",
          )}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

function Panel({ x, tone }: { x: number; tone: "sun" | "teal" }) {
  return (
    <rect
      x={x}
      y="44"
      width="290"
      height="224"
      rx="22"
      fill={`var(--color-${tone}-tint)`}
      stroke="var(--color-ink)"
      strokeWidth="4"
    />
  );
}

export function CompareDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Two kinds of monarchy",
        "Zwei Arten von Monarchie",
        "Dwa rodzaje monarchii",
      )}
    >
      {step >= 1 && (
        <Pop>
          <Panel x={20} tone="sun" />
          <Ruler x={125} y={98} size={0.85} />
          <text className="diagram-name" x="165" y="74" textAnchor="middle">
            {text(lang, "One ruler decides", "Ein Herrscher entscheidet", "Jeden władca decyduje")}
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <Pop>
          <Panel x={330} tone="teal" />
          <Council x={380} y={74} size={125} />
          <text className="diagram-name" x="475" y="76" textAnchor="middle">
            {text(lang, "Council decides", "Der Rat entscheidet", "Rada decyduje")}
          </text>
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <Road x={55} y={216} w={220} cracked />
          </Pop>
          <Pop>
            <Road x={365} y={216} w={220} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}
