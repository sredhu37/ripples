import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  EngineDiagram,
  InventorsDiagram,
  KettleDiagram,
  MuscleDiagram,
  TrainDiagram,
  WaterWindDiagram,
} from "./tools.diagrams";
import { ToolsToy } from "./tools.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <ToolsToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <ToolsToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "tools",
  takeaway: T(
    "Muscles get tired and rivers freeze. A steam engine runs on coal and water, so it keeps working in any weather.",
    "Muskeln werden müde und Flüsse frieren zu. Eine Dampfmaschine läuft mit Kohle und Wasser und arbeitet bei jedem Wetter weiter.",
    "Mięśnie się męczą, a rzeki zamarzają. Maszyna parowa działa na węgiel i wodę, więc pracuje przy każdej pogodzie.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Long ago, there were no engines. People did hard work with their muscles.",
          "Vor langer Zeit gab es keine Maschinen. Menschen leisteten harte Arbeit mit ihren Muskeln.",
          "Dawno temu nie było maszyn. Ludzie wykonywali ciężką pracę siłą swoich mięśni.",
        ),
        T(
          "Pim is a farmer. Pim pushes a heavy plow through the hard ground.",
          "Pim ist Bauer. Pim schiebt einen schweren Pflug durch den harten Boden.",
          "Pim jest rolnikiem. Pim pcha ciężki pług przez twardą ziemię.",
        ),
        T(
          "An ox helps by pulling the plow. But the ox gets tired too.",
          "Ein Ochse hilft und zieht den Pflug. Aber auch der Ochse wird müde.",
          "Wół pomaga i ciągnie pług. Ale wół też się męczy.",
        ),
        T(
          "When Pim and the ox are tired, the work has to stop.",
          "Wenn Pim und der Ochse müde sind, muss die Arbeit pausieren.",
          "Gdy Pim i wół są zmęczeni, praca musi się zatrzymać.",
        ),
        T(
          "The strength of people and animals is called *muscle power*.",
          "Die Kraft von Menschen und Tieren heißt *Muskelkraft*.",
          "Siła ludzi i zwierząt to *siła mięśni*.",
        ),
      ],
      MuscleDiagram,
    ),
    animatedBeat(
      [
        T(
          "A river never stops moving. Its push can turn a *waterwheel*.",
          "Ein Fluss bleibt nie stehen. Seine Kraft kann ein *Wasserrad* drehen.",
          "Rzeka nigdy nie stoi w miejscu. Jej nurt może obracać *koło wodne*.",
        ),
        T(
          "The wheel turns a mill. Bea grinds grain into flour for her bread.",
          "Das Rad treibt eine Mühle an. Bea mahlt Korn zu Mehl für ihr Brot.",
          "Koło napędza młyn. Bea miele ziarno na mąkę do swojego chleba.",
        ),
        T(
          "Wind can push the blades of a windmill too.",
          "Auch Wind kann die Flügel einer Windmühle antreiben.",
          "Wiatr też potrafi poruszać skrzydłami wiatraka.",
        ),
        T(
          "But in winter, the river freezes. The waterwheel cannot turn.",
          "Aber im Winter friert der Fluss zu. Das Wasserrad kann sich nicht drehen.",
          "Ale zimą rzeka zamarza. Koło wodne nie może się kręcić.",
        ),
        T(
          "On a calm day, the wind stops. Water and wind depend on the weather.",
          "An einem windstillen Tag hört der Wind auf. Wasser und Wind hängen vom Wetter ab.",
          "W bezwietrzny dzień wiatr cichnie. Woda i wiatr zależą od pogody.",
        ),
      ],
      WaterWindDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Bea puts a pot of water on the fire.",
          "Bea stellt einen Topf Wasser aufs Feuer.",
          "Bea stawia garnek z wodą na ogniu.",
        ),
        T(
          "The water gets hot and boils. It turns into steam.",
          "Das Wasser wird heiß und kocht. Es wird zu Dampf.",
          "Woda robi się gorąca i wrze. Zamienia się w parę.",
        ),
        T(
          "Steam needs much more room than water, so it pushes the lid up!",
          "Dampf braucht viel mehr Platz als Wasser, darum hebt er den Deckel an!",
          "Para potrzebuje dużo więcej miejsca niż woda, więc unosi pokrywkę!",
        ),
        T(
          "A machine that works with the push of steam is a *steam engine*.",
          "Eine Maschine, die mit der Kraft von Dampf arbeitet, ist eine *Dampfmaschine*.",
          "Maszyna, która działa dzięki sile pary, to *maszyna parowa*.",
        ),
      ],
      KettleDiagram,
    ),
    animatedBeat(
      [
        T(
          "A steam engine has a furnace and a boiler.",
          "Eine Dampfmaschine hat einen Ofen und einen Kessel.",
          "Maszyna parowa ma piec i kocioł.",
        ),
        T(
          "Coal burns in the furnace and makes heat.",
          "Im Ofen brennt Kohle und macht Hitze.",
          "W piecu pali się węgiel i daje ciepło.",
        ),
        T(
          "The heat boils the water in the boiler. That makes steam.",
          "Die Hitze bringt das Wasser im Kessel zum Kochen. So entsteht Dampf.",
          "Ciepło gotuje wodę w kotle. Tak powstaje para.",
        ),
        T(
          "The steam pushes a piston back and forth. The piston turns a wheel.",
          "Der Dampf schiebt einen Kolben hin und her. Der Kolben dreht ein Rad.",
          "Para pcha tłok tam i z powrotem. Tłok kręci koło.",
        ),
        T(
          "As long as it has coal and water, the engine does not get tired. Summer or winter, it keeps going.",
          "Solange die Maschine Kohle und Wasser hat, wird sie nicht müde. Ob Sommer oder Winter, sie läuft weiter.",
          "Dopóki ma węgiel i wodę, maszyna się nie męczy. Latem i zimą pracuje dalej.",
        ),
      ],
      EngineDiagram,
    ),
    animatedBeat(
      [
        T(
          "Deep coal mines kept filling with water. The water had to be pumped out.",
          "Tiefe Kohlegruben liefen immer wieder voll Wasser. Es musste abgepumpt werden.",
          "Głębokie kopalnie węgla wciąż zalewała woda. Trzeba ją było wypompowywać.",
        ),
        T(
          "An inventor named Thomas Newcomen built a steam engine to pump the water out.",
          "Der Erfinder Thomas Newcomen baute eine Dampfmaschine, die das Wasser abpumpte.",
          "Wynalazca Thomas Newcomen zbudował maszynę parową, która wypompowywała wodę.",
        ),
        T(
          "Later, James Watt made steam engines that needed much less coal.",
          "Später baute James Watt Dampfmaschinen, die viel weniger Kohle brauchten.",
          "Później James Watt zbudował maszyny parowe, które zużywały dużo mniej węgla.",
        ),
        T(
          "Watt's engine could also turn a wheel round and round. That is *rotary motion*.",
          "Watts Maschine konnte auch ein Rad im Kreis drehen. Das nennt man *Drehbewegung*.",
          "Maszyna Watta potrafiła też obracać koło dookoła. To jest *ruch obrotowy*.",
        ),
        T(
          "Now an engine could drive the machines in a factory.",
          "Nun konnte eine Dampfmaschine die Maschinen in einer Fabrik antreiben.",
          "Teraz maszyna parowa mogła napędzać maszyny w fabryce.",
        ),
      ],
      InventorsDiagram,
    ),
    animatedBeat(
      [
        T(
          "A steam engine on wheels can pull a train. That is a *locomotive*.",
          "Eine Dampfmaschine auf Rädern kann einen Zug ziehen. Das ist eine *Lokomotive*.",
          "Maszyna parowa na kołach może ciągnąć pociąg. To jest *lokomotywa*.",
        ),
        T(
          "It pulls wagons full of coal, grain and people.",
          "Sie zieht Wagen voll Kohle, Getreide und Menschen.",
          "Ciągnie wagony pełne węgla, zboża i ludzi.",
        ),
        T(
          "In Germany, a steam locomotive named Adler carried people between Nuremberg and Fürth.",
          "In Deutschland brachte die Dampflokomotive Adler Menschen von Nürnberg nach Fürth.",
          "W Niemczech parowóz Adler woził ludzi między Norymbergą a Fürth.",
        ),
        T(
          "Now heavy work no longer depended on tired muscles or frozen rivers.",
          "Jetzt hing schwere Arbeit nicht mehr von müden Muskeln oder gefrorenen Flüssen ab.",
          "Teraz ciężka praca nie zależała już od zmęczonych mięśni ani zamarzniętych rzek.",
        ),
      ],
      TrainDiagram,
    ),
  ],
  toyIntro: T(
    "Choose what turns the mill. Then try winter. Which power keeps going?",
    "Wähle, was die Mühle antreibt. Probiere dann den Winter aus. Welche Kraft läuft immer weiter?",
    "Wybierz, co napędza młyn. Potem wypróbuj zimę. Która moc działa bez przerwy?",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why did waterwheels sometimes stop before steam engines came along?",
        "Warum standen Wasserräder manchmal still, bevor es Dampfmaschinen gab?",
        "Dlaczego koła wodne czasem stawały, zanim wymyślono maszyny parowe?",
      ),
      options: [
        {
          text: T(
            "The wheel needed a nap after lunch",
            "Das Rad brauchte nach dem Mittagessen ein Nickerchen",
            "Koło potrzebowało drzemki po obiedzie",
          ),
        },
        {
          text: T(
            "The river froze in winter or ran low",
            "Der Fluss fror im Winter zu oder führte wenig Wasser",
            "Rzeka zamarzała zimą albo robiła się płytka",
          ),
          correct: true,
        },
        {
          text: T(
            "The mill ran out of coal",
            "Der Mühle ging die Kohle aus",
            "Młynowi skończył się węgiel",
          ),
        },
      ],
      hint: T(
        "A waterwheel needs a moving river. In winter the river freezes, and in a dry summer it can run low.",
        "Ein Wasserrad braucht fließendes Wasser. Im Winter friert der Fluss zu, und in einem trockenen Sommer wird er sehr flach.",
        "Koło wodne potrzebuje płynącej rzeki. Zimą rzeka zamarza, a podczas suchego lata może zrobić się bardzo płytka.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What new thing could James Watt's steam engine do?",
        "Was konnte James Watts Dampfmaschine, das früher nicht ging?",
        "Co nowego potrafiła maszyna parowa Jamesa Watta?",
      ),
      options: [
        {
          text: T(
            "Make rain for the fields",
            "Regen für die Felder machen",
            "Sprawić, że deszcz pada na pola",
          ),
        },
        {
          text: T(
            "Work without coal or water",
            "Ohne Kohle und Wasser arbeiten",
            "Pracować bez węgla i wody",
          ),
        },
        {
          text: T(
            "Turn a wheel round and round to run machines",
            "Ein Rad im Kreis drehen und Maschinen antreiben",
            "Obracać koło dookoła i napędzać maszyny",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Watt made the engine turn a wheel round and round. That is how it could run the machines in a factory.",
        "Watt ließ die Maschine ein Rad im Kreis drehen. So konnte sie die Maschinen in einer Fabrik antreiben.",
        "Watt sprawił, że maszyna obracała koło dookoła. Dzięki temu mogła napędzać maszyny w fabryce.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Pick winter. Then power the mill with the steam engine: give it coal and water. Press Check.",
        "Wähle Winter. Treibe die Mühle dann mit der Dampfmaschine an: Gib ihr Kohle und Wasser. Tippe auf Prüfen.",
        "Wybierz zimę. Napędź młyn maszyną parową: daj jej węgiel i wodę. Naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Winter stops the waterwheel. Pick winter, choose the steam engine, and switch on both coal and water.",
        "Im Winter steht das Wasserrad still. Wähle Winter und die Dampfmaschine und schalte Kohle und Wasser ein.",
        "Zimą koło wodne stoi. Wybierz zimę i maszynę parową, a potem włącz węgiel i wodę.",
      ),
    },
  ],
  askDad: T(
    "Papa, how did people travel long distances before steam trains and cars were invented?",
    "Papa, wie sind die Menschen weite Strecken gereist, bevor es Dampfzüge und Autos gab?",
    "Tato, jak ludzie podróżowali na dalekie odległości, zanim wynaleziono pociągi parowe i samochody?",
  ),
  realLife: {
    title: {
      en: "Historic Steam Railways in Germany",
      de: "Historische Dampfeisenbahnen in Deutschland",
      pl: "Zabytkowe parowozy w Wolsztynie i na Śląsku",
    },
    body: {
      en: "In Germany, preserved steam locomotives still climb the scenic Harz mountains on the Harzer Schmalspurbahnen, and historic engines are maintained at the Eisenbahnmuseum Bochum-Dahlhausen. These giant machines demonstrate how boiling water and hot coal transformed transport across continents.",
      de: "In Deutschland dampfen historische Lokomotiven noch heute auf den Harzer Schmalspurbahnen durch die Berge, und im Eisenbahnmuseum Bochum-Dahlhausen kann man Dampfriesen bestaunen. Diese Maschinen zeigen eindrucksvoll, wie heißes Wasser und Kohle das Reisen für immer verändert haben.",
      pl: "W Wolsztynie w Wielkopolsce działa słynna parowozownia obsługująca planowe pociągi pasażerskie z zabytkowymi parowozami. W Muzeum Kolejnictwa w Jaworzynie Śląskiej oraz w Zabytkowej Kopalni Srebra w Tarnowskich Górach dzieci mogą zobaczyć gigantyczne maszyny parowe, które zrewolucjonizowały transport i przemysł, uwalniając ludzi od morderczej pracy mięśni.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Thomas Newcomen built the first practical atmospheric steam engine in 1712 for draining flooded coal mines.",
          de: "Thomas Newcomen baute 1712 die erste praxistaugliche atmosphärische Dampfmaschine zur Entwässerung von Kohlegruben.",
          pl: "Thomas Newcomen zbudował w 1712 roku pierwszą praktyczną atmosferyczną maszynę parową do odwadniania kopalń węgla.",
        },
        source: "https://www.britannica.com/technology/Newcomen-steam-engine",
      },
      {
        text: {
          en: "James Watt patented his separate condenser steam engine in 1769, drastically cutting fuel consumption.",
          de: "James Watt ließ sich 1769 seine Dampfmaschine mit getrenntem Kondensator patentieren und senkte den Brennstoffverbrauch drastisch.",
          pl: "James Watt opatentował w 1769 roku maszynę parową z oddzielnym skraplaczem, radykalnie obniżając zużycie węgla.",
        },
        source: "https://www.britannica.com/biography/James-Watt",
      },
      {
        text: {
          en: "Watt adapted his engine in 1781 to produce continuous rotary motion, enabling factories to run machinery.",
          de: "Watt entwickelte seine Maschine 1781 so weiter, dass sie eine gleichmäßige Drehbewegung erzeugte und Fabriken antrieb.",
          pl: "Watt udoskonalił maszynę w 1781 roku do wytwarzania ciągłego ruchu obrotowego, co umożliwiło mechanizację fabryk.",
        },
        source: "https://www.sciencemuseum.org.uk/objects-and-stories/james-watt-and-steam-engine",
      },
      {
        text: {
          en: "George Stephenson's Rocket won the Rainhill Trials in 1829, establishing steam locomotives on public railways.",
          de: "George Stephensons Lokomotive Rocket gewann 1829 die Rainhill Trials und begründete das öffentliche Eisenbahnzeitalter.",
          pl: "Parowóz Rakieta (Rocket) George'a Stephensona zwyciężył w próbach w Rainhill w 1829 roku, otwierając erę kolei parowej.",
        },
        source: "https://www.railwaymuseum.org.uk/objects-and-stories/stephensons-rocket",
      },
      {
        text: {
          en: "The Adler steam locomotive inaugurated Germany's first passenger railway between Nuremberg and Fürth in 1835.",
          de: "Die Dampflokomotive Adler eröffnete 1835 die erste deutsche Personenbahnstrecke zwischen Nürnberg und Fürth.",
          pl: "Pierwsza maszyna parowa na ziemiach polskich ruszyła w Tarnowskich Górach w 1788 roku, odwadniając kopalnię kruszców Fryderyk.",
        },
        source: "https://kopalniasrebra.pl/historia-maszyny-parowej/",
      },
    ],
    simplified: [
      {
        en: "We explain mechanical energy through the simple expansion of boiling water into steam.",
        de: "Wir erklären mechanische Energie an der Dehnung von kochendem Wasser zu Dampf.",
        pl: "Tłumaczymy energię mechaniczną poprzez zjawisko rozprężania się gotującej wody w parę.",
      },
      {
        en: "We contrast weather-dependent waterwheels with continuous fuel-powered steam engines.",
        de: "Wir stellen wetterabhängige Wasserräder der zuverlässigen Kraft von Dampfmaschinen gegenüber.",
        pl: "Porównujemy zależne od pogody koła wodne z niezawodną mocą maszyn parowych.",
      },
      {
        en: "We highlight James Watt's breakthrough in turning pumping strokes into rotary wheel motion.",
        de: "Wir heben James Watts Durchbruch hervor, Hubbewegungen in Drehbewegungen umzuwandeln.",
        pl: "Podkreślamy przełom Jamesa Watta polegający na zamianie ruchu posuwistego w ciągły ruch obrotowy.",
      },
    ],
  },
};
