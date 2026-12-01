import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BusinessSalesGoalDiagram,
  CatchFishDiagram,
  EmptyDocksDiagram,
  FerryArrivalDiagram,
  NoSalesDiagram,
  SalesExchangeDiagram,
} from "./sales.diagrams";
import { SalesHarbor } from "./sales.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <SalesHarbor lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <SalesHarbor lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "sales",
  takeaway: T(
    "Fish in a crate bring no coins until a customer buys them. All the coins from selling are called sales.",
    "Fische in der Kiste bringen kein Geld, bis jemand sie kauft. Alle Münzen aus dem Verkauf heißen Umsatz.",
    "Ryby w skrzynce nie dają monet, dopóki ktoś ich nie kupi. Wszystkie monety ze sprzedaży to przychód ze sprzedaży.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Finn is a fisherman. His job is to catch fish.",
          "Finn ist Fischer. Sein Job ist es, Fische zu fangen.",
          "Finn jest rybakiem. Jego praca to łowienie ryb.",
        ),
        T(
          "At sunrise he rows to the dock in a boat full of trout.",
          "Bei Sonnenaufgang rudert er mit einem Boot voller Forellen zum Steg.",
          "O wschodzie słońca wiosłuje do pomostu łodzią pełną pstrągów.",
        ),
        T(
          "He packs the fresh trout into a wooden crate.",
          "Er packt die frischen Forellen in eine Holzkiste.",
          "Pakuje świeże pstrągi do drewnianej skrzynki.",
        ),
      ],
      CatchFishDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn sets up his table at the harbor market.",
          "Finn baut seinen Tisch auf dem Hafenmarkt auf.",
          "Finn rozstawia stół na targu portowym.",
        ),
        T(
          "He waits and waits. Nobody walks by.",
          "Er wartet und wartet. Niemand kommt vorbei.",
          "Czeka i czeka. Nikt tędy nie przechodzi.",
        ),
      ],
      EmptyDocksDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Finn has a crate full of fish, but not one coin.",
          "Finn hat eine Kiste voller Fische, aber keine einzige Münze.",
          "Finn ma skrzynkę pełną ryb, ale ani jednej monety.",
        ),
        T(
          "Fish in a crate do not bring in money by themselves.",
          "Fische in einer Kiste bringen von allein kein Geld.",
          "Ryby w skrzynce same nie przynoszą pieniędzy.",
        ),
      ],
      NoSalesDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "At noon the ferry horn blows loudly across the water.",
          "Mittags tönt das Horn der Fähre laut übers Wasser.",
          "W południe róg promu głośno rozbrzmiewa nad wodą.",
        ),
        T(
          "Pip and Sam step off the ferry, hungry for lunch.",
          "Pip und Sam steigen von der Fähre und haben Hunger aufs Mittagessen.",
          "Pip i Sam wysiadają z promu, głodni obiadu.",
        ),
        T(
          "A person who comes to buy things is called a *customer*.",
          "Wer etwas kaufen will, gehört zur *Kundschaft*.",
          "Osoba, która przychodzi coś kupić, to *klient*.",
        ),
      ],
      FerryArrivalDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pip asks for a fresh trout and offers three coins.",
          "Pip möchte eine frische Forelle und bietet drei Münzen.",
          "Pip prosi o świeżego pstrąga i oferuje trzy monety.",
        ),
        T(
          "Finn hands over the fish. The coins go into his box.",
          "Finn gibt den Fisch her. Die Münzen kommen in seine Kiste.",
          "Finn podaje rybę. Monety trafiają do jego kasetki.",
        ),
        T(
          "All the coins Finn gets from selling are called *sales*.",
          "Alle Münzen, die Finn durchs Verkaufen bekommt, heißen *Umsatz*.",
          "Wszystkie monety, które Finn dostaje ze sprzedaży, to *przychód ze sprzedaży*.",
        ),
      ],
      SalesExchangeDiagram,
    ),
    animatedBeat(
      [
        T(
          "Sam, Bea and Pim want a trout too.",
          "Auch Sam, Bea und Pim möchten eine Forelle.",
          "Sam, Bea i Pim też chcą pstrąga.",
        ),
        T(
          "Everyone pays three coins. Four sales make twelve coins.",
          "Alle zahlen drei Münzen. Vier Verkäufe ergeben zwölf Münzen.",
          "Każdy płaci trzy monety. Cztery sprzedaże dają dwanaście monet.",
        ),
        T(
          "With steady sales, Finn can pay to mend his net and boat.",
          "Mit gutem Umsatz kann Finn Netz und Boot reparieren.",
          "Dzięki stałej sprzedaży Finn może naprawić sieć i łódź.",
        ),
      ],
      BusinessSalesGoalDiagram,
    ),
  ],
  toyIntro: T(
    "Help Finn sell fresh fish to hungry customers at the harbor!",
    "Hilf Finn dabei, frischen Fisch an hungrige Kundschaft am Hafen zu verkaufen!",
    "Pomóż Finnowi sprzedawać świeże ryby głodnym klientom w porcie!",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What must happen before fish in a crate bring Finn money?",
        "Was muss passieren, damit Fische in der Kiste Finn Geld bringen?",
        "Co musi się stać, aby ryby w skrzynce przyniosły Finnowi pieniądze?",
      ),
      options: [
        {
          text: T(
            "A customer must buy them",
            "Jemand aus der Kundschaft muss sie kaufen",
            "Klient musi je kupić",
          ),
          correct: true,
        },
        {
          text: T(
            "They must wait longer in the crate",
            "Sie müssen länger in der Kiste warten",
            "Muszą dłużej leżeć w skrzynce",
          ),
        },
        {
          text: T("They must be painted", "Sie müssen bemalt werden", "Muszą zostać pomalowane"),
        },
      ],
      hint: T(
        "Fish only bring coins when a customer takes them and pays.",
        "Fische bringen erst Münzen, wenn jemand sie nimmt und bezahlt.",
        "Ryby przynoszą monety dopiero, gdy ktoś je weźmie i zapłaci.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Finn sells five fish for three coins each. How many coins are his sales?",
        "Finn verkauft fünf Fische für je drei Münzen. Wie viele Münzen sind sein Umsatz?",
        "Finn sprzedaje pięć ryb po trzy monety. Ile monet wynosi jego przychód ze sprzedaży?",
      ),
      options: [
        { text: T("8 coins", "8 Münzen", "8 monet") },
        { text: T("10 coins", "10 Münzen", "10 monet") },
        { text: T("15 coins", "15 Münzen", "15 monet"), correct: true },
      ],
      hint: T(
        "Each fish brings three coins. Count by threes: three, six, nine, twelve, fifteen.",
        "Jeder Fisch bringt drei Münzen. Zähle in Dreierschritten: drei, sechs, neun, zwölf, fünfzehn.",
        "Każda ryba daje trzy monety. Licz trójkami: trzy, sześć, dziewięć, dwanaście, piętnaście.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Pip wants a fish and offers three coins. Drag the fish to Pip, then check.",
        "Pip will einen Fisch und bietet drei Münzen. Ziehe den Fisch zu Pip und prüfe.",
        "Pip chce rybę i oferuje trzy monety. Przeciągnij rybę do Pipa i sprawdź.",
      ),
      Widget,
      hint: T(
        "Drag the fish from Finn's crate over to Pip, then check again.",
        "Ziehe den Fisch aus Finns Kiste zu Pip und prüfe noch einmal.",
        "Przeciągnij rybę ze skrzynki Finna do Pipa i sprawdź jeszcze raz.",
      ),
    },
  ],
  askDad: T(
    "Papa, what makes someone decide to buy from one shop instead of another?",
    "Papa, warum entscheidet sich jemand, in einem bestimmten Laden einzukaufen und nicht in einem anderen?",
    "Tato, dlaczego ktoś decyduje się na zakupy w jednym sklepie, a omija inny?",
  ),
  realLife: {
    title: {
      en: "Weekly markets and local sales in India",
      de: "Wochenmärkte und Verkauf in Deutschland",
      pl: "Targowiska miejskie i sprzedaż w Polsce",
    },
    body: {
      en: "Across Indian towns and cities, weekly bazaars and vegetable mandis set up early in the morning. Farmers and vendors display fresh produce, spices, and snacks. Their daily sales depend on welcoming neighbourhood shoppers, negotiating fair prices, and building trusted repeat customers.",
      de: "In deutschen Städten finden auf Marktplätzen regelmäßige Wochenmärkte statt. Bauern, Bäcker und Käsereien bauen Stände auf. Ihr Umsatz hängt davon ab, freundliche Kundschaft zu gewinnen und gute Qualität anzubieten.",
      pl: "W polskich miastach i miasteczkach od rana tętnią życiem targowiska i bazary miejskie. Rolnicy, ogrodnicy i rzemieślnicy rozstawiają stoiska ze świeżymi warzywami, pieczywem i rybami. Ich dzienny przychód zależy od zaufania kupujących, dobrej jakości i uśmiechu dla stałych klientów.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Official statistical offices track monthly retail sales as a core indicator of economic strength and consumer demand.",
          de: "Statistische Ämter erfassen den monatlichen Einzelhandelsumsatz als zentralen Maßstab für Wirtschaftsleistung und Konsumnachfrage.",
          pl: "Główny Urząd Statystyczny (GUS) publikuje miesięczne dane o sprzedaży detalicznej jako kluczowy wskaźnik koniunktury i popytu konsumentów.",
        },
        source:
          "https://www.destatis.de/DE/Themen/Wirtschaft/Grosshandel-Einzelhandel/_inhalt.html",
      },
      {
        text: {
          en: "Economic ministries emphasize that consistent customer demand and sales volume are vital for small trade and craft businesses.",
          de: "Wirtschaftsministerien heben hervor, dass stetige Kundennachfrage und Umsätze das Fundament für mittelständische Betriebe bilden.",
          pl: "Ministerstwo Rozwoju i Technologii wskazuje, że popyt rynkowy i stała sprzedaż są niezbędne dla stabilności mikroprzedsiębiorstw i rzemiosła.",
        },
        source: "https://www.bmwk.de/Redaktion/DE/Dossier/mittelstand.html",
      },
      {
        text: {
          en: "National retail federations represent enterprises that link primary producers and manufacturers directly to retail shoppers.",
          de: "Handelsverbände vertreten Einzelhandelsunternehmen, die Erzeuger und Verbraucher auf Marktplätzen und in Geschäften verbinden.",
          pl: "Polska Izba Handlu reprezentuje przedsiębiorców handlowych, łączących lokalnych producentów i rolników z konsumentami.",
        },
        source: "https://einzelhandel.de/",
      },
      {
        text: {
          en: "Chambers of commerce provide guidance on customer service, pricing transparency, and building repeat business.",
          de: "Industrie- und Handelskammern bieten Leitfäden für Kundenorientierung, Preisauszeichnung und langfristige Kundenbindung an.",
          pl: "Krajowa Izba Gospodarcza podkreśla wagę przejrzystości cenowej, zaufania konsumentów i budowania lojalności klientów.",
        },
        source: "https://www.dihk.de/",
      },
      {
        text: {
          en: "Tax administrations require commercial sellers to record all individual sales transactions using certified cash registers or receipts.",
          de: "Die Finanzverwaltung verlangt von gewerblichen Verkäufern eine ordnungsgemäße Einzelaufzeichnung aller Verkaufsvorgänge über Kassensysteme.",
          pl: "Krajowa Administracja Skarbowa (KAS) wymaga ewidencjonowania każdej sprzedaży na rzecz konsumentów za pomocą kas fiskalnych.",
        },
        source: "https://www.bundesfinanzministerium.de/",
      },
    ],
    simplified: [
      {
        en: "In the lesson, every passing customer buys the same fish for a fixed coin price. Real shops manage changing footfall, discounts, and inventory turnover.",
        de: "In der Lektion kauft jeder Kunde den gleichen Fisch zum Festpreis. Echte Geschäfte planen mit schwankendem Kundenandrang und unterschiedlichen Produkten.",
        pl: "W lekcji każdy klient kupuje tę samą rybę za stałą cenę w monetach. W rzeczywistości sklepy dopasowują asortyment i ceny do popytu.",
      },
      {
        en: "Direct coin exchanges introduce the concept of revenue; modern commerce also involves digital payments, cards, and invoices.",
        de: "Der direkte Münztausch veranschaulicht den Umsatz; modernes Wirtschaften nutzt zusätzlich Kartenzahlungen und Überweisungen.",
        pl: "Bezpośrednia wymiana monet na rybę tłumaczy pojęcie przychodu; we współczesnym handlu stosuje się też karty i płatności mobilne (np. BLIK).",
      },
    ],
  },
};
