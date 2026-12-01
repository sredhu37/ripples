import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  KitchenDiagram,
  MonopolyDiagram,
  MonsoonDiagram,
  RouteDiagram,
  WarehouseDiagram,
} from "./spicetrade.diagrams";
import { SpiceTradeToy } from "./spicetrade.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <SpiceTradeToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <SpiceTradeToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "spicetrade",
  takeaway: T(
    "Trade moves things and ideas between places. A monopoly can give one company too much control.",
    "Handel bewegt Dinge und Ideen zwischen Orten. Ein Monopol kann einer Firma zu viel Kontrolle geben.",
    "Handel przenosi rzeczy i pomysły między miejscami. Monopol może dać jednej firmie zbyt dużą kontrolę.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Meet Anjali. She likes warm lentil soup.",
          "Das ist Mia. Sie mag warme Linsensuppe.",
          "To Maja. Lubi ciepłą zupę z soczewicy.",
        ),
        T(
          "She adds pepper for a strong smell.",
          "Sie gibt Pfeffer dazu. Er riecht kräftig.",
          "Dodaje pieprz. Ma mocny zapach.",
        ),
        T(
          "Long ago, pepper grew far from her town.",
          "Früher wuchs Pfeffer weit weg von ihrer Stadt.",
          "Dawniej pieprz rósł daleko od jej miasta.",
        ),
      ],
      KitchenDiagram,
    ),
    animatedBeat(
      [
        T(
          "People packed pepper into small sacks.",
          "Menschen packten Pfeffer in kleine Säcke.",
          "Ludzie pakowali pieprz do małych worków.",
        ),
        T(
          "Merchants carried those sacks along long routes.",
          "Händler brachten diese Säcke über lange Wege.",
          "Kupcy wieźli te worki długimi szlakami.",
        ),
        T(
          "Moving goods between places is called *trade*.",
          "Waren zwischen Orten zu bewegen heißt *Handel*.",
          "Przewożenie rzeczy między miejscami to *handel*.",
        ),
      ],
      RouteDiagram,
    ),
    animatedBeat(
      [
        T(
          "Some merchants used ships on the Indian Ocean.",
          "Manche Händler nutzten Schiffe auf dem Indischen Ozean.",
          "Niektórzy kupcy używali statków na Oceanie Indyjskim.",
        ),
        T(
          "Seasonal winds are called a *monsoon*.",
          "Saisonale Winde heißen *Monsun*.",
          "Sezonowe wiatry to *monsun*.",
        ),
        T(
          "Those winds change direction during the year.",
          "Diese Winde ändern im Jahr ihre Richtung.",
          "Te wiatry zmieniają kierunek w ciągu roku.",
        ),
        T(
          "Sailors used them to plan journeys.",
          "Seeleute nutzten sie für ihre Reiseplanung.",
          "Żeglarze używali ich do planowania podróży.",
        ),
      ],
      MonsoonDiagram,
    ),
    animatedBeat(
      [
        T(
          "Trade can connect people in many places.",
          "Handel kann Menschen an vielen Orten verbinden.",
          "Handel może łączyć ludzi w wielu miejscach.",
        ),
        T(
          "Some rulers gave one company special trading rights.",
          "Manche Herrscher gaben einer Firma besondere Handelsrechte.",
          "Niektórzy władcy dawali jednej firmie specjalne prawa handlowe.",
        ),
        T(
          "A *monopoly* gives one company special control.",
          "Ein *Monopol* gibt einer Firma besondere Kontrolle.",
          "*Monopol* daje jednej firmie szczególną kontrolę.",
        ),
        T(
          "Other traders then had fewer choices.",
          "Andere Händler hatten dann weniger Möglichkeiten.",
          "Inni kupcy mieli wtedy mniej możliwości.",
        ),
      ],
      MonopolyDiagram,
    ),
    animatedBeat(
      [
        T(
          "Ships still bring goods into busy ports.",
          "Schiffe bringen noch immer Waren in geschäftige Häfen.",
          "Statki nadal przywożą towary do ruchliwych portów.",
        ),
        T(
          "Warehouses keep the goods dry and safe.",
          "Lagerhäuser halten die Waren trocken und sicher.",
          "Magazyny trzymają towary w suchości i bezpieczeństwie.",
        ),
        T(
          "Trade can bring new tastes to kitchens.",
          "Handel kann neue Geschmäcker in Küchen bringen.",
          "Handel może przynosić nowe smaki do kuchni.",
        ),
        T(
          "It can also give one group too much power.",
          "Er kann einer Gruppe auch zu viel Macht geben.",
          "Może też dać jednej grupie zbyt dużą władzę.",
        ),
      ],
      WarehouseDiagram,
    ),
  ],
  toyIntro: T(
    "Choose a route. Then catch the summer wind.",
    "Wähle einen Weg. Dann nutze den Sommerwind.",
    "Wybierz szlak. Potem złap letni wiatr.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why did pepper cost more far from where it grew?",
        "Warum kostete Pfeffer weit weg vom Anbauort mehr?",
        "Dlaczego pieprz kosztował więcej daleko od miejsca uprawy?",
      ),
      options: [
        {
          text: T(
            "It travelled through many hands and places",
            "Er reiste durch viele Hände und Orte",
            "Przechodził przez wiele rąk i miejsc",
          ),
          correct: true,
        },
        {
          text: T(
            "It changed every sack into gold",
            "Er verwandelte jeden Sack in Gold",
            "Zamieniał każdy worek w złoto",
          ),
        },
        {
          text: T(
            "It made ships fly above clouds",
            "Er ließ Schiffe über Wolken fliegen",
            "Sprawiał, że statki latały nad chmurami",
          ),
        },
      ],
      hint: T(
        "Think about the long route and every helper on it.",
        "Denk an den langen Weg und alle Helfer darauf.",
        "Pomyśl o długim szlaku i wszystkich pomocnikach.",
      ),
    },
    {
      kind: "choice",
      prompt: T("What is a monsoon?", "Was ist ein Monsun?", "Czym jest monsun?"),
      options: [
        {
          text: T(
            "A seasonal wind that changes direction",
            "Ein saisonaler Wind mit Richtungswechsel",
            "Sezonowy wiatr zmieniający kierunek",
          ),
          correct: true,
        },
        {
          text: T("A bag for holding pepper", "Ein Sack für Pfeffer", "Worek do trzymania pieprzu"),
        },
        {
          text: T("A warehouse beside a port", "Ein Lagerhaus am Hafen", "Magazyn obok portu"),
        },
      ],
      hint: T(
        "Remember the wind that changed direction during the year.",
        "Denk an den Wind, der im Jahr die Richtung änderte.",
        "Pamiętaj o wietrze, który zmieniał kierunek w roku.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Send the ship with the summer wind.",
        "Schicke das Schiff mit dem Sommerwind los.",
        "Wyślij statek z letnim wiatrem.",
      ),
      Widget,
      hint: T(
        "Choose the sea route, then choose the summer wind.",
        "Wähle den Seeweg und dann den Sommerwind.",
        "Wybierz szlak morski, a potem letni wiatr.",
      ),
    },
  ],
  askDad: T(
    "Papa, which spices in our kitchen travelled far before reaching us?",
    "Papa, welche Gewürze in unserer Küche sind weit gereist?",
    "Tato, które przyprawy w naszej kuchni przebyły daleką drogę?",
  ),
  realLife: {
    title: {
      en: "The Malabar Spice Coast of India",
      de: "Die Hamburger Speicherstadt",
      pl: "Gdańsk i spichlerze nad Motławą",
    },
    body: {
      en: "The Malabar Coast of Kerala in South-West India was known throughout antiquity as the spice capital of the world. Ancient ports like Muziris and Calicut shipped black pepper, cardamom, and cinnamon across the Indian Ocean to Rome, Egypt, and Europe. Today, Cochin remains a bustling international spice auction and shipping center.",
      de: "Die Hamburger Speicherstadt ist das größte historische Lagerhaus-Ensemble der Welt, gebaut auf Eichenpfählen an den Fleeten. Über ein Jahrhundert lang entluden Schiffe hier Zimt, Kardamom, Kaffee und Pfeffer. Heute ist sie UNESCO-Welterbe und beherbergt das Deutsche Gewürzmuseum.",
      pl: "W dawnej Polsce korzenie i przyprawy zamorskie docierały przez port w Gdańsku, najważniejsze okno handlowe Rzeczypospolitej. W spichlerzach na Wyspie Spichrzów i za pomocą Żurawia gdańskiego rozładowywano worki z pieprzem, imbirem i cynamonem, kupowane za polskie zboże. Przyprawy były tak cenne, że szlachta i mieszczanie zamykali je na klucz w ozdobnych szkatułkach ze srebra lub kości słoniowej.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "The monsoon wind system reverses direction seasonally, enabling trans-oceanic navigation across the Indian Ocean since antiquity.",
          de: "Das Monsun-Windsystem wechselt saisonal die Richtung und ermöglichte seit der Antike Seefahrt über den Indischen Ozean.",
          pl: "Sezonowy układ wiatrów monsunowych zmieniający kierunek latem i zimą umożliwił żeglugę oceaniczną na Oceanie Indyjskim już w czasach starożytnych.",
        },
        source: "https://www.britannica.com/science/monsoon",
      },
      {
        text: {
          en: "The Dutch East India Company (VOC) and English East India Company were established around 1600 as the world's first joint-stock corporations.",
          de: "Die Niederländische und Englische Ostindien-Kompanie wurden um 1600 als weltweit erste Aktiengesellschaften gegründet.",
          pl: "Holenderska Kompania Wschodnioindyjska (VOC) i brytyjska Kompania Wschodnioindyjska (EIC) powstały około 1600 roku jako pierwsze w świecie nowożytne spółki akcyjne.",
        },
        source: "https://www.britannica.com/topic/Dutch-East-India-Company",
      },
      {
        text: {
          en: "Maritime spice warehouses such as Hamburg's Speicherstadt and Gdansk's Motlawa granaries stored global botanical commodities under specialized customs regimes.",
          de: "Die Hamburger Speicherstadt wurde zwischen 1883 und 1927 als zollfreies Lagerhausviertel für überseeische Waren erbaut.",
          pl: "Spichlerze portowe w Gdańsku nad Motławą oraz hamburska Speicherstadt stanowiły kluczowe węzły magazynowania przypraw korzennych i towarów kolonialnych w Europie.",
        },
        source: "https://nmm.pl",
      },
      {
        text: {
          en: "Black pepper accounted for more than half of the total volume of Asian spices imported into European harbors during the seventeenth century.",
          de: "Schwarzer Pfeffer machte im 17. Jahrhundert über die Hälfte aller nach Europa importierten asiatischen Gewürze aus.",
          pl: "Czarny pieprz stanowił ponad połowę całkowitego wolumenu przypraw azjatyckich sprowadzanych do europejskich portów w XVII wieku.",
        },
        source:
          "https://www.cambridge.org/core/books/trade-and-civilisation-in-the-indian-ocean/7074E3BE79586BEBA85E2DF7D114FDDF",
      },
      {
        text: {
          en: "Chartered trading companies maintained private armies and forts under royal monopoly privileges granted by sovereign crowns.",
          de: "Handelskompanien unterhielten eigene Privatarmeen und Festungen unter königlich garantierten Handelsmonopolen.",
          pl: "Królewskie przywileje monopolowe pozwalały kompaniom handlowym utrzymywać własne armie, forty i floty wojenne w celu zwalczania konkurencji.",
        },
        source: "https://www.britannica.com/topic/chartered-company",
      },
    ],
    simplified: [
      {
        en: "We contrast the slow 12-month camel caravan overland with the faster maritime ocean route.",
        de: "Wir stellen die langsame Karawane dem schnelleren Seeweg gegenüber.",
        pl: "Porównujemy powolną 12-miesięczną karawanę lądową z szybszym oceanicznym szlakiem morskim.",
      },
      {
        en: "We explain the physics of monsoon seasonal winds powering wooden caravels.",
        de: "Wir erklären, wie Monsunwinde historische Segelschiffe über das Meer trieben.",
        pl: "Tłumaczymy, jak wiatry monsunowe pchały żagle karaweli przez ocean.",
      },
      {
        en: "We examine how commercial monopolies restricted competition and controlled sea passages.",
        de: "Wir zeigen, wie Handelsmonopole den Wettbewerb einschränkten und Seewege sicherten.",
        pl: "Wyjaśniamy, jak handlowe monopole ograniczały konkurencję i kontrolowały szlaki handlowe.",
      },
    ],
  },
};
