import type { ReactNode } from "react";
import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const txt = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  lang === "en" ? en : lang === "de" ? de : pl;

const stroke = {
  stroke: "var(--color-ink)",
  strokeWidth: 3,
  strokeLinejoin: "round",
} as const;

export type Fruit = "apple" | "pear";

/** A flat apple, drawn for this lesson. Fits a 60 x 64 box at scale 1. */
export function Apple({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M30 14 C14 4 2 20 6 38 C10 56 22 62 30 58 C38 62 50 56 54 38 C58 20 46 4 30 14 Z"
        fill="var(--color-accent)"
        {...stroke}
      />
      <path d="M30 14 L33 3" fill="none" {...stroke} strokeLinecap="round" />
      <path
        d="M33 8 Q42 0 49 7 Q41 14 33 8 Z"
        fill="var(--color-teal)"
        {...stroke}
        strokeWidth={2}
      />
      <ellipse cx="17" cy="30" rx="3" ry="6" fill="var(--color-surface)" opacity="0.45" />
    </g>
  );
}

/** A flat pear. `red` paints a red pear, the surprise of the story. Fits 60 x 70 at scale 1. */
export function Pear({
  x = 0,
  y = 0,
  scale = 1,
  red = false,
}: {
  x?: number;
  y?: number;
  scale?: number;
  red?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M30 8 C38 8 40 18 40 26 C40 33 53 38 53 52 C53 64 43 68 30 68 C17 68 7 64 7 52 C7 38 20 33 20 26 C20 18 22 8 30 8 Z"
        fill={red ? "var(--color-accent)" : "var(--color-sun)"}
        {...stroke}
      />
      <path d="M30 8 L32 0" fill="none" {...stroke} strokeLinecap="round" />
      <path
        d="M32 4 Q41 -3 48 4 Q40 11 32 4 Z"
        fill="var(--color-teal)"
        {...stroke}
        strokeWidth={2}
      />
      <ellipse cx="19" cy="52" rx="3" ry="7" fill="var(--color-surface)" opacity="0.45" />
    </g>
  );
}

export function FruitPic({
  kind,
  x = 0,
  y = 0,
  scale = 1,
  red,
}: {
  kind: Fruit;
  x?: number;
  y?: number;
  scale?: number;
  red?: boolean;
}) {
  return kind === "apple" ? (
    <Apple x={x} y={y} scale={scale} />
  ) : (
    <Pear x={x} y={y} scale={scale} red={red} />
  );
}

export type RobotMood = "idle" | "happy" | "confused";

/** The sorting program, a small friendly machine. About 120 wide and 130 high. */
export function Robot({
  x = 0,
  y = 0,
  scale = 1,
  mood = "idle",
}: {
  x?: number;
  y?: number;
  scale?: number;
  mood?: RobotMood;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M60 18 L60 6" fill="none" {...stroke} strokeLinecap="round" />
      <circle cx="60" cy="6" r="7" fill="var(--color-sun)" {...stroke} strokeWidth={2.5} />
      <rect
        x="0"
        y="48"
        width="14"
        height="38"
        rx="7"
        fill="var(--color-teal-shadow)"
        {...stroke}
      />
      <rect
        x="106"
        y="48"
        width="14"
        height="38"
        rx="7"
        fill="var(--color-teal-shadow)"
        {...stroke}
      />
      <rect x="8" y="18" width="104" height="86" rx="22" fill="var(--color-teal)" {...stroke} />
      <rect x="22" y="30" width="76" height="50" rx="14" fill="var(--color-surface)" {...stroke} />
      <circle cx="44" cy="50" r="5" fill="var(--color-ink)" />
      <circle cx="76" cy="50" r={mood === "confused" ? 3.5 : 5} fill="var(--color-ink)" />
      {mood === "confused" && (
        <path d="M68 40 L84 43" fill="none" {...stroke} strokeWidth={2.5} strokeLinecap="round" />
      )}
      {mood === "happy" ? (
        <path d="M44 63 Q60 77 76 63" fill="none" {...stroke} strokeLinecap="round" />
      ) : mood === "confused" ? (
        <path d="M44 68 Q52 60 60 68 T76 68" fill="none" {...stroke} strokeLinecap="round" />
      ) : (
        <path d="M46 67 L74 67" fill="none" {...stroke} strokeLinecap="round" />
      )}
      <circle cx="36" cy="92" r="4.5" fill="var(--color-sun)" />
      <circle cx="52" cy="92" r="4.5" fill="var(--color-accent-tint)" />
      <circle cx="68" cy="92" r="4.5" fill="var(--color-river)" />
      <circle cx="34" cy="116" r="12" fill="var(--color-ink)" />
      <circle cx="86" cy="116" r="12" fill="var(--color-ink)" />
      <circle cx="34" cy="116" r="4" fill="var(--color-surface)" />
      <circle cx="86" cy="116" r="4" fill="var(--color-surface)" />
    </g>
  );
}

/** A red cross on a white disc: the mark for a wrong answer. */
export function Cross({ x = 0, y = 0, r = 18 }: { x?: number; y?: number; r?: number }) {
  const d = r * 0.45;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--color-surface)" {...stroke} />
      <path
        d={`M${-d} ${-d} L${d} ${d} M${d} ${-d} L${-d} ${d}`}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth={5}
        strokeLinecap="round"
      />
    </g>
  );
}

/** A teal tick on a white disc: the mark for a right answer. */
export function Tick({ x = 0, y = 0, r = 18 }: { x?: number; y?: number; r?: number }) {
  const d = r * 0.5;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--color-surface)" {...stroke} />
      <path
        d={`M${-d} 0 L${-d * 0.25} ${d * 0.75} L${d} ${-d * 0.7}`}
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A photo card with a fruit and, if given, a name tag line. 78 x 100 at scale 1. */
export function PhotoCard({
  x = 0,
  y = 0,
  kind,
  tag,
  scale = 1,
}: {
  x?: number;
  y?: number;
  kind: Fruit;
  tag?: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect width="78" height="100" rx="12" fill="var(--color-surface)" {...stroke} />
      <rect x="9" y="9" width="60" height="58" rx="8" fill="var(--color-sun-tint)" />
      <FruitPic kind={kind} x={14} y={10} scale={0.8} />
      {tag && (
        <text
          x="39"
          y="88"
          textAnchor="middle"
          fontFamily="var(--font-heading)"
          fontSize="17"
          fontWeight="700"
          fill="var(--color-ink)"
        >
          {tag}
        </text>
      )}
    </g>
  );
}

/** A tiny photo card for piles. 44 x 34. */
function MiniCard({ x, y, kind }: { x: number; y: number; kind: Fruit }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="44"
        height="34"
        rx="6"
        fill="var(--color-surface)"
        {...stroke}
        strokeWidth={2.5}
      />
      <circle
        cx="22"
        cy="17"
        r="8"
        fill={kind === "apple" ? "var(--color-accent)" : "var(--color-sun)"}
        stroke="var(--color-ink)"
        strokeWidth={2}
      />
    </g>
  );
}

/** A page of rules. 160 x 120 at scale 1. */
function Scroll({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect
        x="10"
        y="10"
        width="140"
        height="100"
        rx="10"
        fill="var(--color-sun-tint)"
        {...stroke}
      />
      <rect x="0" y="2" width="160" height="16" rx="8" fill="var(--color-sun)" {...stroke} />
      <rect x="0" y="102" width="160" height="16" rx="8" fill="var(--color-sun)" {...stroke} />
    </g>
  );
}

/** A small page of rules, 64 x 44. */
function MiniRule({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect
        width="64"
        height="44"
        rx="8"
        fill="var(--color-sun-tint)"
        {...stroke}
        strokeWidth={2.5}
      />
      <rect x="10" y="10" width="44" height="5" rx="2.5" fill="var(--color-ink-subtle)" />
      <rect x="10" y="22" width="34" height="5" rx="2.5" fill="var(--color-ink-subtle)" />
      <rect x="10" y="34" width="40" height="5" rx="2.5" fill="var(--color-ink-subtle)" />
    </Pop>
  );
}

function Basket({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <Apple x={4} y={0} scale={0.8} />
      <Pear x={50} y={-6} scale={0.8} />
      <Apple x={90} y={6} scale={0.7} />
      <path d="M0 56 L116 56 L102 112 L14 112 Z" fill="var(--color-accent-shadow)" {...stroke} />
      <path
        d="M8 76 L108 76 M12 94 L104 94"
        fill="none"
        stroke="var(--color-sun-shadow)"
        strokeWidth={3}
      />
    </Pop>
  );
}

/** Round speech bubble for the program's answer. 104 x 84, tail at the bottom left. */
function Answer({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <Pop x={x} y={y}>
      <path d="M18 80 L8 106 L46 80" fill="var(--color-surface)" {...stroke} />
      <rect width="104" height="84" rx="22" fill="var(--color-surface)" {...stroke} />
      <rect x="21" y="77" width="24" height="7" fill="var(--color-surface)" />
      {children}
    </Pop>
  );
}

const apple = (lang: DiagramProps["lang"]) => txt(lang, "Apple", "Apfel", "Jabłko");
const pear = (lang: DiagramProps["lang"]) => txt(lang, "Pear", "Birne", "Gruszka");

/** Beat 1: Bea, a basket of fruit, the sorting program and its one rule. */
export function RulesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Bea has a basket of apples and pears and a program with a rule: red means apple.",
        "Bea hat einen Korb mit Äpfeln und Birnen und ein Programm mit einer Regel: rot heißt Apfel.",
        "Bea ma kosz jabłek i gruszek oraz program z regułą: czerwone to jabłko.",
      )}
    >
      {step >= 1 && <CastPerson who="Bea" x={8} y={72} size={115} />}
      {step >= 1 && <Basket x={140} y={110} />}
      {step >= 1 && (
        <Pop x={290} y={80}>
          <Robot />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={452} y={50}>
          <Scroll x={0} y={0} scale={1.15} />
        </Pop>
      )}
      {step >= 2 && <Arrow from={[446, 136]} to={[422, 136]} color="var(--color-teal)" head={14} />}
      {step >= 3 && (
        <Pop x={478} y={82}>
          <circle cx="24" cy="38" r="18" fill="var(--color-accent)" {...stroke} />
          <Arrow from={[52, 38]} to={[82, 38]} color="var(--color-teal)" width={5} head={13} />
          <Apple x={90} y={8} scale={0.85} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: a red pear fools the rule, and the pile of rules grows. */
export function SurpriseDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A red pear goes into the program. The program says apple, which is wrong. The pile of rules grows.",
        "Eine rote Birne kommt ins Programm. Das Programm sagt Apfel, und das ist falsch. Der Regelstapel wächst.",
        "Czerwona gruszka trafia do programu. Program mówi jabłko, a to błąd. Stos reguł rośnie.",
      )}
    >
      {step >= 1 && (
        <Pop x={20} y={86}>
          <Pear red scale={1.6} />
        </Pop>
      )}
      {step >= 1 && <Arrow from={[128, 150]} to={[188, 150]} color="var(--color-teal)" />}
      {step >= 1 && (
        <Pop x={200} y={100}>
          <Robot mood={step >= 2 ? "confused" : "idle"} />
        </Pop>
      )}
      {step >= 2 && (
        <Answer x={322} y={26}>
          <Apple x={14} y={10} scale={1.05} />
          <Cross x={84} y={20} r={16} />
        </Answer>
      )}
      {step >= 3 && [0, 1, 2].map((col) => <MiniRule key={col} x={440 + col * 72} y={26} />)}
      {step >= 4 &&
        [0, 1, 2].flatMap((row) =>
          [0, 1, 2].map((col) => (
            <MiniRule key={`${row}-${col}`} x={440 + col * 72} y={86 + row * 58} />
          )),
        )}
    </DiagramCanvas>
  );
}

/** Beat 3: photos with name tags go in, the program learns. */
export function ExamplesDiagram({ lang, step }: DiagramProps) {
  const kinds: Fruit[] = ["apple", "pear", "apple", "pear", "apple"];
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Many photos of apples and pears with name tags go into the program. This is machine learning.",
        "Viele Fotos von Äpfeln und Birnen mit Namensschildern gehen ins Programm. Das ist maschinelles Lernen.",
        "Wiele zdjęć jabłek i gruszek z podpisami trafia do programu. To jest uczenie maszynowe.",
      )}
    >
      {step >= 1 &&
        kinds.map((kind, i) => (
          <Pop key={i} x={14 + i * 88} y={30}>
            <PhotoCard
              kind={kind}
              tag={step >= 2 ? (kind === "apple" ? apple(lang) : pear(lang)) : undefined}
            />
          </Pop>
        ))}
      {step >= 1 && <Arrow from={[460, 100]} to={[498, 100]} color="var(--color-teal)" head={14} />}
      {step >= 1 && (
        <Pop x={510} y={50}>
          <Robot mood={step >= 3 ? "happy" : "idle"} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <path
            d="M589 215 A22 22 0 1 1 561 215"
            fill="none"
            stroke="var(--color-teal)"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <polygon
            points="569,208 566,222 555,209"
            fill="var(--color-teal)"
            stroke="var(--color-teal)"
            strokeWidth={2}
            strokeLinejoin="round"
          />
        </Pop>
      )}
      {step >= 4 && (
        <TermChip x={110} y={200} w={340}>
          {txt(lang, "machine learning", "maschinelles Lernen", "uczenie maszynowe")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: apples gather in one group, pears in another, a red pear finds its group. */
export function PatternDiagram({ lang, step }: DiagramProps) {
  const apples: [number, number][] = [
    [90, 80],
    [170, 66],
    [230, 110],
    [120, 140],
    [190, 160],
  ];
  const pears: [number, number][] = [
    [400, 74],
    [480, 62],
    [540, 110],
    [430, 140],
    [510, 154],
  ];
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Round red apples sit in one group, long yellow pears in another. A red pear still joins the pears.",
        "Runde rote Äpfel bilden eine Gruppe, lange gelbe Birnen eine andere. Eine rote Birne gehört trotzdem zu den Birnen.",
        "Okrągłe czerwone jabłka tworzą jedną grupę, długie żółte gruszki drugą. Czerwona gruszka i tak dołącza do gruszek.",
      )}
    >
      {step >= 1 && (
        <Pop x={0} y={0}>
          <ellipse
            cx="165"
            cy="118"
            rx="150"
            ry="84"
            fill="var(--color-accent-tint)"
            stroke="var(--color-accent)"
            strokeWidth={4}
            strokeDasharray="10 8"
          />
          {apples.map(([ax, ay]) => (
            <Apple key={`${ax}-${ay}`} x={ax - 24} y={ay - 26} scale={0.8} />
          ))}
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <ellipse
            cx="475"
            cy="118"
            rx="150"
            ry="84"
            fill="var(--color-sun-tint)"
            stroke="var(--color-sun-shadow)"
            strokeWidth={4}
            strokeDasharray="10 8"
          />
          {pears.map(([px, py]) => (
            <Pear key={`${px}-${py}`} x={px - 24} y={py - 30} scale={0.8} />
          ))}
        </Pop>
      )}
      {step >= 3 && (
        <TermChip x={220} y={216} w={200}>
          {txt(lang, "pattern", "Muster", "wzorzec")}
        </TermChip>
      )}
      {step >= 4 && (
        <Pop x={0} y={0}>
          <Pear red x={292} y={4} scale={0.85} />
          <Arrow from={[352, 52]} to={[394, 90]} color="var(--color-teal)" width={5} head={14} />
          <Tick x={592} y={26} r={20} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: wrong name tags and too few photos make a confused program. */
export function BadExamplesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A pear photo has the wrong tag apple. The program gets confused. A big pile of right photos works best.",
        "Ein Birnenfoto hat das falsche Schild Apfel. Das Programm wird verwirrt. Ein großer Stapel richtiger Fotos klappt am besten.",
        "Zdjęcie gruszki ma zły podpis jabłko. Program się myli. Najlepiej działa duży stos poprawnych zdjęć.",
      )}
    >
      {step >= 1 && (
        <Pop x={30} y={50}>
          <PhotoCard kind="pear" tag={apple(lang)} scale={1.3} />
          <Cross x={106} y={4} r={19} />
        </Pop>
      )}
      {step >= 2 && <Arrow from={[142, 140]} to={[192, 140]} color="var(--color-teal)" />}
      {step >= 2 && (
        <Pop x={204} y={90}>
          <Robot mood="confused" />
        </Pop>
      )}
      {step >= 2 && (
        <Answer x={328} y={40}>
          <Pear x={18} y={4} scale={0.95} />
          <Cross x={84} y={18} r={16} />
        </Answer>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <MiniCard x={474} y={216} kind="pear" />
          <MiniCard x={474} y={178} kind="apple" />
          {[0, 1, 2, 3, 4].map((i) => (
            <MiniCard key={i} x={550} y={216 - i * 38} kind={i % 2 === 0 ? "apple" : "pear"} />
          ))}
          <Tick x={572} y={14} r={20} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

function PhotoIcon({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="84" height="68" rx="10" fill="var(--color-surface)" {...stroke} />
      <path
        d="M8 58 L28 32 L44 50 L58 36 L76 58 Z"
        fill="var(--color-teal)"
        {...stroke}
        strokeWidth={2.5}
      />
      <circle cx="62" cy="18" r="8" fill="var(--color-sun)" {...stroke} strokeWidth={2.5} />
    </Pop>
  );
}

function TranslateIcon({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="52" height="38" rx="12" fill="var(--color-surface)" {...stroke} />
      <circle cx="16" cy="19" r="4" fill="var(--color-teal)" />
      <circle cx="28" cy="19" r="4" fill="var(--color-teal)" />
      <circle cx="40" cy="19" r="4" fill="var(--color-teal)" />
      <rect x="32" y="30" width="52" height="38" rx="12" fill="var(--color-sun-tint)" {...stroke} />
      <rect x="44" y="44" width="28" height="6" rx="3" fill="var(--color-ink-subtle)" />
      <rect x="44" y="55" width="20" height="6" rx="3" fill="var(--color-ink-subtle)" />
    </Pop>
  );
}

function DataIcon({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect
        x="4"
        y="30"
        width="16"
        height="36"
        rx="3"
        fill="var(--color-river)"
        {...stroke}
        strokeWidth={2.5}
      />
      <rect
        x="26"
        y="14"
        width="16"
        height="52"
        rx="3"
        fill="var(--color-sea)"
        {...stroke}
        strokeWidth={2.5}
      />
      <rect
        x="48"
        y="38"
        width="16"
        height="28"
        rx="3"
        fill="var(--color-river)"
        {...stroke}
        strokeWidth={2.5}
      />
      <circle cx="62" cy="22" r="14" fill="none" {...stroke} />
      <path d="M72 32 L84 46" fill="none" {...stroke} strokeWidth={5} strokeLinecap="round" />
    </Pop>
  );
}

/** A compact input-to-answer picture, with no claim about a tool's inner life. */
function InputOutput({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="118" height="84" rx="18" fill="var(--color-surface)" {...stroke} />
      <circle cx="24" cy="26" r="8" fill="var(--color-accent)" {...stroke} strokeWidth={2} />
      <circle cx="24" cy="58" r="8" fill="var(--color-sun)" {...stroke} strokeWidth={2} />
      <path
        d="M42 42 H73"
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d="M72 33 L84 42 L72 51"
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="86"
        y="22"
        width="20"
        height="40"
        rx="5"
        fill="var(--color-teal-tint)"
        {...stroke}
        strokeWidth={2}
      />
      <path
        d="M91 34 H101 M91 44 H101 M91 54 H98"
        fill="none"
        stroke="var(--color-ink-subtle)"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </Pop>
  );
}

/** Beat 6: what AI can do, the word, inputs and answers, people in charge. */
export function ToolDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "AI sorts photos, translates and looks at data. It has no feelings. People like Bea guide it.",
        "KI sortiert Fotos, übersetzt und wertet Daten aus. Sie hat keine Gefühle. Menschen wie Bea lenken sie.",
        "AI sortuje zdjęcia, tłumaczy i przegląda dane. Nie ma uczuć. Ludzie tacy jak Bea ją prowadzą.",
      )}
    >
      {step >= 1 && (
        <Pop x={250} y={64}>
          <Robot mood="happy" />
        </Pop>
      )}
      {step >= 1 && <PhotoIcon x={24} y={8} />}
      {step >= 1 && <TranslateIcon x={24} y={92} />}
      {step >= 1 && <DataIcon x={22} y={178} />}
      {step >= 1 && (
        <Arrow from={[124, 120]} to={[240, 120]} color="var(--color-teal)" width={5} head={14} />
      )}
      {step >= 2 && (
        <TermChip x={150} y={218} w={340}>
          {txt(lang, "artificial intelligence", "künstliche Intelligenz", "sztuczna inteligencja")}
        </TermChip>
      )}
      {step >= 3 && <InputOutput x={396} y={24} />}
      {step >= 4 && <CastPerson who="Bea" x={520} y={96} size={110} />}
      {step >= 4 && (
        <Arrow from={[514, 160]} to={[384, 160]} color="var(--color-teal)" width={5} head={14} />
      )}
    </DiagramCanvas>
  );
}
