import { useState } from "react";
import { CheckButton, animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BikeGoalDiagram,
  BootDiagram,
  PocketMoneyDiagram,
  RainyJarDiagram,
  SaveDiagram,
  SweetsDiagram,
  WeeksDiagram,
} from "./savings.diagrams";
import { Planner, plan } from "./savings.toy";

// The planner logic lives in savings.toy.tsx; re-exported here for the tests.
export { plan } from "./savings.toy";
export type { Plan, PlanWeek, RainPaidBy } from "./savings.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  const [save, setSave] = useState(2);
  return <Planner lang={lang} full save={save} setSave={setSave} onDone={onDone} />;
}

function BikeInFourWidget({ lang, onAnswer }: WidgetProps) {
  const [save, setSave] = useState(2);
  // The widget has no rainy-day jar and no rain, so the plan is plan(save, false, false).
  const p = plan(save, false, false);
  const ok = p.bikeWeek !== null && p.bikeWeek <= 4 && p.treats >= 1;
  return (
    <>
      <Planner lang={lang} full={false} save={save} setSave={setSave} />
      <div className="row nav">
        <CheckButton lang={lang} onClick={() => onAnswer(ok)} />
      </div>
    </>
  );
}

export const lesson: Lesson = {
  id: "savings",
  takeaway: T(
    "Pip saves a few coins every week, and a rainy-day jar keeps the bike plan safe.",
    "Pip legt jede Woche ein paar Münzen zurück, und ein Regentag-Glas schützt den Fahrradplan.",
    "Pip odkłada co tydzień kilka monet, a słoik na czarną godzinę chroni plan na rower.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "This is Pip. Pip lives in Ripple Town too.",
          "Das ist Pip. Pip wohnt auch in Ripple Town.",
          "To jest Pip. Pip też mieszka w Ripple Town.",
        ),
        T(
          "Every week, Dad gives Pip 4 coins.",
          "Jede Woche gibt Papa Pip 4 Münzen.",
          "Co tydzień Tata daje Pipowi 4 monety.",
        ),
        T(
          "Money a child gets every week is called *pocket money*.",
          "Geld, das ein Kind jede Woche bekommt, heißt *Taschengeld*.",
          "Pieniądze, które dziecko dostaje co tydzień, to *kieszonkowe*.",
        ),
        T(
          "Pip can choose what to do with it. Sweets? Or something bigger?",
          "Pip darf selbst wählen, was damit passiert. Süßes? Oder etwas Größeres?",
          "Pip sam wybiera, co z nimi zrobi. Słodycze? A może coś większego?",
        ),
      ],
      PocketMoneyDiagram,
    ),
    animatedBeat(
      [
        T(
          "One day Pip sees a red bike in a shop window.",
          "Eines Tages sieht Pip ein rotes Fahrrad im Schaufenster.",
          "Pewnego dnia Pip widzi czerwony rower na wystawie sklepu.",
        ),
        T(
          "The price tag says 12 coins.",
          "Auf dem Preisschild stehen 12 Münzen.",
          "Na metce cena to 12 monet.",
        ),
        T(
          "Pip has only 4 coins. That is not enough today.",
          "Pip hat nur 4 Münzen. Heute reicht das nicht.",
          "Pip ma tylko 4 monety. Dziś to za mało.",
        ),
        T(
          "Something you save up for is called a *savings goal*.",
          "Etwas, auf das du sparst, heißt *Sparziel*.",
          "Coś, na co odkładasz pieniądze, to *cel oszczędnościowy*.",
        ),
        T(
          "The bike is Pip's savings goal.",
          "Das Fahrrad ist Pips Sparziel.",
          "Rower to cel oszczędnościowy Pipa.",
        ),
      ],
      BikeGoalDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pip could spend all 4 coins on sweets. Yum!",
          "Pip könnte alle 4 Münzen für Süßes ausgeben. Lecker!",
          "Pip mógłby wydać wszystkie 4 monety na słodycze. Pycha!",
        ),
        T(
          "4 coins go away. 4 sweets come back.",
          "4 Münzen gehen weg. 4 Süßigkeiten kommen.",
          "4 monety odchodzą. 4 słodycze przychodzą.",
        ),
        T(
          "But sweets get eaten. Then Pip has 0 coins left.",
          "Aber Süßes wird aufgegessen. Dann hat Pip 0 Münzen.",
          "Ale słodycze się zjada. Wtedy Pip ma 0 monet.",
        ),
        T(
          "Next week it is the same, and the bike is no closer.",
          "Nächste Woche ist es genauso, und das Fahrrad ist nicht näher.",
          "W następnym tygodniu jest tak samo, a rower wcale nie jest bliżej.",
        ),
      ],
      SweetsDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Or Pip can save. Saving means keeping coins for later.",
          "Oder Pip spart. Sparen heißt, Münzen für später aufzuheben.",
          "Albo Pip oszczędza. Oszczędzać znaczy zachować monety na później.",
        ),
        T(
          "Sweets now, or a bike later. Pip has to choose.",
          "Jetzt Süßes oder später ein Fahrrad. Pip muss sich entscheiden.",
          "Słodycze teraz albo rower później. Pip musi wybrać.",
        ),
        T(
          "Pip decides: 3 coins go into the piggy bank, 1 coin buys a sweet.",
          "Pip entscheidet: 3 Münzen kommen ins Sparschwein, 1 Münze ist fürs Naschen.",
          "Pip decyduje: 3 monety do skarbonki, 1 moneta na słodycz.",
        ),
        T(
          "Pip does this every week. The piggy bank gets fuller and fuller.",
          "Das macht Pip jede Woche. Das Sparschwein wird immer voller.",
          "Pip robi tak co tydzień. Skarbonka jest coraz pełniejsza.",
        ),
      ],
      SaveDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Week 1: Pip adds 3 coins. Now the piggy bank holds 3.",
          "Woche 1: Pip legt 3 Münzen dazu. Jetzt sind 3 im Sparschwein.",
          "Tydzień 1: Pip dokłada 3 monety. W skarbonce są teraz 3.",
        ),
        T(
          "Week 2: 3 more coins. Now there are 6.",
          "Woche 2: wieder 3 Münzen. Jetzt sind es 6.",
          "Tydzień 2: kolejne 3 monety. Jest już 6.",
        ),
        T(
          "Week 3: 3 more coins. Now there are 9.",
          "Woche 3: wieder 3 Münzen. Jetzt sind es 9.",
          "Tydzień 3: znowu 3 monety. Jest już 9.",
        ),
        T(
          "Week 4: 3 more coins. Now there are 12.",
          "Woche 4: wieder 3 Münzen. Jetzt sind es 12.",
          "Tydzień 4: znowu 3 monety. Jest już 12.",
        ),
        T(
          "12 coins is exactly the price of the bike!",
          "12 Münzen sind genau der Preis vom Fahrrad!",
          "12 monet to dokładnie cena roweru!",
        ),
        T(
          "Pip buys the bike. The savings goal is reached!",
          "Pip kauft das Fahrrad. Das Sparziel ist erreicht!",
          "Pip kupuje rower. Cel oszczędnościowy osiągnięty!",
        ),
      ],
      WeeksDiagram,
      "happy",
    ),
    animatedBeat(
      [
        T(
          "One day it rains hard.",
          "Eines Tages regnet es in Strömen.",
          "Pewnego dnia mocno pada deszcz.",
        ),
        T(
          "Oh no! Pip's boot breaks.",
          "Oh nein! Pips Stiefel geht kaputt.",
          "O nie! Kalosz Pipa pęka.",
        ),
        T(
          "Fixing it costs 3 coins, and Pip needs the boot now.",
          "Die Reparatur kostet 3 Münzen, und Pip braucht den Stiefel sofort.",
          "Naprawa kosztuje 3 monety, a Pip potrzebuje buta od razu.",
        ),
        T(
          "If the coins come from the piggy bank, the bike comes later.",
          "Kommen die Münzen aus dem Sparschwein, kommt das Fahrrad später.",
          "Jeśli monety wyjdą ze skarbonki, rower będzie później.",
        ),
      ],
      BootDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Pip keeps the bike coins safe in the piggy bank.",
          "Pip lässt die Fahrrad-Münzen sicher im Sparschwein.",
          "Pip zostawia monety na rower bezpiecznie w skarbonce.",
        ),
        T(
          "Now Pip gets a second jar, only for surprises.",
          "Jetzt bekommt Pip ein zweites Glas, nur für Überraschungen.",
          "Teraz Pip dostaje drugi słoik, tylko na niespodzianki.",
        ),
        T(
          "A jar for surprise costs is called a *rainy-day jar*.",
          "Ein Glas für überraschende Kosten heißt *Regentag-Glas*.",
          "Słoik na niespodziewane wydatki to *słoik na czarną godzinę*.",
        ),
        T(
          "Each week Pip puts 1 coin in it. That coin used to buy a sweet.",
          "Jede Woche legt Pip 1 Münze hinein. Dafür gab es früher Süßes.",
          "Co tydzień Pip wrzuca do niego 1 monetę. Kiedyś kupowała słodycz.",
        ),
        T(
          "Now Pip has two reasons to save: a goal, and surprises.",
          "Jetzt hat Pip zwei Gründe zum Sparen: ein Ziel und Überraschungen.",
          "Teraz Pip ma dwa powody do oszczędzania: cel i niespodzianki.",
        ),
      ],
      RainyJarDiagram,
      "happy",
    ),
  ],
  toyIntro: T(
    "Plan Pip's pocket money! Slide the coins for the bike. Then try the rain and the rainy-day jar.",
    "Plane Pips Taschengeld! Schiebe die Münzen fürs Fahrrad. Probiere dann den Regen und das Regentag-Glas aus.",
    "Zaplanuj kieszonkowe Pipa! Przesuń suwak monet na rower. Potem wypróbuj deszcz i słoik na czarną godzinę.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Pip spends all 4 coins on sweets every week. What happens to the bike?",
        "Pip gibt jede Woche alle 4 Münzen für Süßes aus. Was passiert mit dem Fahrrad?",
        "Pip wydaje co tydzień wszystkie 4 monety na słodycze. Co stanie się z rowerem?",
      ),
      options: [
        {
          text: T(
            "The bike comes closer by itself",
            "Das Fahrrad kommt von allein näher",
            "Rower przybliża się sam z siebie",
          ),
        },
        {
          text: T(
            "Pip gets the bike next week",
            "Pip bekommt das Fahrrad nächste Woche",
            "Pip kupi rower już za tydzień",
          ),
        },
        {
          text: T(
            "Pip never has coins left for it",
            "Pip hat nie Münzen dafür übrig",
            "Pip nigdy nie uzbiera na niego monet",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Coins that are spent are gone. To buy the bike, Pip has to keep some coins each week.",
        "Ausgegebene Münzen sind weg. Um das Fahrrad zu kaufen, muss Pip jede Woche Münzen aufheben.",
        "Wydane monety przepadają. Aby kupić rower, Pip musi odkładać monety co tydzień.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Pip wants the bike in 4 weeks and 1 coin for sweets weekly. Set the bike coins, press Check.",
        "Pip will das Fahrrad in 4 Wochen und jede Woche 1 Münze zum Naschen. Stelle die Münzen ein, dann Prüfen.",
        "Pip chce kupić rower w 4 tygodnie i mieć co tydzień 1 monetę na słodycze. Ustaw monety, potem naciśnij Sprawdź.",
      ),
      Widget: BikeInFourWidget,
      hint: T(
        "12 coins in 4 weeks means 3 coins each week. With 4 coins there is nothing left for sweets. With 2 coins the bike takes 6 weeks.",
        "12 Münzen in 4 Wochen sind 3 Münzen pro Woche. Bei 4 Münzen bleibt nichts zum Naschen. Bei 2 Münzen dauert es 6 Wochen.",
        "12 monet w 4 tygodnie oznacza 3 monety tygodniowo. Przy 4 monetach nic nie zostanie na słodycze. Przy 2 monetach potrwa to 6 tygodni.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What is the rainy-day jar for?",
        "Wofür ist das Regentag-Glas da?",
        "Do czego służy słoik na czarną godzinę?",
      ),
      options: [
        {
          text: T(
            "For surprises that cost coins",
            "Für Überraschungen, die Münzen kosten",
            "Na niespodziewane wydatki",
          ),
          correct: true,
        },
        {
          text: T(
            "For buying sweets every day",
            "Zum Süßigkeiten kaufen jeden Tag",
            "Do kupowania słodyczy każdego dnia",
          ),
        },
        {
          text: T("For paying for the bike", "Zum Bezahlen des Fahrrads", "Do zapłacenia za rower"),
        },
      ],
      hint: T(
        "The bike has its own jar. The rainy-day jar waits for surprises, like a broken boot.",
        "Das Fahrrad hat sein eigenes Glas. Das Regentag-Glas wartet auf Überraschungen, zum Beispiel einen kaputten Stiefel.",
        "Rower ma osobną skarbonkę. Słoik na czarną godzinę czeka na niespodzianki, jak naprawa buta.",
      ),
    },
  ],
  askDad: T(
    "What did you save up for when you were small? Was it hard to wait? And what would we put in a rainy-day jar in our family?",
    "Worauf hast du als Kind gespart? War es schwer zu warten? Und was würden wir bei uns in ein Regentag-Glas legen?",
    "Na co oszczędzałeś, gdy byłeś mały? Czy trudno było czekać? I co w naszej rodzinie odłożylibyśmy na czarną godzinę?",
  ),
  realLife: {
    title: {
      en: "Pocket money in India",
      de: "Taschengeld in Deutschland",
      pl: "Kieszonkowe w Polsce",
    },
    body: {
      en: "In India, children often receive pocket money or festival gifts saved in a gullak (clay piggy bank). Children aged 10 and above can open minor savings accounts in Indian banks to learn how to save rupees.",
      de: "Familien können Kindern Taschengeld geben, aber kein Gesetz sagt, dass sie es müssen. Fachleute empfehlen für 8- und 9-Jährige etwa 3 bis 4 Euro pro Woche. Ab 7 Jahren darfst du kleine Dinge von deinem Taschengeld kaufen. Für ein eigenes Konto müssen deine Eltern zustimmen.",
      pl: "W Polsce rodzice często dają dzieciom kieszonkowe, choć nie ma takiego obowiązku prawnego. Eksperci zalecają około 15 do 20 zł tygodniowo dla dzieci w wieku 8-9 lat. Od 13. roku życia nastolatkowie zyskują ograniczoną zdolność do czynności prawnych i mogą mieć własne konto bankowe za zgodą rodziców.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Savings is money you set aside today to use in the future. People save for things like a bill that is due, school supplies, or personal goals like a car or an appliance.",
          de: "Ersparnisse sind Geld, das man heute zurücklegt, um es in der Zukunft zu nutzen: für Rechnungen, Schulbedarf oder persönliche Ziele.",
          pl: "Oszczędności to pieniądze odkładane dzisiaj z myślą o przyszłości. Ludzie oszczędzają na rachunki, wyprawkę szkolną lub cele osobiste.",
        },
        source:
          "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_savings_booklet_cobrand.pdf",
      },
      {
        text: {
          en: "Unexpected expenses can get in the way of reaching a savings goal, so building a 'rainy day fund' helps people stay on track with emergencies.",
          de: "Unerwartete Ausgaben können Sparziele gefährden. Ein Notgroschen hilft, unvorhergesehene Reparaturen abzufedern.",
          pl: "Niespodziewane wydatki mogą pokrzyżować cele oszczędnościowe, dlatego fundusz awaryjny pomaga bezpiecznie radzić sobie z nagłymi zdarzeniami.",
        },
        source: "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/",
      },
      {
        text: {
          en: "Even a small amount put aside regularly provides financial resilience and prevents unexpected costs from turning into debt.",
          de: "Schon kleine, regelmäßig gesparte Beträge schaffen finanzielle Sicherheit und verhindern, dass Notfälle zu Schulden führen.",
          pl: "Nawet małe kwoty odkładane regularnie dają odporność finansową i chronią przed popadaniem w długi w nagłych sytuacjach.",
        },
        source: "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/",
      },
      {
        text: {
          en: "Minor banking accounts and pocket money guidelines give children structured ways to practice budgeting small everyday decisions.",
          de: "Kinderkonten und Taschengelderziehung geben Heranwachsenden einen verlässlichen Rahmen, um den Umgang mit Geld im Alltag zu üben.",
          pl: "Konta dla dzieci i kieszonkowe dają najmłodszym bezpieczne warunki do nauki planowania budżetu i podejmowania codziennych decyzji finansowych.",
        },
        source:
          "https://www.verbraucherzentrale.de/podcast-umgang-mit-geld-infos-rund-ums-taschengeld-125596",
      },
      {
        text: {
          en: "Emergency cushions of a few months of living costs are standard household recommendations across modern financial education guidance.",
          de: "Finanzexperten empfehlen Haushalten üblicherweise eine finanzielle Reserve von zwei bis drei Monatsgehältern für Unvorhergesehenes.",
          pl: "Eksperci finansowi zalecają gospodarstwom domowym utrzymywanie poduszki finansowej równej kosztom życia z kilku miesięcy.",
        },
        source: "https://www.verbraucherzentrale.de/laura-zieht-aus/sparen",
      },
    ],
    simplified: [
      {
        en: "Pip, the bike (12 coins), the 4-coin pocket money and the 3-coin boot repair are made up for clear maths.",
        de: "Pip, das Fahrrad (12 Münzen), 4 Münzen Taschengeld und 3 Münzen Reparatur sind für einfache Rechenschritte gewählt.",
        pl: "Pip, rower (12 monet), kieszonkowe 4 monety i naprawa buta za 3 monety to przykłady ułatwiające liczenie.",
      },
      {
        en: "Coins in piggy banks do not earn interest in this lesson so that the core saving choice is clear.",
        de: "Münzen im Sparschwein bringen in dieser Lektion noch keine Zinsen, damit die Sparentscheidung im Vordergrund steht.",
        pl: "Monety w skarbonce nie przynoszą odsetek w tej lekcji, aby skupić uwagę na samym wyborze oszczędzania.",
      },
      {
        en: "Rainy-day jar is the friendly term for what grown-ups call an emergency fund or reserve cushion.",
        de: "Regentag-Glas ist der kinderfreundliche Begriff für einen Notgroschen oder eine finanzielle Reserve.",
        pl: "Słoik na czarną godzinę to przystępne określenie na to, co dorośli nazywają poduszką finansową.",
      },
      {
        en: "Waiting and choosing between immediate sweets or a larger goal is the foundational emotional lesson of saving.",
        de: "Das Warten und Abwägen zwischen sofortigen Süßigkeiten und einem größeren Wunsch ist der Kern des Sparens.",
        pl: "Wybór między natychmiastową przyjemnością a większym celem w przyszłości to fundamentalna lekcja oszczędzania.",
      },
    ],
  },
};
