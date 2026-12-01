import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  CreativityDiagram,
  EmpathyDiagram,
  SpeedDiagram,
  TeamDiagram,
  ToolsDiagram,
  ValuesDiagram,
} from "./humanedge.diagrams";
import { HumanEdgeToy } from "./humanedge.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <HumanEdgeToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <HumanEdgeToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "humanedge",
  takeaway: T(
    "A helper machine can work fast. People choose the kind and fair way to use it.",
    "Eine Helfer-Maschine kann schnell arbeiten. Menschen wählen den guten und fairen Weg für sie.",
    "Maszyna pomocnik może pracować szybko. Ludzie wybierają dobry i uczciwy sposób jej użycia.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "People have always made *tools* to help with hard jobs.",
          "Menschen bauen seit jeher *Werkzeuge* für schwere Aufgaben.",
          "Ludzie od zawsze tworzą *narzędzia* do trudnych zadań.",
        ),
        T(
          "A stone axe helped people cut wood.",
          "Ein Faustkeil half Menschen beim Holzschneiden.",
          "Kamienny topór pomagał ludziom rąbać drewno.",
        ),
        T(
          "Later, engines and computers helped with bigger jobs.",
          "Später halfen Motoren und Computer bei größeren Aufgaben.",
          "Później silniki i komputery pomagały w większych zadaniach.",
        ),
        T(
          "Now a helper machine can work beside us.",
          "Jetzt kann eine Helfer-Maschine neben uns arbeiten.",
          "Teraz maszyna pomocnik może pracować obok nas.",
        ),
      ],
      ToolsDiagram,
    ),
    animatedBeat(
      [
        T(
          "A helper machine can count coins very fast.",
          "Eine Helfer-Maschine kann Münzen sehr schnell zählen.",
          "Maszyna pomocnik potrafi bardzo szybko liczyć monety.",
        ),
        T(
          "Finn gets tired when counting a long row.",
          "Finn wird müde, wenn er eine lange Reihe zählt.",
          "Finn męczy się, gdy liczy długi rząd.",
        ),
        T(
          "The machine can sort coins, fish and notes.",
          "Die Maschine kann Münzen, Fische und Notizen sortieren.",
          "Maszyna może sortować monety, ryby i notatki.",
        ),
        T(
          "But people decide which jobs matter most.",
          "Aber Menschen entscheiden, welche Aufgaben am wichtigsten sind.",
          "Ale ludzie decydują, które zadania są najważniejsze.",
        ),
      ],
      SpeedDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pim loses a kite and feels sad.",
          "Pim verliert einen Drachen und ist traurig.",
          "Pim gubi latawiec i jest smutny.",
        ),
        T(
          "The helper machine can find the kite picture.",
          "Die Helfer-Maschine kann das Bild des Drachens finden.",
          "Maszyna pomocnik może znaleźć obrazek latawca.",
        ),
        T(
          "Bea sits with Pim and listens kindly.",
          "Bea setzt sich zu Pim und hört freundlich zu.",
          "Bea siada z Pimem i słucha życzliwie.",
        ),
        T(
          "That caring feeling is called *empathy*.",
          "Dieses mitfühlende Gefühl heißt *Mitgefühl*.",
          "To troskliwe uczucie nazywa się *empatią*.",
        ),
      ],
      EmpathyDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn thinks of fish. Bea thinks of bread.",
          "Finn denkt an Fische. Bea denkt an Brot.",
          "Finn myśli o rybach. Bea myśli o chlebie.",
        ),
        T(
          "Sam thinks of shoes. Each has an idea.",
          "Sam denkt an Schuhe. Alle haben eine Idee.",
          "Sam myśli o butach. Każdy ma jakiś pomysł.",
        ),
        T(
          "Together they make one new plan.",
          "Zusammen machen sie einen neuen Plan.",
          "Razem układają jeden nowy plan.",
        ),
        T(
          "Making new ideas is called *creativity*.",
          "Neue Ideen machen heißt *Kreativität*.",
          "Tworzenie nowych pomysłów to *kreatywność*.",
        ),
      ],
      CreativityDiagram,
    ),
    animatedBeat(
      [
        T(
          "The fastest path takes bread through Pip's flowers.",
          "Der schnellste Weg führt das Brot durch Pips Blumen.",
          "Najszybsza droga prowadzi chleb przez kwiaty Pipa.",
        ),
        T(
          "The helper machine chooses that fast path.",
          "Die Helfer-Maschine wählt diesen schnellen Weg.",
          "Maszyna pomocnik wybiera tę szybką drogę.",
        ),
        T(
          "Bea stops and thinks about Pip's garden.",
          "Bea hält an und denkt an Pips Garten.",
          "Bea zatrzymuje się i myśli o ogrodzie Pipa.",
        ),
        T(
          "She picks the longer path. Her *values* guide her.",
          "Sie wählt den längeren Weg. Ihre *Werte* leiten sie.",
          "Wybiera dłuższą drogę. Jej *wartości* ją prowadzą.",
        ),
      ],
      ValuesDiagram,
    ),
    animatedBeat(
      [
        T(
          "A helper machine and people can work as a team.",
          "Eine Helfer-Maschine und Menschen können im Team arbeiten.",
          "Maszyna pomocnik i ludzie mogą pracować jako zespół.",
        ),
        T(
          "The machine brings speed. People bring care and ideas.",
          "Die Maschine bringt Tempo. Menschen bringen Fürsorge und Ideen.",
          "Maszyna daje tempo. Ludzie dają troskę i pomysły.",
        ),
        T(
          "This is our *human edge*: choosing a good direction.",
          "Das ist unser *menschlicher Vorteil*: eine gute Richtung wählen.",
          "To nasza *ludzka przewaga*: wybór dobrego kierunku.",
        ),
        T(
          "People hold the wheel when using powerful tools.",
          "Menschen halten das Steuerrad bei mächtigen Werkzeugen.",
          "Ludzie trzymają ster, gdy używają potężnych narzędzi.",
        ),
      ],
      TeamDiagram,
    ),
  ],
  toyIntro: T(
    "Pick a helper and a guide. Watch the bread trip through Pip's garden.",
    "Wähle einen Helfer und eine Leitlinie. Sieh dir die Brot-Fahrt durch Pips Garten an.",
    "Wybierz pomocnika i wskazówkę. Zobacz, jak chleb jedzie przez ogród Pipa.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What can people add when a helper machine works fast?",
        "Was können Menschen ergänzen, wenn eine Helfer-Maschine schnell arbeitet?",
        "Co mogą dodać ludzie, gdy maszyna pomocnik pracuje szybko?",
      ),
      options: [
        {
          text: T(
            "Care, ideas and fair choices",
            "Fürsorge, Ideen und faire Entscheidungen",
            "Troskę, pomysły i uczciwe wybory",
          ),
          correct: true,
        },
        {
          text: T(
            "A louder motor and bigger wheels",
            "Einen lauteren Motor und größere Räder",
            "Głośniejszy silnik i większe koła",
          ),
        },
        {
          text: T("A hat made of toast", "Einen Hut aus Toast", "Kapelusz z tostów"),
        },
      ],
      hint: T(
        "Remember Bea. She noticed Pip's flowers and chose a kind path.",
        "Denk an Bea. Sie sah Pips Blumen und wählte einen freundlichen Weg.",
        "Pamiętaj o Bei. Zauważyła kwiaty Pipa i wybrała życzliwą drogę.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why did Bea choose the longer path with the bread?",
        "Warum wählte Bea den längeren Weg mit dem Brot?",
        "Dlaczego Bea wybrała dłuższą drogę z chlebem?",
      ),
      options: [
        {
          text: T(
            "She wanted to protect Pip's flowers",
            "Sie wollte Pips Blumen schützen",
            "Chciała ochronić kwiaty Pipa",
          ),
          correct: true,
        },
        {
          text: T(
            "She forgot where the bakery was",
            "Sie vergaß, wo die Bäckerei war",
            "Zapomniała, gdzie była piekarnia",
          ),
        },
        {
          text: T(
            "The bread asked for a holiday",
            "Das Brot wollte Urlaub machen",
            "Chleb poprosił o wakacje",
          ),
        },
      ],
      hint: T(
        "The short path would squash the flowers. Bea cared about Pip's garden.",
        "Der kurze Weg würde die Blumen zerdrücken. Bea achtete auf Pips Garten.",
        "Krótka droga zgniótłaby kwiaty. Bea dbała o ogród Pipa.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Choose helpful tools and caring values. Then tap Check.",
        "Wähle hilfreiche Werkzeuge und fürsorgliche Werte. Tippe dann auf Prüfen.",
        "Wybierz pomocne narzędzia i troskliwe wartości. Potem naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Pick a helpful machine and the option that cares for everyone.",
        "Wähle eine hilfreiche Maschine und die Option, die sich um alle kümmert.",
        "Wybierz pomocną maszynę i opcję, która troszczy się o wszystkich.",
      ),
    },
  ],
  askDad: T(
    "Ask your parent: What rule would you give a helper machine in our home?",
    "Frag deine Eltern: Welche Regel würdest du einer Helfer-Maschine bei uns geben?",
    "Zapytaj rodzica: Jaką zasadę dałbyś maszynie pomocnikowi w naszym domu?",
  ),
  realLife: {
    title: T("UNESCO and AI ethics", "UNESCO und KI-Ethik", "UNESCO i etyka AI"),
    body: T(
      "In November 2021, 193 UNESCO member states adopted a recommendation on AI ethics. It says technology should protect human dignity, human rights, equality and the environment.",
      "Im November 2021 nahmen 193 UNESCO-Mitgliedsstaaten eine Empfehlung zur KI-Ethik an. Sie sagt, Technik soll Menschenwürde, Menschenrechte, Gleichheit und die Umwelt schützen.",
      "W listopadzie 2021 roku 193 państwa UNESCO przyjęły zalecenie dotyczące etyki AI. Mówi ono, że technologia powinna chronić godność, prawa, równość i środowisko.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "In November 2021, UNESCO member states adopted the first global standard-setting instrument on the ethics of artificial intelligence.",
          "Im November 2021 verabschiedeten die UNESCO-Mitgliedsstaaten das erste weltweite Regelwerk zur KI-Ethik.",
          "W listopadzie 2021 roku państwa członkowskie UNESCO przyjęły pierwszy globalny instrument normatywny w dziedzinie etyki sztucznej inteligencji.",
        ),
        source: "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics",
      },
      {
        text: T(
          "The European Union passed the EU AI Act in 2024 to establish risk-based ethical boundaries and safeguards for artificial intelligence applications.",
          "Die Europäische Union verabschiedete 2024 den EU AI Act, um risikobasierte ethische Leitplanken für KI zu schaffen.",
          "Unia Europejska uchwaliła w 2024 roku Akt o sztucznej inteligencji, wprowadzający wiążące ramy etyczne i ochronne.",
        ),
        source: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
      },
      {
        text: T(
          "Cognitive science research highlights that empathy, shared intentionality, and cultural learning distinguish human cognition from machine computing.",
          "Kognitionswissenschaftler betonen, dass Empathie, geteilte Absichten und kulturelles Lernen menschliches Denken auszeichnen.",
          "Badania kognitywistyki wskazują, że empatia, wspólna intencjonalność i uczenie się kulturowe wyróżniają ludzkie poznanie.",
        ),
        source: "https://www.mpib-berlin.mpg.de/research/research-centers/adaptive-rationality",
      },
      {
        text: T(
          "The Stanford Institute for Human-Centered AI was founded to guide machine intelligence with multidisciplinary humanistic values.",
          "Das Stanford Institute for Human-Centered AI wurde gegründet, um maschinelle Intelligenz an humanistischen Werten auszurichten.",
          "Stanford Institute for Human-Centered AI powstał, aby kierować rozwojem sztucznej inteligencji w oparciu o wartości humanistyczne.",
        ),
        source: "https://hai.stanford.edu/about",
      },
      {
        text: T(
          "Historical studies on technological revolutions show that long-term social flourishing depends on democratic institutions and public investment in people.",
          "Historische Studien zeigen, dass gesellschaftlicher Wohlstand durch Technik von demokratischen Institutionen abhängt.",
          "Badania historyczne nad rewolucjami technicznymi wskazują, że dobrobyt zależy od instytucji demokratycznych i inwestycji w ludzi.",
        ),
        source:
          "https://www.nber.org/books-and-chapters/power-and-progress-our-thousand-year-struggle-over-technology-and-prosperity",
      },
    ],
    simplified: [
      T(
        "The story treats the helper machine as a tool. Real AI systems have limits and need careful human oversight.",
        "Die Geschichte zeigt die Helfer-Maschine als Werkzeug. Echte KI-Systeme haben Grenzen und brauchen sorgfältige menschliche Aufsicht.",
        "Historia pokazuje maszynę pomocnik jako narzędzie. Prawdziwe systemy AI mają granice i potrzebują uważnego nadzoru ludzi.",
      ),
      T(
        "One kind choice cannot solve every problem. It shows that people can set goals for technology.",
        "Eine freundliche Entscheidung löst nicht jedes Problem. Sie zeigt, dass Menschen Ziele für Technik setzen können.",
        "Jeden dobry wybór nie rozwiąże każdego problemu. Pokazuje, że ludzie mogą wyznaczać cele dla technologii.",
      ),
    ],
  },
};
