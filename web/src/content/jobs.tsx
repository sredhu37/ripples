import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  LampStreetDiagram,
  LearnDiagram,
  LearningPathDiagram,
  NewJobsDiagram,
  SwitchOnDiagram,
} from "./jobs.diagrams";
import { JobsToy } from "./jobs.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <JobsToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <JobsToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "jobs",
  takeaway: T(
    "When a machine takes over a job, new jobs begin. Keep learning and you can do them.",
    "Wenn eine Maschine eine Arbeit übernimmt, entstehen neue Berufe. Lerne weiter, dann kannst du sie machen.",
    "Gdy maszyna przejmuje pracę, powstają nowe zawody. Ucz się dalej, a znajdziesz dla siebie nowe zajęcia.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "On Lamp Street, the lamps burn gas.",
          "In der Lampenstraße brennen die Lampen mit Gas.",
          "Na Ulicy Latarni lampy palą się gazem.",
        ),
        T(
          "Aish walks along and lights every lamp by hand.",
          "Mia geht die Straße entlang und zündet jede Lampe von Hand an.",
          "Zofia idzie ulicą i ręcznie zapala każdą lampę.",
        ),
        T(
          "That is her job. She is a *lamplighter*.",
          "Das ist ihr Beruf. Sie ist *Lampenanzünderin*.",
          "To jest jej praca. Zofia jest *zapalaczką lamp*.",
        ),
      ],
      LampStreetDiagram,
    ),
    animatedBeat(
      [
        T(
          "One day, electric lamps arrive on the street.",
          "Eines Tages kommen elektrische Lampen in die Straße.",
          "Pewnego dnia na ulicy pojawiają się lampy elektryczne.",
        ),
        T("They switch on by themselves.", "Sie gehen von allein an.", "Zapalają się same."),
        T(
          "When a machine does the work, that is *automation*.",
          "Wenn eine Maschine die Arbeit macht, heißt das *Automatisierung*.",
          "Gdy maszyna wykonuje pracę, nazywa się to *automatyzacją*.",
        ),
        T(
          "The lamplighter job is gone. Aish feels sad.",
          "Die Arbeit der Lampenanzünderin ist weg. Mia ist traurig.",
          "Praca zapalaczki lamp zniknęła. Zofia jest smutna.",
        ),
      ],
      SwitchOnDiagram,
    ),
    animatedBeat(
      [
        T(
          "Aish does not give up. She wants to learn something new.",
          "Mia gibt nicht auf. Sie will etwas Neues lernen.",
          "Zofia się nie poddaje. Chce nauczyć się czegoś nowego.",
        ),
        T(
          "A book shows how electric lamps work.",
          "Ein Buch zeigt, wie elektrische Lampen funktionieren.",
          "Książka pokazuje, jak działają lampy elektryczne.",
        ),
        T(
          "Now Aish can mend the lamps. She is an *electrician*.",
          "Jetzt kann Mia die Lampen reparieren. Sie ist *Elektrikerin*.",
          "Teraz Zofia umie naprawiać lampy. Jest *elektrykiem*.",
        ),
      ],
      LearnDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "New tools bring new work. Wind turbines make power from the wind.",
          "Neue Werkzeuge bringen neue Arbeit. Windräder machen Strom aus Wind.",
          "Nowe narzędzia przynoszą nową pracę. Turbiny wiatrowe robią prąd z wiatru.",
        ),
        T(
          "Aish learns more. Now she helps look after a turbine.",
          "Mia lernt mehr. Jetzt hilft sie bei einem Windrad.",
          "Zofia uczy się dalej. Teraz pomaga przy turbinie.",
        ),
        T(
          "Next she makes an app for phones.",
          "Als Nächstes baut sie eine App fürs Handy.",
          "Potem robi aplikację na telefon.",
        ),
        T(
          "Work that did not exist before is a *new job*.",
          "Arbeit, die es früher nicht gab, ist ein *neuer Beruf*.",
          "Praca, której kiedyś nie było, to *nowy zawód*.",
        ),
      ],
      NewJobsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Aish tries something new.",
          "Mia probiert etwas Neues aus.",
          "Zofia próbuje czegoś nowego.",
        ),
        T(
          "Then she learns how it works.",
          "Dann lernt sie, wie es geht.",
          "Potem uczy się, jak to działa.",
        ),
        T(
          "Then she makes something of her own.",
          "Dann baut sie etwas Eigenes.",
          "Potem tworzy coś własnego.",
        ),
        T(
          "Learning never stops. That is *lifelong learning*.",
          "Lernen hört nie auf. Das heißt *lebenslanges Lernen*.",
          "Nauka nigdy się nie kończy. To jest *uczenie się przez całe życie*.",
        ),
      ],
      LearningPathDiagram,
    ),
  ],
  toyIntro: T(
    "Switch on the electric lamps. Then learn skills and watch new jobs open.",
    "Schalte die elektrischen Lampen ein. Lerne dann Fähigkeiten und sieh zu, wie neue Berufe aufgehen.",
    "Włącz lampy elektryczne. Potem ucz się umiejętności i patrz, jak otwierają się nowe zawody.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Electric lamps arrive on Lamp Street. What happens to the lamplighter job?",
        "Elektrische Lampen kommen in die Lampenstraße. Was passiert mit der Arbeit der Lampenanzünderin?",
        "Na Ulicę Latarni przychodzą lampy elektryczne. Co dzieje się z pracą zapalaczki lamp?",
      ),
      options: [
        {
          text: T(
            "Lamps and jobs stay the same",
            "Lampen und Berufe bleiben gleich",
            "Lampy i zawody zostają takie same",
          ),
        },
        {
          text: T(
            "It ends, and new jobs begin",
            "Sie endet, und neue Berufe beginnen",
            "Kończy się, a zaczynają się nowe zawody",
          ),
          correct: true,
        },
        {
          text: T(
            "Everybody becomes a lamplighter",
            "Alle werden Lampenanzünder",
            "Wszyscy zostają zapalaczami lamp",
          ),
        },
      ],
      hint: T(
        "Now the lamps switch on by themselves, so that job ends. But new lamps need people who can mend them.",
        "Jetzt gehen die Lampen von allein an, also endet diese Arbeit. Aber neue Lampen brauchen Leute, die sie reparieren.",
        "Teraz lampy zapalają się same, więc ta praca się kończy. Ale nowe lampy potrzebują ludzi, którzy je naprawią.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Aish wants new work. What helps her most?",
        "Mia sucht neue Arbeit. Was hilft ihr am meisten?",
        "Zofia szuka nowej pracy. Co pomaga jej najbardziej?",
      ),
      options: [
        {
          text: T("Waiting at home", "Zu Hause warten", "Czekanie w domu"),
        },
        {
          text: T(
            "Doing only the old job",
            "Nur die alte Arbeit machen",
            "Robienie tylko starej pracy",
          ),
        },
        {
          text: T("Learning a new skill", "Eine neue Fähigkeit lernen", "Nauka nowej umiejętności"),
          correct: true,
        },
      ],
      hint: T(
        "A new skill opens new doors. That is how Aish found work after the lamps changed.",
        "Eine neue Fähigkeit öffnet neue Türen. So hat Mia nach den neuen Lampen wieder Arbeit gefunden.",
        "Nowa umiejętność otwiera nowe drzwi. Tak Zofia znalazła pracę, gdy lampy się zmieniły.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Switch on the electric lamps and learn all three skills. Then press Check.",
        "Schalte die elektrischen Lampen ein und lerne alle drei Fähigkeiten. Drücke dann Prüfen.",
        "Włącz lampy elektryczne i naucz się trzech umiejętności. Potem naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Press the lamp button first. Then move the slider to three, until three new jobs are open.",
        "Drücke zuerst den Lampenknopf. Schiebe dann den Regler auf drei, bis drei neue Berufe offen sind.",
        "Najpierw naciśnij przycisk lamp. Potem ustaw suwak na trzy, aż trzy nowe zawody będą otwarte.",
      ),
    },
  ],
  askDad: T(
    "Papa, if machines can do many jobs in the future, what skills should I learn while I grow up?",
    "Papa, wenn Maschinen später viele Berufe übernehmen, welche Fähigkeiten soll ich heute lernen?",
    "Tato, jeśli maszyny w przyszłości przejmą wiele zadań, jakich umiejętności warto się uczyć, dorastając?",
  ),
  realLife: {
    title: {
      en: "The Dual Vocational Training System in Germany",
      de: "Das duale Ausbildungssystem in Deutschland",
      pl: "Kształcenie branżowe i Baza Usług Rozwojowych w Polsce",
    },
    body: {
      en: "In Germany, the dual vocational training system (Duale Ausbildung) combines classroom study at trade schools with paid on-the-job apprenticeship at real companies. Working with chambers of commerce (IHK and Handwerkskammern), the curriculum is regularly updated to train young people in cutting-edge robotics, solar installation, and digital manufacturing.",
      de: "In Deutschland kombiniert das duale Ausbildungssystem Berufsschulunterricht mit bezahlter Praxis im Betrieb. Gemeinsam mit Industrie- und Handelskammern (IHK) sowie Handwerkskammern werden Lehrpläne laufend modernisiert, um junge Menschen in Robotik, Solartechnik und digitaler Fertigung auszubilden.",
      pl: "W Polsce dynamicznie rozwija się szkolnictwo branżowe i techniczne we współpracy z przedsiębiorstwami oraz inicjatywy takie jak Baza Usług Rozwojowych (BUR) PARP czy Krajowy Fundusz Szkoleniowy (KFS). Dzięki państwowym i unijnym dofinansowaniom pracownicy zdobywają nowe kwalifikacje w zakresie obsługi robotów przemysłowych, montażu instalacji OZE i programowania.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "The World Economic Forum's Future of Jobs Report estimates that 69 million new roles will emerge in green technology, data, and education by 2027.",
          de: "Der Future of Jobs Report des Weltwirtschaftsforums schätzt, dass bis 2027 weltweit 69 Millionen neue Stellen in Umwelt, Daten und Bildung entstehen.",
          pl: "Raport Future of Jobs Światowego Forum Ekonomicznego szacuje, że do 2027 roku w zielonych technologiach, analizie danych i edukacji powstanie 69 milionów nowych miejsc pracy.",
        },
        source: "https://www.weforum.org/publications/the-future-of-jobs-report-2023/",
      },
      {
        text: {
          en: "The OECD Employment Outlook shows that technological progress shifts job composition toward higher-skilled, non-routine tasks.",
          de: "Der OECD Employment Outlook belegt, dass technischer Fortschritt die Beschäftigung hin zu anspruchsvollen Tätigkeiten verschiebt.",
          pl: "Raport OECD Employment Outlook wykazuje, że postęp technologiczny przesuwa strukturę zatrudnienia w kierunku zadań nierutynowych i wyższych kwalifikacji.",
        },
        source: "https://www.oecd.org/employment/Employment-Outlook-2023-Key-Findings.pdf",
      },
      {
        text: {
          en: "According to the German Federal Statistical Office (Destatis), employment in renewable energy and green technologies has grown steadily over two decades.",
          de: "Laut Destatis ist die Beschäftigung im Bereich erneuerbare Energien und Umweltschutz über zwei Jahrzehnte kontinuierlich gewachsen.",
          pl: "Badania rynku pracy (NBER) wykazują, że chociaż ponad 60% zawodów z 1940 roku nie istnieje w tamtej formie, ogólna liczba miejsc pracy ogromnie wzrosła.",
        },
        source: "https://www.nber.org/papers/w29974",
      },
      {
        text: {
          en: "Historical labor studies show that while 60% of jobs in 1940 no longer exist in the same form, overall employment has expanded dramatically.",
          de: "Historische Arbeitsmarktstudien zeigen, dass 60% der Berufe von 1940 heute nicht mehr existieren, die Gesamtbeschäftigung jedoch stark stieg.",
          pl: "W Polsce Krajowy Fundusz Szkoleniowy (KFS) dofinansowuje podnoszenie kwalifikacji dorosłych pracowników w zakresie nowoczesnych technologii.",
        },
        source: "https://psz.praca.gov.pl/krajowy-fundusz-szkoleniowy",
      },
      {
        text: {
          en: "The German Federal Institute for Vocational Education and Training (BIBB) continuously adapts training regulations for emerging technological occupations.",
          de: "Das Bundesinstitut für Berufsbildung (BIBB) passt Ausbildungsordnungen laufend an neue technologische Berufe an.",
          pl: "Zintegrowany System Kwalifikacji (ZSK) w Polsce umożliwia formalne potwierdzanie umiejętności zdobytych w ramach uczenia się przez całe życie.",
        },
        source: "https://kwalifikacje.gov.pl/",
      },
    ],
    simplified: [
      {
        en: "We explain that technology automates routine manual chores while creating new professions.",
        de: "Wir erklären, dass Technik monotone Handarbeit automatisiert und gleichzeitig neue Berufe schafft.",
        pl: "Tłumaczymy, że technologia automatyzuje rutynowe czynności, tworząc jednocześnie zupełnie nowe zawody.",
      },
      {
        en: "We show new jobs near clean energy and digital technology, using a made-up child and a made-up street.",
        de: "Wir zeigen neue Berufe rund um saubere Energie und Digitaltechnik, mit einem ausgedachten Kind und einer ausgedachten Straße.",
        pl: "Pokazujemy nowe zawody związane z czystą energią i technologią cyfrową, na przykładzie wymyślonego dziecka i wymyślonej ulicy.",
      },
      {
        en: "We show that lifelong learning, curiosity, and adaptability are key skills for the future.",
        de: "Wir zeigen, dass lebenslanges Lernen, Neugier und Anpassungsfähigkeit der Schlüssel zur Zukunft sind.",
        pl: "Pokazujemy, że uczenie się przez całe życie, ciekawość świata i elastyczność są najważniejszymi kompetencjami na przyszłość.",
      },
    ],
  },
};
