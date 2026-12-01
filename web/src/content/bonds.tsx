import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  CouponDiagram,
  HarborWallDiagram,
  LoanDiagram,
  MaturityDiagram,
  PriceDiagram,
  RiskDiagram,
} from "./bonds.diagrams";
import { BondsToy } from "./bonds.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });
function Toy({ lang, onDone }: ToyProps) {
  return <BondsToy lang={lang} onDone={onDone} />;
}
function Widget({ lang, onAnswer }: WidgetProps) {
  return <BondsToy lang={lang} mode="quiz" onDone={(correct) => onAnswer(correct ?? false)} />;
}

export const lesson: Lesson = {
  id: "bonds",
  takeaway: T(
    "A bond is a loan to Ripple Town. Rising new rates can make old bonds cost less.",
    "Eine Anleihe ist ein Kredit an Ripple Town. Steigende neue Zinsen können alte Anleihen billiger machen.",
    "Obligacja to pożyczka dla Ripple Town. Rosnące nowe stopy mogą obniżyć cenę starych obligacji.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Mayor Moss wants a wall for Ripple Town's boats.",
          "Bürgermeister Moss möchte eine Mauer für die Boote von Ripple Town.",
          "Burmistrz Moss chce muru dla łodzi z Ripple Town.",
        ),
        T(
          "The wall needs many stones and many coins.",
          "Die Mauer braucht viele Steine und viele Münzen.",
          "Mur potrzebuje wielu kamieni i wielu monet.",
        ),
        T(
          "Everyone will use it, even people without boats.",
          "Alle werden sie nutzen, auch Menschen ohne Boote.",
          "Wszyscy będą z niego korzystać, także ludzie bez łodzi.",
        ),
        T(
          "The town starts a *town project*.",
          "Die Stadt beginnt ein *Stadtprojekt*.",
          "Miasto rozpoczyna *projekt miasta*.",
        ),
      ],
      HarborWallDiagram,
    ),
    animatedBeat(
      [
        T(
          "Sam has saved one hundred coins.",
          "Sam hat hundert Münzen gespart.",
          "Sam zaoszczędził sto monet.",
        ),
        T("He lends them to Town Hall.", "Er leiht sie dem Rathaus.", "Pożycza je ratuszowi."),
        T(
          "Town Hall gives Sam a paper promise.",
          "Das Rathaus gibt Sam ein schriftliches Versprechen.",
          "Ratusz daje Samowi pisemną obietnicę.",
        ),
        T(
          "This loan paper is called a *bond*.",
          "Dieses Darlehenspapier heißt *Anleihe*.",
          "Ten papier pożyczkowy nazywa się *obligacją*.",
        ),
      ],
      LoanDiagram,
    ),
    animatedBeat(
      [
        T(
          "Each year, Town Hall pays Sam five coins.",
          "Jedes Jahr zahlt das Rathaus Sam fünf Münzen.",
          "Co roku ratusz płaci Samowi pięć monet.",
        ),
        T(
          "The five coins are called *interest*.",
          "Die fünf Münzen heißen *Zinsen*.",
          "Te pięć monet to *odsetki*.",
        ),
        T(
          "Sam gets them because he waited for his coins.",
          "Sam bekommt sie, weil er auf seine Münzen wartet.",
          "Sam dostaje je, ponieważ czeka na swoje monety.",
        ),
        T(
          "A bond can have a fixed interest payment.",
          "Eine Anleihe kann feste Zinsen haben.",
          "Obligacja może mieć stałe odsetki.",
        ),
      ],
      CouponDiagram,
    ),
    animatedBeat(
      [
        T(
          "Sam waits until the promised day arrives.",
          "Sam wartet, bis der versprochene Tag kommt.",
          "Sam czeka, aż nadejdzie obiecany dzień.",
        ),
        T(
          "After three years, Town Hall returns his coins.",
          "Nach drei Jahren gibt das Rathaus seine Münzen zurück.",
          "Po trzech latach ratusz oddaje jego monety.",
        ),
        T(
          "That final day is called *maturity*.",
          "Dieser letzte Tag heißt *Laufzeitende*.",
          "Ten ostatni dzień nazywa się *termin wykupu*.",
        ),
        T(
          "Sam received interest and his loan back.",
          "Sam bekam Zinsen und sein Darlehen zurück.",
          "Sam dostał odsetki i zwrot pożyczki.",
        ),
      ],
      MaturityDiagram,
    ),
    animatedBeat(
      [
        T(
          "Later, the Town Bank offers higher interest.",
          "Später bietet die Stadtbank höhere Zinsen an.",
          "Później Bank Miejski oferuje wyższe odsetki.",
        ),
        T(
          "New bonds now pay more than Sam's old bond.",
          "Neue Anleihen zahlen jetzt mehr als Sams alte Anleihe.",
          "Nowe obligacje płacą więcej niż stara obligacja Sama.",
        ),
        T(
          "A buyer may pay fewer coins for Sam's bond.",
          "Ein Käufer zahlt vielleicht weniger Münzen für Sams Anleihe.",
          "Kupujący może zapłacić mniej monet za obligację Sama.",
        ),
        T(
          "Rates rise, so the old bond price falls.",
          "Zinsen steigen, also fällt der Preis der alten Anleihe.",
          "Stopy rosną, więc cena starej obligacji spada.",
        ),
      ],
      PriceDiagram,
    ),
    animatedBeat(
      [
        T(
          "A bond is a promise to repay a loan.",
          "Eine Anleihe ist ein Versprechen, ein Darlehen zurückzuzahlen.",
          "Obligacja to obietnica zwrotu pożyczki.",
        ),
        T(
          "Promises can be broken when money runs out.",
          "Versprechen können brechen, wenn das Geld ausgeht.",
          "Obietnice mogą pęknąć, gdy kończą się pieniądze.",
        ),
        T(
          "That chance is called *risk*.",
          "Diese Möglichkeit heißt *Risiko*.",
          "Ta możliwość nazywa się *ryzykiem*.",
        ),
        T(
          "Sam checks who makes the promise before lending.",
          "Sam prüft, wer das Versprechen gibt, bevor er leiht.",
          "Sam sprawdza, kto składa obietnicę, zanim pożyczy.",
        ),
      ],
      RiskDiagram,
      "think",
    ),
  ],
  toyIntro: T(
    "Collect an interest payment, then move the bank rate and watch the bond price.",
    "Hole eine Zinszahlung und bewege dann den Bankzins. Schau auf den Anleihepreis.",
    "Odbierz odsetki, potem zmień stopę bankową i obserwuj cenę obligacji.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What does Sam do when he buys a bond?",
        "Was macht Sam, wenn er eine Anleihe kauft?",
        "Co robi Sam, gdy kupuje obligację?",
      ),
      options: [
        {
          text: T(
            "He lends coins to Town Hall",
            "Er leiht dem Rathaus Münzen",
            "Pożycza monety ratuszowi",
          ),
          correct: true,
        },
        { text: T("He buys the harbor wall", "Er kauft die Hafenmauer", "Kupuje mur portowy") },
        {
          text: T(
            "He gets free coins today",
            "Er bekommt heute kostenlose Münzen",
            "Dostaje dziś darmowe monety",
          ),
        },
      ],
      hint: T(
        "A bond is a loan. Sam gives coins now and expects them later.",
        "Eine Anleihe ist ein Darlehen. Sam gibt jetzt Münzen und erwartet sie später zurück.",
        "Obligacja jest pożyczką. Sam daje monety teraz i oczekuje ich później.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What can happen when new interest rates rise?",
        "Was kann passieren, wenn neue Zinsen steigen?",
        "Co może się stać, gdy rosną nowe stopy?",
      ),
      options: [
        {
          text: T(
            "Old bond prices can fall",
            "Preise alter Anleihen können fallen",
            "Ceny starych obligacji mogą spaść",
          ),
          correct: true,
        },
        {
          text: T(
            "Every old bond disappears",
            "Jede alte Anleihe verschwindet",
            "Każda stara obligacja znika",
          ),
        },
        {
          text: T(
            "The harbor wall grows taller",
            "Die Hafenmauer wird höher",
            "Mur portowy staje się wyższy",
          ),
        },
      ],
      hint: T(
        "Buyers compare old payments with higher new payments.",
        "Käufer vergleichen alte Zahlungen mit höheren neuen Zahlungen.",
        "Kupujący porównują stare wypłaty z wyższymi nowymi wypłatami.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Raise the bank rate until the bond costs less than one hundred coins.",
        "Erhöhe den Bankzins, bis die Anleihe weniger als hundert Münzen kostet.",
        "Podnieś stopę bankową, aż obligacja będzie kosztować mniej niż sto monet.",
      ),
      Widget,
      hint: T(
        "Set the bank rate to seven percent or more. Then press Check.",
        "Stelle den Bankzins auf sieben Prozent oder mehr. Dann drücke Prüfen.",
        "Ustaw stopę bankową na siedem procent lub więcej. Potem naciśnij Sprawdź.",
      ),
    },
  ],
  askDad: T(
    "Papa, why might someone lend coins to a town instead of spending them today?",
    "Papa, warum leiht jemand einer Stadt Münzen, statt sie heute auszugeben?",
    "Tato, dlaczego ktoś pożycza monety miastu, zamiast wydać je dzisiaj?",
  ),
  realLife: {
    title: T(
      "German government bonds",
      "Deutsche Bundesanleihen",
      "Niemieckie obligacje państwowe",
    ),
    body: T(
      "Germany issues government bonds through the Federal Republic of Germany Finance Agency. They are sold in euros. Buyers lend money to the state, which promises payments under the bond terms.",
      "Deutschland gibt Staatsanleihen über die Finanzagentur des Bundes aus. Sie werden in Euro verkauft. Käufer leihen dem Staat Geld, der Zahlungen nach den Bedingungen der Anleihe verspricht.",
      "Niemcy emitują obligacje państwowe przez Finansagentur des Bundes. Są sprzedawane w euro. Kupujący pożyczają pieniądze państwu, które obiecuje płatności zgodnie z warunkami obligacji.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "Germany's Finance Agency issues federal securities on behalf of the Federal Republic of Germany.",
          "Die Finanzagentur des Bundes gibt Bundeswertpapiere im Auftrag der Bundesrepublik Deutschland aus.",
          "Finanzagentur des Bundes emituje papiery wartościowe w imieniu Republiki Federalnej Niemiec.",
        ),
        source: "https://www.deutsche-finanzagentur.de/en",
      },
      {
        text: T(
          "A bond is a debt security in which the issuer promises the holder a payment.",
          "Eine Anleihe ist ein Schuldpapier, bei dem der Emittent dem Inhaber eine Zahlung verspricht.",
          "Obligacja jest papierem dłużnym, w którym emitent obiecuje właścicielowi płatność.",
        ),
        source: "https://www.gesetze-im-internet.de/bgb/__793.html",
      },
      {
        text: T(
          "Bond prices and market interest rates generally move in opposite directions.",
          "Anleihekurse und Marktzinsen bewegen sich im Allgemeinen in entgegengesetzte Richtungen.",
          "Ceny obligacji i rynkowe stopy procentowe zwykle poruszają się w przeciwnych kierunkach.",
        ),
        source: "https://www.bundesbank.de/en/tasks/topics/interest-rate-risk-666976",
      },
      {
        text: T(
          "German federal securities can be traded before their repayment date.",
          "Deutsche Bundeswertpapiere können vor ihrem Rückzahlungstermin gehandelt werden.",
          "Niemieckimi papierami federalnymi można handlować przed datą spłaty.",
        ),
        source: "https://www.deutsche-finanzagentur.de/en/federal-securities",
      },
      {
        text: T(
          "The issuer's ability to repay is an important risk for bond holders.",
          "Die Fähigkeit des Emittenten zur Rückzahlung ist ein wichtiges Risiko für Anleiheinhaber.",
          "Zdolność emitenta do spłaty jest ważnym ryzykiem dla posiadaczy obligacji.",
        ),
        source:
          "https://www.bafin.de/EN/Verbraucher/GeldanlageWertpapiere/Anleihen/anleihen_node_en.html",
      },
    ],
    simplified: [
      T(
        "The story uses coins, a town, and a paper promise. Real bonds have different rules and terms.",
        "Die Geschichte nutzt Münzen, eine Stadt und ein Papierversprechen. Echte Anleihen haben unterschiedliche Regeln und Bedingungen.",
        "Historia używa monet, miasta i papierowej obietnicy. Prawdziwe obligacje mają różne zasady i warunki.",
      ),
      T(
        "The toy shows a simple price rule. Real bond prices depend on more than one rate.",
        "Das Spiel zeigt eine einfache Preisregel. Echte Anleihepreise hängen von mehr als einem Zinssatz ab.",
        "Zabawka pokazuje prostą regułę ceny. Prawdziwe ceny obligacji zależą od więcej niż jednej stopy.",
      ),
    ],
  },
};
