import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  CompareDiagram,
  CompassDiagram,
  HistoryDiagram,
  MuseumBoxDiagram,
  PrimarySourceDiagram,
  RememberDiagram,
  RipplesDiagram,
} from "./whyhistory.diagrams";
import { SourceSort, WhyHistoryToy } from "./whyhistory.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <WhyHistoryToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <SourceSort lang={lang} onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "whyhistory",
  takeaway: T(
    "History shows how people lived long ago. Honest clues help us choose well today.",
    "Geschichte zeigt, wie Menschen früher lebten. Ehrliche Spuren helfen uns, heute klug zu entscheiden.",
    "Historia pokazuje, jak żyli ludzie dawno temu. Uczciwe ślady pomagają nam dziś mądrze wybierać.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Anjali visits the museum in Ripple Town.",
          "Mia besucht das Museum in Ripple Town.",
          "Zofia odwiedza muzeum w Ripple Town.",
        ),
        T(
          "In a dusty box she finds a diary, a shoe and a map.",
          "In einer staubigen Kiste findet sie ein Tagebuch, einen Schuh und eine Karte.",
          "W zakurzonym pudełku znajduje pamiętnik, but i mapę.",
        ),
        T(
          "They are very old. People used them long ago.",
          "Sie sind sehr alt. Menschen haben sie vor langer Zeit benutzt.",
          "Są bardzo stare. Ludzie używali ich dawno temu.",
        ),
        T(
          "Who were those people? Anjali wants to find out.",
          "Wer waren diese Menschen? Mia will es herausfinden.",
          "Kim byli ci ludzie? Zofia chce się dowiedzieć.",
        ),
      ],
      MuseumBoxDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Learning about the past is called *history*.",
          "Das Lernen über die Vergangenheit heißt *Geschichte*.",
          "Poznawanie przeszłości to *historia*.",
        ),
        T(
          "History is the story of how people lived before us.",
          "Geschichte erzählt, wie Menschen vor uns gelebt haben.",
          "Historia opowiada, jak żyli ludzie przed nami.",
        ),
        T(
          "Many bridges, laws and books we use today were made long ago.",
          "Viele Brücken, Gesetze und Bücher von heute haben Menschen vor langer Zeit gemacht.",
          "Wiele mostów, praw i książek, których dziś używamy, zrobili ludzie dawno temu.",
        ),
        T(
          "So history helps us understand the world we live in.",
          "So hilft uns Geschichte, die Welt von heute zu verstehen.",
          "Dzięki temu historia pomaga nam zrozumieć świat, w którym żyjemy.",
        ),
      ],
      HistoryDiagram,
    ),
    animatedBeat(
      [
        T(
          "A clue made at the time is a *primary source*.",
          "Ein Zeugnis aus der Zeit selbst heißt *Primärquelle*.",
          "Ślad z tamtych czasów to *źródło pierwotne*.",
        ),
        T(
          "A diary, a letter or a tool from long ago is one.",
          "Ein Tagebuch, ein Brief oder ein Werkzeug von früher ist eine.",
          "Pamiętnik, list albo narzędzie sprzed wielu lat to właśnie takie źródło.",
        ),
        T(
          "A book written this year about the past is not.",
          "Ein Buch von diesem Jahr über die Vergangenheit ist keine.",
          "Książka z tego roku o przeszłości takim źródłem nie jest.",
        ),
        T(
          "Historians study the past. They look closely at clues.",
          "Historikerinnen und Historiker erforschen die Vergangenheit. Sie schauen Spuren genau an.",
          "Historycy badają przeszłość. Uważnie oglądają ślady.",
        ),
      ],
      PrimarySourceDiagram,
    ),
    animatedBeat(
      [
        T(
          "One person's story can leave things out.",
          "Die Geschichte eines Menschen lässt manchmal etwas weg.",
          "Opowieść jednej osoby może coś pomijać.",
        ),
        T(
          "So historians compare clues from different people.",
          "Darum vergleichen Historiker Spuren von verschiedenen Menschen.",
          "Dlatego historycy porównują ślady od różnych osób.",
        ),
        T(
          "When clues agree, the story is easier to trust.",
          "Wenn die Spuren zusammenpassen, kann man der Geschichte leichter trauen.",
          "Gdy ślady się zgadzają, łatwiej zaufać opowieści.",
        ),
        T(
          "Like detectives, they follow the clues.",
          "Wie Detektive folgen sie den Spuren.",
          "Jak detektywi, podążają śladami.",
        ),
      ],
      CompareDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Some things in the past were good. Some were unfair.",
          "Manches in der Vergangenheit war gut. Manches war ungerecht.",
          "Niektóre rzeczy w przeszłości były dobre. Niektóre były niesprawiedliwe.",
        ),
        T(
          "In Germany and across Europe, remembering together has a name: *Erinnerungskultur*.",
          "In Deutschland und ganz Europa hat gemeinsames Erinnern einen Namen: *Erinnerungskultur*.",
          "W Niemczech i w całej Europie wspólne pamiętanie ma nazwę: *Erinnerungskultur*.",
        ),
        T(
          "It means looking honestly at proud moments and sad moments.",
          "Dazu gehört, stolze und traurige Momente ehrlich anzuschauen.",
          "Chodzi o to, by uczciwie spojrzeć na dumne i smutne chwile.",
        ),
        T(
          "Remembering helps people choose better next time.",
          "Erinnern hilft Menschen, beim nächsten Mal besser zu wählen.",
          "Pamiętanie pomaga ludziom następnym razem wybrać lepiej.",
        ),
      ],
      RememberDiagram,
    ),
    animatedBeat(
      [
        T(
          "History is like a compass for the road ahead.",
          "Geschichte ist wie ein Kompass für den Weg nach vorn.",
          "Historia jest jak kompas na drodze przed nami.",
        ),
        T(
          "It shows which choices helped people work together.",
          "Sie zeigt, welche Entscheidungen Menschen zusammengebracht haben.",
          "Pokazuje, które decyzje pomogły ludziom współpracować.",
        ),
        T(
          "It also shows which choices led to trouble.",
          "Sie zeigt auch, welche Entscheidungen in Schwierigkeiten führten.",
          "Pokazuje też, które decyzje prowadziły do kłopotów.",
        ),
        T(
          "Then we can choose wisely today.",
          "Dann können wir heute klug entscheiden.",
          "Wtedy możemy dziś mądrze wybierać.",
        ),
      ],
      CompassDiagram,
    ),
    animatedBeat(
      [
        T(
          "You are part of history too.",
          "Du bist auch ein Teil der Geschichte.",
          "Ty też jesteś częścią historii.",
        ),
        T(
          "A kind word or a fair rule can ripple forward.",
          "Ein freundliches Wort oder eine faire Regel kann Wellen in die Zukunft schlagen.",
          "Dobre słowo albo sprawiedliwa zasada mogą zataczać fale w przyszłość.",
        ),
        T(
          "One day, someone may look back at what we did.",
          "Eines Tages schaut vielleicht jemand zurück auf das, was wir getan haben.",
          "Pewnego dnia ktoś może spojrzeć wstecz na to, co zrobiliśmy.",
        ),
        T(
          "What will you add to the story?",
          "Was wirst du zur Geschichte hinzufügen?",
          "Co ty dodasz do tej opowieści?",
        ),
      ],
      RipplesDiagram,
    ),
  ],
  toyIntro: T(
    "Match each clue from the museum box to what it can tell us.",
    "Ordne jede Spur aus der Museumskiste dem zu, was sie uns zeigen kann.",
    "Dopasuj każdy ślad z muzealnego pudełka do tego, co może nam pokazać.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What is a primary source?",
        "Was ist eine Primärquelle?",
        "Czym jest źródło pierwotne?",
      ),
      options: [
        {
          text: T(
            "A book written this year about the past",
            "Ein Buch von diesem Jahr über die Vergangenheit",
            "Książką z tego roku o przeszłości",
          ),
        },
        {
          text: T(
            "A diary, letter or tool from the time",
            "Ein Tagebuch, Brief oder Werkzeug aus der Zeit",
            "Pamiętnikiem, listem lub narzędziem z tamtych czasów",
          ),
          correct: true,
        },
        {
          text: T(
            "A story someone made up yesterday",
            "Eine Geschichte, die jemand gestern erfunden hat",
            "Historią, którą ktoś wymyślił wczoraj",
          ),
        },
      ],
      hint: T(
        "A primary source was made at the time you study. A book written later only tells about it.",
        "Eine Primärquelle ist zu der Zeit entstanden, die man erforscht. Ein späteres Buch erzählt nur davon.",
        "Źródło pierwotne powstało w czasach, które badamy. Późniejsza książka tylko o nich opowiada.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why do people remember sad and unfair times honestly?",
        "Warum erinnern sich Menschen ehrlich an traurige und ungerechte Zeiten?",
        "Dlaczego ludzie uczciwie pamiętają smutne i niesprawiedliwe czasy?",
      ),
      options: [
        {
          text: T(
            "So nobody ever talks about it",
            "Damit nie wieder jemand darüber spricht",
            "Żeby nikt nigdy o tym nie mówił",
          ),
        },
        {
          text: T(
            "To forget it as fast as possible",
            "Um es so schnell wie möglich zu vergessen",
            "Żeby jak najszybciej o tym zapomnieć",
          ),
        },
        {
          text: T(
            "To learn from it and choose better",
            "Um daraus zu lernen und besser zu wählen",
            "Żeby się z tego uczyć i wybierać lepiej",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Remembering honestly shows what went wrong, so people can do better next time.",
        "Ehrliches Erinnern zeigt, was schiefging, damit man es beim nächsten Mal besser macht.",
        "Uczciwa pamięć pokazuje, co poszło źle, żeby następnym razem zrobić to lepiej.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Tap the clues that were made at the time. Then press Check.",
        "Tippe auf die Spuren, die zu der Zeit entstanden sind. Dann drücke auf Prüfen.",
        "Dotknij śladów, które powstały w tamtych czasach. Potem naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "A diary and an old shoe were made long ago. A new film or book only tells about the past.",
        "Tagebuch und alter Schuh stammen von früher. Ein neuer Film oder ein neues Buch erzählt nur von der Vergangenheit.",
        "Pamiętnik i stary but pochodzą sprzed wielu lat. Nowy film albo nowa książka tylko opowiada o przeszłości.",
      ),
    },
  ],
  askDad: T(
    "Papa, what is one historical lesson or family story that has guided your decisions in life?",
    "Papa, welche historische Lektion oder Familiengeschichte hat dich in deinem Leben besonders geprägt?",
    "Tato, jaka lekcja z historii lub opowieść rodzinna była dla Ciebie najważniejszym drogowskazem w życiu?",
  ),
  realLife: {
    title: {
      en: "Archives and History Workshops",
      de: "Archive und Geschichtswerkstätten",
      pl: "Archiwa państwowe i pracownie historyczne",
    },
    body: {
      en: "Almost every town in Germany has a municipal archive (Stadtarchiv) where original birth registers, maps, building plans, and council minutes going back centuries are preserved in climate-controlled vaults. Citizen historians and students can visit to examine original primary sources for their own school projects, discovering how world events shaped their own neighborhood.",
      de: "Fast jede Stadt in Deutschland besitzt ein Stadtarchiv, in dem Originalurkunden, Karten und Ratsprotokolle aus vielen Jahrhunderten sicher aufbewahrt werden. Schüler und Bürger können dort historische Originalquellen einsehen und erforschen, wie die Weltgeschichte ihre eigene Nachbarschaft geprägt hat.",
      pl: "Niemal w każdym mieście w Polsce działa archiwum państwowe lub biblioteka z działem starodruków, gdzie przechowuje się oryginalne księgi metrykalne, mapy, plany architektoniczne i kroniki miejskie sprzed wieków. Każdy uczeń i mieszkaniec może bezpłatnie przeglądać zdigitalizowane źródła w serwisie szukajwarchiwach.gov.pl lub odwiedzić czytelnię, by badać historię własnej rodziny i miejscowości.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "The discipline of modern historical methodology is rooted in the systematic analysis and critical cross-referencing of primary sources.",
          de: "Die Methodik der modernen Geschichtswissenschaft beruht auf der systematischen und kritischen Auswertung von Primärquellen.",
          pl: "Metodologia współczesnej historiografii opiera się na krytycznej analizie, weryfikacji i porównywaniu źródeł pierwotnych.",
        },
        source:
          "https://www.historians.org/about-aha-and-membership/aha-history-and-archives/historical-thinking-skills",
      },
      {
        text: {
          en: "The concept of Erinnerungskultur (culture of remembrance) is central to post-war German civic education and democratic political culture.",
          de: "Das Konzept der Erinnerungskultur ist zentraler Bestandteil der demokratischen Bildung und politischen Kultur im Nachkriegsdeutschland.",
          pl: "Pojęcie kultury pamięci (Erinnerungskultur) stanowi fundament nowoczesnej edukacji obywatelskiej i dojrzałej kultury demokratycznej.",
        },
        source: "https://www.bpb.de/themen/erinnerung/",
      },
      {
        text: {
          en: "The UNESCO Recommendation concerning the Protection and Promotion of Museums and Collections underscores museums as places of civic dialogue.",
          de: "Die UNESCO-Empfehlung zum Schutz von Museen und Sammlungen würdigt Museen als Räume des bürgerlichen Dialogs.",
          pl: "Zalecenie UNESCO dotyczące ochrony i promocji muzeów i kolekcji (2015) podkreśla ich rolę jako przestrzeni dialogu społecznego i edukacji.",
        },
        source: "https://unesdoc.unesco.org/ark:/48223/pf0000246331",
      },
      {
        text: {
          en: "The International Council on Archives (ICA) promotes the preservation and accessible use of documentary heritage worldwide.",
          de: "Der Internationale Archivrat (ICA) fördert weltweit den Erhalt und die zugängliche Nutzung des schriftlichen Kulturerbes.",
          pl: "Międzynarodowa Rada Archiwów (ICA) oraz Archiwa Państwowe w Polsce dbają o zachowanie i powszechną dostępność dziedzictwa dokumentacyjnego.",
        },
        source: "https://www.ica.org/en/about-archives",
      },
      {
        text: {
          en: "The Universal Declaration on Cultural Diversity (UNESCO 2001) affirms intercultural heritage as essential for human flourishing.",
          de: "Die Allgemeine Erklärung zur kulturellen Vielfalt (UNESCO 2001) betont das interkulturelle Erbe für das friedliche Zusammenleben.",
          pl: "Powszechna Deklaracja o Różnorodności Kulturowej (UNESCO 2001) uznaje dziedzictwo międzykulturowe za warunek pomyślnego rozwoju ludzkości.",
        },
        source:
          "https://www.unesco.org/en/legal-affairs/unesco-universal-declaration-cultural-diversity",
      },
    ],
    simplified: [
      {
        en: "We explain the nature of primary sources using relatable everyday examples like letters and tools.",
        de: "Wir erklären das Wesen von Primärquellen an alltäglichen Beispielen wie Briefen und Werkzeugen.",
        pl: "Tłumaczymy istotę źródeł pierwotnych na prostych przykładach z życia, takich jak listy i narzędzia.",
      },
      {
        en: "We teach that history is a dynamic method of detective inquiry rather than passive memorization.",
        de: "Wir vermitteln Geschichte als detektivische Forschungsmethode statt als Auswendiglernen von Jahreszahlen.",
        pl: "Uczymy, że historia to fascynujące śledztwo detektywistyczne, a nie nudne wkuwanie dat na pamięć.",
      },
      {
        en: "We show that honest remembrance builds an ethical foundation for democratic responsibility.",
        de: "Wir zeigen, dass aufrichtiges Erinnern das ethische Fundament für demokratische Verantwortung legt.",
        pl: "Pokazujemy, że rzetelna pamięć o przeszłości stanowi etyczny fundament odpowiedzialności obywatelskiej.",
      },
    ],
  },
};
