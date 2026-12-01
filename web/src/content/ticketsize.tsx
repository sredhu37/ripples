import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BeaSalesDiagram,
  BothWaysDiagram,
  MorningMarketDiagram,
  SameCoinsDiagram,
  SamSalesDiagram,
  TicketSizeDiagram,
  VolumeDiagram,
} from "./ticketsize.diagrams";
import { TicketBalanceToy } from "./ticketsize.toy";
import "./ticketsize.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <TicketBalanceToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <TicketBalanceToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "ticketsize",
  takeaway: T(
    "Many small sales and a few big sales can earn the same coins.",
    "Viele kleine Verkäufe und wenige große können gleich viele Münzen einbringen.",
    "Wiele małych sprzedaży i kilka dużych mogą przynieść tyle samo monet.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "On Saturday, Bea and Sam open their shops on Shop Lane.",
          "Am Samstag öffnen Bea und Sam ihre Läden in der Ladenstraße.",
          "W sobotę Bea i Sam otwierają swoje sklepy w Alei sklepów.",
        ),
        T(
          "Bea is a baker. She has trays of warm sweet rolls.",
          "Bea ist Bäckerin. Sie hat Bleche voller warmer Brötchen.",
          "Bea jest piekarką. Ma blachy pełne ciepłych bułek.",
        ),
        T(
          "Sam is a shoemaker. He makes strong leather boots.",
          "Sam ist Schuhmacher. Er macht feste Stiefel aus Leder.",
          "Sam jest szewcem. Robi mocne skórzane buty.",
        ),
      ],
      MorningMarketDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea sells every roll for 1 coin.",
          "Bea verkauft jedes Brötchen für 1 Münze.",
          "Bea sprzedaje każdą bułkę za 1 monetę.",
        ),
        T(
          "30 villagers line up. Each one buys 1 roll.",
          "30 Leute stellen sich an. Jeder kauft 1 Brötchen.",
          "30 mieszkańców staje w kolejce. Każdy kupuje 1 bułkę.",
        ),
        T("Bea collects 30 coins.", "Bea bekommt 30 Münzen.", "Bea dostaje 30 monet."),
      ],
      BeaSalesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Mayor Moss needs strong boots for riding.",
          "Bürgermeister Moss braucht feste Stiefel zum Reiten.",
          "Burmistrz Moss potrzebuje mocnych butów do jazdy konnej.",
        ),
        T(
          "Sam sells one pair for 30 coins.",
          "Sam verkauft ein Paar für 30 Münzen.",
          "Sam sprzedaje jedną parę za 30 monet.",
        ),
        T(
          "Moss pays. Sam collects 30 coins.",
          "Moss bezahlt. Sam bekommt 30 Münzen.",
          "Moss płaci. Sam dostaje 30 monet.",
        ),
      ],
      SamSalesDiagram,
    ),
    animatedBeat(
      [
        T(
          "At sunset, Bea counts her coins. She has 30.",
          "Bei Sonnenuntergang zählt Bea ihre Münzen. Es sind 30.",
          "O zachodzie Bea liczy swoje monety. Jest ich 30.",
        ),
        T(
          "Sam counts his coins. He has 30 too!",
          "Sam zählt seine Münzen. Er hat auch 30!",
          "Sam liczy swoje monety. On też ma 30!",
        ),
        T(
          "Two very different shops, the same 30 coins.",
          "Zwei ganz verschiedene Läden, dieselben 30 Münzen.",
          "Dwa zupełnie różne sklepy, te same 30 monet.",
        ),
      ],
      SameCoinsDiagram,
    ),
    animatedBeat(
      [
        T(
          "The price of one sale has a name. It is called the *ticket size*.",
          "Der Preis eines Verkaufs hat einen Namen. Er heißt *Ticketgröße*.",
          "Cena jednej sprzedaży ma swoją nazwę. To *wartość transakcji*.",
        ),
        T(
          "Bea's ticket size is small: 1 coin.",
          "Beas Ticketgröße ist klein: 1 Münze.",
          "Wartość transakcji Bei jest mała: 1 moneta.",
        ),
        T(
          "Sam's ticket size is big: 30 coins.",
          "Sams Ticketgröße ist groß: 30 Münzen.",
          "Wartość transakcji Sama jest duża: 30 monet.",
        ),
      ],
      TicketSizeDiagram,
    ),
    animatedBeat(
      [
        T(
          "How many things a shop sells has a name too. It is called the *volume*.",
          "Wie viele Dinge ein Laden verkauft, hat auch einen Namen: die *Menge*.",
          "Liczba sprzedanych rzeczy też ma nazwę. To *wolumen*.",
        ),
        T(
          "Bea sold 30 rolls. That is a high volume.",
          "Bea hat 30 Brötchen verkauft. Das ist eine hohe Menge.",
          "Bea sprzedała 30 bułek. To duży wolumen.",
        ),
        T(
          "Sam sold 1 pair of boots. That is a low volume.",
          "Sam hat 1 Paar Stiefel verkauft. Das ist eine niedrige Menge.",
          "Sam sprzedał 1 parę butów. To mały wolumen.",
        ),
      ],
      VolumeDiagram,
    ),
    animatedBeat(
      [
        T(
          "Small price, many sales. Big price, few sales.",
          "Kleiner Preis, viele Verkäufe. Großer Preis, wenige Verkäufe.",
          "Mała cena, dużo sprzedaży. Duża cena, mało sprzedaży.",
        ),
        T(
          "Ticket size times volume gives all the coins.",
          "Ticketgröße mal Menge ergibt alle Münzen.",
          "Wartość transakcji razy wolumen daje wszystkie monety.",
        ),
        T(
          "Two different ways can bring the same coins.",
          "Zwei verschiedene Wege können gleich viele Münzen bringen.",
          "Dwie różne drogi mogą przynieść tyle samo monet.",
        ),
      ],
      BothWaysDiagram,
    ),
  ],
  toyIntro: T(
    "Change the price. How many buyers does the shop need for the same coins?",
    "Ändere den Preis. Wie viele Käufer braucht der Laden für gleich viele Münzen?",
    "Zmień cenę. Ilu kupujących potrzebuje sklep, żeby zarobić tyle samo monet?",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What is the ticket size of a sale?",
        "Was ist die Ticketgröße eines Verkaufs?",
        "Czym jest wartość transakcji?",
      ),
      options: [
        {
          text: T(
            "How many things the shop sells",
            "Wie viele Dinge der Laden verkauft",
            "Ile rzeczy sprzedaje sklep",
          ),
        },
        {
          text: T("The price of one sale", "Der Preis eines Verkaufs", "Cena jednej sprzedaży"),
          correct: true,
        },
        {
          text: T(
            "How big the shop sign is",
            "Wie groß das Ladenschild ist",
            "Jak duży jest szyld sklepu",
          ),
        },
      ],
      hint: T(
        "Ticket size is the price of one sale. How many are sold is the volume.",
        "Die Ticketgröße ist der Preis eines Verkaufs. Wie viele verkauft werden, ist die Menge.",
        "Wartość transakcji to cena jednej sprzedaży. Ile sprzedano, to wolumen.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Bea sells 20 rolls at 2 coins each. Sam sells 2 boots at 20 coins each. Who earns more?",
        "Bea verkauft 20 Brötchen für je 2 Münzen. Sam verkauft 2 Paar Stiefel für je 20 Münzen. Wer verdient mehr?",
        "Bea sprzedaje 20 bułek po 2 monety. Sam sprzedaje 2 pary butów po 20 monet. Kto zarabia więcej?",
      ),
      options: [
        {
          text: T("They earn the same", "Beide verdienen gleich viel", "Zarabiają tyle samo"),
          correct: true,
        },
        { text: T("Bea earns more", "Bea verdient mehr", "Bea zarabia więcej") },
        { text: T("Sam earns more", "Sam verdient mehr", "Sam zarabia więcej") },
      ],
      hint: T(
        "Bea: 20 times 2 is 40 coins. Sam: 2 times 20 is 40 coins. The same!",
        "Bea: 20 mal 2 sind 40 Münzen. Sam: 2 mal 20 sind 40 Münzen. Gleich viele!",
        "Bea: 20 razy 2 to 40 monet. Sam: 2 razy 20 to 40 monet. Tyle samo!",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Sam sells 3 pairs of boots and wants 18 coins. What price must one pair have?",
        "Sam verkauft 3 Paar Stiefel und will 18 Münzen. Welchen Preis braucht ein Paar?",
        "Sam sprzedaje 3 pary butów i chce zarobić 18 monet. Jaką cenę ma mieć jedna para?",
      ),
      Widget,
      hint: T(
        "3 pairs must bring 18 coins. Share 18 coins between 3 pairs: 6 coins each.",
        "3 Paar sollen 18 Münzen bringen. Teile 18 Münzen auf 3 Paar auf: 6 Münzen pro Paar.",
        "3 pary mają dać 18 monet. Podziel 18 monet na 3 pary: po 6 monet.",
      ),
    },
  ],
  askDad: T(
    "Papa, would you rather run a shop that sells hundreds of small snacks or one that sells a few big bicycles each week?",
    "Papa, würdest du lieber einen Laden mit Hunderten kleinen Snacks oder einen mit wenigen teuren Fahrrädern betreiben?",
    "Tato, wolałbyś prowadzić sklep sprzedający setki drobnych przekąsek, czy taki, który sprzedaje kilka drogich rowerów tygodniowo?",
  ),
  realLife: {
    title: {
      en: "Supermarkets and specialized showrooms in India",
      de: "Supermärkte und Fahrradläden in Deutschland",
      pl: "Piekarnie i salony specjalistyczne w Polsce",
    },
    body: {
      en: "In India, local kirana stores sell thousands of small everyday essentials like tea, spices, and biscuits for ₹10 to ₹50 each. A specialized scooter showroom might sell only three electric scooters for ₹90,000 each in a week, yet both business models can generate substantial and sustainable turnover.",
      de: "Ein deutscher Supermarkt verkauft täglich Tausende kleine Artikel wie Äpfel und Milch für 1 oder 2 Euro. Ein lokaler Fahrradladen verkauft vielleicht nur zwei hochwertige E-Bikes für je 2.000 Euro, doch beide Betriebe können einen ähnlichen Tagesumsatz erzielen.",
      pl: "W Polsce osiedlowa piekarnia lub sklep spożywczy sprzedaje codziennie tysiące drobnych produktów (bułki, mleko, owoce) po 2 do 5 zł. Specjalistyczny salon rowerowy może sprzedać w tym samym czasie zaledwie dwa rowery elektryczne po 5 000 zł, a oba te biznesy osiągną zbliżony dzienny obrót.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Central banking and economic research explain how commercial enterprises balance price per transaction and transaction volume to reach their revenue targets.",
          de: "Zentralbanken und Wirtschaftsforschungsinstitute erklären, wie Unternehmen Ticketgröße und Transaktionsvolumen steuern, um Umsatzziele zu erreichen.",
          pl: "Ekonomiści i analitycy rynku wyjaśniają, jak przedsiębiorstwa równoważą cenę jednostkową z wolumenem sprzedaży, aby zrealizować plan przychodów.",
        },
        source: "https://www.bundesbank.de/de/service/schule-und-bildung",
      },
      {
        text: {
          en: "Antitrust and competition authorities analyze market structures, contrasting high-frequency grocery retail with durable goods and bespoke manufacturing.",
          de: "Kartell- und Wettbewerbsbehörden untersuchen Marktstrukturen und vergleichen hochfrequenten Einzelhandel mit langlebigen Investitionsgütern.",
          pl: "Urzędy ochrony konkurencji (UOKiK) badają rynki, odróżniając handel artykułami częstego zakupu od rynków dóbr trwałego użytku.",
        },
        source: "https://www.bundeskartellamt.de/DE/Wirtschaftsbereiche/Handel/handel_node.html",
      },
      {
        text: {
          en: "Economic research institutes study structural differences between fast-moving mass consumer goods (FMCG) and craft or luxury goods.",
          de: "Wirtschaftsinstitute analysieren strukturelle Unterschiede zwischen schnelldrehenden Konsumgütern und maßgefertigtem Handwerk.",
          pl: "Instytuty badań rynkowych analizują różnice między produktami szybkozbywalnymi (FMCG) a produkcją rzemieślniczą i dobrami luksusowymi.",
        },
        source: "https://www.iwkoeln.de/",
      },
      {
        text: {
          en: "Statistical bureaus record consumer spending across frequent small-ticket grocery purchases and periodic major household durable investments.",
          de: "Statistische Ämter erfassen Konsumausgaben sowohl für alltägliche Kleinbeträge als auch für seltene, größere Anschaffungen.",
          pl: "Główny Urząd Statystyczny (GUS) bada wydatki gospodarstw domowych, dzieląc je na codzienne zakupy żywności oraz rzadkie zakupy dóbr trwałych.",
        },
        source:
          "https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Einkommen-Konsum-Lebensbedingungen/Konsumausgaben/_inhalt.html",
      },
      {
        text: {
          en: "Retail federations report that operating margins and stock turnover rates differ drastically between high-volume, low-margin food retail and low-volume, high-margin specialty shops.",
          de: "Handelsverbände belegen, dass Handelsspannen und Lagerumschlag zwischen Massengütern und margenstarken Spezialgeschäften stark variieren.",
          pl: "Izby handlowe wskazują, że marże handlowe oraz rotacja zapasów diametralnie różnią się między dyskontami a sklepami specjalistycznymi.",
        },
        source: "https://einzelhandel.de/presse/zahlen-fakten",
      },
    ],
    simplified: [
      {
        en: "In the lesson, both business models produce the exact same revenue. In real life, costs, inventory risks, and profit margins vary substantially.",
        de: "In der Lektion erzielen beide Modelle denselben Umsatz. In der Praxis unterscheiden sich Kosten, Lagerrisiken und Margen deutlich.",
        pl: "W lekcji oba modele przynoszą dokładnie taki sam obrót. W praktyce koszty, ryzyko magazynowania i marże zysku znacznie się różnią.",
      },
      {
        en: "Inventory storage costs for high-ticket goods and spoilage risks for fresh foods are simplified here to highlight the direct price times volume formula.",
        de: "Lagerkosten für teure Waren und Verderblichkeit bei frischen Lebensmitteln sind vereinfacht, um die Formel Preis mal Menge zu betonen.",
        pl: "Koszty magazynowania drogich towarów i psucie się świeżej żywności uproszczono, by uwypuklić podstawową zależność: cena razy wolumen.",
      },
    ],
  },
};
