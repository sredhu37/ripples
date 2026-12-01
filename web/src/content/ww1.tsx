import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  AlliancePromiseDiagram,
  ArmisticeDiagram,
  CrisisDiagram,
  DominoEffectDiagram,
  PeaceTableDiagram,
} from "./ww1.diagrams";
import { Ww1Toy } from "./ww1.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <Ww1Toy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <Ww1Toy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "ww1",
  takeaway: T(
    "Promises can link countries like dominoes. Open talks can help a crisis stop there.",
    "Versprechen können Länder wie Dominosteine verbinden. Offene Gespräche können eine Krise dort stoppen.",
    "Obietnice mogą łączyć państwa jak domino. Otwarte rozmowy mogą zatrzymać kryzys na miejscu.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Put five blocks in a row. Push one block.",
          "Stell fünf Klötze in eine Reihe. Schubse einen Klotz an.",
          "Ustaw pięć klocków w rzędzie. Popchnij jeden klocek.",
        ),
        T(
          "The first block can knock over the next.",
          "Der erste Klotz kann den nächsten umstoßen.",
          "Pierwszy klocek może przewrócić następny.",
        ),
        T(
          "This chain is called a *domino effect*.",
          "Diese Kette heißt *Dominoeffekt*.",
          "Taki łańcuch nazywa się *efektem domina*.",
        ),
        T(
          "Before World War One, Europe had many promises between countries.",
          "Vor dem Ersten Weltkrieg gab es in Europa viele Versprechen zwischen Ländern.",
          "Przed pierwszą wojną światową Europa miała wiele obietnic między państwami.",
        ),
      ],
      DominoEffectDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "These promises were called *alliances*.",
          "Diese Versprechen hießen *Bündnisse*.",
          "Te obietnice nazywano *sojuszami*.",
        ),
        T(
          "If one country was attacked, its allies promised help.",
          "Wurde ein Land angegriffen, versprachen seine Verbündeten Hilfe.",
          "Gdy zaatakowano jedno państwo, sojusznicy obiecywali pomoc.",
        ),
        T(
          "Many leaders thought these promises would keep peace.",
          "Viele führende Politiker glaubten, diese Versprechen würden Frieden sichern.",
          "Wielu przywódców uważało, że te obietnice zachowają pokój.",
        ),
        T(
          "But they linked a local crisis to other countries.",
          "Doch sie verbanden eine lokale Krise mit anderen Ländern.",
          "Lecz łączyły lokalny kryzys z innymi państwami.",
        ),
      ],
      AlliancePromiseDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "In nineteen fourteen, a crisis began in Sarajevo.",
          "Im Jahr neunzehnhundertvierzehn begann eine Krise in Sarajevo.",
          "W roku tysiąc dziewięćset czternastym kryzys zaczął się w Sarajewie.",
        ),
        T(
          "Countries began *mobilization*. They readied soldiers and trains.",
          "Länder begannen die *Mobilmachung*. Sie machten Soldaten und Züge bereit.",
          "Państwa rozpoczęły *mobilizację*. Szykowały żołnierzy i pociągi.",
        ),
        T(
          "The alliances pulled more countries toward war.",
          "Die Bündnisse zogen weitere Länder in Richtung Krieg.",
          "Sojusze wciągnęły kolejne państwa w stronę wojny.",
        ),
        T(
          "World War One had begun.",
          "Der Erste Weltkrieg hatte begonnen.",
          "Zaczęła się pierwsza wojna światowa.",
        ),
      ],
      CrisisDiagram,
    ),
    animatedBeat(
      [
        T(
          "The war lasted four years.",
          "Der Krieg dauerte vier Jahre.",
          "Wojna trwała cztery lata.",
        ),
        T(
          "Many people and places were harmed.",
          "Viele Menschen und Orte nahmen Schaden.",
          "Wielu ludzi i miejsc ucierpiało.",
        ),
        T(
          "In November nineteen eighteen, an *armistice* stopped the fighting on the Western Front.",
          "Im November neunzehnhundertachtzehn stoppte ein *Waffenstillstand* die Kämpfe an der Westfront.",
          "W listopadzie tysiąc dziewięćset osiemnastego *zawieszenie broni* zatrzymało walki na froncie zachodnim.",
        ),
        T(
          "People looked for safer ways to handle disputes.",
          "Menschen suchten sicherere Wege für Streit zwischen Ländern.",
          "Ludzie szukali bezpieczniejszych sposobów na spory między państwami.",
        ),
      ],
      ArmisticeDiagram,
    ),
    animatedBeat(
      [
        T(
          "Countries formed the *League of Nations* in Geneva.",
          "Länder gründeten in Genf den *Völkerbund*.",
          "Państwa utworzyły w Genewie *Ligę Narodów*.",
        ),
        T(
          "It gave countries a place to talk.",
          "Er gab Ländern einen Ort zum Reden.",
          "Dała państwom miejsce do rozmowy.",
        ),
        T(
          "Talking cannot fix every problem.",
          "Reden kann nicht jedes Problem lösen.",
          "Rozmowa nie rozwiąże każdego problemu.",
        ),
        T(
          "But open talks can stop a crisis from spreading.",
          "Doch offene Gespräche können eine Krise am Ausbreiten hindern.",
          "Otwarte rozmowy mogą powstrzymać rozchodzenie się kryzysu.",
        ),
      ],
      PeaceTableDiagram,
    ),
  ],
  toyIntro: T(
    "Start a small crisis. Then open a talk table to stop the chain.",
    "Starte eine kleine Krise. Öffne dann einen Gesprächstisch und stoppe die Kette.",
    "Rozpocznij mały kryzys. Potem otwórz stół rozmów, aby zatrzymać łańcuch.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why did a crisis spread in nineteen fourteen?",
        "Warum breitete sich eine Krise neunzehnhundertvierzehn aus?",
        "Dlaczego kryzys rozprzestrzenił się w tysiąc dziewięćset czternastym?",
      ),
      options: [
        {
          text: T("Everyone lost their maps", "Alle verloren ihre Karten", "Wszyscy zgubili mapy"),
        },
        {
          text: T(
            "Alliances pulled more countries in",
            "Bündnisse zogen weitere Länder hinein",
            "Sojusze wciągnęły kolejne państwa",
          ),
          correct: true,
        },
        {
          text: T("Trains stopped running", "Züge fuhren nicht mehr", "Pociągi przestały jeździć"),
        },
      ],
      hint: T(
        "The promises linked countries together like dominoes.",
        "Die Versprechen verbanden Länder wie Dominosteine.",
        "Obietnice połączyły państwa jak domino.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What did an armistice do?",
        "Was tat ein Waffenstillstand?",
        "Co zrobiło zawieszenie broni?",
      ),
      options: [
        {
          text: T("It made a new alliance", "Er schuf ein neues Bündnis", "Stworzyło nowy sojusz"),
        },
        {
          text: T("It started the crisis", "Er begann die Krise", "Rozpoczęło kryzys"),
        },
        {
          text: T(
            "It stopped fighting on the Western Front",
            "Er stoppte Kämpfe an der Westfront",
            "Zatrzymało walki na froncie zachodnim",
          ),
          correct: true,
        },
      ],
      hint: T(
        "An armistice stopped fighting. It did not solve every problem.",
        "Ein Waffenstillstand stoppte Kämpfe. Er löste nicht jedes Problem.",
        "Zawieszenie broni zatrzymało walki. Nie rozwiązało wszystkich problemów.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Keep the blocks standing when the crisis starts. Then press check.",
        "Sorge dafür, dass die Klötze stehen bleiben, wenn die Krise beginnt. Dann tippe auf Prüfen.",
        "Zadbaj, by klocki stały dalej, gdy zacznie się kryzys. Potem naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Open the talk table first. Then start the crisis and watch. Talking gives countries a place to stop it.",
        "Öffne zuerst den Gesprächstisch. Starte dann die Krise und sieh zu. Beim Reden können Länder sie stoppen.",
        "Najpierw otwórz stół rozmów. Potem zacznij kryzys i patrz. Przy rozmowie państwa mogą go zatrzymać.",
      ),
    },
  ],
  askDad: T(
    "Papa, how can talking early stop a small disagreement from growing?",
    "Papa, wie kann frühes Reden verhindern, dass ein kleiner Streit größer wird?",
    "Tato, jak wczesna rozmowa może zatrzymać mały konflikt, zanim urośnie?",
  ),
  realLife: {
    title: {
      en: "The Peace Palace in The Hague",
      de: "Der Friedenspalast in Den Haag",
      pl: "Pałac Pokoju w Hadze i odzyskanie niepodległości",
    },
    body: {
      en: "Following the Hague Peace Conferences and World War 1, the Peace Palace (Vredespaleis) was opened in The Hague. Today it houses the International Court of Justice (ICJ), the highest judicial organ of the United Nations, where border treaties and international law questions are argued by jurists rather than armies.",
      de: "Nach den Haager Friedenskonferenzen und dem Ersten Weltkrieg wurde der Friedenspalast in Den Haag eröffnet. Heute beherbergt er den Internationalen Gerichtshof (IGH) der Vereinten Nationen, wo Grenzverträge und Rechtsfragen von Juristen statt von Armeen verhandelt werden.",
      pl: "Koniec I wojny światowej 11 listopada 1918 roku przyniósł upadek wielkich cesarstw zaborczych i umożliwił powrót niepodległej Polski na mapę Europy po 123 latach niewoli. W tym samym czasie w Europie zrozumiano potrzebę stworzenia stałych instytucji prawa międzynarodowego. W Pałacu Pokoju w Hadze mieści się Międzynarodowy Trybunał Sprawiedliwości ONZ, w którym sędziowie i dyplomaci rozstrzygają spory graniczne za pomocą kodeksów, a nie armat.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "The Triple Entente and the Triple Alliance divided the major European powers into opposing military blocs prior to 1914.",
          de: "Die Triple Entente und der Dreibund spalteten die europäischen Großmächte vor 1914 in verfeindete Blöcke.",
          pl: "Trójprzymierze i Trójporozumienie (Ententa) podzieliły mocarstwa europejskie przed 1914 rokiem na dwa zbrojne bloki.",
        },
        source: "https://www.britannica.com/event/World-War-I/The-initial-stages-of-the-war",
      },
      {
        text: {
          en: "The assassination of Archduke Franz Ferdinand in Sarajevo triggered a rapid escalation of ultimatums and general mobilizations.",
          de: "Das Attentat von Sarajevo führte zu einer raschen Eskalation von Ultimaten und Generalmobilmachungen.",
          pl: "Zamach na arcyksięcia Franciszka Ferdynanda w Sarajewie uruchomił lawinę ultimatum dyplomatycznych i powszechnej mobilizacji armii.",
        },
        source: "https://www.britannica.com/event/assassination-of-Franz-Ferdinand",
      },
      {
        text: {
          en: "The Armistice of 11 November 1918 ended hostilities on the Western Front, coming into effect at 11:00 a.m. Paris time.",
          de: "Der Waffenstillstand vom 11. November 1918 beendete die Kämpfe an der Westfront um 11:00 Uhr Pariser Zeit.",
          pl: "Rozejm w Compiègne z 11 listopada 1918 roku zakończył działania wojenne na froncie zachodnim o godzinie 11:00, stając się dniem odzyskania niepodległości przez Polskę.",
        },
        source: "https://www.britannica.com/event/Armistice",
      },
      {
        text: {
          en: "The Covenant of the League of Nations was integrated into the Treaty of Versailles in 1919 with its headquarters located in Geneva.",
          de: "Die Satzung des Völkerbundes wurde 1919 in den Versailler Vertrag aufgenommen, mit Sitz in Genf.",
          pl: "Pakt Ligi Narodów został włączony do traktatu wersalskiego w 1919 roku, a główną siedzibą organizacji została szwajcarska Genewa.",
        },
        source: "https://www.ungeneva.org/en/about/league-of-nations",
      },
      {
        text: {
          en: "The Peace Palace in The Hague was completed in 1913 to serve as the seat of the Permanent Court of Arbitration.",
          de: "Der Friedenspalast in Den Haag wurde 1913 vollendet und dient als Sitz des Ständigen Schiedshofs und des IGH.",
          pl: "Pałac Pokoju w Hadze ukończony w 1913 roku stanowi siedzibę Stałego Trybunału Rozjemczego oraz Międzynarodowego Trybunału Sprawiedliwości.",
        },
        source: "https://www.vredespaleis.nl/building/history/?lang=en",
      },
    ],
    simplified: [
      {
        en: "We explain the outbreak of war as a mechanical failure of secret alliance tripwires and rigid mobilization plans.",
        de: "Wir erklären den Kriegsausbruch als verhängnisvolles Versagen geheimer Bündnisse und starrer Pläne.",
        pl: "Wyjaśniamy wybuch wojny jako fatalny skutek tajnych sojuszy i sztywnych wojskowych planów mobilizacyjnych.",
      },
      {
        en: "We focus on the breakdown and subsequent rebuilding of international diplomatic mechanisms.",
        de: "Wir beleuchten das Scheitern und den Wiederaufbau diplomatischer Institutionen.",
        pl: "Skupiamy się na załamaniu, a następnie próbie odbudowy międzynarodowych mechanizmów dyplomacji.",
      },
      {
        en: "We strictly avoid graphic depictions of bodily trauma, highlighting instead the imperative of peaceful dispute arbitration.",
        de: "Wir verzichten auf drastische Bilder und betonen die Bedeutung friedlicher Schlichtung von Streitigkeiten.",
        pl: "Unikamy drastycznych opisów wojennych, akcentując konieczność pokojowego rozstrzygania sporów.",
      },
    ],
  },
};
