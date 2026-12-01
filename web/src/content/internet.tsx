import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  CablesDiagram,
  PacketsDiagram,
  RoutersDiagram,
  SeparateRoomsDiagram,
  WebDiagram,
} from "./internet.diagrams";
import { InternetToy } from "./internet.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <InternetToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <InternetToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "internet",
  takeaway: T(
    "Anjali's picture travels as packets and returns in the right order.",
    "Lenas Bild reist als Pakete und kommt in der richtigen Reihenfolge an.",
    "Obrazek Mai podróżuje jako pakiety i wraca we właściwej kolejności.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Meet Anjali. She drew a sunny picture for Arjun.",
          "Das ist Lena. Sie malte ein sonniges Bild für Jonas.",
          "To Maja. Narysowała słoneczny obrazek dla Jana.",
        ),
        T(
          "Their computers are in separate rooms.",
          "Ihre Computer stehen in getrennten Zimmern.",
          "Ich komputery stoją w osobnych pokojach.",
        ),
        T(
          "A tape in the post would take days.",
          "Ein Band mit der Post würde Tage brauchen.",
          "Taśma wysłana pocztą szłaby wiele dni.",
        ),
      ],
      SeparateRoomsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Anjali's picture is too big for one tiny trip.",
          "Lenas Bild ist zu groß für eine winzige Reise.",
          "Obrazek Mai jest za duży na jedną małą podróż.",
        ),
        T(
          "Her computer cuts it into small pieces.",
          "Ihr Computer teilt es in kleine Stücke.",
          "Jej komputer dzieli go na małe części.",
        ),
        T("Each piece is a *packet*.", "Jedes Stück ist ein *Paket*.", "Każda część to *pakiet*."),
        T(
          "This clever trip is called *packet switching*.",
          "Diese kluge Reise heißt *Paketvermittlung*.",
          "Taka sprytna podróż to *komutacja pakietów*.",
        ),
      ],
      PacketsDiagram,
    ),
    animatedBeat(
      [
        T(
          "A *router* chooses where each packet goes next.",
          "Ein *Router* wählt den nächsten Weg für jedes Paket.",
          "*Router* wybiera kolejną drogę dla każdego pakietu.",
        ),
        T(
          "The three packets can use three paths.",
          "Die drei Pakete können drei Wege nutzen.",
          "Trzy pakiety mogą użyć trzech dróg.",
        ),
        T(
          "One path can stop working.",
          "Ein Weg kann einmal ausfallen.",
          "Jedna droga może przestać działać.",
        ),
        T(
          "The other paths still bring every piece home.",
          "Die anderen Wege bringen trotzdem alle Stücke ans Ziel.",
          "Inne drogi nadal dostarczają wszystkie części na miejsce.",
        ),
      ],
      RoutersDiagram,
    ),
    animatedBeat(
      [
        T(
          "In 1989, Tim Berners-Lee made the web at CERN.",
          "1989 schuf Tim Berners-Lee das Web am CERN.",
          "W 1989 roku Tim Berners-Lee stworzył WWW w CERN.",
        ),
        T(
          "The *World Wide Web* links pages on that internet.",
          "Das *World Wide Web* verknüpft Seiten im Internet.",
          "*World Wide Web* łączy strony w internecie.",
        ),
        T(
          "A *browser* opens those linked pages.",
          "Ein *Browser* öffnet diese verknüpften Seiten.",
          "*Przeglądarka* otwiera te połączone strony.",
        ),
        T(
          "The internet moves packets between computers.",
          "Das Internet bewegt Pakete zwischen Computern.",
          "Internet przenosi pakiety między komputerami.",
        ),
      ],
      WebDiagram,
    ),
    animatedBeat(
      [
        T(
          "Anjali sends her picture toward Arjun.",
          "Lena schickt ihr Bild zu Jonas.",
          "Maja wysyła swój obrazek do Jana.",
        ),
        T(
          "*Optical fiber* carries light through thin glass.",
          "*Glasfaser* trägt Licht durch dünnes Glas.",
          "*Światłowód* prowadzi światło przez cienkie szkło.",
        ),
        T(
          "Some cables lie below the ocean.",
          "Manche Kabel liegen unter dem Ozean.",
          "Niektóre kable leżą pod oceanem.",
        ),
        T(
          "Arjun's computer puts the picture together again.",
          "Jonas' Computer setzt das Bild wieder zusammen.",
          "Komputer Jana składa obrazek z powrotem.",
        ),
      ],
      CablesDiagram,
    ),
  ],
  toyIntro: T(
    "Send three packets along different routes and rebuild Anjali's picture.",
    "Schicke drei Pakete über verschiedene Wege und baue Lenas Bild wieder zusammen.",
    "Wyślij trzy pakiety różnymi drogami i złóż obrazek Mai.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why does a computer split one picture into packets?",
        "Warum teilt ein Computer ein Bild in Pakete?",
        "Dlaczego komputer dzieli obrazek na pakiety?",
      ),
      options: [
        {
          text: T(
            "So small pieces can travel and rejoin",
            "Damit kleine Stücke reisen und wieder zusammenkommen",
            "Aby małe części mogły podróżować i wrócić razem",
          ),
          correct: true,
        },
        {
          text: T(
            "So the picture becomes a paper letter",
            "Damit das Bild ein Papierbrief wird",
            "Aby obrazek stał się papierowym listem",
          ),
        },
        {
          text: T(
            "So every computer loses the picture",
            "Damit jeder Computer das Bild verliert",
            "Aby każdy komputer zgubił obrazek",
          ),
        },
      ],
      hint: T(
        "Small numbered pieces can travel separately, then return in order.",
        "Kleine nummerierte Stücke reisen getrennt und kommen geordnet zurück.",
        "Małe ponumerowane części podróżują osobno i wracają po kolei.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What does a router do with a packet?",
        "Was macht ein Router mit einem Paket?",
        "Co router robi z pakietem?",
      ),
      options: [
        {
          text: T(
            "It paints the packet a new color",
            "Er malt das Paket in einer neuen Farbe an",
            "Maluję pakiet na nowy kolor",
          ),
        },
        {
          text: T(
            "It chooses the next path",
            "Er wählt den nächsten Weg",
            "Wybiera następną drogę",
          ),
          correct: true,
        },
        {
          text: T(
            "It turns the packet into a coin",
            "Er verwandelt das Paket in eine Münze",
            "Zamienia pakiet w monetę",
          ),
        },
      ],
      hint: T(
        "A router helps a packet continue on its journey.",
        "Ein Router hilft einem Paket auf seiner Reise weiter.",
        "Router pomaga pakietowi ruszyć dalej w drogę.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Choose the first packet, then check your answer.",
        "Wähle das erste Paket und prüfe deine Antwort.",
        "Wybierz pierwszy pakiet, a potem sprawdź odpowiedź.",
      ),
      Widget,
      hint: T(
        "The numbers show the order. Start with packet 1.",
        "Die Zahlen zeigen die Reihenfolge. Beginne mit Paket 1.",
        "Numery pokazują kolejność. Zacznij od pakietu 1.",
      ),
    },
  ],
  askDad: T(
    "Papa, which picture or message would you send to someone far away?",
    "Papa, welches Bild oder welche Nachricht würdest du weit weg schicken?",
    "Tato, jaki obrazek lub wiadomość wysłałbyś komuś daleko?",
  ),
  realLife: {
    title: T(
      "Real life: many networks meet",
      "Echte Welt: Viele Netze treffen sich",
      "Prawdziwy świat: wiele sieci się spotyka",
    ),
    body: T(
      "In Frankfurt, DE-CIX is a place where separate internet networks exchange data. A photo can pass through several networks before it appears on another screen.",
      "In Frankfurt ist DE-CIX ein Ort, an dem getrennte Internetnetze Daten austauschen. Ein Foto kann durch mehrere Netze reisen, bevor es auf einem anderen Bildschirm erscheint.",
      "We Frankfurcie DE-CIX to miejsce, gdzie różne sieci internetowe wymieniają dane. Zdjęcie może przejść przez kilka sieci, zanim pojawi się na drugim ekranie.",
    ),
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Paul Baran and Donald Davies independently pioneered the concept of packet switching in the early 1960s.",
          de: "Paul Baran und Donald Davies entwickelten unabhängig voneinander die Paketvermittlung in den frühen 1960er-Jahren.",
          pl: "Paul Baran i Donald Davies niezależnie od siebie stworzyli koncepcję komutacji pakietów na początku lat sześćdziesiątych XX wieku.",
        },
        source: "https://www.britannica.com/technology/packet-switching",
      },
      {
        text: {
          en: "The ARPANET made its first successful host-to-host transmission between UCLA and Stanford on 29 October 1969.",
          de: "Das ARPANET übertrug am 29. Oktober 1969 die erste erfolgreiche Verbindung zwischen der UCLA und Stanford.",
          pl: "Sieć ARPANET przeprowadziła pierwszą udaną transmisję między uniwersytetami UCLA i Stanford 29 października 1969 roku.",
        },
        source: "https://www.history.com/this-day-in-history/first-computer-to-computer-link",
      },
      {
        text: {
          en: "Tim Berners-Lee submitted his proposal for an information management system at CERN in March 1989, creating the World Wide Web.",
          de: "Tim Berners-Lee reichte im März 1989 am CERN seinen Vorschlag für das World Wide Web ein.",
          pl: "Tim Berners-Lee przedstawił w instytucie CERN w marcu 1989 roku projekt systemu zarządzania informacją, dając początek World Wide Web.",
        },
        source: "https://home.cern/science/computing/birth-web",
      },
      {
        text: {
          en: "Over 500 undersea fiber-optic cable systems span hundreds of thousands of miles along the global ocean floor.",
          de: "Über 500 Untersee-Glasfaserkabel durchziehen mit Hunderttausenden Kilometern Länge die Ozeane der Welt.",
          pl: "Ponad 500 podmorskich kabli światłowodowych o długości setek tysięcy kilometrów spoczywa na dnie oceanów.",
        },
        source: "https://www.submarinecablemap.com/",
      },
      {
        text: {
          en: "DE-CIX in Frankfurt reached a record data peak throughput of more than 16 terabits per second in 2023.",
          de: "Der DE-CIX in Frankfurt erreichte 2023 einen neuen Spitzenwert von über 16 Terabit Daten pro Sekunde.",
          pl: "17 sierpnia 1991 roku z Wydziału Fizyki UW wysłano pierwszy w Polsce e-mail do Kopenhagi, inaugurując polskie połączenie z internetem.",
        },
        source: "https://nask.pl/pl/o-nask/historia-nask/3257,Historia-NASK.html",
      },
    ],
    simplified: [
      {
        en: "We explain packet switching by cutting one picture into numbered pieces that can travel separately.",
        de: "Wir erklären die Paketvermittlung, indem wir ein Bild in nummerierte Stücke teilen, die getrennt reisen können.",
        pl: "Tłumaczymy komutację pakietów, dzieląc obrazek na ponumerowane części, które mogą podróżować osobno.",
      },
      {
        en: "We show a broken path so a child can see why more than one route helps.",
        de: "Wir zeigen einen kaputten Weg, damit ein Kind sieht, warum mehrere Routen helfen.",
        pl: "Pokazujemy zepsutą drogę, aby dziecko zobaczyło, dlaczego pomaga więcej niż jedna trasa.",
      },
      {
        en: "We show a glowing cable instead of the detailed equipment inside a real cable.",
        de: "Wir zeigen ein leuchtendes Kabel statt der genauen Technik im echten Kabel.",
        pl: "Pokazujemy świecący kabel zamiast dokładnej techniki wewnątrz prawdziwego kabla.",
      },
    ],
  },
};
