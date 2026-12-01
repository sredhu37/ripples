import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  FloodDiagram,
  FreeTownDiagram,
  LeakDiagram,
  SafeguardsDiagram,
  SilencedDiagram,
  TownRulerDiagram,
} from "./dictatorship.diagrams";
import { DictatorshipToy } from "./dictatorship.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <DictatorshipToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <DictatorshipToy lang={lang} mode="quiz" onDone={(correct) => onAnswer(!!correct)} />;
}

export const lesson: Lesson = {
  id: "dictatorship",
  takeaway: T(
    "In a dictatorship one ruler has all the power, and people cannot speak up about problems. In a free town they can, so problems get fixed.",
    "In einer Diktatur hat ein Herrscher alle Macht, und die Leute dürfen Probleme nicht ansprechen. In einer freien Stadt dürfen sie das, und Probleme werden behoben.",
    "W dyktaturze jeden władca ma całą władzę, a ludzie nie mogą mówić o problemach. W wolnym mieście mogą, więc problemy się naprawia.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Far Harbor is a small town by the sea.",
          "Fernhafen ist ein kleines Städtchen am Meer.",
          "Odległa Przystań to małe miasteczko nad morzem.",
        ),
        T(
          "A ruler lives there who decides everything alone.",
          "Dort wohnt ein Herrscher, der alles allein entscheidet.",
          "Mieszka tam władca, który o wszystkim decyduje sam.",
        ),
        T(
          "When one ruler holds all the power, it is called a *dictatorship*.",
          "Wenn ein Herrscher alle Macht hat, nennt man das eine *Diktatur*.",
          "Gdy jeden władca ma całą władzę, nazywamy to *dyktaturą*.",
        ),
        T(
          "Nobody checks what the ruler does.",
          "Niemand kontrolliert, was der Herrscher tut.",
          "Nikt nie sprawdza, co robi władca.",
        ),
      ],
      TownRulerDiagram,
    ),
    animatedBeat(
      [
        T(
          "In Far Harbor, people used to meet and read the town paper.",
          "In Fernhafen trafen sich die Leute und lasen die Stadtzeitung.",
          "W Odległej Przystani ludzie spotykali się i czytali gazetę miejską.",
        ),
        T(
          "Now the ruler has stopped the meetings and closed the paper.",
          "Jetzt hat der Herrscher die Treffen verboten und die Zeitung geschlossen.",
          "Teraz władca zakazał spotkań i zamknął gazetę.",
        ),
        T(
          "People cannot vote for a new ruler, either.",
          "Auch einen neuen Herrscher können die Leute nicht wählen.",
          "Ludzie nie mogą też wybrać nowego władcy.",
        ),
      ],
      SilencedDiagram,
    ),
    animatedBeat(
      [
        T(
          "One night, Sam sees water bubbling up on Main Street.",
          "In einer Nacht sieht Sam Wasser auf der Hauptstraße sprudeln.",
          "Pewnej nocy Sam widzi wodę wypływającą na ulicy Głównej.",
        ),
        T(
          "A water pipe under the road has a crack.",
          "Ein Wasserrohr unter der Straße hat einen Riss.",
          "Rura z wodą pod ulicą ma pęknięcie.",
        ),
        T(
          "Sam knows the ruler does not like bad news.",
          "Sam weiß, dass der Herrscher schlechte Nachrichten nicht mag.",
          "Sam wie, że władca nie lubi złych wiadomości.",
        ),
        T(
          "So Sam and Finn stay quiet, and nobody fixes the pipe.",
          "Also bleiben Sam und Finn still, und niemand repariert das Rohr.",
          "Dlatego Sam i Finn milczą i nikt nie naprawia rury.",
        ),
      ],
      LeakDiagram,
    ),
    animatedBeat(
      [
        T(
          "Days go by, and the crack gets bigger.",
          "Tage vergehen, und der Riss wird größer.",
          "Mijają dni, a pęknięcie robi się większe.",
        ),
        T(
          "Soon water fills the cellars on Main Street.",
          "Bald läuft Wasser in die Keller der Hauptstraße.",
          "Wkrótce woda zalewa piwnice przy ulicy Głównej.",
        ),
        T(
          "Bea's flour gets wet, and she cannot bake bread.",
          "Beas Mehl wird nass, und sie kann kein Brot backen.",
          "Mąka Bei robi się mokra i nie może piec chleba.",
        ),
        T(
          "The ruler never heard about it, so nothing gets fixed.",
          "Der Herrscher hat nie davon gehört, also wird nichts repariert.",
          "Władca nigdy o tym nie usłyszał, więc nic się nie naprawia.",
        ),
      ],
      FloodDiagram,
    ),
    animatedBeat(
      [
        T(
          "Now picture a free town with the same crack in the pipe.",
          "Stell dir nun eine freie Stadt mit demselben Riss im Rohr vor.",
          "Wyobraź sobie teraz wolne miasto z takim samym pęknięciem w rurze.",
        ),
        T(
          "Sam speaks up, because everybody may say what is wrong.",
          "Sam meldet sich, denn jeder darf sagen, was nicht stimmt.",
          "Sam się odzywa, bo każdy może powiedzieć, co jest nie tak.",
        ),
        T(
          "Being allowed to say it is called *freedom of speech*.",
          "Dass man es sagen darf, nennt man *Meinungsfreiheit*.",
          "To, że wolno o tym mówić, nazywamy *wolnością słowa*.",
        ),
        T(
          "The paper tells the town, and a repair crew comes quickly.",
          "Die Zeitung berichtet, und ein Reparaturteam kommt schnell.",
          "Gazeta informuje miasto i ekipa naprawcza szybko przyjeżdża.",
        ),
        T(
          "The pipe is fixed, and the cellars stay dry.",
          "Das Rohr wird repariert, und die Keller bleiben trocken.",
          "Rura zostaje naprawiona, a piwnice pozostają suche.",
        ),
      ],
      FreeTownDiagram,
    ),
    animatedBeat(
      [
        T(
          "Free towns keep power in check with strong rules called *safeguards*.",
          "Freie Städte halten Macht mit starken Regeln in Schach, den *Schutzregeln*.",
          "Wolne miasta pilnują władzy mocnymi zasadami, zwanymi *zabezpieczeniami*.",
        ),
        T(
          "Independent judges make sure that everybody follows the rules, even leaders.",
          "Unabhängige Richter sorgen dafür, dass sich alle an die Regeln halten, auch die Anführer.",
          "Niezależni sędziowie pilnują, by wszyscy przestrzegali zasad, także rządzący.",
        ),
        T(
          "A free newspaper tells everyone what is going on.",
          "Eine freie Zeitung erzählt allen, was los ist.",
          "Wolna gazeta mówi wszystkim, co się dzieje.",
        ),
        T(
          "In elections, people choose a new leader peacefully.",
          "Bei Wahlen wählen die Leute friedlich eine neue Führung.",
          "W wyborach ludzie spokojnie wybierają nowych przywódców.",
        ),
      ],
      SafeguardsDiagram,
    ),
  ],
  toyIntro: T(
    "Slide the days forward. Try it when Sam stays quiet and when Sam speaks up.",
    "Schiebe die Tage vor. Probiere es aus, wenn Sam schweigt und wenn Sam sich meldet.",
    "Przesuń dni do przodu. Sprawdź, co się dzieje, gdy Sam milczy i gdy Sam się odzywa.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Who makes the decisions in a dictatorship?",
        "Wer trifft in einer Diktatur die Entscheidungen?",
        "Kto podejmuje decyzje w dyktaturze?",
      ),
      options: [
        {
          text: T(
            "All the people of the town, in one big vote",
            "Alle Leute der Stadt bei einer großen Wahl",
            "Wszyscy mieszkańcy miasta w jednym wielkim głosowaniu",
          ),
        },
        {
          text: T(
            "One ruler, and nobody can check the ruler",
            "Ein Herrscher, und niemand kann ihn kontrollieren",
            "Jeden władca, którego nikt nie może sprawdzać",
          ),
          correct: true,
        },
        {
          text: T(
            "The shopkeepers, who take turns each week",
            "Die Ladenbesitzer, die sich jede Woche abwechseln",
            "Sklepikarze, którzy co tydzień zmieniają się po kolei",
          ),
        },
      ],
      hint: T(
        "In a dictatorship one ruler holds all the power. People cannot vote the ruler out or check what the ruler does.",
        "In einer Diktatur hat ein Herrscher alle Macht. Die Leute können ihn nicht abwählen und nicht kontrollieren.",
        "W dyktaturze jeden władca ma całą władzę. Ludzie nie mogą go odwołać ani sprawdzać, co robi.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why did the cracked pipe in Far Harbor get so much worse?",
        "Warum wurde der Rohrbruch in Fernhafen so viel schlimmer?",
        "Dlaczego pęknięta rura w Odległej Przystani zrobiła się o wiele gorsza?",
      ),
      options: [
        {
          text: T(
            "The pipe was made of the wrong stone",
            "Das Rohr war aus dem falschen Stein gemacht",
            "Rura była zrobiona z niewłaściwego kamienia",
          ),
        },
        {
          text: T(
            "It rained for many weeks in a row",
            "Es regnete viele Wochen hintereinander",
            "Przez wiele tygodni z rzędu padał deszcz",
          ),
        },
        {
          text: T(
            "People could not tell the ruler about the problem",
            "Die Leute konnten dem Herrscher das Problem nicht sagen",
            "Ludzie nie mogli powiedzieć władcy o problemie",
          ),
          correct: true,
        },
      ],
      hint: T(
        "In Far Harbor nobody could speak up, so the ruler never heard about the crack and nobody fixed it.",
        "In Fernhafen durfte niemand etwas sagen. Der Herrscher hörte nie vom Riss, und niemand reparierte ihn.",
        "W Odległej Przystani nikt nie mógł się odezwać. Władca nie usłyszał o pęknięciu i nikt go nie naprawił.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Make the cellars almost dry after six days. Choose what Sam does, then press Check.",
        "Mach die Keller nach sechs Tagen fast trocken. Wähle, was Sam tut, und drücke auf Prüfen.",
        "Zrób tak, by po sześciu dniach piwnice były prawie suche. Wybierz, co robi Sam, i naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "When Sam speaks up, the town hears about the crack on day one and the pipe is mended. Set six days and try that.",
        "Wenn Sam sich meldet, erfährt die Stadt gleich am ersten Tag vom Riss, und das Rohr wird repariert. Stelle sechs Tage ein und probiere es.",
        "Gdy Sam się odzywa, miasto już pierwszego dnia dowiaduje się o pęknięciu i rura zostaje naprawiona. Ustaw sześć dni i spróbuj.",
      ),
    },
  ],
  askDad: T(
    "Papa, why does the constitution protect basic rights and free speech so that no ruler can take them away?",
    "Papa, warum hat das deutsche Grundgesetz Regeln, die niemals geändert werden dürfen, nicht einmal durch Mehrheitsbeschluss?",
    "Tato, dlaczego konstytucja chroni podstawowe prawa i wolność słowa tak, by żaden władca nie mógł ich odebrać?",
  ),
  realLife: {
    title: {
      en: "The Emergency and Constitutional Safeguards in India",
      de: "Die Ewigkeitsklausel im Grundgesetz",
      pl: "Gwarancje konstytucyjne i obrona wolności w Polsce",
    },
    body: {
      en: "During the Emergency in India (1975 to 1977), civil liberties were suspended, press censorship was imposed, and opposition leaders were jailed. Following immense public pushback and democratic elections, Parliament enacted the 44th Constitutional Amendment in 1978, creating ironclad safeguards so that fundamental rights like Article 21 cannot be suspended even during an emergency.",
      de: "Deutschland litt unter der NS-Diktatur (1933 bis 1945) und der SED-Diktatur in der DDR (1949 bis 1989). Damit dies nie wieder geschieht, schuf das Grundgesetz eine 'Ewigkeitsklausel' (Art. 79 Abs. 3), die Menschenwürde, Demokratie und Rechtsstaatlichkeit für immer schützt.",
      pl: "Polska doświadczyła w XX wieku okupacji totalitarnej oraz dziesięcioleci komunistycznej dyktatury PRL z monopolem jednej partii, cenzurą i stanem wojennym. Pokojowy ruch Solidarności doprowadził do odzyskania wolności w 1989 r. Aby wykluczyć powrót tyranii, Konstytucja RP w art. 13 zakazuje partii odwołujących się do metod totalitarnych, w art. 54 zakazuje cenzury prewencyjnej, a w art. 30 uznaje godność człowieka za nienaruszalną.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Constitutional anti-authoritarian clauses prohibit political organizations whose programs appeal to totalitarian methods and practices of Nazism, fascism, or communism.",
          de: "Artikel 79 Absatz 3 des Grundgesetzes (die Ewigkeitsklausel) verbietet jede Änderung der Menschenwürde sowie der demokratischen Grundordnung.",
          pl: "Art. 13 Konstytucji RP zakazuje istnienia partii i organizacji odwołujących się w swoich programach do totalitarnych metod i praktyk nazizmu, faszyzmu i komunizmu.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Constitutional human dignity clauses establish inherent and inalienable dignity as the untouchable foundation of all state and individual rights.",
          de: "Artikel 1 Absatz 1 des Grundgesetzes bestimmt: 'Die Würde des Menschen ist unantastbar. Sie zu achten und zu schützen ist Verpflichtung aller staatlichen Gewalt.'",
          pl: "Art. 30 Konstytucji RP deklaruje: 'Przyrodzona i niezbywalna godność człowieka stanowi źródło wolności i praw człowieka i obywatela. Jest ona nienaruszalna, a jej poszanowanie i ochrona jest obowiązkiem władz publicznych'.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Constitutional free speech provisions guarantee freedom of expression and explicitly prohibit preemptive censorship of news media.",
          de: "Artikel 5 des Grundgesetzes garantiert die Pressefreiheit und bestimmt ausdrücklich: 'Eine Zensur findet nicht statt.'",
          pl: "Art. 54 Konstytucji RP gwarantuje wolność wyrażania swoich poglądów oraz pozyskiwania i rozpowszechniania informacji, jednoznacznie zakazując cenzury prewencyjnej.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19970780483",
      },
      {
        text: {
          en: "Historical archives document that authoritarian suppression of feedback mechanisms and independent journalism causes systemic blindness and governance failures.",
          de: "Historische Studien des Deutschen Historischen Museums belegen den Zusammenbruch staatlicher Fehlerrückmeldung unter totalitärer Pressekontrolle.",
          pl: "Zbiory Europejskiego Centrum Solidarności i Ośrodka KARTA dokumentują, jak monopol informacyjny i brak niezależnej prasy w PRL prowadziły do zatajania katastrof i kryzysów.",
        },
        source: "https://ecs.gda.pl",
      },
      {
        text: {
          en: "Civic education institutions define dictatorship by the lack of separation of powers, absence of legitimate political opposition, and violation of human rights.",
          de: "Materialien der Bundeszentrale für politische Bildung definieren Diktaturen durch das Fehlen von Gewaltenteilung und die Unterdrückung der Opposition.",
          pl: "Opracowania edukacyjne Centrum Edukacji Obywatelskiej definiują dyktaturę poprzez brak trójpodziału władzy, eliminację opozycji i tłumienie praw obywatelskich.",
        },
        source: "https://ceo.org.pl",
      },
    ],
    simplified: [
      {
        en: "We demonstrate the danger of dictatorship through a silenced leaking water pipe, illustrating the failure of feedback loops.",
        de: "Wir zeigen die Gefahr einer Diktatur anhand eines verschwiegenen Wasserrohrbruchs, der das Scheitern von Rückmeldungen verdeutlicht.",
        pl: "Przedstawiamy niebezpieczeństwo dyktatury na przykładzie zatajonego wycieku wody z rury, ilustrując zgubne skutki braku informacji zwrotnej.",
      },
      {
        en: "We portray dictatorships as systems where fear replaces cooperation and accountability.",
        de: "Wir stellen Diktaturen als Systeme dar, in denen Angst das Vertrauen und die Rechenschaftspflicht verdrängt.",
        pl: "Ukazujemy dyktaturę jako ustrój, w którym strach niszczy współpracę, zaufanie i odpowiedzialność.",
      },
      {
        en: "We tell the story in a made-up town. Real dictatorships differ, but all of them have unchecked power.",
        de: "Wir erzählen die Geschichte in einer ausgedachten Stadt. Echte Diktaturen unterscheiden sich, aber alle haben unkontrollierte Macht.",
        pl: "Opowiadamy tę historię w zmyślonym mieście. Prawdziwe dyktatury różnią się od siebie, ale każda ma władzę bez kontroli.",
      },
      {
        en: "We call independent courts, a free press and elections safeguards: rules that keep power in check.",
        de: "Wir nennen unabhängige Gerichte, freie Presse und Wahlen Schutzregeln: Regeln, die Macht in Schach halten.",
        pl: "Niezależne sądy, wolną prasę i wybory nazywamy zabezpieczeniami: zasadami, które pilnują władzy.",
      },
    ],
  },
};
