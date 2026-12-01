import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  AkbarDiagram,
  FairRulerDiagram,
  HouseOfWisdomDiagram,
  MixDiagram,
  RealmDiagram,
  RoadDiagram,
} from "./mughals.diagrams";
import { MughalsToy } from "./mughals.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <MughalsToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <MughalsToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "mughals",
  takeaway: T(
    "Akbar listened to wise people of many faiths. When people listen to each other, they can make new and beautiful things.",
    "Akbar hörte Gelehrten vieler Glaubensrichtungen zu. Wenn Menschen einander zuhören, können sie Neues und Schönes schaffen.",
    "Akbar słuchał mądrych ludzi różnych wyznań. Gdy ludzie słuchają się nawzajem, mogą tworzyć nowe i piękne rzeczy.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "In the sixteenth century, the Mughal family built a big realm in South Asia.",
          "Im sechzehnten Jahrhundert baute die Mogul-Familie ein großes Reich in Südasien.",
          "W szesnastym wieku rodzina Mogołów zbudowała wielkie państwo w Azji Południowej.",
        ),
        T(
          "A realm with many lands and one ruler is called an *empire*.",
          "Ein Reich mit vielen Ländern und einem Herrscher heißt *Großreich*.",
          "Państwo z wieloma krajami i jednym władcą to *imperium*.",
        ),
        T(
          "It joined mountains, river valleys and ports by the sea.",
          "Es verband Berge, Flusstäler und Häfen am Meer.",
          "Łączyło góry, doliny rzek i porty nad morzem.",
        ),
        T(
          "Craftspeople carved red sandstone palaces and wove very fine cotton cloth.",
          "Handwerker meißelten Paläste aus rotem Sandstein und woben feinen Baumwollstoff.",
          "Rzemieślnicy rzeźbili pałace z czerwonego piaskowca i tkali bardzo cienką bawełnę.",
        ),
      ],
      RealmDiagram,
    ),
    animatedBeat(
      [
        T(
          "Emperor Akbar ruled this empire.",
          "Kaiser Akbar herrschte über dieses Großreich.",
          "Cesarz Akbar rządził tym imperium.",
        ),
        T(
          "He knew that force alone cannot keep a realm strong.",
          "Er wusste: Gewalt allein hält ein Reich nicht stark.",
          "Wiedział, że sama siła nie utrzyma państwa w mocy.",
        ),
        T(
          "A strong realm needs fair laws, fair taxes and honest helpers.",
          "Ein starkes Reich braucht gerechte Gesetze, faire Steuern und ehrliche Helfer.",
          "Silne państwo potrzebuje sprawiedliwych praw, słusznych podatków i rzetelnych pomocników.",
        ),
      ],
      AkbarDiagram,
    ),
    animatedBeat(
      [
        T(
          "Akbar ended a special tax on pilgrims, people who travel to holy places.",
          "Akbar schaffte eine Sondersteuer für Pilger ab, Menschen, die zu heiligen Orten reisen.",
          "Akbar zniósł specjalny podatek dla pielgrzymów, czyli ludzi, którzy wędrują do świętych miejsc.",
        ),
        T(
          "He welcomed clever advisors from every background.",
          "Er begrüßte kluge Berater ganz verschiedener Herkunft.",
          "Zaprosił do rady mądrych doradców z różnych środowisk.",
        ),
        T(
          "He believed truth is like a diamond with many shining sides.",
          "Er glaubte: Die Wahrheit ist wie ein Diamant mit vielen glänzenden Seiten.",
          "Wierzył, że prawda jest jak diament o wielu lśniących ściankach.",
        ),
      ],
      FairRulerDiagram,
    ),
    animatedBeat(
      [
        T(
          "In Fatehpur Sikri, Akbar built the *Ibadat Khana*, the House of Wisdom.",
          "In Fatehpur Sikri baute Akbar das *Ibadat Khana*, das Haus der Weisheit.",
          "W Fatehpur Sikri Akbar wzniósł *Ibadat Chana*, czyli Dom Mądrości.",
        ),
        T(
          "He invited scholars of Hinduism, Islam, Christianity, Jainism and Zoroastrianism to meet.",
          "Er lud Gelehrte des Hinduismus, des Islam, des Christentums, des Jainismus und des Zoroastrismus ein.",
          "Zaprosił mędrców hinduizmu, islamu, chrześcijaństwa, dżinizmu i zaratusztrianizmu na spotkania.",
        ),
        T(
          "Every Thursday evening, they talked about justice and what is right.",
          "Jeden Donnerstagabend sprachen sie am Tisch über Gerechtigkeit und darüber, was richtig ist.",
          "W każdy czwartkowy wieczór rozmawiali przy stole o sprawiedliwości i o tym, co jest dobre.",
        ),
        T(
          "Respecting people who believe different things is called *tolerance*.",
          "Menschen zu achten, die anders glauben, heißt *Toleranz*.",
          "Szanowanie ludzi, którzy wierzą inaczej, to *tolerancja*.",
        ),
      ],
      HouseOfWisdomDiagram,
    ),
    animatedBeat(
      [
        T(
          "Builders improved the Grand Trunk Road. It ran for thousands of kilometers.",
          "Bauleute bauten die Grand Trunk Road aus. Sie war tausende Kilometer lang.",
          "Budowniczowie rozbudowali trakt Grand Trunk Road. Miał tysiące kilometrów długości.",
        ),
        T(
          "Along it stood shady rest houses and wells. Horse messengers rode between towns.",
          "Entlang der Straße standen schattige Rasthäuser und Brunnen. Berittene Boten ritten zwischen den Städten.",
          "Wzdłuż drogi stały zacienione zajazdy i studnie. Konni posłańcy jeździli między miastami.",
        ),
        T(
          "Merchants carried spices, tea, indigo and silk without fear of bandits.",
          "Kaufleute transportierten Gewürze, Tee, Indigo und Seide ohne Angst vor Räubern.",
          "Kupcy wozili przyprawy, herbatę, indygo i jedwab bez strachu przed rozbójnikami.",
        ),
        T(
          "South Asia made nearly a quarter of all goods on Earth.",
          "Südasien stellte damals fast ein Viertel aller Waren der Erde her.",
          "Azja Południowa wytwarzała wtedy prawie jedną czwartą wszystkich towarów na Ziemi.",
        ),
      ],
      RoadDiagram,
    ),
    animatedBeat(
      [
        T(
          "Persian, Indian and Central Asian ideas mixed together in new ways.",
          "Persische, indische und zentralasiatische Ideen vermischten sich auf neue Weise.",
          "Perskie, indyjskie i środkowoazjatyckie pomysły mieszały się na nowe sposoby.",
        ),
        T(
          "Mixing ideas into something new is called *synthesis*.",
          "Wenn aus gemischten Ideen etwas Neues wird, heißt das *Verschmelzung*.",
          "Mieszanie pomysłów w coś nowego to *synteza*.",
        ),
        T(
          "You can see it in the Taj Mahal.",
          "Du kannst es am Taj Mahal sehen.",
          "Widać to w Tadż Mahal.",
        ),
        T(
          "Poets, musicians and painters shared styles. They made new songs and tiny paintings.",
          "Dichter, Musiker und Maler tauschten Stile aus. Es entstanden neue Lieder und kleine Gemälde.",
          "Poeci, muzycy i malarze wymieniali się stylami. Powstały nowe melodie i miniatury.",
        ),
        T(
          "Societies flourish when they open their doors and listen to each other.",
          "Gesellschaften blühen auf, wenn sie ihre Türen öffnen und einander zuhören.",
          "Społeczeństwa rozkwitają, gdy otwierają drzwi i słuchają się nawzajem.",
        ),
      ],
      MixDiagram,
    ),
  ],
  toyIntro: T(
    "Invite four wise people to the council table. Then choose how Akbar leads.",
    "Lade vier Gelehrte an den Beratungstisch ein. Wähle dann, wie Akbar führt.",
    "Zaproś czworo mędrców do stołu rady. Potem wybierz, jak rządzi Akbar.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why did Akbar build the Ibadat Khana?",
        "Warum baute Akbar das Ibadat Khana?",
        "Dlaczego Akbar zbudował Ibadat Chana?",
      ),
      options: [
        {
          text: T(
            "To challenge neighboring kings to arm wrestling",
            "Um Nachbarkönige zum Armdrücken herauszufordern",
            "Żeby wyzywać sąsiednich królów na siłowanie na rękę",
          ),
        },
        {
          text: T(
            "To invite wise people of many faiths to talk together",
            "Um kluge Menschen vieler Glaubensrichtungen zum Gespräch einzuladen",
            "Żeby zaprosić mądrych ludzi różnych wyznań do rozmowy",
          ),
          correct: true,
        },
        {
          text: T(
            "To count how many gold coins fit in a teapot",
            "Um zu zählen, wie viele Goldmünzen in eine Teekanne passen",
            "Żeby policzyć, ile złotych monet zmieści się w dzbanku",
          ),
        },
      ],
      hint: T(
        "Akbar wanted to learn from people with different beliefs.",
        "Akbar wollte von Menschen mit anderen Überzeugungen lernen.",
        "Akbar chciał uczyć się od ludzi o innych przekonaniach.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What does cultural synthesis mean?",
        "Was bedeutet kulturelle Verschmelzung?",
        "Co oznacza synteza kulturowa?",
      ),
      options: [
        {
          text: T(
            "Everyone has to wear the same grey hat",
            "Alle müssen denselben grauen Hut tragen",
            "Wszyscy muszą nosić taką samą szarą czapkę",
          ),
        },
        {
          text: T(
            "All books are locked in a chest under the sea",
            "Alle Bücher werden in einer Truhe unter dem Meer eingeschlossen",
            "Wszystkie książki zamyka się w skrzyni pod morzem",
          ),
        },
        {
          text: T(
            "Ideas from different cultures mix into something new",
            "Ideen verschiedener Kulturen vermischen sich zu etwas Neuem",
            "Pomysły z różnych kultur mieszają się w coś nowego",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Think of Persian domes, Indian stone carving and new music joining together.",
        "Denk an persische Kuppeln, indische Steinmetzkunst und Musik, die zusammenkommen.",
        "Pomyśl o perskich kopułach, indyjskiej rzeźbie w kamieniu i muzyce, które się połączyły.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Seat all four wise people and pick how Akbar leads to build harmony.",
        "Setze alle vier Gelehrten an den Tisch und wähle, wie Akbar führt, damit Eintracht entsteht.",
        "Posadź czworo mędrców przy stole i wybierz, jak rządzi Akbar, by powstała zgoda.",
      ),
      Widget,
      hint: T(
        "Seat all four wise people, choose Listen and Learn Together, then press Check.",
        "Setze alle vier Gelehrten an den Tisch, wähle Zuhören und gemeinsam lernen und tippe auf Prüfen.",
        "Posadź wszystkich czworo mędrców, wybierz Słuchaj i ucz się wspólnie i naciśnij Sprawdź.",
      ),
    },
  ],
  askDad: T(
    "Papa, how did leaders like Akbar learn to bring people of different beliefs together peacefully?",
    "Papa, wie haben Herrscher wie Akbar gelernt, Menschen mit verschiedenen Ansichten friedlich zu vereinen?",
    "Tato, jak dawni władcy potrafili łączyć ludzi o zupełnie odmiennych poglądach i wyznaniach?",
  ),
  realLife: {
    title: {
      en: "The Architectural and Trade Legacy of the Mughals",
      de: "Mogul-Kunst in deutschen Museen",
      pl: "Sztuka i dyplomacja Mogołów w zbiorach polskich",
    },
    body: {
      en: "The Mughal era left monuments like the Taj Mahal in Agra, the Red Fort in Delhi, and Fatehpur Sikri. It also made India the epicenter of pre-industrial global trade, producing fine calico cotton and silk fabrics sought by European and Asian merchants across maritime and overland routes.",
      de: "Museen in Berlin und München bewahren wunderschöne Mogul-Miniaturgemälde, handgeknöpfte Teppiche und Astrolabien auf. Das Museum für Islamische Kunst in Berlin zeigt, wie Handelsrouten im 17. Jahrhundert deutsche Kaufleute mit Mogul-Baumwollwebern verbanden.",
      pl: "Kunsztowne dzieła rzemiosła, dywany oraz jedwabie z epoki Mogołów docierały do dawnej Rzeczypospolitej szlakami handlowymi przez Persję i Imperium Osmańskie. W zbiorach Muzeum Narodowego w Warszawie i Krakowie (Muzeum Książąt Czartoryskich) zachowały się wspaniałe orientalne tkaniny, pasy jedwabne oraz szable z damasceńskiej stali wysadzane klejnotami, które polska szlachta ceniła jako symbol wykwintnego gustu.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "The Mughal Empire governed over one hundred million people across South Asia at its height in the seventeenth century.",
          de: "Das Mogulreich regierte auf seinem Höhepunkt im 17. Jahrhundert über hundert Millionen Menschen in Südasien.",
          pl: "Imperium Mogołów u szczytu swojego rozwoju w XVII wieku obejmowało ponad sto milionów mieszkańców na subkontynencie indyjskim.",
        },
        source: "https://www.britannica.com/summary/Mughal-Dynasty",
      },
      {
        text: {
          en: "Emperor Akbar established the Ibadat Khana at Fatehpur Sikri in 1575 for philosophical and interfaith discussions.",
          de: "Kaiser Akbar gründete 1575 das Ibadat Khana in Fatehpur Sikri für philosophische und religiöse Gespräche.",
          pl: "Cesarz Akbar wzniósł w 1575 r. w Fatehpur Sikri Dom Mądrości (Ibadat Chana), gdzie mędrcy różnych tradycji prowadzili otwarte dysputy filozoficzne.",
        },
        source: "https://www.britannica.com/biography/Akbar",
      },
      {
        text: {
          en: "Mughal South Asia produced approximately twenty-four percent of global manufacturing output prior to European colonization.",
          de: "Das Mogul-Reich erwirtschaftete vor der Kolonialisierung rund 24 Prozent der weltweiten Produktion.",
          pl: "Według badań historyków gospodarczych Indie w epoce Mogołów wytwarzały blisko 24 procent światowej produkcji manufakturowej, głównie tkanin bawełnianych.",
        },
        source:
          "https://www.cambridge.org/core/books/cambridge-economic-history-of-india/mughal-economy/1C3C62F5290D5EEF565158A55BBE0E78",
      },
      {
        text: {
          en: "The Grand Trunk Road was upgraded with regular caravan serais, mile markers, and security patrols connecting Bengal to Kabul.",
          de: "Die Grand Trunk Road wurde mit Rasthäusern, Meilensteinen und Wachposten von Bengalen bis Kabul ausgebaut.",
          pl: "Trakt Grand Trunk Road wyposażono w gęstą sieć karawanserajów, studni, słupów milowych i strażnic, łącząc Bengal z Kabulem.",
        },
        source: "https://whc.unesco.org/en/tentativelists/5492/",
      },
      {
        text: {
          en: "Mughal architecture synthesized Persian geometric domes with traditional Indian sandstone masonry and lotus carvings.",
          de: "Die Mogul-Architektur verband persische Kuppelformen mit indischer Sandstein-Baukunst und Lotusmotiven.",
          pl: "Architektura Mogołów połączyła perskie motywy kopuł i łuków z indyjską tradycją rzeźby w piaskowcu i marmurze, czego szczytem stał się Tadź Mahal.",
        },
        source: "https://whc.unesco.org/en/list/252/",
      },
    ],
    simplified: [
      {
        en: "We focus on administration, dialogue, and public infrastructure rather than military campaigns.",
        de: "Wir betonen Verwaltung, Dialog und Infrastruktur statt militärischer Feldzüge.",
        pl: "Skupiamy się na administracji, dialogu mędrców i drogach handlowych, a nie na wojnach.",
      },
      {
        en: "We explain Akbar's council table as a model for how diverse communities solve problems peacefully.",
        de: "Wir zeigen Akbars Beratungstisch als Vorbild für friedliche Verständigung verschiedener Gemeinschaften.",
        pl: "Przedstawiamy stół rady Akbara jako przykład pokojowego rozwiązywania sporów w zróżnicowanym społeczeństwie.",
      },
      {
        en: "We highlight shared craftsmanship, astronomy, and trade connecting continents.",
        de: "Wir heben gemeinsames Handwerk, Astronomie und den weltweiten Handel hervor.",
        pl: "Podkreślamy rolę rzemiosła, nauki i handlu łączącego różne części świata.",
      },
    ],
  },
};
