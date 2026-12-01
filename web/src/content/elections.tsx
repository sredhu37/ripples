import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BoothDiagram,
  BoxDiagram,
  CountDiagram,
  DebateDiagram,
  PeaceDiagram,
  PrinciplesDiagram,
  TimberDiagram,
} from "./elections.diagrams";
import { ElectionsToy } from "./elections.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <ElectionsToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <ElectionsToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "elections",
  takeaway: T(
    "In an election, every grown-up gets one equal vote. Votes are secret, counted openly, and the most votes wins.",
    "Bei einer Wahl hat jeder Erwachsene eine gleiche Stimme. Die Wahl ist geheim, die Stimmen werden offen gezählt, und die meisten Stimmen gewinnen.",
    "W wyborach każdy dorosły ma jeden równy głos. Głosowanie jest tajne, głosy liczy się jawnie, a wygrywa najwięcej głosów.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Ripple Town has timber for only one big building this season.",
          "Ripple Town hat in dieser Saison nur Holz für ein großes Gebäude.",
          "Ripple Town ma w tym sezonie drewno tylko na jeden duży budynek.",
        ),
        T(
          "Moss wants a harbor pier, so fishing boats can dock safely.",
          "Moss möchte einen Hafenanleger, damit Fischerboote sicher anlegen können.",
          "Moss chce pomost w porcie, żeby łodzie rybackie mogły bezpiecznie cumować.",
        ),
        T(
          "Pip wants a shady market pavilion, with room for stalls and play.",
          "Pip möchte einen schattigen Marktpavillon mit Platz für Stände und zum Spielen.",
          "Pip chce zacieniony pawilon targowy, z miejscem na stragany i zabawę.",
        ),
        T(
          "Both ideas are good, but the town can only pick one.",
          "Beide Ideen sind gut, aber der Ort kann nur eine auswählen.",
          "Oba pomysły są dobre, ale miasteczko może wybrać tylko jeden.",
        ),
      ],
      TimberDiagram,
    ),
    animatedBeat(
      [
        T(
          "Some villagers start to shout, each hoping to be heard the most.",
          "Manche Leute fangen an zu rufen. Jeder will am lautesten gehört werden.",
          "Niektórzy mieszkańcy zaczynają krzyczeć. Każdy chce być słyszany najgłośniej.",
        ),
        T(
          "But the loudest voice does not show what the whole town wants.",
          "Aber die lauteste Stimme zeigt nicht, was der ganze Ort will.",
          "Ale najgłośniejszy głos nie pokazuje, czego chce całe miasteczko.",
        ),
        T(
          "There is a fairer way. It is called an *election*.",
          "Es gibt einen faireren Weg. Er heißt *Wahl*.",
          "Jest sprawiedliwszy sposób. Nazywa się *wybory*.",
        ),
        T(
          "Each grown-up gets one vote, and every vote counts the same.",
          "Jeder Erwachsene hat eine Stimme, und jede Stimme zählt gleich viel.",
          "Każdy dorosły ma jeden głos, a każdy głos liczy się tak samo.",
        ),
      ],
      DebateDiagram,
    ),
    animatedBeat(
      [
        T(
          "On voting day, the town sets up a booth with a curtain.",
          "Am Wahltag baut der Ort eine Kabine mit Vorhang auf.",
          "W dniu wyborów miasteczko ustawia kabinę z zasłoną.",
        ),
        T(
          "Each person steps in alone and marks a paper, called a *ballot*.",
          "Jeder geht allein hinein und kreuzt einen Zettel an, den man *Stimmzettel* nennt.",
          "Każdy wchodzi sam i zaznacza swój wybór na kartce, czyli *karcie do głosowania*.",
        ),
        T(
          "Nobody can peek. This is a *secret ballot*.",
          "Niemand kann hineinschauen. Das ist eine *geheime Wahl*.",
          "Nikt nie może podglądać. To jest *tajne głosowanie*.",
        ),
        T(
          "So nobody can push you to choose something you do not want.",
          "So kann dich niemand drängen, etwas zu wählen, das du nicht willst.",
          "Dzięki temu nikt nie może cię zmusić do wyboru, którego nie chcesz.",
        ),
      ],
      BoothDiagram,
    ),
    animatedBeat(
      [
        T(
          "Each voter folds the ballot and drops it in the locked box.",
          "Jeder faltet den Stimmzettel und wirft ihn in die verschlossene Wahlurne.",
          "Każdy składa kartę i wrzuca ją do zamkniętej urny.",
        ),
        T(
          "Finn, Bea, Sam, Luca and Maya each put in one ballot.",
          "Finn, Bea, Sam, Luca und Maya werfen je einen Stimmzettel ein.",
          "Finn, Bea, Sam, Luca i Maya wrzucają po jednej karcie.",
        ),
        T(
          "Five ballots are now inside, and nobody knows whose is whose.",
          "Jetzt liegen fünf Stimmzettel drin, und niemand weiß, welcher von wem ist.",
          "W środku jest już pięć kart i nikt nie wie, czyja jest która.",
        ),
      ],
      BoxDiagram,
    ),
    animatedBeat(
      [
        T(
          "Then the box is opened in front of everyone.",
          "Dann wird die Urne vor allen geöffnet.",
          "Potem urnę otwiera się na oczach wszystkich.",
        ),
        T(
          "Each ballot is read out loud and counted on the board.",
          "Jeder Stimmzettel wird laut vorgelesen und an der Tafel gezählt.",
          "Każdą kartę odczytuje się głośno i liczy na tablicy.",
        ),
        T(
          "Three ballots say harbor pier. Two say market pavilion.",
          "Drei Stimmzettel sagen Hafenanleger. Zwei sagen Marktpavillon.",
          "Trzy karty mówią: pomost. Dwie mówią: pawilon.",
        ),
        T(
          "The pier has more votes. That is the *majority*, so the pier wins.",
          "Der Anleger hat mehr Stimmen. Das ist die *Mehrheit*, also gewinnt der Anleger.",
          "Pomost ma więcej głosów. To jest *większość*, więc pomost wygrywa.",
        ),
      ],
      CountDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pip is a little sad. But the count was open and honest.",
          "Pip ist ein bisschen traurig. Aber die Zählung war offen und ehrlich.",
          "Pipowi jest trochę smutno. Ale liczenie było jawne i uczciwe.",
        ),
        T(
          "Everyone could watch, so everyone can trust the result.",
          "Alle konnten zusehen, also können alle dem Ergebnis vertrauen.",
          "Wszyscy mogli patrzeć, więc wszyscy mogą zaufać wynikowi.",
        ),
        T(
          "Pip smiles and offers to help build the pier.",
          "Pip lächelt und bietet an, beim Bau des Anlegers zu helfen.",
          "Pip uśmiecha się i proponuje pomoc przy budowie pomostu.",
        ),
      ],
      PeaceDiagram,
    ),
    animatedBeat(
      [
        T(
          "Elections also choose leaders, like a mayor.",
          "Mit Wahlen wählt man auch Anführer, zum Beispiel einen Bürgermeister.",
          "Wybory służą też do wyboru przywódców, na przykład burmistrza.",
        ),
        T(
          "A leader is chosen for a set time. Then people can choose again.",
          "Anführer werden für eine feste Zeit gewählt. Danach kann man neu wählen.",
          "Przywódcę wybiera się na określony czas. Potem można wybierać znowu.",
        ),
        T(
          "Fair elections have equal votes, secret ballots and no pressure.",
          "Faire Wahlen haben gleiche Stimmen, geheime Wahl und keinen Druck.",
          "Uczciwe wybory mają równe głosy, tajne głosowanie i brak nacisku.",
        ),
      ],
      PrinciplesDiagram,
    ),
  ],
  toyIntro: T(
    "Five villagers have voted. Tap one to change a vote and see who wins.",
    "Fünf Leute haben gewählt. Tippe auf eine Person, ändere eine Stimme und sieh, wer gewinnt.",
    "Pięcioro mieszkańców zagłosowało. Dotknij jednego, zmień głos i zobacz, kto wygrywa.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why does the voting booth have a curtain?",
        "Warum hat die Wahlkabine einen Vorhang?",
        "Dlaczego kabina do głosowania ma zasłonę?",
      ),
      options: [
        {
          text: T(
            "So the ballots stay warm",
            "Damit die Stimmzettel warm bleiben",
            "Żeby karty były ciepłe",
          ),
        },
        {
          text: T(
            "So nobody sees your choice or pushes you",
            "Damit niemand deine Wahl sieht oder dich drängt",
            "Żeby nikt nie widział twojego wyboru ani cię nie naciskał",
          ),
          correct: true,
        },
        {
          text: T(
            "So voters can play hide and seek",
            "Damit man darin Verstecken spielen kann",
            "Żeby można było bawić się w chowanego",
          ),
        },
      ],
      hint: T(
        "A curtain keeps your choice secret. Then nobody can push you to choose something else.",
        "Der Vorhang hält deine Wahl geheim. Dann kann dich niemand drängen, etwas anderes zu wählen.",
        "Zasłona chroni twój wybór. Dzięki niej nikt nie może cię zmusić do czegoś innego.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Two projects get different numbers of votes. Which project wins?",
        "Zwei Projekte bekommen unterschiedlich viele Stimmen. Welches gewinnt?",
        "Dwa projekty dostają różną liczbę głosów. Który wygrywa?",
      ),
      options: [
        {
          text: T(
            "The one the loudest person likes",
            "Das, das die lauteste Person mag",
            "Ten, który lubi najgłośniejsza osoba",
          ),
        },
        {
          text: T(
            "The one that was suggested first",
            "Das, das zuerst vorgeschlagen wurde",
            "Ten, który zaproponowano pierwszy",
          ),
        },
        {
          text: T(
            "The one with the most votes",
            "Das mit den meisten Stimmen",
            "Ten, który ma najwięcej głosów",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Every vote counts the same. The project with the most votes wins.",
        "Jede Stimme zählt gleich viel. Das Projekt mit den meisten Stimmen gewinnt.",
        "Każdy głos liczy się tak samo. Wygrywa projekt z największą liczbą głosów.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "The pier is ahead. Change votes so the market pavilion wins, then press Check.",
        "Der Anleger liegt vorn. Ändere Stimmen, damit der Marktpavillon gewinnt, und drücke Prüfen.",
        "Pomost prowadzi. Zmień głosy tak, żeby wygrał pawilon targowy, i naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "The pier has three votes and the pavilion has two. Switch one voter to the pavilion and it wins.",
        "Der Anleger hat drei Stimmen, der Pavillon zwei. Wechsle eine Person zum Pavillon, dann gewinnt er.",
        "Pomost ma trzy głosy, pawilon dwa. Zmień jeden głos na pawilon, a on wygra.",
      ),
    },
  ],
  askDad: T(
    "Papa, why is it so important that nobody is allowed to look at your ballot when you vote behind the curtain?",
    "Papa, warum ist es so wichtig, dass niemand auf deinen Stimmzettel schauen darf, wenn du hinter dem Vorhang wählst?",
    "Tato, dlaczego to takie ważne, by nikt nie mógł podglądać twojej karty, gdy głosujesz za zasłoną?",
  ),
  realLife: {
    title: {
      en: "General Elections to the Lok Sabha in India",
      de: "Wahlen zum Deutschen Bundestag",
      pl: "Wybory do Sejmu i Senatu w Polsce",
    },
    body: {
      en: "India conducts the world's largest democratic election with nearly a billion eligible voters. The independent Election Commission of India (ECI), established under Article 324 of the Constitution, oversees universal adult suffrage, secret voting via Electronic Voting Machines (EVMs with paper audit trail VVPAT), and peaceful transfer of power.",
      de: "Alle vier Jahre wählen die deutschen Bürger den Deutschen Bundestag in einer allgemeinen Wahl. Grundgesetz Artikel 38 garantiert, dass Wahlen allgemein, unmittelbar, frei, gleich und geheim sind.",
      pl: "W Polsce wybory parlamentarne organizuje i nadzoruje Państwowa Komisja Wyborcza (PKW). Zgodnie z art. 96 Konstytucji RP wybory do Sejmu są powszechne, równe, bezpośrednie i proporcjonalne oraz odbywają się w głosowaniu tajnym. Zasłonięte kabiny wyborcze chronią wolność wyboru każdego obywatela.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Constitutional election provisions guarantee that parliamentary deputies are chosen in general, direct, free, equal, and secret elections.",
          de: "Artikel 38 des Grundgesetzes garantiert, dass die Abgeordneten des Deutschen Bundestages in allgemeiner, unmittelbarer, freier, gleicher und geheimer Wahl gewählt werden.",
          pl: "Art. 96 Konstytucji Rzeczypospolitej Polskiej stanowi, że wybory do Sejmu są powszechne, równe, bezpośrednie i proporcjonalne oraz odbywają się w głosowaniu tajnym.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Independent election management bodies supervise electoral rolls, polling places, balloting neutrality, and tally integrity.",
          de: "Die Bundeswahlleiterin überwacht die ordnungsgemäße Durchführung der Bundestagswahl und verkündet das amtliche Endergebnis.",
          pl: "Kodeks wyborczy powierza stałe sprawowanie nadzoru nad przestrzeganiem prawa wyborczego Państwowej Komisji Wyborczej (PKW) oraz Krajowemu Biuru Wyborczemu.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20110210112",
      },
      {
        text: {
          en: "Constitutional law specifies fixed parliamentary terms ensuring periodic elections and institutional accountability to the electorate.",
          de: "Der Deutsche Bundestag wird auf vier Jahre gewählt; vorzeitige Neuwahlen sind an strenge verfassungsrechtliche Hürden geknüpft.",
          pl: "Art. 98 Konstytucji RP ustala czteroletnią kadencję Sejmu i Senatu, gwarantując regularność weryfikacji władzy przez obywateli.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Statutory electoral codes define mandatory voter secrecy safeguards including private voting booths and uniform locked ballot receptacles.",
          de: "Das Bundeswahlgesetz regelt detailliert die Bereitstellung von blickdichten Wahlkabinen und versiegelten Wahlurnen in allen Wahllokalen.",
          pl: "Kodeks wyborczy nakazuje zapewnienie w każdym lokalu wyborczym osłoniętych miejsc zapewniających tajność głosowania oraz przezroczystych, zapieczętowanych urn.",
        },
        source: "https://pkw.gov.pl",
      },
      {
        text: {
          en: "Political science consensus highlights competitive universal elections as the core peaceful mechanism for political accountability and power transition.",
          de: "Die Bundeszentrale für politische Bildung betont Wahlen als zentrales Instrument demokratischer Herrschaftskontrolle und friedlichen Regierungswechsels.",
          pl: "Opracowania politologiczne i edukacja obywatelska wskazują wolne wybory jako fundament pokojowej sukcesji władzy oraz odpowiedzialności politycznej przed suwerenem.",
        },
        source: "https://www.batory.org.pl",
      },
    ],
    simplified: [
      {
        en: "We explain voting using two concrete village construction choices so children grasp majority decisions.",
        de: "Wir erklären Wahlen anhand zweier konkreter Bauprojekte, damit Kinder Mehrheitsentscheidungen verstehen.",
        pl: "Tłumaczymy ideę głosowania na przykładzie wyboru między dwoma pożytecznymi budowlami, ułatwiając dzieciom zrozumienie woli większości.",
      },
      {
        en: "We highlight the private voting booth and secret paper slips to show why privacy protects voter conscience.",
        de: "Wir betonen die Wahlkabine und geheime Stimmzettel, um zu zeigen, wie Vertraulichkeit das Gewissen schützt.",
        pl: "Podkreślamy rolę kabiny i tajnych kart do głosowania, pokazując, jak prywatność chroni wolność sumienia każdego człowieka.",
      },
      {
        en: "We show public counting as the key reason why all citizens trust and accept the election outcome peacefully.",
        de: "Wir zeigen die öffentliche Stimmauszählung als Grund dafür, dass alle Bürger das Wahlergebnis friedlich anerkennen.",
        pl: "Wskazujemy jawne podliczanie głosów jako kluczowy powód, dla którego wszyscy obywatele ufają wynikom i szanują je w pokoju.",
      },
    ],
  },
};
