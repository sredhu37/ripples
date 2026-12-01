import { useState } from "react";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { BookGlyph, ParkGlyph, RingGlyph, TreeGlyph } from "./philanthropy.diagrams";
import "./philanthropy.css";

type Project = "library" | "swim" | "park";
const STEP = 10;
const YEARLY = 40;

interface PhilanthropyToyProps {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: (correct?: boolean) => void;
}

export function calcEndowmentDistribution(library: number, swim: number, park: number) {
  const totalAllocated = library + swim + park;
  const isSustainable = totalAllocated <= YEARLY;
  return { totalAllocated, isSustainable };
}

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "The foundation tree",
    endowment: "Endowment: 1,000 coins, protected",
    left: "Coins to give",
    nextYear: "Next year: 40 new coins",
    nextYearNone: "Next year: no coins",
    stump: "The tree is cut. No apples will grow.",
    library: "Library",
    swim: "Swim Dock",
    park: "Nature Park",
    coins: "coins",
    give: "Give 10 coins",
    reset: "Start again",
    cut: "Spend the whole tree",
    replant: "Plant the tree again",
    promptToy: "Give all the apples to the projects. Then try spending the whole tree.",
    promptQuiz: "Give ten coins with each tap. Library and Swim Dock need twenty each.",
    yes: "Yes. The tree is safe and both projects get twenty coins.",
    no: "Not yet. Aim for twenty coins at the Library and twenty at the Swim Dock.",
    done: "All forty coins are given. The tree stays and grows new apples.",
  },
  de: {
    stage: "Der Stiftungsbaum",
    endowment: "Stiftungsvermögen: 1.000 Münzen, geschützt",
    left: "Münzen zu verteilen",
    nextYear: "Nächstes Jahr: 40 neue Münzen",
    nextYearNone: "Nächstes Jahr: keine Münzen",
    stump: "Der Baum ist gefällt. Es wachsen keine Äpfel mehr.",
    library: "Bücherei",
    swim: "Schwimmsteg",
    park: "Naturpark",
    coins: "Münzen",
    give: "10 Münzen geben",
    reset: "Neu anfangen",
    cut: "Den ganzen Baum ausgeben",
    replant: "Den Baum neu pflanzen",
    promptToy: "Gib alle Äpfel an die Projekte. Probiere dann, den ganzen Baum auszugeben.",
    promptQuiz: "Jeder Tipp gibt zehn Münzen. Bücherei und Schwimmsteg brauchen je zwanzig.",
    yes: "Ja. Der Baum ist sicher und beide Projekte bekommen zwanzig Münzen.",
    no: "Noch nicht. Zwanzig Münzen für die Bücherei und zwanzig für den Schwimmsteg.",
    done: "Alle vierzig Münzen sind verteilt. Der Baum bleibt und trägt neue Äpfel.",
  },
  pl: {
    stage: "Drzewo fundacji",
    endowment: "Kapitał żelazny: 1000 monet, chroniony",
    left: "Monety do rozdania",
    nextYear: "Za rok: 40 nowych monet",
    nextYearNone: "Za rok: brak monet",
    stump: "Drzewo ścięte. Jabłka już nie wyrosną.",
    library: "Biblioteka",
    swim: "Pływalnia",
    park: "Park przyrody",
    coins: "monet",
    give: "Daj 10 monet",
    reset: "Zacznij od nowa",
    cut: "Wydaj całe drzewo",
    replant: "Posadź drzewo na nowo",
    promptToy: "Rozdaj wszystkie jabłka projektom. Potem spróbuj wydać całe drzewo.",
    promptQuiz:
      "Każde dotknięcie daje dziesięć monet. Biblioteka i pływalnia potrzebują po dwadzieścia.",
    yes: "Tak. Drzewo jest bezpieczne, a oba projekty dostają po dwadzieścia monet.",
    no: "Jeszcze nie. Dwadzieścia monet dla biblioteki i dwadzieścia dla pływalni.",
    done: "Wszystkie czterdzieści monet rozdane. Drzewo stoi i rodzi nowe jabłka.",
  },
};

const GLYPH = {
  library: BookGlyph,
  swim: RingGlyph,
  park: ParkGlyph,
} as const;

export function PhilanthropyToy({ lang, mode = "toy", onDone }: PhilanthropyToyProps) {
  const [given, setGiven] = useState<Record<Project, number>>({
    library: 0,
    swim: 0,
    park: 0,
  });
  const [cut, setCut] = useState(false);
  const [feedback, setFeedback] = useState<"yes" | "no" | "done" | null>(null);
  const words = copy[lang];
  const { totalAllocated } = calcEndowmentDistribution(given.library, given.swim, given.park);
  const left = YEARLY - totalAllocated;

  const give = (project: Project) => {
    if (left < STEP || cut) return;
    const next = { ...given, [project]: given[project] + STEP };
    setGiven(next);
    setFeedback(null);
    if (mode === "toy" && left - STEP === 0) {
      setFeedback("done");
      onDone?.(true);
    }
  };
  const reset = () => {
    setGiven({ library: 0, swim: 0, park: 0 });
    setFeedback(null);
  };
  const check = () => {
    const correct = given.library === 20 && given.swim === 20;
    setFeedback(correct ? "yes" : "no");
    onDone?.(correct);
  };

  const names: Record<Project, string> = {
    library: words.library,
    swim: words.swim,
    park: words.park,
  };

  return (
    <Stage label={words.stage}>
      <div className="ph-toy">
        <div className="ph-tree">
          <svg viewBox="0 0 100 102" className="ph-tree-svg" role="img" aria-label={words.stage}>
            <TreeGlyph x={0} y={0} apples={cut ? 0 : left / STEP} stump={cut} />
          </svg>
          <div className="ph-tree-text">
            <strong>{cut ? words.stump : words.endowment}</strong>
            <span className="ph-left">
              {words.left}: <strong>{cut ? 0 : left}</strong>
            </span>
            <span>{cut ? words.nextYearNone : words.nextYear}</span>
          </div>
        </div>
        <div className="ph-projects">
          {(["library", "swim", "park"] as const).map((p) => {
            const Glyph = GLYPH[p];
            return (
              <div className="ph-project" key={p}>
                <svg viewBox="0 0 100 100" className="ph-glyph" aria-hidden="true">
                  <Glyph x={0} y={0} />
                </svg>
                <strong>{names[p]}</strong>
                <span className="ph-coins">
                  {given[p]} {words.coins}
                </span>
                <ToyButton onClick={() => give(p)} disabled={cut || left < STEP}>
                  {words.give}
                </ToyButton>
              </div>
            );
          })}
        </div>
      </div>
      <ActionPrompt lang={lang}>{mode === "toy" ? words.promptToy : words.promptQuiz}</ActionPrompt>
      <div className="ph-actions">
        <ToyButton onClick={reset} disabled={totalAllocated === 0}>
          {words.reset}
        </ToyButton>
        {mode === "toy" && (
          <ToyButton onClick={() => setCut((c) => !c)} pressed={cut}>
            {cut ? words.replant : words.cut}
          </ToyButton>
        )}
        {mode === "quiz" && <CheckButton lang={lang} onClick={check} />}
      </div>
      {feedback && (
        <p className={`ph-feedback ph-${feedback}`} role="status">
          {words[feedback]}
        </p>
      )}
    </Stage>
  );
}
