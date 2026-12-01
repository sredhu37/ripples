import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BalanceDiagram,
  MeetDiagram,
  StoolDiagram,
  TaxDiagram,
  TipDiagram,
  VoteDiagram,
  WorkDiagram,
} from "./powertriangle.diagrams";
import { PowerTriangleToy } from "./powertriangle.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <PowerTriangleToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <PowerTriangleToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "powertriangle",
  takeaway: T(
    "A town stands on three legs: citizens, business and government. When each has a say and keeps the others in check, the town stays steady.",
    "Eine Stadt steht auf drei Beinen: Bürger, Unternehmen und Staat. Wenn jeder mitreden darf und auf die anderen achtet, bleibt die Stadt stabil.",
    "Miasteczko stoi na trzech nogach: obywatele, firma i państwo. Gdy każdy ma głos i pilnuje pozostałych, miasteczko stoi stabilnie.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Look at this stool. It stands on three legs.",
          "Schau dir diesen Hocker an. Er steht auf drei Beinen.",
          "Spójrz na ten stołek. Stoi na trzech nogach.",
        ),
        T(
          "If one leg is far too long, the stool tips over.",
          "Ist ein Bein viel zu lang, kippt der Hocker um.",
          "Jeśli jedna noga jest o wiele za długa, stołek się przewraca.",
        ),
        T(
          "A town stands on three legs too. Let us meet them.",
          "Eine Stadt steht auch auf drei Beinen. Lernen wir sie kennen.",
          "Miasteczko też stoi na trzech nogach. Poznajmy je.",
        ),
      ],
      StoolDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pip lives in Ripple Town. People who live in a town are *citizens*.",
          "Pip wohnt in Ripple Town. Menschen, die in einer Stadt wohnen, sind *Bürger*.",
          "Pip mieszka w Ripple Town. Ludzie mieszkający w miasteczku to *obywatele*.",
        ),
        T(
          "Bea runs the bakery. A place that makes things to sell is a *business*.",
          "Bea führt die Bäckerei. Ein Betrieb, der etwas zum Verkaufen herstellt, ist ein *Unternehmen*.",
          "Bea prowadzi piekarnię. Miejsce, które robi rzeczy na sprzedaż, to *firma*.",
        ),
        T(
          "Moss is the mayor. The mayor and helpers who run the town are the *government*.",
          "Moss ist der Bürgermeister. Der Bürgermeister und seine Helfer, die die Stadt leiten, sind der *Staat*.",
          "Moss jest burmistrzem. Burmistrz i pomocnicy, którzy zarządzają miasteczkiem, to *państwo*.",
        ),
      ],
      MeetDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pip works at Bea's bakery.",
          "Pip arbeitet in Beas Bäckerei.",
          "Pip pracuje w piekarni Bei.",
        ),
        T(
          "Bea pays Pip coins for the work.",
          "Bea bezahlt Pip mit Münzen für die Arbeit.",
          "Bea płaci Pipowi monetami za pracę.",
        ),
        T(
          "Pip buys bread from Bea with those coins.",
          "Mit den Münzen kauft Pip Brot bei Bea.",
          "Za te monety Pip kupuje chleb u Bei.",
        ),
      ],
      WorkDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea pays taxes to Moss. The coins go into the town box.",
          "Bea zahlt Steuern an Moss. Die Münzen kommen in die Stadtkasse.",
          "Bea płaci podatki Mossowi. Monety trafiają do wspólnej kasy miasteczka.",
        ),
        T(
          "Moss spends the coins on roads and wells for everyone.",
          "Moss gibt die Münzen für Straßen und Brunnen aus, für alle.",
          "Moss wydaje monety na drogi i studnie dla wszystkich.",
        ),
        T(
          "Moss makes fair rules too. Even Bea has to follow them.",
          "Moss macht auch faire Regeln. Auch Bea muss sich daran halten.",
          "Moss ustala też uczciwe zasady. Bea też musi ich przestrzegać.",
        ),
      ],
      TaxDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pip votes to choose who leads the town.",
          "Pip wählt, wer die Stadt leiten soll.",
          "Pip głosuje, żeby wybrać, kto kieruje miasteczkiem.",
        ),
        T(
          "Moss makes rules that keep Pip safe at work.",
          "Moss macht Regeln, die Pip bei der Arbeit schützen.",
          "Moss ustala zasady, które chronią Pipa w pracy.",
        ),
        T(
          "If the rules are not fair, Pip can speak up and vote again.",
          "Sind die Regeln nicht fair, kann Pip das sagen und wieder wählen.",
          "Jeśli zasady nie są uczciwe, Pip może się odezwać i znowu głosować.",
        ),
      ],
      VoteDiagram,
    ),
    animatedBeat(
      [
        T(
          "If Moss decides everything, Pip and Bea cannot try their own ideas.",
          "Wenn Moss alles bestimmt, können Pip und Bea ihre eigenen Ideen nicht ausprobieren.",
          "Jeśli Moss decyduje o wszystkim, Pip i Bea nie mogą wypróbować własnych pomysłów.",
        ),
        T(
          "If Bea decides everything, nobody checks that work is safe and the river is clean.",
          "Bestimmt Bea alles, prüft niemand, ob die Arbeit sicher ist und der Fluss sauber bleibt.",
          "Gdy Bea decyduje o wszystkim, nikt nie pilnuje bezpiecznej pracy i czystej rzeki.",
        ),
        T(
          "If Pip wants everything free and nobody pays taxes, the roads crumble.",
          "Will Pip alles umsonst und niemand zahlt Steuern, zerfallen die Straßen.",
          "Jeśli Pip chce wszystkiego za darmo i nikt nie płaci podatków, drogi się psują.",
        ),
      ],
      TipDiagram,
    ),
    animatedBeat(
      [
        T(
          "When all three share the say, they keep each other in check.",
          "Wenn alle drei mitbestimmen, achten sie gegenseitig aufeinander.",
          "Gdy cała trójka ma głos, nawzajem się pilnuje.",
        ),
        T(
          "This balance has a name. It is the *Power Triangle*.",
          "Dieses Gleichgewicht hat einen Namen: das *Macht-Dreieck*.",
          "Ta równowaga ma nazwę. To *Trójkąt Władzy*.",
        ),
        T(
          "Each corner helps the others, so the town stays steady.",
          "Jede Ecke hilft den anderen, so bleibt die Stadt stabil.",
          "Każdy róg pomaga pozostałym, więc miasteczko stoi stabilnie.",
        ),
      ],
      BalanceDiagram,
    ),
  ],
  toyIntro: T(
    "Slide the three corners bigger or smaller. Find the balance where the town is steady.",
    "Schiebe die drei Ecken größer oder kleiner. Finde das Gleichgewicht, in dem die Stadt stabil steht.",
    "Przesuwaj trzy rogi, żeby były większe albo mniejsze. Znajdź równowagę, w której miasteczko stoi stabilnie.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Who are the three corners of the Power Triangle?",
        "Wer sind die drei Ecken des Macht-Dreiecks?",
        "Kto tworzy trzy rogi Trójkąta Władzy?",
      ),
      options: [
        {
          text: T(
            "Bakers, fishers and shoemakers",
            "Bäcker, Fischer und Schuhmacher",
            "Piekarze, rybacy i szewcy",
          ),
        },
        {
          text: T(
            "Citizens, business and government",
            "Bürger, Unternehmen und Staat",
            "Obywatele, firma i państwo",
          ),
          correct: true,
        },
        {
          text: T("Otto, Pip and the river", "Otto, Pip und der Fluss", "Otto, Pip i rzeka"),
        },
      ],
      hint: T(
        "The three corners are the people who live in town, the business that makes things, and the government that runs the town.",
        "Die drei Ecken sind die Menschen, die in der Stadt wohnen, das Unternehmen, das etwas herstellt, und der Staat, der die Stadt leitet.",
        "Trzy rogi to ludzie mieszkający w miasteczku, firma, która robi różne rzeczy, i państwo, które zarządza miasteczkiem.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What can happen if one corner gets all the say?",
        "Was kann passieren, wenn eine Ecke alles bestimmt?",
        "Co może się stać, gdy jeden róg decyduje o wszystkim?",
      ),
      options: [
        {
          text: T(
            "Everyone gets free bread forever",
            "Alle bekommen für immer Brot umsonst",
            "Wszyscy dostają chleb za darmo na zawsze",
          ),
        },
        {
          text: T(
            "The town gets steadier and safer",
            "Die Stadt wird stabiler und sicherer",
            "Miasteczko staje się stabilniejsze i bezpieczniejsze",
          ),
        },
        {
          text: T(
            "The other two corners cannot do their part",
            "Die anderen beiden Ecken können ihren Teil nicht tun",
            "Pozostałe dwa rogi nie mogą zrobić swojej części",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Like a stool with one far too long leg, the town tips. The other two corners get too little say.",
        "Wie ein Hocker mit einem viel zu langen Bein kippt die Stadt. Die anderen beiden Ecken haben zu wenig zu sagen.",
        "Jak stołek z jedną o wiele za długą nogą, miasteczko się przewraca. Pozostałe dwa rogi mają za mało do powiedzenia.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Government is far too big. Slide the corners until the town is steady. Then check.",
        "Der Staat ist viel zu groß. Schiebe die Ecken, bis die Stadt stabil steht. Dann prüfe nach.",
        "Państwo jest o wiele za duże. Przesuwaj rogi, aż miasteczko będzie stabilne. Potem sprawdź.",
      ),
      Widget,
      hint: T(
        "A steady town needs no corner far too big or far too small. Keep all three near the middle.",
        "Eine stabile Stadt hat keine Ecke, die viel zu groß oder viel zu klein ist. Halte alle drei nahe der Mitte.",
        "Stabilne miasteczko nie ma rogu o wiele za dużego ani za małego. Trzymaj wszystkie trzy blisko środka.",
      ),
    },
  ],
  askDad: T(
    "Papa, who keeps watch over the government to make sure it doesn't take too much power?",
    "Papa, wer passt auf die Regierung auf, damit sie nicht zu viel Macht übernimmt?",
    "Tato, kto pilnuje rządu, aby nie skupił w swoich rękach zbyt dużej władzy?",
  ),
  realLife: {
    title: {
      en: "Trilateral Democratic Balance and Tripartite Dialogue in India",
      de: "Gewaltenteilung und Sozialpartnerschaft in Deutschland",
      pl: "Trójpodział władzy i dialog społeczny w Polsce",
    },
    body: {
      en: "India balances power through the constitutional separation between Parliament, the Executive, and an independent Supreme Court. In the economic arena, tripartite institutions like the Indian Labour Conference bring together central trade unions, employer federations, and government ministries to negotiate fair labor policies, minimum wages, and worker protections.",
      de: "Deutschlands demokratische Ordnung stützt sich auf Gewaltenteilung (Bundestag, Bundesrat, Gerichte) und die 'Sozialpartnerschaft' (Zusammenarbeit von Gewerkschaften, Arbeitgeberverbänden und Gesetzgeber bei Tarifverträgen).",
      pl: "Ustrój Rzeczypospolitej Polskiej opiera się na trójpodziale i równowadze władzy ustawodawczej (Sejm i Senat), wykonawczej (Prezydent i Rada Ministrów) oraz sądowniczej (niezależne sądy i trybunały). W sferze gospodarczej art. 20 Konstytucji RP nakazuje dialog partnerów społecznych. W Radzie Dialogu Społecznego przedstawiciele rządu, związków zawodowych i organizacji pracodawców wspólnie negocjują warunki pracy, płacę minimalną i reformy gospodarcze.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Constitutional separation of powers mandates institutional checks and balances among legislative, executive, and independent judicial branches.",
          de: "Artikel 20, Absatz 2 des Grundgesetzes verankert die Gewaltenteilung in Gesetzgebung, vollziehende Gewalt und Rechtsprechung.",
          pl: "Art. 10 Konstytucji Rzeczypospolitej Polskiej stanowi: 'Ustrój Rzeczypospolitej Polskiej opiera się na podziale i równowadze władzy ustawodawczej, władzy wykonawczej i władzy sądowniczej'.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Constitutional courts and independent tribunals safeguard individual rights against executive overreach and ensure statutory compliance.",
          de: "Das Bundesverfassungsgericht wacht als Hüter der Verfassung über die Einhaltung der Grundrechte und Grenzen staatlicher Macht.",
          pl: "Trybunał Konstytucyjny oraz niezawisłe sądy (art. 173 Konstytucji RP) stoją na straży praw obywatelskich i zgodności ustaw z konstytucją, chroniąc przed nadużyciami władzy.",
        },
        source: "https://trybunal.gov.pl",
      },
      {
        text: {
          en: "Tripartite social dialogue councils institutionalize negotiations between national trade unions, employer federations, and government ministries.",
          de: "Die Tarifautonomie sichert den Sozialpartnern das Recht zu, Arbeitsbedingungen ohne staatlichen Eingriff eigenverantwortlich auszuhandeln.",
          pl: "Ustawa o Radzie Dialogu Społecznego z 2015 r. tworzy platformę trójstronnej współpracy pracowników, pracodawców i rządu w celu prowadzenia dialogu społecznego i zapewnienia pokoju społecznego.",
        },
        source: "https://rds.gov.pl",
      },
      {
        text: {
          en: "Supreme audit institutions provide independent parliamentary oversight, auditing state finances, budget execution, and public administration transparency.",
          de: "Der Bundesrechnungshof prüft als unabhängiges Organ die gesamte Haushalts- und Wirtschaftsführung des Bundes.",
          pl: "Najwyższa Izba Kontroli (NIK), podległa Sejmowi, jest naczelnym organem kontroli państwowej badającym gospodarność i legalność wydatków publicznych.",
        },
        source: "https://www.nik.gov.pl",
      },
      {
        text: {
          en: "Political philosophy and Montesquieu's doctrine of 'The Spirit of the Laws' establish that liberty requires power checking power through autonomous counterweights.",
          de: "Die Bundeszentrale für politische Bildung dokumentiert Gewaltenteilung als unverzichtbares Wesensmerkmal freiheitlicher Demokratien.",
          pl: "Doktryna Monteskiusza o podziale władz oraz tradycje demokratyczne dowodzą, że wolność obywateli jest bezpieczna tylko wtedy, gdy władza powstrzymuje władzę.",
        },
        source: "https://www.sejm.gov.pl",
      },
    ],
    simplified: [
      {
        en: "We model society as an equilateral triangle with Citizens, Businesses, and Government balancing each other.",
        de: "Wir stellen die Gesellschaft als gleichseitiges Dreieck dar, in dem Bürger, Betriebe und Staat sich balancieren.",
        pl: "Przedstawiamy społeczeństwo jako trójkąt, w którym Obywatele, Przedsiębiorcy i Państwo wzajemnie się równoważą.",
      },
      {
        en: "We show that each corner depends on the others through reciprocal flows: wages, taxes, votes, and public goods.",
        de: "Wir zeigen die gegenseitige Abhängigkeit über Löhne, Steuern, Wahlen und öffentliche Infrastruktur.",
        pl: "Pokazujemy wzajemną zależność poprzez przepływy: podatki, płace, wybory oraz infrastrukturę i prawo.",
      },
      {
        en: "We illustrate the risks of extreme imbalance when any single corner dominates unchecked.",
        de: "Wir veranschaulichen die Gefahren extremer Schieflage, wenn eine einzelne Ecke ungehemmt dominuje.",
        pl: "Wyjaśniamy ryzyko kryzysu i utraty wolności, gdy którykolwiek biegun przejmie władzę absolutną.",
      },
    ],
  },
};
