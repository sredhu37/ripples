import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  AbacusDiagram,
  AdaDiagram,
  FourSwitchesDiagram,
  GearsDiagram,
  LightSwitchDiagram,
  ModernChipDiagram,
  ZuseDiagram,
} from "./computers.diagrams";
import { ComputersToy } from "./computers.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <ComputersToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <ComputersToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "computers",
  takeaway: T(
    "A computer is made of tiny switches. Each one is on or off, and together they make numbers, pictures and music.",
    "Ein Computer besteht aus winzigen Schaltern. Jeder ist an oder aus, und zusammen machen sie Zahlen, Bilder und Musik.",
    "Komputer składa się z malutkich przełączników. Każdy jest włączony albo wyłączony, a razem tworzą liczby, obrazy i muzykę.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Bea sells bread all day. Counting lots of coins takes a long time.",
          "Bea verkauft den ganzen Tag Brot. Viele Münzen zu zählen dauert lange.",
          "Bea przez cały dzień sprzedaje chleb. Liczenie wielu monet trwa długo.",
        ),
        T(
          "Long ago, people made a counting frame with beads. It is called an *abacus*.",
          "Vor langer Zeit bauten Menschen einen Rechenrahmen mit Perlen. Er heißt *Abakus*.",
          "Dawno temu ludzie zrobili ramę z koralikami do liczenia. Nazywa się *liczydło*.",
        ),
        T(
          "Slide a bead, and the number changes. The beads remember it for you.",
          "Schiebst du eine Perle, ändert sich die Zahl. Die Perlen merken sie sich für dich.",
          "Przesuwasz koralik, a liczba się zmienia. Koraliki zapamiętują ją za ciebie.",
        ),
      ],
      AbacusDiagram,
    ),
    animatedBeat(
      [
        T(
          "Later, inventors built counting machines with gears and a handle.",
          "Später bauten Erfinder Rechenmaschinen mit Zahnrädern und einer Kurbel.",
          "Później wynalazcy zbudowali maszyny liczące z kołami zębatymi i korbką.",
        ),
        T(
          "Turn the handle, and the gears move the numbers.",
          "Du drehst die Kurbel, und die Zahnräder bewegen die Zahlen.",
          "Kręcisz korbką, a koła zębate przesuwają liczby.",
        ),
        T(
          "But each machine could only do simple sums. It could do nothing else.",
          "Aber jede Maschine konnte nur einfache Rechnungen. Etwas anderes konnte sie nicht.",
          "Ale każda maszyna umiała tylko proste działania. Nic innego jej nie wychodziło.",
        ),
      ],
      GearsDiagram,
    ),
    animatedBeat(
      [
        T(
          "In 1843, Ada Lovelace wrote about a big machine that Charles Babbage planned.",
          "1843 schrieb Ada Lovelace über eine große Maschine, die Charles Babbage plante.",
          "W 1843 roku Ada Lovelace napisała o wielkiej maszynie, którą zaplanował Charles Babbage.",
        ),
        T(
          "Cards with holes could tell the machine what to do.",
          "Karten mit Löchern konnten der Maschine sagen, was sie tun soll.",
          "Karty z dziurkami mogły mówić maszynie, co ma robić.",
        ),
        T(
          "Ada wrote clear steps for the machine, like a recipe.",
          "Ada schrieb der Maschine klare Schritte auf, wie bei einem Rezept.",
          "Ada zapisała maszynie jasne kroki, jak w przepisie.",
        ),
        T(
          "Clear steps like that are called an *algorithm*.",
          "Klare Schritte wie diese heißen *Algorithmus*.",
          "Takie jasne kroki nazywają się *algorytm*.",
        ),
        T(
          "Many people call Ada the first computer programmer.",
          "Viele nennen Ada die erste Computer-Programmiererin.",
          "Wiele osób nazywa Adę pierwszą programistką komputerów.",
        ),
      ],
      AdaDiagram,
    ),
    animatedBeat(
      [
        T(
          "In 1941, Konrad Zuse finished the Z3 in Berlin.",
          "1941 wurde Konrad Zuse in Berlin mit der Z3 fertig.",
          "W 1941 roku Konrad Zuse skończył w Berlinie maszynę Z3.",
        ),
        T(
          "Inside, telephone switches clicked on and off, on and off.",
          "Innen klickten Telefonschalter an und aus, an und aus.",
          "W środku przełączniki telefoniczne klikały: włącz, wyłącz, włącz, wyłącz.",
        ),
        T(
          "You could give it new steps each time.",
          "Man konnte ihr jedes Mal neue Schritte geben.",
          "Można było za każdym razem dać jej nowe kroki.",
        ),
        T(
          "It was the first working *computer* that you could program.",
          "Sie war der erste funktionierende *Computer*, den man programmieren konnte.",
          "To był pierwszy działający *komputer*, który można było programować.",
        ),
      ],
      ZuseDiagram,
    ),
    animatedBeat(
      [
        T(
          "Think of a light switch. It is either on or off.",
          "Denk an einen Lichtschalter. Er ist entweder an oder aus.",
          "Pomyśl o włączniku światła. Jest włączony albo wyłączony.",
        ),
        T(
          "Let on be 1 and off be 0.",
          "An heißt 1 und aus heißt 0.",
          "Włączony niech znaczy 1, a wyłączony 0.",
        ),
        T(
          "Counting with only 0 and 1 is called *binary*.",
          "Zählen nur mit 0 und 1 nennt man *binär*.",
          "Takie liczenie tylko zerami i jedynkami nazywa się *binarne*.",
        ),
      ],
      LightSwitchDiagram,
    ),
    animatedBeat(
      [
        T(
          "Put four switches in a row. Give them the values 8, 4, 2 and 1.",
          "Stell vier Schalter in eine Reihe. Gib ihnen die Werte 8, 4, 2 und 1.",
          "Ustaw cztery przełączniki w rzędzie. Daj im wartości 8, 4, 2 i 1.",
        ),
        T(
          "Only the switches that are on count.",
          "Nur die Schalter, die an sind, zählen.",
          "Liczą się tylko włączone przełączniki.",
        ),
        T(
          "The 4 and the 1 are on. 4 plus 1 makes 5.",
          "Die 4 und die 1 sind an. 4 plus 1 ergibt 5.",
          "Włączone są 4 i 1. 4 plus 1 to 5.",
        ),
      ],
      FourSwitchesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Inside a phone is a chip full of tiny switches.",
          "In einem Handy steckt ein Chip voller winziger Schalter.",
          "W telefonie jest chip pełen malutkich przełączników.",
        ),
        T(
          "They are called *transistors*. Modern chips hold tens of billions of them.",
          "Sie heißen *Transistoren*. Moderne Chips enthalten zig Milliarden davon.",
          "Nazywają się *tranzystory*. Nowoczesne chipy mają ich dziesiątki miliardów.",
        ),
        T(
          "Each one is on or off, 1 or 0, very fast.",
          "Jeder ist an oder aus, 1 oder 0, und das sehr schnell.",
          "Każdy jest włączony albo wyłączony, 1 albo 0, i to bardzo szybko.",
        ),
        T(
          "Together they make pictures, music and games.",
          "Zusammen machen sie Bilder, Musik und Spiele.",
          "Razem tworzą obrazy, muzykę i gry.",
        ),
        T(
          "A computer does not think like you. It flips switches, very fast.",
          "Ein Computer denkt nicht wie du. Er schaltet Schalter um, sehr schnell.",
          "Komputer nie myśli jak ty. Bardzo szybko przestawia przełączniki.",
        ),
      ],
      ModernChipDiagram,
    ),
  ],
  toyIntro: T(
    "Bea needs five loaves. Flip the switches until you have exactly five.",
    "Bea braucht fünf Brote. Schalte, bis es genau fünf sind.",
    "Bea potrzebuje pięciu bochenków. Przestawiaj przełączniki, aż będzie dokładnie pięć.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What is counting with only zero and one called?",
        "Wie heißt Zählen mit nur null und eins?",
        "Jak nazywa się liczenie tylko zerem i jedynką?",
      ),
      options: [
        {
          text: T(
            "An abacus, a frame with beads",
            "Ein Abakus, ein Rahmen mit Perlen",
            "Liczydło, rama z koralikami",
          ),
        },
        {
          text: T(
            "Binary, like a switch that is on or off",
            "Binär, wie ein Schalter, der an oder aus ist",
            "Binarne, jak przełącznik włączony albo wyłączony",
          ),
          correct: true,
        },
        {
          text: T(
            "An algorithm, steps like a recipe",
            "Ein Algorithmus, Schritte wie im Rezept",
            "Algorytm, kroki jak w przepisie",
          ),
        },
      ],
      hint: T(
        "An abacus has beads, and an algorithm is a list of steps. Counting with only zero and one, like a switch, is binary.",
        "Ein Abakus hat Perlen, und ein Algorithmus ist eine Liste von Schritten. Zählen mit nur null und eins, wie bei einem Schalter, heißt binär.",
        "Liczydło ma koraliki, a algorytm to lista kroków. Liczenie tylko zerem i jedynką, jak przy przełączniku, nazywa się binarne.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What did Ada Lovelace write for Babbage's machine?",
        "Was schrieb Ada Lovelace für Babbages Maschine?",
        "Co napisała Ada Lovelace dla maszyny Babbage'a?",
      ),
      options: [
        {
          text: T(
            "A new abacus with more beads",
            "Einen neuen Abakus mit mehr Perlen",
            "Nowe liczydło z większą liczbą koralików",
          ),
        },
        {
          text: T(
            "A song for the machine to sing",
            "Ein Lied, das die Maschine singt",
            "Piosenkę, którą maszyna ma śpiewać",
          ),
        },
        {
          text: T(
            "Clear steps for the machine to follow",
            "Klare Schritte, denen die Maschine folgt",
            "Jasne kroki, które maszyna ma wykonać",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Ada wrote clear steps for the machine, like a recipe. Steps like that are called an algorithm.",
        "Ada schrieb der Maschine klare Schritte auf, wie bei einem Rezept. Solche Schritte heißen Algorithmus.",
        "Ada zapisała maszynie jasne kroki, jak w przepisie. Takie kroki nazywają się algorytm.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Bea needs ten loaves. Flip the switches to make ten, then press Check.",
        "Bea braucht zehn Brote. Schalte so, dass es zehn sind, und tippe auf Prüfen.",
        "Bea potrzebuje dziesięciu bochenków. Ustaw dziesięć i naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Ten is 8 plus 2. Switch on the 8 and the 2, and keep the 4 and the 1 off.",
        "Zehn ist 8 plus 2. Schalte die 8 und die 2 an, und lass die 4 und die 1 aus.",
        "Dziesięć to 8 plus 2. Włącz 8 i 2, a 4 i 1 zostaw wyłączone.",
      ),
    },
  ],
  askDad: T(
    "Papa, how can tiny silicon chips inside our phones remember our favorite songs and family photos?",
    "Papa, wie können winzige Siliziumchips in unseren Handys unsere Lieblingslieder und Fotos speichern?",
    "Tato, jak małe chipy krzemowe w telefonie mieszczą nasze ulubione piosenki i rodzinne zdjęcia?",
  ),
  realLife: {
    title: {
      en: "Konrad Zuse and the Z3 in Berlin",
      de: "Konrad Zuse und die Z3 in Berlin",
      pl: "Polscy kryptolodzy i pierwsze polskie komputery",
    },
    body: {
      en: "In the Deutsches Technikmuseum in Berlin, visitors can see a working replica of Konrad Zuse's Z3 computer. Instead of silent microchips, this pioneering machine clicked loudly as thousands of telephone switches flipped back and forth to calculate numbers, demonstrating the mechanical origins of modern software.",
      de: "Im Deutschen Technikmuseum in Berlin können Besucher einen Nachbau von Konrad Zuses Z3 bestaunen. Statt lautloser Siliziumchips klackten bei dieser Pionier-Maschine tausende Telefonschalter lautstark hin und her, um Zahlen zu berechnen und die Anfänge moderner Software zu begründen.",
      pl: "Zanim powstały pierwsze mikroprocesory, polscy matematycy Marian Rejewski, Jerzy Różycki i Henryk Zygalski w 1932 roku złamali kod niemieckiej maszyny szyfrującej Enigma za pomocą matematyki i bomb kryptologicznych. W powojennej Polsce w 1958 roku w Warszawie zbudowano pierwszy polski komputer cyfrowy XYZ, a w zakładach Elwro we Wrocławiu seryjnie wytwarzano słynne komputery Odra.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Ada Lovelace published the first algorithm designed to be carried out by Charles Babbage's Analytical Engine in 1843.",
          de: "Ada Lovelace veröffentlichte 1843 den ersten Algorithmus für Charles Babbages mechanische Rechenmaschine.",
          pl: "Ada Lovelace opublikowała w 1843 roku pierwszy algorytm przeznaczony dla maszyny analitycznej Charlesa Babbage'a.",
        },
        source: "https://www.bodleian.ox.ac.uk/about/media/ada-lovelace",
      },
      {
        text: {
          en: "Konrad Zuse completed the Z3 in Berlin in May 1941, the world's first working programmable electromechanical digital computer.",
          de: "Konrad Zuse vollendete im Mai 1941 in Berlin die Z3, den weltweit ersten programmierbaren elektromechanischen Rechner.",
          pl: "Konrad Zuse ukończył w Berlinie w maju 1941 roku maszynę Z3, pierwszy działający programowalny komputer cyfrowy.",
        },
        source: "https://technikmuseum.berlin/en/exhibitions/permanent-exhibitions/the-network/",
      },
      {
        text: {
          en: "The invention of the point-contact transistor at Bell Labs in 1947 revolutionized computing by replacing vacuum tubes.",
          de: "Die Erfindung des Transistors in den Bell Labs 1947 revolutionierte die Computertechnik und ersetzte die Vakuumröhren.",
          pl: "Wynalezienie tranzystora w Bell Labs w 1947 roku zrewolucjonizowało informatykę, zastępując zawodne lampy próżniowe.",
        },
        source: "https://www.britannica.com/technology/transistor",
      },
      {
        text: {
          en: "Modern microprocessors contain tens of billions of microscopic transistors fabricated on small silicon dies.",
          de: "Moderne Mikroprozessoren enthalten zig Milliarden mikroskopischer Transistoren auf kleinen Silizium-Plättchen.",
          pl: "Nowoczesne mikroprocesory mieszczą dziesiątki miliardów mikroskopijnych tranzystorów wytrawionych na płytkach krzemowych.",
        },
        source: "https://www.computerhistory.org/siliconengine/semiconductor-technology-timeline/",
      },
      {
        text: {
          en: "Binary logic in computing is based on Boolean algebra, developed by English mathematician George Boole in 1847.",
          de: "Die binäre Logik basiert auf der Booleschen Algebra, die George Boole 1847 begründete.",
          pl: "Polscy matematycy Marian Rejewski, Jerzy Różycki i Henryk Zygalski złamali kod maszyny Enigma w 1932 r., tworząc podwaliny kryptologii matematycznej.",
        },
        source: "https://dzieje.pl/aktualnosci/90-lat-temu-polscy-kryptolodzy-zlamali-szyfr-enigmy",
      },
    ],
    simplified: [
      {
        en: "We explain computation through simple electronic light switches that are either off (0) or on (1).",
        de: "Wir erklären das Rechnen anhand einfacher Lichtschalter, die entweder aus (0) oder ein (1) sind.",
        pl: "Wyjaśniamy obliczenia komputerowe poprzez proste przełączniki światła, które są wyłączone (0) lub włączone (1).",
      },
      {
        en: "We celebrate Ada Lovelace and Konrad Zuse as historical pioneers of software and hardware.",
        de: "Wir würdigen Ada Lovelace und Konrad Zuse als Pioniere von Software und Hardware.",
        pl: "Przedstawiamy Adę Lovelace i Konrada Zusego jako historycznych pionierów oprogramowania i sprzętu.",
      },
      {
        en: "We show how combinations of binary bits form numbers, text letters, and screen pixels.",
        de: "Wir zeigen, wie Kombinationen aus Bits Zahlen, Buchstaben und Bildpunkte auf Bildschirmen erzeugen.",
        pl: "Pokazujemy, jak kombinacje bitów tworzą liczby, litery tekstu i piksele na ekranach.",
      },
    ],
  },
};
