import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  AssemblyLineDiagram,
  FordDiagram,
  InterchangeableDiagram,
  MassProductionDiagram,
  PriceDiagram,
  WorkshopDiagram,
} from "./massproduction.diagrams";
import { MassProductionToy } from "./massproduction.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <MassProductionToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <MassProductionToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "massproduction",
  takeaway: T(
    "Identical parts and an assembly line let a factory make many bikes fast. When each bike needs less work, it costs fewer coins.",
    "Gleiche Teile und ein Fließband helfen einer Fabrik, schnell viele Fahrräder zu bauen. Braucht jedes Fahrrad weniger Arbeit, kostet es weniger Münzen.",
    "Takie same części i taśma montażowa pomagają fabryce szybko robić wiele rowerów. Gdy każdy rower wymaga mniej pracy, kosztuje mniej monet.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Maya makes bikes in her workshop.",
          "Maya baut Fahrräder in ihrer Werkstatt.",
          "Maya robi rowery w swoim warsztacie.",
        ),
        T(
          "She makes every part by hand, one at a time.",
          "Sie macht jedes Teil von Hand, eins nach dem anderen.",
          "Każdą część robi ręcznie, jedną po drugiej.",
        ),
        T(
          "She files each part to fit one bike only.",
          "Sie feilt jedes Teil so zurecht, dass es nur an dieses Rad passt.",
          "Piłuje każdą część tak, żeby pasowała tylko do jednego roweru.",
        ),
        T(
          "One bike takes her many days.",
          "Für ein Fahrrad braucht sie viele Tage.",
          "Jeden rower zajmuje jej wiele dni.",
        ),
      ],
      WorkshopDiagram,
    ),
    animatedBeat(
      [
        T(
          "A bike made by hand takes so long that it costs a lot.",
          "Ein handgemachtes Fahrrad dauert so lange, dass es sehr viel kostet.",
          "Rower zrobiony ręcznie powstaje tak długo, że kosztuje bardzo dużo.",
        ),
        T(
          "Maya's bike costs five hundred coins.",
          "Mayas Fahrrad kostet fünfhundert Münzen.",
          "Rower Mai kosztuje pięćset monet.",
        ),
        T(
          "Pip has saved sixty coins.",
          "Pip hat sechzig Münzen gespart.",
          "Pip zaoszczędził sześćdziesiąt monet.",
        ),
        T(
          "That is not enough. Pip cannot buy the bike.",
          "Das reicht nicht. Pip kann das Fahrrad nicht kaufen.",
          "To za mało. Pip nie może kupić roweru.",
        ),
      ],
      PriceDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Parts made by hand are all a little different.",
          "Von Hand gemachte Teile sind alle ein bisschen anders.",
          "Części zrobione ręcznie są wszystkie trochę inne.",
        ),
        T(
          "A wheel from one bike may not fit another bike.",
          "Ein Rad von einem Fahrrad passt vielleicht nicht an ein anderes.",
          "Koło z jednego roweru może nie pasować do innego.",
        ),
        T(
          "Long ago, makers had a new idea: make every wheel exactly the same.",
          "Vor langer Zeit hatten Hersteller eine neue Idee: jedes Rad genau gleich bauen.",
          "Dawno temu wytwórcy wpadli na pomysł: każde koło robić dokładnie takie samo.",
        ),
        T(
          "Parts that are exactly the same are *interchangeable parts*.",
          "Teile, die genau gleich sind, heißen *austauschbare Teile*.",
          "Części dokładnie takie same to *części wymienne*.",
        ),
        T(
          "Now any wheel fits any bike, and repairs are easy.",
          "Jetzt passt jedes Rad an jedes Fahrrad, und Reparieren ist leicht.",
          "Teraz każde koło pasuje do każdego roweru, a naprawa jest łatwa.",
        ),
      ],
      InterchangeableDiagram,
    ),
    animatedBeat(
      [
        T(
          "Then came a new way to build: the *assembly line*.",
          "Dann kam eine neue Art zu bauen: das *Fließband*.",
          "Potem pojawił się nowy sposób budowania: *taśma montażowa*.",
        ),
        T(
          "The bike rides along a moving belt. The workers stay in place.",
          "Das Fahrrad fährt auf einem Band entlang. Die Arbeiter bleiben an ihrem Platz.",
          "Rower jedzie na ruchomej taśmie. Pracownicy stoją w jednym miejscu.",
        ),
        T(
          "Each worker does one small job, again and again.",
          "Jeder Arbeiter macht einen kleinen Handgriff, immer wieder.",
          "Każdy pracownik robi jedną małą czynność, w kółko.",
        ),
        T(
          "One adds the frame, one adds the wheels, and one inspects.",
          "Einer baut den Rahmen an, einer die Räder, und einer prüft.",
          "Jeden dokłada ramę, drugi koła, a trzeci sprawdza.",
        ),
      ],
      AssemblyLineDiagram,
    ),
    animatedBeat(
      [
        T(
          "Henry Ford set up a moving assembly line for cars in nineteen thirteen.",
          "Henry Ford richtete im Jahr neunzehnhundertdreizehn ein Fließband für Autos ein.",
          "Henry Ford uruchomił w tysiąc dziewięćset trzynastym roku ruchomą taśmę do samochodów.",
        ),
        T(
          "Before, one car took over twelve hours to build.",
          "Vorher brauchte ein Auto über zwölf Stunden Bauzeit.",
          "Wcześniej jeden samochód powstawał ponad dwanaście godzin.",
        ),
        T(
          "With the line, it took about ninety-three minutes.",
          "Mit dem Fließband dauerte es etwa dreiundneunzig Minuten.",
          "Na taśmie trwało to około dziewięćdziesięciu trzech minut.",
        ),
        T(
          "The same work got done much faster.",
          "Dieselbe Arbeit war viel schneller fertig.",
          "Ta sama praca szła dużo szybciej.",
        ),
      ],
      FordDiagram,
    ),
    animatedBeat(
      [
        T(
          "Making many things fast like this is called *mass production*.",
          "So viele Dinge schnell zu machen, heißt *Massenfertigung*.",
          "Robienie wielu rzeczy szybko i naraz to *produkcja masowa*.",
        ),
        T(
          "Each bike now needs less work, so it costs fewer coins.",
          "Jedes Fahrrad braucht jetzt weniger Arbeit, also kostet es weniger Münzen.",
          "Każdy rower wymaga teraz mniej pracy, więc kosztuje mniej monet.",
        ),
        T(
          "In our story, a bike now costs fifty coins.",
          "In unserer Geschichte kostet ein Fahrrad jetzt fünfzig Münzen.",
          "W naszej historii rower kosztuje teraz pięćdziesiąt monet.",
        ),
        T(
          "Pip has sixty coins. Pip buys a bike and rides home.",
          "Pip hat sechzig Münzen. Pip kauft ein Fahrrad und fährt nach Hause.",
          "Pip ma sześćdziesiąt monet. Pip kupuje rower i jedzie do domu.",
        ),
      ],
      MassProductionDiagram,
    ),
  ],
  toyIntro: T(
    "Try Maya's workshop and the assembly line. Watch how many bikes you get and what each one costs.",
    "Probiere Mayas Werkstatt und das Fließband aus. Sieh, wie viele Fahrräder entstehen und was jedes kostet.",
    "Wypróbuj warsztat Mai i taśmę montażową. Zobacz, ile rowerów powstaje i ile kosztuje każdy.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why are interchangeable parts useful?",
        "Warum sind austauschbare Teile nützlich?",
        "Dlaczego części wymienne są przydatne?",
      ),
      options: [
        {
          text: T(
            "Each part fits one special bike only",
            "Jedes Teil passt nur an ein besonderes Fahrrad",
            "Każda część pasuje tylko do jednego roweru",
          ),
        },
        {
          text: T(
            "Any part fits any bike, so repairs are quick",
            "Jedes Teil passt an jedes Fahrrad, Reparieren geht schnell",
            "Każda część pasuje do każdego roweru, naprawa jest szybka",
          ),
          correct: true,
        },
        {
          text: T(
            "Workers must file every part by hand first",
            "Die Arbeiter müssen jedes Teil erst von Hand feilen",
            "Pracownicy muszą najpierw piłować każdą część ręcznie",
          ),
        },
      ],
      hint: T(
        "Interchangeable parts are exactly the same. So a wheel from one bike fits any other bike, and a repair is quick.",
        "Austauschbare Teile sind genau gleich. Darum passt ein Rad von einem Fahrrad an jedes andere, und Reparieren geht schnell.",
        "Części wymienne są dokładnie takie same. Dlatego koło z jednego roweru pasuje do każdego innego, a naprawa jest szybka.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "How does an assembly line make bikes faster?",
        "Wie macht ein Fließband das Bauen von Fahrrädern schneller?",
        "Jak taśma montażowa przyspiesza robienie rowerów?",
      ),
      options: [
        {
          text: T(
            "Each worker builds a whole bike, start to end",
            "Jeder Arbeiter baut ein ganzes Fahrrad von Anfang bis Ende",
            "Każdy pracownik buduje cały rower od początku do końca",
          ),
        },
        {
          text: T(
            "Workers carry the parts back and forth all day",
            "Die Arbeiter tragen den ganzen Tag Teile hin und her",
            "Pracownicy cały dzień noszą części tam i z powrotem",
          ),
        },
        {
          text: T(
            "The bike moves on and each worker does one job",
            "Das Fahrrad fährt weiter, und jeder Arbeiter macht einen Handgriff",
            "Rower jedzie dalej, a każdy pracownik robi jedną czynność",
          ),
          correct: true,
        },
      ],
      hint: T(
        "On an assembly line the bike comes to the workers. Each worker does one small job again and again, so it goes fast.",
        "Am Fließband kommt das Fahrrad zu den Arbeitern. Jeder macht immer wieder einen kleinen Handgriff, darum geht es schnell.",
        "Na taśmie rower jedzie do pracowników. Każdy robi w kółko jedną małą czynność, więc idzie szybko.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Pip has sixty coins. Set up the factory so one bike costs sixty coins or less.",
        "Pip hat sechzig Münzen. Stelle die Fabrik so ein, dass ein Fahrrad höchstens sechzig Münzen kostet.",
        "Pip ma sześćdziesiąt monet. Ustaw fabrykę tak, żeby rower kosztował najwyżej sześćdziesiąt monet.",
      ),
      Widget,
      hint: T(
        "Press Assembly line and slide the stations up to three. More bikes from one day of work mean a lower price. Then press Check.",
        "Drücke auf Fließband und schiebe die Stationen auf drei. Mehr Fahrräder aus einem Arbeitstag heißen einen niedrigeren Preis. Dann drücke auf Prüfen.",
        "Naciśnij Taśma montażowa i przesuń stanowiska na trzy. Więcej rowerów z jednego dnia pracy to niższa cena. Potem naciśnij Sprawdź.",
      ),
    },
  ],
  askDad: T(
    "Papa, why is it that today almost every store sells clothes in standard sizes like S, M, and L?",
    "Papa, warum verkaufen fast alle Geschäfte heute Kleidung in festen Größen wie S, M und L?",
    "Tato, dlaczego dzisiaj prawie każdy sklep sprzedaje ubrania w gotowych rozmiarach, takich jak S, M i L?",
  ),
  realLife: {
    title: {
      en: "Automotive Assembly in Germany",
      de: "Automobilproduktion in Deutschland",
      pl: "Nowoczesne fabryki i produkcja masowa w Polsce",
    },
    body: {
      en: "In modern manufacturing plants in Wolfsburg, Sindelfingen, and Leipzig, high-precision assembly lines produce motor vehicles with millimeter accuracy. Thousands of standardized components arrive just in time to be installed by skilled workers and robotic systems, ensuring high reliability and efficiency.",
      de: "In modernen Autowerken in Wolfsburg, Sindelfingen und Leipzig fertigen Fließbänder Fahrzeuge mit Millimetergenauigkeit. Tausende genormte Bauteile treffen pünktlich ein und werden von Fachkräften und Robotern verbaut, was Qualität und Zuverlässigkeit gewährleistet.",
      pl: "W Polsce działają wielkie, zautomatyzowane zakłady produkcyjne, na przykład fabryki samochodów w Gliwicach, Tychach i Poznaniu oraz zakłady sprzętu AGD we Wrocławiu i Łodzi. Tysiące standaryzowanych części dociera na taśmę dokładnie na czas, gdzie pracownicy i precyzyjne roboty montują urządzenia z dokładnością do milimetra, czyniąc je powszechnie dostępnymi dla milionów rodzin.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "The concept of interchangeable parts was pioneered in the late eighteenth century by gunsmiths like Honore Blanc and Eli Whitney.",
          de: "Das Prinzip austauschbarer Bauteile wurde im späten 18. Jahrhundert von Büchsenmachern wie Honore Blanc und Eli Whitney entwickelt.",
          pl: "Zasadę wymiennych części wprowadzili pod koniec XVIII wieku rusznikarze i mechanicy, tacy jak Honoré Blanc i Eli Whitney.",
        },
        source: "https://www.britannica.com/technology/interchangeable-parts",
      },
      {
        text: {
          en: "Henry Ford installed the first moving assembly line for mass automobile production at Highland Park in 1913.",
          de: "Henry Ford führte 1913 in Highland Park das erste bewegliche Fließband für die Automobilmassenfertigung ein.",
          pl: "Henry Ford uruchomił w 1913 roku w Highland Park pierwszą ruchomą linię montażową do seryjnej produkcji samochodów.",
        },
        source:
          "https://www.thehenryford.org/explore/stories-of-innovation/visionaries/henry-ford/assembly-line/",
      },
      {
        text: {
          en: "The moving assembly line reduced the production time of a Model T car from over 12 hours to roughly 93 minutes.",
          de: "Das Fließband senkte die Bauzeit eines Ford Modell T von über 12 Stunden auf rund 93 Minuten.",
          pl: "Ruchoma taśma montażowa skróciła czas montażu samochodu Ford Model T z ponad 12 godzin do około 93 minut.",
        },
        source: "https://www.history.com/this-day-in-history/fords-assembly-line-starts-rolling",
      },
      {
        text: {
          en: "Mass production reduced the price of a Model T automobile from 850 dollars in 1908 down to under 300 dollars in the 1920s.",
          de: "Die Massenfertigung senkte den Preis des Modell T von 850 Dollar im Jahr 1908 auf unter 300 Dollar in den 1920er Jahren.",
          pl: "Produkcja masowa obniżyła cenę Forda T z 850 dolarów w 1908 roku do poniżej 300 dolarów w latach dwudziestych XX wieku.",
        },
        source: "https://www.britannica.com/topic/Model-T",
      },
      {
        text: {
          en: "The Deutsches Museum in Munich displays historic machine tools and production exhibits tracing modern industrial standardization.",
          de: "Das Deutsche Museum in München zeigt historische Werkzeugmaschinen und Ausstellungen zur industriellen Normung.",
          pl: "Centralny Okręg Przemysłowy (COP) w II RP w latach 1936-1939 stworzył nowoczesne fabryki maszynowe i zbrojeniowe w Stalowej Woli i Mielcu.",
        },
        source:
          "https://dzieje.pl/aktualnosci/centralny-okreg-przemyslowy-najwieksze-przedsiewziecie-gospodarcze-ii-rp",
      },
    ],
    simplified: [
      {
        en: "The coin prices are made up for the story. The toy shares one day of cost over the bikes made, a simple picture of why each bike costs less.",
        de: "Die Münzpreise sind für die Geschichte ausgedacht. Das Spielzeug verteilt die Kosten eines Tages auf die gebauten Fahrräder. So sieht man einfach, warum jedes weniger kostet.",
        pl: "Ceny w monetach są wymyślone na potrzeby historii. Zabawka dzieli koszt jednego dnia na zrobione rowery. To proste pokazanie, dlaczego każdy kosztuje mniej.",
      },
      {
        en: "The facts about Henry Ford are about cars. The story and the toy use bikes to show the same idea.",
        de: "Die Fakten über Henry Ford beziehen sich auf Autos. Die Geschichte und das Spielzeug zeigen dieselbe Idee mit Fahrrädern.",
        pl: "Fakty o Henrym Fordzie dotyczą samochodów. Historia i zabawka pokazują ten sam pomysł na rowerach.",
      },
      {
        en: "A real factory also pays for machines, wages and materials. We only show that making more things each day lowers the cost of each one.",
        de: "Eine echte Fabrik bezahlt auch Maschinen, Löhne und Material. Wir zeigen nur, dass mehr Dinge pro Tag jedes einzelne billiger machen.",
        pl: "Prawdziwa fabryka płaci też za maszyny, pensje i materiały. Pokazujemy tylko, że więcej rzeczy dziennie obniża koszt każdej z nich.",
      },
    ],
  },
};
