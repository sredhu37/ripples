import { useState } from "react";
import { CheckButton, Slider } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { TownScene } from "./whygovernment.diagrams";
import { RULES_MAX, RULES_MIN, isBalanced } from "./whygovernment.logic";
import "./whygovernment.css";

const alt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

function status(level: number, lang: Lang): string {
  switch (level) {
    case 0:
      return alt(
        "No rules: carts crash and the well is muddy.",
        "Keine Regeln: Die Karren stoßen zusammen und der Brunnen ist schlammig.",
        "Brak zasad: wozy się zderzają, a studnia jest brudna.",
        lang,
      );
    case 1:
      return alt(
        "Too few rules: carts still crash, the well stays muddy.",
        "Zu wenige Regeln: Die Karren stoßen noch zusammen, der Brunnen bleibt schlammig.",
        "Za mało zasad: wozy nadal się zderzają, a studnia jest brudna.",
        lang,
      );
    case 2:
      return alt(
        "A few clear rules: carts roll and the well is clean.",
        "Ein paar klare Regeln: Die Karren rollen und der Brunnen ist sauber.",
        "Kilka jasnych zasad: wozy jadą, a studnia jest czysta.",
        lang,
      );
    case 3:
      return alt(
        "Many rules: carts wait at every sign. It is slow.",
        "Viele Regeln: Die Karren warten an jedem Schild. Es geht langsam.",
        "Dużo zasad: wozy czekają przy każdym znaku. Jedzie się wolno.",
        lang,
      );
    default:
      return alt(
        "Rules for everything: the road is jammed.",
        "Regeln für alles: Die Straße ist verstopft.",
        "Zasady na wszystko: droga jest zakorkowana.",
        lang,
      );
  }
}

function RulesSlider({
  lang,
  level,
  onChange,
}: {
  lang: Lang;
  level: number;
  onChange: (v: number) => void;
}) {
  return (
    <Slider
      label={alt("Rules", "Regeln", "Zasady", lang)}
      value={level}
      min={RULES_MIN}
      max={RULES_MAX}
      onChange={onChange}
      left={alt("No rules", "Keine Regeln", "Brak zasad", lang)}
      right={alt("Rules for everything", "Regeln für alles", "Zasady na wszystko", lang)}
    />
  );
}

export function WhyGovernmentToy({ lang, onDone }: { lang: Lang; onDone?: () => void }) {
  const [level, setLevel] = useState(0);
  const [done, setDone] = useState(false);
  const change = (v: number) => {
    setLevel(v);
    if (!done && isBalanced(v)) {
      setDone(true);
      onDone?.();
    }
  };
  return (
    <div className="wg">
      <p className="wg-prompt">
        {alt(
          "Find the setting where the carts roll and the well is clean.",
          "Finde die Stufe, bei der die Karren rollen und der Brunnen sauber ist.",
          "Znajdź poziom, przy którym wozy jadą, a studnia jest czysta.",
          lang,
        )}
      </p>
      <TownScene lang={lang} level={level} />
      <RulesSlider lang={lang} level={level} onChange={change} />
      <p className={`wg-status ${isBalanced(level) ? "wg-ok" : "wg-bad"}`} role="status">
        {status(level, lang)}
      </p>
    </div>
  );
}

/** Widget question: set the slider, then press Check. Wrong answers can be tried again. */
export function WhyGovernmentWidget({
  lang,
  onAnswer,
}: {
  lang: Lang;
  onAnswer: (correct: boolean) => void;
}) {
  const [level, setLevel] = useState(RULES_MAX);
  return (
    <div className="wg">
      <TownScene lang={lang} level={level} />
      <RulesSlider lang={lang} level={level} onChange={setLevel} />
      <p className="wg-status" role="status">
        {status(level, lang)}
      </p>
      <CheckButton lang={lang} onClick={() => onAnswer(isBalanced(level))} />
    </div>
  );
}
