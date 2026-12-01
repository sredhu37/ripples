import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  AbsoluteDiagram,
  CastleDiagram,
  CompareDiagram,
  CouncilDiagram,
  HeirDiagram,
  QueenDiagram,
} from "./monarchy.diagrams";
import { MonarchyToy } from "./monarchy.toy";
import "./monarchy.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <MonarchyToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <MonarchyToy lang={lang} mode="quiz" onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "monarchy",
  takeaway: T(
    "On Castle Island, an elected council makes the laws. The queen keeps the tradition.",
    "Auf der Schlossinsel macht ein gewählter Rat die Gesetze. Die Königin bewahrt die Tradition.",
    "Na Wyspie Zamkowej prawa stanowi wybrana rada. Królowa pielęgnuje tradycję.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Across the water lies Castle Island. A king lives in the castle.",
          "Jenseits des Wassers liegt die Schlossinsel. Im Schloss wohnt ein König.",
          "Za wodą leży Wyspa Zamkowa. W zamku mieszka król.",
        ),
        T(
          "His name is King Arjun. Nobody voted for him.",
          "Er heißt König Felix. Niemand hat ihn gewählt.",
          "Nazywa się król Jan. Nikt na niego nie głosował.",
        ),
        T(
          "His mother was queen before him. Now the crown is his.",
          "Vor ihm war seine Mutter Königin. Jetzt gehört die Krone ihm.",
          "Przed nim królową była jego mama. Teraz korona należy do niego.",
        ),
        T(
          "A land with a king or queen is a *monarchy*.",
          "Ein Land mit einem König oder einer Königin ist eine *Monarchie*.",
          "Kraj z królem lub królową to *monarchia*.",
        ),
      ],
      CastleDiagram,
    ),
    animatedBeat(
      [
        T(
          "King Arjun decides everything alone. He fixes the roads.",
          "König Felix entscheidet alles allein. Er repariert die Straßen.",
          "Król Jan sam o wszystkim decyduje. Naprawia drogi.",
        ),
        T(
          "He is wise. The roads are smooth and people pay only a few coins.",
          "Er ist weise. Die Straßen sind glatt und die Leute zahlen nur wenige Münzen.",
          "Jest mądry. Drogi są równe, a ludzie płacą tylko kilka monet.",
        ),
        T(
          "One ruler who decides everything alone is an *absolute monarchy*.",
          "Ein Herrscher, der alles allein entscheidet, führt eine *absolute Monarchie*.",
          "Jeden władca, który sam o wszystkim decyduje, to *monarchia absolutna*.",
        ),
      ],
      AbsoluteDiagram,
    ),
    animatedBeat(
      [
        T(
          "Years later, Karan gets the crown from his father Arjun.",
          "Jahre später bekommt Leon die Krone von seinem Vater Felix.",
          "Po latach koronę dostaje Antoni od swojego taty Jana.",
        ),
        T(
          "Karan only wants to play. He forgets about the roads.",
          "Leon will nur spielen. Die Straßen vergisst er.",
          "Antoni chce tylko się bawić. Zapomina o drogach.",
        ),
        T(
          "The roads crack. Now people must pay many more coins.",
          "Die Straßen reißen auf. Jetzt müssen die Leute viel mehr Münzen zahlen.",
          "Drogi pękają. Teraz ludzie muszą płacić dużo więcej monet.",
        ),
        T(
          "But nobody can vote Karan out. The people cannot choose someone else.",
          "Aber niemand kann Leon abwählen. Die Leute können niemand anderen wählen.",
          "Ale Antoniego nie da się odwołać w głosowaniu. Ludzie nie mogą wybrać kogoś innego.",
        ),
      ],
      HeirDiagram,
    ),
    animatedBeat(
      [
        T(
          "The islanders talk. Letting one ruler decide everything is risky.",
          "Die Inselbewohner beraten sich. Wenn einer allein alles entscheidet, ist das riskant.",
          "Mieszkańcy wyspy naradzają się. Gdy jeden władca sam wszystko decyduje, to ryzykowne.",
        ),
        T(
          "So they vote for a council. The council makes the laws.",
          "Also wählen sie einen Rat. Der Rat macht die Gesetze.",
          "Wybierają więc radę. Rada stanowi prawa.",
        ),
        T(
          "They write the rules in one book. It is called a *constitution*.",
          "Sie schreiben die Regeln in ein Buch. Es heißt *Verfassung*.",
          "Zapisują zasady w jednej książce. To *konstytucja*.",
        ),
        T(
          "Now everyone follows the written rules, even the ruler.",
          "Jetzt halten sich alle an die aufgeschriebenen Regeln, auch der Herrscher.",
          "Teraz wszyscy przestrzegają spisanych zasad, nawet władca.",
        ),
      ],
      CouncilDiagram,
    ),
    animatedBeat(
      [
        T(
          "Today Queen Kriti wears the crown.",
          "Heute trägt Königin Lena die Krone.",
          "Dziś koronę nosi królowa Maja.",
        ),
        T(
          "She welcomes guests and cuts ribbons. She cannot make laws alone.",
          "Sie begrüßt Gäste und schneidet Bänder durch. Gesetze macht sie nicht allein.",
          "Wita gości i przecina wstęgi. Sama nie stanowi praw.",
        ),
        T(
          "The elected council makes the laws.",
          "Der gewählte Rat macht die Gesetze.",
          "Prawa stanowi wybrana rada.",
        ),
        T(
          "A queen or king with a council and written rules is a *constitutional monarchy*.",
          "Eine Königin oder ein König mit Rat und aufgeschriebenen Regeln ist eine *konstitutionelle Monarchie*.",
          "Królowa lub król, rada i spisane zasady to *monarchia konstytucyjna*.",
        ),
      ],
      QueenDiagram,
    ),
    animatedBeat(
      [
        T(
          "In an absolute monarchy, one ruler decides.",
          "In einer absoluten Monarchie entscheidet ein Herrscher.",
          "W monarchii absolutnej decyduje jeden władca.",
        ),
        T(
          "In a constitutional monarchy, an elected council decides.",
          "In einer konstitutionellen Monarchie entscheidet ein gewählter Rat.",
          "W monarchii konstytucyjnej decyduje wybrana rada.",
        ),
        T(
          "With a council and written rules, roads stay smooth.",
          "Mit Rat und Regeln bleiben die Straßen glatt.",
          "Dzięki radzie i zasadom drogi pozostają równe.",
        ),
      ],
      CompareDiagram,
    ),
  ],
  toyIntro: T(
    "Try both rules on Castle Island. Change the ruler and watch the roads.",
    "Probiere beide Regeln auf der Schlossinsel aus. Wechsle den Herrscher und schau auf die Straßen.",
    "Wypróbuj obie zasady na Wyspie Zamkowej. Zmień władcę i patrz na drogi.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "In a monarchy like Castle Island, how does someone get the crown?",
        "Wie bekommt man in einer Monarchie wie der Schlossinsel die Krone?",
        "Jak w monarchii takiej jak Wyspa Zamkowa dostaje się koronę?",
      ),
      options: [
        {
          text: T(
            "The village votes every year",
            "Das Dorf wählt jedes Jahr",
            "Wieś głosuje co roku",
          ),
        },
        {
          text: T(
            "It passes to a child of the ruler",
            "Sie geht an ein Kind des Herrschers",
            "Przechodzi na dziecko władcy",
          ),
          correct: true,
        },
        {
          text: T(
            "The fastest runner wins it",
            "Der schnellste Läufer gewinnt sie",
            "Wygrywa ją najszybszy biegacz",
          ),
        },
      ],
      hint: T(
        "On Castle Island the crown stays in one family. A child gets it from a parent.",
        "Auf der Schlossinsel bleibt die Krone in einer Familie. Ein Kind bekommt sie von den Eltern.",
        "Na Wyspie Zamkowej korona zostaje w jednej rodzinie. Dziecko dostaje ją od rodzica.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why can a careless ruler cause trouble in an absolute monarchy?",
        "Warum kann ein sorgloser Herrscher in einer absoluten Monarchie Ärger machen?",
        "Dlaczego beztroski władca może narobić kłopotów w monarchii absolutnej?",
      ),
      options: [
        {
          text: T(
            "Heavy crowns make rulers tired and grumpy",
            "Schwere Kronen machen Herrscher müde und mürrisch",
            "Ciężkie korony męczą władców i psują im humor",
          ),
        },
        {
          text: T(
            "The castle has far too many stairs",
            "Das Schloss hat viel zu viele Treppen",
            "Zamek ma o wiele za dużo schodów",
          ),
        },
        {
          text: T(
            "One ruler decides and nobody can vote them out",
            "Einer entscheidet und niemand kann ihn abwählen",
            "Jeden decyduje i nikt nie może go odwołać",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Karan decided alone, and the people could not choose someone else.",
        "Leon hat allein entschieden und die Leute konnten niemand anderen wählen.",
        "Antoni decydował sam, a ludzie nie mogli wybrać kogoś innego.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Pick the rule that keeps the roads smooth, even with a careless ruler.",
        "Wähle die Regel, bei der die Straßen glatt bleiben, auch mit einem sorglosen Herrscher.",
        "Wybierz zasadę, przy której drogi są równe, nawet gdy władca jest beztroski.",
      ),
      Widget,
      hint: T(
        "A council and written rules protect the roads. The ruler alone does not.",
        "Ein Rat und aufgeschriebene Regeln schützen die Straßen. Der Herrscher allein nicht.",
        "Rada i spisane zasady chronią drogi. Sam władca ich nie ochroni.",
      ),
    },
  ],
  askDad: T(
    "Papa, why did most modern countries decide that people should vote for their leaders instead of inheriting power?",
    "Papa, warum haben die meisten modernen Länder entschieden, dass Menschen ihre Anführer wählen sollten statt Macht zu erben?",
    "Tato, dlaczego większość współczesnych krajów uznała, że ludzie powinni wybierać przywódców, zamiast dziedziczyć władzę?",
  ),
  realLife: {
    title: {
      en: "From Princely States to Constitutional Republic in India",
      de: "Vom Kaiserreich zur Republik in Deutschland",
      pl: "Od monarchii do republiki w Polsce",
    },
    body: {
      en: "India was historically divided into hundreds of princely kingdoms ruled by Maharajas and Nawabs. After independence in 1947, India united into a sovereign democratic republic where all citizens vote. Meanwhile, several modern democracies like the United Kingdom, Spain, and Sweden maintain constitutional monarchies where kings or queens serve as ceremonial heads of state while elected parliaments govern.",
      de: "Deutschland hatte bis 1918 Monarchen (Kaiser und Könige). Nach dem Ersten Weltkrieg wurde Deutschland eine demokratische Republik. Heute sind Nachbarn wie Großbritannien, die Niederlande und Schweden konstitutionelle Monarchien mit gewählten Parlamenten.",
      pl: "W dawnej Polsce panowali królowie: początkowo w monarchii dziedzicznej Piastów, a od 1573 r. wybierani przez szlachtę podczas wolnych elekcji w I Rzeczypospolitej. Po odzyskaniu niepodległości w 1918 r. Polska przyjęła ustrój republikański. Dziś państwa takie jak Wielka Brytania, Hiszpania czy Szwecja to monarchie konstytucyjne, w których monarcha pełni rolę symbolu jedności i tradycji, a realną władzę sprawuje wybrany parlament i rząd.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Constitutional history marks the transition from hereditary dynastic rule to parliamentary republics across Europe and Asia after major 20th-century geopolitical transformations.",
          de: "Das Deutsche Kaiserreich endete im November 1918 mit der Abdankung Wilhelms II. und der Ausrufung der Weimarer Republik.",
          pl: "Konstytucja marcowa z 1921 r. definitywnie potwierdziła republikański ustrój odrodzonej Polski, znosząc wszelkie przywileje rodowe i tytuły szlacheckie.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19210440267",
      },
      {
        text: {
          en: "Republican constitutional law vests sovereignty exclusively in the nation, exercising power through elected representatives or direct referenda.",
          de: "Die Weimarer Reichsverfassung von 1919 begründete die parlamentarische Demokratie in Deutschland.",
          pl: "Art. 4 Konstytucji RP stanowi, że władza zwierzchnia w Rzeczypospolitej Polskiej należy do Narodu, sprawującego ją przez swoich przedstawicieli lub bezpośrednio.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Contemporary constitutional monarchies in Europe maintain strict separation between ceremonial heads of state and democratically elected parliaments.",
          de: "Mehrere europäische Demokratien wie das Vereinigte Königreich, Schweden, Dänemark und die Niederlande funktionieren als konstitutionelle Monarchien.",
          pl: "Współczesne europejskie monarchie konstytucyjne (m.in. Wielka Brytania, Szwecja, Norwegia, Hiszpania) ograniczają rolę monarchy do funkcji reprezentacyjnych, oddając władzę parlamentom.",
        },
        source: "https://www.parliament.uk/about/how/role/monarchy/",
      },
      {
        text: {
          en: "Historical political science studies demonstrate high governance volatility in absolute systems where succession depends on biological inheritance rather than merit.",
          de: "Historische Analysen zeigen die Anfälligkeit absoluter Erbmonarchien bei ungeeigneten Thronfolgern ohne parlamentarische Kontrollorgane.",
          pl: "Badania politologiczne i historyczne wskazują na wysokie ryzyko kryzysów państwowych w monarchiach absolutnych, w których sukcesja zależy od biologicznego przypadku, a nie kompetencji.",
        },
        source: "https://www.dhm.de/lemo/kapitel/kaiserreich.html",
      },
      {
        text: {
          en: "Comparative institutional archives trace how modern parliamentary supremacy established ministerial responsibility to elected legislative bodies.",
          de: "Das Archiv des Deutschen Bundestages dokumentiert den langen Weg vom monarchischen Obrigkeitsstaat zur parlamentarischen Volkssouveränität.",
          pl: "Zbiory Biblioteki Sejmowej i Archiwum Akt Nowych dokumentują ewolucję od rządów monarchicznych do pełnej suwerenności narodu i odpowiedzialności rządu przed Sejmem.",
        },
        source: "https://biblioteka.sejm.gov.pl",
      },
    ],
    simplified: [
      {
        en: "We contrast wise King Jasper with careless Prince Leo so children understand the risk of relying purely on birth inheritance.",
        de: "Wir vergleichen den weisen König Jasper mit dem leichtsinnigen Prinzen Leo, damit Kinder das Risiko reiner Erbfolge verstehen.",
        pl: "Porównujemy mądrego króla Jaspera z beztroskim księciem Leo, aby dzieci zrozumiały ryzyko opierania rządów wyłącznie na dziedziczeniu.",
      },
      {
        en: "We distinguish absolute power from constitutional figurehead roles using friendly castle and parliament comparisons.",
        de: "Wir unterscheiden absolute Macht von konstitutionellen Symbolrollen anhand anschaulicher Schloss- und Parlamentsbeispiele.",
        pl: "Odróżniamy władzę absolutną od roli symbolicznej w monarchii konstytucyjnej, posługując się prostymi przykładami zamku i rady.",
      },
      {
        en: "We explain modern monarchies as cultural symbols alongside democratic parliaments.",
        de: "Wir erklären moderne Monarchien als kulturelle Traditionssymbole neben frei gewählten demokratischen Parlamenten.",
        pl: "Tłumaczymy, że we współczesnych monarchiach konstytucyjnych królowie są symbolem tradycji, a rządzi demokratyczny parlament.",
      },
    ],
  },
};
