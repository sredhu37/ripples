import { useEffect, useState } from "react";
import type { Lang } from "../progress";
import { CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import { BridgeScene, BRIDGE_PARTS } from "./rebuilding.diagrams";
import "./rebuilding.css";

export type RebuildingStatus = "apart" | "building" | "connected";

/**
 * How far the bridge has come. Towns that keep their coal and steel apart connect nothing.
 * Towns that share can connect up to three bridge parts.
 */
export function calcRebuildingProgress(sharing: boolean, partsBuilt: number) {
  if (!sharing) {
    return {
      partsConnected: 0,
      bridgeReady: false,
      status: "apart" as RebuildingStatus,
    };
  }
  const partsConnected = Math.max(0, Math.min(BRIDGE_PARTS, partsBuilt));
  const bridgeReady = partsConnected === BRIDGE_PARTS;
  const status: RebuildingStatus = bridgeReady ? "connected" : "building";
  return { partsConnected, bridgeReady, status };
}

const txt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

interface RebuildingToyProps {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}

export function RebuildingToy({ lang, mode = "toy", onDone, onAnswer }: RebuildingToyProps) {
  const [sharing, setSharing] = useState(false);
  const [partsBuilt, setPartsBuilt] = useState(0);
  const [bumps, setBumps] = useState(0);

  const { partsConnected, bridgeReady, status } = calcRebuildingProgress(sharing, partsBuilt);

  useEffect(() => {
    if (mode === "toy" && bridgeReady) onDone?.();
  }, [mode, bridgeReady, onDone]);

  const addPart = () => {
    if (!sharing) {
      setBumps((n) => n + 1);
      return;
    }
    setPartsBuilt((n) => Math.min(BRIDGE_PARTS, n + 1));
  };

  const reset = () => {
    setSharing(false);
    setPartsBuilt(0);
  };

  const message =
    status === "apart"
      ? txt(
          "Alone, the countries cannot finish the bridge. The parts do not meet.",
          "Allein schaffen die Länder die Brücke nicht. Die Teile treffen sich nicht.",
          "Osobno kraje nie skończą mostu. Części się nie spotykają.",
          lang,
        )
      : status === "connected"
        ? txt(
            "The bridge is finished. The train can cross!",
            "Die Brücke ist fertig. Der Zug kann hinüberfahren!",
            "Most jest gotowy. Pociąg może przejechać!",
            lang,
          )
        : partsConnected === 0
          ? txt(
              "Coal and steel are shared. Add the first bridge part.",
              "Kohle und Stahl werden geteilt. Setze das erste Brückenteil ein.",
              "Węgiel i stal są wspólne. Dodaj pierwszą część mostu.",
              lang,
            )
          : txt(
              `${partsConnected} of ${BRIDGE_PARTS} bridge parts are in place.`,
              `${partsConnected} von ${BRIDGE_PARTS} Brückenteilen sitzen.`,
              `${partsConnected} z ${BRIDGE_PARTS} części mostu jest na miejscu.`,
              lang,
            );

  return (
    <div className="rebuilding-wrap">
      <Stage
        label={txt(
          "Two countries and a river",
          "Zwei Länder und ein Fluss",
          "Dwa kraje i rzeka",
          lang,
        )}
      >
        <BridgeScene lang={lang} sharing={sharing} connected={partsConnected} bumps={bumps} />
      </Stage>

      <div className="rebuilding-controls">
        <div
          className="rebuilding-row"
          role="group"
          aria-label={txt(
            "How the countries work",
            "Wie die Länder arbeiten",
            "Jak działają kraje",
            lang,
          )}
        >
          <button
            type="button"
            className={`choice-btn${!sharing ? " selected" : ""}`}
            aria-pressed={!sharing}
            onClick={() => setSharing(false)}
          >
            {txt("Each country alone", "Jedes Land allein", "Każdy kraj osobno", lang)}
          </button>
          <button
            type="button"
            className={`choice-btn${sharing ? " selected" : ""}`}
            aria-pressed={sharing}
            onClick={() => setSharing(true)}
          >
            {txt("Share coal and steel", "Kohle und Stahl teilen", "Dzielimy węgiel i stal", lang)}
          </button>
        </div>

        <div className="rebuilding-row">
          <ToyButton onClick={addPart} disabled={bridgeReady} hint={sharing && !bridgeReady}>
            {txt("Add a bridge part", "Brückenteil einsetzen", "Dodaj część mostu", lang)}
          </ToyButton>
          <ToyButton onClick={reset} disabled={!sharing && partsBuilt === 0}>
            {txt("Start again", "Neu anfangen", "Zacznij od nowa", lang)}
          </ToyButton>
        </div>
      </div>

      <p className="rebuilding-message" role="status">
        {message}
      </p>

      {mode === "quiz" && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onAnswer?.(bridgeReady)} />
        </div>
      )}
    </div>
  );
}
