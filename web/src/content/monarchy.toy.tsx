import { useState } from "react";
import { CastPerson } from "../components/cast";
import { DiagramCanvas } from "../components/diagram";
import { CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Ball, CoinGrid, Council, Road, Ruler } from "./monarchy.diagrams";
import "./monarchy.css";

export type Rule = "alone" | "council";
export type Trait = "wise" | "careless";

/** What the island looks like for a rule and a ruler. */
export function islandState(rule: Rule, trait: Trait) {
  const bad = rule === "alone" && trait === "careless";
  return { cracked: bad, coins: bad ? 8 : 3 };
}

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Castle Island",
    alone: "One ruler decides",
    council: "Council decides",
    next: "Next ruler",
    wise: "Wise ruler",
    careless: "Careless ruler",
    roads: "Roads",
    smooth: "smooth",
    cracked: "cracked",
    coins: "Coins to pay",
    who: "Who decides",
    whoAlone: "the ruler",
    whoCouncil: "the council",
    start: "Press Next ruler. Watch the roads.",
    switchRule: "Now choose the council. Watch the roads again.",
    done: "With a council and written rules, the roads stay smooth.",
    quizYes: "The roads are smooth again.",
    quizNo: "The roads are still cracked. Try the other rule.",
  },
  de: {
    stage: "Schlossinsel",
    alone: "Ein Herrscher entscheidet",
    council: "Der Rat entscheidet",
    next: "Nächster Herrscher",
    wise: "Weiser Herrscher",
    careless: "Sorgloser Herrscher",
    roads: "Straßen",
    smooth: "glatt",
    cracked: "kaputt",
    coins: "Münzen zu zahlen",
    who: "Wer entscheidet",
    whoAlone: "der Herrscher",
    whoCouncil: "der Rat",
    start: "Drücke auf Nächster Herrscher. Schau auf die Straßen.",
    switchRule: "Wähle jetzt den Rat. Schau noch einmal auf die Straßen.",
    done: "Mit Rat und aufgeschriebenen Regeln bleiben die Straßen glatt.",
    quizYes: "Die Straßen sind wieder glatt.",
    quizNo: "Die Straßen sind noch kaputt. Probiere die andere Regel.",
  },
  pl: {
    stage: "Wyspa Zamkowa",
    alone: "Jeden władca decyduje",
    council: "Rada decyduje",
    next: "Następny władca",
    wise: "Mądry władca",
    careless: "Beztroski władca",
    roads: "Drogi",
    smooth: "równe",
    cracked: "popękane",
    coins: "Monety do zapłaty",
    who: "Kto decyduje",
    whoAlone: "władca",
    whoCouncil: "rada",
    start: "Naciśnij Następny władca. Patrz na drogi.",
    switchRule: "Teraz wybierz radę. Znów patrz na drogi.",
    done: "Dzięki radzie i spisanym zasadom drogi pozostają równe.",
    quizYes: "Drogi znowu są równe.",
    quizNo: "Drogi nadal są popękane. Spróbuj drugiej zasady.",
  },
};

function IslandScene({
  rule,
  trait,
  words,
}: {
  rule: Rule;
  trait: Trait;
  words: Record<string, string>;
}) {
  const { cracked, coins } = islandState(rule, trait);
  return (
    <DiagramCanvas label={words.stage}>
      <Ruler x={34} y={62} mood={cracked ? "sad" : "happy"} size={1.15} />
      {trait === "careless" && <Ball x={160} y={196} />}
      {rule === "council" && (
        <g>
          <Council x={190} y={42} size={150} />
        </g>
      )}
      {rule === "alone" && (
        <CastPerson who="Pip" x={240} y={42} size={150} mood={cracked ? "sad" : "happy"} />
      )}
      <CoinGrid x={470} y={34} count={coins} size={34} />
      <Road x={190} y={196} w={430} cracked={cracked} />
    </DiagramCanvas>
  );
}

export function MonarchyToy({
  lang,
  mode = "toy",
  onDone,
  onWidgetAnswer,
}: {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onWidgetAnswer?: (correct: boolean) => void;
}) {
  const quiz = mode === "quiz";
  const words = copy[lang];
  const [rule, setRule] = useState<Rule>("alone");
  const [trait, setTrait] = useState<Trait>(quiz ? "careless" : "wise");
  const [seenAlone, setSeenAlone] = useState(false);
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null);
  const [finished, setFinished] = useState(false);

  const update = (nextRule: Rule, nextTrait: Trait) => {
    setRule(nextRule);
    setTrait(nextTrait);
    setFeedback(null);
    if (quiz) return;
    const bad = islandState(nextRule, nextTrait).cracked;
    const sawAlone = seenAlone || bad;
    setSeenAlone(sawAlone);
    if (sawAlone && nextRule === "council" && nextTrait === "careless" && !finished) {
      setFinished(true);
      onDone?.();
    }
  };

  const state = islandState(rule, trait);
  const prompt = finished ? words.done : seenAlone ? words.switchRule : words.start;

  return (
    <div className="monarchy-toy">
      <Stage label={words.stage}>
        <IslandScene rule={rule} trait={trait} words={words} />
      </Stage>
      <div className="monarchy-controls">
        <ToyButton pressed={rule === "alone"} onClick={() => update("alone", trait)}>
          {words.alone}
        </ToyButton>
        <ToyButton pressed={rule === "council"} onClick={() => update("council", trait)}>
          {words.council}
        </ToyButton>
        {!quiz && (
          <ToyButton
            hint={!seenAlone}
            onClick={() => update(rule, trait === "wise" ? "careless" : "wise")}
          >
            {words.next}
          </ToyButton>
        )}
      </div>
      {!quiz && (
        <div className="monarchy-facts">
          <span className="monarchy-pill">{trait === "wise" ? words.wise : words.careless}</span>
          <span className="monarchy-pill">
            {words.who}: {rule === "alone" ? words.whoAlone : words.whoCouncil}
          </span>
          <span className={`monarchy-pill ${state.cracked ? "bad" : "good"}`}>
            {words.roads}: {state.cracked ? words.cracked : words.smooth}
          </span>
          <span className="monarchy-pill">
            {words.coins}: {state.coins}
          </span>
        </div>
      )}
      {quiz ? (
        <>
          <div className="row nav">
            <CheckButton
              lang={lang}
              onClick={() => {
                const ok = rule === "council";
                setFeedback(ok ? "yes" : "no");
                onWidgetAnswer?.(ok);
              }}
            />
          </div>
          {feedback && (
            <p className="monarchy-prompt" role="status">
              {feedback === "yes" ? words.quizYes : words.quizNo}
            </p>
          )}
        </>
      ) : (
        <p className="monarchy-prompt" role="status">
          {prompt}
        </p>
      )}
    </div>
  );
}
