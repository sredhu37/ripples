import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  CiderPressDiagram,
  DividendFlowDiagram,
  SharePriceFluctuationDiagram,
  ShareTilesDiagram,
  StockExchangeDiagram,
} from "./stocks.diagrams";
import { StocksToy } from "./stocks.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });
function Toy({ lang, onDone }: ToyProps) {
  return <StocksToy lang={lang} onDone={onDone} />;
}
function Widget({ lang, onAnswer }: WidgetProps) {
  return <StocksToy lang={lang} mode="quiz" onDone={() => onAnswer(true)} />;
}

export const lesson: Lesson = {
  id: "stocks",
  takeaway: T(
    "A share makes you a tiny co-owner. A dividend shares a business profit.",
    "Eine Aktie macht dich zum kleinen Miteigentümer. Eine Dividende teilt einen Geschäftsgewinn.",
    "Akcja czyni cię małym współwłaścicielem. Dywidenda dzieli zysk firmy.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Maya wants a juice mill for Ripple Town.",
          "Maya möchte eine Saftmühle für Ripple Town.",
          "Maja chce zbudować tłocznię soku dla Ripple Town.",
        ),
        T(
          "The mill needs many coins before it can open.",
          "Die Mühle braucht viele Münzen, bevor sie öffnen kann.",
          "Tłocznia potrzebuje wielu monet, zanim się otworzy.",
        ),
        T(
          "Maya saves some coins and asks neighbors to help.",
          "Maya spart einige Münzen und bittet Nachbarn um Hilfe.",
          "Maja odkłada trochę monet i prosi sąsiadów o pomoc.",
        ),
        T(
          "She splits the mill into ten equal *shares*.",
          "Sie teilt die Mühle in zehn gleiche *Aktien*.",
          "Dzieli tłocznię na dziesięć równych *akcji*.",
        ),
      ],
      CiderPressDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pim buys two shares with twenty coins.",
          "Pim kauft zwei Aktien für zwanzig Münzen.",
          "Pim kupuje dwie akcje za dwadzieścia monet.",
        ),
        T(
          "Each share is a tiny piece of Maya's mill.",
          "Jede Aktie ist ein kleines Stück von Mayas Mühle.",
          "Każda akcja jest małą częścią tłoczni Mai.",
        ),
        T(
          "Pim is now a *shareholder*, or co-owner.",
          "Pim ist jetzt *Aktionär*, also Miteigentümer.",
          "Pim jest teraz *akcjonariuszem*, czyli współwłaścicielem.",
        ),
        T(
          "Co-owners can share good news and bad news.",
          "Miteigentümer teilen gute und schlechte Nachrichten.",
          "Współwłaściciele dzielą dobre i złe wiadomości.",
        ),
      ],
      ShareTilesDiagram,
    ),
    animatedBeat(
      [
        T(
          "In autumn, apples arrive at the busy mill.",
          "Im Herbst kommen Äpfel zur geschäftigen Mühle.",
          "Jesienią jabłka trafiają do pracującej tłoczni.",
        ),
        T(
          "Maya pays for apples, jars, and workers first.",
          "Maya bezahlt zuerst Äpfel, Gläser und Arbeiter.",
          "Maja najpierw płaci za jabłka, słoiki i pracowników.",
        ),
        T(
          "Coins left over are the mill's profit.",
          "Übrige Münzen sind der Gewinn der Mühle.",
          "Monety, które zostają, są zyskiem tłoczni.",
        ),
        T(
          "Maya gives some profit to owners. That is a *dividend*.",
          "Maya gibt Eigentümern etwas Gewinn. Das ist eine *Dividende*.",
          "Maja daje właścicielom część zysku. To *dywidenda*.",
        ),
      ],
      DividendFlowDiagram,
    ),
    animatedBeat(
      [
        T(
          "Soon, many families want Maya's fresh juice.",
          "Bald wollen viele Familien Mayas frischen Saft.",
          "Wkrótce wiele rodzin chce świeży sok Mai.",
        ),
        T(
          "More people may want a share in the mill.",
          "Mehr Menschen möchten vielleicht eine Aktie der Mühle.",
          "Więcej osób może chcieć akcję tej tłoczni.",
        ),
        T(
          "They might offer more coins for one share.",
          "Sie bieten vielleicht mehr Münzen für eine Aktie.",
          "Mogą oferować więcej monet za jedną akcję.",
        ),
        T(
          "But frost can hurt the apples and lower the *share price*.",
          "Doch Frost kann Äpfel schädigen und den *Aktienkurs* senken.",
          "Mróz może zniszczyć jabłka i obniżyć *cenę akcji*.",
        ),
      ],
      SharePriceFluctuationDiagram,
    ),
    animatedBeat(
      [
        T(
          "A share price can rise or fall every day.",
          "Ein Aktienkurs kann jeden Tag steigen oder fallen.",
          "Cena akcji może każdego dnia rosnąć lub spadać.",
        ),
        T(
          "No one can promise what a share will cost later.",
          "Niemand kann versprechen, was eine Aktie später kostet.",
          "Nikt nie może obiecać późniejszej ceny akcji.",
        ),
        T(
          "That changing price is one risk of owning shares.",
          "Dieser wechselnde Preis ist ein Risiko bei Aktien.",
          "Zmieniająca się cena jest ryzykiem akcji.",
        ),
      ],
      SharePriceFluctuationDiagram,
    ),
    animatedBeat(
      [
        T(
          "People can buy and sell shares at a *stock exchange*.",
          "Menschen kaufen und verkaufen Aktien an einer *Wertpapierbörse*.",
          "Ludzie kupują i sprzedają akcje na *giełdzie*.",
        ),
        T(
          "A stock exchange brings buyers and sellers together.",
          "Eine Börse bringt Käufer und Verkäufer zusammen.",
          "Giełda łączy kupujących ze sprzedającymi.",
        ),
        T(
          "A share means co-owning a real business, not a promise.",
          "Eine Aktie bedeutet Miteigentum an einem echten Betrieb.",
          "Akcja oznacza współwłasność prawdziwej firmy.",
        ),
      ],
      StockExchangeDiagram,
    ),
  ],
  toyIntro: T(
    "Try different harvests. Watch the dividend and share price change together.",
    "Probiere verschiedene Ernten. Schau auf Dividende und Aktienkurs zusammen.",
    "Wypróbuj różne zbiory. Obserwuj dywidendę i cenę akcji.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What do you own when you buy a share?",
        "Was besitzt du, wenn du eine Aktie kaufst?",
        "Co posiadasz, gdy kupujesz akcję?",
      ),
      options: [
        {
          text: T(
            "A tiny piece of the business",
            "Ein kleines Stück des Betriebs",
            "Małą część firmy",
          ),
          correct: true,
        },
        {
          text: T(
            "A promise to clean the mill",
            "Ein Versprechen, die Mühle zu putzen",
            "Obietnicę sprzątania tłoczni",
          ),
        },
        {
          text: T("Every coin in town", "Alle Münzen der Stadt", "Wszystkie monety w mieście"),
        },
      ],
      hint: T(
        "A share makes you a co-owner of the business.",
        "Eine Aktie macht dich zum Miteigentümer des Betriebs.",
        "Akcja czyni cię współwłaścicielem firmy.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Where can a dividend come from?",
        "Woher kann eine Dividende kommen?",
        "Skąd może pochodzić dywidenda?",
      ),
      options: [
        {
          text: T("From the business profit", "Aus dem Gewinn des Betriebs", "Z zysku firmy"),
          correct: true,
        },
        {
          text: T("From a frozen apple", "Von einem gefrorenen Apfel", "Z zamarzniętego jabłka"),
        },
        {
          text: T("From a secret password", "Von einem geheimen Passwort", "Z tajnego hasła"),
        },
      ],
      hint: T(
        "A dividend shares some money left after the business pays its costs.",
        "Eine Dividende teilt Geld, das nach den Kosten übrig bleibt.",
        "Dywidenda dzieli pieniądze, które zostają po kosztach firmy.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "The mill made forty coins. Collect the eight-coin dividend, then check.",
        "Die Mühle machte vierzig Münzen. Hole acht Münzen Dividende und prüfe.",
        "Tłocznia zarobiła czterdzieści monet. Odbierz osiem monet dywidendy i sprawdź.",
      ),
      Widget,
      hint: T(
        "Two shares times four coins makes eight coins. Collect the dividend first.",
        "Zwei Aktien mal vier Münzen sind acht Münzen. Hole zuerst die Dividende.",
        "Dwie akcje razy cztery monety dają osiem monet. Najpierw odbierz dywidendę.",
      ),
    },
  ],
  askDad: T(
    "Papa, what could make people want to buy or sell a share?",
    "Papa, warum könnten Menschen eine Aktie kaufen oder verkaufen wollen?",
    "Tato, co może sprawić, że ludzie chcą kupić lub sprzedać akcję?",
  ),
  realLife: {
    title: T("Shares in Germany", "Aktien in Deutschland", "Akcje w Niemczech"),
    body: T(
      "In Germany, shares can be traded in euros on regulated exchanges. A shareholder owns part of a company. Dividends are only paid if a company decides to distribute profit.",
      "In Deutschland können Aktien an geregelten Börsen in Euro gehandelt werden. Aktionäre besitzen einen Teil eines Unternehmens. Dividenden gibt es nur, wenn ein Unternehmen Gewinn ausschütten will.",
      "W Niemczech akcjami można handlować w euro na regulowanych giełdach. Akcjonariusz posiada część firmy. Dywidenda jest wypłacana tylko, gdy firma zdecyduje się podzielić zyskiem.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "German stock corporation law says a company's capital is divided into shares.",
          "Das Aktiengesetz sagt: Das Grundkapital einer Gesellschaft ist in Aktien zerlegt.",
          "Niemieckie prawo spółek akcyjnych mówi, że kapitał dzieli się na akcje.",
        ),
        source: "https://www.gesetze-im-internet.de/aktg/__1.html",
      },
      {
        text: T(
          "German law gives shareholders a right to a share of distributable profit.",
          "Das deutsche Recht gibt Aktionären Anspruch auf einen Anteil am Bilanzgewinn.",
          "Niemieckie prawo daje akcjonariuszom prawo do udziału w zysku.",
        ),
        source: "https://www.gesetze-im-internet.de/aktg/__60.html",
      },
      {
        text: T(
          "Deutsche Börse operates the Frankfurt Stock Exchange and Xetra trading venue.",
          "Die Deutsche Börse betreibt die Frankfurter Wertpapierbörse und Xetra.",
          "Deutsche Börse prowadzi Giełdę Papierów Wartościowych we Frankfurcie i Xetra.",
        ),
        source: "https://www.deutsche-boerse.com/dbg-de/",
      },
      {
        text: T(
          "BaFin supervises securities trading in Germany.",
          "Die BaFin beaufsichtigt den Wertpapierhandel in Deutschland.",
          "BaFin nadzoruje handel papierami wartościowymi w Niemczech.",
        ),
        source: "https://www.bafin.de/DE/Aufsicht/BoersenMaerkte/boersenmaerkte_node.html",
      },
      {
        text: T(
          "The Bundesbank explains that shares can bring returns but their prices can fluctuate.",
          "Die Bundesbank erklärt, dass Aktien Erträge bringen können, aber Kurse schwanken.",
          "Bundesbank wyjaśnia, że akcje mogą przynosić zyski, ale ich ceny się wahają.",
        ),
        source: "https://www.bundesbank.de/de/aufgaben/themen/aktien-665814",
      },
    ],
    simplified: [
      T(
        "We show a mill split into equal pieces so children can see co-ownership.",
        "Wir zeigen eine Mühle in gleichen Teilen, damit Kinder Miteigentum sehen.",
        "Pokazujemy tłocznię podzieloną na równe części, aby dzieci widziały współwłasność.",
      ),
      T(
        "We connect dividends to one harvest, although companies use formal decisions and accounts.",
        "Wir verbinden Dividenden mit einer Ernte, obwohl Unternehmen formale Beschlüsse und Abschlüsse nutzen.",
        "Łączymy dywidendy z jednym zbiorem, choć firmy podejmują formalne decyzje i prowadzą rachunki.",
      ),
      T(
        "We show one simple reason for price changes, although many factors affect real share prices.",
        "Wir zeigen einen einfachen Grund für Kursänderungen, obwohl viele Faktoren echte Kurse beeinflussen.",
        "Pokazujemy jedną prostą przyczynę zmian cen, choć wpływa na nie wiele czynników.",
      ),
    ],
  },
};
