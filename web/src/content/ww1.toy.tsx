import { useEffect, useState } from "react";
import { DiagramCanvas } from "../components/diagram";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Block, Ground, Spark, TalkTable } from "./ww1.diagrams";
import "./ww1.css";

export function calcAllianceCascade(hasMediationTable: boolean, incidentTriggered: boolean) {
  if (!incidentTriggered) {
    return { conflict: 0, fallenDominoes: 0, status: "calm" };
  }
  if (!hasMediationTable) {
    return { conflict: 100, fallenDominoes: 6, status: "cascade" };
  }
  return { conflict: 0, fallenDominoes: 0, status: "defused" };
}

export const TOY_BLOCKS = 6;
const TOY_X = [50, 150, 250, 350, 450, 550];
const TOY_BASE = 170;
const FALL_DEGREES = 40;
const FALL_DELAY_MS = 220;

/** How far each block leans, from the first block to the last. */
export function blockTilts(fallen: number): number[] {
  return Array.from({ length: TOY_BLOCKS }, (_, i) => (i < fallen ? FALL_DEGREES : 0));
}

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Six country blocks tied by promises, and a talk table",
    start: "Start a crisis",
    open: "Open the talk table",
    close: "Close the talk table",
    again: "Try again",
    calm: "Press Start a crisis and watch the blocks.",
    cascade: "One block fell and pulled the others. Now open the talk table and try again.",
    defused: "The talk table stopped the chain. The other blocks stay standing.",
    table: "The talk table is open. Now start a crisis.",
  },
  de: {
    stage: "Sechs Länderklötze, durch Versprechen verbunden, und ein Gesprächstisch",
    start: "Krise starten",
    open: "Gesprächstisch öffnen",
    close: "Gesprächstisch schließen",
    again: "Nochmal",
    calm: "Tippe auf Krise starten und sieh den Klötzen zu.",
    cascade:
      "Ein Klotz ist gefallen und hat die anderen mitgerissen. Öffne jetzt den Gesprächstisch und versuch es nochmal.",
    defused: "Der Gesprächstisch hat die Kette gestoppt. Die anderen Klötze bleiben stehen.",
    table: "Der Gesprächstisch ist offen. Starte jetzt eine Krise.",
  },
  pl: {
    stage: "Sześć klocków-państw połączonych obietnicami i stół rozmów",
    start: "Zacznij kryzys",
    open: "Otwórz stół rozmów",
    close: "Zamknij stół rozmów",
    again: "Jeszcze raz",
    calm: "Naciśnij Zacznij kryzys i patrz na klocki.",
    cascade: "Jeden klocek upadł i pociągnął inne. Otwórz teraz stół rozmów i spróbuj jeszcze raz.",
    defused: "Stół rozmów zatrzymał łańcuch. Pozostałe klocki stoją dalej.",
    table: "Stół rozmów jest otwarty. Zacznij teraz kryzys.",
  },
};

export function Ww1Toy({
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
  const [hasTable, setHasTable] = useState(false);
  const [crisis, setCrisis] = useState(false);
  const text = copy[lang];
  const { fallenDominoes, status } = calcAllianceCascade(hasTable, crisis);

  useEffect(() => {
    if (mode === "toy" && status === "defused") onDone?.();
  }, [mode, onDone, status]);

  const tilts = blockTilts(fallenDominoes);
  const prompt =
    status === "cascade"
      ? text.cascade
      : status === "defused"
        ? text.defused
        : hasTable
          ? text.table
          : text.calm;

  return (
    <div className="ww1-toy">
      <Stage label={text.stage}>
        <DiagramCanvas label={text.stage}>
          <Ground y={TOY_BASE + 4} />
          {TOY_X.map((x, i) => (
            <Block
              key={i}
              x={x}
              y={TOY_BASE}
              index={i}
              tilt={tilts[i]}
              delay={crisis ? i * FALL_DELAY_MS : 0}
              worried={crisis && (i === 0 || tilts[i] > 0)}
            />
          ))}
          {crisis && <Spark x={TOY_X[0] - 24} y={40} />}
          {hasTable && (
            <g transform="translate(46 192) scale(0.72)">
              <TalkTable x={0} y={0} />
            </g>
          )}
        </DiagramCanvas>
      </Stage>
      <div className="ww1-controls">
        <ToyButton onClick={() => setCrisis(true)} disabled={crisis} hint={!crisis && !hasTable}>
          {text.start}
        </ToyButton>
        <ToyButton onClick={() => setHasTable((v) => !v)} pressed={hasTable}>
          {hasTable ? text.close : text.open}
        </ToyButton>
        <ToyButton onClick={() => setCrisis(false)} disabled={!crisis}>
          {text.again}
        </ToyButton>
      </div>
      {mode === "quiz" ? (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onAnswer?.(status === "defused")} />
        </div>
      ) : (
        <ActionPrompt lang={lang}>{prompt}</ActionPrompt>
      )}
    </div>
  );
}
