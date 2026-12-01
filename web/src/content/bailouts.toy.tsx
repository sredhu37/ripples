import { useState } from "react";
import { CastPerson } from "../components/cast";
import { Arrow, Pop } from "../components/diagram";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Bank, Coin, Domino, FLOOR, Shop, Wall } from "./bailouts.diagrams";
import {
  BANK_DOMINOES,
  DOMINO_COUNT,
  MAX_BUFFER,
  SHOP_DOMINOES,
  bailoutUsed,
  fallenWith,
  outcome,
  shopsAreSafe,
  shopsStanding,
} from "./bailouts.logic";
import "./bailouts.css";

const L = (lang: Lang, en: string, de: string, pl: string) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

const FROM = 24;
const GAP = 76;
const DOMINO_W = 34;
const DOMINO_H = 84;

interface Props {
  lang: Lang;
  /** "toy": push the bank domino yourself. "quiz": the fall is shown and you press Check. */
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}

export function BailoutsToy({ lang, mode = "toy", onDone, onAnswer }: Props) {
  const [buffer, setBuffer] = useState(0);
  const [bailout, setBailout] = useState(false);
  const [pushed, setPushed] = useState(mode === "quiz");

  const useBailout = mode === "toy" && bailout;
  const fallen = pushed ? fallenWith(buffer, useBailout) : 0;
  const result = outcome(buffer, useBailout);
  const standing = pushed ? shopsStanding(buffer, useBailout) : SHOP_DOMINOES;
  const moss = pushed && bailoutUsed(buffer, useBailout);

  const change = (v: number) => {
    setBuffer(v);
    if (mode === "toy") setPushed(false);
  };

  const toggleBailout = () => {
    setBailout(!bailout);
    setPushed(false);
  };

  const push = () => {
    setPushed(true);
    if (shopsAreSafe(buffer) || useBailout) onDone?.();
  };

  const status = !pushed
    ? {
        tone: "",
        text:
          mode === "toy"
            ? L(
                lang,
                "Set the buffer. Then push the bank domino.",
                "Stelle den Puffer ein. Dann schubse den Bank-Stein.",
                "Ustaw bufor. Potem pchnij kostkę banku.",
              )
            : "",
      }
    : result === "buffer"
      ? {
          tone: "bo-say-good",
          text: L(
            lang,
            "The wall holds. The shops stay open. Only the bank's own coins were used.",
            "Die Wand hält. Die Läden bleiben offen. Nur die eigenen Münzen der Bank wurden gebraucht.",
            "Ściana trzyma. Sklepy zostają otwarte. Użyto tylko własnych monet banku.",
          ),
        }
      : result === "bailout"
        ? {
            tone: "bo-say-good",
            text: L(
              lang,
              "Moss helps with tax coins. The shops stay open. The whole town paid.",
              "Moss hilft mit Steuer-Münzen. Die Läden bleiben offen. Die ganze Stadt hat bezahlt.",
              "Moss pomaga monetami z podatków. Sklepy zostają otwarte. Zapłaciło całe miasteczko.",
            ),
          }
        : {
            tone: "bo-say-bad",
            text:
              mode === "toy"
                ? L(
                    lang,
                    "The shops fall too. Add more buffer, or let Moss help.",
                    "Die Läden fallen auch um. Erhöhe den Puffer oder lass Moss helfen.",
                    "Sklepy też się przewracają. Zwiększ bufor albo niech Moss pomoże.",
                  )
                : L(
                    lang,
                    "The shops fall too. Add more buffer.",
                    "Die Läden fallen auch um. Erhöhe den Puffer.",
                    "Sklepy też się przewracają. Zwiększ bufor.",
                  ),
          };

  const wallX = FROM + fallen * GAP - 30;
  const showWall = pushed && fallen > 0 && fallen < DOMINO_COUNT;
  const pile = Array.from({ length: buffer }, (_, i) => i);

  return (
    <div className="bo">
      <Stage
        label={L(
          lang,
          "A row of dominoes: banks, then shops",
          "Eine Reihe Dominosteine: Banken, dann Läden",
          "Rząd kostek domina: banki, potem sklepy",
        )}
      >
        <svg
          className="diagram"
          viewBox="0 12 640 274"
          role="img"
          aria-label={L(
            lang,
            "Bank dominoes on the left, shop dominoes on the right",
            "Bank-Steine links, Laden-Steine rechts",
            "Kostki banków po lewej, kostki sklepów po prawej",
          )}
        >
          <rect
            x={FROM - 10}
            y={FLOOR}
            width={(DOMINO_COUNT - 1) * GAP + DOMINO_W + 20}
            height="8"
            rx="4"
            fill="var(--color-choice-shadow)"
          />
          <Bank x={40} y={40} size={140} />
          {pile.map((i) => (
            <Pop key={i} x={186} y={110 - i * 26}>
              <Coin x={0} y={0} size={40} />
            </Pop>
          ))}
          <Shop x={430} y={42} size={110} />
          {moss && (
            <Pop x={274} y={14}>
              <CastPerson who="Moss" size={124} />
            </Pop>
          )}
          {moss && (
            <>
              <Arrow from={[276, 78]} to={[222, 78]} color="var(--color-ink)" />
              <Pop>
                <Coin x={232} y={26} size={36} />
              </Pop>
            </>
          )}
          {Array.from({ length: DOMINO_COUNT }, (_, i) => (
            <Domino
              key={i}
              x={FROM + i * GAP}
              w={DOMINO_W}
              h={DOMINO_H}
              down={i < fallen}
              color={i < BANK_DOMINOES ? "var(--color-sun)" : "var(--color-teal)"}
              delay={pushed ? i * 0.12 : 0}
            />
          ))}
          {showWall && <Wall x={wallX} h={96} />}
          <text className="diagram-name" x={FROM + 110} y="274" textAnchor="middle">
            {L(lang, "Banks", "Banken", "Banki")}
          </text>
          <text className="bo-count" x={FROM + 5 * GAP + 80} y="274" textAnchor="middle">
            {L(lang, "Shops", "Läden", "Sklepy")}: {standing} / {SHOP_DOMINOES}
          </text>
        </svg>
      </Stage>
      {status.text && (
        <p className={`bo-say ${status.tone}`.trim()} role="status">
          {status.text}
        </p>
      )}
      <div className="bo-controls">
        <Slider
          label={L(lang, "Buffer", "Puffer", "Bufor")}
          value={buffer}
          min={0}
          max={MAX_BUFFER}
          onChange={change}
          left={L(lang, "none", "keiner", "brak")}
          right={L(lang, "big", "groß", "duży")}
        />
        {mode === "toy" ? (
          <>
            <ToyButton onClick={toggleBailout} pressed={bailout}>
              {L(lang, "Let Moss help", "Moss helfen lassen", "Niech Moss pomoże")}
            </ToyButton>
            <ToyButton onClick={push} hint={!pushed}>
              {L(lang, "Push the bank domino", "Bank-Stein schubsen", "Pchnij kostkę banku")}
            </ToyButton>
          </>
        ) : (
          <CheckButton lang={lang} onClick={() => onAnswer?.(shopsAreSafe(buffer))} />
        )}
      </div>
    </div>
  );
}
