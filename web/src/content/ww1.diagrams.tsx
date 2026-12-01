import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const txt = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  lang === "en" ? en : lang === "de" ? de : pl;

const stroke = {
  stroke: "var(--color-ink)",
  strokeWidth: 3,
  strokeLinejoin: "round",
} as const;

/** Neutral stand-ins for countries: no real flags, no real borders. */
const BODY = [
  "var(--color-river)",
  "var(--color-sun)",
  "var(--color-accent-tint)",
  "var(--color-river-light)",
  "var(--color-sun-tint)",
  "var(--color-teal-tint)",
];
const FLAG = [
  "var(--color-accent)",
  "var(--color-teal)",
  "var(--color-sun-shadow)",
  "var(--color-sea)",
  "var(--color-accent-shadow)",
  "var(--color-amber)",
];

export const BLOCK_W = 58;
export const BLOCK_H = 86;

/**
 * A block that stands for one country. `x` is its centre, `y` the ground.
 * It tips to the right around its bottom right corner when `tilt` is above 0.
 * `tilt` is a CSS transform, so the toy can animate it.
 */
export function Block({
  x,
  y,
  index,
  tilt = 0,
  worried = false,
  delay = 0,
}: {
  x: number;
  y: number;
  index: number;
  tilt?: number;
  worried?: boolean;
  delay?: number;
}) {
  const half = BLOCK_W / 2;
  const left = -BLOCK_W;
  return (
    <g transform={`translate(${x + half} ${y})`}>
      <g
        style={{
          transform: `rotate(${tilt}deg)`,
          transition: "transform 0.45s ease-in",
          transitionDelay: `${delay}ms`,
        }}
        className="ww1-block"
      >
        <path
          d={`M${left + 8} ${-BLOCK_H} L${left + 8} ${-BLOCK_H - 30}`}
          fill="none"
          {...stroke}
          strokeLinecap="round"
        />
        <path
          d={`M${left + 8} ${-BLOCK_H - 30} L${left + 34} ${-BLOCK_H - 22} L${left + 8} ${-BLOCK_H - 14} Z`}
          fill={FLAG[index % FLAG.length]}
          {...stroke}
          strokeWidth={2.5}
        />
        <rect
          x={left}
          y={-BLOCK_H}
          width={BLOCK_W}
          height={BLOCK_H}
          rx="10"
          fill={BODY[index % BODY.length]}
          {...stroke}
        />
        <circle cx={left + 18} cy={-BLOCK_H + 30} r="4" fill="var(--color-ink)" />
        <circle cx={left + 40} cy={-BLOCK_H + 30} r="4" fill="var(--color-ink)" />
        {worried ? (
          <ellipse cx={-half} cy={-BLOCK_H + 54} rx="6" ry="7" fill="var(--color-ink)" />
        ) : (
          <path
            d={`M${-half - 10} ${-BLOCK_H + 48} Q${-half} ${-BLOCK_H + 60} ${-half + 10} ${-BLOCK_H + 48}`}
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
      </g>
    </g>
  );
}

/** A spark that marks a crisis. About 40 wide, centred on x, y. */
export function Spark({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <Pop x={x} y={y}>
      <g transform={`scale(${size})`}>
        <polygon
          points="0,-22 6,-8 21,-11 11,1 20,14 5,10 0,24 -6,10 -20,14 -11,1 -21,-11 -6,-8"
          fill="var(--color-sun)"
          {...stroke}
        />
      </g>
    </Pop>
  );
}

/** A rope between two blocks. It draws itself. */
function Rope({ from, to }: { from: number; to: number }) {
  const x1 = BLOCK_X[from] + BLOCK_W / 2;
  const x2 = BLOCK_X[to] - BLOCK_W / 2;
  return (
    <path
      className="arrow-line"
      d={`M${x1} ${ROPE_Y} Q${(x1 + x2) / 2} ${ROPE_Y + 14} ${x2} ${ROPE_Y}`}
      pathLength={1}
      fill="none"
      stroke="var(--color-accent-shadow)"
      strokeWidth="5"
      strokeLinecap="round"
    />
  );
}

function SpeechDots({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="52" height="38" rx="14" fill="var(--color-surface)" {...stroke} />
      <circle cx="16" cy="19" r="3.5" fill="var(--color-ink)" />
      <circle cx="26" cy="19" r="3.5" fill="var(--color-ink)" />
      <circle cx="36" cy="19" r="3.5" fill="var(--color-ink)" />
    </g>
  );
}

/** A round talk table with two speech bubbles. About 150 wide, 110 high. */
export function TalkTable({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="62" y="90" width="26" height="28" fill="var(--color-accent-shadow)" {...stroke} />
      <ellipse cx="75" cy="118" rx="30" ry="5" fill="var(--color-accent-shadow)" {...stroke} />
      <ellipse cx="75" cy="94" rx="68" ry="14" fill="var(--color-accent-shadow)" {...stroke} />
      <rect x="8" y="84" width="134" height="10" fill="var(--color-accent-shadow)" />
      <ellipse cx="75" cy="84" rx="68" ry="14" fill="var(--color-amber)" {...stroke} />
      <SpeechDots x={6} y={12} />
      <SpeechDots x={92} y={12} />
    </g>
  );
}

function Shield({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <path
        d="M-16 -18 L16 -18 L16 2 Q16 16 0 24 Q-16 16 -16 2 Z"
        fill="var(--color-teal-tint)"
        {...stroke}
      />
      <path
        d="M-7 2 L-2 8 L8 -6"
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Pop>
  );
}

function Domino({ x, tilt, delay }: { x: number; tilt: number; delay: number }) {
  return (
    <g transform={`translate(${x + 17} ${BASE})`}>
      <g
        style={{
          transform: `rotate(${tilt}deg)`,
          transition: "transform 0.4s ease-in",
          transitionDelay: `${delay}ms`,
        }}
      >
        <rect
          x="-34"
          y="-84"
          width="34"
          height="84"
          rx="6"
          fill="var(--color-surface)"
          {...stroke}
        />
        <path d="M-34 -42 L0 -42" {...stroke} />
        <circle cx="-17" cy="-63" r="4" fill="var(--color-ink)" />
        <circle cx="-17" cy="-21" r="4" fill="var(--color-ink)" />
      </g>
    </g>
  );
}

/** A soft ground line, so the blocks stand on something without a hard-edged band. */
export function Ground({ y = 216 }: { y?: number }) {
  return (
    <path
      d={`M16 ${y} L624 ${y}`}
      stroke="var(--color-choice-border)"
      strokeWidth="8"
      strokeLinecap="round"
    />
  );
}

/** Block centres, shared by the story diagrams and the toy. */
export const BLOCK_X = [90, 205, 320, 435, 550];
export const BASE = 212;
const ROPE_Y = BASE - 22;

export function DominoEffectDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A child pushes the first of five dominoes and they fall one after another.",
        "Ein Kind schubst den ersten von fünf Dominosteinen an, und sie fallen nacheinander um.",
        "Dziecko popycha pierwsze z pięciu klocków domina i przewracają się jeden po drugim.",
      )}
    >
      <Ground />
      {step < 4 && (
        <>
          <CastPerson who="Pip" x={10} y={100} size={130} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Domino
              key={i}
              x={170 + i * 82}
              tilt={step >= 2 ? 70 : 0}
              delay={step >= 2 ? i * 120 : 0}
            />
          ))}
        </>
      )}
      {step === 1 && (
        <Pop x={140} y={110}>
          <Arrow from={[0, 40]} to={[26, 40]} color="var(--color-accent)" width={7} />
        </Pop>
      )}
      {step === 3 && (
        <TermChip x={170} y={224} w={300}>
          {txt(lang, "domino effect", "Dominoeffekt", "efekt domina")}
        </TermChip>
      )}
      {step >= 4 && BLOCK_X.map((x, i) => <Block key={i} x={x} y={BASE} index={i} />)}
      {step >= 4 && [0, 1, 2, 3].map((i) => <Rope key={i} from={i} to={i + 1} />)}
    </DiagramCanvas>
  );
}

export function AlliancePromiseDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Five country blocks tied together with ropes. Allies help each other.",
        "Fünf Länderklötze, mit Seilen verbunden. Verbündete helfen einander.",
        "Pięć klocków-państw połączonych linami. Sojusznicy sobie pomagają.",
      )}
    >
      <Ground />
      {BLOCK_X.map((x, i) => (
        <Block key={i} x={x} y={BASE} index={i} worried={step === 2 && i === 1} />
      ))}
      <Rope from={0} to={1} />
      {step >= 1 && step < 4 && (
        <TermChip x={170} y={224} w={300}>
          {txt(lang, "alliance", "Bündnis", "sojusz")}
        </TermChip>
      )}
      {step === 2 && <Spark x={BLOCK_X[1] - 21} y={62} />}
      {step === 2 && (
        <Pop x={0} y={0}>
          <Arrow
            from={[BLOCK_X[0] + 34, 150]}
            to={[BLOCK_X[1] - 38, 150]}
            color="var(--color-teal)"
            width={7}
          />
        </Pop>
      )}
      {step === 3 && <Shield x={(BLOCK_X[0] + BLOCK_X[1]) / 2} y={ROPE_Y + 30} />}
      {step >= 4 && [1, 2, 3].map((i) => <Rope key={i} from={i} to={i + 1} />)}
      {step >= 4 && <Spark x={BLOCK_X[0] - 21} y={62} />}
      {step >= 4 &&
        [0, 1, 2, 3].map((i) => (
          <Pop key={i} x={(BLOCK_X[i] + BLOCK_X[i + 1]) / 2 - 28} y={44}>
            <Arrow from={[0, 0]} to={[56, 0]} color="var(--color-accent)" width={6} head={14} />
          </Pop>
        ))}
    </DiagramCanvas>
  );
}

/** A flat train: an engine and two wagons. About 330 wide, 44 high. */
function Train({ x, y }: { x: number; y: number }) {
  const wheel = (cx: number) => <circle key={cx} cx={cx} cy="36" r="7" fill="var(--color-ink)" />;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="-8" width="14" height="14" fill="var(--color-ink-subtle)" {...stroke} />
      <rect x="0" y="4" width="100" height="26" rx="6" fill="var(--color-teal)" {...stroke} />
      <rect x="62" y="-10" width="38" height="18" rx="4" fill="var(--color-teal)" {...stroke} />
      <rect
        x="116"
        y="4"
        width="92"
        height="26"
        rx="6"
        fill="var(--color-accent-shadow)"
        {...stroke}
      />
      <rect
        x="224"
        y="4"
        width="92"
        height="26"
        rx="6"
        fill="var(--color-accent-shadow)"
        {...stroke}
      />
      <path d="M100 17 L116 17 M208 17 L224 17" {...stroke} />
      {[18, 80, 140, 190, 248, 298].map(wheel)}
    </g>
  );
}

export function CrisisDiagram({ lang, step }: DiagramProps) {
  const tilts = step >= 4 ? [40, 40, 40, 40, 40] : step >= 3 ? [40, 30, 20, 8, 0] : [0, 0, 0, 0, 0];
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A crisis starts in Sarajevo and pulls more country blocks with it.",
        "Eine Krise beginnt in Sarajevo und zieht weitere Länderklötze mit.",
        "Kryzys zaczyna się w Sarajewie i wciąga kolejne klocki-państwa.",
      )}
    >
      <Ground />
      {BLOCK_X.map((x, i) => (
        <Block
          key={i}
          x={x}
          y={BASE}
          index={i}
          tilt={tilts[i]}
          worried={step >= 4 || tilts[i] > 0 || (step >= 1 && i === 0)}
        />
      ))}
      {step >= 1 && <Spark x={BLOCK_X[0] - 21} y={62} />}
      {step === 1 && (
        <Label x={BLOCK_X[0]} y={248}>
          Sarajevo
        </Label>
      )}
      {step === 2 && (
        <>
          <Pop x={0} y={0}>
            <Train x={130} y={228} />
          </Pop>
          <TermChip x={340} y={12} w={290}>
            {txt(lang, "mobilization", "Mobilmachung", "mobilizacja")}
          </TermChip>
        </>
      )}
      {step === 3 &&
        [0, 1, 2, 3].map((i) => (
          <Pop key={i} x={(BLOCK_X[i] + BLOCK_X[i + 1]) / 2 - 28} y={44}>
            <Arrow from={[0, 0]} to={[56, 0]} color="var(--color-accent)" width={6} head={14} />
          </Pop>
        ))}
      {step >= 4 &&
        [1, 2, 3, 4].map((i) => (
          <Spark key={i} x={BLOCK_X[i] + 20} y={62 + (i % 2) * 12} size={0.75} />
        ))}
    </DiagramCanvas>
  );
}

function YearDisc({ x, n }: { x: number; n: number }) {
  return (
    <Pop x={x} y={50}>
      <circle cx="40" cy="40" r="38" fill="var(--color-sun)" {...stroke} />
      <text
        x="40"
        y="54"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="40"
        fontWeight="700"
        fill="var(--color-ink)"
      >
        {n}
      </text>
    </Pop>
  );
}

export function ArmisticeDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Four years pass. A broken bridge. A paper that stops the fighting. People talk.",
        "Vier Jahre vergehen. Eine kaputte Brücke. Ein Papier stoppt die Kämpfe. Menschen reden.",
        "Mijają cztery lata. Zniszczony most. Dokument zatrzymuje walki. Ludzie rozmawiają.",
      )}
    >
      <Ground />
      {step === 1 && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <YearDisc key={i} x={90 + i * 120} n={i + 1} />
          ))}
          <Label x={320} y={190}>
            {txt(lang, "4 years", "4 Jahre", "4 lata")}
          </Label>
        </>
      )}
      {step === 2 && (
        <>
          <Pop x={0} y={0}>
            <rect x="170" y="170" width="150" height="46" fill="var(--color-river)" />
            <rect
              x="60"
              y="130"
              width="22"
              height="86"
              fill="var(--color-ink-subtle)"
              {...stroke}
            />
            <rect
              x="150"
              y="130"
              width="22"
              height="86"
              fill="var(--color-ink-subtle)"
              {...stroke}
            />
            <path
              d="M40 130 L40 112 L240 112 L226 122 L238 130 L222 138 L180 130 Z"
              fill="var(--color-sun-shadow)"
              {...stroke}
            />
            <rect
              x="318"
              y="130"
              width="22"
              height="86"
              fill="var(--color-ink-subtle)"
              {...stroke}
            />
            <path
              d="M268 112 L286 118 L274 126 L292 134 L330 130 L400 130 L400 112 Z"
              fill="var(--color-sun-shadow)"
              {...stroke}
            />
          </Pop>
          <Pop x={0} y={0}>
            <rect
              x="450"
              y="132"
              width="110"
              height="84"
              fill="var(--color-sun-tint)"
              {...stroke}
            />
            <path d="M436 132 L505 80 L574 132 Z" fill="var(--color-accent-shadow)" {...stroke} />
            <path
              d="M505 132 L491 162 L515 178 L499 216"
              fill="none"
              {...stroke}
              strokeLinecap="round"
            />
            <rect x="468" y="156" width="26" height="26" fill="var(--color-surface)" {...stroke} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <Pop x={200} y={30}>
          <rect
            x="10"
            y="10"
            width="220"
            height="130"
            rx="10"
            fill="var(--color-sun-tint)"
            {...stroke}
          />
          <rect x="0" y="2" width="240" height="18" rx="9" fill="var(--color-sun)" {...stroke} />
          <rect x="0" y="130" width="240" height="18" rx="9" fill="var(--color-sun)" {...stroke} />
          <circle cx="120" cy="76" r="30" fill="var(--color-surface)" {...stroke} />
          <rect x="108" y="62" width="9" height="28" rx="3" fill="var(--color-teal)" />
          <rect x="125" y="62" width="9" height="28" rx="3" fill="var(--color-teal)" />
        </Pop>
      )}
      {step >= 3 && step < 4 && (
        <TermChip x={170} y={216} w={300}>
          {txt(lang, "armistice", "Waffenstillstand", "zawieszenie broni")}
        </TermChip>
      )}
      {step >= 4 && (
        <>
          <CastPerson who="Finn" x={20} y={100} size={125} />
          <CastPerson who="Bea" x={495} y={100} size={125} />
          <Pop x={100} y={92}>
            <SpeechDots x={0} y={0} />
          </Pop>
          <Pop x={478} y={92}>
            <SpeechDots x={0} y={0} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** The League of Nations hall drawn as a flat building with columns. About 200 x 118. */
function Hall({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 40 L100 0 L200 40 Z" fill="var(--color-accent)" {...stroke} />
      <rect x="10" y="40" width="180" height="14" fill="var(--color-sun-tint)" {...stroke} />
      {[24, 60, 96, 132, 164].map((cx) => (
        <rect
          key={cx}
          x={cx}
          y="54"
          width="16"
          height="50"
          fill="var(--color-surface)"
          {...stroke}
        />
      ))}
      <rect x="0" y="104" width="200" height="14" fill="var(--color-sun-tint)" {...stroke} />
    </g>
  );
}

export function PeaceTableDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A hall in Geneva with a talk table where country blocks can speak.",
        "Eine Halle in Genf mit einem Gesprächstisch, an dem Länderklötze reden können.",
        "Hala w Genewie ze stołem rozmów, przy którym klocki-państwa mogą rozmawiać.",
      )}
    >
      <Ground />
      {step === 1 && (
        <>
          <Pop x={0} y={0}>
            <Hall x={220} y={80} />
          </Pop>
          <Label x={320} y={62}>
            {txt(lang, "Geneva", "Genf", "Genewa")}
          </Label>
          <TermChip x={170} y={216} w={300}>
            {txt(lang, "League of Nations", "Völkerbund", "Liga Narodów")}
          </TermChip>
        </>
      )}
      {step >= 2 && step < 4 && (
        <>
          <Block x={120} y={BASE} index={0} worried={step === 3} />
          <Block x={460} y={BASE} index={1} worried={step === 3} />
          <Pop x={0} y={0}>
            <TalkTable x={245} y={94} />
          </Pop>
        </>
      )}
      {step === 3 && (
        <Pop x={296} y={30}>
          <circle cx="24" cy="24" r="24" fill="var(--color-sun)" {...stroke} />
          <text
            x="24"
            y="35"
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize="32"
            fontWeight="700"
            fill="var(--color-ink)"
          >
            ?
          </text>
        </Pop>
      )}
      {step >= 4 && (
        <>
          <Block x={BLOCK_X[0]} y={BASE} index={0} worried />
          <Spark x={BLOCK_X[0] - 21} y={62} />
          <Pop x={BLOCK_X[0] + 62} y={94}>
            <TalkTable x={0} y={0} />
          </Pop>
          {[3, 4].map((i) => (
            <Block key={i} x={BLOCK_X[i]} y={BASE} index={i} />
          ))}
          <Shield x={BLOCK_X[2] + 20} y={150} />
        </>
      )}
    </DiagramCanvas>
  );
}
