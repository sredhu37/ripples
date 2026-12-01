import type { ReactNode } from "react";
import { CastPerson, type CastName } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import { Box, Bread, Coin, type Mood } from "../components/icons";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import "./powertriangle.css";

/** Animated diagrams for the Power Triangle lesson, one per story beat. `step` is how many taps so far. */

const alt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

/** The three corners. Moss (government) on top, Pip (citizens) and Bea (business) below. */
export type Corner = "gov" | "cit" | "biz";
export const CORNERS: Corner[] = ["gov", "cit", "biz"];

export const CORNER_COLOR: Record<Corner, string> = {
  gov: "var(--color-teal)",
  cit: "var(--color-accent)",
  biz: "var(--color-sun)",
};

const WHO: Record<Corner, CastName> = { gov: "Moss", cit: "Pip", biz: "Bea" };
/** Where each person's feet stand in the 640 x 280 picture. */
const FEET: Record<Corner, { x: number; y: number }> = {
  gov: { x: 320, y: 136 },
  cit: { x: 90, y: 226 },
  biz: { x: 550, y: 226 },
};

export function cornerName(c: Corner, lang: Lang): string {
  const names = {
    gov: ["Government", "Staat", "Państwo"],
    cit: ["Citizens", "Bürger", "Obywatele"],
    biz: ["Business", "Unternehmen", "Firma"],
  }[c];
  return alt(names[0], names[1], names[2], lang);
}

/** Feet in the toy picture: the people are bigger there, so they stand a little lower. */
const TOY_FEET: Record<Corner, { x: number; y: number }> = {
  gov: { x: 320, y: 156 },
  cit: { x: 90, y: 240 },
  biz: { x: 550, y: 240 },
};

const WOOD = "#C98B4E";
const INK = "var(--color-ink)";

/** The size of a person for a power from 10 to 100. Pure, so it can be tested. */
export function personSize(power: number): number {
  return Math.round(50 + power);
}

function Person({
  corner,
  size = 120,
  mood = "happy",
}: {
  corner: Corner;
  size?: number;
  mood?: Mood;
}) {
  const f = FEET[corner];
  return (
    <Pop>
      <CastPerson who={WHO[corner]} x={f.x - size / 2} y={f.y - size} size={size} mood={mood} />
      <text className="diagram-name" x={f.x} y={f.y + 24} textAnchor="middle">
        {WHO[corner]}
      </text>
    </Pop>
  );
}

type Pt = { x: number; y: number };

/** Start and end of an arrow along the side between two corners, in the direction a to b. */
export function laneEnds(a: Corner, b: Corner): { from: Pt; to: Pt } {
  if (a !== "gov" && b !== "gov") {
    const right = a === "cit";
    return {
      from: { x: right ? 176 : 464, y: 240 },
      to: { x: right ? 464 : 176, y: 240 },
    };
  }
  const side = a === "gov" ? b : a;
  const top = { x: side === "cit" ? 272 : 368, y: 108 };
  const low = { x: side === "cit" ? 155 : 485, y: 186 };
  return a === "gov" ? { from: top, to: low } : { from: low, to: top };
}

/** An arrow along the side from corner a to corner b, shifted sideways by `off`. */
function Lane({ a, b, off = 0 }: { a: Corner; b: Corner; off?: number }) {
  const { from, to } = laneEnds(a, b);
  // The sideways direction is the same for both arrows of a side, so the two lanes do not overlap.
  const flip = a === "gov" || (a === "cit" && b === "biz") ? 1 : -1;
  const len = Math.hypot(to.x - from.x, to.y - from.y);
  const nx = (-(to.y - from.y) / len) * off * flip;
  const ny = ((to.x - from.x) / len) * off * flip;
  return (
    <Arrow
      from={[from.x + nx, from.y + ny]}
      to={[to.x + nx, to.y + ny]}
      color="var(--color-teal)"
      width={5}
      head={14}
    />
  );
}

/** A small card in the middle of the triangle: a picture and one to three words. */
function Card({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <Pop x={190} y={166}>
      <rect
        width="260"
        height="44"
        rx="22"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="3"
      />
      {icon}
      <text className="diagram-name" x="76" y="31">
        {children}
      </text>
    </Pop>
  );
}

const ICON = { x: 14, y: 7 };

function WorkIcon() {
  return (
    <Box {...ICON} size={32}>
      <rect x="44" y="30" width="12" height="62" rx="6" fill={WOOD} stroke={INK} strokeWidth="6" />
      <rect
        x="14"
        y="8"
        width="62"
        height="28"
        rx="8"
        fill="var(--color-stone-locked)"
        stroke={INK}
        strokeWidth="6"
      />
    </Box>
  );
}

function VoteIcon() {
  return (
    <Box {...ICON} size={32}>
      <rect
        x="12"
        y="46"
        width="76"
        height="46"
        rx="8"
        fill="var(--color-teal-tint)"
        stroke={INK}
        strokeWidth="6"
      />
      <rect
        x="30"
        y="6"
        width="40"
        height="46"
        rx="4"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="6"
      />
      <path
        d="M40 28 L48 36 L62 18"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Box>
  );
}

function RoadIcon({ x }: { x: number }) {
  return (
    <Box x={x} y={7} size={32}>
      <path
        d="M30 8 H70 L92 92 H8 Z"
        fill="var(--color-stone-locked)"
        stroke={INK}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M50 18 V34 M50 46 V62 M50 74 V86"
        stroke="var(--color-surface)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </Box>
  );
}

function WellIcon({ x }: { x: number }) {
  return (
    <Box x={x} y={7} size={32}>
      <path
        d="M16 50 H84 V90 H16 Z"
        fill="var(--color-surface-sunken)"
        stroke={INK}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M10 50 L50 12 L90 50"
        fill="var(--color-accent)"
        stroke={INK}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <rect x="40" y="62" width="20" height="26" rx="4" fill="var(--color-river)" />
    </Box>
  );
}

function ScrollIcon() {
  return (
    <Box {...ICON} size={32}>
      <rect
        x="18"
        y="8"
        width="64"
        height="84"
        rx="10"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="6"
      />
      <path
        d="M32 32 H68 M32 50 H68 M32 68 H54"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </Box>
  );
}

/** The three legs of the stool: left citizens, middle business, right government. */
const LEGS: { corner: Corner; d: string; label: number }[] = [
  { corner: "cit", d: "M214 126 L192 246", label: 190 },
  { corner: "biz", d: "M320 130 L320 246", label: 320 },
  { corner: "gov", d: "M426 126 L448 246", label: 450 },
];

function StoolBody() {
  return (
    <>
      {LEGS.map((l) => (
        <g key={l.corner}>
          <path d={l.d} stroke={INK} strokeWidth="30" strokeLinecap="round" fill="none" />
          <path
            d={l.d}
            stroke={CORNER_COLOR[l.corner]}
            strokeWidth="20"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ))}
      <rect
        x="180"
        y="96"
        width="280"
        height="40"
        rx="16"
        fill={WOOD}
        stroke={INK}
        strokeWidth="5"
      />
      <rect x="196" y="102" width="248" height="10" rx="5" fill="#fff" opacity="0.25" />
    </>
  );
}

/** Beat 1: a stool on three legs. A very long leg makes it tip. */
export function StoolDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "A stool on three legs. If one leg is much longer, it tips over.",
        "Ein Hocker mit drei Beinen. Ist ein Bein viel länger, kippt er um.",
        "Stołek na trzech nogach. Gdy jedna noga jest dużo dłuższa, przewraca się.",
        lang,
      )}
    >
      <rect x="40" y="250" width="560" height="8" rx="4" fill={WOOD} />
      {step === 2 ? (
        <g key="tip">
          <Pop>
            <g transform="rotate(-14 192 248)">
              <StoolBody />
            </g>
            <path
              d="M500 60 Q520 30 546 56 M520 96 Q550 80 574 106"
              fill="none"
              stroke={INK}
              strokeWidth="5"
              strokeLinecap="round"
            />
          </Pop>
        </g>
      ) : (
        <g key="up">
          <Pop>
            <StoolBody />
          </Pop>
          {step >= 3 &&
            LEGS.map((l) => (
              <text key={l.corner} className="diagram-name" x={l.label} y="276" textAnchor="middle">
                {cornerName(l.corner, lang)}
              </text>
            ))}
        </g>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: Pip, Bea and Moss, each with the word for their corner. */
export function MeetDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Pip is a citizen, Bea runs a business, Moss is the government.",
        "Pip ist Bürger, Bea führt ein Unternehmen, Moss ist der Staat.",
        "Pip jest obywatelem, Bea prowadzi firmę, Moss to państwo.",
        lang,
      )}
    >
      {step >= 1 && <Person corner="cit" size={110} />}
      {step >= 1 && (
        <TermChip x={150} y={170} w={170}>
          {cornerName("cit", lang)}
        </TermChip>
      )}
      {step >= 2 && <Person corner="biz" size={110} />}
      {step >= 2 && (
        <TermChip x={330} y={170} w={190}>
          {cornerName("biz", lang)}
        </TermChip>
      )}
      {step >= 3 && <Person corner="gov" size={110} />}
      {step >= 3 && (
        <TermChip x={400} y={30} w={200}>
          {cornerName("gov", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

function Triangle({ fill }: { fill?: string }) {
  return (
    <polygon
      points="320,76 100,222 540,222"
      fill={fill ?? "none"}
      stroke="var(--color-teal-tint)"
      strokeWidth="10"
      strokeLinejoin="round"
    />
  );
}

function ThreePeople() {
  return (
    <>
      <Person corner="gov" />
      <Person corner="cit" />
      <Person corner="biz" />
    </>
  );
}

/** Beat 3: Pip and Bea swap work, coins and bread. */
export function WorkDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Pip works for Bea. Bea pays coins. Pip buys bread.",
        "Pip arbeitet für Bea. Bea zahlt Münzen. Pip kauft Brot.",
        "Pip pracuje dla Bei. Bea płaci monetami. Pip kupuje chleb.",
        lang,
      )}
    >
      <Triangle />
      <ThreePeople />
      {step >= 1 && <Lane a="cit" b="biz" off={-14} />}
      {step >= 2 && <Lane a="biz" b="cit" off={14} />}
      {step === 1 && <Card icon={<WorkIcon />}>{alt("Work", "Arbeit", "Praca", lang)}</Card>}
      {step === 2 && (
        <Card icon={<Coin {...ICON} size={32} />}>{alt("Coins", "Münzen", "Monety", lang)}</Card>
      )}
      {step >= 3 && (
        <Card icon={<Bread {...ICON} size={32} />}>{alt("Bread", "Brot", "Chleb", lang)}</Card>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: Bea pays taxes, Moss builds roads and wells and makes fair rules. */
export function TaxDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Bea pays taxes to Moss. Moss builds roads and wells and makes fair rules.",
        "Bea zahlt Steuern an Moss. Moss baut Straßen und Brunnen und macht faire Regeln.",
        "Bea płaci podatki Mossowi. Moss buduje drogi i studnie i ustala uczciwe zasady.",
        lang,
      )}
    >
      <Triangle />
      <ThreePeople />
      {step >= 1 && <Lane a="biz" b="gov" off={-14} />}
      {step >= 2 && <Lane a="gov" b="biz" off={14} />}
      {step === 1 && (
        <Card icon={<Coin {...ICON} size={32} />}>{alt("Taxes", "Steuern", "Podatki", lang)}</Card>
      )}
      {step === 2 && (
        <Card
          icon={
            <>
              <RoadIcon x={10} />
              <WellIcon x={40} />
            </>
          }
        >
          <tspan x="82">{alt("Roads, wells", "Straßen, Brunnen", "Drogi, studnie", lang)}</tspan>
        </Card>
      )}
      {step >= 3 && (
        <Card icon={<ScrollIcon />}>
          {alt("Fair rules", "Faire Regeln", "Uczciwe zasady", lang)}
        </Card>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: Pip votes, Moss makes rules that keep Pip safe. */
export function VoteDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Pip votes for Moss. Moss makes rules that keep Pip safe.",
        "Pip wählt Moss. Moss macht Regeln, die Pip schützen.",
        "Pip głosuje na Mossa. Moss ustala zasady, które chronią Pipa.",
        lang,
      )}
    >
      <Triangle />
      <ThreePeople />
      {step >= 1 && <Lane a="cit" b="gov" off={-14} />}
      {step >= 2 && <Lane a="gov" b="cit" off={14} />}
      {step === 1 && <Card icon={<VoteIcon />}>{alt("Vote", "Wahl", "Głosowanie", lang)}</Card>}
      {step === 2 && (
        <Card icon={<ScrollIcon />}>
          {alt("Safe work rules", "Sichere Regeln", "Bezpieczna praca", lang)}
        </Card>
      )}
      {step >= 3 && (
        <Card icon={<VoteIcon />}>{alt("Vote again", "Wieder wählen", "Głosuj znowu", lang)}</Card>
      )}
    </DiagramCanvas>
  );
}

/** The corner that has too much say in each step of beat 6. */
const TOO_BIG: Corner[] = ["gov", "biz", "cit"];

/** Beat 6: one corner grows far too big and the other two shrink. */
export function TipDiagram({ lang, step }: DiagramProps) {
  const big = TOO_BIG[Math.min(Math.max(step, 1), 3) - 1];
  const chip = {
    gov: { x: 430, y: 20 },
    cit: { x: 10, y: 20 },
    biz: { x: 420, y: 8 },
  }[big];
  return (
    <DiagramCanvas
      label={alt(
        "One corner of the triangle is much bigger than the other two.",
        "Eine Ecke des Dreiecks ist viel größer als die anderen beiden.",
        "Jeden róg trójkąta jest dużo większy niż pozostałe dwa.",
        lang,
      )}
    >
      <g key={big}>
        <Triangle />
        {CORNERS.map((c) => (
          <Person
            key={c}
            corner={c}
            size={c === big ? 160 : 84}
            mood={c === big ? "happy" : "sad"}
          />
        ))}
        <TermChip x={chip.x} y={chip.y} w={210}>
          {alt("Too much say", "Zu viel Macht", "Za dużo władzy", lang)}
        </TermChip>
      </g>
    </DiagramCanvas>
  );
}

/** Beat 7: all three share the say and check each other. */
export function BalanceDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Citizens, business and government in balance: the Power Triangle.",
        "Bürger, Unternehmen und Staat im Gleichgewicht: das Macht-Dreieck.",
        "Obywatele, firma i państwo w równowadze: Trójkąt Władzy.",
        lang,
      )}
    >
      <Triangle fill={step >= 3 ? "var(--color-meadow)" : undefined} />
      <ThreePeople />
      {step >= 1 && (
        <>
          <Lane a="cit" b="biz" off={-14} />
          <Lane a="biz" b="cit" off={14} />
          <Lane a="biz" b="gov" off={-14} />
          <Lane a="gov" b="biz" off={14} />
          <Lane a="cit" b="gov" off={-14} />
          <Lane a="gov" b="cit" off={14} />
        </>
      )}
      {step >= 2 && (
        <TermChip x={20} y={24} w={250}>
          {alt("Power Triangle", "Macht-Dreieck", "Trójkąt Władzy", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** The scene of the toy: three people whose size shows how much say each has. */
export function TownScene({
  lang,
  power,
  fill,
}: {
  lang: Lang;
  power: Record<Corner, number>;
  fill: string;
}) {
  return (
    <DiagramCanvas
      label={alt(
        "Three people. The bigger a person, the more say that corner has.",
        "Drei Personen. Je größer eine Person, desto mehr Macht hat diese Ecke.",
        "Trzy osoby. Im większa osoba, tym więcej władzy ma ten róg.",
        lang,
      )}
    >
      <polygon
        points="320,86 100,230 540,230"
        className="pt-zone"
        style={{ fill }}
        stroke="var(--color-teal-tint)"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      {CORNERS.map((c) => {
        const size = personSize(power[c]);
        const f = TOY_FEET[c];
        return (
          <g key={c}>
            <CastPerson who={WHO[c]} x={f.x - size / 2} y={f.y - size} size={size} />
            <text className="diagram-name" x={f.x} y={f.y + 24} textAnchor="middle">
              {cornerName(c, lang)}
            </text>
          </g>
        );
      })}
    </DiagramCanvas>
  );
}
