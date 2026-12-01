import { useEffect, useState } from "react";
import { DiagramCanvas } from "../components/diagram";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Cross, FruitPic, Pear, Robot, Tick, type Fruit } from "./ai.diagrams";
import "./ai.css";

export const EXAMPLE_CHOICES = [2, 5, 10] as const;
export const SURE_AT = 90;

export type Guess = "sure" | "unsure" | "wrong";

/**
 * How well the program knows the red pear, as a percent. Many photos with right name tags
 * teach it well. Mixed-up name tags teach it a wrong pattern, so more photos barely help.
 */
export function calcLearning(examples: number, tagsRight: boolean) {
  const table = tagsRight
    ? { 2: 50, 5: 80, 10: 98 }
    : ({ 2: 35, 5: 35, 10: 35 } as Record<number, number>);
  const accuracy = (table as Record<number, number>)[examples] ?? 30;
  const guess: Guess = accuracy >= SURE_AT ? "sure" : accuracy >= 75 ? "unsure" : "wrong";
  return { accuracy, guess, trained: accuracy >= SURE_AT };
}

export function calcPatternRecognition(sampleCount: number, hasCleanLabels: boolean) {
  const result = calcLearning(sampleCount, hasCleanLabels);
  return {
    sampleCount,
    hasCleanLabels,
    accuracy: result.accuracy,
    isTrained: result.trained,
    status: result.trained ? "trained" : result.guess === "unsure" ? "partial" : "untrained",
  } as const;
}

/** The photo at slot i: kind of fruit and whether its name tag is wrong. */
export function slotInfo(i: number, tagsRight: boolean): { kind: Fruit; tag: Fruit; bad: boolean } {
  const kind: Fruit = i % 2 === 0 ? "apple" : "pear";
  const bad = !tagsRight && i % 3 === 1;
  const tag: Fruit = bad ? (kind === "apple" ? "pear" : "apple") : kind;
  return { kind, tag, bad };
}

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Photo cards go into the sorting program, which guesses what the red pear is",
    redPear: "Red pear",
    photos: "Photos to learn from",
    tags: "Name tags",
    right: "Right tags",
    mixed: "Mixed-up tags",
    photosFor: "photos",
    accuracy: "Chance of a right guess",
    start: "Pick more photos. The program learns from every one.",
    moreTags: "The name tags are mixed up, so the program learns a wrong pattern. Try right tags.",
    morePhotos: "Right tags help. Now show it more photos.",
    unsure: "The program thinks it is a pear, but it is not sure.",
    wrong: "The program says apple. That is a mistake.",
    sure: "The program is sure: it is a pear. Many right examples did that.",
  },
  de: {
    stage: "Fotokarten gehen ins Sortierprogramm, das rät, was die rote Birne ist",
    redPear: "Rote Birne",
    photos: "Fotos zum Lernen",
    tags: "Namensschilder",
    right: "Richtige Schilder",
    mixed: "Durcheinander",
    photosFor: "Fotos",
    accuracy: "Chance auf einen richtigen Tipp",
    start: "Wähle mehr Fotos. Das Programm lernt von jedem.",
    moreTags:
      "Die Namensschilder sind durcheinander, also lernt das Programm ein falsches Muster. Probier richtige Schilder.",
    morePhotos: "Richtige Schilder helfen. Zeig ihm jetzt mehr Fotos.",
    unsure: "Das Programm denkt, es ist eine Birne, aber es ist nicht sicher.",
    wrong: "Das Programm sagt Apfel. Das ist ein Fehler.",
    sure: "Das Programm ist sicher: Es ist eine Birne. Viele richtige Beispiele haben das geschafft.",
  },
  pl: {
    stage: "Karty ze zdjęciami trafiają do programu, który zgaduje, czym jest czerwona gruszka",
    redPear: "Czerwona gruszka",
    photos: "Zdjęcia do nauki",
    tags: "Podpisy",
    right: "Dobre podpisy",
    mixed: "Pomieszane podpisy",
    photosFor: "zdjęć",
    accuracy: "Szansa na dobry typ",
    start: "Wybierz więcej zdjęć. Program uczy się z każdego.",
    moreTags:
      "Podpisy są pomieszane, więc program uczy się złego wzorca. Spróbuj dobrych podpisów.",
    morePhotos: "Dobre podpisy pomagają. Pokaż mu teraz więcej zdjęć.",
    unsure: "Program myśli, że to gruszka, ale nie jest pewny.",
    wrong: "Program mówi jabłko. To błąd.",
    sure: "Program jest pewny: to gruszka. Dużo dobrych przykładów to zrobiło.",
  },
};

/** One photo card in the pile: the fruit, and a small name tag that may be wrong. */
function ToyCard({
  x,
  y,
  kind,
  tag,
  bad,
}: {
  x: number;
  y: number;
  kind: Fruit;
  tag: Fruit;
  bad: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="48"
        height="66"
        rx="9"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth={2.5}
      />
      <FruitPic kind={kind} x={7} y={4} scale={0.58} />
      <rect
        x="6"
        y="46"
        width="36"
        height="14"
        rx="7"
        fill={bad ? "var(--color-accent-tint)" : "var(--color-sun-tint)"}
        stroke={bad ? "var(--color-accent)" : "var(--color-ink)"}
        strokeWidth={2}
      />
      <circle
        cx="24"
        cy="53"
        r="4.5"
        fill={tag === "apple" ? "var(--color-accent)" : "var(--color-sun)"}
        stroke="var(--color-ink)"
        strokeWidth={1.5}
      />
      {bad && <Cross x={42} y={6} r={9} />}
    </g>
  );
}

function SlotBox({ x, y }: { x: number; y: number }) {
  return (
    <rect
      x={x}
      y={y}
      width="48"
      height="66"
      rx="9"
      fill="none"
      stroke="var(--color-choice-border)"
      strokeWidth={2.5}
      strokeDasharray="6 5"
    />
  );
}

export function AiToy({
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
  const [examples, setExamples] = useState<number>(isWidget ? 2 : 5);
  const [tagsRight, setTagsRight] = useState(!isWidget);
  const text = copy[lang];
  const result = calcLearning(examples, tagsRight);

  useEffect(() => {
    if (!isWidget && result.trained) onDone?.();
  }, [isWidget, onDone, result.trained]);

  const prompt = result.trained
    ? text.sure
    : !tagsRight
      ? text.moreTags
      : examples < EXAMPLE_CHOICES[2]
        ? text.morePhotos
        : text.start;

  const guessText =
    result.guess === "sure" ? text.sure : result.guess === "unsure" ? text.unsure : text.wrong;

  return (
    <div className="ai-toy">
      <Stage label={text.stage}>
        <DiagramCanvas label={text.stage}>
          {Array.from({ length: 10 }, (_, i) => {
            const x = 12 + (i % 5) * 58;
            const y = 14 + Math.floor(i / 5) * 80;
            const info = slotInfo(i, tagsRight);
            return i < examples ? (
              <ToyCard key={i} x={x} y={y} {...info} />
            ) : (
              <SlotBox key={i} x={x} y={y} />
            );
          })}
          <Robot
            x={326}
            y={62}
            scale={1.1}
            mood={
              result.guess === "sure" ? "happy" : result.guess === "wrong" ? "confused" : "idle"
            }
          />
          <g transform="translate(470 6)">
            <path
              d="M18 80 L8 104 L46 80"
              fill="var(--color-surface)"
              stroke="var(--color-ink)"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <rect
              width="104"
              height="84"
              rx="22"
              fill="var(--color-surface)"
              stroke="var(--color-ink)"
              strokeWidth={3}
            />
            <rect x="21" y="77" width="24" height="7" fill="var(--color-surface)" />
            {result.guess === "wrong" ? (
              <>
                <FruitPic kind="apple" x={14} y={10} scale={1.05} />
                <Cross x={84} y={20} r={16} />
              </>
            ) : (
              <>
                <Pear x={14} y={4} scale={0.95} />
                {result.guess === "sure" ? (
                  <Tick x={84} y={20} r={16} />
                ) : (
                  <text
                    x="86"
                    y="34"
                    textAnchor="middle"
                    fontFamily="var(--font-heading)"
                    fontSize="34"
                    fontWeight="700"
                    fill="var(--color-ink)"
                  >
                    ?
                  </text>
                )}
              </>
            )}
          </g>
          <ellipse cx="548" cy="248" rx="52" ry="10" fill="var(--color-choice-border)" />
          <Pear red x={514} y={168} scale={1.1} />
          <text className="diagram-name" x="548" y="274" textAnchor="middle">
            {text.redPear}
          </text>
        </DiagramCanvas>
      </Stage>

      <div className="ai-meter" data-guess={result.guess}>
        <span className="ai-meter-label">{text.accuracy}</span>
        <div
          className="ai-meter-bar"
          role="meter"
          aria-label={text.accuracy}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={result.accuracy}
        >
          <span className="ai-meter-fill" style={{ width: `${result.accuracy}%` }} />
          <span className="ai-meter-goal" style={{ left: `${SURE_AT}%` }} />
        </div>
        <strong className="ai-meter-value">{result.accuracy}%</strong>
      </div>

      <div className="ai-controls">
        <div className="ai-group" role="group" aria-label={text.photos}>
          <span className="ai-group-label">{text.photos}</span>
          <div className="ai-group-row">
            {EXAMPLE_CHOICES.map((n) => (
              <ToyButton key={n} pressed={examples === n} onClick={() => setExamples(n)}>
                <span aria-label={`${n} ${text.photosFor}`}>{n}</span>
              </ToyButton>
            ))}
          </div>
        </div>
        <div className="ai-group" role="group" aria-label={text.tags}>
          <span className="ai-group-label">{text.tags}</span>
          <div className="ai-group-row">
            <ToyButton pressed={tagsRight} onClick={() => setTagsRight(true)}>
              {text.right}
            </ToyButton>
            <ToyButton pressed={!tagsRight} onClick={() => setTagsRight(false)}>
              {text.mixed}
            </ToyButton>
          </div>
        </div>
      </div>

      {isWidget ? (
        <>
          <p className="ai-say">{guessText}</p>
          <div className="row nav">
            <CheckButton lang={lang} onClick={() => onWidgetAnswer?.(result.trained)} />
          </div>
        </>
      ) : (
        <ActionPrompt lang={lang}>{prompt}</ActionPrompt>
      )}
    </div>
  );
}
