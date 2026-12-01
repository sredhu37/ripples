import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import { CapitalismToy } from "./capitalism.toy";
import {
  BalanceDiagram,
  CompetitionDiagram,
  KeepDiagram,
  OwnershipDiagram,
  ProblemDiagram,
  RulesDiagram,
} from "./capitalism.diagrams";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <CapitalismToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <CapitalismToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "capitalism",
  takeaway: T(
    "People can own shops and compete with new ideas. Fair rules keep it fair for helpers, shoppers and nature.",
    "Menschen können eigene Läden haben und mit neuen Ideen wetteifern. Faire Regeln schützen Helfer, Kunden und die Natur.",
    "Ludzie mogą mieć własne sklepy i konkurować nowymi pomysłami. Uczciwe zasady chronią pomocników, klientów i przyrodę.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Bea owns her oven and her bakery in Ripple Town.",
          "Bea gehört ihr Ofen und ihre Bäckerei in Ripple Town.",
          "Bea ma w Ripple Town własny piec i własną piekarnię.",
        ),
        T(
          "Finn owns his fishing boat. Owning something means it belongs to you.",
          "Finn gehört sein Fischerboot. Etwas zu besitzen heißt, dass es dir gehört.",
          "Finn ma własną łódź rybacką. Mieć coś na własność znaczy, że to jest twoje.",
        ),
        T(
          "Owning your own shop and tools is called *private ownership*.",
          "Wenn dir dein Laden und dein Werkzeug gehören, heißt das *Privateigentum*.",
          "Gdy sklep i narzędzia należą do ciebie, nazywamy to *własnością prywatną*.",
        ),
        T(
          "A system where people and businesses own shops and tools is called *capitalism*.",
          "Ein System, in dem Menschen und Betriebe Läden und Werkzeuge besitzen, heißt *Kapitalismus*.",
          "System, w którym ludzie i firmy mają własne sklepy i narzędzia, nazywa się *kapitalizmem*.",
        ),
      ],
      OwnershipDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea keeps the coins she earns from selling bread.",
          "Bea behält die Münzen, die sie mit ihrem Brot verdient.",
          "Bea zatrzymuje monety, które zarabia na sprzedaży chleba.",
        ),
        T(
          "So she tries a new recipe: sesame rolls.",
          "Darum probiert sie ein neues Rezept aus: Sesambrötchen.",
          "Dlatego próbuje nowego przepisu: bułek z sezamem.",
        ),
        T(
          "When the shop is yours, you look after it and try new ideas.",
          "Wenn dir der Laden gehört, passt du gut auf ihn auf und probierst Neues aus.",
          "Gdy sklep jest twój, dbasz o niego i próbujesz nowych pomysłów.",
        ),
      ],
      KeepDiagram,
    ),
    animatedBeat(
      [
        T(
          "Then Leo opens a second bakery across the street.",
          "Dann eröffnet Leo gegenüber eine zweite Bäckerei.",
          "Potem Leo otwiera drugą piekarnię po drugiej stronie ulicy.",
        ),
        T(
          "Now shoppers can choose. Shops trying to win the same shoppers is called *competition*.",
          "Jetzt können die Kunden wählen. Wenn Läden um dieselben Kunden werben, heißt das *Konkurrenz*.",
          "Teraz klienci mogą wybierać. Gdy sklepy walczą o tych samych klientów, to jest *konkurencja*.",
        ),
        T(
          "Bea asks five coins for her bread. Leo asks three, so a shopper walks to Leo.",
          "Bea verlangt fünf Münzen für ihr Brot. Leo verlangt drei, also geht ein Kunde zu Leo.",
          "Bea chce pięć monet za chleb. Leo chce trzy, więc klient idzie do Leo.",
        ),
        T(
          "So Bea lowers her price to three coins. Competition gives people choices and fair prices.",
          "Also senkt Bea ihren Preis auf drei Münzen. Konkurrenz gibt den Leuten Auswahl und faire Preise.",
          "Więc Bea obniża cenę do trzech monet. Konkurencja daje ludziom wybór i uczciwe ceny.",
        ),
      ],
      CompetitionDiagram,
    ),
    animatedBeat(
      [
        T(
          "Imagine a baker who dumps oven ash into the river.",
          "Stell dir einen Bäcker vor, der Ofenasche in den Fluss kippt.",
          "Wyobraź sobie piekarza, który wsypuje popiół z pieca do rzeki.",
        ),
        T(
          "Or a baker who pays a helper only one coin for hard work.",
          "Oder einen Bäcker, der seinem Helfer nur eine Münze für harte Arbeit zahlt.",
          "Albo piekarza, który płaci pomocnikowi tylko jedną monetę za ciężką pracę.",
        ),
        T(
          "Shops with no rules at all can hurt people and nature.",
          "Läden ganz ohne Regeln können Menschen und der Natur schaden.",
          "Sklepy bez żadnych zasad mogą szkodzić ludziom i przyrodzie.",
        ),
      ],
      ProblemDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "So Mayor Moss and the town agree on fair rules.",
          "Darum einigen sich Bürgermeister Moss und die Stadt auf faire Regeln.",
          "Dlatego burmistrz Moss i mieszkańcy ustalają uczciwe zasady.",
        ),
        T(
          "Pay helpers fairly, keep the river clean, and play fair with other shops.",
          "Helfer fair bezahlen, den Fluss sauber halten und fair zu anderen Läden sein.",
          "Uczciwie płacić pomocnikom, dbać o czystą rzekę i grać fair wobec innych sklepów.",
        ),
        T(
          "Free shops plus fair rules: in Germany this is called the *Social Market Economy*.",
          "Freie Läden mit fairen Regeln: In Deutschland heißt das *Soziale Marktwirtschaft*.",
          "Wolne sklepy i uczciwe zasady: w Niemczech to się nazywa *społeczna gospodarka rynkowa*.",
        ),
      ],
      RulesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Owning shops lets people try ideas and compete.",
          "Eigene Läden lassen Menschen Neues probieren und miteinander wetteifern.",
          "Własne sklepy pozwalają próbować nowych pomysłów i konkurować.",
        ),
        T(
          "Fair rules protect helpers, shoppers and the river.",
          "Faire Regeln schützen Helfer, Kunden und den Fluss.",
          "Uczciwe zasady chronią pomocników, klientów i rzekę.",
        ),
        T(
          "Together they work like a balance.",
          "Zusammen wirken sie wie eine Waage.",
          "Razem działają jak waga.",
        ),
      ],
      BalanceDiagram,
      "happy",
    ),
  ],
  toyIntro: T(
    "Run Bea's market square. Give her more recipes and switch the fair rules on and off.",
    "Du führst Beas Marktplatz. Gib ihr mehr Rezepte und schalte die fairen Regeln an und aus.",
    "Rządzisz rynkiem Bei. Daj jej więcej przepisów i włączaj oraz wyłączaj uczciwe zasady.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "In capitalism, who owns most of the shops and tools?",
        "Wem gehören im Kapitalismus die meisten Läden und Werkzeuge?",
        "Do kogo w kapitalizmie należy większość sklepów i narzędzi?",
      ),
      options: [
        {
          text: T(
            "The mayor owns all of them.",
            "Der Bürgermeister besitzt alle.",
            "Burmistrz ma je wszystkie.",
          ),
        },
        {
          text: T(
            "People and businesses own them.",
            "Menschen und Betriebe besitzen sie.",
            "Należą do ludzi i firm.",
          ),
          correct: true,
        },
        {
          text: T(
            "Nobody is allowed to own anything.",
            "Niemand darf etwas besitzen.",
            "Nikt nie może niczego mieć na własność.",
          ),
        },
      ],
      hint: T(
        "In capitalism, people and businesses own their shops and tools, like Bea's oven and Finn's boat.",
        "Im Kapitalismus gehören Läden und Werkzeuge Menschen und Betrieben, so wie Beas Ofen und Finns Boot.",
        "W kapitalizmie sklepy i narzędzia należą do ludzi i firm, jak piec Bei i łódź Finna.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "In the Social Market Economy, what are the fair rules for?",
        "Wofür sind die fairen Regeln in der Sozialen Marktwirtschaft da?",
        "Do czego służą uczciwe zasady w społecznej gospodarce rynkowej?",
      ),
      options: [
        {
          text: T(
            "To stop people from owning shops.",
            "Damit niemand einen Laden besitzen darf.",
            "Żeby nikt nie mógł mieć sklepu.",
          ),
        },
        {
          text: T(
            "To make every bread cost the same.",
            "Damit jedes Brot gleich viel kostet.",
            "Żeby każdy chleb kosztował tyle samo.",
          ),
        },
        {
          text: T(
            "To keep shops fair to workers and nature.",
            "Damit Läden fair zu Arbeitern und zur Natur bleiben.",
            "Żeby sklepy były uczciwe wobec pracowników i przyrody.",
          ),
          correct: true,
        },
      ],
      hint: T(
        "The rules do not end free shops. They protect helpers, shoppers and the river.",
        "Die Regeln schaffen freie Läden nicht ab. Sie schützen Helfer, Kunden und den Fluss.",
        "Zasady nie likwidują wolnych sklepów. Chronią pomocników, klientów i rzekę.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Give Bea four recipes and keep the river clean. Then press Check.",
        "Gib Bea vier Rezepte und halte den Fluss sauber. Drücke dann auf Prüfen.",
        "Daj Bei cztery przepisy i dbaj o czystą rzekę. Potem naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Free shops bring new recipes. Fair rules keep the river clean. You need both.",
        "Freie Läden bringen neue Rezepte. Faire Regeln halten den Fluss sauber. Du brauchst beides.",
        "Wolne sklepy dają nowe przepisy. Uczciwe zasady dbają o czystą rzekę. Potrzebujesz jednego i drugiego.",
      ),
    },
  ],
  askDad: T(
    "Papa, why does the constitution describe our system as a 'Social Market Economy'?",
    "Papa, was fügt das Wort 'Sozial' zur 'Marktwirtschaft' in Deutschland hinzu?",
    "Tato, dlaczego Konstytucja nazywa ustrój gospodarczy Polski 'społeczną gospodarką rynkową'?",
  ),
  realLife: {
    title: {
      en: "Liberalization and Market Reforms in India",
      de: "Die Soziale Marktwirtschaft in Deutschland",
      pl: "Społeczna gospodarka rynkowa w Polsce",
    },
    body: {
      en: "Before 1991, India operated under the restrictive 'License Raj' where state permits controlled production. Historic economic reforms in 1991 opened the market to private enterprise, competition, and global trade. To protect consumers and prevent unfair business practices, the Competition Commission of India (CCI) enforces antitrust laws, ensuring markets remain fair and competitive.",
      de: "Deutschland lebt in einer 'Sozialen Marktwirtschaft', nach dem Zweiten Weltkrieg von Ludwig Erhard geprägt. Sie verbindet Markt-Freiheit und Produktivität mit sozialer Sicherheit, gesetzlicher Krankenversicherung, Arbeitsschutz und Kartellgesetzen.",
      pl: "Po 1989 r. Polska przeszła wielką transformację od centralnego planowania do gospodarki rynkowej. Zgodnie z art. 20 Konstytucji RP podstawą ustroju gospodarczego Polski jest społeczna gospodarka rynkowa, oparta na wolności działalności gospodarczej, własności prywatnej oraz solidarności i dialogu partnerów społecznych. Uczciwej konkurencji i praw konsumentów strzeże Urząd Ochrony Konkurencji i Konsumentów (UOKiK).",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Constitutional economic provisions establish the social market economy based on freedom of economic activity, private property, and solidarity as the bedrock of the national economic system.",
          de: "Das Konzept der Sozialen Marktwirtschaft wurde im Nachkriegsdeutschland von Ludwig Erhard und Alfred Müller-Armack begründet.",
          pl: "Art. 20 Konstytucji Rzeczypospolitej Polskiej stanowi: 'Społeczna gospodarka rynkowa oparta na wolności działalności gospodarczej, własności prywatnej oraz solidarności, dialogu i współpracy partnerów społecznych stanowi podstawę ustroju gospodarczego Rzeczypospolitej Polskiej'.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Constitutional property clauses protect the right to property, inheritance, and business freedom while subjecting ownership to statutory public interest obligations.",
          de: "Artikel 14 des Grundgesetzes schützt das Privateigentum, bestimmt aber zugleich: 'Eigentum verpflichtet. Sein Gebrauch soll zugleich dem Wohle der Allgemeinheit dienen.'",
          pl: "Art. 21 i art. 64 Konstytucji RP chronią własność i prawo dziedziczenia, zastrzegając, że własność może być ograniczona tylko w drodze ustawy i tylko w zakresie, w jakim nie narusza jej istoty.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Independent antimonopoly regulators monitor mergers, penalize cartels, and sanction abuses of dominant market position to preserve consumer price discovery.",
          de: "Das Bundeskartellamt bekämpft Monopolbildungen und Kartellabsprachen zum Schutz von Konsumenten und fairem Wettbewerb.",
          pl: "Urząd Ochrony Konkurencji i Konsumentów (UOKiK) przeciwdziała praktykom monopolistycznym, niedozwolonym porozumieniom cenowym oraz chroni zbiorowe interesy konsumentów.",
        },
        source: "https://uokik.gov.pl",
      },
      {
        text: {
          en: "National statistical offices record that millions of registered private micro, small, and medium enterprises generate the majority of employment and gross domestic product.",
          de: "Statistische Daten von Destatis belegen, dass mittelständische Privatunternehmen das Rückgrat der deutschen Wirtschaftsleistung und Beschäftigung bilden.",
          pl: "Główny Urząd Statystyczny (GUS) oraz PARP raportują, że sektor prywatnych małych i średnich przedsiębiorstw tworzy blisko połowę polskiego PKB i zatrudnia większość pracujących.",
        },
        source: "https://stat.gov.pl",
      },
      {
        text: {
          en: "Economic history documents that replacing state production quotas with decentralized price mechanisms dramatically increases innovation, resource efficiency, and consumer welfare.",
          de: "Das Bundesministerium für Wirtschaft und Klimaschutz dokumentiert die ordoliberale Marktkoordination als Grundlage für Wohlstand für alle.",
          pl: "Doświadczenie transformacji gospodarczej w Polsce po 1989 r. potwierdza, że uwolnienie przedsiębiorczości i cen wyeliminowało kolejki i stworzyło nowoczesną, dynamiczną gospodarkę.",
        },
        source: "https://www.gov.pl/web/rozwoj-technologia",
      },
    ],
    simplified: [
      {
        en: "We explain capitalism through Bea's bakery and Finn's fishing boat so children see how owning tools drives initiative.",
        de: "Wir erklären Kapitalismus anhand von Beas Bäckerei und Finns Fischerboot, damit Kinder verstehen, wie Eigentum motiviert.",
        pl: "Tłumaczymy kapitalizm na przykładzie piekarni Bei i łodzi Finna, pokazując dzieciom, jak własność narzędzi zachęca do przedsiębiorczości.",
      },
      {
        en: "We show competition between two bakers as the reason why bread stays fresh and prices remain fair.",
        de: "Wir zeigen den Wettbewerb zweier Bäcker als Grund dafür, warum Brot frisch bleibt und Preise fair sind.",
        pl: "Ukazujemy konkurencję między dwoma piekarzami jako przyczynę, dla której pieczywo jest świeże, a ceny sprawiedliwe.",
      },
      {
        en: "We introduce the Social Market Economy as rules keeping river water clean and wages fair.",
        de: "Wir stellen die Soziale Marktwirtschaft als Regeln vor, die Flusswasser sauber halten und faire Löhne sichern.",
        pl: "Wyjaśniamy społeczną gospodarkę rynkową jako zbiór zasad chroniących czystość rzeki i godne wynagrodzenia pracowników.",
      },
    ],
  },
};
