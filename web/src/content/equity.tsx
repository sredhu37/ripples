import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BetterCartDiagram,
  CartWorksDiagram,
  LeoSellsDiagram,
  MiraInvestsDiagram,
  ProfitDiagram,
  ShareDiagram,
  SplitDiagram,
  WaffleNeedDiagram,
} from "./equity.diagrams";
import { EquityPartnerToy } from "./equity.toy";
import "./equity.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });
function Toy({ lang, onDone }: ToyProps) {
  return <EquityPartnerToy lang={lang} onDone={onDone} />;
}
function Widget({ lang, onAnswer }: WidgetProps) {
  return <EquityPartnerToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "equity",
  takeaway: T(
    "Mira puts coins into Finn's cart and becomes a co-owner. After costs, co-owners share the profit.",
    "Mira gibt Münzen für Finns Wagen und wird Mitinhaberin. Nach den Kosten teilen Mitinhaber den Gewinn.",
    "Mira daje monety na wózek Finna i zostaje współwłaścicielką. Po kosztach współwłaściciele dzielą zysk.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Finn owns an ice cream cart.",
          "Finn besitzt einen Eiswagen.",
          "Finn ma wózek z lodami.",
        ),
        T(
          "The cart is an *asset*. An asset is something valuable you own.",
          "Der Wagen ist ein *Vermögenswert*. Das ist etwas Wertvolles, das dir gehört.",
          "Wózek to *majątek*. Majątek to cenna rzecz, która należy do ciebie.",
        ),
        T(
          "Finn wants the cart to earn coins.",
          "Finn möchte, dass der Wagen Münzen verdient.",
          "Finn chce, żeby wózek zarabiał monety.",
        ),
      ],
      CartWorksDiagram,
    ),
    animatedBeat(
      [
        T(
          "On school days, Finn cannot sell ice cream.",
          "An Schultagen kann Finn kein Eis verkaufen.",
          "W dni szkolne Finn nie może sprzedawać lodów.",
        ),
        T(
          "Leo sells ice cream at the cart.",
          "Leo verkauft Eis am Wagen.",
          "Leo sprzedaje lody przy wózku.",
        ),
        T(
          "The cart can still bring in coins.",
          "Der Wagen kann trotzdem Münzen einbringen.",
          "Wózek może nadal przynosić monety.",
        ),
      ],
      LeoSellsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Customers ask for warm waffle cones.",
          "Die Kunden wünschen sich warme Waffeln.",
          "Klienci proszą o ciepłe gofry.",
        ),
        T(
          "A waffle press costs 10 coins.",
          "Ein Waffeleisen kostet 10 Münzen.",
          "Gofrownica kosztuje 10 monet.",
        ),
        T(
          "Finn spent the saved coins on the cart.",
          "Finn hat die gesparten Münzen für den Wagen ausgegeben.",
          "Finn wydał oszczędzone monety na wózek.",
        ),
      ],
      WaffleNeedDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Mira has 10 saved coins.",
          "Mira hat 10 gesparte Münzen.",
          "Mira ma 10 zaoszczędzonych monet.",
        ),
        T(
          "Mira puts the coins into the cart.",
          "Mira gibt die Münzen für den Wagen.",
          "Mira daje monety na wózek.",
        ),
        T(
          "Mira becomes a *co-owner*, not a lender.",
          "Mira wird *Mitinhaberin*, nicht Kreditgeberin.",
          "Mira zostaje *współwłaścicielką*, a nie pożyczkodawczynią.",
        ),
      ],
      MiraInvestsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn and Mira agree to own half each.",
          "Finn und Mira vereinbaren je eine Hälfte.",
          "Finn i Mira ustalają po połowie.",
        ),
        T(
          "Each has a 50% *share* of the cart.",
          "Jeder hat einen 50%-*Anteil* am Wagen.",
          "Każde ma 50% *udziału* w wózku.",
        ),
        T(
          "That ownership is called *equity*.",
          "Dieses Eigentum heißt *Eigenkapital*.",
          "Taka własność to *kapitał własny*.",
        ),
        T(
          "They now own the cart together.",
          "Jetzt gehört ihnen der Wagen zusammen.",
          "Teraz wspólnie mają wózek.",
        ),
      ],
      ShareDiagram,
    ),
    animatedBeat(
      [
        T(
          "They buy the waffle press for the cart.",
          "Sie kaufen das Waffeleisen für den Wagen.",
          "Kupują gofrownicę do wózka.",
        ),
        T(
          "More people come for ice cream and waffles.",
          "Mehr Menschen kommen für Eis und Waffeln.",
          "Więcej osób przychodzi po lody i gofry.",
        ),
        T(
          "The cart sells more cones.",
          "Der Wagen verkauft mehr Waffeln.",
          "Wózek sprzedaje więcej gofrów.",
        ),
        T(
          "More sales can mean more coins.",
          "Mehr Verkäufe können mehr Münzen bringen.",
          "Większa sprzedaż może dać więcej monet.",
        ),
      ],
      BetterCartDiagram,
      "happy",
    ),
    animatedBeat(
      [
        T(
          "First, the cart pays for ingredients and Leo's work.",
          "Zuerst bezahlt der Wagen Zutaten und Leos Arbeit.",
          "Najpierw wózek płaci za składniki i pracę Lea.",
        ),
        T(
          "Coins left after costs are called *profit*.",
          "Münzen nach den Kosten heißen *Gewinn*.",
          "Monety po kosztach to *zysk*.",
        ),
        T(
          "This week, 20 coins are left.",
          "Diese Woche bleiben 20 Münzen übrig.",
          "W tym tygodniu zostaje 20 monet.",
        ),
        T(
          "Profit is not the same as all sales.",
          "Gewinn ist nicht dasselbe wie alle Einnahmen.",
          "Zysk to nie cała sprzedaż.",
        ),
      ],
      ProfitDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn and Mira each own half.",
          "Finn und Mira besitzen je die Hälfte.",
          "Finn i Mira mają po połowie.",
        ),
        T(
          "So they split the 20 profit coins equally.",
          "Darum teilen sie die 20 Gewinnmünzen gleich auf.",
          "Dlatego dzielą po równo 20 monet zysku.",
        ),
        T(
          "Finn gets 10 coins. Mira gets 10 coins.",
          "Finn bekommt 10 Münzen. Mira bekommt 10 Münzen.",
          "Finn dostaje 10 monet. Mira dostaje 10 monet.",
        ),
      ],
      SplitDiagram,
      "happy",
    ),
  ],
  toyIntro: T(
    "Move the slider. See costs first, then the owners' equal shares.",
    "Bewege den Regler. Sieh erst die Kosten und dann die gleichen Anteile.",
    "Przesuń suwak. Najpierw zobacz koszty, a potem równe udziały.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What does Mira get for her 10 coins?",
        "Was bekommt Mira für ihre 10 Münzen?",
        "Co Mira dostaje za 10 monet?",
      ),
      options: [
        {
          text: T("Half ownership of the cart", "Die Hälfte des Wagens", "Połowę własności wózka"),
          correct: true,
        },
        { text: T("A free ice cream", "Ein Gratis-Eis", "Darmowe lody") },
        { text: T("Leo's job", "Leos Arbeit", "Pracę Lea") },
      ],
      hint: T(
        "Mira puts coins into the cart and becomes a co-owner.",
        "Mira gibt Münzen für den Wagen und wird Mitinhaberin.",
        "Mira daje monety na wózek i zostaje współwłaścicielką.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "When do Finn and Mira share coins?",
        "Wann teilen Finn und Mira Münzen?",
        "Kiedy Finn i Mira dzielą monety?",
      ),
      options: [
        {
          text: T(
            "After paying the costs",
            "Nach dem Bezahlen der Kosten",
            "Po zapłaceniu kosztów",
          ),
          correct: true,
        },
        { text: T("Before selling anything", "Vor jedem Verkauf", "Przed każdą sprzedażą") },
        { text: T("When the cart is empty", "Wenn der Wagen leer ist", "Gdy wózek jest pusty") },
      ],
      hint: T(
        "Profit is what remains after costs are paid.",
        "Gewinn bleibt nach dem Bezahlen der Kosten übrig.",
        "Zysk zostaje po zapłaceniu kosztów.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Sell enough cones to give Mira 10 coins.",
        "Verkaufe genug Waffeln für 10 Münzen für Mira.",
        "Sprzedaj dość gofrów, by Mira dostała 10 monet.",
      ),
      Widget,
      hint: T(
        "Try 32 cones. Half of the 20 profit coins is 10.",
        "Probiere 32 Waffeln. Die Hälfte von 20 Gewinnmünzen ist 10.",
        "Spróbuj 32 gofrów. Połowa z 20 monet zysku to 10.",
      ),
    },
  ],
  askDad: T(
    "Papa, why might someone choose to be a co-owner instead of lending coins?",
    "Papa, warum möchte jemand Mitinhaber sein statt Münzen zu verleihen?",
    "Tato, dlaczego ktoś chce być współwłaścicielem zamiast pożyczać monety?",
  ),
  realLife: {
    title: T(
      "Owning a German business",
      "Ein deutsches Unternehmen besitzen",
      "Własność niemieckiej firmy",
    ),
    body: T(
      "In Germany, a GmbH can have one or more shareholders. A shareholder owns a business share. The company rules say how profits are used or paid out.",
      "In Deutschland kann eine GmbH einen oder mehrere Gesellschafter haben. Ein Gesellschafter besitzt einen Geschäftsanteil. Die Regeln der Firma bestimmen, wie Gewinne genutzt oder ausgezahlt werden.",
      "W Niemczech spółka GmbH może mieć jednego lub więcej wspólników. Wspólnik posiada udział w firmie. Zasady firmy określają, jak wykorzystuje się lub wypłaca zysk.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "A GmbH has one or more shareholders who hold business shares.",
          "Eine GmbH hat einen oder mehrere Gesellschafter mit Geschäftsanteilen.",
          "GmbH ma jednego lub więcej wspólników z udziałami.",
        ),
        source: "https://www.gesetze-im-internet.de/gmbhg/__1.html",
      },
      {
        text: T(
          "The German Civil Code describes a partnership as people joining by agreement to pursue a shared purpose.",
          "Das BGB beschreibt eine Gesellschaft als Zusammenschluss für einen gemeinsamen Zweck.",
          "Niemiecki kodeks cywilny opisuje spółkę jako wspólne działanie dla celu.",
        ),
        source: "https://www.gesetze-im-internet.de/bgb/__705.html",
      },
      {
        text: T(
          "German GmbH law says the annual surplus can be distributed to shareholders unless law or the articles say otherwise.",
          "Das GmbHG erlaubt die Verteilung des Jahresüberschusses an Gesellschafter, wenn keine Regel entgegensteht.",
          "Niemieckie prawo GmbH pozwala dzielić roczny zysk między wspólników, jeśli zasady nie mówią inaczej.",
        ),
        source: "https://www.gesetze-im-internet.de/gmbhg/__29.html",
      },
      {
        text: T(
          "German commercial law lists machinery and equipment as fixed assets.",
          "Das deutsche Handelsrecht nennt Maschinen und Geräte Anlagevermögen.",
          "Niemieckie prawo handlowe wymienia maszyny i sprzęt jako środki trwałe.",
        ),
        source: "https://www.gesetze-im-internet.de/hgb/__247.html",
      },
      {
        text: T(
          "The German Commercial Code requires a balance sheet to show assets, liabilities and equity separately.",
          "Das HGB verlangt, dass Bilanz, Schulden und Eigenkapital getrennt gezeigt werden.",
          "Niemiecki kodeks handlowy wymaga osobnego pokazania aktywów, zobowiązań i kapitału własnego.",
        ),
        source: "https://www.gesetze-im-internet.de/hgb/__266.html",
      },
    ],
    simplified: [
      T(
        "The story treats one cart as a simple business. Real business ownership uses written agreements and legal rules.",
        "Die Geschichte behandelt einen Wagen als einfache Firma. Echte Unternehmensanteile brauchen schriftliche Regeln und Gesetze.",
        "Historia traktuje jeden wózek jak prostą firmę. Prawdziwe udziały wymagają umów i zasad prawnych.",
      ),
      T(
        "The story splits profit equally. Real owners can agree on a different split.",
        "Die Geschichte teilt den Gewinn gleich. Echte Eigentümer können etwas anderes vereinbaren.",
        "W historii zysk jest po równo. Prawdziwi właściciele mogą ustalić inny podział.",
      ),
    ],
  },
};
