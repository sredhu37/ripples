import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BalanceDiagram,
  DemandDiagram,
  HighPriceDiagram,
  LowPriceDiagram,
  SignalDiagram,
  SupplyDiagram,
} from "./supplydemand.diagrams";
import { SupplyDemandToy } from "./supplydemand.toy";
import "./supplydemand.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <SupplyDemandToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <SupplyDemandToy lang={lang} mode="quiz" onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "supplydemand",
  takeaway: T(
    "Finn found the market price: every fish was sold and nobody was left out.",
    "Finn fand den Marktpreis: Jeder Fisch wurde verkauft und niemand ging leer aus.",
    "Finn znalazł cenę rynkową: każda ryba się sprzedała i nikt nie został bez ryby.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Meet Finn. He is a fisherman, so he catches fish.",
          "Das ist Finn. Er ist Fischer, also fängt er Fische.",
          "To Finn. Jest rybakiem, więc łowi ryby.",
        ),
        T(
          "Today Finn brings six fresh fish to the market.",
          "Heute bringt Finn sechs frische Fische zum Markt.",
          "Dziś Finn przynosi na targ sześć świeżych ryb.",
        ),
        T(
          "The fish Finn has to sell are the *supply*.",
          "Die Fische, die Finn verkaufen kann, sind das *Angebot*.",
          "Ryby, które Finn może sprzedać, to *podaż*.",
        ),
      ],
      SupplyDiagram,
    ),
    animatedBeat(
      [
        T(
          "Now hungry villagers walk by. They want lunch.",
          "Jetzt kommen hungrige Dorfbewohner vorbei. Sie wollen Mittagessen.",
          "Przechodzą głodni mieszkańcy. Chcą zjeść obiad.",
        ),
        T(
          "Six of them would pay four coins for a fish.",
          "Sechs von ihnen würden vier Münzen für einen Fisch zahlen.",
          "Sześciu z nich zapłaci cztery monety za rybę.",
        ),
        T(
          "How many people want to buy is the *demand*.",
          "Wie viele Menschen kaufen wollen, nennt man *Nachfrage*.",
          "To, ilu ludzi chce kupić, nazywamy *popytem*.",
        ),
      ],
      DemandDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn feels greedy. He asks eight coins for each fish.",
          "Finn ist gierig. Er verlangt acht Münzen für jeden Fisch.",
          "Finn jest chciwy. Chce osiem monet za każdą rybę.",
        ),
        T(
          "That is a lot. Only one rich captain buys a fish.",
          "Das ist viel. Nur ein reicher Kapitän kauft einen Fisch.",
          "To dużo. Tylko jeden bogaty kapitan kupuje rybę.",
        ),
        T(
          "Five fish sit in the sun and begin to spoil.",
          "Fünf Fische liegen in der Sonne und fangen an zu verderben.",
          "Pięć ryb leży na słońcu i zaczyna się psuć.",
        ),
        T(
          "When the price is too high, fish are left over.",
          "Ist der Preis zu hoch, bleiben Fische übrig.",
          "Gdy cena jest za wysoka, ryby zostają.",
        ),
      ],
      HighPriceDiagram,
    ),
    animatedBeat(
      [
        T(
          "Next Finn asks only one coin for a fish.",
          "Als Nächstes verlangt Finn nur eine Münze für einen Fisch.",
          "Teraz Finn chce tylko jedną monetę za rybę.",
        ),
        T(
          "Fifteen villagers run over, waving their coins.",
          "Fünfzehn Dorfbewohner rennen herbei und winken mit ihren Münzen.",
          "Piętnastu mieszkańców biegnie z monetami w rękach.",
        ),
        T(
          "All six fish are gone in a flash. Nine people get none.",
          "Alle sechs Fische sind sofort weg. Neun Leute bekommen keinen.",
          "Wszystkie sześć ryb znika w mgnieniu oka. Dziewięć osób nie dostaje nic.",
        ),
        T(
          "When the price is too low, there are not enough fish.",
          "Ist der Preis zu niedrig, reichen die Fische nicht.",
          "Gdy cena jest za niska, ryb nie wystarcza.",
        ),
      ],
      LowPriceDiagram,
    ),
    animatedBeat(
      [
        T(
          "Then Finn asks four coins for each fish.",
          "Dann verlangt Finn vier Münzen für jeden Fisch.",
          "Potem Finn chce cztery monety za każdą rybę.",
        ),
        T(
          "Exactly six villagers say yes to that price.",
          "Genau sechs Dorfbewohner sagen Ja zu diesem Preis.",
          "Dokładnie sześciu mieszkańców się na to zgadza.",
        ),
        T(
          "All six fish are sold and nothing is wasted.",
          "Alle sechs Fische sind verkauft und nichts wird verschwendet.",
          "Wszystkie sześć ryb sprzedane i nic się nie marnuje.",
        ),
        T(
          "This price, where every fish finds a buyer, is the *market price*.",
          "Dieser Preis, bei dem jeder Fisch einen Käufer findet, ist der *Marktpreis*.",
          "Ta cena, przy której każda ryba ma kupca, to *cena rynkowa*.",
        ),
      ],
      BalanceDiagram,
    ),
    animatedBeat(
      [
        T(
          "Prices are like signals for sellers and buyers.",
          "Preise sind wie Signale für Verkäufer und Käufer.",
          "Ceny są jak sygnały dla sprzedawców i kupujących.",
        ),
        T(
          "If many people want fish, the price goes up and Finn catches more.",
          "Wollen viele Fisch, steigt der Preis und Finn fängt mehr.",
          "Gdy wielu ludzi chce ryb, cena rośnie i Finn łowi więcej.",
        ),
        T(
          "If there are lots of fish, the price falls and more people buy.",
          "Gibt es viele Fische, sinkt der Preis und mehr Leute kaufen.",
          "Gdy ryb jest dużo, cena spada i więcej ludzi kupuje.",
        ),
      ],
      SignalDiagram,
    ),
  ],
  toyIntro: T(
    "Move the price slider. Find the price where every fish is sold.",
    "Bewege den Preisregler. Finde den Preis, bei dem jeder Fisch verkauft wird.",
    "Przesuń suwak ceny. Znajdź cenę, przy której każda ryba się sprzedaje.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Finn asks eight coins for each fish. What happens to most fish?",
        "Finn verlangt acht Münzen für jeden Fisch. Was passiert mit den meisten Fischen?",
        "Finn chce osiem monet za rybę. Co dzieje się z większością ryb?",
      ),
      options: [
        {
          text: T(
            "They are all gone in a flash",
            "Sie sind sofort alle weg",
            "Wszystkie znikają w mgnieniu oka",
          ),
        },
        {
          text: T(
            "Most stay unsold and begin to spoil",
            "Die meisten bleiben liegen und verderben",
            "Większość leży niesprzedana i się psuje",
          ),
          correct: true,
        },
        {
          text: T(
            "Finn catches even more fish",
            "Finn fängt noch mehr Fische",
            "Finn łowi jeszcze więcej ryb",
          ),
        },
      ],
      hint: T(
        "Remember the sun. Only one captain paid eight coins, so five fish were left.",
        "Denk an die Sonne. Nur ein Kapitän zahlte acht Münzen, also blieben fünf Fische übrig.",
        "Pomyśl o słońcu. Tylko jeden kapitan zapłacił osiem monet, więc pięć ryb zostało.",
      ),
    },
    {
      kind: "choice",
      prompt: T("What is the market price?", "Was ist der Marktpreis?", "Czym jest cena rynkowa?"),
      options: [
        {
          text: T(
            "The highest price Finn can think of",
            "Der höchste Preis, den sich Finn ausdenkt",
            "Najwyższa cena, jaką Finn potrafi wymyślić",
          ),
        },
        {
          text: T(
            "A price the mayor fixes for ever",
            "Ein Preis, den der Bürgermeister für immer festlegt",
            "Cena, którą burmistrz ustala raz na zawsze",
          ),
        },
        {
          text: T(
            "The price where every fish finds a buyer",
            "Der Preis, bei dem jeder Fisch einen Käufer findet",
            "Cena, przy której każda ryba ma kupca",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Think of Finn's four coins. Six buyers, six fish, nothing left over.",
        "Denk an Finns vier Münzen. Sechs Käufer, sechs Fische, nichts bleibt übrig.",
        "Pomyśl o czterech monetach Finna. Sześciu kupców, sześć ryb, nic nie zostaje.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Finn has four fish today. Move the price until four villagers want to buy.",
        "Finn hat heute vier Fische. Stelle den Preis so ein, dass vier Dorfbewohner kaufen wollen.",
        "Finn ma dziś cztery ryby. Ustaw cenę tak, żeby czterech mieszkańców chciało kupić.",
      ),
      Widget,
      hint: T(
        "Watch the villagers. Too many means the price is too low. Too few means too high.",
        "Schau auf die Dorfbewohner. Zu viele heißt: Der Preis ist zu niedrig. Zu wenige: zu hoch.",
        "Patrz na mieszkańców. Za wielu to za niska cena. Za mało to za wysoka.",
      ),
    },
  ],
  askDad: T(
    "Papa, what is something in our city that gets more expensive when lots of people want it at the same time?",
    "Papa, was wird in unserer Stadt teurer, wenn viele Menschen es gleichzeitig haben wollen?",
    "Tato, co w naszym mieście drożeje, gdy nagle bardzo wielu ludzi chce to kupić w tym samym czasie?",
  ),
  realLife: {
    title: {
      en: "APMC mandis and vegetable markets in India",
      de: "Wochenmärkte und Börsen in Deutschland",
      pl: "Rynki hurtowe i giełdy towarowe w Polsce",
    },
    body: {
      en: "In India, local agricultural markets (APMC mandis) and the national electronic platform (e-NAM) determine food prices through daily supply and demand. If unseasonal monsoon rains delay onion harvests in Maharashtra, the reduced supply causes mandi prices across the country to rise. When bumper harvests arrive, prices soften so families can afford plenty of fresh produce.",
      de: "In Deutschland nutzen Wochenmärkte und moderne Börsen Angebot und Nachfrage zur Preisbildung. Wenn Frost Erdbeerfelder in Niedersachsen beschädigt, werden Erdbeeren knapp und die Supermarktpreise steigen. Bei reicher Ernte sinken die Preise, damit alle Beeren Käufer finden.",
      pl: "W Polsce na rynkach hurtowych, takich jak Warszawski Rolno-Spożywczy Rynek Hurtowy w Broniszach, ceny warzyw i owoców kształtują się codziennie pod wpływem podaży i popytu. Gdy wiosenne przymrozki w rejonie Grójca zniszczą zbiory truskawek i jabłek, ograniczona podaż winduje ceny w sklepach. Podczas obfitych zbiorów ceny spadają, ułatwiając zakupy konsumentom.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "The market clearing price forms at the intersection of supply and demand schedules where available quantity matches buyer demand.",
          de: "Der markträumende Preis bildet sich im Schnittpunkt von Angebot und Nachfrage, wo die gehandelte Menge geräumt wird.",
          pl: "Cena równowagi rynkowej ustala się w punkcie przecięcia krzywych popytu i podaży, oczyszczając rynek z nadwyżek i niedoborów.",
        },
        source:
          "https://stat.gov.pl/metainformacje/slownik-pojec/pojecia-stosowane-w-statystyce-publicznej/2753,pojecie.html",
      },
      {
        text: {
          en: "Agricultural produce market committees and commodity trading platforms continuously match bids and offers to establish transparent spot prices.",
          de: "Moderne Handelsplätze führen Kauf- und Verkaufsaufträge kontinuierlich zusammen, um transparente Referenzpreise zu ermitteln.",
          pl: "Towarowa Giełda Energii (TGE) oraz giełdy rolne łączą zlecenia kupna i sprzedaży, wyznaczając przejrzyste ceny referencyjne.",
        },
        source: "https://www.tge.pl/",
      },
      {
        text: {
          en: "Central banking and competition authorities recognize price discovery as essential for guiding efficient resource allocation across the economy.",
          de: "Notenbanken und Kartellbehörden betonen Preissignale als unverzichtbaren Mechanismus zur optimalen volkswirtschaftlichen Ressourcenlenkung.",
          pl: "Narodowy Bank Polski i Urząd Ochrony Konkurencji i Konsumentów (UOKiK) uznają mechanizm cenowy za kluczowy dla efektywnej alokacji zasobów.",
        },
        source: "https://nbp.pl/edukacja/",
      },
      {
        text: {
          en: "National statistical agencies systematically record producer and consumer price variations across wholesale markets and grocery baskets.",
          de: "Das Statistische Bundesamt (Destatis) misst Erzeuger- und Verbraucherpreisschwankungen über Tausende Güter hinweg.",
          pl: "Główny Urząd Statystyczny (GUS) monitoruje notowania cen na targowiskach i w sklepach, badając dynamikę cen koszyka żywnościowego.",
        },
        source: "https://stat.gov.pl/obszary-tematyczne/ceny-handel/",
      },
      {
        text: {
          en: "Antitrust regulations prohibit artificial hoarding and price manipulation to preserve natural competitive supply and demand forces.",
          de: "Wettbewerbsbehörden (Bundeskartellamt) verbieten künstliche Verknappung und Preisabsprachen zur Wahrung des freien Marktes.",
          pl: "Ustawa o ochronie konkurencji i konsumentów zabrania zmów cenowych i sztucznego ograniczania podaży przez monopolistów.",
        },
        source: "https://uokik.gov.pl/ochrona-konkurencji",
      },
    ],
    simplified: [
      {
        en: "We explain supply and demand with fresh fish at a pier so an 8-year-old intuitively understands shortages and surpluses.",
        de: "Wir erklären Angebot und Nachfrage mit frischem Fisch am Hafen, damit Kinder Mangel und Überfluss intuitiv begreifen.",
        pl: "Tłumaczymy podaż i popyt na przykładzie świeżych ryb na molo, aby dziecko intuicyjnie zrozumiało braki towaru i nadwyżki.",
      },
      {
        en: "We show that prices act like traffic signals balancing what sellers produce with what families need.",
        de: "Wir zeigen, dass Preise wie Signale wirken, die das Angebot der Erzeuger mit den Wünschen der Familien ausbalancieren.",
        pl: "Pokazujemy, że ceny działają jak drogowskazy równoważące to, co sprzedawcy przynoszą na targ, z potrzebami rodzin.",
      },
      {
        en: "We emphasize fairness and food preservation rather than abstract mathematical formulas.",
        de: "Wir betonen Fairness und das Vermeiden von Verschwendung statt abstrakter mathematischer Kurven.",
        pl: "Kładziemy nacisk na uczciwość i unikanie marnowania żywności zamiast abstrakcyjnych wzorów matematycznych.",
      },
    ],
  },
};
