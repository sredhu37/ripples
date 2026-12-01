import type { ReactNode } from "react";
import { CastPerson } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import { Obj } from "./money.kit";
import "./automation.css";

const txt = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  lang === "en" ? en : lang === "de" ? de : pl;

const INK = "var(--color-ink)";

const stroke = {
  stroke: INK,
  strokeWidth: 3,
  strokeLinejoin: "round",
} as const;

const thin = { ...stroke, strokeWidth: 2 } as const;

/** A cardboard shoe box with a kit shoe on the front. `w` is the width, the height is 0.72 of it. */
export function ShoeBox({ x, y, w = 56 }: { x: number; y: number; w?: number }) {
  const h = w * 0.72;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={w * 0.08} fill="var(--color-amber)" {...stroke} />
      <rect width={w} height={h * 0.28} rx={w * 0.08} fill="var(--color-sun-shadow)" {...stroke} />
      <Obj name="shoe" x={w * 0.18} y={h * 0.38} w={w * 0.64} />
    </g>
  );
}

/** A conveyor belt, `w` wide and 30 high. */
export function Belt({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height="22" rx="11" fill="var(--color-ink-subtle)" {...stroke} />
      <path
        d={`M16 11 H${w - 16}`}
        stroke="var(--color-surface-sunken)"
        strokeWidth="3"
        strokeDasharray="10 12"
        strokeLinecap="round"
      />
      <rect x={w * 0.14} y="22" width="10" height="8" fill={INK} />
      <rect x={w * 0.86 - 10} y="22" width="10" height="8" fill={INK} />
    </g>
  );
}

export type Swing = "off" | "run" | "paused";

/**
 * A flat robot arm standing on the floor at (x, y). `a1` leans the upper arm and `a2` bends the
 * forearm, in degrees (positive leans right). `swing` moves the whole arm left and right.
 * At scale 1 it is about 90 wide and 190 high.
 */
export function RobotArm({
  x,
  y,
  a1 = 0,
  a2 = 0,
  scale = 1,
  swing = "off",
}: {
  x: number;
  y: number;
  a1?: number;
  a2?: number;
  scale?: number;
  swing?: Swing;
}) {
  const cls = swing === "off" ? undefined : `automation-swing automation-swing-${swing}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect
        x="-44"
        y="-16"
        width="88"
        height="16"
        rx="6"
        fill="var(--color-ink-subtle)"
        {...stroke}
      />
      <rect
        x="-20"
        y="-46"
        width="40"
        height="32"
        rx="6"
        fill="var(--color-teal-shadow)"
        {...stroke}
      />
      <g className={cls} style={{ transformOrigin: "0px -46px" }}>
        <g transform="translate(0 -46)">
          <g transform={`rotate(${a1})`}>
            <rect
              x="-10"
              y="-76"
              width="20"
              height="76"
              rx="9"
              fill="var(--color-teal)"
              {...stroke}
            />
            <g transform="translate(0 -72)">
              <g transform={`rotate(${a2})`}>
                <rect
                  x="-8"
                  y="-62"
                  width="16"
                  height="62"
                  rx="8"
                  fill="var(--color-teal)"
                  {...stroke}
                />
                <path
                  d="M-13 -80 V-64 H13 V-80"
                  fill="none"
                  stroke={INK}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="0" cy="0" r="11" fill="var(--color-sun)" {...stroke} />
              </g>
            </g>
          </g>
          <circle cx="0" cy="0" r="15" fill="var(--color-sun)" {...stroke} />
        </g>
      </g>
    </g>
  );
}

/** Two posts of a doorway with a sensor lens on each. `beams` draws the light beams between them. */
export function DoorPosts({
  x,
  y,
  gap,
  height = 170,
  beams,
}: {
  x: number;
  y: number;
  gap: number;
  height?: number;
  beams?: boolean;
}) {
  const postW = 18;
  const rows = [0.18, 0.4, 0.62, 0.84];
  return (
    <g transform={`translate(${x} ${y})`}>
      {beams &&
        rows.map((r) => (
          <path
            key={r}
            className="automation-beam"
            d={`M${postW} ${height * r} H${gap}`}
            stroke="var(--color-accent)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="10 8"
          />
        ))}
      {[0, gap].map((px) => (
        <g key={px} transform={`translate(${px} 0)`}>
          <rect width={postW} height={height} rx="7" fill="var(--color-ink-subtle)" {...stroke} />
          {rows.map((r) => (
            <circle
              key={r}
              cx={postW / 2}
              cy={height * r}
              r="4.5"
              fill={beams ? "var(--color-accent)" : "var(--color-surface-sunken)"}
              {...thin}
            />
          ))}
        </g>
      ))}
    </g>
  );
}

/** A red stop sign, 56 wide. `x`, `y` is the top left. */
export function StopSign({ x, y }: { x: number; y: number }) {
  const pts = Array.from({ length: 8 }, (_, i) => {
    const a = (Math.PI / 4) * i + Math.PI / 8;
    return `${(28 + 28 * Math.cos(a)).toFixed(1)},${(28 + 28 * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points={pts} fill="var(--color-accent)" {...stroke} />
      <rect x="12" y="23" width="32" height="10" rx="4" fill="var(--color-surface)" />
    </g>
  );
}

/** A round yellow alert badge with an exclamation mark. `x`, `y` is the centre. */
export function AlertBadge({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--color-sun)" {...stroke} />
      <path d={`M0 ${-r * 0.5} V${r * 0.12}`} stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle cy={r * 0.5} r="3" fill={INK} />
    </g>
  );
}

/** A tick on a teal disc. `x`, `y` is the centre. */
function TickBadge({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="24" fill="var(--color-teal)" {...stroke} />
      <path
        d="M-11 1 L-3 10 L12 -8"
        fill="none"
        stroke="var(--color-surface)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A hot oven seen from the side, 150 wide and 150 high. */
function Oven({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="100" y="-24" width="24" height="30" fill="var(--color-ink-subtle)" {...stroke} />
      <rect width="150" height="150" rx="14" fill="var(--color-ink-subtle)" {...stroke} />
      <rect
        x="16"
        y="36"
        width="86"
        height="78"
        rx="10"
        fill="var(--color-accent-shadow)"
        {...stroke}
      />
      <path
        d="M59 106 C36 98 38 76 52 66 C54 78 62 78 62 62 C80 74 86 94 59 106 Z"
        fill="var(--color-sun)"
        stroke="var(--color-sun-shadow)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="122" cy="52" r="9" fill="var(--color-accent)" {...thin} />
      <circle cx="122" cy="88" r="9" fill="var(--color-sun-shadow)" {...thin} />
    </g>
  );
}

function HeatWaves({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      fill="none"
      stroke="var(--color-accent)"
      strokeWidth="5"
      strokeLinecap="round"
    >
      {[0, 26, 52].map((dx) => (
        <path key={dx} d={`M${dx} 40 C${dx - 10} 26 ${dx + 10} 14 ${dx} 0`} />
      ))}
    </g>
  );
}

/** A small tile for one step the robot follows. `kind` picks the picture. */
function StepTile({ x, y, kind }: { x: number; y: number; kind: "grab" | "turn" | "put" }) {
  const line = {
    fill: "none",
    stroke: INK,
    strokeWidth: 6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  return (
    <Pop x={x} y={y}>
      <rect width="84" height="84" rx="16" fill="var(--color-surface)" {...stroke} />
      {kind === "grab" && (
        <g>
          <rect x="22" y="48" width="40" height="24" rx="5" fill="var(--color-amber)" {...thin} />
          <path d="M42 42 V14 M30 26 L42 12 L54 26" {...line} />
        </g>
      )}
      {kind === "turn" && (
        <g>
          <path d="M24 56 A20 20 0 1 1 60 56" {...line} />
          <path d="M50 62 L60 56 L66 66" {...line} />
        </g>
      )}
      {kind === "put" && (
        <g>
          <rect x="20" y="56" width="44" height="16" rx="5" fill="var(--color-amber)" {...thin} />
          <path d="M42 12 V42 M30 30 L42 44 L54 30" {...line} />
        </g>
      )}
    </Pop>
  );
}

/** Two arrows chasing each other: "again and again". 56 wide. */
function RepeatMark({ x, y }: { x: number; y: number }) {
  const line = {
    fill: "none",
    stroke: INK,
    strokeWidth: 5,
    strokeLinecap: "round",
  } as const;
  return (
    <Pop x={x} y={y}>
      <circle cx="28" cy="28" r="28" fill="var(--color-sun-tint)" {...stroke} />
      <path d="M16 30 A13 13 0 0 1 38 19" {...line} />
      <path
        d="M32 12 L42 19 L32 26 Z"
        fill={INK}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M40 26 A13 13 0 0 1 18 37" {...line} />
      <path
        d="M24 44 L14 37 L24 30 Z"
        fill={INK}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Pop>
  );
}

/** A checklist panel with three ticked rows. 120 wide and 110 high. */
function Checklist({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="120" height="110" rx="14" fill="var(--color-surface)" {...stroke} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(14 ${14 + i * 32})`}>
          <rect width="24" height="24" rx="6" fill="var(--color-teal-tint)" {...thin} />
          <path
            d="M5 12 L10 17 L19 6"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="34"
            y="7"
            width={58 - i * 10}
            height="10"
            rx="5"
            fill="var(--color-ink-subtle)"
          />
        </g>
      ))}
    </Pop>
  );
}

function Magnifier({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <path d="M44 44 L68 68" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <circle cx="26" cy="26" r="26" fill="var(--color-teal-tint)" opacity="0.85" {...stroke} />
    </Pop>
  );
}

function Table({ x, y, w }: { x: number; y: number; w: number }) {
  const legH = 248 - y - 14;
  return (
    <Pop x={x} y={y}>
      <rect width={w} height="14" rx="6" fill="var(--color-sun-shadow)" {...stroke} />
      <rect x="10" y="14" width="10" height={legH} fill="var(--color-sun-shadow)" {...thin} />
      <rect x={w - 20} y="14" width="10" height={legH} fill="var(--color-sun-shadow)" {...thin} />
    </Pop>
  );
}

/** A sensor: a small block with a round lens. 60 wide at scale 1. */
function SensorIcon({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect width="60" height="60" rx="12" fill="var(--color-ink-subtle)" {...stroke} />
      <circle cx="30" cy="30" r="17" fill="var(--color-surface)" {...stroke} />
      <circle cx="30" cy="30" r="8" fill="var(--color-accent)" {...thin} />
    </g>
  );
}

/** A round tinted plate with something small inside. 80 wide. */
function Plate({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <Pop x={x} y={y}>
      <circle cx="40" cy="40" r="40" fill="var(--color-teal-tint)" {...stroke} />
      {children}
    </Pop>
  );
}

const FLOOR_Y = 248;

export function ShoemakerBoxesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Sam the shoemaker with shoes and heavy boxes. He thinks of a robot arm.",
        "Sam, der Schuhmacher, mit Schuhen und schweren Kartons. Er denkt an einen Roboterarm.",
        "Sam, szewc, z butami i ciężkimi pudłami. Myśli o ramieniu robota.",
      )}
    >
      {step >= 1 && (
        <>
          <Pop x={14} y={40}>
            <CastPerson who="Sam" size={210} mood={step >= 2 ? "sad" : "think"} />
          </Pop>
          <Pop x={270} y={206}>
            <Obj name="shoe" w={96} />
          </Pop>
          <Pop x={380} y={FLOOR_Y - 58}>
            <ShoeBox x={0} y={0} w={80} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop x={470} y={FLOOR_Y - 58}>
            <ShoeBox x={0} y={0} w={80} />
          </Pop>
          <Pop x={425} y={FLOOR_Y - 116}>
            <ShoeBox x={0} y={0} w={80} />
          </Pop>
          <Pop x={515} y={FLOOR_Y - 116}>
            <ShoeBox x={0} y={0} w={80} />
          </Pop>
          <Pop x={470} y={FLOOR_Y - 174}>
            <ShoeBox x={0} y={0} w={80} />
          </Pop>
          <Pop x={4} y={118}>
            <g
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 8 L30 0 L22 16 L38 8" />
              <path d="M2 40 L20 34 L12 50 L30 44" />
            </g>
          </Pop>
        </>
      )}
      {step >= 3 && (
        <Bubble x={220} y={8} w={190} h={112} thought tail="bottom-left">
          <RobotArm x={95} y={104} a1={12} a2={-38} scale={0.45} />
          <text
            x="150"
            y="62"
            fontFamily="var(--font-heading)"
            fontSize="44"
            fontWeight="700"
            fill={INK}
          >
            ?
          </text>
        </Bubble>
      )}
    </DiagramCanvas>
  );
}

export function RobotDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A robot arm follows three steps again and again: pick up, turn, put down.",
        "Ein Roboterarm folgt drei Schritten immer wieder: greifen, drehen, abstellen.",
        "Ramię robota w kółko wykonuje trzy kroki: chwyć, obróć, odstaw.",
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <RobotArm
              x={150}
              y={FLOOR_Y}
              a1={step >= 3 ? 0 : 10}
              a2={step >= 3 ? 0 : -30}
              swing={step >= 3 ? "run" : "off"}
            />
          </Pop>
          <TermChip x={8} y={8} w={190}>
            {txt(lang, "robot", "Roboter", "robot")}
          </TermChip>
        </>
      )}
      {step >= 2 && (
        <>
          <StepTile x={300} y={16} kind="grab" />
          <Arrow from={[390, 58]} to={[408, 58]} color={INK} width={5} head={11} />
          <StepTile x={414} y={16} kind="turn" />
          <Arrow from={[504, 58]} to={[522, 58]} color={INK} width={5} head={11} />
          <StepTile x={528} y={16} kind="put" />
        </>
      )}
      {step >= 3 && (
        <>
          <Pop x={300} y={FLOOR_Y - 90}>
            <Belt x={0} y={60} w={316} />
            <ShoeBox x={10} y={4} w={80} />
            <ShoeBox x={118} y={4} w={80} />
            <ShoeBox x={226} y={4} w={80} />
          </Pop>
          <RepeatMark x={440} y={108} />
        </>
      )}
      {step >= 4 && (
        <TermChip x={350} y={214} w={250}>
          {txt(lang, "automation", "Automation", "automatyzacja")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function HotJobDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A hot oven. The robot arm does the hot job while Sam stays safe.",
        "Ein heißer Ofen. Der Roboterarm macht die heiße Arbeit, während Sam sicher bleibt.",
        "Gorący piec. Ramię robota wykonuje gorącą pracę, a Sam jest bezpieczny.",
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <Oven x={300} y={FLOOR_Y - 150} />
          </Pop>
          <HeatWaves x={318} y={FLOOR_Y - 226} />
          <Pop x={196} y={90}>
            <path
              d="M32 4 L62 56 H2 Z"
              fill="var(--color-sun)"
              stroke={INK}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M32 24 V40" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <circle cx="32" cy="48" r="3" fill={INK} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop>
            <RobotArm x={90} y={FLOOR_Y} a1={52} a2={-18} />
          </Pop>
          <Pop x={196} y={FLOOR_Y - 100}>
            <rect width="82" height="12" rx="5" fill="var(--color-ink-subtle)" {...thin} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop x={468} y={52}>
            <CastPerson who="Sam" size={190} mood="happy" />
          </Pop>
          <Pop>
            <TickBadge x={556} y={40} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

export function SensorDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A robot arm, a doorway with light beams and Sam. The sensor stops the robot when Sam steps in.",
        "Ein Roboterarm, eine Tür mit Lichtstrahlen und Sam. Der Sensor hält den Roboter an, wenn Sam eintritt.",
        "Ramię robota, drzwi z wiązkami światła i Sam. Czujnik zatrzymuje robota, gdy Sam wchodzi.",
      )}
    >
      <Pop>
        <RobotArm
          x={120}
          y={FLOOR_Y}
          a1={step >= 4 ? 28 : 18}
          a2={-22}
          swing={step >= 4 ? "paused" : "run"}
        />
      </Pop>
      {step >= 2 && (
        <>
          <Pop>
            <DoorPosts x={300} y={FLOOR_Y - 170} gap={110} beams={step >= 3} />
          </Pop>
          <TermChip x={200} y={4} w={190}>
            {txt(lang, "sensor", "Sensor", "czujnik")}
          </TermChip>
        </>
      )}
      {step < 4 && (
        <Pop x={470} y={60}>
          <CastPerson who="Sam" size={190} mood="think" />
        </Pop>
      )}
      {step >= 4 && (
        <>
          <Pop x={282} y={60}>
            <CastPerson who="Sam" size={190} mood="think" />
          </Pop>
          <Pop>
            <StopSign x={40} y={40} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

export function NewTasksDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "The robot lifts boxes while Sam checks shoes and plans.",
        "Der Roboter hebt Kartons, während Sam Schuhe prüft und plant.",
        "Robot dźwiga pudła, a Sam sprawdza buty i planuje.",
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <RobotArm x={90} y={FLOOR_Y} a1={22} a2={-30} swing="run" />
          </Pop>
          <Pop x={180} y={FLOOR_Y - 58}>
            <ShoeBox x={0} y={0} w={80} />
          </Pop>
          <Pop x={250} y={36}>
            <CastPerson who="Sam" size={210} mood="happy" />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Table x={470} y={206} w={150} />
          <Pop x={490} y={FLOOR_Y - 98}>
            <Obj name="shoe" w={96} />
          </Pop>
          <Magnifier x={540} y={140} />
        </>
      )}
      {step >= 3 && <Checklist x={490} y={20} />}
    </DiagramCanvas>
  );
}

export function TeamDiagram({ lang, step }: DiagramProps) {
  const tilt = [-22, 14, -8];
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A robot repeats a wrong step. Sam fixes it. Robot, sensor and Sam are a team.",
        "Ein Roboter wiederholt einen falschen Schritt. Sam verbessert ihn. Roboter, Sensor und Sam sind ein Team.",
        "Robot powtarza zły krok. Sam go poprawia. Robot, czujnik i Sam to zespół.",
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <RobotArm x={90} y={FLOOR_Y} a1={50} a2={-10} swing="run" />
          </Pop>
          {[190, 270, 350].map((bx, i) => (
            <Pop key={bx} x={bx} y={FLOOR_Y - 50}>
              <g transform={`rotate(${tilt[i]} 28 40)`}>
                <ShoeBox x={0} y={0} w={64} />
              </g>
            </Pop>
          ))}
        </>
      )}
      {step >= 2 && (
        <>
          <Pop x={448} y={56}>
            <CastPerson who="Sam" size={200} mood="think" />
          </Pop>
          <Checklist x={296} y={104} />
        </>
      )}
      {step >= 3 && (
        <>
          <Plate x={40} y={4}>
            <RobotArm x={40} y={72} a1={10} a2={-30} scale={0.3} />
          </Plate>
          <Plate x={140} y={4}>
            <SensorIcon x={14} y={14} scale={0.87} />
          </Plate>
          <Plate x={240} y={4}>
            <CastPerson who="Sam" x={5} y={5} size={70} mood="happy" />
          </Plate>
          <Label x={80} y={110}>
            {txt(lang, "robot", "Roboter", "robot")}
          </Label>
          <Label x={180} y={110}>
            {txt(lang, "sensor", "Sensor", "czujnik")}
          </Label>
          <Label x={280} y={110}>
            Sam
          </Label>
        </>
      )}
    </DiagramCanvas>
  );
}
