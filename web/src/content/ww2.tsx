import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BasicLawDiagram,
  OneVoiceDiagram,
  RiseDiagram,
  StolpersteinDiagram,
  UnitedNationsDiagram,
  WarDiagram,
  WhiteRoseDiagram,
} from "./ww2.diagrams";
import { Ww2Toy } from "./ww2.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <Ww2Toy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <Ww2Toy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "ww2",
  takeaway: T(
    "After a dictatorship and a terrible war, the world wrote down human rights. Every person's dignity must be protected, every day.",
    "Nach einer Diktatur und einem schrecklichen Krieg schrieb die Welt die Menschenrechte auf. Die Würde jedes Menschen soll jeden Tag geschützt werden.",
    "Po dyktaturze i strasznej wojnie świat spisał prawa człowieka. Godność każdego człowieka trzeba chronić każdego dnia.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "On her way to school, Anjali sees a small brass square in the pavement.",
          "Auf dem Weg zur Schule entdeckt Mia ein kleines Messingquadrat im Gehweg.",
          "W drodze do szkoły Zofia widzi w chodniku mały mosiężny kwadrat.",
        ),
        T(
          "It is called a *Stolperstein*, a stumbling stone.",
          "Es ist ein *Stolperstein*. So nennt man diese Gedenksteine.",
          "To *Stolperstein*, czyli kamień pamięci.",
        ),
        T(
          "A name is engraved on it. The person once lived in this house.",
          "Ein Name ist eingraviert. Dieser Mensch hat einmal in diesem Haus gewohnt.",
          "Wygrawerowano na nim imię i nazwisko. Ta osoba mieszkała kiedyś w tym domu.",
        ),
        T(
          "Why does the stone remember this person? Let us find out.",
          "Warum erinnert der Stein an diesen Menschen? Das finden wir heraus.",
          "Dlaczego kamień przypomina tę osobę? Dowiedzmy się.",
        ),
      ],
      StolpersteinDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Long ago, life in Germany was hard, and many people felt afraid.",
          "Vor langer Zeit war das Leben in Deutschland schwer, und viele Menschen hatten Angst.",
          "Dawno temu życie w Niemczech było trudne i wielu ludzi się bało.",
        ),
        T(
          "Some leaders made big promises that were not true.",
          "Manche Anführer machten große Versprechen, die nicht stimmten.",
          "Niektórzy przywódcy składali wielkie obietnice, które nie były prawdziwe.",
        ),
        T(
          "Then the Nazi government ended democracy and banned all other parties.",
          "Dann beendete die NS-Regierung die Demokratie und verbot alle anderen Parteien.",
          "Potem rząd nazistowski zakończył demokrację i zakazał wszystkich innych partii.",
        ),
        T(
          "Now one group made all the rules. That is a *dictatorship*.",
          "Jetzt machte nur noch eine Gruppe alle Regeln. Das ist eine *Diktatur*.",
          "Teraz tylko jedna grupa ustalała wszystkie zasady. To *dyktatura*.",
        ),
      ],
      RiseDiagram,
    ),
    animatedBeat(
      [
        T(
          "Independent newspapers were closed.",
          "Unabhängige Zeitungen wurden verboten.",
          "Niezależne gazety zamknięto.",
        ),
        T(
          "The radio only said what the rulers wanted.",
          "Das Radio sagte nur, was die Herrscher wollten.",
          "Radio mówiło tylko to, czego chcieli władcy.",
        ),
        T(
          "Telling people only one side, so they agree, is called *propaganda*.",
          "Wenn man Leuten nur eine Seite erzählt, damit sie zustimmen, nennt man das *Propaganda*.",
          "Gdy mówi się ludziom tylko jedną stronę, żeby się zgodzili, nazywamy to *propagandą*.",
        ),
        T(
          "Rights were taken away from people who disagreed, and from whole groups. That was cruel and unfair.",
          "Menschen, die anderer Meinung waren, und ganze Gruppen verloren ihre Rechte. Das war grausam und ungerecht.",
          "Odebrano prawa ludziom, którzy się nie zgadzali, oraz całym grupom. To było okrutne i niesprawiedliwe.",
        ),
      ],
      OneVoiceDiagram,
    ),
    animatedBeat(
      [
        T(
          "In September 1939, Germany attacked Poland and World War 2 began.",
          "Im September 1939 griff Deutschland Polen an. Der Zweite Weltkrieg begann.",
          "We wrześniu 1939 roku Niemcy napadły na Polskę. Zaczęła się II wojna światowa.",
        ),
        T(
          "Soon many countries all over the world were fighting.",
          "Bald kämpften viele Länder auf der ganzen Welt.",
          "Wkrótce walczyło wiele krajów na całym świecie.",
        ),
        T(
          "Homes, schools and old towns across Europe were left in ruins.",
          "Häuser, Schulen und alte Städte lagen in ganz Europa in Trümmern.",
          "Domy, szkoły i stare miasta w całej Europie legły w gruzach.",
        ),
        T(
          "Millions of people lost their lives. It was a very sad time.",
          "Millionen Menschen verloren ihr Leben. Es war eine sehr traurige Zeit.",
          "Miliony ludzi straciły życie. To był bardzo smutny czas.",
        ),
        T(
          "In 1945, the Nazi dictatorship fell and the war ended.",
          "1945 brach die NS-Diktatur zusammen, und der Krieg war zu Ende.",
          "W 1945 roku nazistowska dyktatura upadła i wojna się skończyła.",
        ),
      ],
      WarDiagram,
    ),
    animatedBeat(
      [
        T(
          "Hans and Sophie Scholl were a brother and sister. They studied in Munich.",
          "Hans und Sophie Scholl waren Geschwister. Sie studierten in München.",
          "Hans i Sophie Scholl byli rodzeństwem. Studiowali w Monachium.",
        ),
        T(
          "They did not agree with how the rulers treated people.",
          "Sie fanden nicht gut, wie die Herrscher die Menschen behandelten.",
          "Nie zgadzali się z tym, jak władcy traktowali ludzi.",
        ),
        T(
          "So they started a secret group called the White Rose.",
          "Also gründeten sie eine geheime Gruppe, die Weiße Rose.",
          "Dlatego założyli tajną grupę o nazwie Biała Róża.",
        ),
        T(
          "They secretly printed leaflets that asked people to stand up for what is right.",
          "Heimlich druckten sie Flugblätter. Darin baten sie die Menschen, für das Richtige einzustehen.",
          "Potajemnie drukowali ulotki, w których prosili ludzi, by stanęli po stronie tego, co słuszne.",
        ),
        T(
          "Standing up for others, even when it is scary, is called *civil courage*.",
          "Für andere einzustehen, auch wenn es Angst macht, nennt man *Zivilcourage*.",
          "Stawanie w obronie innych, nawet gdy jest strasznie, to *odwaga cywilna*.",
        ),
      ],
      WhiteRoseDiagram,
    ),
    animatedBeat(
      [
        T(
          "After the war, people wanted to make sure it would never happen again.",
          "Nach dem Krieg wollten die Menschen sicher sein, dass so etwas nie wieder passiert.",
          "Po wojnie ludzie chcieli mieć pewność, że to się nigdy więcej nie powtórzy.",
        ),
        T(
          "In 1945, countries from around the world met in San Francisco.",
          "1945 trafen sich Länder aus aller Welt in San Francisco.",
          "W 1945 roku kraje z całego świata spotkały się w San Francisco.",
        ),
        T(
          "Together they started the *United Nations* to help keep the peace.",
          "Gemeinsam gründeten sie die *Vereinten Nationen*, um den Frieden zu sichern.",
          "Razem założyły *Organizację Narodów Zjednoczonych*, by pomagać chronić pokój.",
        ),
        T(
          "In 1948, they agreed on the Universal Declaration of Human Rights.",
          "1948 einigten sie sich auf die Allgemeine Erklärung der Menschenrechte.",
          "W 1948 roku uzgodniły Powszechną Deklarację Praw Człowieka.",
        ),
        T(
          "*Human rights* are rules that protect every person, everywhere.",
          "*Menschenrechte* sind Regeln, die jeden Menschen überall schützen.",
          "*Prawa człowieka* to zasady, które chronią każdego człowieka, wszędzie.",
        ),
      ],
      UnitedNationsDiagram,
    ),
    animatedBeat(
      [
        T(
          "In 1949, Germany wrote new rules for the whole country. They are called the *Basic Law*.",
          "1949 schrieb Deutschland neue Regeln für das ganze Land auf. Sie heißen *Grundgesetz*.",
          "W 1949 roku Niemcy spisały nowe zasady dla całego kraju. Nazywają się *Ustawa Zasadnicza*.",
        ),
        T(
          "Article 1 says: 'Human dignity shall be inviolable.'",
          "Artikel 1 sagt: 'Die Würde des Menschen ist unantastbar.'",
          "Artykuł 1 mówi: 'Godność człowieka jest nienaruszalna'.",
        ),
        T(
          "*Dignity* means that every person matters. Nobody may take that away.",
          "*Würde* bedeutet: Jeder Mensch zählt. Niemand darf sie wegnehmen.",
          "*Godność* znaczy, że każdy człowiek się liczy. Nikt nie może jej odebrać.",
        ),
        T(
          "Now Anjali understands why a stone in the pavement remembers one person.",
          "Jetzt versteht Mia, warum ein Stein im Gehweg an einen Menschen erinnert.",
          "Teraz Zofia rozumie, dlaczego kamień w chodniku przypomina jedną osobę.",
        ),
        T(
          "Remembering the past helps us protect everyone's dignity today.",
          "Sich zu erinnern hilft uns, die Würde aller Menschen heute zu schützen.",
          "Pamięć o przeszłości pomaga nam chronić godność wszystkich ludzi dzisiaj.",
        ),
      ],
      BasicLawDiagram,
    ),
  ],
  toyIntro: T(
    "Three pillars hold up the roof that protects everyone. Tap each pillar and watch the roof.",
    "Drei Säulen tragen das Dach, das alle schützt. Tippe auf jede Säule und schau auf das Dach.",
    "Trzy filary podtrzymują dach, który chroni wszystkich. Dotykaj filarów i patrz na dach.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T("What does 'dignity' mean?", "Was bedeutet 'Würde'?", "Co znaczy 'godność'?"),
      options: [
        {
          text: T(
            "Only strong people deserve respect.",
            "Nur starke Menschen verdienen Respekt.",
            "Tylko silni ludzie zasługują na szacunek.",
          ),
        },
        {
          text: T(
            "Every person matters and deserves respect.",
            "Jeder Mensch zählt und verdient Respekt.",
            "Każdy człowiek się liczy i zasługuje na szacunek.",
          ),
          correct: true,
        },
        {
          text: T(
            "People who agree with the rulers matter most.",
            "Menschen, die den Herrschern zustimmen, zählen am meisten.",
            "Najbardziej liczą się ludzie, którzy zgadzają się z władcami.",
          ),
        },
      ],
      hint: T(
        "Dignity belongs to every person, with no exceptions. Article 1 says nobody may take it away.",
        "Würde gehört jedem Menschen, ohne Ausnahme. Artikel 1 sagt: Niemand darf sie wegnehmen.",
        "Godność należy do każdego człowieka, bez wyjątków. Artykuł 1 mówi, że nikt nie może jej odebrać.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What did Hans and Sophie Scholl do?",
        "Was taten Hans und Sophie Scholl?",
        "Co zrobili Hans i Sophie Scholl?",
      ),
      options: [
        {
          text: T(
            "They ran the radio and told people only what the rulers wanted.",
            "Sie leiteten das Radio und sagten den Leuten nur, was die Herrscher wollten.",
            "Prowadzili radio i mówili ludziom tylko to, czego chcieli władcy.",
          ),
        },
        {
          text: T(
            "They started the United Nations at a meeting in San Francisco.",
            "Sie gründeten die Vereinten Nationen bei einem Treffen in San Francisco.",
            "Założyli Organizację Narodów Zjednoczonych na spotkaniu w San Francisco.",
          ),
        },
        {
          text: T(
            "They printed secret leaflets asking people to stand up for what is right.",
            "Sie druckten geheime Flugblätter, die aufriefen, für das Richtige einzustehen.",
            "Drukowali tajne ulotki, które wzywały do obrony tego, co słuszne.",
          ),
          correct: true,
        },
      ],
      hint: T(
        "They were students in Munich. Their secret leaflets asked people to stand up for what is right.",
        "Sie studierten in München. Ihre geheimen Flugblätter riefen dazu auf, für das Richtige einzustehen.",
        "Studiowali w Monachium. Ich tajne ulotki wzywały ludzi, by stanęli po stronie tego, co słuszne.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "The rulers closed the free newspapers. Raise the one pillar that brings back many voices, then press Check.",
        "Die Herrscher schlossen die freien Zeitungen. Stelle die eine Säule auf, die viele Stimmen zurückbringt, und drücke auf Prüfen.",
        "Władcy zamknęli wolne gazety. Podnieś ten jeden filar, który przywraca wiele głosów, i naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Free news lets people hear many sides. Raise only that pillar, then press Check.",
        "Freie Presse lässt Menschen viele Seiten hören. Stelle nur diese Säule auf und drücke auf Prüfen.",
        "Wolna prasa pozwala ludziom usłyszeć wiele stron. Podnieś tylko ten filar i naciśnij Sprawdź.",
      ),
    },
  ],
  askDad: T(
    "Papa, what does civil courage mean when someone around us is being treated unfairly at school?",
    "Papa, was bedeutet Zivilcourage, wenn jemand bei uns an der Schule ungerecht behandelt wird?",
    "Tato, czym jest odwaga cywilna, gdy widzimy, że ktoś w szkole lub na podwórku jest traktowany niesprawiedliwie?",
  ),
  realLife: {
    title: {
      en: "Stolpersteine in European Towns",
      de: "Stolpersteine in deutschen Städten",
      pl: "Kamienie Pamięci (Stolpersteine) w Europie i Polsce",
    },
    body: {
      en: "In hundreds of German towns and cities, small brass cobblestones called Stolpersteine (stumbling stones) are embedded in pavements outside houses. Created by artist Gunter Demnig, each stone is hand-engraved with the name and dates of an individual persecuted under the Nazi regime, ensuring that their names and human dignity are never forgotten.",
      de: "In hunderten deutschen Städten sind kleine Messing-Pflastersteine in Gehwege vor Häusern eingelassen: Stolpersteine. Geschaffen vom Künstler Gunter Demnig, trägt jeder Stein den eingravierten Namen eines verfolgten Menschen, damit deren Schicksal und Würde niemals in Vergessenheit geraten.",
      pl: "W setkach miast w całej Europie, również w Polsce (m.in. we Wrocławiu, Słubicach, Białymstoku czy Mińsku Mazowieckim), w chodniki wmurowywane są małe mosiężne kostki zwane Stolpersteine (kamienie pamięci). Stworzone przez artystę Guntera Demniga, upamiętniają z imienia i nazwiska osoby prześladowane przez reżim nazistowski przed ich dawnymi domami, aby ich los i ludzka godność nigdy nie zostały zapomniane.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "The German Basic Law (Grundgesetz) was promulgated on 23 May 1949, opening with Article 1: Human dignity shall be inviolable.",
          de: "Das deutsche Grundgesetz wurde am 23. Mai 1949 verkündet und beginnt mit Artikel 1: Die Würde des Menschen ist unantastbar.",
          pl: "Niemiecka Ustawa Zasadnicza z 23 maja 1949 r. (Art. 1) oraz Konstytucja RP z 1997 r. (Art. 30) uznają przyrodzoną i nienaruszalną godność człowieka za fundament państwa prawa.",
        },
        source: "https://www.gesetze-im-internet.de/gg/art_1.html",
      },
      {
        text: {
          en: "The White Rose student resistance group distributed six anti-regime leaflets at Ludwig Maximilian University of Munich in 1942-1943.",
          de: "Die Weiße Rose verteilte 1942 und 1943 sechs Flugblätter des Widerstands an der Ludwig-Maximilians-Universität München.",
          pl: "Młodzieżowa grupa oporu Biała Róża (Die Weiße Rose) rozprowadziła sześć ulotków wzywających do sprzeciwu wobec tyranii na Uniwersytecie w Monachium w latach 1942-1943.",
        },
        source: "https://www.weisse-rose-stiftung.de/die-weisse-rose/",
      },
      {
        text: {
          en: "The Charter of the United Nations was signed on 26 June 1945 in San Francisco by representatives of fifty nations.",
          de: "Die Charta der Vereinten Nationen wurde am 26. Juni 1945 in San Francisco von Vertretern aus 50 Staaten unterzeichnet.",
          pl: "Karta Narodów Zjednoczonych została podpisana 26 czerwca 1945 roku w San Francisco przez przedstawicieli 50 państw założycielskich.",
        },
        source: "https://www.un.org/en/about-us/un-charter",
      },
      {
        text: {
          en: "The Universal Declaration of Human Rights was adopted by the United Nations General Assembly in Paris on 10 December 1948.",
          de: "Die Allgemeine Erklärung der Menschenrechte wurde am 10. Dezember 1948 von der UN-Generalversammlung in Paris verabschiedet.",
          pl: "Powszechna Deklaracja Praw Człowieka została przyjęta przez Zgromadzenie Ogólne ONZ w Paryżu w dniu 10 grudnia 1948 roku.",
        },
        source: "https://www.un.org/en/about-us/universal-declaration-of-human-rights",
      },
      {
        text: {
          en: "Over 100,000 Stolpersteine brass commemorative memorials have been installed across thirty European countries.",
          de: "Über 100.000 Stolpersteine aus Messing wurden bisher in dreißig europäischen Ländern verlegt.",
          pl: "Ponad 100 000 mosiężnych tabliczek pamięci Stolpersteine wmurowano w chodniki w trzydziestu państwach Europy.",
        },
        source: "https://www.stolpersteine.eu/",
      },
    ],
    simplified: [
      {
        en: "We name when the war began and ended, but we do not describe battles or what happened to people in detail.",
        de: "Wir nennen Beginn und Ende des Krieges, beschreiben aber keine Kämpfe und nicht im Einzelnen, was Menschen geschah.",
        pl: "Podajemy, kiedy wojna się zaczęła i skończyła, ale nie opisujemy bitew ani szczegółowo losu ludzi.",
      },
      {
        en: "We show the White Rose as a brother and sister who printed leaflets, and we do not tell how their story ended.",
        de: "Wir zeigen die Weiße Rose als Geschwister, die Flugblätter druckten, und erzählen nicht, wie ihre Geschichte endete.",
        pl: "Pokazujemy Białą Różę jako rodzeństwo drukujące ulotki i nie opowiadamy, jak skończyła się ich historia.",
      },
      {
        en: "We emphasize the defense of civil liberties and human dignity rather than graphic wartime trauma.",
        de: "Wir betonen den Schutz der Grundrechte und der Würde statt traumatischer Kriegsbilder.",
        pl: "Podkreślamy ochronę praw obywatelskich i godności ludzkiej zamiast drastycznych obrazów wojennych.",
      },
      {
        en: "We highlight ethical civil courage through the courageous example of the White Rose students.",
        de: "Wir heben ethische Zivilcourage am mutigen Beispiel der Weißen Rose hervor.",
        pl: "Wskazujemy na wartość odwagi cywilnej na heroicznym przykładzie studentów z Białej Róży.",
      },
      {
        en: "We ground modern constitutional democracy in its founding moral commitment: Never Again.",
        de: "Wir begründen moderne Verfassungsdemokratie im Versprechen: Nie wieder.",
        pl: "Opieramy nowoczesną demokrację konstytucyjną na fundamencie moralnej obietnicy: Nigdy więcej.",
      },
    ],
  },
};
