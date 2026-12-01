import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  EmptyShopDiagram,
  FinnWearsDiagram,
  NewBootsDiagram,
  QueueDiagram,
  SignDiagram,
  TruthDiagram,
} from "./marketing.diagrams";
import { MarketingToy } from "./marketing.toy";
import "./marketing.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <MarketingToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <MarketingToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "marketing",
  takeaway: T(
    "Sam tells people the truth about his boots, so they find his shop and trust it.",
    "Sam sagt den Leuten die Wahrheit über seine Stiefel. So finden sie seinen Laden und vertrauen ihm.",
    "Sam mówi ludziom prawdę o swoich butach. Dzięki temu znajdują jego sklep i mu ufają.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Sam is a shoemaker. That means his job is to make shoes and boots.",
          "Sam ist Schuhmacher. Das heißt, sein Beruf ist es, Schuhe und Stiefel zu machen.",
          "Sam jest szewcem. To znaczy, że jego praca to robienie butów.",
        ),
        T(
          "Today he finishes new boots. They keep feet dry in puddles.",
          "Heute wird er mit neuen Stiefeln fertig. Sie halten die Füße in Pfützen trocken.",
          "Dziś kończy nowe buty. W kałużach stopy zostają suche.",
        ),
        T(
          "Sam is proud. These are the best boots he has ever made.",
          "Sam ist stolz. Das sind die besten Stiefel, die er je gemacht hat.",
          "Sam jest dumny. To najlepsze buty, jakie kiedykolwiek zrobił.",
        ),
      ],
      NewBootsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Sam puts the boots on a shelf at the back of his shop.",
          "Sam stellt die Stiefel auf ein Regal hinten in seinem Laden.",
          "Sam stawia buty na półce w głębi swojego sklepu.",
        ),
        T(
          "Days go by. Nobody comes in.",
          "Die Tage vergehen. Niemand kommt herein.",
          "Mijają dni. Nikt nie wchodzi do sklepu.",
        ),
        T(
          "Nobody knows about the boots, so nobody buys them.",
          "Niemand weiß von den Stiefeln, also kauft sie auch niemand.",
          "Nikt nie wie o butach, więc nikt ich nie kupuje.",
        ),
      ],
      EmptyShopDiagram,
    ),
    animatedBeat(
      [
        T(
          "Sam paints a big sign and hangs it at the harbor.",
          "Sam malt ein großes Schild und hängt es am Hafen auf.",
          "Sam maluje duży szyld i wiesza go w porcie.",
        ),
        T(
          "The sign shows a boot and a dry foot.",
          "Auf dem Schild sind ein Stiefel und ein trockener Fuß zu sehen.",
          "Na szyldzie widać but i suchą stopę.",
        ),
        T(
          "Telling people the truth about what you made is called *marketing*.",
          "Den Leuten die Wahrheit über das zu sagen, was man gemacht hat, heißt *Marketing*.",
          "Mówienie ludziom prawdy o tym, co zrobiłeś, nazywa się *marketingiem*.",
        ),
      ],
      SignDiagram,
    ),
    animatedBeat(
      [
        T(
          "Then Sam lets Finn try a pair on the wet pier.",
          "Dann lässt Sam Finn ein Paar auf dem nassen Steg ausprobieren.",
          "Potem Sam pozwala Finnowi przymierzyć parę na mokrym molo.",
        ),
        T(
          "Everyone sees Finn splash through puddles with dry feet.",
          "Alle sehen, wie Finn mit trockenen Füßen durch Pfützen platscht.",
          "Wszyscy widzą, jak Finn chlapie w kałużach z suchymi stopami.",
        ),
        T(
          "Showing your product at work, for everyone to see, is called *advertising*.",
          "Ein Produkt im Einsatz für alle sichtbar zu zeigen, heißt *Werbung*.",
          "Pokazywanie produktu w działaniu, na oczach wszystkich, nazywa się *reklamą*.",
        ),
      ],
      FinnWearsDiagram,
    ),
    animatedBeat(
      [
        T(
          "The news travels fast around the harbor.",
          "Die Neuigkeit spricht sich schnell am Hafen herum.",
          "Wiadomość szybko rozchodzi się po porcie.",
        ),
        T(
          "People line up at Sam's shop.",
          "Die Leute stellen sich vor Sams Laden an.",
          "Ludzie ustawiają się w kolejce przed sklepem Sama.",
        ),
        T(
          "Each pays two coins for a pair. Now Sam can make more boots.",
          "Jeder zahlt zwei Münzen für ein Paar. Jetzt kann Sam mehr Stiefel machen.",
          "Każdy płaci dwie monety za parę. Teraz Sam może zrobić więcej butów.",
        ),
      ],
      QueueDiagram,
    ),
    animatedBeat(
      [
        T(
          "Sam's sign says only true things. His boots keep feet dry.",
          "Auf Sams Schild stehen nur wahre Dinge. Seine Stiefel halten Füße trocken.",
          "Na szyldzie Sama są tylko prawdziwe rzeczy. Jego buty chronią stopy przed wodą.",
        ),
        T(
          "A sign with a lie tricks people. They stop trusting the shop.",
          "Ein Schild mit einer Lüge täuscht die Leute. Sie vertrauen dem Laden nicht mehr.",
          "Szyld z kłamstwem oszukuje ludzi. Przestają ufać sklepowi.",
        ),
        T(
          "True words keep customers coming back.",
          "Wahre Worte bringen Kunden immer wieder zurück.",
          "Prawdziwe słowa sprawiają, że klienci wracają.",
        ),
      ],
      TruthDiagram,
    ),
  ],
  toyIntro: T(
    "Pick ways to tell the villagers about Sam's boots. Reach eight people and still earn coins.",
    "Wähle Wege, den Dorfbewohnern von Sams Stiefeln zu erzählen. Erreiche acht Leute und verdiene Münzen.",
    "Wybierz sposoby, by opowiedzieć mieszkańcom o butach Sama. Dotrzyj do ośmiu osób i zarób monety.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why did nobody come to Sam's shop at first?",
        "Warum kam am Anfang niemand in Sams Laden?",
        "Dlaczego na początku nikt nie przychodził do sklepu Sama?",
      ),
      options: [
        {
          text: T(
            "The boots were too heavy",
            "Die Stiefel waren zu schwer",
            "Buty były za ciężkie",
          ),
        },
        {
          text: T(
            "Nobody knew about the boots",
            "Niemand wusste von den Stiefeln",
            "Nikt nie wiedział o butach",
          ),
          correct: true,
        },
        {
          text: T(
            "The shop was closed all week",
            "Der Laden war die ganze Woche zu",
            "Sklep był zamknięty cały tydzień",
          ),
        },
      ],
      hint: T(
        "The boots sat on a shelf at the back. People cannot want what they do not know about.",
        "Die Stiefel standen hinten im Regal. Man kann nichts wollen, von dem man nichts weiß.",
        "Buty stały na półce w głębi. Nie da się chcieć czegoś, o czym się nie wie.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "A sign promises dry feet, but the boots leak. What is wrong?",
        "Ein Schild verspricht trockene Füße, aber die Stiefel sind undicht. Was ist falsch?",
        "Szyld obiecuje suche stopy, ale buty przeciekają. Co jest nie tak?",
      ),
      options: [
        {
          text: T(
            "The sign is too colorful",
            "Das Schild ist zu bunt",
            "Szyld jest zbyt kolorowy",
          ),
        },
        {
          text: T(
            "The boots are too cheap",
            "Die Stiefel sind zu billig",
            "Buty są zbyt tanie",
          ),
        },
        {
          text: T(
            "The sign is not true, so people lose trust",
            "Das Schild ist nicht wahr, also verlieren die Leute das Vertrauen",
            "Szyld nie jest prawdziwy, więc ludzie tracą zaufanie",
          ),
          correct: true,
        },
      ],
      hint: T(
        "A sign must say what is true. If it does not, people feel tricked and stop trusting the shop.",
        "Ein Schild muss sagen, was stimmt. Sonst fühlen sich die Leute getäuscht und vertrauen dem Laden nicht mehr.",
        "Szyld musi mówić prawdę. Inaczej ludzie czują się oszukani i przestają ufać sklepowi.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Sam has two coins. The harbor sign costs two coins and reaches four villagers. Switch it on!",
        "Sam hat zwei Münzen. Das Hafenschild kostet zwei Münzen und erreicht vier Leute. Schalte es ein!",
        "Sam ma dwie monety. Szyld w porcie kosztuje dwie monety i dociera do czterech osób. Włącz go!",
      ),
      Widget,
      hint: T(
        "Tap the harbor sign button so it lights up, then press Check.",
        "Tippe auf den Knopf Hafenschild, bis er leuchtet, und drücke dann auf Prüfen.",
        "Dotknij przycisku szyldu w porcie, aż się zaświeci, i naciśnij Sprawdź.",
      ),
    },
  ],
  askDad: T(
    "Papa, when we see an ad on a billboard or on the internet, how do we know if it is telling the real truth?",
    "Papa, wenn wir Werbung auf einem Plakat oder im Internet sehen, woher wissen wir dann, ob sie wirklich die Wahrheit sagt?",
    "Tato, kiedy widzimy reklamę na plakacie lub w internecie, skąd wiemy, czy mówi ona całą prawdę?",
  ),
  realLife: {
    title: {
      en: "Consumer protection and truthful advertising in India",
      de: "Werbegesetze und Verbraucherschutz in Deutschland",
      pl: "Etyka reklamy i ochrona konsumentów w Polsce",
    },
    body: {
      en: "In India, truthful marketing and consumer protection are governed by the Consumer Protection Act, 2019 and monitored by the Central Consumer Protection Authority (CCPA) alongside the Advertising Standards Council of India (ASCI). Companies are prohibited from publishing misleading advertisements or making unsubstantiated claims about products. Honest advertising helps consumers discover products that genuinely solve everyday challenges.",
      de: "In Deutschland regelt das Gesetz gegen den unlauteren Wettbewerb (UWG) die geschäftliche Werbung streng. Unternehmen ist es gesetzlich verboten, irreführende Angaben über Produkte zu machen. Der Deutsche Werberat prüft Beschwerden von Bürgerinnen und Bürgern.",
      pl: "W Polsce uczciwość przekazu reklamowego reguluje Ustawa o zwalczaniu nieuczciwej konkurencji oraz Ustawa o przeciwdziałaniu nieuczciwym praktykom rynkowym, a nad rynkiem czuwa UOKiK i Rada Reklamy. Firmy nie mogą wprowadzać konsumentów w błąd fałszywymi obietnicami ani ukrywać istotnych cech towaru. Rzetelna reklama łączy twórców produktów z zadowolonymi odbiorcami.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Consumer protection and unfair competition laws strictly prohibit misleading advertising and unsubstantiated product claims.",
          de: "Das Gesetz gegen den unlauteren Wettbewerb (UWG) verbietet irreführende geschäftliche Handlungen und falsche Werbeversprechen.",
          pl: "Ustawa o zwalczaniu nieuczciwej konkurencji oraz ustawa o przeciwdziałaniu nieuczciwym praktykom rynkowym zabraniają wprowadzania w błąd w reklamie.",
        },
        source: "https://uokik.gov.pl/nieuczciwe_praktyki_rynkowe.php",
      },
      {
        text: {
          en: "Advertising standards self-regulatory bodies investigate public complaints regarding misleading or inappropriate commercial campaigns.",
          de: "Der Deutsche Werberat prüft als Selbstkontrollorgan Beschwerden von Bürgern über unangemessene oder irreführende Werbung.",
          pl: "Rada Reklamy i Komisja Etyki Reklamy rozpatrują skargi konsumentów na nieetyczne lub wprowadzające w błąd kampanie promocyjne.",
        },
        source: "https://radareklamy.pl/",
      },
      {
        text: {
          en: "Digital economy associations publish guidance on influencer transparency, sponsored disclosures, and clear commercial identifiers.",
          de: "Branchenverbände der Digitalwirtschaft veröffentlichen Leitfäden zu Kennzeichnungspflichten und Transparenz im Online-Marketing.",
          pl: "Związki branży cyfrowej (takie jak IAB Polska) wydają standardy i wytyczne dotyczące transparentnego oznaczania reklam i influencer marketingu.",
        },
        source: "https://iab.org.pl/",
      },
      {
        text: {
          en: "Chambers of Commerce advise entrepreneurs on consumer rights, truthful pricing disclosures, and fair competitive conduct.",
          de: "Industrie- und Handelskammern (IHK) beraten Gewerbetreibende zu rechtssicherem Marketing und fairem Wettbewerbsverhalten.",
          pl: "Izby gospodarcze i organizacje przedsiębiorców doradzają firmom w zakresie praw konsumenta i zgodnego z prawem marketingu.",
        },
        source: "https://kig.pl/",
      },
      {
        text: {
          en: "In marketing economics, advertising serves an information-sharing function that reduces consumer search costs when kept truthful.",
          de: "In der Volkswirtschaft erfüllt ehrliche Werbung eine Informationsfunktion, die Suchkosten für Verbraucher senkt.",
          pl: "W ekonomii rzetelna reklama pełni funkcję informacyjną, obniżając koszty poszukiwania towarów przez konsumentów.",
        },
        source: "https://wirtschaftslexikon.gabler.de/definition/werbung-49591",
      },
    ],
    simplified: [
      {
        en: "In the story, Sam uses a simple painted wooden sign and a sample pair. In modern commerce, marketing utilizes digital channels, television, and print media.",
        de: "In der Geschichte nutzt Sam ein einfaches Holzschild und eine Probe. In der modernen Wirtschaft umfasst Marketing digitale Kanäle, Fernsehen und Print.",
        pl: "W opowieści Sam używa prostego drewnianego szyldu i pary próbnej. We współczesnej gospodarce marketing wykorzystuje media cyfrowe, internet, telewizję i prasę.",
      },
      {
        en: "Advertising costs in real companies involve budgets, agencies, and analytics, whereas our toy simplifies this into immediate visitor counts.",
        de: "Werbekosten in Unternehmen erfordern Budgetplanung und Agenturen, während unser Spiel dies auf sofortige Besucherzahlen vereinfacht.",
        pl: "Koszty reklamy w firmach wymagają planowania budżetu i analizy rynku, podczas gdy nasza minigra upraszcza to do natychmiastowej liczby odwiedzających.",
      },
    ],
  },
};
