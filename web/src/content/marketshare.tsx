import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  ClaraSellsDiagram,
  FinnSellsDiagram,
  HoneyDiagram,
  MarketIntroDiagram,
  PieDiagram,
  SwitchDiagram,
} from "./marketshare.diagrams";
import { MarketShareToy } from "./marketshare.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <MarketShareToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <MarketShareToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "marketshare",
  takeaway: T(
    "Market share is a seller's slice of all the buyers. When shoppers switch, the slices change.",
    "Der Marktanteil ist das Stück eines Verkäufers von allen Käufern. Wenn Kunden wechseln, ändern sich die Stücke.",
    "Udział w rynku to kawałek wszystkich kupujących, który ma sprzedawca. Gdy klienci zmieniają stragan, kawałki się zmieniają.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Ten people in Ripple Town want to buy apples.",
          "Zehn Leute in Ripple Town möchten Äpfel kaufen.",
          "Dziesięć osób w Ripple Town chce kupić jabłka.",
        ),
        T(
          "Everyone who wants apples is part of the apple *market*.",
          "Alle, die Äpfel wollen, gehören zum Apfel-*Markt*.",
          "Wszyscy, którzy chcą jabłek, należą do *rynku* jabłek.",
        ),
      ],
      MarketIntroDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn sells green apples at his stall.",
          "Finn verkauft grüne Äpfel an seinem Stand.",
          "Finn sprzedaje zielone jabłka na swoim straganie.",
        ),
        T(
          "Seven of the ten people walk over to Finn.",
          "Sieben der zehn Leute gehen zu Finn.",
          "Siedem z dziesięciu osób idzie do Finna.",
        ),
        T(
          "Finn serves seven out of ten.",
          "Finn bedient sieben von zehn Leuten.",
          "Finn obsługuje siedem z dziesięciu osób.",
        ),
      ],
      FinnSellsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Clara sells red apples at the stall across the path.",
          "Clara verkauft rote Äpfel am Stand auf der anderen Seite.",
          "Clara sprzedaje czerwone jabłka na straganie po drugiej stronie.",
        ),
        T(
          "The other three people walk over to Clara.",
          "Die anderen drei Leute gehen zu Clara.",
          "Pozostałe trzy osoby idą do Clary.",
        ),
        T(
          "Clara serves three out of ten.",
          "Clara bedient drei von zehn Leuten.",
          "Clara obsługuje trzy z dziesięciu osób.",
        ),
      ],
      ClaraSellsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Imagine all ten people as a pie with ten slices.",
          "Stell dir alle zehn Leute als Kuchen mit zehn Stücken vor.",
          "Wyobraź sobie wszystkich dziesięć osób jako tort z dziesięcioma kawałkami.",
        ),
        T(
          "Finn's seven slices are his *market share*.",
          "Finns sieben Stücke sind sein *Marktanteil*.",
          "Siedem kawałków Finna to jego *udział w rynku*.",
        ),
        T(
          "That is seventy percent. Clara's three slices are thirty percent.",
          "Das sind siebzig Prozent. Claras drei Stücke sind dreißig Prozent.",
          "To siedemdziesiąt procent. Trzy kawałki Clary to trzydzieści procent.",
        ),
      ],
      PieDiagram,
    ),
    animatedBeat(
      [
        T(
          "Clara bakes warm honey apples for everyone to taste.",
          "Clara backt warme Honig-Äpfel zum Probieren für alle.",
          "Clara piecze ciepłe jabłka z miodem do skosztowania dla wszystkich.",
        ),
        T(
          "Two people smell the honey and switch to Clara.",
          "Zwei Leute riechen den Honig und wechseln zu Clara.",
          "Dwie osoby czują miód i przechodzą do Clary.",
        ),
        T(
          "Now it is five and five. Both have fifty percent.",
          "Jetzt sind es fünf und fünf. Beide haben fünfzig Prozent.",
          "Teraz jest pięć i pięć. Oboje mają po pięćdziesiąt procent.",
        ),
      ],
      HoneyDiagram,
    ),
    animatedBeat(
      [
        T(
          "Market share never stays the same forever.",
          "Ein Marktanteil bleibt nie für immer gleich.",
          "Udział w rynku nie zostaje taki sam na zawsze.",
        ),
        T(
          "People switch for better taste, a fair price, or a warm smile.",
          "Leute wechseln für besseren Geschmack, einen fairen Preis oder ein warmes Lächeln.",
          "Ludzie zmieniają stragan dla lepszego smaku, uczciwej ceny albo ciepłego uśmiechu.",
        ),
        T(
          "When people switch, the slices of the pie change.",
          "Wenn Leute wechseln, ändern sich die Stücke vom Kuchen.",
          "Gdy ludzie zmieniają stragan, zmieniają się kawałki tortu.",
        ),
      ],
      SwitchDiagram,
    ),
  ],
  toyIntro: T(
    "Send shoppers between the two stalls. Watch the pie and the percents change.",
    "Schicke Kunden zwischen den beiden Ständen hin und her. Sieh, wie sich Kuchen und Prozente ändern.",
    "Wysyłaj klientów między dwa stragany. Zobacz, jak zmieniają się tort i procenty.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T("What is market share?", "Was ist ein Marktanteil?", "Czym jest udział w rynku?"),
      options: [
        {
          text: T(
            "The number of apples on a seller's counter",
            "Die Zahl der Äpfel auf dem Tresen eines Verkäufers",
            "Liczba jabłek na ladzie sprzedawcy",
          ),
        },
        {
          text: T(
            "A seller's slice of all the buyers",
            "Das Stück eines Verkäufers von allen Käufern",
            "Kawałek wszystkich kupujących, który ma sprzedawca",
          ),
          correct: true,
        },
        {
          text: T(
            "The size of a seller's stall",
            "Die Größe vom Stand eines Verkäufers",
            "Wielkość straganu sprzedawcy",
          ),
        },
      ],
      hint: T(
        "Market share is the slice of all buyers who choose one seller, like a slice of the pie.",
        "Der Marktanteil ist das Stück aller Käufer, die einen Verkäufer wählen, wie ein Stück vom Kuchen.",
        "Udział w rynku to kawałek wszystkich kupujących, którzy wybierają jednego sprzedawcę, jak kawałek tortu.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Ten people want apples. Four of them shop at Clara's stall. What is Clara's market share?",
        "Zehn Leute wollen Äpfel. Vier davon kaufen an Claras Stand. Wie groß ist Claras Marktanteil?",
        "Dziesięć osób chce jabłek. Cztery kupują u Clary. Jaki jest udział Clary w rynku?",
      ),
      options: [
        { text: T("Four percent", "Vier Prozent", "Cztery procent") },
        { text: T("Sixty percent", "Sechzig Prozent", "Sześćdziesiąt procent") },
        { text: T("Forty percent", "Vierzig Prozent", "Czterdzieści procent"), correct: true },
      ],
      hint: T(
        "Four out of ten is four slices of a pie with ten slices. That is forty percent.",
        "Vier von zehn sind vier Stücke von einem Kuchen mit zehn Stücken. Das sind vierzig Prozent.",
        "Cztery z dziesięciu to cztery kawałki tortu z dziesięcioma kawałkami. To czterdzieści procent.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Make Clara's market share sixty percent. Then check.",
        "Stelle Claras Marktanteil auf sechzig Prozent ein. Dann prüfe nach.",
        "Ustaw udział Clary w rynku na sześćdziesiąt procent. Potem sprawdź.",
      ),
      Widget,
      hint: T(
        "Sixty percent is six slices of ten. So Clara needs six shoppers and Finn keeps four.",
        "Sechzig Prozent sind sechs Stücke von zehn. Clara braucht also sechs Kunden, Finn behält vier.",
        "Sześćdziesiąt procent to sześć kawałków z dziesięciu. Clara potrzebuje sześciu klientów, a Finn zostaje z czterema.",
      ),
    },
  ],
  askDad: T(
    "Papa, how does the government make sure one giant company does not buy up all the grocery stores in our city?",
    "Papa, wie sorgt der Staat dafür, dass nicht ein einziger riesiger Konzern alle Supermärkte in unserer Stadt aufkauft?",
    "Tato, jak państwo dba o to, żeby jedna wielka sieć nie wykupiła wszystkich sklepów spożywczych w naszym mieście?",
  ),
  realLife: {
    title: {
      en: "Supermarkets and telecom market share in India",
      de: "Supermarktketten und Marktanteile in Deutschland",
      pl: "Sieci handlowe i ochrona rynku w Polsce",
    },
    body: {
      en: "In India, major retail and telecom companies compete for market share. The Competition Commission of India (CCI) reviews corporate mergers and prevents unfair monopolies so that consumers always retain choices, fair prices, and strong network quality.",
      de: "In Deutschland teilen große Supermarktketten wie Edeka, Rewe, Aldi und Lidl den Lebensmittelmarkt unter sich auf. Das Bundeskartellamt überwacht diese Marktanteile genau, damit keine einzelne Kette die totale Kontrolle über die Preise erlangt.",
      pl: "W Polsce duże sieci handlowe, takie jak Biedronka, Lidl, Dino czy Carrefour, dzielą między sobą rynek spożywczy. Urząd Ochrony Konkurencji i Konsumentów (UOKiK) stale bada udziały rynkowe i fuzje, aby żadna sieć nie zyskała pozycji monopolistycznej i nie narzucała cen konsumentom.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Antitrust and competition regulators conduct merger control and abuse of dominance investigations based on enterprise market shares.",
          de: "Kartellbehörden führen Fusionskontrollen und Untersuchungen zu marktbeherrschenden Stellungen anhand von Marktanteilen durch.",
          pl: "Urzędy antymonopolowe (takie jak UOKiK) prowadzą kontrolę koncentracji przedsiębiorstw i badają pozycję dominującą na podstawie udziałów w rynku.",
        },
        source: "https://www.bundeskartellamt.de/DE/Fusionskontrolle/fusionskontrolle_node.html",
      },
      {
        text: {
          en: "Independent monopoly commissions publish regular reports examining concentration across retail, food, and energy sectors.",
          de: "Unabhängige Monopolkommissionen veröffentlichen Hauptgutachten zur Marktkonzentration im Einzelhandel und Energiesektor.",
          pl: "Niezależne instytucje i urzędy publikują raporty badające poziom koncentracji i stan konkurencji w handlu detalicznym oraz energetyce.",
        },
        source: "https://www.monopolkommission.de/",
      },
      {
        text: {
          en: "In economics, market share denotes the percentage of total sales or unit volume in an industry earned by a specific firm.",
          de: "In der Wirtschaftswissenschaft bezeichnet der Marktanteil den prozentualen Anteil eines Unternehmens am gesamten Marktvolumen.",
          pl: "W ekonomii udział w rynku oznacza procentowy udział danego przedsiębiorstwa w całkowitej sprzedaży lub wolumenie całej branży.",
        },
        source: "https://wirtschaftslexikon.gabler.de/definition/marktanteil-39049",
      },
      {
        text: {
          en: "Regulatory enforcement activity documents actions preventing excessive concentration in regional consumer goods markets.",
          de: "Tätigkeitsberichte der Aufsichtsbehörden dokumentieren Maßnahmen gegen übermäßige Marktmacht auf regionalen Konsumgütermärkten.",
          pl: "Sprawozdania organów regulacyjnych dokumentują działania chroniące otwarty rynek i zapobiegające powstawaniu monopoli w handlu detalicznym.",
        },
        source: "https://www.bundeskartellamt.de/DE/UeberUns/Jahresbericht/jahresbericht_node.html",
      },
      {
        text: {
          en: "Economic ministries maintain competition policy frameworks to protect open markets, spur innovation, and safeguard consumer choice.",
          de: "Wirtschaftsministerien gestalten die Wettbewerbspolitik, um offene Märkte, Innovationen und Wahlfreiheit für Verbraucher zu sichern.",
          pl: "Ministerstwa gospodarki i urzędy państwowe realizują politykę ochrony konkurencji, wspierając innowacje i swobodę wyboru konsumentów.",
        },
        source: "https://www.bmwk.de/Redaktion/DE/Dossier/wettbewerbspolitik.html",
      },
    ],
    simplified: [
      {
        en: "In our lesson, the town fruit market has exactly 10 individual shoppers. In reality, national markets comprise millions of consumers and many competitors.",
        de: "In unserer Lektion hat der Obstmarkt genau 10 Käufer. In der Realität bestehen nationale Märkte aus Millionen Kunden und vielen Mitbewerbern.",
        pl: "W naszej lekcji rynek owoców tworzy dokładnie 10 kupujących. W rzeczywistości rynki krajowe składają się z milionów klientów i wielu konkurujących firm.",
      },
      {
        en: "Market share is measured here by shopper headcount, whereas economic authorities often calculate it by total sales revenue or unit turnover.",
        de: "Der Marktanteil wird hier nach Kundenzahl gemessen; Wirtschaftsbehörden berechnen ihn häufig nach Umsatz oder Transaktionsvolumen.",
        pl: "Udział w rynku mierzymy tu liczbą klientów; urzędy antymonopolowe najczęściej obliczają go na podstawie wartości sprzedaży lub liczby sprzedanych sztuk.",
      },
    ],
  },
};
