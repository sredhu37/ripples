import { useState } from "react";
import { CastPerson } from "../components/cast";
import { illustrationUrl } from "../components/illustrations";
import type { CastName } from "../components/cast";
import { InlineIcon } from "../components/icons";
import { Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import {
  Bread,
  CentralBank,
  Coin,
  Drawing,
  House,
  No,
  Shield,
  Shoe,
  Speech,
  Tick,
} from "./centralbanks.diagrams";
import "./centralbanks.css";

const alt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

/* ---------- Round 1: the independence shield ---------- */

export const START_PRICE = 10;
export const PRINT_RAISE = 3;
export const ROUNDS = 3;

/** Each coin batch printed for a gift raises the bread price. Saying no keeps it. */
export function priceAfter(printed: number): number {
  return START_PRICE + printed * PRINT_RAISE;
}

/** Moss, his request, the central bank with its shield, and the coins printed so far. */
function ShieldPicture({
  lang,
  printed,
  asking,
  last,
}: {
  lang: Lang;
  printed: number;
  asking: boolean;
  last: "print" | "no" | null;
}) {
  return (
    <svg
      className="diagram cb-canvas"
      viewBox="0 0 640 176"
      role="img"
      aria-label={alt(
        "Mayor Moss asks the central bank to print coins for gifts. The central bank has a shield.",
        "Bürgermeister Moss bittet die Zentralbank, Münzen für Geschenke zu drucken. Die Zentralbank hat ein Schild.",
        "Burmistrz Moss prosi bank centralny o druk monet na prezenty. Bank centralny ma tarczę.",
        lang,
      )}
    >
      <CastPerson who="Moss" x={6} y={34} size={140} mood={last === "no" ? "sad" : "happy"} />
      {asking && (
        <Speech x={150} y={4} w={190} h={74}>
          <Coin x={14} y={12} size={50} />
          <Coin x={62} y={12} size={50} />
          <circle cx={134} cy={37} r={22} fill="var(--color-sun-tint)" />
          <text
            x={134}
            y={47}
            textAnchor="middle"
            fontFamily="var(--font-heading)"
            fontSize="30"
            fontWeight="800"
            fill="var(--color-ink)"
          >
            ?
          </text>
        </Speech>
      )}
      {last === "no" && (
        <g className="pop">
          <No x={190} y={-4} size={100} />
        </g>
      )}
      {Array.from({ length: printed }, (_, i) => (
        <g className="pop" key={i}>
          <Coin x={170 + i * 50} y={118} size={46} />
        </g>
      ))}
      <CentralBank x={480} y={10} size={150} />
      <Shield x={556} y={96} size={60} />
    </svg>
  );
}

function ShieldRound({ lang, onDone }: { lang: Lang; onDone: () => void }) {
  const [asked, setAsked] = useState(0);
  const [printed, setPrinted] = useState(0);
  const [last, setLast] = useState<"print" | "no" | null>(null);
  const price = priceAfter(printed);
  const finished = asked >= ROUNDS;
  const answer = (print: boolean) => {
    if (print) setPrinted(printed + 1);
    setLast(print ? "print" : "no");
    setAsked(asked + 1);
  };
  const again = () => {
    setAsked(0);
    setPrinted(0);
    setLast(null);
  };
  return (
    <Stage
      label={alt("Independence shield", "Unabhängigkeits-Schild", "Tarcza niezależności", lang)}
    >
      <div className="cb">
        <p className="cb-line">
          {alt(
            "Mayor Moss wants votes. He asks you to print coins for gifts.",
            "Bürgermeister Moss will Stimmen. Er bittet dich, Münzen für Geschenke zu drucken.",
            "Burmistrz Moss chce głosów. Prosi cię o druk monet na prezenty.",
            lang,
          )}
        </p>
        <ShieldPicture lang={lang} printed={printed} asking={!finished} last={last} />
        <div className="cb-meter">
          <div
            className={printed > 0 ? "cb-price cb-price-up" : "cb-price"}
            role="status"
            aria-live="polite"
          >
            <InlineIcon size={40}>
              <Bread size={100} />
            </InlineIcon>
            <strong>
              <span className="sr-only">{alt("Bread", "Brot", "Chleb", lang)}: </span>={" "}
              <span data-testid="cb-price">{price}</span>
            </strong>
            <InlineIcon size={34}>
              <Coin size={100} />
            </InlineIcon>
            {printed > 0 && (
              <svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true">
                <path
                  d="M20 32 V8 M9 18 L20 6 L31 18"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          <div className="cb-dots" aria-hidden="true">
            {Array.from({ length: ROUNDS }, (_, i) => (
              <span key={i} className={i < asked ? "cb-dot cb-dot-on" : "cb-dot"} />
            ))}
          </div>
        </div>
        {!finished ? (
          <div className="row wrap cb-buttons">
            <ToyButton onClick={() => answer(true)}>
              <span className="btn-icons">
                <InlineIcon size={30}>
                  <Coin size={100} />
                </InlineIcon>
                {alt("Print coins", "Münzen drucken", "Drukuj monety", lang)}
              </span>
            </ToyButton>
            <ToyButton onClick={() => answer(false)} hint>
              <span className="btn-icons">
                <InlineIcon size={30}>
                  <Shield size={100} />
                </InlineIcon>
                {alt("Say no", "Nein sagen", "Powiedz nie", lang)}
              </span>
            </ToyButton>
          </div>
        ) : (
          <>
            <p className="cb-line" role="status">
              {printed === 0
                ? alt(
                    "The shield held. Bread costs the same.",
                    "Das Schild hat gehalten. Das Brot kostet gleich viel.",
                    "Tarcza wytrzymała. Chleb kosztuje tyle samo.",
                    lang,
                  )
                : alt(
                    "Printed coins made bread cost more.",
                    "Gedruckte Münzen machen das Brot teurer.",
                    "Wydrukowane monety podniosły cenę chleba.",
                    lang,
                  )}
            </p>
            <div className="row wrap cb-buttons">
              <ToyButton onClick={again}>
                {alt("Try again", "Nochmal", "Jeszcze raz", lang)}
              </ToyButton>
              <ToyButton onClick={onDone} hint>
                {alt(
                  "Next: the loan window",
                  "Weiter: der Kredit-Schalter",
                  "Dalej: okienko pożyczek",
                  lang,
                )}
              </ToyButton>
            </div>
          </>
        )}
      </div>
    </Stage>
  );
}

/* ---------- Round 2: the emergency loan window ---------- */

export type Who = "bea" | "sam" | "pim";
export type Choice = "lend" | "refuse";

/** Bea and Sam offer something that is worth something. Pim only offers a drawing. */
export const SOUND: Record<Who, boolean> = { bea: true, sam: true, pim: false };
export const WHO: Who[] = ["bea", "sam", "pim"];
const CAST_OF: Record<Who, CastName> = { bea: "Bea", sam: "Sam", pim: "Pim" };

/** The child did the right thing when every sound bank got coins and the drawing got none. */
export function allRight(choices: Partial<Record<Who, Choice>>): boolean {
  return WHO.every((w) => choices[w] === (SOUND[w] ? "lend" : "refuse"));
}

/** True when every bank has an answer. */
export function allAnswered(choices: Partial<Record<Who, Choice>>): boolean {
  return WHO.every((w) => choices[w]);
}

function Offer({ who }: { who: Who }) {
  return (
    <svg className="cb-offer" viewBox="0 0 150 64" width="150" height="64" aria-hidden="true">
      <image
        href={illustrationUrl(CAST_OF[who], "happy", true)}
        x={0}
        y={0}
        width={64}
        height={64}
        aria-hidden="true"
      />
      {who === "bea" && <House x={78} y={0} size={64} />}
      {who === "sam" && <Shoe x={78} y={4} size={60} />}
      {who === "pim" && <Drawing x={78} y={0} size={64} />}
    </svg>
  );
}

function offerName(who: Who, lang: Lang): string {
  return who === "bea"
    ? alt("A house", "Ein Haus", "Dom", lang)
    : who === "sam"
      ? alt("A pile of shoes", "Ein Stapel Schuhe", "Stos butów", lang)
      : alt("A drawing", "Eine Zeichnung", "Rysunek", lang);
}

function outcome(who: Who, c: Choice, lang: Lang): string {
  if (SOUND[who] && c === "lend")
    return alt(
      "Paid back later. The bank stays open.",
      "Wird später zurückgezahlt. Die Bank bleibt offen.",
      "Zwrot później. Bank zostaje otwarty.",
      lang,
    );
  if (SOUND[who])
    return alt(
      "No coins. A good bank closes.",
      "Keine Münzen. Eine gute Bank macht zu.",
      "Brak monet. Dobry bank się zamyka.",
      lang,
    );
  if (c === "lend")
    return alt(
      "A drawing is worth nothing. Coins lost.",
      "Eine Zeichnung ist nichts wert. Münzen weg.",
      "Rysunek nic nie jest wart. Monety przepadły.",
      lang,
    );
  return alt(
    "Good. A drawing is not collateral.",
    "Gut. Eine Zeichnung ist kein Pfand.",
    "Dobrze. Rysunek to nie zastaw.",
    lang,
  );
}

/**
 * Three banks ask for emergency coins. The child lends or refuses for each.
 * `quiz` hides the explanations, so the answer is not given away before Check.
 */
export function WindowRound({
  lang,
  onChange,
  order = WHO,
  quiz = false,
}: {
  lang: Lang;
  onChange: (choices: Partial<Record<Who, Choice>>) => void;
  order?: Who[];
  quiz?: boolean;
}) {
  const [choices, setChoices] = useState<Partial<Record<Who, Choice>>>({});
  const pick = (who: Who, c: Choice) => {
    const next = { ...choices, [who]: c };
    setChoices(next);
    onChange(next);
  };
  const lend = alt("Lend coins", "Münzen leihen", "Pożycz monety", lang);
  const refuse = alt("Refuse", "Ablehnen", "Odmów", lang);
  return (
    <Stage label={alt("Liquidity window", "Notkredit-Schalter", "Okienko pożyczek", lang)}>
      <div className="cb">
        <p className="cb-line">
          {alt(
            "A rumor scares people. Three banks ask for coins. Look at what each one offers.",
            "Ein Gerücht macht Angst. Drei Banken bitten um Münzen. Schau, was jede anbietet.",
            "Plotka straszy ludzi. Trzy banki proszą o monety. Zobacz, co każdy oferuje.",
            lang,
          )}
        </p>
        {order.map((w) => {
          const c = choices[w];
          const good = c !== undefined && SOUND[w] === (c === "lend");
          const cls = !c || quiz ? "cb-ask" : good ? "cb-ask cb-ask-good" : "cb-ask cb-ask-bad";
          return (
            <div className={cls} key={w}>
              <Offer who={w} />
              <span className="cb-name">{offerName(w, lang)}</span>
              <div className="cb-ask-buttons">
                <ToyButton pressed={c === "lend"} onClick={() => pick(w, "lend")}>
                  <span aria-hidden="true">{lend}</span>
                  <span className="sr-only">
                    {lend}: {offerName(w, lang)}
                  </span>
                </ToyButton>
                <ToyButton pressed={c === "refuse"} onClick={() => pick(w, "refuse")}>
                  <span aria-hidden="true">{refuse}</span>
                  <span className="sr-only">
                    {refuse}: {offerName(w, lang)}
                  </span>
                </ToyButton>
              </div>
              {c && !quiz && (
                <span className="cb-result" role="status">
                  <InlineIcon size={26}>
                    {good ? <Tick size={100} /> : <No size={100} />}
                  </InlineIcon>
                  {outcome(w, c, lang)}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </Stage>
  );
}

/** Free play: first the shield round, then the window round. Done when every bank has an answer. */
export function CentralBanksToy({ lang, onDone }: { lang: Lang; onDone?: () => void }) {
  const [shieldDone, setShieldDone] = useState(false);
  if (!shieldDone) return <ShieldRound lang={lang} onDone={() => setShieldDone(true)} />;
  return (
    <WindowRound
      lang={lang}
      onChange={(c) => {
        if (allAnswered(c)) onDone?.();
      }}
    />
  );
}
