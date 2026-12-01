import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  DeskDiagram,
  KnowledgeDiagram,
  MissDiagram,
  PlanDiagram,
  ShortageDiagram,
  TwoWaysDiagram,
} from "./communism.diagrams";
import { CommunismToy } from "./communism.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <CommunismToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <CommunismToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "communism",
  takeaway: T(
    "In communism, one desk plans what everyone gets. A desk far away can miss what each village really needs.",
    "Im Kommunismus plant ein Schreibtisch, was alle bekommen. Ein weit entfernter Schreibtisch kann übersehen, was jedes Dorf wirklich braucht.",
    "W komunizmie jedno biurko planuje, co dostaje każdy. Biurko daleko stąd może nie zauważyć, czego naprawdę potrzebuje każda wioska.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Imagine one big desk in the town hall. Mayor Moss sits there.",
          "Stell dir einen großen Schreibtisch im Rathaus vor. Bürgermeister Moss sitzt dort.",
          "Wyobraź sobie wielkie biurko w ratuszu. Siedzi przy nim burmistrz Moss.",
        ),
        T(
          "Every shop and workshop belongs to the town. Nobody has a shop of their own.",
          "Jeder Laden und jede Werkstatt gehört der Stadt. Niemand hat einen eigenen Laden.",
          "Każdy sklep i każdy warsztat należy do miasta. Nikt nie ma własnego sklepu.",
        ),
        T(
          "Moss decides what each shop makes and who gets it.",
          "Moss entscheidet, was jeder Laden herstellt und wer es bekommt.",
          "Moss decyduje, co robi każdy sklep i kto to dostaje.",
        ),
        T(
          "When the state owns the shops and one desk plans everything, it is called *communism*.",
          "Wenn der Staat die Läden besitzt und ein Schreibtisch alles plant, heißt das *Kommunismus*.",
          "Gdy państwo ma sklepy, a jedno biurko wszystko planuje, nazywamy to *komunizmem*.",
        ),
      ],
      DeskDiagram,
    ),
    animatedBeat(
      [
        T(
          "One cold day, Moss has eight new coats to give out.",
          "An einem kalten Tag hat Moss acht neue Mäntel zu verteilen.",
          "W zimny dzień Moss ma do rozdania osiem nowych płaszczy.",
        ),
        T(
          "Two villages need coats: Hill Village and Harbor Village.",
          "Zwei Dörfer brauchen Mäntel: das Bergdorf und das Hafendorf.",
          "Dwie wioski potrzebują płaszczy: wioska w górach i wioska w porcie.",
        ),
        T(
          "Moss splits them equally. Four coats go to each village.",
          "Moss teilt sie gleich auf. Jedes Dorf bekommt vier Mäntel.",
          "Moss dzieli je po równo. Każda wioska dostaje cztery płaszcze.",
        ),
        T(
          "That is a *central plan*: one desk decides for everyone.",
          "Das ist ein *zentraler Plan*: Ein Schreibtisch entscheidet für alle.",
          "To jest *centralny plan*: jedno biurko decyduje za wszystkich.",
        ),
      ],
      PlanDiagram,
    ),
    animatedBeat(
      [
        T(
          "Hill Village is snowy. Six people there need a coat.",
          "Im Bergdorf liegt Schnee. Sechs Leute dort brauchen einen Mantel.",
          "W wiosce w górach leży śnieg. Sześć osób potrzebuje płaszcza.",
        ),
        T(
          "Only four coats arrive. Two people stay cold.",
          "Es kommen nur vier Mäntel an. Zwei Leute frieren.",
          "Przychodzą tylko cztery płaszcze. Dwie osoby marzną.",
        ),
        T(
          "Harbor Village is warm. Only two people need a coat.",
          "Das Hafendorf ist warm. Nur zwei Leute brauchen einen Mantel.",
          "W wiosce w porcie jest ciepło. Tylko dwie osoby potrzebują płaszcza.",
        ),
        T(
          "Two coats are left over. Nobody wants them.",
          "Zwei Mäntel bleiben übrig. Niemand will sie.",
          "Zostają dwa płaszcze. Nikt ich nie chce.",
        ),
      ],
      MissDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Moss was not unkind. Moss just could not see the villages.",
          "Moss war nicht gemein. Moss konnte die Dörfer nur nicht sehen.",
          "Moss nie był złośliwy. Po prostu nie widział tych wiosek.",
        ),
        T(
          "Pim and Pip know their own village best. They know who needs a coat.",
          "Pim und Pip kennen ihr Dorf am besten. Sie wissen, wer einen Mantel braucht.",
          "Pim i Pip najlepiej znają swoją wioskę. Wiedzą, kto potrzebuje płaszcza.",
        ),
        T(
          "What people know about their own place is called *local knowledge*.",
          "Was Menschen über ihren eigenen Ort wissen, heißt *Wissen vor Ort*.",
          "To, co ludzie wiedzą o swoim miejscu, nazywamy *wiedzą z miejsca*.",
        ),
        T(
          "One desk far away cannot learn all of it.",
          "Ein Schreibtisch weit weg kann nicht alles davon erfahren.",
          "Jedno biurko daleko stąd nie może poznać tego wszystkiego.",
        ),
      ],
      KnowledgeDiagram,
    ),
    animatedBeat(
      [
        T(
          "Plans can miss in many shops. Then a shelf can be empty.",
          "Pläne können in vielen Läden danebenliegen. Dann ist ein Regal vielleicht leer.",
          "Plany mogą chybiać w wielu sklepach. Wtedy półka bywa pusta.",
        ),
        T(
          "People line up and wait for bread.",
          "Die Leute stellen sich an und warten auf Brot.",
          "Ludzie stoją w kolejce po chleb.",
        ),
        T(
          "When people want more than there is, it is called a *shortage*.",
          "Wenn Leute mehr wollen, als es gibt, nennt man das einen *Mangel*.",
          "Gdy ludzie chcą więcej, niż jest, nazywamy to *niedoborem*.",
        ),
      ],
      ShortageDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "A town can plan everything from one desk, like Moss did.",
          "Eine Stadt kann alles von einem Schreibtisch aus planen, wie Moss.",
          "Miasto może planować wszystko z jednego biurka, jak Moss.",
        ),
        T(
          "Other places let shops and buyers decide, using prices.",
          "Andere Orte lassen Läden und Kunden entscheiden, mit Preisen.",
          "W innych miejscach sklepy i kupujący decydują, a pomagają im ceny.",
        ),
        T(
          "Every town wants people to have what they need. The hard part is knowing what that is.",
          "Jede Stadt will, dass die Leute bekommen, was sie brauchen. Schwer ist, das zu wissen.",
          "Każde miasto chce, by ludzie mieli, czego potrzebują. Trudno jest to wiedzieć.",
        ),
      ],
      TwoWaysDiagram,
    ),
  ],
  toyIntro: T(
    "You are the town desk now. Send eight coats to two villages, then ask what they really need.",
    "Du bist jetzt der Schreibtisch der Stadt. Schick acht Mäntel an zwei Dörfer und frag dann, was sie wirklich brauchen.",
    "Teraz ty jesteś biurkiem miasta. Wyślij osiem płaszczy do dwóch wiosek, a potem zapytaj, czego naprawdę potrzebują.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What happens in communism?",
        "Was passiert im Kommunismus?",
        "Co dzieje się w komunizmie?",
      ),
      options: [
        {
          text: T(
            "Everyone opens a shop of their own",
            "Jeder eröffnet einen eigenen Laden",
            "Każdy otwiera własny sklep",
          ),
        },
        {
          text: T(
            "The state owns the shops and one desk plans",
            "Der Staat besitzt die Läden und ein Schreibtisch plant",
            "Państwo ma sklepy, a jedno biurko planuje",
          ),
          correct: true,
        },
        {
          text: T(
            "Nobody makes anything at all",
            "Niemand stellt irgendetwas her",
            "Nikt niczego nie robi",
          ),
        },
      ],
      hint: T(
        "In communism the state owns the shops, and one desk plans what is made and shared.",
        "Im Kommunismus besitzt der Staat die Läden, und ein Schreibtisch plant, was hergestellt und verteilt wird.",
        "W komunizmie państwo ma sklepy, a jedno biurko planuje, co się robi i rozdziela.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why did Hill Village stay cold?",
        "Warum blieb das Bergdorf kalt?",
        "Dlaczego w wiosce w górach było zimno?",
      ),
      options: [
        {
          text: T(
            "The desk did not know how many coats they needed",
            "Der Schreibtisch wusste nicht, wie viele Mäntel sie brauchten",
            "Biurko nie wiedziało, ilu płaszczy potrzebują",
          ),
          correct: true,
        },
        {
          text: T(
            "The coats were too small for everyone",
            "Die Mäntel waren für alle zu klein",
            "Płaszcze były dla wszystkich za małe",
          ),
        },
        {
          text: T(
            "Coats cannot keep anybody warm",
            "Mäntel können niemanden wärmen",
            "Płaszcze nikogo nie ogrzewają",
          ),
        },
      ],
      hint: T(
        "Moss sent four coats to each village, but Hill Village needed six. A far desk missed that local knowledge.",
        "Moss schickte jedem Dorf vier Mäntel, aber das Bergdorf brauchte sechs. Der ferne Schreibtisch kannte das Wissen vor Ort nicht.",
        "Moss wysłał każdej wiosce po cztery płaszcze, a wioska w górach potrzebowała sześciu. Dalekie biurko nie znało wiedzy z miejsca.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Ask the villages, then send each one the coats it needs.",
        "Frag die Dörfer und schick jedem die Mäntel, die es braucht.",
        "Zapytaj wioski i wyślij każdej płaszcze, których potrzebuje.",
      ),
      Widget,
      hint: T(
        "Press the ask button to learn what each village needs. Then move the slider until both are just right.",
        "Drück auf den Frage-Knopf, um zu erfahren, was jedes Dorf braucht. Schieb dann den Regler, bis beide genau richtig sind.",
        "Naciśnij przycisk pytania, by poznać potrzeby wiosek. Potem przesuwaj suwak, aż obie będą mieć w sam raz.",
      ),
    },
  ],
  askDad: T(
    "Papa, why is it so hard for one central office to decide how much food and clothing an entire country needs every day?",
    "Papa, warum ist es so schwer für ein einziges Büro zu entscheiden, wie viel Essen und Kleidung ein Land täglich braucht?",
    "Tato, dlaczego pojedynczemu urzędowi tak trudno jest przewidzieć, ile jedzenia i ubrań potrzebuje cały kraj?",
  ),
  realLife: {
    title: {
      en: "The Planning Commission and Public Sector in India",
      de: "Die Planwirtschaft in der DDR",
      pl: "Gospodarka nakazowo-rozdzielcza w PRL",
    },
    body: {
      en: "After independence in 1947, India adopted five-year economic plans led by the national Planning Commission. While heavy industry was built, central bureaucracy and state monopolies led to chronic shortages and slow growth. In 2014, India abolished the Planning Commission and replaced it with NITI Aayog to foster decentralized policy, competition, and dynamic market enterprise.",
      de: "Von 1949 bis 1989 hatte die DDR eine Planwirtschaft. Der Staat besaß alle Betriebe (VEB) und legte Preise fest. Grundnahrungsmittel waren billig, aber Bürger warteten bis zu 15 Jahre auf ein Auto (Trabant) und Südfrüchte fehlten oft.",
      pl: "W latach 1944-1989 w Polsce funkcjonowała narzucona gospodarka nakazowo-rozdzielcza. Wszelkie fabryki i sklepy należały do państwa, a Państwowa Komisja Planowania Gospodarczego (PKPG) ustalała odgórne plany i ceny. Ponieważ urzędnicy nie znali prawdziwych potrzeb ludzi, sklepy świeciły pustkami, wprowadzono kartki na mięso i cukier, a w kolejkach stało się godzinami. W 1989 r. Polska porzuciła ten system i powróciła do wolnego rynku.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Economic historians analyze post-war command economies, such as the Polish People's Republic (PRL) and East Germany (GDR), which operated through multi-year central production plans and state monopolies.",
          de: "Die Deutsche Demokratische Republik (DDR) betrieb eine staatlich gelenkte Planwirtschaft mit Fünfjahresplänen und der Staatlichen Plankommission.",
          pl: "W Polskiej Rzeczypospolitej Ludowej (PRL) gospodarką kierowała Państwowa Komisja Planowania Gospodarczego (PKPG), która ustalała odgórne plany wieloletnie, limity produkcyjne i urzędowe ceny.",
        },
        source: "https://ipn.gov.pl",
      },
      {
        text: {
          en: "Archival records document chronic shortages of consumer goods, pervasive queues, and formal rationing card systems across socialist economies.",
          de: "Historische Quellen dokumentieren anhaltenden Mangel an Konsumgütern, lange Wartezeiten und technologische Stagnation in der DDR.",
          pl: "Archiwa Instytutu Pamięci Narodowej (IPN) dokumentują chroniczny niedobór towarów w PRL, wielogodzinne kolejki komitetowe oraz system kartek żywnościowych (reglamentację).",
        },
        source: "https://ipn.gov.pl",
      },
      {
        text: {
          en: "Nobel laureate Friedrich Hayek identified the 'local knowledge problem', explaining that vital economic information is dispersed among millions of individuals and cannot be aggregated by a central bureaucracy.",
          de: "Ökonomen wie Friedrich Hayek analysierten das 'lokale Wissensproblem' als unüberwindbare Grenze zentraler Wirtschaftsplanung.",
          pl: "Laureat Nagrody Nobla Friedrich Hayek sformułował pojęcie 'problemu wiedzy', dowodząc, że wiedza o potrzebach i zasobach jest rozproszona wśród milionów ludzi i żadne centralne biuro nie zdoła jej zgromadzić.",
        },
        source: "https://www.nobelprize.org/prizes/economic-sciences/1974/hayek/facts/",
      },
      {
        text: {
          en: "Hungarian economist János Kornai coined the term 'shortage economy' to describe systemic supply failures inherent in soft-budget state-owned enterprises.",
          de: "János Kornai prägte den Begriff der 'Mangelwirtschaft' zur theoretischen Erklärung der Versorgungsengpässe in sozialistischen Staaten.",
          pl: "Węgierski ekonomista János Kornai opisał to zjawisko jako 'gospodarkę niedoboru', wynikającą z braku dyscypliny finansowej w państwowych przedsiębiorstwach.",
        },
        source: "https://global.oup.com",
      },
      {
        text: {
          en: "The historic transition of 1989/1990 restored private property rights, abolished central price controls, and sparked rapid consumer market revitalization in Central Europe.",
          de: "Mit der Wiedervereinigung 1990 und der Währungsunion übernahm Ostdeutschland die Soziale Marktwirtschaft der Bundesrepublik.",
          pl: "Uchwalenie Ustawy o działalności gospodarczej z 1988 r. (tzw. ustawa Wilczka) oraz reformy 1989/1990 przywróciły wolność gospodarczą, znosząc monopol państwa i likwidując kolejki.",
        },
        source: "https://isap.sejm.gov.pl",
      },
    ],
    simplified: [
      {
        en: "We illustrate central planning through a distant desk allocating coats to mountain and harbor districts.",
        de: "Wir illustrieren Planwirtschaft durch ein fernes Büro, das Mäntel auf Gebirge und Hafen verteilt.",
        pl: "Przedstawiamy planowanie nakazowe na przykładzie odległego biura przydzielającego płaszcze dla gór i portu.",
      },
      {
        en: "We explain the local knowledge problem without jargon using weather differences and clothing needs.",
        de: "Wir erklären das Wissensproblem anschaulich durch Wetterunterschiede und Kleiderbedarf.",
        pl: "Tłumaczymy problem wiedzy bez trudnego żargonu, pokazując różnice w pogodzie i potrzebach mieszkańców.",
      },
      {
        en: "We use waiting lines and empty shelves to show the real-world consequence of missing price signals.",
        de: "Wir nutzen Schlangen und leere Regale, um die Folgen fehlender Markt-Preissignale zu veranschaulichen.",
        pl: "Używamy kolejek i pustych półek, by pokazać dzieciom realne skutki braku rynkowych cen i konkurencji.",
      },
    ],
  },
};
