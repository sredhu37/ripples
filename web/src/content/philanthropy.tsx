import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  AppleTreeDiagram,
  FoundationDiagram,
  GrandmaChestDiagram,
  HandoutDiagram,
  LawDiagram,
  UsefulYearsDiagram,
} from "./philanthropy.diagrams";
import { PhilanthropyToy } from "./philanthropy.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <PhilanthropyToy lang={lang} onDone={() => onDone?.()} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return (
    <PhilanthropyToy lang={lang} mode="quiz" onDone={(correct) => onAnswer(correct ?? false)} />
  );
}

export const lesson: Lesson = {
  id: "philanthropy",
  takeaway: T(
    "A foundation keeps its coins safe and spends only the interest. So it can help for many years.",
    "Eine Stiftung hält ihre Münzen sicher und gibt nur die Zinsen aus. So kann sie viele Jahre helfen.",
    "Fundacja chroni swoje monety i wydaje tylko odsetki. Dzięki temu może pomagać przez wiele lat.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Grandma Aish has saved one thousand coins.",
          "Oma Lena hat tausend Münzen gespart.",
          "Babcia Zofia zaoszczędziła tysiąc monet.",
        ),
        T(
          "She wants every child in Ripple Town to learn to read and swim.",
          "Sie möchte, dass jedes Kind in Ripple Town lesen und schwimmen lernt.",
          "Chce, żeby każde dziecko w Ripple Town nauczyło się czytać i pływać.",
        ),
        T(
          "And she wants this help to last for many, many years.",
          "Und sie möchte, dass diese Hilfe viele, viele Jahre dauert.",
          "I chce, żeby ta pomoc trwała bardzo, bardzo długo.",
        ),
        T(
          "How can her coins help for so long?",
          "Wie können ihre Münzen so lange helfen?",
          "Jak jej monety mogą pomagać tak długo?",
        ),
      ],
      GrandmaChestDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "What if Grandma gives all the coins away today?",
          "Was ist, wenn Oma Lena heute alle Münzen verschenkt?",
          "A gdyby babcia Zofia rozdała dziś wszystkie monety?",
        ),
        T(
          "Children buy sweets and little toys with them.",
          "Die Kinder kaufen davon Süßigkeiten und kleine Spielsachen.",
          "Dzieci kupują za nie słodycze i małe zabawki.",
        ),
        T(
          "After two years, every coin is gone.",
          "Nach zwei Jahren ist keine Münze mehr da.",
          "Po dwóch latach nie ma już ani jednej monety.",
        ),
        T(
          "Grandma needs a better plan.",
          "Oma Lena braucht einen besseren Plan.",
          "Babcia Zofia potrzebuje lepszego planu.",
        ),
      ],
      HandoutDiagram,
    ),
    animatedBeat(
      [
        T(
          "So Grandma starts a *foundation*. It looks after money for good causes.",
          "Also gründet Oma Lena eine *Stiftung*. Sie verwaltet Geld für gute Zwecke.",
          "Więc babcia Zofia zakłada *fundację*. Zarządza pieniędzmi na dobre cele.",
        ),
        T(
          "Grandma puts her one thousand coins into the foundation.",
          "Oma Lena legt ihre tausend Münzen in die Stiftung.",
          "Babcia Zofia wkłada swoje tysiąc monet do fundacji.",
        ),
        T(
          "These coins are called the *endowment*.",
          "Diese Münzen heißen das *Stiftungsvermögen*.",
          "Te monety to *kapitał żelazny*.",
        ),
        T(
          "The endowment is never spent. It stays safe.",
          "Das Stiftungsvermögen wird nie ausgegeben. Es bleibt sicher.",
          "Kapitału żelaznego nigdy się nie wydaje. Jest bezpieczny.",
        ),
      ],
      FoundationDiagram,
    ),
    animatedBeat(
      [
        T(
          "Think of the endowment as an apple tree.",
          "Stell dir das Stiftungsvermögen wie einen Apfelbaum vor.",
          "Wyobraź sobie kapitał żelazny jak jabłoń.",
        ),
        T(
          "The foundation lends the coins to Town Hall as a bond.",
          "Die Stiftung leiht die Münzen dem Rathaus als Anleihe.",
          "Fundacja pożycza monety ratuszowi w formie obligacji.",
        ),
        T(
          "Every year, Town Hall pays forty coins of interest. These are the apples.",
          "Jedes Jahr zahlt das Rathaus vierzig Münzen Zinsen. Das sind die Äpfel.",
          "Co roku ratusz płaci czterdzieści monet odsetek. To są jabłka.",
        ),
        T(
          "The foundation spends only the apples. The tree keeps standing.",
          "Die Stiftung gibt nur die Äpfel aus. Der Baum bleibt stehen.",
          "Fundacja wydaje tylko jabłka. Drzewo dalej stoi.",
        ),
      ],
      AppleTreeDiagram,
    ),
    animatedBeat(
      [
        T(
          "With forty coins, the foundation buys new books for the library.",
          "Mit vierzig Münzen kauft die Stiftung neue Bücher für die Bücherei.",
          "Za czterdzieści monet fundacja kupuje nowe książki do biblioteki.",
        ),
        T(
          "It also pays for swim lessons, so every child learns to swim safely.",
          "Sie bezahlt auch den Schwimmunterricht, damit jedes Kind sicher schwimmen lernt.",
          "Płaci też za lekcje pływania, żeby każde dziecko nauczyło się bezpiecznie pływać.",
        ),
        T(
          "Next year, the tree grows forty coins of new apples.",
          "Nächstes Jahr wachsen am Baum wieder vierzig Münzen an neuen Äpfeln.",
          "Za rok na drzewie wyrosną nowe jabłka za czterdzieści monet.",
        ),
        T(
          "Many years later, children still read and swim. The help never runs out.",
          "Viele Jahre später lesen und schwimmen Kinder noch immer. Die Hilfe geht nie aus.",
          "Wiele lat później dzieci nadal czytają i pływają. Pomoc się nie kończy.",
        ),
      ],
      UsefulYearsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Many real foundations work like Grandma's.",
          "Viele echte Stiftungen funktionieren wie die von Oma Lena.",
          "Wiele prawdziwych fundacji działa tak jak fundacja babci Zofii.",
        ),
        T(
          "The law says the money must keep serving the foundation's goal.",
          "Das Gesetz sagt: Das Geld muss dauerhaft dem Ziel der Stiftung dienen.",
          "Prawo mówi: pieniądze mają stale służyć celowi fundacji.",
        ),
        T(
          "That is why a foundation can help for a very long time.",
          "Darum kann eine Stiftung sehr lange helfen.",
          "Dlatego fundacja może pomagać bardzo długo.",
        ),
        T(
          "Sharing what you have can help people long after you.",
          "Wer teilt, was er hat, kann Menschen noch lange danach helfen.",
          "Dzielenie się tym, co masz, może pomagać ludziom długo po tobie.",
        ),
      ],
      LawDiagram,
      "happy",
    ),
  ],
  toyIntro: T(
    "Give the forty coins of apples to the projects. Then see what happens if the tree is cut.",
    "Gib die vierzig Münzen Äpfel an die Projekte. Sieh dann, was passiert, wenn der Baum gefällt wird.",
    "Rozdaj czterdzieści monet z jabłek projektom. Zobacz, co się stanie, gdy drzewo zostanie ścięte.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "How can a foundation help children for many years?",
        "Wie kann eine Stiftung Kindern viele Jahre lang helfen?",
        "Jak fundacja może pomagać dzieciom przez wiele lat?",
      ),
      options: [
        {
          text: T(
            "It spends all its coins on the first day",
            "Sie gibt alle Münzen am ersten Tag aus",
            "Wydaje wszystkie monety pierwszego dnia",
          ),
        },
        {
          text: T(
            "It keeps its coins safe and spends only the interest",
            "Sie hält ihre Münzen sicher und gibt nur die Zinsen aus",
            "Chroni swoje monety i wydaje tylko odsetki",
          ),
          correct: true,
        },
        {
          text: T(
            "It asks the town for new coins every morning",
            "Sie bittet die Stadt jeden Morgen um neue Münzen",
            "Co rano prosi miasto o nowe monety",
          ),
        },
      ],
      hint: T(
        "Think of the apple tree: pick the apples, but never cut down the tree.",
        "Denk an den Apfelbaum: Pflücke die Äpfel, aber fälle nie den Baum.",
        "Pomyśl o jabłoni: zrywaj jabłka, ale nigdy nie ścinaj drzewa.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What is the endowment?",
        "Was ist das Stiftungsvermögen?",
        "Czym jest kapitał żelazny?",
      ),
      options: [
        {
          text: T(
            "The sweets a foundation gives to children",
            "Die Süßigkeiten, die eine Stiftung Kindern schenkt",
            "Słodycze, które fundacja daje dzieciom",
          ),
        },
        {
          text: T(
            "The interest a foundation spends each year",
            "Die Zinsen, die eine Stiftung jedes Jahr ausgibt",
            "Odsetki, które fundacja wydaje co roku",
          ),
        },
        {
          text: T(
            "The safe coins a foundation never spends",
            "Die sicheren Münzen, die eine Stiftung nie ausgibt",
            "Bezpieczne monety, których fundacja nigdy nie wydaje",
          ),
          correct: true,
        },
      ],
      hint: T(
        "The endowment is the tree, not the apples. The foundation keeps it safe.",
        "Das Stiftungsvermögen ist der Baum, nicht die Äpfel. Die Stiftung hält es sicher.",
        "Kapitał żelazny to drzewo, a nie jabłka. Fundacja go chroni.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "The tree gave forty coins. Give twenty to the Library and twenty to the Swim Dock.",
        "Der Baum hat vierzig Münzen gebracht. Gib zwanzig der Bücherei und zwanzig dem Schwimmsteg.",
        "Drzewo dało czterdzieści monet. Daj dwadzieścia bibliotece i dwadzieścia pływalni.",
      ),
      Widget,
      hint: T(
        "Tap the Library twice and the Swim Dock twice. Each tap gives ten coins.",
        "Tippe zweimal auf die Bücherei und zweimal auf den Schwimmsteg. Jeder Tipp gibt zehn Münzen.",
        "Dotknij dwa razy biblioteki i dwa razy pływalni. Każde dotknięcie daje dziesięć monet.",
      ),
    },
  ],
  askDad: T(
    "Papa, what kind of foundation would you like to start to help people long after we are gone?",
    "Papa, was für eine Stiftung würdest du gerne gründen, um Menschen noch lange nach unserer Zeit zu helfen?",
    "Tato, jaką fundację chciałbyś założyć, aby pomagać ludziom jeszcze długo po nas?",
  ),
  realLife: {
    title: {
      en: "Charitable Trusts and Endowments in India",
      de: "Stiftungen in Deutschland",
      pl: "Fundacje i pożytek publiczny w Polsce",
    },
    body: {
      en: "In India, pioneering endowments like the Tata Trusts and the Azim Premji Foundation invest substantial capital endowments permanently, using their annual returns to build world-class hospitals, universities, and rural development programs. Regulated under the Indian Trusts Act and public trust registries, these endowments serve society across generations.",
      de: "In Deutschland gibt es über 25.000 Stiftungen, etwa die Robert Bosch Stiftung, die Bertelsmann Stiftung oder die VolkswagenStiftung. Nach deutschem Zivilrecht (BGB §§ 80 ff.) muss das Stiftungsvermögen auf ewig erhalten bleiben; jährliche Erträge finanzieren Forschung, Bildung und Soziales.",
      pl: "W Polsce działa ponad 28 000 fundacji, takich jak Fundacja WOŚP, Fundacja TVN czy Polska Akcja Humanitarna. Zgodnie z Ustawą o fundacjach majątek fundacji przeznaczony jest na realizację celów społecznie użytecznych. Obywatele wspierają te cele również bezpośrednio, przekazując 1,5% swojego podatku dochodowego (PIT) na organizacje pożytku publicznego (OPP).",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Public charity and trust registries record tens of thousands of active non-profit foundations dedicated to social, scientific, and educational purposes.",
          de: "Der Bundesverband Deutscher Stiftungen verzeichnet über 25.000 rechtsfähige Stiftungen des bürgerlichen Rechts in Deutschland.",
          pl: "Ustawa o fundacjach (Dz.U. z 1984 r. Nr 21 poz. 97) reguluje powoływanie fundacji do realizacji celów zgodnych z podstawowymi interesami Rzeczypospolitej Polskiej, w szczególności ochrony zdrowia, oświaty i nauki.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19840210097",
      },
      {
        text: {
          en: "Public benefit laws grant qualified non-profit organizations public benefit status, allowing citizens to donate a direct percentage of income tax to certified charities.",
          de: "Das Gemeinnützigkeitsrecht im Steuerrecht (Abgabenordnung §§ 51 ff.) gewährt steuerbegünstigten Körperschaften rechtliche und steuerliche Privilegien.",
          pl: "Ustawa o działalności pożytku publicznego i o wolontariacie reguluje status Organizacji Pożytku Publicznego (OPP) oraz uprawnienie podatników do przekazania 1,5% podatku dochodowego od osób fizycznych.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20030960873",
      },
      {
        text: {
          en: "Civil legal frameworks govern the incorporation and asset segregation of autonomous perpetual legal entities.",
          de: "Das Bürgerliche Gesetzbuch (BGB § 80) regelt die Entstehung einer rechtsfähigen Stiftung durch Stiftungsgeschäft und Genehmigung.",
          pl: "Zgodnie z przepisami prawa cywilnego fundacja uzyskuje osobowość prawną z chwilą wpisu do Krajowego Rejestru Sądowego (KRS), a jej majątek staje się odrębny od majątku fundatora.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19971210769",
      },
      {
        text: {
          en: "Statutory foundation charters mandate that foundation assets be permanently managed to fulfill the founder's designated non-profit charter.",
          de: "BGB § 83 schreibt vor, dass das Stiftungsvermögen der dauernden Erfüllung des vom Stifter bestimmten Zwecks zu widmen ist.",
          pl: "Statut fundacji określa jej cele, majątek i zasady gospodarowania dochodami, zobowiązując zarząd do przeznaczania wypracowanych zysków wyłącznie na cele statutowe.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19840210097",
      },
      {
        text: {
          en: "Institutional endowment governance mandates real preservation of capital principal while disbursing only sustainable dividend and interest yields.",
          de: "Der Grundsatz der Vermögenserhaltung verpflichtet Stiftungen, ihr Stiftungskapital real zu sichern und nur Erträge auszuschütten.",
          pl: "Zasada ochrony kapitału żelaznego (endowmentu) polega na trwałym zachowaniu realnej wartości kapitału i finansowaniu działalności pożytku publicznego jedynie z odsetek i dywidend.",
        },
        source: "https://www.pozytek.gov.pl",
      },
    ],
    simplified: [
      {
        en: "We explain foundations using an apple tree whose deep roots and trunk must never be chopped down.",
        de: "Wir erklären Stiftungen anhand eines Apfelbaums, dessen tiefe Wurzeln und Stamm niemals gefällt werden dürfen.",
        pl: "Tłumaczymy ideę fundacji na przykładzie jabłoni, której mocnych korzeni i pnia nigdy nie wolno ścinać.",
      },
      {
        en: "We contrast fleeting cash handouts with permanent endowments that produce continuous annual fruit.",
        de: "Wir stellen kurzlebige Bargeldgeschenke dauerhaften Stiftungsvermögen gegenüber, die fortlaufend jährliche Früchte tragen.",
        pl: "Zestawiamy ulotne rozdawanie gotówki z trwałym kapitałem żelaznym, który przynosi doroczne owoce przez pokolenia.",
      },
      {
        en: "We connect private philanthropy to community goods like free library books, swimming safety, and clean parks.",
        de: "Wir verbinden private Philanthropie mit Gemeingütern wie kostenlosen Büchern, Schwimmkursen und sauberen Parks.",
        pl: "Łączymy prywatną filantropię z dobrami wspólnymi, takimi jak darmowe książki, bezpieczne kąpieliska i czyste parki.",
      },
    ],
  },
};
