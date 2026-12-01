import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BridgeDiagram,
  CoalSteelDiagram,
  RuinsDiagram,
  SchumanDiagram,
  TreatyDiagram,
  UnionDiagram,
} from "./rebuilding.diagrams";
import { RebuildingToy } from "./rebuilding.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <RebuildingToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <RebuildingToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "rebuilding",
  takeaway: T(
    "After the war, countries shared coal and steel instead of keeping them apart. Sharing helped old rivals become partners.",
    "Nach dem Krieg teilten Länder Kohle und Stahl, statt alles für sich zu behalten. Das Teilen half alten Rivalen, Partner zu werden.",
    "Po wojnie kraje dzieliły się węglem i stalą zamiast trzymać je osobno. Dzielenie się pomogło dawnym rywalom stać się partnerami.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "In 1945, a long war was over in Europe.",
          "1945 war in Europa ein langer Krieg zu Ende.",
          "W 1945 roku w Europie skończyła się długa wojna.",
        ),
        T(
          "Many houses, factories and bridges were broken.",
          "Viele Häuser, Fabriken und Brücken waren kaputt.",
          "Wiele domów, fabryk i mostów było zniszczonych.",
        ),
        T(
          "Families needed homes. Trains needed bridges.",
          "Familien brauchten ein Zuhause. Züge brauchten Brücken.",
          "Rodziny potrzebowały domów. Pociągi potrzebowały mostów.",
        ),
        T(
          "People had to *rebuild*. That means making broken things whole again.",
          "Die Menschen mussten *wiederaufbauen*. Das heißt, Kaputtes wieder heil zu machen.",
          "Ludzie musieli *odbudować* kraj. To znaczy naprawić to, co zniszczone.",
        ),
      ],
      RuinsDiagram,
    ),
    animatedBeat(
      [
        T(
          "To rebuild, people needed coal and steel.",
          "Zum Wiederaufbauen brauchten die Menschen Kohle und Stahl.",
          "Do odbudowy ludzie potrzebowali węgla i stali.",
        ),
        T(
          "Coal heats homes and runs factories.",
          "Kohle heizt Häuser und treibt Fabriken an.",
          "Węgiel ogrzewa domy i napędza fabryki.",
        ),
        T(
          "Steel makes trains, tracks and bridges.",
          "Aus Stahl macht man Züge, Schienen und Brücken.",
          "Ze stali robi się pociągi, tory i mosty.",
        ),
        T(
          "France and Germany were old rivals. Each had its own coal and steel.",
          "Frankreich und Deutschland waren alte Rivalen. Jedes Land hatte eigene Kohle und eigenen Stahl.",
          "Francja i Niemcy były dawnymi rywalami. Każdy kraj miał własny węgiel i własną stal.",
        ),
      ],
      CoalSteelDiagram,
    ),
    animatedBeat(
      [
        T(
          "On 9 May 1950, Robert Schuman, a French minister, shared a plan.",
          "Am 9. Mai 1950 stellte der französische Minister Robert Schuman einen Plan vor.",
          "9 maja 1950 roku francuski minister Robert Schuman przedstawił plan.",
        ),
        T(
          "His plan: France and Germany put their coal and steel together.",
          "Sein Plan: Frankreich und Deutschland legen ihre Kohle und ihren Stahl zusammen.",
          "Jego plan: Francja i Niemcy łączą swój węgiel i swoją stal.",
        ),
        T(
          "Putting things together to share is called *pooling*.",
          "Etwas zusammenzulegen, um es zu teilen, heißt *bündeln*.",
          "Gdy wszyscy dokładają do wspólnej kupki, nazywamy to *wspólną pulą*.",
        ),
        T(
          "Schuman said it would make war between them impossible. Other countries could join too.",
          "Schuman sagte, so wäre Krieg zwischen ihnen unmöglich. Andere Länder durften mitmachen.",
          "Schuman powiedział, że wojna między nimi stanie się niemożliwa. Inne kraje też mogły dołączyć.",
        ),
      ],
      SchumanDiagram,
    ),
    animatedBeat(
      [
        T(
          "In 1951, six countries signed a treaty in Paris.",
          "1951 unterschrieben sechs Länder in Paris einen Vertrag.",
          "W 1951 roku sześć krajów podpisało w Paryżu traktat.",
        ),
        T(
          "They were France, Germany, Italy, Belgium, the Netherlands and Luxembourg.",
          "Es waren Frankreich, Deutschland, Italien, Belgien, die Niederlande und Luxemburg.",
          "Były to Francja, Niemcy, Włochy, Belgia, Holandia i Luksemburg.",
        ),
        T(
          "Together they made the *ECSC*, the European Coal and Steel Community.",
          "Zusammen gründeten sie die *EGKS*, die Europäische Gemeinschaft für Kohle und Stahl.",
          "Razem utworzyły *EWWiS*, czyli Europejską Wspólnotę Węgla i Stali.",
        ),
        T(
          "Now they used coal and steel together, under shared rules.",
          "Nun nutzten sie Kohle und Stahl gemeinsam, nach gemeinsamen Regeln.",
          "Odtąd korzystały z węgla i stali razem, według wspólnych zasad.",
        ),
      ],
      TreatyDiagram,
    ),
    animatedBeat(
      [
        T(
          "Shared steel could be used to build trains, tracks and bridges.",
          "Der gemeinsame Stahl konnte für Züge, Schienen und Brücken genutzt werden.",
          "Wspólnej stali można było użyć na pociągi, tory i mosty.",
        ),
        T(
          "Broken bridges could be built again, and trains could cross.",
          "Kaputte Brücken konnten neu gebaut werden, und Züge konnten hinüberfahren.",
          "Zniszczone mosty można było zbudować na nowo, a pociągi mogły po nich jeździć.",
        ),
        T(
          "In 1963, Charles de Gaulle and Konrad Adenauer signed a friendship treaty. They led France and Germany.",
          "1963 unterschrieben Charles de Gaulle und Konrad Adenauer einen Freundschaftsvertrag. Sie führten Frankreich und Deutschland.",
          "W 1963 roku Charles de Gaulle i Konrad Adenauer podpisali traktat o przyjaźni. Stali na czele Francji i Niemiec.",
        ),
        T(
          "Becoming friends again after a fight is called *reconciliation*.",
          "Sich nach einem Streit wieder zu vertragen, heißt *Versöhnung*.",
          "Pogodzenie się po kłótni nazywamy *pojednaniem*.",
        ),
      ],
      BridgeDiagram,
    ),
    animatedBeat(
      [
        T(
          "Step by step, this grew into the *European Union*.",
          "Schritt für Schritt wurde daraus die *Europäische Union*.",
          "Krok po kroku wyrosła z tego *Unia Europejska*.",
        ),
        T(
          "In 2012, the EU won the Nobel Peace Prize.",
          "2012 bekam die EU den Friedensnobelpreis.",
          "W 2012 roku UE dostała Pokojową Nagrodę Nobla.",
        ),
        T(
          "In the Schengen area, people can cross borders without border checks.",
          "Im Schengen-Raum können Menschen Grenzen ohne Grenzkontrollen überqueren.",
          "W strefie Schengen ludzie przekraczają granice bez kontroli granicznych.",
        ),
        T(
          "Old rivals chose to share and work together.",
          "Frühere Rivalen entschieden sich zu teilen und zusammenzuarbeiten.",
          "Dawni rywale postanowili się dzielić i współpracować.",
        ),
      ],
      UnionDiagram,
    ),
  ],
  toyIntro: T(
    "Two countries want a bridge. Choose how they work, then add the bridge parts.",
    "Zwei Länder wollen eine Brücke. Wähle, wie sie arbeiten, und setze die Brückenteile ein.",
    "Dwa kraje chcą mieć most. Wybierz, jak działają, i dodaj części mostu.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why did Schuman want France and Germany to share coal and steel?",
        "Warum wollte Schuman, dass Frankreich und Deutschland Kohle und Stahl teilen?",
        "Dlaczego Schuman chciał, żeby Francja i Niemcy dzieliły węgiel i stal?",
      ),
      options: [
        {
          text: T(
            "So each country could keep a secret pile.",
            "Damit jedes Land einen geheimen Haufen behalten konnte.",
            "Żeby każdy kraj mógł mieć tajną kupkę.",
          ),
        },
        {
          text: T(
            "So war between them would become impossible.",
            "Damit Krieg zwischen ihnen unmöglich würde.",
            "Żeby wojna między nimi stała się niemożliwa.",
          ),
          correct: true,
        },
        {
          text: T(
            "So nobody would ever need bridges again.",
            "Damit niemand je wieder Brücken brauchte.",
            "Żeby nikt już nigdy nie potrzebował mostów.",
          ),
        },
      ],
      hint: T(
        "Schuman said that sharing coal and steel would make war between France and Germany impossible.",
        "Schuman sagte: Wenn sie Kohle und Stahl teilen, wird Krieg zwischen Frankreich und Deutschland unmöglich.",
        "Schuman powiedział, że wspólny węgiel i wspólna stal uczynią wojnę między Francją a Niemcami niemożliwą.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What did Charles de Gaulle and Konrad Adenauer sign in 1963?",
        "Was unterschrieben Charles de Gaulle und Konrad Adenauer 1963?",
        "Co podpisali w 1963 roku Charles de Gaulle i Konrad Adenauer?",
      ),
      options: [
        {
          text: T(
            "A plan to close all the borders.",
            "Einen Plan, alle Grenzen zu schließen.",
            "Plan zamknięcia wszystkich granic.",
          ),
        },
        {
          text: T(
            "A plan to build one giant bridge.",
            "Einen Plan, eine riesige Brücke zu bauen.",
            "Plan zbudowania jednego gigantycznego mostu.",
          ),
        },
        {
          text: T(
            "A treaty of friendship between France and Germany.",
            "Einen Freundschaftsvertrag zwischen Frankreich und Deutschland.",
            "Traktat o przyjaźni między Francją a Niemcami.",
          ),
          correct: true,
        },
      ],
      hint: T(
        "They signed the Elysee Treaty to start close cooperation between France and Germany.",
        "Sie unterschrieben den Elysee-Vertrag. Er begründete die enge Zusammenarbeit zwischen Frankreich und Deutschland.",
        "Podpisali Traktat Elizejski. Rozpoczął on bliską współpracę Francji i Niemiec.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Let the countries share coal and steel. Then finish all three bridge parts and press Check.",
        "Lass die Länder Kohle und Stahl teilen. Setze dann alle drei Brückenteile ein und tippe auf Prüfen.",
        "Niech kraje dzielą węgiel i stal. Potem dodaj wszystkie trzy części mostu i naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "First choose sharing. Then add a bridge part three times and press Check.",
        "Wähle zuerst das Teilen. Setze dann dreimal ein Brückenteil ein und tippe auf Prüfen.",
        "Najpierw wybierz dzielenie się. Potem trzy razy dodaj część mostu i naciśnij Sprawdź.",
      ),
    },
  ],
  askDad: T(
    "Papa, isn't it wonderful that we can drive to France or the Netherlands without stopping at any border guard?",
    "Papa, ist es nicht wunderbar, dass wir nach Frankreich oder Holland fahren können, ohne an einer Grenze zu stoppen?",
    "Tato, czy to nie niezwykłe, że możemy pojechać na wakacje do Czech, Niemiec czy Włoch bez kontroli granicznych?",
  ),
  realLife: {
    title: {
      en: "The European Union and Schengen",
      de: "Die Europäische Union und Schengen",
      pl: "Polska w Unii Europejskiej i strefie Schengen",
    },
    body: {
      en: "Today, twenty-seven European democracies belong to the European Union, representing 450 million citizens. The Schengen Agreement eliminated border controls across most of Europe, while the Erasmus program enables hundreds of thousands of students each year to study abroad in neighboring countries, fostering deep international friendship.",
      de: "Heute gehören siebenundzwanzig Demokratien mit 450 Millionen Bürgern zur Europäischen Union. Das Schengener Abkommen schaffte Grenzkontrollen ab, und das Erasmus-Programm ermöglicht es hunderttausenden jungen Menschen jedes Jahr, im Nachbarland zu studieren und Freundschaften zu schließen.",
      pl: "Dzisiaj do Unii Europejskiej należy 27 demokratycznych państw, reprezentujących 450 milionów obywateli. Wejście Polski do UE 1 maja 2004 roku oraz dołączenie do strefy Schengen w 2007 roku zniosło kontrole na granicach z sąsiadami, a unijny program Erasmus umożliwia młodzieży bezpłatne studiowanie i zdobywanie doświadczenia w całej Europie.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "The Schuman Declaration was delivered by French Foreign Minister Robert Schuman on 9 May 1950.",
          de: "Die Schuman-Erklärung wurde am 9. Mai 1950 vom französischen Außenminister Robert Schuman vorgetragen.",
          pl: "Deklaracja Schumana została ogłoszona przez francuskiego ministra spraw zagranicznych Roberta Schumana w dniu 9 maja 1950 roku.",
        },
        source:
          "https://european-union.europa.eu/principles-countries-history/history-eu/1945-59/schuman-declaration-may-1950_en",
      },
      {
        text: {
          en: "The Treaty of Paris establishing the European Coal and Steel Community (ECSC) was signed in April 1951 by six founding nations.",
          de: "Der Vertrag zur Gründung der EGKS wurde im April 1951 von sechs Gründungsstaaten in Paris unterzeichnet.",
          pl: "Traktat paryski powołujący Europejską Wspólnotę Węgla i Stali (EWWiS) został podpisany w kwietniu 1951 roku przez sześć państw założycielskich.",
        },
        source:
          "https://eur-lex.europa.eu/EN/legal-content/summary/treaty-establishing-the-european-coal-and-steel-community-ecsc-treaty.html",
      },
      {
        text: {
          en: "The Elysee Treaty was signed on 22 January 1963 by Charles de Gaulle and Konrad Adenauer to establish Franco-German cooperation.",
          de: "Der Elysee-Vertrag wurde am 22. Januar 1963 von Charles de Gaulle und Konrad Adenauer zur deutsch-französischen Freundschaft besiegelt.",
          pl: "Traktat Elizejski został podpisany 22 stycznia 1963 roku przez Charles'a de Gaulle'a i Konrada Adenauera, ustanawiając historyczne pojednanie.",
        },
        source:
          "https://www.bundesregierung.de/breg-de/themen/deutsch-franzoesische-zusammenarbeit/der-elysee-vertrag-394246",
      },
      {
        text: {
          en: "The Schengen Agreement was originally signed in 1985 in Schengen, Luxembourg, to abolish internal border checks.",
          de: "Das Schengener Abkommen wurde 1985 in Schengen (Luxemburg) geschlossen, um Binnengrenzkontrollen abzuschaffen.",
          pl: "Układ z Schengen został zawarty w 1985 roku, a Polska dołączyła do strefy Schengen w grudniu 2007 roku, otwierając granice.",
        },
        source:
          "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/schengen-area_en",
      },
      {
        text: {
          en: "The European Union was awarded the Nobel Peace Prize in 2012 for advancing peace, reconciliation, democracy, and human rights.",
          de: "Die Europäische Union erhielt 2012 den Friedensnobelpreis für ihren Einsatz für Frieden, Versöhnung und Demokratie.",
          pl: "Unia Europejska otrzymała Pokojową Nagrodę Nobla w 2012 roku za wkład w pojednanie, pokój, demokrację i prawa człowieka w Europie.",
        },
        source: "https://www.nobelprize.org/prizes/peace/2012/summary/",
      },
    ],
    simplified: [
      {
        en: "We tell the story with coal and steel, two things a child can picture.",
        de: "Wir erzählen die Geschichte mit Kohle und Stahl, zwei Dingen, die man sich gut vorstellen kann.",
        pl: "Opowiadamy tę historię przez węgiel i stal, dwie rzeczy, które łatwo sobie wyobrazić.",
      },
      {
        en: "We tell Schuman's aim, that war between France and Germany would become impossible, not every reason behind the plan.",
        de: "Wir erzählen Schumans Ziel, dass Krieg zwischen Frankreich und Deutschland unmöglich werden sollte, nicht jeden Grund hinter dem Plan.",
        pl: "Mówimy o celu Schumana, czyli o tym, że wojna między Francją a Niemcami miała stać się niemożliwa, a nie o wszystkich powodach planu.",
      },
      {
        en: "We say Germany where the treaty of 1951 named West Germany.",
        de: "Wir sagen Deutschland, wo der Vertrag von 1951 Westdeutschland meinte.",
        pl: "Mówimy Niemcy tam, gdzie w traktacie z 1951 roku chodziło o Niemcy Zachodnie.",
      },
      {
        en: "The bridge in the toy is a picture of rebuilding. It is not one real bridge.",
        de: "Die Brücke im Spiel ist ein Bild für den Wiederaufbau. Es ist keine echte einzelne Brücke.",
        pl: "Most w zabawie to obraz odbudowy. To nie jest jeden prawdziwy most.",
      },
      {
        en: "We connect post-war reconciliation directly to modern everyday benefits like borderless European travel.",
        de: "Wir verbinden Nachkriegsversöhnung direkt mit heutigen Vorteilen wie grenzfreiem Reisen.",
        pl: "Łączymy powojenne pojednanie bezpośrednio z codziennymi korzyściami, takimi jak podróżowanie bez granic.",
      },
    ],
  },
};
