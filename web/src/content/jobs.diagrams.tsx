import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import type { Mood } from "../components/icons";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";

const txt = (lang: Lang, en: string, de: string, pl: string) =>
  lang === "en" ? en : lang === "de" ? de : pl;

/** The story child has a name that fits each language. */
export const heroName = (lang: Lang) => txt(lang, "Aish", "Mia", "Zofia");

const line = {
  stroke: "var(--color-ink)",
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** The ground strip the story people and lamps stand on. */
export function Street() {
  return <rect x="14" y="230" width="612" height="44" rx="22" fill="var(--color-surface-sunken)" />;
}

/** A street lamp. Gas lamps have an amber hood. Electric lamps are sun colored, lit or not. */
export function Lamp({
  x,
  y,
  electric = false,
  lit = true,
}: {
  x: number;
  y: number;
  electric?: boolean;
  lit?: boolean;
}) {
  const glass = electric && lit ? "var(--color-sun-tint)" : "var(--color-surface)";
  return (
    <g transform={`translate(${x} ${y})`}>
      {electric && lit && <circle cx="28" cy="64" r="44" fill="var(--color-sun)" opacity="0.28" />}
      <path d="M28 170 V82" fill="none" {...line} />
      <path
        d="M12 46 Q28 8 44 46"
        fill={electric ? "var(--color-teal)" : "var(--color-amber)"}
        {...line}
      />
      <rect x="8" y="46" width="40" height="36" rx="8" fill={glass} {...line} />
      {!electric && <path d="M28 52 Q20 64 28 76 Q36 64 28 52Z" fill="var(--color-accent)" />}
      {electric && lit && (
        <path
          d="M17 64 H39"
          stroke="var(--color-sun-shadow)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      )}
      <path d="M6 170 H50" fill="none" {...line} />
    </g>
  );
}

export function Book({ x, y, open = false }: { x: number; y: number; open?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={open ? "M0 18 Q42 0 84 18 V90 Q42 72 0 90 Z" : "M8 12 H78 V94 H8 Z"}
        fill="var(--color-sun-tint)"
        {...line}
      />
      {open && <path d="M42 14 V78" {...line} />}
      <path
        d="M18 38 H66 M18 56 H58"
        fill="none"
        stroke="var(--color-ink-subtle)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  );
}

export function Turbine({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M60 176 L72 68 H88 L100 176 Z" fill="var(--color-surface)" {...line} />
      <circle cx="80" cy="56" r="13" fill="var(--color-teal)" {...line} />
      <path d="M80 43 L80 4 M68 62 L28 82 M92 62 L132 82" fill="none" {...line} />
    </g>
  );
}

export function Phone({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="82" height="132" rx="16" fill="var(--color-teal-tint)" {...line} />
      <rect x="12" y="18" width="58" height="78" rx="7" fill="var(--color-surface)" {...line} />
      <circle cx="41" cy="112" r="5" fill="var(--color-ink)" />
      <path
        d="M24 54 H58 M24 70 H46"
        stroke="var(--color-teal)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  );
}

function Hero({
  lang,
  x = 30,
  y = 10,
  size = 230,
  mood = "happy",
  name = true,
}: {
  lang: Lang;
  x?: number;
  y?: number;
  size?: number;
  mood?: Mood;
  name?: boolean;
}) {
  return (
    <>
      <Pop x={x} y={y}>
        <CastPerson who="Mira" size={size} mood={mood} />
      </Pop>
      {name && (
        <Label x={x + size / 2} y={y + size + 24}>
          {heroName(lang)}
        </Label>
      )}
    </>
  );
}

const LAMP_X = [270, 370, 470];

export function LampStreetDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Aish lights the gas lamps on Lamp Street.",
        "Mia zündet die Gaslampen in der Lampenstraße an.",
        "Zofia zapala gazowe lampy na Ulicy Latarni.",
      )}
    >
      <Street />
      {step >= 1 && LAMP_X.map((x) => <Lamp key={x} x={x} y={62} />)}
      {step >= 2 && <Hero lang={lang} />}
      {step >= 3 && (
        <TermChip x={330} y={6} w={290}>
          {txt(lang, "lamplighter", "Lampenanzünderin", "zapalaczka lamp")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function SwitchOnDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Electric lamps switch on by themselves and the lamplighter job is gone.",
        "Elektrische Lampen gehen von allein an und die Arbeit der Lampenanzünderin ist weg.",
        "Lampy elektryczne zapalają się same, a praca zapalaczki lamp zniknęła.",
      )}
    >
      <Street />
      {step >= 1 && LAMP_X.map((x) => <Lamp key={x} x={x} y={62} electric lit={step >= 2} />)}
      {step >= 3 && (
        <TermChip x={330} y={6} w={290}>
          {txt(lang, "automation", "Automatisierung", "automatyzacja")}
        </TermChip>
      )}
      {step >= 4 && <Hero lang={lang} mood="sad" />}
    </DiagramCanvas>
  );
}

export function LearnDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Aish reads a book and learns to mend electric lamps.",
        "Mia liest ein Buch und lernt, elektrische Lampen zu reparieren.",
        "Zofia czyta książkę i uczy się naprawiać lampy elektryczne.",
      )}
    >
      <Street />
      {step >= 1 && <Hero lang={lang} mood="think" />}
      {step >= 2 && (
        <Pop x={270} y={96}>
          <Book x={0} y={0} open={step >= 3} />
        </Pop>
      )}
      {step >= 3 && <Arrow from={[370, 140]} to={[430, 140]} color="var(--color-teal)" />}
      {step >= 3 && <Lamp x={470} y={62} electric />}
      {step >= 3 && (
        <TermChip x={340} y={6} w={280}>
          {txt(lang, "electrician", "Elektrikerin", "elektryk")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function NewJobsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Aish looks after a wind turbine and makes a phone app.",
        "Mia kümmert sich um ein Windrad und baut eine Handy-App.",
        "Zofia opiekuje się turbiną wiatrową i robi aplikację na telefon.",
      )}
    >
      <Street />
      {step >= 1 && <Turbine x={190} y={44} />}
      {step >= 2 && <Hero lang={lang} x={20} y={40} size={200} />}
      {step >= 3 && <Phone x={430} y={78} />}
      {step >= 4 && (
        <TermChip x={380} y={10} w={240}>
          {txt(lang, "new jobs", "neue Berufe", "nowe zawody")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function LearningPathDiagram({ lang, step }: DiagramProps) {
  const labels = [
    txt(lang, "try", "probieren", "próbuj"),
    txt(lang, "learn", "lernen", "ucz się"),
    txt(lang, "make", "bauen", "twórz"),
  ];
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Aish tries, learns and makes new things.",
        "Mia probiert, lernt und baut neue Dinge.",
        "Zofia próbuje, uczy się i tworzy nowe rzeczy.",
      )}
    >
      <Street />
      {step >= 1 && <Hero lang={lang} y={30} size={210} />}
      {labels.map(
        (label, index) =>
          step >= index + 1 && (
            <Pop key={label} x={250 + index * 130} y={64}>
              <circle
                cx="40"
                cy="40"
                r="40"
                fill={index === 1 ? "var(--color-sun-tint)" : "var(--color-teal-tint)"}
                {...line}
              />
              <text x="40" y="52" textAnchor="middle" className="diagram-name">
                {index + 1}
              </text>
              <text x="40" y="106" textAnchor="middle" className="diagram-name">
                {label}
              </text>
            </Pop>
          ),
      )}
      {step >= 2 && <Arrow from={[334, 104]} to={[374, 104]} color="var(--color-teal)" />}
      {step >= 3 && <Arrow from={[464, 104]} to={[504, 104]} color="var(--color-teal)" />}
      {step >= 4 && (
        <TermChip x={290} y={186} w={300}>
          {txt(lang, "lifelong learning", "lebenslang lernen", "nauka na całe życie")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
