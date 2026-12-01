import type { ReactNode } from "react";
import { Bubble, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import coinUrl from "../kit/objects/coin.svg";

const INK = "var(--color-ink)";
const PAPER = "var(--color-surface)";
const TEAL = "var(--color-teal)";
const SEA = "var(--color-sea)";
const ACCENT = "var(--color-accent)";
const ACCENT_TINT = "var(--color-accent-tint)";
const SUN = "var(--color-sun)";
const SUN_TINT = "var(--color-sun-tint)";
const AMBER = "var(--color-amber)";
const RIVER = "var(--color-river)";
const MEADOW = "var(--color-meadow)";
const GROUND = "var(--color-surface-sunken)";

const pick = (en: string, de: string, pl: string, lang: DiagramProps["lang"]) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

const LABEL_STYLE = {
  fill: INK,
  fontFamily: "var(--font-heading)",
  fontSize: 20,
  fontWeight: 700,
} as const;

/** A small label pill. */
function Tag({ x, y, w, children }: { x: number; y: number; w: number; children: string }) {
  return (
    <Pop x={x} y={y}>
      <rect width={w} height={36} rx={18} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <text x={w / 2} y={25} textAnchor="middle" style={{ ...LABEL_STYLE, fontSize: 18 }}>
        {children}
      </text>
    </Pop>
  );
}

/** A red sandstone building with three arches and a dome. `x`, `y` is the top left of a 200 wide box. */
export function Pavilion({ x, y, size = 200 }: { x: number; y: number; size?: number }) {
  const s = size / 200;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      <line x1={100} y1={0} x2={100} y2={20} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path
        d="M60 70 C60 24 140 24 140 70 Z"
        fill={SUN}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <rect
        x={10}
        y={70}
        width={180}
        height={90}
        rx={6}
        fill={ACCENT}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {[40, 100, 160].map((cx) => (
        <path
          key={cx}
          d={`M${cx - 20} 160 L${cx - 20} 112 C${cx - 20} 88 ${cx + 20} 88 ${cx + 20} 112 L${cx + 20} 160 Z`}
          fill={PAPER}
          stroke={INK}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      ))}
    </g>
  );
}

/** A round robed person. The robe colour tells people apart. Optional crown. */
export function Figure({
  x,
  y,
  size = 80,
  robe = TEAL,
  crown,
  muted,
}: {
  x: number;
  y: number;
  size?: number;
  robe?: string;
  crown?: boolean;
  muted?: boolean;
}) {
  const s = size / 80;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true" opacity={muted ? 0.5 : 1}>
      <path
        d="M12 80 C12 50 24 44 40 44 C56 44 68 50 68 80 Z"
        fill={robe}
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      <circle cx={40} cy={28} r={16} fill={AMBER} stroke={INK} strokeWidth={3.5} />
      {crown ? (
        <path
          d="M24 18 L26 4 L33 12 L40 2 L47 12 L54 4 L56 18 Z"
          fill={SUN}
          stroke={INK}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M24 24 C24 6 56 6 56 24 C48 18 32 18 24 24 Z"
          fill={robe}
          stroke={INK}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      )}
      <circle cx={34} cy={30} r={2} fill={INK} />
      <circle cx={46} cy={30} r={2} fill={INK} />
      <path
        d={muted ? "M35 38 L45 38" : "M34 36 Q40 42 46 36"}
        stroke={INK}
        strokeWidth={2.5}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

export type Subject = "philosophy" | "astronomy" | "farming" | "trade";

/** What each scholar brings: a book, a star, a leaf or a roll of cloth. */
export function SubjectIcon({
  kind,
  x,
  y,
  size = 30,
}: {
  kind: Subject;
  x: number;
  y: number;
  size?: number;
}) {
  const s = size / 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      {kind === "philosophy" && (
        <g stroke={INK} strokeWidth={2.5} strokeLinejoin="round">
          <rect x={3} y={4} width={24} height={22} rx={3} fill={PAPER} />
          <path d="M8 11 H22 M8 16 H22 M8 21 H16" fill="none" strokeLinecap="round" />
        </g>
      )}
      {kind === "astronomy" && (
        <polygon
          points="15,2 19,11 28,12 21,18 23,27 15,22 7,27 9,18 2,12 11,11"
          fill={SUN}
          stroke={INK}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
      )}
      {kind === "farming" && (
        <g stroke={INK} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round">
          <path d="M15 28 V12" fill="none" />
          <path d="M15 20 C15 8 22 4 27 3 C28 13 24 20 15 20 Z" fill={MEADOW} />
          <path d="M15 24 C15 16 10 12 3 11 C3 19 8 24 15 24 Z" fill={MEADOW} />
        </g>
      )}
      {kind === "trade" && (
        <g stroke={INK} strokeWidth={2.5} strokeLinejoin="round">
          <rect x={3} y={6} width={24} height={20} rx={10} fill={ACCENT_TINT} />
          <path d="M3 16 H27" fill="none" />
        </g>
      )}
    </g>
  );
}

export const SUBJECT_ROBE: Record<Subject, string> = {
  philosophy: TEAL,
  astronomy: SEA,
  farming: ACCENT,
  trade: AMBER,
};

/** A Mughal dome like the Taj Mahal: a big dome, two small ones, and a block. */
function Domes({ x, y, size = 150 }: { x: number; y: number; size?: number }) {
  const s = size / 150;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      <rect
        x={10}
        y={80}
        width={130}
        height={56}
        rx={5}
        fill={PAPER}
        stroke={INK}
        strokeWidth={4}
      />
      <path
        d="M40 80 C40 30 110 30 110 80 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <line x1={75} y1={16} x2={75} y2={36} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M14 80 C14 62 34 62 34 80 Z" fill={SUN} stroke={INK} strokeWidth={3} />
      <path d="M116 80 C116 62 136 62 136 80 Z" fill={SUN} stroke={INK} strokeWidth={3} />
      <path
        d="M64 136 L64 108 C64 92 86 92 86 108 L86 136 Z"
        fill={SEA}
        stroke={INK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
    </g>
  );
}

function Coin({ x, y, size = 44 }: { x: number; y: number; size?: number }) {
  return <image x={x} y={y} width={size} height={size} href={coinUrl} aria-hidden="true" />;
}

/** A red cross over something that stopped. */
function Cross({ x, y, size = 50 }: { x: number; y: number; size?: number }) {
  return (
    <g stroke={ACCENT} strokeWidth={8} strokeLinecap="round" aria-hidden="true">
      <line x1={x} y1={y} x2={x + size} y2={y + size} />
      <line x1={x + size} y1={y} x2={x} y2={y + size} />
    </g>
  );
}

function Ground({ y = 232 }: { y?: number }) {
  return <rect x={0} y={y} width={640} height={280 - y} fill={GROUND} />;
}

/** Beat 1: one big realm under one ruler. */
export function RealmDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={pick("A big realm", "Ein großes Reich", "Wielkie państwo", lang)}>
      <Ground />
      {step >= 3 && (
        <Pop>
          <path
            d="M30 232 L90 130 L130 188 L170 120 L240 232 Z"
            fill={SEA}
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path
            d="M170 120 L150 152 L170 146 L186 158 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <path
            d="M240 232 C280 214 270 250 320 236 C350 228 352 270 400 262 L400 280 L240 280 Z"
            fill={RIVER}
            stroke={INK}
            strokeWidth={3}
          />
        </Pop>
      )}
      {step >= 1 && (
        <Pop>
          <Pavilion x={250} y={62} size={190} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop>
          <path
            d="M470 258 L560 258 L548 276 L482 276 Z"
            fill={AMBER}
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <line x1={515} y1={258} x2={515} y2={212} stroke={INK} strokeWidth={4} />
          <path
            d="M515 214 L548 252 L515 252 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </Pop>
      )}
      {step >= 4 && (
        <Pop>
          <rect
            x={470}
            y={90}
            width={110}
            height={30}
            rx={4}
            fill={SUN_TINT}
            stroke={INK}
            strokeWidth={3.5}
          />
          <path d="M470 105 H580" stroke={ACCENT} strokeWidth={4} />
          <rect
            x={470}
            y={126}
            width={110}
            height={30}
            rx={4}
            fill={PAPER}
            stroke={INK}
            strokeWidth={3.5}
          />
          <path d="M470 141 H580" stroke={SEA} strokeWidth={4} />
        </Pop>
      )}
      {step >= 2 && (
        <TermChip x={210} y={8} w={220}>
          {pick("empire", "Großreich", "imperium", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: Akbar. Force alone does not work. Laws, taxes and helpers do. */
export function AkbarDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={pick("Emperor Akbar", "Kaiser Akbar", "Cesarz Akbar", lang)}>
      <Ground />
      {step >= 1 && (
        <Pop>
          <rect
            x={246}
            y={188}
            width={148}
            height={44}
            rx={8}
            fill={ACCENT}
            stroke={INK}
            strokeWidth={4}
          />
          <Figure x={250} y={96} size={140} robe={TEAL} crown />
          <text x={320} y={264} textAnchor="middle" style={LABEL_STYLE}>
            Akbar
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <Pop>
          <g transform="translate(60 80) rotate(-30 60 60)">
            <rect
              x={56}
              y={6}
              width={14}
              height={78}
              rx={5}
              fill={PAPER}
              stroke={INK}
              strokeWidth={4}
            />
            <rect
              x={38}
              y={82}
              width={50}
              height={10}
              rx={4}
              fill={SUN}
              stroke={INK}
              strokeWidth={4}
            />
            <rect
              x={54}
              y={90}
              width={18}
              height={30}
              rx={5}
              fill={AMBER}
              stroke={INK}
              strokeWidth={4}
            />
          </g>
          <Cross x={86} y={96} size={70} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop>
          <g aria-hidden="true">
            <path
              d="M525 90 V190 M487 104 H563"
              stroke={INK}
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M487 104 L470 150 M487 104 L504 150 M563 104 L546 150 M563 104 L580 150"
              stroke={INK}
              strokeWidth={3}
              fill="none"
            />
            <path
              d="M466 150 H508 C506 168 468 168 466 150 Z"
              fill={SUN}
              stroke={INK}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
            <path
              d="M542 150 H584 C582 168 544 168 542 150 Z"
              fill={SUN}
              stroke={INK}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
            <rect
              x={473}
              y={196}
              width={104}
              height={44}
              rx={8}
              fill={PAPER}
              stroke={INK}
              strokeWidth={4}
            />
            <path
              d="M489 212 H561 M489 226 H543"
              stroke={INK}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </g>
          <Coin x={414} y={196} size={44} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 3: no tax on pilgrims, advisors from everywhere, truth like a diamond. */
export function FairRulerDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={pick("A fair ruler", "Ein gerechter Herrscher", "Sprawiedliwy władca", lang)}
    >
      <Ground />
      {step >= 1 && (
        <Pop>
          <Figure x={60} y={110} size={110} robe={ACCENT} />
          <line
            x1={186}
            y1={104}
            x2={186}
            y2={228}
            stroke={INK}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <Coin x={200} y={130} size={52} />
          <Cross x={196} y={126} size={60} />
          <text x={120} y={264} textAnchor="middle" style={LABEL_STYLE}>
            {pick("Pilgrim", "Pilger", "Pielgrzym", lang)}
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <Pop>
          <Figure x={330} y={140} size={80} robe={SEA} />
          <Figure x={410} y={140} size={80} robe={AMBER} />
          <Figure x={490} y={140} size={80} robe={TEAL} />
          <Tag x={350} y={238} w={180}>
            {pick("Advisors", "Berater", "Doradcy", lang)}
          </Tag>
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={405} y={18}>
          <polygon
            points="30,0 90,0 120,34 60,100 0,34"
            fill={SEA}
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path
            d="M0 34 H120 M30 0 L40 34 L60 100 M90 0 L80 34 L60 100 M40 34 L60 0 L80 34"
            fill="none"
            stroke={INK}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <polygon points="60,0 80,34 40,34" fill={PAPER} opacity={0.6} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: the House of Wisdom, a table, Thursday, tolerance. */
export function HouseOfWisdomDiagram({ lang, step }: DiagramProps) {
  const subjects: { id: Subject; x: number }[] = [
    { id: "philosophy", x: 150 },
    { id: "astronomy", x: 235 },
    { id: "farming", x: 320 },
    { id: "trade", x: 405 },
  ];
  return (
    <DiagramCanvas
      label={pick("The House of Wisdom", "Das Haus der Weisheit", "Dom Mądrości", lang)}
    >
      <Ground />
      {step >= 1 && (
        <Pop>
          <Pavilion x={30} y={30} size={170} />
          <Tag x={20} y={188} w={190}>
            Ibadat Khana
          </Tag>
        </Pop>
      )}
      {step >= 2 && (
        <Pop>
          {subjects.map((s) => (
            <Figure key={s.id} x={s.x + 60} y={120} size={70} robe={SUBJECT_ROBE[s.id]} />
          ))}
          <ellipse cx={400} cy={214} rx={160} ry={26} fill={SUN} stroke={INK} strokeWidth={4} />
          <ellipse
            cx={400}
            cy={208}
            rx={160}
            ry={22}
            fill={SUN_TINT}
            stroke={INK}
            strokeWidth={4}
          />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={520} y={20}>
          <rect width={100} height={84} rx={12} fill={PAPER} stroke={INK} strokeWidth={4} />
          <rect width={100} height={26} rx={12} fill={ACCENT} stroke={INK} strokeWidth={4} />
          <text x={50} y={66} textAnchor="middle" style={{ ...LABEL_STYLE, fontSize: 26 }}>
            {pick("Thu", "Do", "Czw", lang)}
          </text>
        </Pop>
      )}
      {step >= 4 && (
        <TermChip x={290} y={12} w={220}>
          {pick("tolerance", "Toleranz", "tolerancja", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: the Grand Trunk Road with a well, a rest house, merchants and a quarter pie. */
export function RoadDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={pick("The Grand Trunk Road", "Die Grand Trunk Road", "Grand Trunk Road", lang)}
    >
      <Ground y={180} />
      {step >= 1 && (
        <Pop>
          <path
            d="M0 262 L640 196 L640 232 L0 280 Z"
            fill={AMBER}
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path d="M20 270 L620 214" stroke={PAPER} strokeWidth={4} strokeDasharray="22 16" />
          <Tag x={20} y={110} w={250}>
            Grand Trunk Road
          </Tag>
        </Pop>
      )}
      {step >= 2 && (
        <Pop>
          <rect
            x={300}
            y={110}
            width={90}
            height={62}
            rx={5}
            fill={PAPER}
            stroke={INK}
            strokeWidth={4}
          />
          <path
            d="M290 112 L345 78 L400 112 Z"
            fill={ACCENT}
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path
            d="M334 172 V138 C334 126 356 126 356 138 V172 Z"
            fill={SEA}
            stroke={INK}
            strokeWidth={3}
          />
          <rect x={420} y={150} width={60} height={20} fill={PAPER} stroke={INK} strokeWidth={4} />
          <ellipse cx={450} cy={170} rx={30} ry={11} fill={PAPER} stroke={INK} strokeWidth={4} />
          <ellipse cx={450} cy={150} rx={30} ry={11} fill={RIVER} stroke={INK} strokeWidth={4} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop>
          <rect
            x={90}
            y={196}
            width={120}
            height={36}
            rx={6}
            fill={SUN}
            stroke={INK}
            strokeWidth={4}
          />
          <circle cx={116} cy={240} r={14} fill={PAPER} stroke={INK} strokeWidth={4} />
          <circle cx={184} cy={240} r={14} fill={PAPER} stroke={INK} strokeWidth={4} />
          <circle cx={112} cy={184} r={16} fill={ACCENT} stroke={INK} strokeWidth={3.5} />
          <circle cx={150} cy={182} r={16} fill={SEA} stroke={INK} strokeWidth={3.5} />
          <circle cx={188} cy={184} r={16} fill={AMBER} stroke={INK} strokeWidth={3.5} />
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={560} y={52}>
          <circle r={44} fill={PAPER} stroke={INK} strokeWidth={4} />
          <path
            d="M0 0 L0 -44 A44 44 0 0 1 44 0 Z"
            fill={TEAL}
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

function ListenDots(): ReactNode {
  return (
    <g fill={INK}>
      <circle cx={24} cy={22} r={5} />
      <circle cx={40} cy={22} r={5} />
      <circle cx={56} cy={22} r={5} />
    </g>
  );
}

/** Beat 6: three kinds of ideas mix into something new. */
export function MixDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={pick("Ideas mix", "Ideen vermischen sich", "Pomysły się mieszają", lang)}>
      <Ground />
      {step >= 1 && (
        <Pop>
          <circle
            cx={95}
            cy={128}
            r={52}
            fill={ACCENT}
            fillOpacity={0.7}
            stroke={INK}
            strokeWidth={4}
          />
          <circle
            cx={185}
            cy={128}
            r={52}
            fill={SEA}
            fillOpacity={0.7}
            stroke={INK}
            strokeWidth={4}
          />
          <circle
            cx={140}
            cy={198}
            r={52}
            fill={SUN}
            fillOpacity={0.8}
            stroke={INK}
            strokeWidth={4}
          />
          <text x={74} y={124} textAnchor="middle" style={{ ...LABEL_STYLE, fontSize: 14 }}>
            {pick("Persian", "Persisch", "Perskie", lang)}
          </text>
          <text x={206} y={124} textAnchor="middle" style={{ ...LABEL_STYLE, fontSize: 14 }}>
            {pick("Indian", "Indisch", "Indyjskie", lang)}
          </text>
          <text x={140} y={204} textAnchor="middle" style={{ ...LABEL_STYLE, fontSize: 14 }}>
            {pick("Central Asian", "Zentralasiatisch", "Środkowa Azja", lang)}
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <TermChip x={25} y={2} w={230}>
          {pick("synthesis", "Verschmelzung", "synteza", lang)}
        </TermChip>
      )}
      {step >= 3 && (
        <Pop>
          <Domes x={330} y={100} size={170} />
        </Pop>
      )}
      {step >= 4 && (
        <Pop>
          <g stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
            <path d="M540 150 V100 L580 90 V140" fill="none" />
            <circle cx={532} cy={152} r={12} fill={ACCENT} />
            <circle cx={572} cy={142} r={12} fill={ACCENT} />
            <rect x={530} y={176} width={70} height={54} rx={4} fill={SUN_TINT} />
            <path d="M538 220 L556 198 L568 210 L578 200 L592 220 Z" fill={TEAL} />
            <circle cx={578} cy={190} r={5} fill={SUN} />
          </g>
        </Pop>
      )}
      {step >= 5 && (
        <>
          <Bubble x={340} y={10} w={80} h={44} tail="bottom-left">
            <ListenDots />
          </Bubble>
          <Bubble x={440} y={10} w={80} h={44} tail="bottom-right">
            <ListenDots />
          </Bubble>
        </>
      )}
    </DiagramCanvas>
  );
}
