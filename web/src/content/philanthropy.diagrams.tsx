import { CastPerson } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const OBJECTS = import.meta.glob<string>("../kit/objects/*.svg", {
  eager: true,
  import: "default",
  query: "?url",
});
const objectUrl = (name: "bank" | "coin" | "coins" | "coin-gone" | "piggy-bank-gone") =>
  OBJECTS[`../kit/objects/${name}.svg`];
const text = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

const BROWN = "#5E3A24";
const LEAF = "#6FA765";
const LEAF_DARK = "#4F8A4D";
const APPLE = "#D2453A";

/** Flat open book, drawn in a 100 x 100 box. Only this lesson uses it. */
export function BookGlyph({ x, y, size = 100 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 100})`} aria-hidden="true">
      <path
        d="M8 78 L50 86 L92 78 V70 L50 78 L8 70 Z"
        fill={BROWN}
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M8 22 Q28 14 50 24 V78 Q28 68 8 74 Z"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M92 22 Q72 14 50 24 V78 Q72 68 92 74 Z"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M18 38 Q28 33 40 38 M18 52 Q28 47 40 52 M60 38 Q72 33 82 38 M60 52 Q72 47 82 52"
        stroke="var(--color-ink-muted)"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/** Flat swim ring, drawn in a 100 x 100 box. */
export function RingGlyph({ x, y, size = 100 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 100})`} aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="none" stroke="var(--color-ink)" strokeWidth="4" />
      <circle cx="50" cy="50" r="22" fill="none" stroke="var(--color-ink)" strokeWidth="4" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="var(--color-accent)" strokeWidth="22" />
      <circle
        cx="50"
        cy="50"
        r="34"
        fill="none"
        stroke="var(--color-surface)"
        strokeWidth="22"
        strokeDasharray="26.7 26.7"
      />
    </g>
  );
}

/** Flat young pine for the park, drawn in a 100 x 100 box. */
export function ParkGlyph({ x, y, size = 100 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 100})`} aria-hidden="true">
      <rect x="44" y="58" width="12" height="30" rx="3" fill={BROWN} />
      <path
        d="M50 8 L82 62 H18 Z"
        fill={LEAF}
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M50 30 L72 62 H28 Z" fill={LEAF_DARK} opacity="0.5" />
      <rect x="10" y="86" width="80" height="6" rx="3" fill={LEAF_DARK} />
    </g>
  );
}

function Heart({ x, y, size = 70 }: { x: number; y: number; size?: number }) {
  return (
    <Pop x={x} y={y}>
      <g transform={`scale(${size / 100})`} aria-hidden="true">
        <path
          d="M50 90 C10 58 6 34 24 22 C36 14 46 22 50 32 C54 22 64 14 76 22 C94 34 90 58 50 90 Z"
          fill={APPLE}
          stroke="var(--color-ink)"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
    </Pop>
  );
}

function Candy({ x, y, size = 70 }: { x: number; y: number; size?: number }) {
  return (
    <Pop x={x} y={y}>
      <g transform={`scale(${size / 100})`} aria-hidden="true">
        <path
          d="M28 50 L6 34 V66 Z"
          fill="var(--color-sun)"
          stroke="var(--color-ink)"
          strokeWidth="4"
        />
        <path
          d="M72 50 L94 34 V66 Z"
          fill="var(--color-sun)"
          stroke="var(--color-ink)"
          strokeWidth="4"
        />
        <circle
          cx="50"
          cy="50"
          r="26"
          fill="var(--color-accent)"
          stroke="var(--color-ink)"
          strokeWidth="4"
        />
        <path
          d="M36 42 Q50 32 62 42"
          stroke="var(--color-surface)"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </Pop>
  );
}

function Scroll({ x, y, w = 150, h = 96 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <Pop x={x} y={y}>
      <rect
        width={w}
        height={h}
        rx="14"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <path
        d={`M24 30 H${w - 24} M24 52 H${w - 40} M24 74 H${w - 70}`}
        stroke="var(--color-ink-muted)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </Pop>
  );
}

/**
 * The endowment apple tree, drawn in a 100 x 100 box: ground at y 88, roots below it.
 * `apples` is 0 to 4. `stump` shows a cut tree.
 */
export function TreeGlyph({
  x,
  y,
  size = 100,
  apples = 0,
  stump = false,
}: {
  x: number;
  y: number;
  size?: number;
  apples?: number;
  stump?: boolean;
}) {
  const spots = [
    [34, 36],
    [62, 26],
    [68, 48],
    [42, 52],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 100})`} aria-hidden="true">
      <ellipse cx="50" cy="90" rx="46" ry="6" fill="var(--color-meadow)" />
      <path
        d="M50 90 Q36 96 24 98 M50 90 Q64 96 76 98 M50 90 V99"
        stroke={BROWN}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      {stump ? (
        <>
          <rect x="40" y="68" width="20" height="22" rx="3" fill={BROWN} />
          <ellipse
            cx="50"
            cy="68"
            rx="10"
            ry="4"
            fill="var(--color-sun)"
            stroke={BROWN}
            strokeWidth="2"
          />
        </>
      ) : (
        <>
          <rect x="43" y="52" width="14" height="38" rx="3" fill={BROWN} />
          <circle cx="50" cy="36" r="30" fill={LEAF} stroke="var(--color-ink)" strokeWidth="4" />
          <circle cx="36" cy="44" r="14" fill={LEAF_DARK} opacity="0.35" />
          {spots.slice(0, apples).map(([cx, cy]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="6.5"
              fill={APPLE}
              stroke="var(--color-ink)"
              strokeWidth="2"
            />
          ))}
        </>
      )}
    </g>
  );
}

function Lock({ x, y, size = 64 }: { x: number; y: number; size?: number }) {
  return (
    <Pop x={x} y={y}>
      <g transform={`scale(${size / 100})`} aria-hidden="true">
        <path
          d="M30 48 V34 A20 20 0 0 1 70 34 V48"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <rect
          x="20"
          y="44"
          width="60"
          height="44"
          rx="10"
          fill="var(--color-sun)"
          stroke="var(--color-ink)"
          strokeWidth="5"
        />
        <circle cx="50" cy="64" r="6" fill="var(--color-ink)" />
        <rect x="47" y="66" width="6" height="12" rx="3" fill="var(--color-ink)" />
      </g>
    </Pop>
  );
}

function Bulb({ x, y, size = 70 }: { x: number; y: number; size?: number }) {
  return (
    <Pop x={x} y={y}>
      <g transform={`scale(${size / 100})`} aria-hidden="true">
        <path
          d="M50 8 C28 8 16 24 16 40 C16 54 26 60 32 70 H68 C74 60 84 54 84 40 C84 24 72 8 50 8 Z"
          fill="var(--color-sun)"
          stroke="var(--color-ink)"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <rect
          x="34"
          y="72"
          width="32"
          height="16"
          rx="6"
          fill="var(--color-ink-muted)"
          stroke="var(--color-ink)"
          strokeWidth="4"
        />
      </g>
    </Pop>
  );
}

function Img({
  name,
  x,
  y,
  size,
}: {
  name: "bank" | "coin" | "coins" | "coin-gone" | "piggy-bank-gone";
  x: number;
  y: number;
  size: number;
}) {
  return (
    <Pop x={x} y={y}>
      <image href={objectUrl(name)} width={size} height={size} />
    </Pop>
  );
}

export function GrandmaChestDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Grandma's savings", "Omas Erspartes", "Oszczędności babci")}>
      {step >= 1 && <CastPerson who="Mira" mood="happy" x={30} y={110} size={130} />}
      {step >= 1 && <Img name="coins" x={170} y={150} size={96} />}
      {step >= 1 && (
        <Label x={218} y={266}>
          {text(lang, "1,000 coins", "1.000 Münzen", "1000 monet")}
        </Label>
      )}
      {step >= 2 && <BookGlyph x={330} y={36} size={92} />}
      {step >= 2 && <RingGlyph x={470} y={36} size={92} />}
      {step >= 2 && <Arrow from={[275, 175]} to={[345, 140]} width={5} />}
      {step >= 3 && <Arrow from={[330, 238]} to={[610, 238]} width={5} />}
      {step >= 3 && (
        <Label x={470} y={218}>
          {text(lang, "many years", "viele Jahre", "wiele lat")}
        </Label>
      )}
      {step >= 4 && (
        <Bubble x={120} y={14} w={96} h={64} thought tail="bottom-left">
          <text className="bubble-text" x="48" y="44" textAnchor="middle">
            ?
          </text>
        </Bubble>
      )}
    </DiagramCanvas>
  );
}

export function HandoutDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Coins given away", "Münzen verschenkt", "Rozdane monety")}>
      {step === 1 && <Img name="coins" x={50} y={150} size={100} />}
      {step >= 2 && <Img name="coin-gone" x={50} y={150} size={100} />}
      {step >= 1 && <Arrow from={[160, 200]} to={[255, 200]} width={5} />}
      {step >= 1 && <CastPerson who="Pip" mood="happy" x={265} y={100} size={120} />}
      {step >= 1 && <Candy x={400} y={160} size={64} />}
      {step >= 2 && (
        <Bubble x={380} y={20} w={200} h={70} tail="bottom-left">
          <text className="bubble-text" x="100" y="43" textAnchor="middle">
            {text(lang, "two years", "zwei Jahre", "dwa lata")}
          </text>
        </Bubble>
      )}
      {step >= 3 && <Img name="piggy-bank-gone" x={545} y={170} size={80} />}
      {step >= 3 && <CastPerson who="Pim" mood="sad" x={450} y={104} size={110} />}
      {step >= 4 && <Bulb x={290} y={14} size={70} />}
    </DiagramCanvas>
  );
}

export function FoundationDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "A foundation", "Eine Stiftung", "Fundacja")}>
      {step >= 1 && <Img name="bank" x={225} y={50} size={170} />}
      {step >= 1 && (
        <TermChip x={215} y={224} w={190}>
          {text(lang, "foundation", "Stiftung", "fundacja")}
        </TermChip>
      )}
      {step >= 2 && <Img name="coins" x={50} y={140} size={100} />}
      {step >= 2 && <Arrow from={[160, 180]} to={[235, 160]} width={5} />}
      {step >= 3 && <Lock x={284} y={148} size={56} />}
      {step >= 3 && (
        <TermChip x={385} y={70} w={250}>
          {text(lang, "endowment", "Stiftungsvermögen", "kapitał żelazny")}
        </TermChip>
      )}
      {step >= 4 && (
        <Pop x={0} y={0}>
          <image href={objectUrl("coin")} x={480} y={160} width="56" height="56" />
          <circle cx="508" cy="188" r="34" fill="none" stroke={APPLE} strokeWidth="6" />
          <path d="M484 164 L532 212" stroke={APPLE} strokeWidth="6" strokeLinecap="round" />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function AppleTreeDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "The apple tree", "Der Apfelbaum", "Jabłoń")}>
      {step >= 1 && (
        <Pop x={40} y={10}>
          <TreeGlyph x={0} y={0} size={210} apples={step >= 3 ? 4 : 0} />
        </Pop>
      )}
      {step >= 2 && <Img name="coins" x={120} y={214} size={60} />}
      {step >= 2 && <Arrow from={[200, 244]} to={[420, 205]} width={5} />}
      {step >= 2 && <CastPerson who="Moss" mood="happy" x={430} y={96} size={120} />}
      {step >= 3 && (
        <Label x={500} y={78}>
          {text(lang, "40 coins a year", "40 Münzen im Jahr", "40 monet rocznie")}
        </Label>
      )}
      {step >= 4 && (
        <Pop x={330} y={105}>
          <BookGlyph x={0} y={0} size={60} />
          <RingGlyph x={72} y={0} size={60} />
        </Pop>
      )}
      {step >= 4 && <Arrow from={[255, 135]} to={[322, 135]} width={4} head={12} />}
    </DiagramCanvas>
  );
}

export function UsefulYearsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Help every year", "Hilfe jedes Jahr", "Pomoc co roku")}>
      {step >= 1 && (
        <Pop x={0} y={0}>
          <BookGlyph x={40} y={50} size={110} />
        </Pop>
      )}
      {step >= 1 && <CastPerson who="Pim" mood="happy" x={160} y={90} size={110} />}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <RingGlyph x={300} y={50} size={110} />
        </Pop>
      )}
      {step >= 2 && <CastPerson who="Pip" mood="happy" x={420} y={90} size={110} />}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <TreeGlyph x={540} y={30} size={90} apples={4} />
        </Pop>
      )}
      {step >= 3 && (
        <Label x={585} y={150}>
          {text(lang, "next year", "nächstes Jahr", "za rok")}
        </Label>
      )}
      {step >= 4 && <Arrow from={[40, 255]} to={[610, 255]} width={5} />}
      {step >= 4 && (
        <Label x={325} y={240}>
          {text(lang, "many years later", "viele Jahre später", "wiele lat później")}
        </Label>
      )}
    </DiagramCanvas>
  );
}

export function LawDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "Rules for foundations", "Regeln für Stiftungen", "Zasady fundacji")}
    >
      {step >= 1 && <Img name="bank" x={30} y={50} size={160} />}
      {step >= 1 && (
        <Label x={110} y={240}>
          {text(lang, "foundation", "Stiftung", "fundacja")}
        </Label>
      )}
      {step >= 2 && <Scroll x={240} y={70} />}
      {step >= 2 && (
        <Label x={315} y={196}>
          {text(lang, "the law", "das Gesetz", "prawo")}
        </Label>
      )}
      {step >= 3 && <Arrow from={[400, 118]} to={[470, 100]} width={5} />}
      {step >= 3 && <Lock x={480} y={50} size={70} />}
      {step >= 4 && <Heart x={485} y={150} size={80} />}
    </DiagramCanvas>
  );
}
