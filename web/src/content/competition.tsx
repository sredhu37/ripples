import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BeaImprovesDiagram,
  BothBakeriesBusyDiagram,
  CompetitionBenefitsAllDiagram,
  CustomersSwitchDiagram,
  NewBakerArrivesDiagram,
  SoleBakerDiagram,
} from "./competition.diagrams";
import { CompetitionToy } from "./competition.toy";
import "./competition.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <CompetitionToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <CompetitionToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "competition",
  takeaway: T(
    "When two bakers compete, each one tries to bake better bread at a fair price. The whole town wins.",
    "Wenn zwei Bäcker wetteifern, will jeder besseres Brot zu einem fairen Preis backen. Der ganze Ort gewinnt.",
    "Gdy dwoje piekarzy konkuruje, każde chce piec lepszy chleb w uczciwej cenie. Wygrywa całe miasteczko.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Bea is the only baker in Ripple Town.",
          "Bea ist die einzige Bäckerin in Ripple Town.",
          "Bea jest jedyną piekarką w Ripple Town.",
        ),
        T(
          "Her bread is plain, and by morning it is often cold.",
          "Ihr Brot ist einfach und morgens oft schon kalt.",
          "Jej chleb jest zwyczajny, a rano często już zimny.",
        ),
        T(
          "Pip and Sam can buy bread nowhere else, so they go to Bea.",
          "Pip und Sam können nirgends sonst Brot kaufen, also gehen sie zu Bea.",
          "Pip i Sam nie mogą kupić chleba nigdzie indziej, więc idą do Bei.",
        ),
      ],
      SoleBakerDiagram,
    ),
    animatedBeat(
      [
        T(
          "One spring morning, Luca opens a second bakery across the street.",
          "Eines Frühlingsmorgens eröffnet Luca gegenüber eine zweite Bäckerei.",
          "Pewnego wiosennego poranka Luca otwiera drugą piekarnię po drugiej stronie ulicy.",
        ),
        T(
          "Luca bakes warm sesame rolls with a crisp, golden crust.",
          "Luca backt warme Sesambrötchen mit knuspriger, goldener Kruste.",
          "Luca piecze ciepłe bułki sezamowe z chrupiącą, złocistą skórką.",
        ),
        T(
          "Luca is Bea's *competitor*. He sells bread to the same people.",
          "Luca ist Beas *Konkurrent*. Er verkauft Brot an dieselben Leute.",
          "Luca to *konkurent* Bei. Sprzedaje pieczywo tym samym ludziom.",
        ),
      ],
      NewBakerArrivesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pip and Sam smell the warm rolls and cross the street.",
          "Pip und Sam riechen die warmen Brötchen und gehen über die Straße.",
          "Pip i Sam czują zapach ciepłych bułek i przechodzą na drugą stronę ulicy.",
        ),
        T(
          "They buy from Luca instead of Bea.",
          "Sie kaufen bei Luca statt bei Bea.",
          "Kupują u Luci zamiast u Bei.",
        ),
        T(
          "Bea's counter is quiet, and her loaves stay unsold.",
          "Beas Theke ist still und ihre Brote bleiben liegen.",
          "Przy ladzie Bei jest cicho, a jej bochenki zostają niesprzedane.",
        ),
      ],
      CustomersSwitchDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea does not give up. She tries a new recipe.",
          "Bea gibt nicht auf. Sie probiert ein neues Rezept aus.",
          "Bea się nie poddaje. Próbuje nowego przepisu.",
        ),
        T(
          "She kneads honey and sweet raisins into warm dough.",
          "Sie knetet Honig und süße Rosinen in warmen Teig.",
          "Wyrabia ciepłe ciasto z miodem i słodkimi rodzynkami.",
        ),
        T(
          "She puts out free samples for everyone who walks by.",
          "Sie stellt Kostproben für alle bereit, die vorbeigehen.",
          "Wystawia darmowe kawałki do spróbowania dla wszystkich przechodniów.",
        ),
        T(
          "Two bakers trying to win customers is called *competition*.",
          "Wenn zwei Bäcker um Kunden werben, nennt man das *Wettbewerb*.",
          "Gdy dwoje piekarzy zabiega o klientów, nazywa się to *konkurencją*.",
        ),
      ],
      BeaImprovesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Soon the villagers visit both bakeries.",
          "Bald besuchen die Leute beide Bäckereien.",
          "Wkrótce mieszkańcy odwiedzają obie piekarnie.",
        ),
        T(
          "Some love Bea's honey bread. Others love Luca's sesame rolls.",
          "Manche lieben Beas Honigbrot, andere Lucas Sesambrötchen.",
          "Jedni lubią chleb miodowy Bei, inni bułki sezamowe Luci.",
        ),
        T(
          "Both bakers sell plenty and earn coins.",
          "Beide Bäcker verkaufen viel und verdienen Münzen.",
          "Oboje piekarze dużo sprzedają i zarabiają monety.",
        ),
      ],
      BothBakeriesBusyDiagram,
    ),
    animatedBeat(
      [
        T(
          "Competition makes bakers try their best every day.",
          "Wettbewerb spornt Bäcker an, jeden Tag ihr Bestes zu geben.",
          "Konkurencja zachęca piekarzy, by codziennie dawali z siebie wszystko.",
        ),
        T(
          "Customers get better bread, fair prices and friendly service.",
          "Kunden bekommen besseres Brot, faire Preise und freundlichen Service.",
          "Klienci dostają lepszy chleb, uczciwe ceny i miłą obsługę.",
        ),
        T(
          "When bakers compete fairly, the whole town wins.",
          "Wenn Bäcker fair wetteifern, gewinnt der ganze Ort.",
          "Gdy piekarze konkurują uczciwie, wygrywa całe miasteczko.",
        ),
      ],
      CompetitionBenefitsAllDiagram,
    ),
  ],
  toyIntro: T(
    "You run Bea's bakery. Change the recipe and the price, then watch where the buyers go.",
    "Du führst Beas Bäckerei. Ändere Rezept und Preis und schau, wohin die Kunden gehen.",
    "Prowadzisz piekarnię Bei. Zmień przepis i cenę i zobacz, dokąd idą klienci.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What happens when bakers compete fairly?",
        "Was passiert, wenn Bäcker fair wetteifern?",
        "Co się dzieje, gdy piekarze konkurują uczciwie?",
      ),
      options: [
        {
          text: T(
            "All the shops have to close",
            "Alle Läden müssen schließen",
            "Wszystkie sklepy muszą się zamknąć",
          ),
        },
        {
          text: T(
            "Bread gets better and prices stay fair",
            "Das Brot wird besser, die Preise bleiben fair",
            "Chleb jest lepszy, a ceny uczciwe",
          ),
          correct: true,
        },
        {
          text: T(
            "Nobody bakes bread any more",
            "Niemand backt mehr Brot",
            "Nikt już nie piecze chleba",
          ),
        },
      ],
      hint: T(
        "Each baker wants the buyers to come back, so each one bakes better bread and keeps prices fair.",
        "Jeder Bäcker will, dass die Kunden wiederkommen. Darum backt jeder besseres Brot und hält die Preise fair.",
        "Każdy piekarz chce, żeby klienci wracali. Dlatego piecze lepszy chleb i trzyma uczciwe ceny.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why did Bea add honey and raisins to her bread?",
        "Warum hat Bea Honig und Rosinen in ihr Brot getan?",
        "Dlaczego Bea dodała do chleba miód i rodzynki?",
      ),
      options: [
        {
          text: T(
            "The mayor told her to",
            "Der Bürgermeister hat es ihr gesagt",
            "Burmistrz jej kazał",
          ),
        },
        {
          text: T(
            "She ran out of plain flour",
            "Ihr war das normale Mehl ausgegangen",
            "Skończyła jej się zwykła mąka",
          ),
        },
        {
          text: T(
            "She wanted her buyers back from Luca",
            "Sie wollte ihre Kunden von Luca zurückholen",
            "Chciała odzyskać klientów od Luci",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Luca's rolls pulled buyers away. A better loaf was Bea's way to win them back.",
        "Lucas Brötchen haben Kunden weggelockt. Ein besseres Brot war Beas Weg, sie zurückzugewinnen.",
        "Bułki Luci odciągnęły klientów. Lepszy chleb był sposobem Bei, żeby ich odzyskać.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Luca's dry rolls cost four coins. Bea's warm honey bread costs three. Which bakery does Pip choose?",
        "Lucas trockene Brötchen kosten vier Münzen. Beas warmes Honigbrot kostet drei. Welche Bäckerei wählt Pip?",
        "Suche bułki Luci kosztują cztery monety. Ciepły chleb miodowy Bei kosztuje trzy. Którą piekarnię wybierze Pip?",
      ),
      Widget,
      hint: T(
        "Bea's bread is warmer and cheaper. Pip gets more for fewer coins, so Pip walks to Bea.",
        "Beas Brot ist wärmer und billiger. Pip bekommt mehr für weniger Münzen, also geht Pip zu Bea.",
        "Chleb Bei jest cieplejszy i tańszy. Pip dostaje więcej za mniej monet, więc idzie do Bei.",
      ),
    },
  ],
  askDad: T(
    "Papa, how does having more than one bakery or supermarket in our town help our family get better food?",
    "Papa, wie hilft es unserer Familie, dass es mehr als eine Bäckerei oder einen Supermarkt in unserer Stadt gibt?",
    "Tato, jak to pomaga naszej rodzinie w zdobywaniu lepszego jedzenia, że w okolicy jest więcej niż jedna piekarnia lub sklep?",
  ),
  realLife: {
    title: {
      en: "Competition and consumer choice in India",
      de: "Wettbewerb in Deutschlands sozialer Marktwirtschaft",
      pl: "Uczciwa konkurencja i ochrona konsumentów w Polsce",
    },
    body: {
      en: "In India, healthy market competition is protected by the Competition Act, 2002 and enforced by the Competition Commission of India (CCI). When multiple companies compete to sell groceries, mobile phones, or airline tickets, consumers enjoy lower prices, innovative features, and superior service. Anti-competitive agreements and price-fixing cartels are strictly prohibited by law.",
      de: "Deutschlands Wirtschaftsordnung ist die Soziale Marktwirtschaft. Das Gesetz gegen Wettbewerbsbeschränkungen (GWB) sorgt dafür, dass Unternehmen ehrlich über Qualität und Preis konkurrieren. Geheime Preisabsprachen zwischen Firmen sind streng verboten.",
      pl: "W Polsce uczciwa konkurencja jest chroniona przez Ustawę o ochronie konkurencji i konsumentów, a nad rynkiem czuwa Urząd Ochrony Konkurencji i Konsumentów (UOKiK). Gdy sklepy i piekarnie konkurują o klientów, zyskujemy świeższe produkty, niższe ceny i lepszą obsługę. Zmowy cenowe i nieuczciwe porozumienia dzielące rynek są surowo zabronione.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "The Competition Act, 2002 and antitrust laws like Germany's GWB establish the legal framework prohibiting anti-competitive agreements and cartel formation.",
          de: "Das Gesetz gegen Wettbewerbsbeschränkungen (GWB) bildet das rechtliche Fundament zur Sicherung des fairen wirtschaftlichen Wettbewerbs.",
          pl: "Ustawa o ochronie konkurencji i konsumentów stanowi fundament prawny chroniący wolny rynek przed niedozwolonymi porozumieniami i kartelami.",
        },
        source: "https://uokik.gov.pl/ochrona_konkurencji.php",
      },
      {
        text: {
          en: "Competition authorities actively investigate and penalize illegal price-fixing cartels to protect consumers from inflated prices.",
          de: "Das Bundeskartellamt verfolgt illegale Kartelle und Preisabsprachen konsequent, um Verbraucher vor überhöhten Preisen zu schützen.",
          pl: "UOKiK konsekwentnie wykrywa i karze nielegalne kartele oraz zmowy cenowe, chroniąc konsumentów przed sztucznie zawyżanymi cenami.",
        },
        source: "https://uokik.gov.pl/zmowy_cenowe.php",
      },
      {
        text: {
          en: "The European Commission enforces antitrust directives across the European single market, fostering cross-border innovation and consumer welfare.",
          de: "Die Europäische Kommission setzt Wettbewerbsregeln im EU-Binnenmarkt durch, um Marktöffnung und Innovation zu fördern.",
          pl: "Komisja Europejska egzekwuje unijne reguły konkurencji na jednolitym rynku europejskim, wspierając innowacje i dobrobyt konsumentów.",
        },
        source: "https://competition-policy.ec.europa.eu/index_en",
      },
      {
        text: {
          en: "Economic ministries and regulatory agencies safeguard competitive market structures so enterprise efficiency benefits households directly.",
          de: "Wirtschaftsministerien gestalten die Rahmenbedingungen so, dass unternehmerische Effizienz durch Wettbewerb bei den Bürgern ankommt.",
          pl: "Ministerstwa gospodarki oraz organy regulacyjne dbają o to, by korzyści z efektywności i konkurencji przedsiębiorstw trafiały do gospodarstw domowych.",
        },
        source: "https://www.bmwk.de/Redaktion/DE/Dossier/wettbewerbspolitik.html",
      },
      {
        text: {
          en: "Economic foundations and research institutes demonstrate that fair market competition is the primary driver of quality improvements and broad prosperity.",
          de: "Wirtschaftswissenschaftliche Institute belegen, dass offener Wettbewerb der wesentliche Motor für Qualitätsverbesserungen und Wohlstand ist.",
          pl: "Instytuty ekonomiczne dowodzą, że otwarta i uczciwa konkurencja stanowi główny motor podnoszenia jakości towarów oraz powszechnego dobrobytu.",
        },
        source: "https://www.ludwig-erhard.de/",
      },
    ],
    simplified: [
      {
        en: "In the story, Luca and Bea compete in a small town. In reality, competition takes place among thousands of companies, regulated by national and international antitrust authorities.",
        de: "In der Geschichte wetteifern Luca und Bea in einem Dorf. In Wirklichkeit findet Wettbewerb zwischen tausenden Unternehmen statt und wird behördlich überwacht.",
        pl: "W naszej opowieści Luca i Bea konkurują w małym miasteczku. W rzeczywistości konkurencja toczy się między tysiącami firm pod nadzorem krajowych i międzynarodowych urzędów antymonopolowych.",
      },
      {
        en: "The lesson focuses on bread quality and price; in mature markets, advertising, delivery speed, and customer warranties also shape competition.",
        de: "Die Lektion konzentriert sich auf Qualität und Preis; in echten Märkten beeinflussen auch Werbung, Lieferzeiten und Garantien den Wettbewerb.",
        pl: "Lekcja skupia się na jakości chleba i cenie; na dojrzałych rynkach o wyborze decydują także reklama, wygoda zakupów, czas dostawy i gwarancje.",
      },
    ],
  },
};
