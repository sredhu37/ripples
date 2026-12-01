import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import { Obj } from "./money.kit";
import "./computers.css";

const txt = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  lang === "en" ? en : lang === "de" ? de : pl;

const stroke = {
  stroke: "var(--color-ink)",
  strokeWidth: 3,
  strokeLinejoin: "round",
} as const;

const thin = { ...stroke, strokeWidth: 2 } as const;

const INK = "var(--color-ink)";

/** A round portrait plate with a flat head-and-shoulders shape. Used for Ada and Konrad. */
function Medallion({ x, y, kind }: { x: number; y: number; kind: "ada" | "zuse" }) {
  const id = `computers-medal-${kind}`;
  return (
    <Pop x={x} y={y}>
      <defs>
        <clipPath id={id}>
          <circle cx="50" cy="50" r="48" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="48" fill="var(--color-teal-tint)" />
      <g clipPath={`url(#${id})`}>
        <path d="M6 100 Q10 66 50 66 Q90 66 94 100 Z" fill="var(--color-teal-shadow)" />
        <rect x="43" y="52" width="14" height="18" fill="var(--color-teal)" />
        <circle cx="50" cy="40" r="19" fill="var(--color-teal)" />
        {kind === "ada" ? (
          <>
            <path d="M31 40 Q30 18 50 18 Q70 18 69 40 Q62 28 50 28 Q38 28 31 40 Z" fill={INK} />
            <circle cx="50" cy="14" r="8" fill={INK} />
          </>
        ) : (
          <path d="M31 38 Q32 20 50 20 Q68 20 69 38 Q60 28 50 28 Q40 28 31 38 Z" fill={INK} />
        )}
      </g>
      <circle cx="50" cy="50" r="48" fill="none" {...stroke} />
    </Pop>
  );
}

/** A wall switch plate, 76 wide and 100 high. */
function SwitchPlate({
  x,
  y,
  on,
  scale = 1,
}: {
  x: number;
  y: number;
  on: boolean;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect
        width="76"
        height="100"
        rx="14"
        fill={on ? "var(--color-sun-tint)" : "var(--color-surface)"}
        {...stroke}
      />
      <rect
        x="24"
        y="16"
        width="28"
        height="68"
        rx="12"
        fill="var(--color-surface-sunken)"
        {...thin}
      />
      <rect
        x="26"
        y={on ? 18 : 50}
        width="24"
        height="32"
        rx="10"
        fill={on ? "var(--color-sun)" : "var(--color-ink-subtle)"}
        {...thin}
      />
    </g>
  );
}

/** A light bulb, about 56 wide and 86 high. `x` is the centre. */
function Bulb({ x, y, on }: { x: number; y: number; on: boolean }) {
  return (
    <g transform={`translate(${x - 28} ${y})`}>
      {on && (
        <g stroke="var(--color-sun-shadow)" strokeWidth="4" strokeLinecap="round">
          <path d="M28 -10 V-2 M-8 22 H0 M56 22 H64 M-1 -2 L5 4 M57 -2 L51 4" />
        </g>
      )}
      <circle
        cx="28"
        cy="28"
        r="26"
        fill={on ? "var(--color-sun)" : "var(--color-surface-sunken)"}
        {...stroke}
      />
      <rect
        x="16"
        y="52"
        width="24"
        height="26"
        rx="5"
        fill="var(--color-ink-subtle)"
        {...stroke}
      />
      <path d="M20 62 H36 M20 70 H36" stroke={INK} strokeWidth="2" />
    </g>
  );
}

/** A counting frame, 330 wide and 170 high. `slid` is how many beads are pushed right on each rod. */
function Abacus({ x, y, slid }: { x: number; y: number; slid: number[] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="330" height="170" rx="16" fill="var(--color-accent-shadow)" {...stroke} />
      <rect x="14" y="14" width="302" height="142" rx="8" fill="var(--color-surface-sunken)" />
      {slid.map((n, row) => {
        const ry = 34 + row * 34;
        return (
          <g key={row}>
            <line x1="14" y1={ry} x2="316" y2={ry} stroke={INK} strokeWidth="3" />
            {Array.from({ length: 6 }, (_, i) => {
              const right = i >= 6 - n;
              const cx = right ? 316 - 18 - (5 - i) * 25 : 14 + 18 + i * 25;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={ry}
                  r="12"
                  fill={right ? "var(--color-accent)" : "var(--color-sun)"}
                  {...thin}
                />
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

function gearPath(cx: number, cy: number, outer: number, inner: number, teeth: number) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step;
    const marks: [number, number][] = [
      [a, inner],
      [a + step * 0.2, outer],
      [a + step * 0.5, outer],
      [a + step * 0.7, inner],
    ];
    for (const [ang, r] of marks) {
      pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
    }
  }
  return `M${pts.join(" L")} Z`;
}

function Gear({
  cx,
  cy,
  outer,
  teeth,
  fill,
  spin,
}: {
  cx: number;
  cy: number;
  outer: number;
  teeth: number;
  fill: string;
  spin: "cw" | "ccw";
}) {
  return (
    <g
      className={`computers-gear computers-gear-${spin}`}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    >
      <path d={gearPath(cx, cy, outer, outer - 12, teeth)} fill={fill} {...stroke} />
      <circle cx={cx} cy={cy} r={outer * 0.3} fill="var(--color-surface)" {...stroke} />
    </g>
  );
}

/** Three or four punched cards, fanned out. About 90 wide and 100 high. */
function PunchCards({ x, y }: { x: number; y: number }) {
  const holes = [
    [1, 0, 1, 1, 0],
    [0, 1, 1, 0, 1],
    [1, 1, 0, 0, 1],
  ];
  return (
    <Pop x={x} y={y}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${i * 14} ${i * 6}) rotate(${-6 + i * 6} 32 40)`}>
          <rect width="64" height="84" rx="6" fill="var(--color-surface)" {...stroke} />
          {holes[i].map((h, j) =>
            h ? (
              <rect key={j} x="14" y={10 + j * 14} width="12" height="8" rx="3" fill={INK} />
            ) : (
              <rect key={j} x="38" y={10 + j * 14} width="12" height="8" rx="3" fill={INK} />
            ),
          )}
        </g>
      ))}
    </Pop>
  );
}

/** A rack of rows of small switch boxes. 180 wide and 160 high. */
function Cabinet({ x, y, clicking }: { x: number; y: number; clicking: boolean }) {
  return (
    <Pop x={x} y={y}>
      <rect width="180" height="160" rx="14" fill="var(--color-surface-sunken)" {...stroke} />
      {Array.from({ length: 20 }, (_, n) => {
        const col = n % 5;
        const row = Math.floor(n / 5);
        const on = (col * 3 + row * 2) % 4 < 2;
        return (
          <g key={n} transform={`translate(${14 + col * 32} ${16 + row * 34})`}>
            <rect width="26" height="26" rx="5" fill="var(--color-surface)" {...thin} />
            <rect
              x="7"
              y={on ? 5 : 14}
              width="12"
              height="8"
              rx="3"
              fill={on ? "var(--color-sun)" : "var(--color-ink-subtle)"}
            />
          </g>
        );
      })}
      {clicking && (
        <g stroke="var(--color-accent)" strokeWidth="4" strokeLinecap="round">
          <path d="M190 14 L206 6 M194 38 L212 38 M190 62 L206 70" />
        </g>
      )}
    </Pop>
  );
}

function Ruler({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="118" height="150" rx="14" fill="var(--color-surface)" {...stroke} />
      {[1, 2, 3].map((n) => (
        <g key={n} transform={`translate(14 ${14 + (n - 1) * 44})`}>
          <circle cx="14" cy="14" r="14" fill="var(--color-sun)" {...thin} />
          <text
            x="14"
            y="21"
            textAnchor="middle"
            fontFamily="var(--font-heading)"
            fontSize="20"
            fontWeight="700"
            fill={INK}
          >
            {n}
          </text>
          <rect x="36" y="8" width="54" height="12" rx="6" fill="var(--color-ink-subtle)" />
        </g>
      ))}
    </Pop>
  );
}

export function AbacusDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Bea with coins, and an abacus with beads on rods.",
        "Bea mit Münzen und ein Abakus mit Perlen auf Stäben.",
        "Bea z monetami i liczydło z koralikami na prętach.",
      )}
    >
      {step >= 1 && (
        <Pop x={4} y={18}>
          <CastPerson who="Bea" size={205} mood="think" />
          {[0, 1, 2, 3, 4].map((i) => (
            <Obj key={i} name="coin" x={16 + i * 34} y={208} w={32} />
          ))}
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={240} y={30}>
          <Abacus x={0} y={0} slid={step >= 3 ? [3, 1, 4, 2] : [0, 0, 0, 0]} />
        </Pop>
      )}
      {step >= 2 && (
        <TermChip x={300} y={212} w={210}>
          {txt(lang, "abacus", "Abakus", "liczydło")}
        </TermChip>
      )}
      {step >= 3 && (
        <Arrow from={[300, 12]} to={[470, 12]} color="var(--color-accent)" width={5} head={13} />
      )}
    </DiagramCanvas>
  );
}

export function GearsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A counting machine with gears, a handle and a number window.",
        "Eine Rechenmaschine mit Zahnrädern, Kurbel und Zahlenfenster.",
        "Maszyna licząca z kołami zębatymi, korbką i okienkiem z liczbą.",
      )}
    >
      {step >= 1 && (
        <Pop>
          <Gear cx={140} cy={140} outer={64} teeth={12} fill="var(--color-sun)" spin="cw" />
          <Gear cx={236} cy={140} outer={44} teeth={9} fill="var(--color-accent)" spin="ccw" />
          <Gear cx={304} cy={140} outer={34} teeth={7} fill="var(--color-teal)" spin="cw" />
          <path d="M140 140 L92 84" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <circle cx="92" cy="84" r="13" fill="var(--color-accent-shadow)" {...stroke} />
        </Pop>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[344, 130]} to={[404, 108]} color="var(--color-ink)" width={5} head={13} />
          <Pop x={410} y={50}>
            <rect width="190" height="76" rx="14" fill="var(--color-surface)" {...stroke} />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${16 + i * 54} 12)`}>
                <rect width="46" height="52" rx="8" fill="var(--color-surface-sunken)" {...thin} />
                <text
                  x="23"
                  y="40"
                  textAnchor="middle"
                  fontFamily="var(--font-heading)"
                  fontSize="36"
                  fontWeight="700"
                  fill={INK}
                >
                  {[1, 4, 7][i]}
                </text>
              </g>
            ))}
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop x={420} y={156}>
            <circle cx="26" cy="26" r="26" fill="var(--color-sun-tint)" {...stroke} />
            <path d="M26 12 V40 M12 26 H40" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          </Pop>
          <Pop x={490} y={156}>
            <circle cx="26" cy="26" r="26" fill="var(--color-teal-tint)" {...stroke} />
            <path d="M12 26 H40" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          </Pop>
          <Pop x={560} y={156}>
            <circle cx="26" cy="26" r="26" fill="var(--color-surface)" {...stroke} />
            <ellipse cx="20" cy="34" rx="7" ry="5" fill={INK} />
            <path
              d="M26 34 V14 L38 18"
              fill="none"
              stroke={INK}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M9 43 L43 9"
              stroke="var(--color-accent)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

export function AdaDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Ada Lovelace, Babbage's big machine, punched cards and a list of steps.",
        "Ada Lovelace, Babbages große Maschine, Lochkarten und eine Liste von Schritten.",
        "Ada Lovelace, wielka maszyna Babbage'a, karty z dziurkami i lista kroków.",
      )}
    >
      {step >= 1 && (
        <>
          <Medallion x={25} y={30} kind="ada" />
          <Label x={75} y={162}>
            Ada Lovelace
          </Label>
          <Pop x={175} y={40}>
            <rect width="150" height="150" rx="14" fill="var(--color-sun-tint)" {...stroke} />
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <g key={`${r}${c}`} transform={`translate(${28 + c * 47} ${28 + r * 47})`}>
                  <circle r="17" fill="var(--color-teal-tint)" {...thin} />
                  <circle r="5" fill={INK} />
                </g>
              )),
            )}
            <rect
              x="-10"
              y="140"
              width="170"
              height="20"
              rx="8"
              fill="var(--color-accent-shadow)"
              {...stroke}
            />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <PunchCards x={390} y={56} />
          <Arrow from={[386, 110]} to={[340, 110]} color={INK} width={5} head={13} />
        </>
      )}
      {step >= 3 && <Ruler x={506} y={40} />}
      {step >= 4 && (
        <TermChip x={215} y={212} w={210}>
          {txt(lang, "algorithm", "Algorithmus", "algorytm")}
        </TermChip>
      )}
      {step >= 5 && (
        <Pop x={110} y={14}>
          <path d="M6 0 L16 14 L26 0" fill="none" stroke="var(--color-accent)" strokeWidth="5" />
          <circle cx="16" cy="22" r="11" fill="var(--color-sun)" {...stroke} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function ZuseDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Konrad Zuse and the Z3, a cabinet full of clicking switches.",
        "Konrad Zuse und die Z3, ein Schrank voller klickender Schalter.",
        "Konrad Zuse i Z3, szafa pełna klikających przełączników.",
      )}
    >
      {step >= 1 && (
        <>
          <Medallion x={25} y={30} kind="zuse" />
          <Label x={75} y={162}>
            Konrad Zuse
          </Label>
          <Pop x={140} y={40}>
            <rect width="92" height="40" rx="20" fill="var(--color-sun)" {...stroke} />
            <text
              x="46"
              y="29"
              textAnchor="middle"
              fontFamily="var(--font-heading)"
              fontSize="26"
              fontWeight="700"
              fill={INK}
            >
              1941
            </text>
          </Pop>
          <Pop x={140} y={90}>
            <rect width="92" height="40" rx="20" fill="var(--color-teal-tint)" {...stroke} />
            <text
              x="46"
              y="28"
              textAnchor="middle"
              fontFamily="var(--font-heading)"
              fontSize="21"
              fontWeight="700"
              fill={INK}
            >
              Berlin
            </text>
          </Pop>
        </>
      )}
      {step >= 2 && <Cabinet x={262} y={30} clicking />}
      {step >= 3 && (
        <>
          <PunchCards x={520} y={46} />
          <Arrow from={[512, 150]} to={[458, 150]} color={INK} width={5} head={13} />
        </>
      )}
      {step >= 4 && (
        <TermChip x={250} y={212} w={230}>
          {txt(lang, "computer", "Computer", "komputer")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function LightSwitchDiagram({ lang, step }: DiagramProps) {
  const digit = (x: number, d: string) => (
    <Pop x={x} y={222}>
      <text
        x="0"
        y="30"
        textAnchor="middle"
        fontFamily="var(--font-heading)"
        fontSize="40"
        fontWeight="700"
        fill={INK}
      >
        {d}
      </text>
    </Pop>
  );
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Pip looks at a light switch. Off is 0 and on is 1.",
        "Pip schaut auf einen Lichtschalter. Aus ist 0 und an ist 1.",
        "Pip patrzy na włącznik światła. Wyłączony to 0, a włączony to 1.",
      )}
    >
      {step >= 1 && (
        <Pop x={10} y={70}>
          <CastPerson who="Pip" size={130} mood="think" />
        </Pop>
      )}
      {step >= 1 && (
        <>
          <Bulb x={188} y={12} on={false} />
          <SwitchPlate x={150} y={110} on={false} />
        </>
      )}
      {step >= 2 && (
        <>
          <Bulb x={338} y={12} on />
          <SwitchPlate x={300} y={110} on />
          {digit(188, "0")}
          {digit(338, "1")}
        </>
      )}
      {step >= 3 && (
        <TermChip x={440} y={110} w={180}>
          {txt(lang, "binary", "binär", "binarne")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

const VALUES = [8, 4, 2, 1] as const;

export function FourSwitchesDiagram({ lang, step }: DiagramProps) {
  const on = [false, step >= 2, false, step >= 2];
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Four switches worth 8, 4, 2 and 1. The 4 and the 1 are on, which makes 5 loaves.",
        "Vier Schalter mit den Werten 8, 4, 2 und 1. Die 4 und die 1 sind an, das ergibt 5 Brote.",
        "Cztery przełączniki o wartościach 8, 4, 2 i 1. Włączone 4 i 1 dają 5 bochenków.",
      )}
    >
      {step >= 1 &&
        VALUES.map((v, i) => (
          <Pop key={v} x={40 + i * 100} y={4}>
            <circle cx="38" cy="26" r="24" fill="var(--color-sun-tint)" {...stroke} />
            <text
              x="38"
              y="37"
              textAnchor="middle"
              fontFamily="var(--font-heading)"
              fontSize="30"
              fontWeight="700"
              fill={INK}
            >
              {v}
            </text>
          </Pop>
        ))}
      {step >= 1 &&
        VALUES.map((v, i) => <SwitchPlate key={v} x={40 + i * 100} y={62} on={on[i]} />)}
      {step >= 1 &&
        VALUES.map((v, i) => (
          <text
            key={v}
            x={78 + i * 100}
            y={204}
            textAnchor="middle"
            fontFamily="var(--font-heading)"
            fontSize="34"
            fontWeight="700"
            fill={on[i] ? INK : "var(--color-ink-subtle)"}
          >
            {on[i] ? 1 : 0}
          </text>
        ))}
      {step >= 3 && (
        <>
          <Pop x={60} y={224}>
            <rect width="330" height="48" rx="24" fill="var(--color-teal-tint)" {...stroke} />
            <text
              x="165"
              y="34"
              textAnchor="middle"
              fontFamily="var(--font-heading)"
              fontSize="30"
              fontWeight="700"
              fill={INK}
            >
              4 + 1 = 5
            </text>
          </Pop>
          {[0, 1, 2, 3, 4].map((i) => (
            <Obj
              key={i}
              name="bread"
              x={i < 3 ? 442 + i * 64 : 474 + (i - 3) * 64}
              y={i < 3 ? 74 : 128}
              w={58}
            />
          ))}
        </>
      )}
    </DiagramCanvas>
  );
}

function PictureCard({ x, y, kind }: { x: number; y: number; kind: "picture" | "music" | "game" }) {
  return (
    <Pop x={x} y={y}>
      <rect width="64" height="64" rx="14" fill="var(--color-surface)" {...stroke} />
      {kind === "picture" && (
        <>
          <circle cx="44" cy="22" r="8" fill="var(--color-sun)" {...thin} />
          <path d="M8 54 L26 28 L40 46 L48 38 L58 54 Z" fill="var(--color-teal)" {...thin} />
        </>
      )}
      {kind === "music" && (
        <>
          <ellipse cx="24" cy="46" rx="9" ry="7" fill={INK} />
          <ellipse cx="46" cy="40" rx="9" ry="7" fill={INK} />
          <path
            d="M32 46 V16 L54 10 V40"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {kind === "game" && (
        <>
          <rect x="8" y="20" width="48" height="26" rx="13" fill="var(--color-accent)" {...thin} />
          <path
            d="M20 27 V39 M14 33 H26"
            stroke="var(--color-surface)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="42" cy="30" r="3.5" fill="var(--color-surface)" />
          <circle cx="48" cy="37" r="3.5" fill="var(--color-sun)" />
        </>
      )}
    </Pop>
  );
}

export function ModernChipDiagram({ lang, step }: DiagramProps) {
  const rows = ["1 0 1 1", "0 1 0 1", "1 1 0 0", "0 0 1 0"];
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A phone, a chip with tiny switches, and pictures, music and games.",
        "Ein Handy, ein Chip mit winzigen Schaltern, Bilder, Musik und Spiele.",
        "Telefon, chip z malutkimi przełącznikami oraz obrazy, muzyka i gry.",
      )}
    >
      {step >= 1 && (
        <>
          <Pop x={28} y={26}>
            <rect width="100" height="196" rx="20" fill="var(--color-teal-shadow)" {...stroke} />
            <rect x="9" y="22" width="82" height="150" rx="8" fill="var(--color-teal-tint)" />
            <circle cx="50" cy="186" r="4" fill="var(--color-teal-tint)" />
          </Pop>
          <Pop x={206} y={46}>
            {Array.from({ length: 6 }, (_, i) => (
              <g key={i} fill="var(--color-ink-subtle)">
                <rect x={20 + i * 20} y="0" width="8" height="12" />
                <rect x={20 + i * 20} y="128" width="8" height="12" />
                <rect x="0" y={20 + i * 20} width="12" height="8" />
                <rect x="128" y={20 + i * 20} width="12" height="8" />
              </g>
            ))}
            <rect
              x="10"
              y="10"
              width="120"
              height="120"
              rx="10"
              fill="var(--color-teal-shadow)"
              {...stroke}
            />
          </Pop>
          <path
            d="M132 40 L208 56 M132 206 L208 176"
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
        </>
      )}
      {step >= 2 && (
        <>
          <Pop x={228} y={68}>
            {Array.from({ length: 36 }, (_, n) => {
              const c = n % 6;
              const r = Math.floor(n / 6);
              const lit = (c * 7 + r * 3) % 5 < 2;
              return (
                <rect
                  key={n}
                  x={c * 16}
                  y={r * 16}
                  width="13"
                  height="13"
                  rx="3"
                  fill={lit ? "var(--color-sun)" : "var(--color-teal-tint)"}
                />
              );
            })}
          </Pop>
          <TermChip x={200} y={212} w={230}>
            {txt(lang, "transistors", "Transistoren", "tranzystory")}
          </TermChip>
        </>
      )}
      {step >= 3 && (
        <Pop x={368} y={36}>
          {rows.map((row, i) => (
            <text
              key={i}
              x="50"
              y={i * 38 + 26}
              textAnchor="middle"
              fontFamily="var(--font-heading)"
              fontSize="30"
              fontWeight="700"
              fill={INK}
            >
              {row}
            </text>
          ))}
        </Pop>
      )}
      {step >= 4 && (
        <>
          <PictureCard x={520} y={24} kind="picture" />
          <PictureCard x={520} y={98} kind="music" />
          <PictureCard x={520} y={172} kind="game" />
        </>
      )}
      {step >= 5 && (
        <Pop x={440} y={200}>
          <circle cx="36" cy="36" r="34" fill="var(--color-surface)" {...stroke} />
          <g fill="var(--color-teal-tint)" {...thin}>
            <circle cx="24" cy="30" r="9" />
            <circle cx="36" cy="24" r="11" />
            <circle cx="48" cy="31" r="9" />
            <rect x="21" y="30" width="30" height="10" rx="5" stroke="none" />
          </g>
          <circle cx="24" cy="48" r="3" fill={INK} />
          <circle cx="17" cy="55" r="2" fill={INK} />
          <path
            d="M12 60 L60 12"
            stroke="var(--color-accent)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </Pop>
      )}
    </DiagramCanvas>
  );
}
