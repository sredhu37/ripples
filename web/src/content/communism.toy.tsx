import { useRef, useState } from "react";
import type { Lang } from "../progress";
import { CheckButton, Slider, ToyButton } from "../lesson/toolkit";
import { Coat } from "./communism.diagrams";
import "./communism.css";

export const TOTAL_COATS = 8;
export const HILL_NEEDS = 6;
export const HARBOR_NEEDS = 2;

export type VillageState = "short" | "match" | "extra";

/** How a village is doing: coats it got compared with coats it needs. */
export function coatStatus(got: number, needs: number): { state: VillageState; diff: number } {
  if (got < needs) return { state: "short", diff: needs - got };
  if (got > needs) return { state: "extra", diff: got - needs };
  return { state: "match", diff: 0 };
}

/** The widget question is right when the child asked first and both villages are just right. */
export function isPlanRight(hillCoats: number, asked: boolean): boolean {
  return (
    asked &&
    coatStatus(hillCoats, HILL_NEEDS).state === "match" &&
    coatStatus(TOTAL_COATS - hillCoats, HARBOR_NEEDS).state === "match"
  );
}

const words: Record<Lang, Record<string, string>> = {
  en: {
    prompt: "What to do now",
    task: "Move the slider to send coats. Then press the ask button.",
    slider: "Coats for Hill Village",
    left: "Harbor",
    right: "Hill",
    ask: "Ask the villages",
    hill: "Hill Village",
    harbor: "Harbor Village",
    got: "coats sent",
    unknown: "The desk cannot see what they need.",
    needs: "needs",
    short: "cold, short by",
    extra: "left over:",
    match: "just right",
    wrong: "Ask the villages first. Then send each village what it needs.",
  },
  de: {
    prompt: "Was du jetzt tun kannst",
    task: "Schieb den Regler, um Mäntel zu schicken. Drück dann auf den Frage-Knopf.",
    slider: "Mäntel für das Bergdorf",
    left: "Hafen",
    right: "Berg",
    ask: "Die Dörfer fragen",
    hill: "Bergdorf",
    harbor: "Hafendorf",
    got: "Mäntel geschickt",
    unknown: "Der Schreibtisch sieht nicht, was sie brauchen.",
    needs: "braucht",
    short: "kalt, es fehlen",
    extra: "übrig:",
    match: "genau richtig",
    wrong: "Frag zuerst die Dörfer. Dann schick jedem, was es braucht.",
  },
  pl: {
    prompt: "Co teraz zrobić",
    task: "Przesuwaj suwak, by wysyłać płaszcze. Potem naciśnij przycisk pytania.",
    slider: "Płaszcze dla wioski w górach",
    left: "Port",
    right: "Góry",
    ask: "Zapytaj wioski",
    hill: "Wioska w górach",
    harbor: "Wioska w porcie",
    got: "płaszczy wysłano",
    unknown: "Biurko nie widzi, czego potrzebują.",
    needs: "potrzebuje",
    short: "zimno, brakuje",
    extra: "zbywa:",
    match: "w sam raz",
    wrong: "Najpierw zapytaj wioski. Potem wyślij każdej, czego potrzebuje.",
  },
};

function VillageCard({
  lang,
  title,
  got,
  needs,
  asked,
  tone,
}: {
  lang: Lang;
  title: string;
  got: number;
  needs: number;
  asked: boolean;
  tone: "hill" | "harbor";
}) {
  const w = words[lang];
  const { state, diff } = coatStatus(got, needs);
  return (
    <section className={`communism-village communism-${tone}`}>
      <strong className="communism-name">{title}</strong>
      <svg
        className="communism-coats"
        viewBox={`0 0 ${TOTAL_COATS * 44} 50`}
        role="img"
        aria-label={`${got} ${w.got}`}
      >
        {Array.from({ length: got }, (_, i) => (
          <Coat key={i} x={((TOTAL_COATS - got) * 44) / 2 + i * 44 + 2} y={2} scale={1} />
        ))}
      </svg>
      <span className="communism-count">
        {got} {w.got}
      </span>
      {asked ? (
        <span className={`communism-status communism-${state}`}>
          {w.needs} {needs}:{" "}
          {state === "short"
            ? `${w.short} ${diff}`
            : state === "extra"
              ? `${w.extra} ${diff}`
              : w.match}
        </span>
      ) : (
        <span className="communism-status communism-unknown">{w.unknown}</span>
      )}
    </section>
  );
}

export function CommunismToy({
  lang,
  mode = "toy",
  onDone,
  onAnswer,
}: {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}) {
  const [hill, setHill] = useState(4);
  const [asked, setAsked] = useState(false);
  const [message, setMessage] = useState(false);
  const doneRef = useRef(false);
  const w = words[lang];

  const change = (v: number) => {
    setHill(v);
    setMessage(false);
    if (mode === "toy" && asked && !doneRef.current) {
      doneRef.current = true;
      onDone?.();
    }
  };

  return (
    <div className="communism-toy">
      <div className="communism-prompt">
        <strong>{w.prompt}</strong>
        <span>{w.task}</span>
      </div>
      <div className="communism-scene">
        <VillageCard
          lang={lang}
          title={w.hill}
          got={hill}
          needs={HILL_NEEDS}
          asked={asked}
          tone="hill"
        />
        <VillageCard
          lang={lang}
          title={w.harbor}
          got={TOTAL_COATS - hill}
          needs={HARBOR_NEEDS}
          asked={asked}
          tone="harbor"
        />
      </div>
      <div className="communism-controls">
        <Slider
          label={w.slider}
          value={hill}
          min={0}
          max={TOTAL_COATS}
          onChange={change}
          left={w.left}
          right={w.right}
        />
        <ToyButton
          onClick={() => {
            setAsked(true);
            setMessage(false);
          }}
          pressed={asked}
        >
          {w.ask}
        </ToyButton>
      </div>
      {mode === "quiz" && (
        <div className="row nav communism-actions">
          <CheckButton
            lang={lang}
            onClick={() => {
              if (isPlanRight(hill, asked)) {
                onAnswer?.(true);
              } else {
                setMessage(true);
                onAnswer?.(false);
              }
            }}
          />
        </div>
      )}
      {message && <p className="communism-feedback">{w.wrong}</p>}
    </div>
  );
}
