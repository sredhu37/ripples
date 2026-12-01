import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BoxesDiagram,
  EngineDiagram,
  OddPebbleDiagram,
  OffersDiagram,
  PebblesDiagram,
  SharesDiagram,
  YourSkillDiagram,
} from "./scarcity_prices.diagrams";
import { ScarcityToy } from "./scarcity_prices.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <ScarcityToy lang={lang} onDone={onDone} />;
}

function ScarcityWidget({ lang, onAnswer }: WidgetProps) {
  return <ScarcityToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "scarcity_prices",
  takeaway: T(
    "Mira earns more coins because her useful skill is rare and wanted.",
    "Mira verdient mehr Münzen, weil ihr nützliches Können knapp und gefragt ist.",
    "Mira zarabia więcej monet, bo jej przydatna umiejętność jest rzadka i potrzebna.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Meet Pim. He carries boxes at the dock.",
          "Das ist Pim. Er trägt Kisten am Hafen.",
          "To Pim. Nosi skrzynki w porcie.",
        ),
        T(
          "He learns this job in ten minutes.",
          "Er lernt diese Arbeit in zehn Minuten.",
          "Uczy się tej pracy w dziesięć minut.",
        ),
        T(
          "Many helpers can carry boxes too.",
          "Viele Helfer können auch Kisten tragen.",
          "Wielu pomocników też umie nosić skrzynki.",
        ),
        T(
          "This *skill* is common, so Pim earns two coins each week.",
          "Diese *Fähigkeit* ist häufig, darum verdient Pim zwei Münzen pro Woche.",
          "Ta *umiejętność* jest powszechna, więc Pim zarabia dwie monety tygodniowo.",
        ),
      ],
      BoxesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn's boat engine stops.",
          "Finns Bootsmotor bleibt stehen.",
          "Silnik łodzi Finna przestaje działać.",
        ),
        T("Mira can fix it.", "Mira kann ihn reparieren.", "Mira potrafi go naprawić."),
        T(
          "She practised with books for years.",
          "Sie hat jahrelang mit Büchern geübt.",
          "Przez lata ćwiczyła z książkami.",
        ),
        T(
          "Only a few people have this *skill*.",
          "Nur wenige Menschen haben diese *Fähigkeit*.",
          "Tylko kilka osób ma tę *umiejętność*.",
        ),
      ],
      EngineDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn, Bea, and Sam need Mira's help.",
          "Finn, Bea und Sam brauchen Miras Hilfe.",
          "Finn, Bea i Sam potrzebują pomocy Miry.",
        ),
        T(
          "They each offer Mira more coins.",
          "Alle bieten Mira mehr Münzen an.",
          "Każde z nich oferuje Mirze więcej monet.",
        ),
        T(
          "Weekly pay for a job is a *salary*.",
          "Wöchentlicher Lohn für eine Arbeit ist ein *Gehalt*.",
          "Tygodniowa płaca za pracę to *pensja*.",
        ),
        T(
          "Mira chooses the highest offer.",
          "Mira wählt das höchste Angebot.",
          "Mira wybiera najwyższą ofertę.",
        ),
      ],
      OffersDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pip finds pebbles on every riverbank.",
          "Pip findet Kiesel an jedem Flussufer.",
          "Pip znajduje kamyki na każdym brzegu rzeki.",
        ),
        T(
          "Nobody pays coins for common pebbles.",
          "Niemand zahlt Münzen für gewöhnliche Kiesel.",
          "Nikt nie płaci monet za zwykłe kamyki.",
        ),
        T(
          "Then Pip finds a gold nugget.",
          "Dann findet Pip einen Goldklumpen.",
          "Potem Pip znajduje bryłkę złota.",
        ),
        T(
          "Something you own worth coins is an *asset*.",
          "Etwas, das dir gehört und Münzen wert ist, ist ein *Vermögenswert*.",
          "Coś, co posiadasz i co jest warte monet, to *aktywo*.",
        ),
      ],
      PebblesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea splits her bakery into ten pieces.",
          "Bea teilt ihre Bäckerei in zehn Teile.",
          "Bea dzieli swoją piekarnię na dziesięć części.",
        ),
        T(
          "Each piece is a *share*.",
          "Jeder Teil ist eine *Aktie*.",
          "Każda część to jedna *akcja*.",
        ),
        T(
          "Many town people want one.",
          "Viele Menschen in der Stadt wollen eine.",
          "Wiele osób w miasteczku chce jedną.",
        ),
        T(
          "More buyers can push the price higher.",
          "Mehr Käufer können den Preis erhöhen.",
          "Więcej kupujących może podnieść cenę.",
        ),
      ],
      SharesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pip has a one-of-a-kind pebble.",
          "Pip hat einen einzigartigen Kiesel.",
          "Pip ma jedyny taki kamyk.",
        ),
        T(
          "It is rare, but nobody wants it.",
          "Er ist selten, aber niemand will ihn.",
          "Jest rzadki, ale nikt go nie chce.",
        ),
        T(
          "Rare alone does not make something valuable.",
          "Selten allein macht etwas nicht wertvoll.",
          "Sama rzadkość nie czyni czegoś wartościowym.",
        ),
        T(
          "It must be rare and *wanted*.",
          "Es muss selten und *gefragt* sein.",
          "Musi być rzadkie i *pożądane*.",
        ),
      ],
      OddPebbleDiagram,
    ),
    animatedBeat(
      [
        T(
          "Mira practised until her skill was useful.",
          "Mira übte, bis ihr Können nützlich war.",
          "Mira ćwiczyła, aż jej umiejętność stała się przydatna.",
        ),
        T(
          "You can practise helpful skills too.",
          "Auch du kannst hilfreiche Fähigkeiten üben.",
          "Ty też możesz ćwiczyć przydatne umiejętności.",
        ),
        T(
          "Rare and wanted things can earn more coins.",
          "Seltene und gefragte Dinge können mehr Münzen bringen.",
          "Rzadkie i pożądane rzeczy mogą przynosić więcej monet.",
        ),
      ],
      YourSkillDiagram,
    ),
  ],
  toyIntro: T(
    "Change supply and demand. Watch the price move.",
    "Ändere Angebot und Nachfrage. Beobachte den Preis.",
    "Zmień podaż i popyt. Obserwuj cenę.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why can Mira ask for more coins?",
        "Warum kann Mira mehr Münzen verlangen?",
        "Dlaczego Mira może prosić o więcej monet?",
      ),
      options: [
        T(
          "Her useful skill is rare",
          "Ihre nützliche Fähigkeit ist knapp",
          "Jej przydatna umiejętność jest rzadka",
        ),
        T(
          "Her boat is painted gold",
          "Ihr Boot ist goldfarben",
          "Jej łódź jest pomalowana na złoto",
        ),
        T("She carries fewer books", "Sie trägt weniger Bücher", "Nosi mniej książek"),
      ].map((text, index) => ({ text, correct: index === 0 })),
      hint: T(
        "Few people can fix Finn's engine.",
        "Nur wenige Menschen können Finns Motor reparieren.",
        "Niewiele osób potrafi naprawić silnik Finna.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why does Pip's odd pebble cost zero coins?",
        "Warum kostet Pips seltsamer Kiesel null Münzen?",
        "Dlaczego dziwny kamyk Pipa kosztuje zero monet?",
      ),
      options: [
        T("It has three bumps", "Er hat drei Beulen", "Ma trzy guzki"),
        T("It is too shiny", "Er ist zu glänzend", "Jest zbyt błyszczący"),
        T("Nobody wants it", "Niemand will ihn", "Nikt go nie chce"),
      ].map((text, index) => ({ text, correct: index === 2 })),
      hint: T(
        "A rare thing needs buyers too.",
        "Auch eine seltene Sache braucht Käufer.",
        "Rzadka rzecz też potrzebuje kupujących.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Make Mira's weekly pay eight coins or more.",
        "Mache Miras Wochenlohn auf acht Münzen oder mehr.",
        "Ustaw tygodniową płacę Miry na osiem monet lub więcej.",
      ),
      Widget: ScarcityWidget,
      hint: T(
        "Try fewer skilled people and more shops.",
        "Probiere weniger Fachleute und mehr Läden.",
        "Spróbuj mniej fachowców i więcej sklepów.",
      ),
    },
  ],
  askDad: T(
    "Ask your parent: Which useful skill took them a long time to learn?",
    "Frage deine Eltern: Welche nützliche Fähigkeit brauchte bei ihnen lange zum Lernen?",
    "Zapytaj rodzica: Jakiej przydatnej umiejętności uczył się długo?",
  ),
  realLife: {
    title: T(
      "Real world: Deep-sea saturation divers and flight engineers",
      "Echte Welt: Tiefsee-Sättigungstaucher und Flugingenieure",
      "Prawdziwy świat: Nurkowie głębinowi i inżynierowie lotnictwa",
    ),
    body: T(
      "Commercial saturation divers spend weeks in pressurized living chambers hundreds of meters beneath the ocean to inspect pipelines. Because so few people in the world endure the intense physical risks and rigorous technical certifications, daily pay rates can exceed thousands of dollars.",
      "Sättigungstaucher leben wochenlang in Druckkammern tief im Meer, um Pipelines zu reparieren. Weil weltweit nur wenige Menschen diese körperlichen Risiken und extremen Prüfungen bestehen, betragen Tagesgagen oft mehrere Tausend Dollar.",
      "Nurkowie saturacyjni spędzają tygodnie w komorach ciśnieniowych setki metrów pod wodą, naprawiając rurociągi. Ponieważ na świecie garstka osób posiada kwalifikacje i znosi to ryzyko, ich stawki dzienne sięgają tysięcy dolarów.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "Gary Becker pioneered human capital theory, linking specialized education to wage differentials (Nobel Prize 1992).",
          "Gary Becker begründete die Humankapitaltheorie zur Erklärung von Lohnunterschieden (Nobelpreis 1992).",
          "Gary Becker stworzył teorię kapitału ludzkiego, wiążąc specjalistyczną edukację z różnicami płac (Nagroda Nobla 1992).",
        ),
        source: "https://www.nobelprize.org/prizes/economic-sciences/1992/summary/",
      },
      {
        text: T(
          "The World Gold Council estimates total above-ground gold stocks at approximately 212,500 metric tons as of 2024.",
          "Der World Gold Council schätzt die weltweiten Goldbestände auf etwa 212.500 Tonnen (Stand 2024).",
          "World Gold Council szacuje łączne światowe zasoby wydobytego złota na około 212 500 ton metrycznych (stan na 2024 r.).",
        ),
        source: "https://www.gold.org/goldhub/data/how-much-gold",
      },
      {
        text: T(
          "The US Bureau of Labor Statistics Occupational Outlook tracks wages across degrees of specialization and licensure.",
          "Das US-Arbeitsministerium dokumentiert Lohnunterschiede nach Spezialisierungsgrad und Zulassungen.",
          "Amerykańskie Biuro Statystyki Pracy rejestruje zależność wynagrodzeń od stopnia specjalizacji i licencji.",
        ),
        source: "https://www.bls.gov/ooh/",
      },
      {
        text: T(
          "Eugene Fama received the 2013 Nobel Prize in Economic Sciences for empirical analysis of asset pricing and equity markets.",
          "Eugene Fama erhielt 2013 den Nobelpreis für empirische Analysen zur Bewertung von Vermögenswerten.",
          "Eugene Fama otrzymał w 2013 roku Nagrodę Nobla za badania nad wyceną aktywów i rynkami akcji.",
        ),
        source: "https://www.nobelprize.org/prizes/economic-sciences/2013/summary/",
      },
      {
        text: T(
          "Adam Smith analyzed wage variations based on the hardship, trust, and expense of learning a trade in 1776.",
          "Adam Smith erklärte 1776 Lohnunterschiede durch Ausbildungsaufwand und gefordertes Vertrauen.",
          "Adam Smith w 1776 roku wyjaśnił różnice w płacach trudnością nauki zawodu i wymaganym zaufaniem.",
        ),
        source: "https://www.gutenberg.org/ebooks/3300",
      },
    ],
    simplified: [
      T(
        "The story shows one reason pay and prices can differ. Real pay and prices have many causes.",
        "Die Geschichte zeigt einen Grund für unterschiedliche Löhne und Preise. Echte Löhne und Preise haben viele Ursachen.",
        "Historia pokazuje jeden powód różnic w płacach i cenach. Prawdziwe płace i ceny mają wiele przyczyn.",
      ),
    ],
  },
};
