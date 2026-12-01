import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BadExamplesDiagram,
  ExamplesDiagram,
  PatternDiagram,
  RulesDiagram,
  SurpriseDiagram,
  ToolDiagram,
} from "./ai.diagrams";
import { AiToy } from "./ai.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <AiToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <AiToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "ai",
  takeaway: T(
    "The sorter learned from many right fruit cards.",
    "Das Sortierprogramm lernte aus vielen richtigen Obstkarten.",
    "Program sortujący uczył się z wielu dobrze podpisanych kart z owocami.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Bea wants a program to sort her apples and pears.",
          "Bea möchte ein Programm, das ihre Äpfel und Birnen sortiert.",
          "Bea chce program, który posortuje jej jabłka i gruszki.",
        ),
        T(
          "Her old program has one rule: red means apple.",
          "Ihr altes Programm hat eine Regel: Rot heißt Apfel.",
          "Jej stary program ma jedną regułę: czerwone znaczy jabłko.",
        ),
        T(
          "That rule works for a red apple.",
          "Diese Regel passt zu einem roten Apfel.",
          "Ta reguła pasuje do czerwonego jabłka.",
        ),
      ],
      RulesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Then Bea finds a pear with red skin.",
          "Dann findet Bea eine Birne mit roter Schale.",
          "Potem Bea znajduje gruszkę z czerwoną skórką.",
        ),
        T(
          "The old program calls the pear an apple.",
          "Das alte Programm nennt die Birne einen Apfel.",
          "Stary program nazywa gruszkę jabłkiem.",
        ),
        T(
          "Bea could add another rule for this pear.",
          "Bea könnte für diese Birne eine weitere Regel ergänzen.",
          "Bea mogłaby dodać kolejną regułę dla tej gruszki.",
        ),
        T(
          "But many new fruits would need many new rules.",
          "Doch viele neue Früchte bräuchten viele neue Regeln.",
          "Ale wiele nowych owoców potrzebowałoby wielu nowych reguł.",
        ),
      ],
      SurpriseDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea tries a different way with photo cards.",
          "Bea probiert einen anderen Weg mit Fotokarten.",
          "Bea próbuje innego sposobu z kartami zdjęć.",
        ),
        T(
          "Each card shows a fruit and its right name.",
          "Jede Karte zeigt eine Frucht und ihren richtigen Namen.",
          "Każda karta pokazuje owoc i jego właściwą nazwę.",
        ),
        T(
          "The program compares many cards again and again.",
          "Das Programm vergleicht viele Karten immer wieder.",
          "Program porównuje wiele kart wciąż od nowa.",
        ),
        T(
          "Learning from examples is called *machine learning*.",
          "Lernen aus Beispielen heißt *maschinelles Lernen*.",
          "Uczenie się na przykładach nazywa się *uczeniem maszynowym*.",
        ),
      ],
      ExamplesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Round red apples gather in one group.",
          "Runde rote Äpfel sammeln sich in einer Gruppe.",
          "Okrągłe czerwone jabłka trafiają do jednej grupy.",
        ),
        T(
          "Long yellow pears gather in another group.",
          "Lange gelbe Birnen sammeln sich in einer anderen Gruppe.",
          "Długie żółte gruszki trafiają do drugiej grupy.",
        ),
        T(
          "The groups make a *pattern* the program can use.",
          "Die Gruppen bilden ein *Muster*, das das Programm nutzen kann.",
          "Grupy tworzą *wzorzec*, którego program może użyć.",
        ),
        T(
          "Now the red pear can join the pear group.",
          "Nun kann die rote Birne zur Birnengruppe gehören.",
          "Teraz czerwona gruszka może trafić do grupy gruszek.",
        ),
      ],
      PatternDiagram,
    ),
    animatedBeat(
      [
        T(
          "One pear card has the wrong apple name.",
          "Eine Birnenkarte hat fälschlich den Namen Apfel.",
          "Jedna karta gruszki ma błędną nazwę jabłko.",
        ),
        T(
          "That wrong card can lead to a wrong guess.",
          "Diese falsche Karte kann zu einem falschen Tipp führen.",
          "Ta błędna karta może prowadzić do błędnej odpowiedzi.",
        ),
        T(
          "Many right cards give the sorter a better chance.",
          "Viele richtige Karten geben dem Sortierer eine bessere Chance.",
          "Wiele poprawnych kart daje sorterowi większą szansę.",
        ),
      ],
      BadExamplesDiagram,
    ),
    animatedBeat(
      [
        T(
          "A sorter can help with photos, words, and data.",
          "Ein Sortierer kann bei Fotos, Wörtern und Daten helfen.",
          "Sorter może pomagać przy zdjęciach, słowach i danych.",
        ),
        T(
          "Tools like this are called *artificial intelligence*.",
          "Solche Werkzeuge heißen *Künstliche Intelligenz*.",
          "Takie narzędzia nazywamy *sztuczną inteligencją*.",
        ),
        T(
          "It turns what it receives into an answer.",
          "Es macht aus dem, was es erhält, eine Antwort.",
          "Z tego, co dostaje, tworzy odpowiedź.",
        ),
        T(
          "People choose the job and check the answer.",
          "Menschen wählen die Aufgabe und prüfen die Antwort.",
          "Ludzie wybierają zadanie i sprawdzają odpowiedź.",
        ),
      ],
      ToolDiagram,
    ),
  ],
  toyIntro: T(
    "Help Bea train the fruit sorter with photo cards.",
    "Hilf Bea, den Obstsortierer mit Fotokarten zu trainieren.",
    "Pomóż Bei trenować sorter owoców kartami ze zdjęciami.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "How does Bea's new sorter learn?",
        "Wie lernt Beas neuer Sortierer?",
        "Jak uczy się nowy sorter Bei?",
      ),
      options: [
        {
          text: T(
            "It compares many right photo cards",
            "Er vergleicht viele richtige Fotokarten",
            "Porównuje wiele dobrze podpisanych kart zdjęć",
          ),
          correct: true,
        },
        {
          text: T(
            "It only follows the red rule",
            "Er folgt nur der Rot-Regel",
            "Podąża tylko za regułą czerwieni",
          ),
        },
        {
          text: T(
            "It guesses before seeing any cards",
            "Er rät ohne Karten anzusehen",
            "Zgaduje, nie oglądając żadnych kart",
          ),
        },
      ],
      hint: T(
        "Remember Bea's photo cards with fruit names.",
        "Denk an Beas Fotokarten mit Obstnamen.",
        "Pomyśl o kartach Bei z nazwami owoców.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Which cards help the sorter most?",
        "Welche Karten helfen dem Sortierer am meisten?",
        "Które karty pomagają sorterowi najbardziej?",
      ),
      options: [
        {
          text: T(
            "Cards with mixed-up fruit names",
            "Karten mit vertauschten Obstnamen",
            "Karty z pomieszanymi nazwami owoców",
          ),
        },
        {
          text: T(
            "Many cards with right fruit names",
            "Viele Karten mit richtigen Obstnamen",
            "Wiele kart z właściwymi nazwami owoców",
          ),
          correct: true,
        },
        {
          text: T(
            "One empty card with no fruit",
            "Eine leere Karte ohne Obst",
            "Jedna pusta karta bez owocu",
          ),
        },
      ],
      hint: T(
        "The sorter needs many examples with the right names.",
        "Der Sortierer braucht viele Beispiele mit richtigen Namen.",
        "Sorter potrzebuje wielu przykładów z właściwymi nazwami.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Can you train the sorter to recognize Bea's red pear?",
        "Kannst du den Sortierer auf Beas rote Birne trainieren?",
        "Czy potrafisz nauczyć sorter rozpoznawać czerwoną gruszkę Bei?",
      ),
      Widget,
      hint: T(
        "Choose right tags and ten photo cards, then check.",
        "Wähle richtige Schilder und zehn Fotokarten, dann prüfe.",
        "Wybierz dobre podpisy i dziesięć kart, potem sprawdź.",
      ),
    },
  ],
  askDad: T(
    "Ask your parent: When should a person double-check an AI answer?",
    "Frag deine Eltern: Wann sollte ein Mensch eine KI-Antwort noch prüfen?",
    "Zapytaj rodziców: Kiedy człowiek powinien jeszcze sprawdzić odpowiedź AI?",
  ),
  realLife: {
    title: T(
      "AI weather research at DWD",
      "KI-Wetterforschung beim DWD",
      "Badania AI pogody w DWD",
    ),
    body: T(
      "The German Weather Service in Offenbach researches AI for weather forecasting and climate analysis. DWD reported an AI method that puts weather observations into forecast models. Scientists are testing how it can support future forecasts.",
      "Der Deutsche Wetterdienst in Offenbach erforscht KI für Wettervorhersagen und Klimaanalysen. Der DWD berichtete über eine KI-Methode, die Wetterbeobachtungen in Vorhersagemodelle bringt. Forschende prüfen, wie sie künftige Vorhersagen unterstützen kann.",
      "Niemiecka służba pogodowa w Offenbach bada AI do prognoz pogody i analiz klimatu. DWD opisał metodę AI, która wprowadza obserwacje pogody do modeli prognoz. Naukowcy sprawdzają, jak może wspierać przyszłe prognozy.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "NIST defines machine learning as computer systems that adapt and learn from data to improve accuracy.",
          "NIST beschreibt maschinelles Lernen als Computersysteme, die aus Daten lernen und ihre Genauigkeit verbessern.",
          "NIST opisuje uczenie maszynowe jako systemy komputerowe, które uczą się z danych i poprawiają dokładność.",
        ),
        source: "https://csrc.nist.gov/glossary/term/machine_learning",
      },
      {
        text: T(
          "NIST defines supervised learning as learning to predict labels or output values from data.",
          "NIST beschreibt überwachtes Lernen als das Vorhersagen von Beschriftungen oder Werten aus Daten.",
          "NIST opisuje uczenie nadzorowane jako przewidywanie etykiet lub wartości wyjściowych z danych.",
        ),
        source: "https://csrc.nist.gov/glossary/term/supervised_learning",
      },
      {
        text: T(
          "NIST lists pattern recognition and prediction among the purposes of machine learning models.",
          "NIST nennt Mustererkennung und Vorhersage als Zwecke von Modellen des maschinellen Lernens.",
          "NIST wymienia rozpoznawanie wzorców i przewidywanie jako zadania modeli uczenia maszynowego.",
        ),
        source:
          "https://www.nist.gov/system/files/documents/2021/08/20/ai-rmf-rif-0025-attachment2.pdf",
      },
      {
        text: T(
          "NIST says an AI model uses computational, statistical, or machine-learning techniques to make outputs from inputs.",
          "NIST erklärt, dass ein KI-Modell rechnerische, statistische oder Lernverfahren für Ausgaben aus Eingaben nutzt.",
          "NIST wyjaśnia, że model AI używa metod obliczeniowych, statystycznych lub uczenia do tworzenia wyników z danych wejściowych.",
        ),
        source: "https://csrc.nist.gov/glossary/term/artificial_intelligence_model",
      },
      {
        text: T(
          "DWD reported research that used AI to bring weather observations into forecast models and analysis processes.",
          "Der DWD berichtete über Forschung, die KI nutzt, um Wetterbeobachtungen in Vorhersagemodelle und Analysen einzubringen.",
          "DWD opisał badania używające AI do wprowadzania obserwacji pogody do modeli prognoz i analiz.",
        ),
        source:
          "https://www.dwd.de/DE/presse/pressemitteilungen/DE/2024/20240617_pm_ki.pdf?__blob=publicationFile&v=3",
      },
    ],
    simplified: [
      T(
        "Fruit cards make examples and labels easy to see. Real systems use many other kinds of data.",
        "Obstkarten machen Beispiele und Beschriftungen sichtbar. Echte Systeme nutzen viele andere Arten von Daten.",
        "Karty z owocami ułatwiają zobaczenie przykładów i podpisów. Prawdziwe systemy używają wielu innych danych.",
      ),
      T(
        "The toy score is a classroom example. Real systems need careful testing for their own jobs.",
        "Der Spielwert ist ein Unterrichtsbeispiel. Echte Systeme brauchen sorgfältige Tests für ihre Aufgaben.",
        "Wynik w zabawie jest przykładem szkolnym. Prawdziwe systemy potrzebują uważnych testów dla swoich zadań.",
      ),
    ],
  },
};
