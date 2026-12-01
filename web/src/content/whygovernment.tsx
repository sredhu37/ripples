import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  CommonsDiagram,
  CouncilDiagram,
  GovernmentDiagram,
  PotDiagram,
  RoadDiagram,
  WellDiagram,
} from "./whygovernment.diagrams";
import { WhyGovernmentToy, WhyGovernmentWidget } from "./whygovernment.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <WhyGovernmentToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <WhyGovernmentWidget lang={lang} onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "whygovernment",
  takeaway: T(
    "When nobody looks after what everyone shares, it breaks. A government looks after it.",
    "Wenn sich niemand um das kümmert, was allen gehört, geht es kaputt. Eine Regierung kümmert sich darum.",
    "Gdy nikt nie dba o to, co wspólne, to się psuje. Rząd o to dba.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Ripple Town has one well. Everyone gets drinking water there.",
          "Ripple Town hat einen Brunnen. Alle holen dort ihr Trinkwasser.",
          "Ripple Town ma jedną studnię. Wszyscy biorą z niej wodę do picia.",
        ),
        T(
          "Finn, Bea and Sam keep their own houses tidy.",
          "Finn, Bea und Sam halten ihre eigenen Häuser sauber.",
          "Finn, Bea i Sam dbają o porządek we własnych domach.",
        ),
        T(
          "But nobody feels it is their job to mend the well.",
          "Aber niemand fühlt sich dafür zuständig, den Brunnen zu reparieren.",
          "Ale nikt nie czuje, że naprawa studni należy do niego.",
        ),
        T(
          "Each one thinks: someone else will do it. Then the well cracks.",
          "Jeder denkt: Das macht bestimmt ein anderer. Dann bekommt der Brunnen einen Riss.",
          "Każdy myśli: zrobi to ktoś inny. Aż studnia pęka.",
        ),
      ],
      WellDiagram,
    ),
    animatedBeat(
      [
        T(
          "The town has one narrow road. Carts use it every day.",
          "Die Stadt hat eine schmale Straße. Jeden Tag fahren Karren darauf.",
          "Miasteczko ma jedną wąską drogę. Codziennie jeżdżą nią wozy.",
        ),
        T(
          "Nobody has agreed who goes first.",
          "Niemand hat abgemacht, wer zuerst fährt.",
          "Nikt nie ustalił, kto jedzie pierwszy.",
        ),
        T(
          "Two carts meet in the middle. Crash!",
          "Zwei Karren treffen sich in der Mitte. Rumms!",
          "Dwa wozy spotykają się na środku. Trzask!",
        ),
        T(
          "Now the road is blocked and everyone is stuck.",
          "Jetzt ist die Straße versperrt und alle stecken fest.",
          "Teraz droga jest zablokowana i wszyscy utknęli.",
        ),
      ],
      RoadDiagram,
    ),
    animatedBeat(
      [
        T(
          "The well and the road belong to everyone.",
          "Der Brunnen und die Straße gehören allen.",
          "Studnia i droga należą do wszystkich.",
        ),
        T(
          "When nobody looks after what everyone shares, it breaks.",
          "Wenn sich niemand um das kümmert, was allen gehört, geht es kaputt.",
          "Gdy nikt nie dba o to, co wspólne, to się psuje.",
        ),
        T(
          "That problem has a name: the *tragedy of the commons*.",
          "Dieses Problem hat einen Namen: die *Tragik der Allmende*.",
          "Ten problem ma nazwę: *tragedia wspólnego pastwiska*.",
        ),
      ],
      CommonsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Mayor Moss calls everyone to the town square.",
          "Bürgermeister Moss ruft alle auf den Dorfplatz.",
          "Burmistrz Moss zwołuje wszystkich na rynek.",
        ),
        T(
          "Moss says: We need a plan for the things we all use.",
          "Moss sagt: Wir brauchen einen Plan für die Dinge, die wir alle benutzen.",
          "Moss mówi: Potrzebujemy planu dla rzeczy, z których korzystamy wszyscy.",
        ),
        T(
          "The villagers choose some people to make the plans. They are the *council*.",
          "Die Dorfbewohner wählen ein paar Leute, die die Pläne machen. Sie sind der *Rat*.",
          "Mieszkańcy wybierają kilka osób, które układają plany. To jest *rada*.",
        ),
        T(
          "The council writes a rule: carts keep to the right.",
          "Der Rat schreibt eine Regel: Karren fahren rechts.",
          "Rada zapisuje zasadę: wozy jadą prawą stroną.",
        ),
      ],
      CouncilDiagram,
    ),
    animatedBeat(
      [
        T(
          "The council has an idea: a shared town pot.",
          "Der Rat hat eine Idee: einen gemeinsamen Dorftopf.",
          "Rada ma pomysł: wspólną kasę miasteczka.",
        ),
        T(
          "Every family puts a few coins into the pot each month.",
          "Jede Familie legt jeden Monat ein paar Münzen in den Topf.",
          "Każda rodzina wrzuca co miesiąc kilka monet do kasy.",
        ),
        T(
          "The pot pays a mason to mend the well and the road.",
          "Aus dem Topf wird ein Maurer bezahlt, der Brunnen und Straße repariert.",
          "Z kasy płaci się mularzowi, który naprawia studnię i drogę.",
        ),
        T(
          "Now the water is clean and the carts roll safely.",
          "Jetzt ist das Wasser sauber und die Karren fahren sicher.",
          "Teraz woda jest czysta, a wozy jadą bezpiecznie.",
        ),
      ],
      PotDiagram,
    ),
    animatedBeat(
      [
        T(
          "A *government* is a group of people chosen to look after shared things.",
          "Eine *Regierung* sind gewählte Menschen, die sich um gemeinsame Dinge kümmern.",
          "*Rząd* to grupa wybranych ludzi, którzy dbają o wspólne sprawy.",
        ),
        T(
          "It makes *rules* and helps settle arguments.",
          "Sie macht *Regeln* und hilft, Streit zu lösen.",
          "Ustala *zasady* i pomaga rozstrzygać spory.",
        ),
        T(
          "It looks after *public goods*, like wells and roads, that no family can build alone.",
          "Sie sorgt für *öffentliche Güter* wie Brunnen und Straßen, die keine Familie allein baut.",
          "Dba o *dobra publiczne*, jak studnie i drogi, których żadna rodzina nie zbuduje sama.",
        ),
      ],
      GovernmentDiagram,
    ),
  ],
  toyIntro: T(
    "Slide the rules and watch the road and the well.",
    "Schiebe die Regeln hin und her und schau auf Straße und Brunnen.",
    "Przesuwaj zasady i patrz, co dzieje się z drogą i studnią.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why does a town need a government?",
        "Warum braucht eine Stadt eine Regierung?",
        "Dlaczego miasteczko potrzebuje rządu?",
      ),
      options: [
        {
          text: T(
            "So every family builds its own well and road",
            "Damit jede Familie ihren eigenen Brunnen und ihre eigene Straße baut",
            "Żeby każda rodzina budowała własną studnię i drogę",
          ),
        },
        {
          text: T(
            "To look after shared things, like wells and roads",
            "Um sich um gemeinsame Dinge wie Brunnen und Straßen zu kümmern",
            "Żeby dbać o wspólne rzeczy, jak studnie i drogi",
          ),
          correct: true,
        },
        {
          text: T(
            "So nobody is allowed to play outside",
            "Damit niemand draußen spielen darf",
            "Żeby nikt nie mógł bawić się na dworze",
          ),
        },
      ],
      hint: T(
        "A well is too big for one family. A government looks after shared things like it.",
        "Ein Brunnen ist zu groß für eine Familie. Eine Regierung kümmert sich um solche gemeinsamen Dinge.",
        "Studnia to za dużo dla jednej rodziny. Rząd dba o takie wspólne rzeczy.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Everyone uses the well, but nobody mends it. What happens?",
        "Alle benutzen den Brunnen, aber niemand repariert ihn. Was passiert?",
        "Wszyscy korzystają ze studni, ale nikt jej nie naprawia. Co się stanie?",
      ),
      options: [
        {
          text: T(
            "It mends itself overnight",
            "Er repariert sich über Nacht von selbst",
            "Naprawi się sama w nocy",
          ),
        },
        {
          text: T(
            "It turns into a chocolate cake",
            "Er verwandelt sich in einen Schokoladenkuchen",
            "Zamieni się w czekoladowy tort",
          ),
        },
        {
          text: T(
            "It cracks, because everyone waits for someone else",
            "Er bekommt Risse, weil jeder auf einen anderen wartet",
            "Pęknie, bo każdy czeka na kogoś innego",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Each person waits for someone else, so nobody mends it. Shared things need someone to look after them.",
        "Jeder wartet auf einen anderen, also repariert ihn niemand. Gemeinsame Dinge brauchen jemanden, der sich kümmert.",
        "Każdy czeka na kogoś innego, więc nikt jej nie naprawia. Wspólne rzeczy potrzebują kogoś, kto o nie zadba.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Set the rules so the carts roll and the well is clean. Then press Check.",
        "Stelle die Regeln so ein, dass die Karren rollen und der Brunnen sauber ist. Dann tippe auf Prüfen.",
        "Ustaw zasady tak, by wozy jechały, a studnia była czysta. Potem naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "With no rules the carts crash. With rules for everything the road jams. Try the middle.",
        "Ohne Regeln stoßen die Karren zusammen. Bei Regeln für alles staut sich die Straße. Probiere die Mitte.",
        "Bez zasad wozy się zderzają. Przy zasadach na wszystko droga się korkuje. Spróbuj środka.",
      ),
    },
  ],
  askDad: T(
    "Papa, what are some important things our city looks after that our family could not build on our own?",
    "Papa, was sind wichtige Dinge, um die sich unsere Stadt kümmert, die unsere Familie nicht allein bauen könnte?",
    "Tato, o jakie ważne rzeczy dba nasze miasto, których nasza rodzina nie mogłaby zbudować sama?",
  ),
  realLife: {
    title: {
      en: "Local Governance and Panchayats in India",
      de: "Gemeinderäte in Deutschland",
      pl: "Samorząd terytorialny i zadania publiczne w Polsce",
    },
    body: {
      en: "In India, local governance is organized under the 73rd and 74th Constitutional Amendments through Gram Panchayats in villages and Municipal Corporations in cities. Local councils manage public goods that no single home can build alone: paving local roads, supplying clean piped drinking water, organizing garbage collection, and maintaining streetlights.",
      de: "In deutschen Städten und Gemeinden koordinieren Gemeinderäte und Ordnungsämter Straßenreparaturen, Straßenbeleuchtung, sauberes Trinkwasser, Feuerwehren und Müllabfuhr für alle Bewohner.",
      pl: "W Polsce podstawową jednostką samorządu jest gmina. Rada gminy oraz wójt, burmistrz lub prezydent miasta odpowiadają za zadania własne gminy: budowę i utrzymanie dróg gminnych, doprowadzanie czystej wody pitnej, kanalizację, oświetlenie ulic oraz szkoły podstawowe, zaspokajając zbiorowe potrzeby mieszkańców.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Constitutional local self-government articles assign fundamental public welfare tasks and infrastructure coordination to democratically elected municipal councils.",
          de: "Die Gemeindeordnungen der Bundesländer weisen Städten und Gemeinden das Recht der kommunalen Selbstverwaltung für alle örtlichen Angelegenheiten zu.",
          pl: "Konstytucja Rzeczypospolitej Polskiej (art. 16) stanowi, że ogół mieszkańców jednostek zasadniczego podziału terytorialnego stanowi z mocy prawa wspólnotę samorządową, która uczestniczy w sprawowaniu władzy publicznej.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Municipal statutes obligate local authorities to maintain public utilities, primary education, local road networks, and public health infrastructure.",
          de: "Gemeinden sind zur Erfüllung von Pflichtaufgaben wie Trinkwasserversorgung, Abwasserbeseitigung, Brandschutz und Schulbau gesetzlich verpflichtet.",
          pl: "Ustawa o samorządzie gminnym (art. 7) nakłada na gminę obowiązek zaspokajania zbiorowych potrzeb wspólnoty, w tym ładu przestrzennego, dróg, wodociągów, kanalizacji, ochrony zdrowia i edukacji publicznej.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19900160095",
      },
      {
        text: {
          en: "Economic public finance theory identifies public goods by non-excludability and non-rivalry, showing that free markets underprovide them without collective funding.",
          de: "Finanzwissenschaftliche Grundlagen definieren öffentliche Güter über Nicht-Ausschließbarkeit und Nicht-Rivalität im Konsum.",
          pl: "Teoria finansów publicznych definiuje dobra publiczne jako dobra charakteryzujące się brakiem rywalizacji w konsumpcji i niemożnością wykluczenia z użytkowania, wymagające finansowania ze środków publicznych.",
        },
        source: "https://stat.gov.pl",
      },
      {
        text: {
          en: "State and federal public finance laws empower local authorities to collect municipal taxes and user fees to fund local infrastructure maintenance.",
          de: "Das Grundgesetz (Art. 106 Abs. 6) garantiert den Gemeinden das Aufkommen der Realsteuern (Gewerbe- und Grundsteuer) zur Finanzierung ihrer Aufgaben.",
          pl: "Ustawa o dochodach jednostek samorządu terytorialnego reguluje źródła finansowania gmin, w tym udziały w podatkach dochodowych (PIT i CIT) oraz podatki i opłaty lokalne.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20032031966",
      },
      {
        text: {
          en: "Democratic constitutions declare that all public power originates from the sovereign people and is exercised directly or through elected representatives.",
          de: "Artikel 20 des Grundgesetzes bestimmt: 'Alle Staatsgewalt geht vom Volke aus. Sie wird vom Volke in Wahlen und Abstimmungen ausgeübt.'",
          pl: "Art. 4 Konstytucji RP deklaruje, że władza zwierzchnia w Rzeczypospolitej Polskiej należy do Narodu, który sprawuje ją przez swoich przedstawicieli lub bezpośrednio.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
    ],
    simplified: [
      {
        en: "We explain the tragedy of the commons through a cracked town well and bumpy roads so children understand why coordination is necessary.",
        de: "Wir erklären die Tragik der Allmende anhand eines rissigen Brunnens und holpriger Straßen, damit Kinder den Sinn von Koordination verstehen.",
        pl: "Tłumaczymy tragedię wspólnego pastwiska na przykładzie pękniętej studni i wyboistych dróg, aby dzieci rozumiały potrzebę wspólnej koordynacji.",
      },
      {
        en: "We present government as a helpful coordination mechanism rather than diving into partisan politics or heavy bureaucracy.",
        de: "Wir vermitteln Regierung als nützliches Kooperationswerkzeug statt parteipolitischer Streitereien oder bürokratischer Hürden.",
        pl: "Przedstawiamy władze publiczne jako pomocne narzędzie współpracy mieszkańców, unikając sporów partyjnych i zawiłej biurokracji.",
      },
      {
        en: "We frame public rules as safety agreements that keep community life smooth rather than restrictive prohibitions.",
        de: "Wir verstehen Regeln als schützende Absprachen für ein reibungsloses Miteinander und nicht als bloße Verbote.",
        pl: "Ukazujemy reguły prawne jako umowy chroniące bezpieczeństwo i ułatwiające wspólne życie, a nie uciążliwe zakazy.",
      },
    ],
  },
};
