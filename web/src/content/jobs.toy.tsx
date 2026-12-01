import { useEffect, useState } from "react";
import { CastPerson } from "../components/cast";
import { DiagramCanvas } from "../components/diagram";
import { ActionPrompt, CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Book, Lamp, Street } from "./jobs.diagrams";
import {
  isAllNewJobsOpen,
  JOB_IDS,
  jobStates,
  MAX_LEARNED,
  personMood,
  promptStage,
  type JobId,
  type JobState,
} from "./jobs.logic";
import "./jobs.css";

interface Words {
  stage: string;
  lampsOn: string;
  lampsOff: string;
  learn: string;
  learnEnds: [string, string];
  state: Record<JobState, string>;
  jobs: Record<JobId, string>;
  prompt: [string, string, string];
  done: string;
}

const words: Record<Lang, Words> = {
  en: {
    stage: "Lamp Street with Aish, the lamps and the skills she has learned",
    lampsOn: "Switch on electric lamps",
    lampsOff: "Back to gas lamps",
    learn: "Skills learned",
    learnEnds: ["none", "three"],
    state: { open: "open", gone: "gone", locked: "learn more", notyet: "not yet" },
    jobs: {
      lamplighter: "Lamplighter",
      electrician: "Electrician",
      turbine: "Turbine helper",
      app: "App maker",
    },
    prompt: [
      "Switch on the electric lamps and see what happens to the lamplighter job.",
      "Aish is worried. Move the slider to let her learn a skill.",
      "Keep learning. Every skill opens one more new job.",
    ],
    done: "Aish learned three skills. Three new jobs are open.",
  },
  de: {
    stage: "Die Lampenstraße mit Mia, den Lampen und ihren gelernten Fähigkeiten",
    lampsOn: "Elektrische Lampen einschalten",
    lampsOff: "Zurück zu Gaslampen",
    learn: "Gelernte Fähigkeiten",
    learnEnds: ["keine", "drei"],
    state: { open: "offen", gone: "weg", locked: "weiterlernen", notyet: "noch nicht" },
    jobs: {
      lamplighter: "Lampenanzünder",
      electrician: "Elektriker",
      turbine: "Windradhelfer",
      app: "App-Entwickler",
    },
    prompt: [
      "Schalte die elektrischen Lampen ein und sieh, was mit der Lampenanzünder-Arbeit passiert.",
      "Mia macht sich Sorgen. Schiebe den Regler, damit sie eine Fähigkeit lernt.",
      "Lerne weiter. Jede Fähigkeit öffnet einen weiteren neuen Beruf.",
    ],
    done: "Mia hat drei Fähigkeiten gelernt. Drei neue Berufe sind offen.",
  },
  pl: {
    stage: "Ulica Latarni z Zofią, lampami i umiejętnościami, których się nauczyła",
    lampsOn: "Włącz lampy elektryczne",
    lampsOff: "Wróć do lamp gazowych",
    learn: "Poznane umiejętności",
    learnEnds: ["żadnej", "trzy"],
    state: { open: "otwarty", gone: "zniknął", locked: "ucz się dalej", notyet: "jeszcze nie" },
    jobs: {
      lamplighter: "Zapalacz lamp",
      electrician: "Elektryk",
      turbine: "Pomocnik przy turbinie",
      app: "Twórca aplikacji",
    },
    prompt: [
      "Włącz lampy elektryczne i zobacz, co stanie się z pracą zapalacza lamp.",
      "Zofia się martwi. Przesuń suwak, żeby nauczyła się umiejętności.",
      "Ucz się dalej. Każda umiejętność otwiera jeszcze jeden nowy zawód.",
    ],
    done: "Zofia nauczyła się trzech umiejętności. Trzy nowe zawody są otwarte.",
  },
};

const LAMP_X = [250, 340, 430];

export function JobsToy({
  lang,
  onDone,
  isWidget = false,
  onWidgetAnswer,
}: {
  lang: Lang;
  onDone?: () => void;
  isWidget?: boolean;
  onWidgetAnswer?: (correct: boolean) => void;
}) {
  const [electric, setElectric] = useState(false);
  const [learned, setLearned] = useState(0);
  const text = words[lang];
  const states = jobStates(electric, learned);
  const allOpen = isAllNewJobsOpen(electric, learned);

  useEffect(() => {
    if (!isWidget && allOpen) onDone?.();
  }, [allOpen, isWidget, onDone]);

  const prompt = allOpen ? text.done : text.prompt[promptStage(electric, learned)];

  return (
    <div className="jobs-toy">
      <Stage label={text.stage}>
        <DiagramCanvas label={text.stage}>
          <Street />
          {LAMP_X.map((x) => (
            <Lamp key={x} x={x} y={62} electric={electric} />
          ))}
          <CastPerson
            who="Mira"
            x={30}
            y={10}
            size={230}
            mood={personMood(electric, learned) === "sad" ? "sad" : "happy"}
          />
          {Array.from({ length: MAX_LEARNED }, (_, i) => (
            <g
              key={i}
              transform={`translate(560 ${50 + i * 56}) scale(0.5)`}
              opacity={i < learned ? 1 : 0.25}
            >
              <Book x={0} y={0} open={i < learned} />
            </g>
          ))}
        </DiagramCanvas>
      </Stage>

      <div className="jobs-controls">
        <ToyButton onClick={() => setElectric((on) => !on)} pressed={electric} hint={!electric}>
          {electric ? text.lampsOff : text.lampsOn}
        </ToyButton>
        <Slider
          label={text.learn}
          value={learned}
          min={0}
          max={MAX_LEARNED}
          onChange={setLearned}
          left={text.learnEnds[0]}
          right={text.learnEnds[1]}
        />
      </div>

      <div className="jobs-cards">
        {JOB_IDS.map((id) => (
          <div className="jobs-card" data-state={states[id]} data-job={id} key={id}>
            <span className="jobs-card-name">{text.jobs[id]}</span>
            <strong className="jobs-card-state">{text.state[states[id]]}</strong>
          </div>
        ))}
      </div>

      {isWidget ? (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onWidgetAnswer?.(allOpen)} />
        </div>
      ) : (
        <ActionPrompt lang={lang}>{prompt}</ActionPrompt>
      )}
    </div>
  );
}
