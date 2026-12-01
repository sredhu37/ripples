import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BakeryDiagram,
  CostsDiagram,
  KeepOpenDiagram,
  LossDiagram,
  ProfitDiagram,
  SaleDiagram,
} from "./profit.diagrams";
import { ProfitKitchen } from "./profit.toy";
import "./profit.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <ProfitKitchen lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <ProfitKitchen lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "profit",
  takeaway: T(
    "Bea pays her costs first. The coins left from each loaf are profit.",
    "Bea bezahlt zuerst ihre Kosten. Die übrigen Münzen pro Laib sind Gewinn.",
    "Bea najpierw płaci koszty. Monety po każdym bochenku to zysk.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Meet Bea. She bakes warm bread.",
          "Das ist Bea. Sie backt warmes Brot.",
          "To Bea. Piecze ciepły chleb.",
        ),
        T(
          "Her bakery smells wonderful each morning.",
          "Ihre Bäckerei duftet jeden Morgen wunderbar.",
          "Jej piekarnia pięknie pachnie każdego ranka.",
        ),
        T(
          "Villagers come to buy a loaf.",
          "Die Bewohner kommen, um einen Laib zu kaufen.",
          "Mieszkańcy przychodzą kupić bochenek.",
        ),
      ],
      BakeryDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pip buys one loaf from Bea.",
          "Pip kauft einen Laib von Bea.",
          "Pip kupuje jeden bochenek od Bei.",
        ),
        T("Pip gives Bea five coins.", "Pip gibt Bea fünf Münzen.", "Pip daje Bei pięć monet."),
        T(
          "Those five coins are Bea's *sales*.",
          "Diese fünf Münzen sind Beas *Umsatz*.",
          "Te pięć monet to *sprzedaż* Bei.",
        ),
      ],
      SaleDiagram,
    ),
    animatedBeat(
      [
        T(
          "But Bea paid before she baked.",
          "Aber Bea hat vor dem Backen bezahlt.",
          "Ale Bea zapłaciła przed pieczeniem.",
        ),
        T("Flour costs one coin.", "Mehl kostet eine Münze.", "Mąka kosztuje jedną monetę."),
        T(
          "Oven heat costs one coin.",
          "Ofenwärme kostet eine Münze.",
          "Ciepło pieca kosztuje jedną monetę.",
        ),
        T(
          "Shop rent costs one coin.",
          "Die Ladenmiete kostet eine Münze.",
          "Czynsz za sklep kosztuje jedną monetę.",
        ),
        T(
          "Money spent making bread is called *costs*.",
          "Geld fürs Brotbacken heißt *Kosten*.",
          "Pieniądze wydane na chleb to *koszty*.",
        ),
      ],
      CostsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea received five coins from Pip.",
          "Bea erhielt fünf Münzen von Pip.",
          "Bea dostała pięć monet od Pipa.",
        ),
        T(
          "She pays three coins for her costs.",
          "Sie zahlt drei Münzen für ihre Kosten.",
          "Płaci trzy monety za koszty.",
        ),
        T(
          "Two coins remain in Bea's pouch.",
          "Zwei Münzen bleiben in Beas Beutel.",
          "Dwie monety zostają w sakiewce Bei.",
        ),
        T(
          "Money left after costs is called *profit*.",
          "Geld nach den Kosten heißt *Gewinn*.",
          "Pieniądze po kosztach to *zysk*.",
        ),
        T(
          "Profit can help Bea bake tomorrow.",
          "Gewinn hilft Bea morgen weiterzubacken.",
          "Zysk pomaga Bei piec także jutro.",
        ),
      ],
      ProfitDiagram,
    ),
    animatedBeat(
      [
        T(
          "What if Bea charges only two coins?",
          "Was ist, wenn Bea nur zwei Münzen verlangt?",
          "Co, jeśli Bea prosi tylko o dwie monety?",
        ),
        T(
          "Her costs still need three coins.",
          "Ihre Kosten brauchen weiter drei Münzen.",
          "Jej koszty nadal potrzebują trzech monet.",
        ),
        T("One coin is missing.", "Eine Münze fehlt.", "Brakuje jednej monety."),
        T(
          "Missing money after costs is a *loss*.",
          "Fehlendes Geld nach Kosten ist ein *Verlust*.",
          "Brak pieniędzy po kosztach to *strata*.",
        ),
      ],
      LossDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Bea needs sales that cover her costs.",
          "Bea braucht Umsatz, der ihre Kosten deckt.",
          "Bea potrzebuje sprzedaży, która pokrywa koszty.",
        ),
        T(
          "Then her bakery can keep baking bread.",
          "Dann kann ihre Bäckerei weiter Brot backen.",
          "Wtedy jej piekarnia może dalej piec chleb.",
        ),
        T(
          "Profit is not every sales coin.",
          "Gewinn ist nicht jede Umsatzmünze.",
          "Zysk to nie każda moneta ze sprzedaży.",
        ),
        T(
          "It is what remains after costs.",
          "Er ist das, was nach Kosten bleibt.",
          "To to, co zostaje po kosztach.",
        ),
      ],
      KeepOpenDiagram,
    ),
  ],
  toyIntro: T(
    "Set Bea's price. Bake once low and once high to compare loss and profit.",
    "Stelle Beas Preis ein. Backe einmal niedrig und einmal hoch.",
    "Ustaw cenę Bei. Piecz raz tanio i raz drożej.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T("What are costs?", "Was sind Kosten?", "Czym są koszty?"),
      options: [
        {
          text: T("Coins spent making bread", "Münzen fürs Brotbacken", "Monety wydane na chleb"),
          correct: true,
        },
        { text: T("Every coin from Pip", "Jede Münze von Pip", "Każda moneta od Pipa") },
        { text: T("A reward shell", "Eine Belohnungsmuschel", "Muszla nagrody") },
      ],
      hint: T(
        "Bea spends coins on flour, oven heat, and rent.",
        "Bea gibt Münzen für Mehl, Ofenwärme und Miete aus.",
        "Bea wydaje monety na mąkę, piec i czynsz.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Bea sells bread for five coins. Costs are three. What remains?",
        "Bea verkauft Brot für fünf Münzen. Kosten sind drei. Was bleibt?",
        "Bea sprzedaje chleb za pięć monet. Koszty to trzy. Co zostaje?",
      ),
      options: [
        {
          text: T("Two coins of profit", "Zwei Münzen Gewinn", "Dwie monety zysku"),
          correct: true,
        },
        { text: T("Five coins of profit", "Fünf Münzen Gewinn", "Pięć monet zysku") },
        { text: T("Two shells", "Zwei Muscheln", "Dwie muszle") },
      ],
      hint: T(
        "Start with five coins. Pay three costs. Two coins remain.",
        "Starte mit fünf Münzen. Zahle drei Kosten. Zwei bleiben.",
        "Zacznij od pięciu monet. Zapłać trzy koszty. Zostają dwie.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Set a price that gives Bea at least two profit coins.",
        "Stelle einen Preis für mindestens zwei Gewinnmünzen ein.",
        "Ustaw cenę dającą Bei co najmniej dwie monety zysku.",
      ),
      Widget,
      hint: T(
        "Costs are three coins. Bea needs a price of five coins.",
        "Die Kosten sind drei Münzen. Bea braucht fünf Münzen Preis.",
        "Koszty to trzy monety. Bea potrzebuje ceny pięciu monet.",
      ),
    },
  ],
  askDad: T(
    "Ask Dad: What costs must a bakery pay before it can keep money?",
    "Frag Papa: Welche Kosten zahlt eine Bäckerei vor dem Geldbehalten?",
    "Zapytaj Tatę: Jakie koszty płaci piekarnia przed zatrzymaniem pieniędzy?",
  ),
  realLife: {
    title: T("German bakeries", "Deutsche Bäckereien", "Niemieckie piekarnie"),
    body: T(
      "German bakeries sell bread and rolls each morning. Before taking money home, they pay for flour, electricity, repairs, and shop rent. Only money left after those costs is profit.",
      "Deutsche Bäckereien verkaufen morgens Brot und Brötchen. Vor dem Geld nach Hause zahlen sie Mehl, Strom, Reparaturen und Ladenmiete. Nur Geld nach diesen Kosten ist Gewinn.",
      "Niemieckie piekarnie sprzedają rano chleb i bułki. Zanim zabiorą pieniądze do domu, płacą za mąkę, prąd, naprawy i czynsz. Pieniądze po tych kosztach to zysk.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "In business accounting, profit is the positive difference between earnings and expenses over a period.",
          "Im Rechnungswesen ist Gewinn der positive Unterschied zwischen Erträgen und Aufwendungen einer Periode.",
          "W rachunkowości zysk to dodatnia różnica między przychodami i kosztami w danym okresie.",
        ),
        source: "https://wirtschaftslexikon.gabler.de/definition/gewinn-33630",
      },
      {
        text: T(
          "The German Commercial Code requires merchants to prepare financial statements and an income statement.",
          "Das Handelsgesetzbuch verlangt von Kaufleuten einen Jahresabschluss und eine Gewinn- und Verlustrechnung.",
          "Niemiecki kodeks handlowy wymaga od kupców sprawozdania finansowego i rachunku zysków i strat.",
        ),
        source: "https://www.gesetze-im-internet.de/hgb/__242.html",
      },
      {
        text: T(
          "German official statistics publish producer and consumer price information.",
          "Die deutschen Statistikämter veröffentlichen Erzeuger- und Verbraucherpreise.",
          "Niemieckie urzędy statystyczne publikują ceny producentów i konsumentów.",
        ),
        source: "https://www.destatis.de/DE/Themen/Wirtschaft/Preise/_inhalt.html",
      },
      {
        text: T(
          "Germany's craft bakery association represents the bakery trade.",
          "Der Zentralverband des Deutschen Bäckerhandwerks vertritt das Bäckerhandwerk.",
          "Niemiecki związek piekarzy reprezentuje branżę piekarniczą.",
        ),
        source: "https://www.baeckerhandwerk.de/",
      },
      {
        text: T(
          "Businesses use income statements to compare earnings and expenses.",
          "Unternehmen nutzen Gewinn- und Verlustrechnungen zum Vergleich von Erträgen und Aufwendungen.",
          "Firmy używają rachunków zysków i strat, by porównać przychody i koszty.",
        ),
        source: "https://www.gesetze-im-internet.de/hgb/__242.html",
      },
    ],
    simplified: [
      T(
        "The lesson uses one cost per item. Real bakeries also track wages, repairs, and changing prices.",
        "Die Lektion nutzt einen Kostenbetrag je Sache. Echte Bäckereien rechnen auch Löhne, Reparaturen und wechselnde Preise.",
        "Lekcja używa jednego kosztu za rzecz. Prawdziwe piekarnie liczą też płace, naprawy i zmienne ceny.",
      ),
      T(
        "Taxes are left out so the first idea stays clear: sales are not the same as profit.",
        "Steuern bleiben weg, damit die erste Idee klar bleibt: Umsatz ist nicht Gewinn.",
        "Podatki pomijamy, by pierwsza myśl była jasna: sprzedaż to nie zysk.",
      ),
    ],
  },
};
