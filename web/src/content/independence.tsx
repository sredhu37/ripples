import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  CharkhaDiagram,
  ConstitutionDiagram,
  SaltLawDiagram,
  SaltMarchDiagram,
  PeacefulProtestDiagram,
} from "./independence.diagrams";
import { IndependenceToy } from "./independence.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <IndependenceToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <IndependenceToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "independence",
  takeaway: T(
    "The Salt March used an everyday thing to challenge a law. A charkha showed self-reliance.",
    "Der Salzmarsch nutzte etwas Alltägliches, um ein Gesetz herauszufordern. Ein Charkha zeigte Selbstständigkeit.",
    "Marsz solny wykorzystał zwykłą rzecz, by zakwestionować prawo. Charkha pokazywała samowystarczalność.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Salt was an everyday thing many families needed.",
          "Salz war etwas Alltägliches, das viele Familien brauchten.",
          "Sól była zwykłą rzeczą potrzebną wielu rodzinom.",
        ),
        T(
          "India was under British colonial rule in nineteen thirty.",
          "Indien stand im Jahr neunzehnhundertdreißig unter britischer Kolonialherrschaft.",
          "W tysiąc dziewięćset trzydziestym roku Indie były pod brytyjskimi rządami kolonialnymi.",
        ),
        T(
          "A salt law stopped people making their own salt.",
          "Ein Salzgesetz verbot Menschen, eigenes Salz herzustellen.",
          "Prawo solne zakazywało ludziom samodzielnego robienia soli.",
        ),
        T(
          "Many people wanted a say in their future.",
          "Viele Menschen wollten über ihre Zukunft mitentscheiden.",
          "Wiele osób chciało współdecydować o swojej przyszłości.",
        ),
      ],
      SaltLawDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Gandhi chose *non-violence* for a protest.",
          "Gandhi wählte *Gewaltfreiheit* für einen Protest.",
          "Gandhi wybrał *niestosowanie przemocy* dla protestu.",
        ),
        T(
          "People could refuse a rule without hurting anyone.",
          "Menschen konnten eine Regel ablehnen, ohne jemanden zu verletzen.",
          "Ludzie mogli odmówić przestrzegania prawa, nie krzywdząc nikogo.",
        ),
        T(
          "That kind of protest is *civil disobedience*.",
          "Diese Art Protest heißt *ziviler Ungehorsam*.",
          "Taki protest to *obywatelskie nieposłuszeństwo*.",
        ),
        T(
          "Everyone could decide whether to take part.",
          "Alle konnten selbst entscheiden, ob sie mitmachen.",
          "Każdy mógł zdecydować, czy chce w nim uczestniczyć.",
        ),
      ],
      PeacefulProtestDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "In nineteen thirty, the march began.",
          "Im Jahr neunzehnhundertdreißig begann der Marsch.",
          "W tysiąc dziewięćset trzydziestym roku zaczął się marsz.",
        ),
        T(
          "Walkers travelled from Sabarmati towards Dandi by the sea.",
          "Die Wandernden gingen von Sabarmati Richtung Dandi ans Meer.",
          "Maszerujący szli z Sabarmati w stronę Dandi nad morzem.",
        ),
        T(
          "At Dandi, Gandhi picked up salt.",
          "In Dandi hob Gandhi Salz auf.",
          "W Dandi Gandhi podniósł sól.",
        ),
        T(
          "The act challenged the salt law.",
          "Diese Tat stellte das Salzgesetz infrage.",
          "Ten czyn podważył prawo solne.",
        ),
      ],
      SaltMarchDiagram,
    ),
    animatedBeat(
      [
        T(
          "Families spun cotton with a *charkha*.",
          "Familien spannen Baumwolle mit einem *Charkha*.",
          "Rodziny przędły bawełnę na *charkha*.",
        ),
        T(
          "The wheel helped make thread for cloth.",
          "Das Rad half dabei, Garn für Stoff herzustellen.",
          "Koło pomagało robić nić na materiał.",
        ),
        T(
          "Using local cloth showed *self-reliance*.",
          "Lokaler Stoff zeigte *Eigenständigkeit*.",
          "Lokalny materiał pokazywał *samowystarczalność*.",
        ),
        T(
          "Small choices can carry a public message.",
          "Kleine Entscheidungen können eine öffentliche Botschaft tragen.",
          "Małe wybory mogą nieść publiczne przesłanie.",
        ),
      ],
      CharkhaDiagram,
    ),
    animatedBeat(
      [
        T(
          "India became independent in nineteen forty-seven.",
          "Indien wurde im Jahr neunzehnhundertsiebenundvierzig unabhängig.",
          "Indie uzyskały niepodległość w tysiąc dziewięćset czterdziestym siódmym roku.",
        ),
        T(
          "Later, a *constitution* set rules for government.",
          "Später legte eine *Verfassung* Regeln für die Regierung fest.",
          "Później *konstytucja* ustaliła zasady rządzenia.",
        ),
        T(
          "Bhimrao Ramji Ambedkar chaired the Drafting Committee.",
          "Bhimrao Ramji Ambedkar leitete den Verfassungsausschuss.",
          "Bhimrao Ramji Ambedkar przewodniczył komisji redakcyjnej.",
        ),
        T(
          "People continue discussing how laws can be fair.",
          "Menschen diskutieren weiter darüber, wie Gesetze fair sein können.",
          "Ludzie wciąż rozmawiają o tym, jak prawa mogą być sprawiedliwe.",
        ),
      ],
      ConstitutionDiagram,
      "think",
    ),
  ],
  toyIntro: T(
    "Turn the charkha and watch thread fill the three spools.",
    "Drehe das Charkha und sieh zu, wie Garn drei Spulen füllt.",
    "Obracaj charkhę i patrz, jak nić wypełnia trzy szpulki.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why did Gandhi choose salt for a protest?",
        "Warum wählte Gandhi Salz für einen Protest?",
        "Dlaczego Gandhi wybrał sól na protest?",
      ),
      options: [
        {
          text: T(
            "Many families needed it every day",
            "Viele Familien brauchten es täglich",
            "Wiele rodzin potrzebowało jej codziennie",
          ),
          correct: true,
        },
        {
          text: T(
            "Salt makes louder music than drums",
            "Salz macht lautere Musik als Trommeln",
            "Sól gra głośniej niż bębny",
          ),
        },
        {
          text: T(
            "Salt turns coins into cloth",
            "Salz verwandelt Münzen in Stoff",
            "Sól zamienia monety w materiał",
          ),
        },
      ],
      hint: T(
        "Salt was an everyday thing. That made the law easy to understand.",
        "Salz war etwas Alltägliches. Dadurch war das Gesetz leicht zu verstehen.",
        "Sól była zwykłą rzeczą. Dzięki temu łatwo było zrozumieć to prawo.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What did spinning on a charkha help families make?",
        "Was konnten Familien mit dem Charkha herstellen?",
        "Co rodziny mogły zrobić na charkha?",
      ),
      options: [
        {
          text: T("Water for salt pans", "Wasser für Salzbecken", "Wodę do basenów solnych"),
        },
        {
          text: T("A new law", "Ein neues Gesetz", "Nowe prawo"),
        },
        {
          text: T("Thread for cloth", "Garn für Stoff", "Nić na materiał"),
          correct: true,
        },
      ],
      hint: T(
        "A charkha is a spinning wheel. It twists cotton into thread.",
        "Ein Charkha ist ein Spinnrad. Es dreht Baumwolle zu Garn.",
        "Charkha to kołowrotek. Skręca bawełnę w nić.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Turn the charkha three times. Then press Check.",
        "Drehe das Charkha dreimal. Drücke dann auf Prüfen.",
        "Obróć charkhę trzy razy. Potem naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Keep turning until every spool has thread. Then check again.",
        "Drehe weiter, bis jede Spule Garn hat. Prüfe dann erneut.",
        "Obracaj dalej, aż każda szpulka ma nić. Potem sprawdź ponownie.",
      ),
    },
  ],
  askDad: T(
    "Papa, when can a calm group help solve a disagreement?",
    "Papa, wann kann eine ruhige Gruppe helfen, einen Streit zu lösen?",
    "Tato, kiedy spokojna grupa może pomóc rozwiązać spór?",
  ),
  realLife: {
    title: T(
      "Germany: peaceful voices",
      "Deutschland: friedliche Stimmen",
      "Niemcy: pokojowe głosy",
    ),
    body: T(
      "In nineteen eighty-nine, people joined peaceful demonstrations in Leipzig. Today, Germany uses euros. Imagine friends planning a shared project with euro coins. How can they listen to one another?",
      "Im Jahr neunzehnhundertneunundachtzig gingen Menschen in Leipzig friedlich demonstrieren. Heute benutzt Deutschland Euro. Stell dir Freunde vor, die ein gemeinsames Projekt mit Euromünzen planen. Wie können sie einander zuhören?",
      "W tysiąc dziewięćset osiemdziesiątym dziewiątym roku ludzie pokojowo demonstrowali w Lipsku. Dziś Niemcy używają euro. Wyobraź sobie przyjaciół planujących wspólny projekt z monetami euro. Jak mogą się wzajemnie słuchać?",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "Gandhi began the Dandi March from Ahmedabad on 12 March 1930 with 78 ashramites.",
          "Gandhi begann den Dandi-Marsch am 12. März 1930 mit 78 Ashram-Bewohnern in Ahmedabad.",
          "Gandhi rozpoczął marsz do Dandi 12 marca 1930 roku z Ahmedabadu wraz z 78 mieszkańcami aśramu.",
        ),
        source: "https://rajghat.gov.in/chronology",
      },
      {
        text: T(
          "The Indian Independence Act set up independent Dominions of India and Pakistan from 15 August 1947.",
          "Der Indian Independence Act schuf ab dem 15. August 1947 die unabhängigen Dominions Indien und Pakistan.",
          "Ustawa o niepodległości Indii utworzyła od 15 sierpnia 1947 roku niezależne dominia Indii i Pakistanu.",
        ),
        source: "https://www.legislation.gov.uk/ukpga/1947/30/enacted",
      },
      {
        text: T(
          "B. R. Ambedkar was appointed Chairman of the Constitution Drafting Committee on 29 August 1947.",
          "B. R. Ambedkar wurde am 29. August 1947 Vorsitzender des Verfassungsausschusses.",
          "B. R. Ambedkar został przewodniczącym komisji redagującej konstytucję 29 sierpnia 1947 roku.",
        ),
        source: "https://www.mea.gov.in/about-amb.htm",
      },
      {
        text: T(
          "The Constitution of India came into force on 26 January 1950.",
          "Die Verfassung Indiens trat am 26. Januar 1950 in Kraft.",
          "Konstytucja Indii weszła w życie 26 stycznia 1950 roku.",
        ),
        source:
          "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=2&NoteId=157078&lang=1&reg=3",
      },
      {
        text: T(
          "About 70,000 people joined a peaceful demonstration in Leipzig on 9 October 1989.",
          "Etwa 70.000 Menschen nahmen am 9. Oktober 1989 an einer friedlichen Demonstration in Leipzig teil.",
          "Około 70 tysięcy osób uczestniczyło w pokojowej demonstracji w Lipsku 9 października 1989 roku.",
        ),
        source:
          "https://www.bundesarchiv.de/themen-entdecken/online-entdecken/storys/die-stasi-im-jahr-1989/oktober-1989/",
      },
      {
        text: T(
          "Germany's currency is the euro.",
          "Die Währung Deutschlands ist der Euro.",
          "Walutą Niemiec jest euro.",
        ),
        source:
          "https://european-union.europa.eu/principles-countries-history/eu-countries/germany_en",
      },
    ],
    simplified: [
      T(
        "We focus on the Salt March and the charkha. The independence movement involved many people and events.",
        "Wir betrachten den Salzmarsch und das Charkha. Die Unabhängigkeitsbewegung umfasste viele Menschen und Ereignisse.",
        "Skupiamy się na marszu solnym i charkha. Ruch niepodległościowy obejmował wiele osób i wydarzeń.",
      ),
      T(
        "We use one peaceful protest method as an example. People held many different views and made different choices.",
        "Wir nutzen eine friedliche Protestform als Beispiel. Menschen hatten unterschiedliche Ansichten und trafen verschiedene Entscheidungen.",
        "Używamy jednej pokojowej metody protestu jako przykładu. Ludzie mieli różne poglądy i podejmowali różne decyzje.",
      ),
    ],
  },
};
