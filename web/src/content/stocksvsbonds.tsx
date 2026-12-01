import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BoatDiagram,
  BondDiagram,
  GoodTripDiagram,
  MixDiagram,
  StockDiagram,
  StormTripDiagram,
} from "./stocksvsbonds.diagrams";
import { PayoutWidget, VoyageToy } from "./stocksvsbonds.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <VoyageToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <PayoutWidget lang={lang} onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "stocksvsbonds",
  takeaway: T(
    "Bea's bond is paid first and is steadier. Finn's stock is paid last and can win big or lose big.",
    "Beas Anleihe wird zuerst bezahlt und ist ruhiger. Finns Aktie wird zuletzt bezahlt und kann viel gewinnen oder verlieren.",
    "Obligacja Bei dostaje pieniądze pierwsza i jest spokojniejsza. Akcja Finna dostaje je na końcu i może dużo zyskać albo stracić.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Sam wants to build a boat and sail shoes across the sea.",
          "Sam will ein Boot bauen und Schuhe über das Meer bringen.",
          "Sam chce zbudować łódź i przewieźć buty przez morze.",
        ),
        T(
          "A boat costs a lot of coins. Sam does not have enough.",
          "Ein Boot kostet viele Münzen. Sam hat nicht genug.",
          "Łódź kosztuje dużo monet. Sam nie ma tyle.",
        ),
        T(
          "Finn and Bea both want to help. Each one helps in a different way.",
          "Finn und Bea wollen beide helfen. Jeder hilft auf eine andere Art.",
          "Finn i Bea chcą pomóc. Każde pomaga w inny sposób.",
        ),
      ],
      BoatDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn pays ten coins. Now he owns a small part of the boat.",
          "Finn zahlt zehn Münzen. Jetzt gehört ihm ein kleiner Teil vom Boot.",
          "Finn płaci dziesięć monet. Teraz ma kawałek łodzi.",
        ),
        T(
          "A part of a company is called a *stock*.",
          "Ein Teil einer Firma heißt *Aktie*.",
          "Kawałek firmy nazywa się *akcja*.",
        ),
        T(
          "If the boat earns a lot, Finn gets a lot.",
          "Verdient das Boot viel, bekommt Finn viel.",
          "Jeśli łódź dużo zarobi, Finn dostanie dużo.",
        ),
        T(
          "If the boat earns little, Finn gets little.",
          "Verdient das Boot wenig, bekommt Finn wenig.",
          "Jeśli łódź zarobi mało, Finn dostanie mało.",
        ),
      ],
      StockDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea does it differently. She lends ten coins to Sam.",
          "Bea macht es anders. Sie leiht Sam zehn Münzen.",
          "Bea robi to inaczej. Pożycza Samowi dziesięć monet.",
        ),
        T(
          "Sam promises to pay her back twelve coins.",
          "Sam verspricht, ihr zwölf Münzen zurückzugeben.",
          "Sam obiecuje oddać jej dwanaście monet.",
        ),
        T(
          "A loan with a promise like this is called a *bond*.",
          "Ein Kredit mit so einem Versprechen heißt *Anleihe*.",
          "Pożyczka z taką obietnicą nazywa się *obligacja*.",
        ),
        T(
          "Bea owns no part of the boat. She is promised twelve coins, not more and not less.",
          "Bea gehört kein Teil vom Boot. Ihr sind zwölf Münzen versprochen, nicht mehr und nicht weniger.",
          "Bea nie ma kawałka łodzi. Obiecano jej dwanaście monet, ani więcej, ani mniej.",
        ),
      ],
      BondDiagram,
    ),
    animatedBeat(
      [
        T(
          "The boat comes home. Sam sold all the shoes and counts thirty coins.",
          "Das Boot kommt heim. Sam hat alle Schuhe verkauft und zählt dreißig Münzen.",
          "Łódź wraca do portu. Sam sprzedał wszystkie buty i liczy trzydzieści monet.",
        ),
        T(
          "Bea is paid first. She gets her twelve coins.",
          "Bea wird zuerst bezahlt. Sie bekommt ihre zwölf Münzen.",
          "Bea dostaje pieniądze pierwsza. Dostaje swoje dwanaście monet.",
        ),
        T(
          "Finn gets the eighteen coins that are left.",
          "Finn bekommt die achtzehn Münzen, die übrig sind.",
          "Finn dostaje osiemnaście monet, które zostały.",
        ),
        T(
          "Finn paid ten and got eighteen. Bea paid ten and got twelve.",
          "Finn hat zehn gezahlt und achtzehn bekommen. Bea hat zehn gegeben und zwölf bekommen.",
          "Finn dał dziesięć, a dostał osiemnaście. Bea dała dziesięć, a dostała dwanaście.",
        ),
      ],
      GoodTripDiagram,
    ),
    animatedBeat(
      [
        T(
          "Another time, a storm hits. The boat comes home with only five coins.",
          "Ein anderes Mal kommt ein Sturm. Das Boot bringt nur fünf Münzen heim.",
          "Innym razem uderza burza. Łódź wraca tylko z pięcioma monetami.",
        ),
        T(
          "Bea is paid first. She takes all five coins.",
          "Bea wird zuerst bezahlt. Sie bekommt alle fünf Münzen.",
          "Bea dostaje pieniądze pierwsza. Bierze wszystkie pięć monet.",
        ),
        T(
          "Nothing is left for Finn. The owner is paid last.",
          "Für Finn bleibt nichts übrig. Der Besitzer wird zuletzt bezahlt.",
          "Dla Finna nic nie zostaje. Właściciel dostaje pieniądze na końcu.",
        ),
        T(
          "Finn lost all ten of his coins. Bea lost five.",
          "Finn hat alle seine zehn Münzen verloren. Bea hat fünf verloren.",
          "Finn stracił wszystkie swoje dziesięć monet. Bea straciła pięć.",
        ),
      ],
      StormTripDiagram,
    ),
    animatedBeat(
      [
        T(
          "A stock can win big. It can also lose big.",
          "Eine Aktie kann viel gewinnen. Sie kann auch viel verlieren.",
          "Akcja może dużo zyskać. Może też dużo stracić.",
        ),
        T(
          "A bond pays less, but it is steadier.",
          "Eine Anleihe bringt weniger, aber sie ist ruhiger.",
          "Obligacja daje mniej, ale jest spokojniejsza.",
        ),
        T(
          "Many families keep some of each.",
          "Viele Familien haben von beidem etwas.",
          "Wiele rodzin ma po trochu jednego i drugiego.",
        ),
      ],
      MixDiagram,
    ),
  ],
  toyIntro: T(
    "Slide the coins the boat brings home. See who is paid first and who gets what is left.",
    "Schiebe die Münzen, die das Boot heimbringt. Sieh, wer zuerst bezahlt wird und wer den Rest bekommt.",
    "Przesuń monety, które łódź przywozi do portu. Zobacz, kto dostaje pieniądze pierwszy, a kto resztę.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T("Which one is a bond?", "Was ist eine Anleihe?", "Co to jest obligacja?"),
      options: [
        {
          text: T(
            "Finn's part of the boat",
            "Finns Teil vom Boot",
            "Część łodzi, która należy do Finna",
          ),
        },
        {
          text: T(
            "Bea's loan, with twelve coins promised back",
            "Beas Kredit, mit zwölf versprochenen Münzen zurück",
            "Pożyczka Bei, z obietnicą zwrotu dwunastu monet",
          ),
          correct: true,
        },
        {
          text: T("Sam's pile of new shoes", "Sams Stapel neuer Schuhe", "Stos nowych butów Sama"),
        },
      ],
      hint: T(
        "A bond is a loan with a promise. Bea lent ten coins and was promised twelve back.",
        "Eine Anleihe ist ein Kredit mit einem Versprechen. Bea hat zehn Münzen geliehen und zwölf versprochen bekommen.",
        "Obligacja to pożyczka z obietnicą. Bea pożyczyła dziesięć monet i obiecano jej dwanaście.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why might someone pick a stock instead of a bond?",
        "Warum könnte jemand eine Aktie statt einer Anleihe wählen?",
        "Dlaczego ktoś mógłby wybrać akcję zamiast obligacji?",
      ),
      options: [
        {
          text: T(
            "A stock is always paid before a bond",
            "Eine Aktie wird immer vor einer Anleihe bezahlt",
            "Akcja zawsze dostaje pieniądze przed obligacją",
          ),
        },
        {
          text: T(
            "A stock never loses any coins",
            "Eine Aktie verliert nie Münzen",
            "Akcja nigdy nie traci monet",
          ),
        },
        {
          text: T(
            "It can earn much more if the boat does well",
            "Sie kann viel mehr einbringen, wenn das Boot gut fährt",
            "Może dać dużo więcej, gdy łódź dobrze zarobi",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Think of Finn. When the boat did well, he got eighteen coins for his ten.",
        "Denk an Finn. Als das Boot gut lief, bekam er achtzehn Münzen für seine zehn.",
        "Pomyśl o Finnie. Gdy łódź dobrze zarobiła, dostał osiemnaście monet za swoje dziesięć.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "The boat brings home only eight coins. Hand them out in the right order, then press Check.",
        "Das Boot bringt nur acht Münzen heim. Verteile sie in der richtigen Reihenfolge und tippe auf Prüfen.",
        "Łódź przywiozła tylko osiem monet. Rozdaj je we właściwej kolejności i naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Bea is promised twelve coins and is paid first. With only eight coins, all eight go to Bea.",
        "Bea sind zwölf Münzen versprochen und sie wird zuerst bezahlt. Bei nur acht Münzen gehen alle acht an Bea.",
        "Bei obiecano dwanaście monet i dostaje pieniądze pierwsza. Przy ośmiu monetach wszystkie osiem trafia do Bei.",
      ),
    },
  ],
  askDad: T(
    "Papa, if you were investing money for my future, would you choose exciting company shares or steady bonds?",
    "Papa, wenn du Geld für meine Zukunft anlegst, würdest du eher spannende Firmenaktien oder sichere Anleihen wählen?",
    "Tato, gdybyś odkładał pieniądze na moją przyszłość, wybrałbyś ekscytujące akcje rozwijających się firm czy bezpieczne obligacje?",
  ),
  realLife: {
    title: {
      en: "Creditor Priority and Asset Allocation in India",
      de: "Gläubigervorrang im deutschen Insolvenzrecht",
      pl: "Kolejność zaspokajania roszczeń w polskim prawie upadłościowym",
    },
    body: {
      en: "Under the Insolvency and Bankruptcy Code (IBC 2016 Section 53) in India, if a corporation is liquidated, secured financial creditors and bondholders are paid from the waterfall of assets before equity shareholders receive anything. That is why mutual funds in India balance equities for growth with fixed-income debt for stability.",
      de: "Nach der deutschen Insolvenzordnung (InsO §§ 38, 39) müssen bei einer Unternehmenspleite Gläubiger und Anleiheinhaber vorrangig aus der Masse bedient werden, bevor Aktionäre einen Cent erhalten. Wegen dieser Rangfolge sind Aktien riskanter als Anleihen.",
      pl: "W polskim Prawie upadłościowym (art. 342) obowiązuje ścisła hierarchia zaspokajania wierzycieli z masy upadłości. Wierzyciele i obligatariusze mają bezwzględne pierwszeństwo przed akcjonariuszami i wspólnikami spółki. Z tego powodu fundusze inwestycyjne łączą akcje (dla potencjału zysku) z obligacjami (dla bezpieczeństwa i stabilizacji kapitału).",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Insolvency statutes establish a strict statutory waterfall where secured and unsecured creditors are satisfied before equity shareholders receive residual funds.",
          de: "Die Insolvenzordnung (InsO § 38) regelt den gesetzlichen Gläubigervorrang gegenüber nachrangigen Anteilseignern.",
          pl: "Prawo upadłościowe (art. 342) ustala kolejność podziału funduszów masy upadłości: wierzytelności podlegają zaspokojeniu w ściśle określonych kategoriach przed wspólnikami i akcjonariuszami.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20030600535",
      },
      {
        text: {
          en: "Commercial codes define equity shares as residual capital bearing primary business risks and uncapped upside potential.",
          de: "Aktien verbriefen Eigenkapital mit voller Teilhabe am Gewinn, tragen jedoch das unternehmerische Verlustrisiko.",
          pl: "Kodeks spółek handlowych reguluje kapitał akcyjny jako wkład właścicielski, uprawniający do dywidendy, lecz ponoszący ryzyko strat przedsiębiorstwa.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20000941037",
      },
      {
        text: {
          en: "Corporate debt instruments legally obligate the issuing entity to service periodic coupons and repay par value regardless of profitability.",
          de: "Anleihen stellen schuldrechtliche Zahlungsversprechen dar, die unabhängig vom Jahresergebnis bedient werden müssen.",
          pl: "Ustawa o obligacjach stanowi, że emitent odpowiada całym swoim majątkiem za terminową wypłatę świadczeń pieniężnych (kuponów i wykupu).",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20150000238",
      },
      {
        text: {
          en: "Modern portfolio theory demonstrates that combining non-correlated equities and fixed-income assets optimizes long-term risk-adjusted returns.",
          de: "Verbraucherzentralen und Ökonomen empfehlen eine Diversifikation über breit gestreute Aktien-ETFs und solide Rentenwerte.",
          pl: "Komisja Nadzoru Finansowego zaleca dywersyfikację portfela inwestycyjnego między instrumenty udziałowe (akcje) a dłużne (obligacje), by ograniczyć ryzyko wahań.",
        },
        source: "https://www.knf.gov.pl/dla_konsumenta/edukacja_finansowa",
      },
      {
        text: {
          en: "Securities and exchange authorities classify corporate bonds and sovereign debt as fixed-income securities subject to credit rating appraisals.",
          de: "Aufsichtsbehörden fordern transparente Risikoklassifizierungen und Bonitätsbewertungen (Ratings) für Anleihen.",
          pl: "KNF nadzoruje ratingi kredytowe i wymogi informacyjne dla papierów dłużnych notowanych na rynkach regulowanych.",
        },
        source: "https://www.knf.gov.pl/dla_rynku/rynek_kapitalowy",
      },
    ],
    simplified: [
      {
        en: "We frame stocks versus bonds through Sam's boat with part-owner Finn and lender Bea.",
        de: "Wir vergleichen Aktien und Anleihen anhand von Sams Boot mit Miteigentümer Finn und Geldgeberin Bea.",
        pl: "Przedstawiamy różnicę między akcjami a obligacjami na przykładzie łodzi Sama, współwłaściciela Finna i pożyczkodawczyni Bei.",
      },
      {
        en: "We demonstrate the priority rule by showing that the coins from a stormy trip pay Bea before Finn gets a cent.",
        de: "Wir zeigen den Gläubigervorrang, indem die Münzen einer stürmischen Fahrt zuerst Bea zustehen, bevor Finn etwas erhält.",
        pl: "Wyjaśniamy zasadę pierwszeństwa wierzyciela, pokazując, że monety z burzliwego rejsu trafiają do Bei przed Finnem.",
      },
      {
        en: "We illustrate the risk-reward tradeoff by showing that a good trip rewards the owner with more than the lender. Real bonds can also lose value, and real stocks pay no promised amount.",
        de: "Wir veranschaulichen das Chance-Risiko-Verhältnis dadurch, dass eine gute Fahrt dem Eigentümer mehr bringt als der Geldgeberin. Echte Anleihen können auch an Wert verlieren, und echte Aktien zahlen keinen versprochenen Betrag.",
        pl: "Ilustrujemy relację zysku do ryzyka, pokazując, że dobry rejs przynosi właścicielowi więcej niż pożyczkodawczyni. Prawdziwe obligacje też mogą tracić na wartości, a prawdziwe akcje nie wypłacają obiecanej kwoty.",
      },
    ],
  },
};
