import type { ReactNode } from "react";
import { CastPerson } from "../components/cast";
import { DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import { Obj, objHeight } from "./money.kit";

const txt = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  lang === "en" ? en : lang === "de" ? de : pl;

const stroke = {
  stroke: "var(--color-ink)",
  strokeWidth: 3,
  strokeLinejoin: "round",
} as const;

const line = {
  fill: "none",
  stroke: "var(--color-ink-muted)",
  strokeWidth: 5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** The helper machine of this lesson, about 100 wide and 122 high. Drawn here, in the kit's flat style. */
export function Helper({
  x = 0,
  y = 0,
  scale = 1,
  mood = "happy",
}: {
  x?: number;
  y?: number;
  scale?: number;
  mood?: "happy" | "flat";
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M50 14 L50 2" fill="none" {...stroke} strokeLinecap="round" />
      <circle cx="50" cy="4" r="6" fill="var(--color-sun)" {...stroke} />
      <rect
        x="2"
        y="62"
        width="14"
        height="30"
        rx="7"
        fill="var(--color-teal-shadow)"
        {...stroke}
      />
      <rect
        x="84"
        y="62"
        width="14"
        height="30"
        rx="7"
        fill="var(--color-teal-shadow)"
        {...stroke}
      />
      <rect x="14" y="52" width="72" height="52" rx="12" fill="var(--color-teal)" {...stroke} />
      <rect
        x="32"
        y="64"
        width="36"
        height="22"
        rx="6"
        fill="var(--color-sun-tint)"
        {...stroke}
        strokeWidth={2}
      />
      <circle cx="42" cy="75" r="4" fill="var(--color-accent)" />
      <circle cx="58" cy="75" r="4" fill="var(--color-teal)" />
      <rect
        x="20"
        y="14"
        width="60"
        height="40"
        rx="14"
        fill="var(--color-teal-tint)"
        {...stroke}
      />
      <circle cx="39" cy="32" r="5" fill="var(--color-ink)" />
      <circle cx="61" cy="32" r="5" fill="var(--color-ink)" />
      {mood === "happy" ? (
        <path
          d="M40 43 Q50 50 60 43"
          fill="none"
          {...stroke}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      ) : (
        <path d="M42 45 L58 45" fill="none" {...stroke} strokeWidth={2.5} strokeLinecap="round" />
      )}
      <circle cx="30" cy="110" r="10" fill="var(--color-ink-muted)" {...stroke} />
      <circle cx="70" cy="110" r="10" fill="var(--color-ink-muted)" {...stroke} />
    </g>
  );
}

/** A heart, about 60 wide and 52 high. */
export function Heart({
  x = 0,
  y = 0,
  scale = 1,
  faded = false,
}: {
  x?: number;
  y?: number;
  scale?: number;
  faded?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={faded ? 0.3 : 1}>
      <path
        d="M30 52 C6 34 4 12 20 10 C26 9 30 13 30 17 C30 13 34 9 40 10 C56 12 54 34 30 52 Z"
        fill="var(--color-accent)"
        {...stroke}
      />
    </g>
  );
}

/** A light bulb with rays, about 100 wide and 100 high. */
export function Bulb({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g stroke="var(--color-sun-shadow)" strokeWidth="4" strokeLinecap="round">
        <path d="M50 0 L50 -12" />
        <path d="M14 14 L6 6" />
        <path d="M86 14 L94 6" />
        <path d="M2 52 L-10 52" />
        <path d="M98 52 L110 52" />
      </g>
      <circle cx="50" cy="48" r="34" fill="var(--color-sun)" {...stroke} />
      <path d="M38 52 Q50 38 62 52" fill="none" {...stroke} strokeWidth={3} strokeLinecap="round" />
      <rect
        x="36"
        y="80"
        width="28"
        height="18"
        rx="5"
        fill="var(--color-ink-subtle)"
        {...stroke}
      />
    </g>
  );
}

/** A kite with a tail, about 60 wide and 170 high. */
export function Kite({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M30 80 Q10 110 34 130 Q50 146 40 170" fill="none" {...stroke} strokeWidth={2.5} />
      <path d="M30 0 L56 30 L30 80 L4 30 Z" fill="var(--color-accent)" {...stroke} />
      <path
        d="M30 0 L30 80 M4 30 L56 30"
        fill="none"
        stroke="var(--color-sun-tint)"
        strokeWidth="3"
      />
    </g>
  );
}

/** One garden flower. (x, y) is the foot of the stem. `flat` squashes it, as if the helper rolled over it. */
export function Flower({ x = 0, y = 0, flat = false }: { x?: number; y?: number; flat?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={flat ? "rotate(14) scale(1.25 0.3)" : undefined} opacity={flat ? 0.7 : 1}>
        <path
          d="M0 0 L0 -34"
          fill="none"
          stroke="var(--color-teal-shadow)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle
          cx="0"
          cy="-42"
          r="11"
          fill={flat ? "var(--color-ink-subtle)" : "var(--color-accent)"}
          {...stroke}
          strokeWidth={2.5}
        />
        <circle cx="0" cy="-42" r="4.5" fill="var(--color-sun)" />
      </g>
    </g>
  );
}

function StoneAxe({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="44"
        y="-2"
        width="12"
        height="86"
        rx="5"
        fill="var(--color-accent-shadow)"
        {...stroke}
      />
      <path
        d="M10 14 Q30 -6 52 4 L58 36 Q34 46 14 38 Z"
        fill="var(--color-stone-locked)"
        {...stroke}
      />
    </g>
  );
}

function SteamEngine({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle
        cx="26"
        cy="12"
        r="7"
        fill="var(--color-surface-sunken)"
        {...stroke}
        strokeWidth={2.5}
      />
      <circle
        cx="40"
        cy="2"
        r="5"
        fill="var(--color-surface-sunken)"
        {...stroke}
        strokeWidth={2.5}
      />
      <rect x="16" y="22" width="14" height="26" fill="var(--color-ink-muted)" {...stroke} />
      <rect x="6" y="40" width="88" height="34" rx="14" fill="var(--color-accent)" {...stroke} />
      <rect x="66" y="22" width="26" height="34" rx="4" fill="var(--color-teal)" {...stroke} />
      <circle cx="26" cy="82" r="13" fill="var(--color-sun)" {...stroke} />
      <circle cx="74" cy="82" r="13" fill="var(--color-sun)" {...stroke} />
    </g>
  );
}

function Computer({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="6" y="6" width="88" height="62" rx="8" fill="var(--color-ink-muted)" {...stroke} />
      <rect
        x="14"
        y="14"
        width="72"
        height="46"
        rx="4"
        fill="var(--color-teal-tint)"
        {...stroke}
        strokeWidth={2}
      />
      <path
        d="M24 46 L38 32 L50 42 L74 24"
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="40" y="68" width="20" height="12" fill="var(--color-ink-muted)" {...stroke} />
      <rect x="24" y="80" width="52" height="8" rx="4" fill="var(--color-ink-muted)" {...stroke} />
    </g>
  );
}

function Notebook({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width="52" height="64" rx="6" fill="var(--color-sun-tint)" {...stroke} />
      <rect x="0" y="0" width="12" height="64" rx="4" fill="var(--color-accent)" {...stroke} />
      {[16, 28, 40].map((ly) => (
        <rect
          key={ly}
          x="20"
          y={ly}
          width="24"
          height="5"
          rx="2.5"
          fill="var(--color-ink-subtle)"
        />
      ))}
    </g>
  );
}

function SignPost({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="26" y="8" width="8" height="52" fill="var(--color-accent-shadow)" {...stroke} />
      <path
        d="M6 10 L40 10 L50 20 L40 30 L6 30 Z"
        fill="var(--color-teal)"
        {...stroke}
        strokeWidth={2.5}
      />
      <path
        d="M54 34 L20 34 L10 44 L20 54 L54 54 Z"
        fill="var(--color-sun)"
        {...stroke}
        strokeWidth={2.5}
      />
    </g>
  );
}

function Helm({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g stroke="var(--color-accent-shadow)" strokeWidth="8" strokeLinecap="round">
        <path d="M0 -44 L0 44" />
        <path d="M-44 0 L44 0" />
        <path d="M-31 -31 L31 31" />
        <path d="M-31 31 L31 -31" />
      </g>
      <circle r="38" fill="none" {...stroke} strokeWidth={9} stroke="var(--color-accent)" />
      <circle r="12" fill="var(--color-sun)" {...stroke} />
    </g>
  );
}

function Talk({
  x,
  y,
  w = 104,
  h = 76,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  children: ReactNode;
}) {
  return (
    <Pop x={x} y={y}>
      <rect width={w} height={h} rx="22" fill="var(--canvas)" {...stroke} />
      {children}
    </Pop>
  );
}

function Ground({ x, w, y = 216 }: { x: number; w: number; y?: number }) {
  return <rect x={x} y={y} width={w} height="10" rx="5" fill="var(--color-teal)" opacity="0.35" />;
}

function Disc({
  cx,
  cy,
  r = 42,
  children,
}: {
  cx: number;
  cy: number;
  r?: number;
  children: ReactNode;
}) {
  return (
    <Pop x={cx} y={cy}>
      <circle r={r} fill="var(--color-sun-tint)" {...stroke} />
      {children}
    </Pop>
  );
}

export function ToolsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A stone axe, a steam engine, a computer and then a helper machine.",
        "Ein Faustkeil, eine Dampfmaschine, ein Computer und dann eine Helfer-Maschine.",
        "Kamienny topór, maszyna parowa, komputer, a potem maszyna pomocnik.",
      )}
    >
      {step >= 1 && (
        <Pop x={30} y={50}>
          <StoneAxe x={0} y={0} />
        </Pop>
      )}
      {step >= 1 && (
        <TermChip x={215} y={214} w={210}>
          {txt(lang, "tool", "Werkzeug", "narzędzie")}
        </TermChip>
      )}
      {step >= 2 && (
        <Pop x={160} y={64}>
          <SteamEngine x={0} y={0} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={300} y={56}>
          <Computer x={0} y={0} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={470} y={46}>
          <Helper scale={1.3} />
        </Pop>
      )}
      {step >= 2 && (
        <g {...line}>
          <path d="M112 106 L142 106 M132 96 L142 106 L132 116" />
          <path d="M268 106 L288 106 M278 96 L288 106 L278 116" />
          {step >= 3 && <path d="M412 106 L448 106 M438 96 L448 106 L438 116" />}
        </g>
      )}
    </DiagramCanvas>
  );
}

export function SpeedDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "The helper machine counts a row of coins fast while Finn is tired.",
        "Die Helfer-Maschine zählt eine Reihe Münzen schnell, während Finn müde ist.",
        "Maszyna pomocnik szybko liczy rząd monet, a Finn jest zmęczony.",
      )}
    >
      <Pop x={20} y={70}>
        <Helper scale={1.3} />
      </Pop>
      {step >= 1 && (
        <g>
          {Array.from({ length: 7 }, (_, i) => (
            <Obj key={i} name="coin" x={190 + i * 38} y={30} w={34} />
          ))}
          <g stroke="var(--color-sun-shadow)" strokeWidth="5" strokeLinecap="round">
            <path d="M156 110 L186 110" />
            <path d="M162 128 L190 128" />
            <path d="M156 146 L186 146" />
          </g>
        </g>
      )}
      {step >= 2 && (
        <Pop x={500} y={70}>
          <CastPerson who="Finn" size={150} mood="sad" />
          <Obj name="coin" x={-10} y={134} w={28} />
          <Obj name="coin" x={20} y={134} w={28} />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Disc cx={260} cy={196}>
            <Obj name="coin" x={-24} y={-24} w={48} />
          </Disc>
          <Disc cx={358} cy={196}>
            <Obj name="fish" x={-30} y={-24} w={34} />
            <Obj name="fish" x={-8} y={-2} w={34} />
          </Disc>
          <Disc cx={456} cy={196}>
            <Notebook x={-26} y={-32} />
          </Disc>
        </>
      )}
      {step >= 4 && (
        <Pop x={560} y={20}>
          <circle cx="28" cy="28" r="26" fill="var(--color-sun)" {...stroke} />
          <text
            x="28"
            y="40"
            textAnchor="middle"
            fontFamily="var(--font-heading)"
            fontSize="34"
            fontWeight="700"
            fill="var(--color-ink)"
          >
            ?
          </text>
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function EmpathyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Pim is sad about a lost kite. The machine cannot feel it, but Bea sits down with Pim.",
        "Pim ist traurig über den Drachen. Die Maschine fühlt es nicht, aber Bea setzt sich zu Pim.",
        "Pim jest smutny po stracie latawca. Maszyna tego nie czuje, ale Bea siada obok Pima.",
      )}
    >
      <Ground x={150} w={470} />
      {step >= 1 && <Kite x={560} y={4} scale={0.6} />}
      {step >= 1 && (
        <CastPerson who="Pim" x={250} y={70} size={160} mood={step >= 4 ? "happy" : "sad"} />
      )}
      {step >= 2 && (
        <>
          <Pop x={10} y={96}>
            <Helper scale={1.05} mood="flat" />
          </Pop>
          <Talk x={10} y={8}>
            <g transform="translate(34 6) scale(0.4)">
              <Kite />
            </g>
            <path
              d="M24 56 L80 18"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </Talk>
        </>
      )}
      {step >= 3 && <CastPerson who="Bea" x={380} y={78} size={150} mood="happy" />}
      {step >= 4 && (
        <Pop x={345} y={10}>
          <Heart scale={0.9} />
        </Pop>
      )}
      {step >= 4 && (
        <TermChip x={415} y={226} w={210}>
          {txt(lang, "empathy", "Mitgefühl", "empatia")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function CreativityDiagram({ lang, step }: DiagramProps) {
  const people = ["Finn", "Bea", "Sam"] as const;
  const ideas = ["fish", "bread", "shoe"] as const;
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Finn thinks of fish, Bea of bread, Sam of shoes. Together they get one new idea.",
        "Finn denkt an Fische, Bea an Brot, Sam an Schuhe. Zusammen haben sie eine neue Idee.",
        "Finn myśli o rybach, Bea o chlebie, Sam o butach. Razem mają jeden nowy pomysł.",
      )}
    >
      <Ground x={10} w={470} />
      {people.map((who, i) =>
        step >= 1 ? (
          <CastPerson
            key={who}
            who={who}
            x={20 + i * 150}
            y={78}
            size={150}
            mood={step >= 3 ? "happy" : "think"}
          />
        ) : null,
      )}
      {people.map((who, i) =>
        step >= 2 ? (
          <Talk key={who} x={45 + i * 150} y={2} w={100} h={72}>
            <Obj name={ideas[i]} x={20} y={36 - objHeight(ideas[i], 60) / 2} w={60} />
          </Talk>
        ) : null,
      )}
      {step >= 3 && (
        <>
          <g {...line}>
            <path d="M490 130 L528 130 M518 120 L528 130 L518 140" />
          </g>
          <Pop x={535} y={72}>
            <Bulb scale={1} />
          </Pop>
        </>
      )}
      {step >= 4 && (
        <TermChip x={330} y={226} w={290}>
          {txt(lang, "creativity", "Kreativität", "kreatywność")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function ValuesDiagram({ lang, step }: DiagramProps) {
  const flat = step >= 2 && step < 4;
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "The fastest way for the bread goes through Pip's flowers. Bea picks the way around.",
        "Der schnellste Weg für das Brot führt durch Pips Blumen. Bea wählt den Weg außen herum.",
        "Najszybsza droga dla chleba prowadzi przez kwiaty Pipa. Bea wybiera drogę naokoło.",
      )}
    >
      <Ground x={10} w={620} y={226} />
      <Pop x={20} y={124}>
        <Helper scale={0.85} />
        <Obj name="bread" x={4} y={-26} w={62} />
      </Pop>
      <Pop x={548} y={140}>
        <rect x="6" y="30" width="70" height="56" fill="var(--color-sun-tint)" {...stroke} />
        <path d="M-4 32 L12 6 L70 6 L86 32 Z" fill="var(--color-accent)" {...stroke} />
      </Pop>
      {step >= 2 && (
        <>
          <Pop>
            <ellipse cx="320" cy="208" rx="96" ry="22" fill="var(--color-meadow)" {...stroke} />
            <Flower x={278} y={210} flat={flat} />
            <Flower x={320} y={216} flat={flat} />
            <Flower x={362} y={210} flat={flat} />
          </Pop>
          <Pop>
            <path
              d="M130 190 L500 190"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="14 12"
              opacity={step >= 4 ? 0.3 : 1}
            />
          </Pop>
          <CastPerson who="Pip" x={370} y={97} size={140} mood={step >= 4 ? "happy" : "sad"} />
        </>
      )}
      {step >= 3 && <CastPerson who="Bea" x={150} y={97} size={140} mood="think" />}
      {step >= 4 && (
        <>
          <path
            className="arrow-line"
            d="M135 180 L190 84 L450 84 L498 168"
            pathLength={1}
            fill="none"
            stroke="var(--color-teal)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon
            className="arrow-head"
            points="504,178 503,154 483,165"
            fill="var(--color-teal)"
            stroke="var(--color-teal)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <TermChip x={225} y={0} w={190}>
            {txt(lang, "values", "Werte", "wartości")}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}

export function TeamDiagram({ lang, step }: DiagramProps) {
  const people = ["Finn", "Bea", "Sam"] as const;
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "The helper machine and three people work as a team. People bring care, ideas and good choices.",
        "Die Helfer-Maschine und drei Menschen arbeiten im Team. Menschen bringen Fürsorge, Ideen und gute Entscheidungen.",
        "Maszyna pomocnik i troje ludzi pracują w zespole. Ludzie wnoszą troskę, pomysły i dobre decyzje.",
      )}
    >
      <Ground x={10} w={620} y={226} />
      <Pop x={20} y={98}>
        <Helper scale={1.05} />
      </Pop>
      {step >= 1 && (
        <g stroke="var(--color-sun-shadow)" strokeWidth="5" strokeLinecap="round">
          <path d="M16 138 L2 138" />
          <path d="M14 156 L0 156" />
        </g>
      )}
      {step >= 2 &&
        people.map((who, i) => (
          <CastPerson key={who} who={who} x={330 + i * 100} y={88} size={150} />
        ))}
      {step >= 2 && (
        <>
          <Disc cx={405} cy={42} r={34}>
            <Heart x={-24} y={-22} scale={0.8} />
          </Disc>
          <Disc cx={505} cy={42} r={34}>
            <Bulb x={-22} y={-24} scale={0.44} />
          </Disc>
          <Disc cx={605} cy={42} r={34}>
            <SignPost x={-24} y={-27} scale={0.8} />
          </Disc>
        </>
      )}
      {step >= 3 && (
        <TermChip x={20} y={4} w={290}>
          {txt(lang, "human edge", "menschlicher Vorteil", "ludzka przewaga")}
        </TermChip>
      )}
      {step >= 4 && (
        <Pop x={235} y={160}>
          <Helm x={0} y={0} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}
