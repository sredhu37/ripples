import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  ChestDiagram,
  CharterDiagram,
  CompromiseDiagram,
  PeacefulChangeDiagram,
  VoicesDiagram,
  WishesDiagram,
} from "./democracy.diagrams";
import { DemocracyToy } from "./democracy.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <DemocracyToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <DemocracyToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "democracy",
  takeaway: T(
    "In a democracy everyone has a say, the same rules count for all, and leaders can be changed in peace.",
    "In einer Demokratie hat jeder etwas zu sagen, dieselben Regeln gelten für alle, und die Führung kann friedlich wechseln.",
    "W demokracji każdy ma głos, te same zasady obowiązują wszystkich, a przywódców można zmienić w pokoju.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Ripple Town has a chest with coins for the whole town.",
          "Ripple Town hat eine Truhe mit Münzen für das ganze Dorf.",
          "Ripple Town ma skrzynię z monetami dla całego miasteczka.",
        ),
        T(
          "Moss, Finn, Bea and Pip all live here. Each one has a wish.",
          "Moss, Finn, Bea und Pip wohnen alle hier. Jeder hat einen Wunsch.",
          "Moss, Finn, Bea i Pip mieszkają tu razem. Każde z nich ma życzenie.",
        ),
        T(
          "Who should decide how to spend the coins?",
          "Wer soll entscheiden, wofür die Münzen ausgegeben werden?",
          "Kto ma zdecydować, na co wydać monety?",
        ),
        T(
          "When the people of a town decide together, it is called *democracy*.",
          "Wenn die Leute eines Dorfes gemeinsam entscheiden, heißt das *Demokratie*.",
          "Gdy mieszkańcy decydują razem, nazywa się to *demokracja*.",
        ),
      ],
      ChestDiagram,
    ),
    animatedBeat(
      [
        T(
          "Mayor Moss wants a huge clock tower.",
          "Bürgermeister Moss wünscht sich einen riesigen Uhrturm.",
          "Burmistrz Moss chce wielkiej wieży zegarowej.",
        ),
        T(
          "A tower that big would use up all the coins.",
          "So ein großer Turm würde alle Münzen verbrauchen.",
          "Taka duża wieża pochłonęłaby wszystkie monety.",
        ),
        T(
          "Finn wants the lighthouse lamp fixed, so boats stay safe.",
          "Finn möchte die Leuchtturmlampe reparieren, damit die Boote sicher sind.",
          "Finn chce naprawić lampę latarni, żeby łodzie były bezpieczne.",
        ),
        T(
          "Bea wants a grain store for her flour.",
          "Bea wünscht sich einen Kornspeicher für ihr Mehl.",
          "Bea chce spichlerza na swoją mąkę.",
        ),
        T(
          "Pip wants a safe park to play in.",
          "Pip wünscht sich einen sicheren Park zum Spielen.",
          "Pip chce bezpiecznego parku do zabawy.",
        ),
      ],
      WishesDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "So the whole town meets in the town hall.",
          "Also trifft sich das ganze Dorf im Rathaus.",
          "Więc całe miasteczko spotyka się w ratuszu.",
        ),
        T(
          "Finn, Bea and Pip each say what the town needs.",
          "Finn, Bea und Pip sagen, was das Dorf braucht.",
          "Finn, Bea i Pip mówią, czego potrzebuje miasteczko.",
        ),
        T(
          "Saying what you think without fear is called *free speech*.",
          "Ohne Angst sagen zu dürfen, was du denkst, heißt *Meinungsfreiheit*.",
          "Mówienie bez strachu, co myślisz, to *wolność słowa*.",
        ),
        T(
          "Moss listens to every wish and does not interrupt.",
          "Moss hört jedem Wunsch zu und fällt niemandem ins Wort.",
          "Moss słucha każdego życzenia i nikomu nie przerywa.",
        ),
      ],
      VoicesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Moss lets go of the huge clock tower.",
          "Moss verzichtet auf den riesigen Uhrturm.",
          "Moss rezygnuje z wielkiej wieży zegarowej.",
        ),
        T(
          "Finn, Bea and Pip give up a little of their wishes too.",
          "Auch Finn, Bea und Pip geben von ihren Wünschen etwas ab.",
          "Finn, Bea i Pip też trochę ustępują.",
        ),
        T(
          "The ten coins are shared, so every wish gets some.",
          "Die zehn Münzen werden geteilt, damit jeder Wunsch etwas bekommt.",
          "Dziesięć monet zostaje podzielone, więc każde życzenie coś dostaje.",
        ),
        T(
          "Everyone gives up a little so that everyone gets something. That is a *compromise*.",
          "Alle geben ein bisschen nach, damit alle etwas bekommen. Das ist ein *Kompromiss*.",
          "Wszyscy trochę ustępują, żeby każdy coś dostał. To jest *kompromis*.",
        ),
      ],
      CompromiseDiagram,
    ),
    animatedBeat(
      [
        T(
          "Ripple Town also writes its rules on a big scroll.",
          "Ripple Town schreibt seine Regeln auch auf eine große Schriftrolle.",
          "Ripple Town spisuje też swoje zasady na wielkim zwoju.",
        ),
        T(
          "The scroll is called the *Town Charter*.",
          "Die Schriftrolle heißt *Dorfsatzung*.",
          "Ten zwój nazywa się *Statut Miasteczka*.",
        ),
        T(
          "The same rules are for everyone, from Moss to the newest neighbor.",
          "Dieselben Regeln gelten für alle, von Moss bis zum neuesten Nachbarn.",
          "Te same zasady obowiązują wszystkich, od Mossa do najnowszego sąsiada.",
        ),
        T(
          "The Charter also says that everyone may speak up.",
          "In der Satzung steht auch, dass jeder seine Meinung sagen darf.",
          "W Statucie jest też napisane, że każdy może zabrać głos.",
        ),
      ],
      CharterDiagram,
    ),
    animatedBeat(
      [
        T(
          "Some time later, many villagers want a different mayor.",
          "Einige Zeit später wünschen sich viele Dorfbewohner einen anderen Bürgermeister.",
          "Jakiś czas później wielu mieszkańców chce innego burmistrza.",
        ),
        T(
          "They do not shout or fight. They wait for the next election.",
          "Sie schreien nicht und streiten nicht. Sie warten auf die nächste Wahl.",
          "Nie krzyczą i się nie kłócą. Czekają na następne wybory.",
        ),
        T(
          "At the election, every villager votes. The votes decide.",
          "Bei der Wahl stimmt jeder Dorfbewohner ab. Die Stimmen entscheiden.",
          "W dniu wyborów każdy mieszkaniec głosuje. Decydują głosy.",
        ),
        T(
          "Moss accepts the result, and Sam starts as the new mayor.",
          "Moss nimmt das Ergebnis an, und Sam wird der neue Bürgermeister.",
          "Moss przyjmuje wynik, a Sam zostaje nowym burmistrzem.",
        ),
        T(
          "Changing leaders in peace is one of the big strengths of democracy.",
          "Die Führung friedlich zu wechseln ist eine große Stärke der Demokratie.",
          "Pokojowa zmiana przywódców to jedna z wielkich zalet demokracji.",
        ),
      ],
      PeacefulChangeDiagram,
    ),
  ],
  toyIntro: T(
    "Share the ten coins between Finn, Bea and Pip. Try to make everybody smile.",
    "Teile die zehn Münzen zwischen Finn, Bea und Pip. Versuche, dass alle lächeln.",
    "Podziel dziesięć monet między Finna, Beę i Pipa. Spróbuj sprawić, żeby wszyscy się uśmiechnęli.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T("What is a democracy?", "Was ist eine Demokratie?", "Czym jest demokracja?"),
      options: [
        {
          text: T(
            "A town where one person decides everything and nobody may speak",
            "Ein Dorf, in dem einer alles entscheidet und niemand reden darf",
            "Miasteczko, gdzie jedna osoba o wszystkim decyduje i nikt nie może mówić",
          ),
        },
        {
          text: T(
            "A place where people have a say in what happens",
            "Ein Ort, an dem die Leute mitbestimmen, was geschieht",
            "Miejsce, w którym ludzie współdecydują o tym, co się dzieje",
          ),
          correct: true,
        },
        {
          text: T(
            "A town with no rules, where everyone does what they like",
            "Ein Dorf ohne Regeln, in dem jeder macht, was er will",
            "Miasteczko bez zasad, gdzie każdy robi, co chce",
          ),
        },
      ],
      hint: T(
        "In a democracy the people have a say. Moss listened to the whole town before the coins were spent.",
        "In einer Demokratie hat das Volk ein Mitspracherecht. Moss hörte dem ganzen Dorf zu, bevor die Münzen ausgegeben wurden.",
        "W demokracji ludzie mają głos. Moss wysłuchał całego miasteczka, zanim wydano monety.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Who has to follow the rules of the Town Charter?",
        "Wer muss sich an die Regeln der Dorfsatzung halten?",
        "Kto musi przestrzegać zasad Statutu Miasteczka?",
      ),
      options: [
        {
          text: T(
            "Only the newest villagers",
            "Nur die neuesten Dorfbewohner",
            "Tylko najnowsi mieszkańcy",
          ),
        },
        {
          text: T(
            "Everyone except Moss, because Moss is the mayor",
            "Alle außer Moss, weil Moss Bürgermeister ist",
            "Wszyscy oprócz Mossa, bo Moss jest burmistrzem",
          ),
        },
        {
          text: T(
            "Everyone, from the mayor to the newest neighbor",
            "Alle, vom Bürgermeister bis zum neuesten Nachbarn",
            "Wszyscy, od burmistrza do najnowszego sąsiada",
          ),
          correct: true,
        },
      ],
      hint: T(
        "The same rules are for everyone. A mayor is not above the Town Charter.",
        "Dieselben Regeln gelten für alle. Auch ein Bürgermeister steht nicht über der Dorfsatzung.",
        "Te same zasady obowiązują wszystkich. Burmistrz też nie stoi ponad Statutem Miasteczka.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Share the ten coins. Give Finn, Bea and Pip at least two each.",
        "Teile die zehn Münzen. Gib Finn, Bea und Pip mindestens je zwei.",
        "Podziel dziesięć monet. Daj Finnowi, Bei i Pipowi co najmniej po dwie.",
      ),
      Widget,
      hint: T(
        "A compromise gives every wish something. Use all ten coins and give everyone at least two.",
        "Ein Kompromiss gibt jedem Wunsch etwas. Nutze alle zehn Münzen und gib jedem mindestens zwei.",
        "Kompromis daje coś każdemu życzeniu. Użyj wszystkich dziesięciu monet i daj każdemu co najmniej dwie.",
      ),
    },
  ],
  askDad: T(
    "Papa, what happens in a democracy if the leaders do a bad job or break their promises?",
    "Papa, was passiert in einer Demokratie, wenn die Anführer schlechte Arbeit leisten oder ihre Versprechen brechen?",
    "Tato, co się dzieje w demokracji, gdy rządzący źle wykonują swoją pracę lub łamią obietnice?",
  ),
  realLife: {
    title: {
      en: "Parliamentary Democracy and the Indian Parliament",
      de: "Parlamentarische Demokratie in Deutschland",
      pl: "Demokracja parlamentarna w Polsce",
    },
    body: {
      en: "India is the world's largest constitutional parliamentary democracy. In the Parliament of India (consisting of the Lok Sabha and Rajya Sabha), representatives from across the country debate bills and negotiate compromises. Independent courts, guided by the Supreme Court of India, ensure that no leader can override the fundamental rights laid down in the Constitution.",
      de: "Deutschland ist eine parlamentarische Demokratie. Abgeordnete im Bundestag vertreten verschiedene Parteien und bilden Koalitionen, um Kompromisse auszuhandeln, die eine breite Mehrheit vertreten.",
      pl: "Rzeczpospolita Polska jest demokratycznym państwem prawnym (art. 2 Konstytucji RP). Władzę ustawodawczą sprawują Sejm i Senat. Posłowie i senatorowie debatują nad projektami ustaw i wypracowują kompromisy. Niezawisłe sądy oraz Trybunał Konstytucyjny dbają o to, by żadna władza nie naruszała praw obywatelskich zapisanych w Konstytucji.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Constitutional democracy provisions define the state as a democratic state under the rule of law realizing social justice principles.",
          de: "Artikel 20 Absatz 1 des Grundgesetzes bestimmt die Bundesrepublik Deutschland als demokratischen und sozialen Bundesstaat.",
          pl: "Art. 2 Konstytucji Rzeczypospolitej Polskiej stanowi: 'Rzeczpospolita Polska jest demokratycznym państwem prawnym, urzeczywistniającym zasady sprawiedliwości społecznej'.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Constitutional equality clauses mandate that all persons are equal before the law and have equal rights in public life.",
          de: "Artikel 3 Absatz 1 des Grundgesetzes garantiert: 'Alle Menschen sind vor dem Gesetz gleich.'",
          pl: "Art. 32 Konstytucji RP gwarantuje: 'Wszyscy są wobec prawa równi. Wszyscy mają prawo do równego traktowania przez władze publiczne'.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Constitutional courts protect fundamental civil liberties, minority interests, and institutional balance against executive or legislative overreach.",
          de: "Das Bundesverfassungsgericht wacht als oberster Hüter des Grundgesetzes über die Einhaltung der Grundrechte und Verfassungsgrenzen.",
          pl: "Trybunał Konstytucyjny orzeka w sprawach zgodności ustaw i umów międzynarodowych z Konstytucją RP, chroniąc nienaruszalność praw obywatelskich.",
        },
        source: "https://trybunal.gov.pl",
      },
      {
        text: {
          en: "Democratic political culture frameworks highlight parliamentary deliberation, coalition building, and consensus negotiation as foundational governance norms.",
          de: "Die Bundeszentrale für politische Bildung definiert Kompromissfähigkeit und Dialogbereitschaft als unverzichtbare Tugenden lebendiger Demokratie.",
          pl: "Kultura polityczna demokracji opiera się na dialogu społecznym, wolności debaty, prawach opozycji oraz poszukiwaniu kompromisu służącego dobru wspólnemu.",
        },
        source: "https://www.sejm.gov.pl/Sejm10.nsf/page.xsp/historia",
      },
      {
        text: {
          en: "Separation of powers doctrines distribute sovereignty across legislative, executive, and judicial branches to avert autocratic concentrations of power.",
          de: "Gewaltenteilung nach Art. 20 Abs. 2 GG trennt Gesetzgebung, vollziehende Gewalt und Rechtsprechung zur gegenseitigen Hemmung und Kontrolle.",
          pl: "Art. 10 Konstytucji RP ustala ustrój oparty na podziale i równowadze władzy ustawodawczej, wykonawczej i sądowniczej.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
    ],
    simplified: [
      {
        en: "We explain democracy through a town council budget dilemma so children understand why consensus and compromise take time.",
        de: "Wir erklären Demokratie anhand eines Ratsbudget-Problems, damit Kinder verstehen, warum Verständigung Zeit braucht.",
        pl: "Tłumaczymy demokrację na przykładzie budżetu rady miasteczka, pokazując, dlaczego wypracowanie zgody i kompromisu wymaga cierpliwości.",
      },
      {
        en: "We emphasize that elected leaders are bound by written rules, preventing arbitrary decisions.",
        de: "Wir betonen, dass gewählte Anführer an Gesetze gebunden sind, um Willkür zu verhindern.",
        pl: "Podkreślamy, że wybrani przywódcy są związani prawem i statutem, co wyklucza samowolę i dyktat.",
      },
      {
        en: "We show that peaceful error correction at elections is the main protection against bad policy.",
        de: "Wir zeigen, dass die friedliche Fehlerkorrektur bei Wahlen der wichtigste Schutz vor schlechter Politik ist.",
        pl: "Wskazujemy pokojową korektę błędów podczas wyborów jako główną tarczę obywateli przed złymi rządami.",
      },
    ],
  },
};
