import { useEffect, useState } from "react";
import type { Lang } from "../progress";
import { CastPerson } from "../components/cast";
import { CheckButton } from "../lesson/toolkit";
import { Flower, Heart, Helper } from "./humanedge.diagrams";
import { Obj } from "./money.kit";
import "./humanedge.css";

export function calcHumanMachineHarmony(machinePower: number, humanValues: number) {
  let score = machinePower * 12 + humanValues * 20;
  if (humanValues === 1) score -= 15;
  if (machinePower >= 2 && humanValues === 3) score = 96;

  const flourishingScore = Math.min(100, Math.max(10, score));
  const isHarmonious = machinePower >= 2 && humanValues === 3;
  const status = isHarmonious
    ? ("flourishing" as const)
    : humanValues === 1
      ? ("imbalanced" as const)
      : ("developing" as const);

  return { machinePower, humanValues, flourishingScore, isHarmonious, status };
}

interface HumanEdgeToyProps {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}

const copy = {
  en: {
    machine: "Helper machine",
    values: "People's guide",
    machines: ["Simple helper", "Smart helper", "Powerful helper"],
    guides: ["Speed first", "Fair rules", "Care for people"],
    town: "Bread trip through Pip's garden",
    fast: "Fast work",
    care: "Caring choices",
    scene: "The helper carries bread to Pip's house.",
    flourishing: "The team works well. Fast tools follow caring choices.",
    imbalanced: "The helper is fast, but people need more care in its choices.",
    developing: "The team is learning. Add more care to guide the helper.",
    right: "Yes. Helpful tools and caring choices make a strong team.",
    tryAgain: "Try a helpful machine and the guide that cares for people.",
  },
  de: {
    machine: "Helfer-Maschine",
    values: "Leitlinie der Menschen",
    machines: ["Einfacher Helfer", "Kluger Helfer", "Starker Helfer"],
    guides: ["Tempo zuerst", "Faire Regeln", "Für Menschen sorgen"],
    town: "Brot-Fahrt durch Pips Garten",
    fast: "Schnelle Arbeit",
    care: "Fürsorgliche Wahl",
    scene: "Der Helfer bringt Brot zu Pips Haus.",
    flourishing: "Das Team arbeitet gut. Schnelle Werkzeuge folgen fürsorglichen Entscheidungen.",
    imbalanced:
      "Der Helfer ist schnell, aber Menschen brauchen mehr Fürsorge bei seinen Entscheidungen.",
    developing: "Das Team lernt. Mehr Fürsorge kann den Helfer besser leiten.",
    right: "Ja. Hilfreiche Werkzeuge und Fürsorge machen ein starkes Team.",
    tryAgain: "Wähle eine hilfreiche Maschine und die Leitlinie, die Menschen schützt.",
  },
  pl: {
    machine: "Maszyna pomocnik",
    values: "Wskazówka ludzi",
    machines: ["Prosty pomocnik", "Mądry pomocnik", "Potężny pomocnik"],
    guides: ["Najpierw tempo", "Uczciwe zasady", "Troska o ludzi"],
    town: "Chleb w drodze przez ogród Pipa",
    fast: "Szybka praca",
    care: "Troskliwy wybór",
    scene: "Pomocnik niesie chleb do domu Pipa.",
    flourishing: "Zespół dobrze działa. Szybkie narzędzia słuchają troskliwych wyborów.",
    imbalanced: "Pomocnik jest szybki, ale jego wybory potrzebują więcej troski o ludzi.",
    developing: "Zespół się uczy. Dodaj więcej troski, aby prowadzić pomocnika.",
    right: "Tak. Pomocne narzędzia i troska tworzą silny zespół.",
    tryAgain: "Wybierz pomocną maszynę i wskazówkę, która troszczy się o ludzi.",
  },
} as const;

const sceneStroke = {
  stroke: "var(--color-ink)",
  strokeWidth: 3,
  strokeLinejoin: "round",
} as const;

/** The toy picture: the helper brings bread to Pip's house, straight through the garden or around it. */
function Scene({
  machinePower,
  humanValues,
  label,
}: {
  machinePower: number;
  humanValues: number;
  label: string;
}) {
  const straight = humanValues === 1;
  const mood = humanValues === 1 ? "sad" : humanValues === 2 ? "think" : "happy";
  return (
    <svg className="humanedge-scene" viewBox="0 76 440 176" role="img" aria-label={label}>
      <rect x="6" y="236" width="428" height="10" rx="5" fill="var(--color-teal)" opacity="0.35" />
      <g transform="translate(356 150)">
        <rect x="6" y="30" width="62" height="56" fill="var(--color-sun-tint)" {...sceneStroke} />
        <path d="M-4 32 L12 6 L62 6 L76 32 Z" fill="var(--color-accent)" {...sceneStroke} />
      </g>
      <ellipse cx="215" cy="218" rx="68" ry="18" fill="var(--color-meadow)" {...sceneStroke} />
      <Flower x={182} y={220} flat={straight} />
      <Flower x={215} y={226} flat={straight} />
      <Flower x={248} y={220} flat={straight} />
      {straight ? (
        <path
          d="M112 196 L318 196"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="14 12"
        />
      ) : (
        <>
          <path
            d="M112 196 L148 120 L276 120 L306 178"
            fill="none"
            stroke="var(--color-teal)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon
            points="312,189 310,164 292,174"
            fill="var(--color-teal)"
            stroke="var(--color-teal)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </>
      )}
      <g transform="translate(6 124) scale(0.9)">
        <Helper />
      </g>
      {Array.from({ length: machinePower }, (_, i) => (
        <Obj key={i} name="bread" x={4 + i * 34} y={84} w={50} />
      ))}
      <g stroke="var(--color-sun-shadow)" strokeWidth="5" strokeLinecap="round">
        {Array.from({ length: machinePower }, (_, i) => (
          <path key={i} d={`M118 ${140 + i * 14} L98 ${140 + i * 14}`} />
        ))}
      </g>
      <CastPerson who="Pip" x={262} y={96} size={140} mood={mood} />
      {humanValues === 3 && <Heart x={308} y={80} scale={0.7} />}
    </svg>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div className="humanedge-meter">
      <span>{label}</span>
      <div className="humanedge-meter-bar" role="img" aria-label={`${label}: ${value} / 3`}>
        {[1, 2, 3].map((n) => (
          <i key={n} className={n <= value ? "on" : undefined} />
        ))}
      </div>
    </div>
  );
}

export function HumanEdgeToy({ lang, mode = "toy", onDone, onAnswer }: HumanEdgeToyProps) {
  const [machinePower, setMachinePower] = useState(mode === "quiz" ? 2 : 1);
  const [humanValues, setHumanValues] = useState(mode === "quiz" ? 1 : 2);
  const [checked, setChecked] = useState(false);
  const result = calcHumanMachineHarmony(machinePower, humanValues);
  const words = copy[lang] ?? copy.en;

  useEffect(() => {
    if (mode === "toy" && result.isHarmonious) onDone?.();
  }, [mode, onDone, result.isHarmonious]);

  function chooseMachine(value: number) {
    setMachinePower(value);
    setChecked(false);
  }

  function chooseGuide(value: number) {
    setHumanValues(value);
    setChecked(false);
  }

  function check() {
    setChecked(true);
    if (mode === "quiz") onAnswer?.(result.isHarmonious);
    else onDone?.();
  }

  return (
    <div className="humanedge-wrap">
      <section className="humanedge-control-box" aria-label={words.machine}>
        <h3>{words.machine}</h3>
        <div className="tier-buttons">
          {words.machines.map((label, index) => {
            const value = index + 1;
            return (
              <button
                key={label}
                type="button"
                className="tier-btn"
                aria-pressed={machinePower === value}
                onClick={() => chooseMachine(value)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="humanedge-control-box" aria-label={words.values}>
        <h3>{words.values}</h3>
        <div className="tier-buttons">
          {words.guides.map((label, index) => {
            const value = index + 1;
            return (
              <button
                key={label}
                type="button"
                className="tier-btn"
                aria-pressed={humanValues === value}
                onClick={() => chooseGuide(value)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      <section className={`flourishing-dashboard ${result.status}`} aria-live="polite">
        <h3>{words.town}</h3>
        <Scene machinePower={machinePower} humanValues={humanValues} label={words.scene} />
        <div className="humanedge-signals">
          <Meter label={words.fast} value={machinePower} />
          <Meter label={words.care} value={humanValues} />
        </div>
        <p>
          {result.status === "flourishing"
            ? words.flourishing
            : result.status === "imbalanced"
              ? words.imbalanced
              : words.developing}
        </p>
      </section>

      <div className="humanedge-actions">
        <CheckButton lang={lang} onClick={check} />
        {checked && (
          <p
            className={
              result.isHarmonious ? "humanedge-feedback success" : "humanedge-feedback warning"
            }
          >
            {result.isHarmonious ? words.right : words.tryAgain}
          </p>
        )}
      </div>
    </div>
  );
}
