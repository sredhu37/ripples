import type { Text } from "../lesson/types";

export type StoneCopy = { place: Text; summary: Text; teaser: Text };

export const stoneCopy: Record<string, StoneCopy> = {
  "supplydemand": {
    "place": {
      "en": "Town Pier",
      "de": "Stadthafen",
      "pl": "Miejski pomost"
    },
    "summary": {
      "en": "Finn has six fish, and many villagers are hungry. Which price sells them all?",
      "de": "Finn hat sechs Fische, und viele Leute haben Hunger. Bei welchem Preis wird er alle los?",
      "pl": "Finn ma sześć ryb, a głodnych ludzi jest wielu. Przy jakiej cenie sprzeda wszystkie?"
    },
    "teaser": {
      "en": "Next stop: Orchard Farms! Finn brings fresh fish to market. What should the price tag say?",
      "de": "Nächster Halt: Obsthöfe! Finn bringt frische Fische zum Markt. Was soll auf dem Preisschild stehen?",
      "pl": "Następny przystanek: Wiejskie sady! Finn przynosi świeże ryby na targ. Jaką cenę ma napisać na kartce?"
    }
  },
  "commodities": {
    "place": {
      "en": "Grain Silo",
      "de": "Getreidesilo",
      "pl": "Silos zbożowy"
    },
    "summary": {
      "en": "Maya and Tom bring wheat to the town silo. What can the weather change?",
      "de": "Maya und Tom bringen Weizen zum Kornspeicher. Was kann das Wetter ändern?",
      "pl": "Maya i Tom wiozą pszenicę do spichlerza. Co może zmienić pogoda?"
    },
    "teaser": {
      "en": "Next stop: Orchard Farms! Can you tell Maya's wheat from Tom's wheat?",
      "de": "Nächster Halt: Obsthöfe! Kannst du Mayas Weizen von Toms Weizen unterscheiden?",
      "pl": "Następny przystanek: Wiejskie sady! Maya i Tom mają worki pszenicy. Zgadniesz, który jest czyj?"
    }
  },
  "gold": {
    "place": {
      "en": "Shell Vault",
      "de": "Muscheltresor",
      "pl": "Skarbiec muszli"
    },
    "summary": {
      "en": "Captain Coral opens the vault and shows Otto an old gold bar. Why keep gold?",
      "de": "Kapitän Coral zeigt Otto im Tresor einen alten Goldbarren. Warum hebt man Gold auf?",
      "pl": "Kapitan Coral otwiera skarbiec ze starą sztabką złota. Po co ludzie trzymają złoto?"
    },
    "teaser": {
      "en": "Next stop: Shell Vault! Behind a very thick door waits something shiny and very old.",
      "de": "Nächster Halt: Muscheltresor! Hinter einer dicken Tür wartet etwas Glänzendes und sehr Altes.",
      "pl": "Następny przystanek: Skarbiec muszli! Za grubymi drzwiami czeka coś błyszczącego i bardzo starego."
    }
  },
  "currencies": {
    "place": {
      "en": "Exchange Bridge",
      "de": "Wechselbrücke",
      "pl": "Most wymiany"
    },
    "summary": {
      "en": "Finn's gold coins are heavy to carry. How can he pay Bea for bread?",
      "de": "Finns Goldmünzen sind schwer zu tragen. Wie kann er bei Bea sein Brot bezahlen?",
      "pl": "Złote monety Finna są ciężkie. Jak kupić chleb bez dźwigania złota?"
    },
    "teaser": {
      "en": "Next stop: Exchange Bridge! Finn's bag of gold hurts his shoulder. Otto has an idea!",
      "de": "Nächster Halt: Wechselbrücke! Finns Goldbeutel drückt ihm auf die Schulter. Otto hat eine Idee!",
      "pl": "Następny przystanek: Most wymiany! Worek złota ciąży Finnowi. Otto ma pomysł!"
    }
  },
  "fx": {
    "place": {
      "en": "Exchange Bridge",
      "de": "Wechselbrücke",
      "pl": "Most wymiany"
    },
    "summary": {
      "en": "Aarav takes rupees to Germany to buy a toy car. Will his money be enough?",
      "de": "Lena nimmt Euro mit nach Indien und will ein Spielzeugauto. Reicht ihr Geld?",
      "pl": "Zofia leci do Indii ze złotymi i chce kupić samochodzik. Czy jej wystarczy?"
    },
    "teaser": {
      "en": "Next stop: Exchange Bridge! Aarav wants a toy car in Germany, but the shop won't take rupees.",
      "de": "Nächster Halt: Wechselbrücke! Lena will in Indien ein Spielzeugauto, aber der Laden nimmt keine Euro.",
      "pl": "Następny przystanek: Most wymiany! Zofia chce kupić w Indiach samochodzik, ale sklep nie weźmie złotych."
    }
  },
  "stocks": {
    "place": {
      "en": "Cider Mill",
      "de": "Mosterei",
      "pl": "Tłocznia cydru"
    },
    "summary": {
      "en": "Maya needs neighbors to help pay for her cider mill. What do they get back?",
      "de": "Maya braucht Nachbarn, die ihre Mosterei mitbezahlen. Was bekommen sie dafür?",
      "pl": "Maya potrzebuje sąsiadów, by opłacić tłocznię soku. Co dostaną w zamian?"
    },
    "teaser": {
      "en": "Next stop: Trading Hall! Maya splits her new mill into ten certificates. What are they for?",
      "de": "Nächster Halt: Handelshalle! Maya teilt ihre Mosterei in zehn Urkunden auf. Wofür sind die wohl?",
      "pl": "Następny przystanek: Hala handlowa! Maya dzieli swoją tłocznię na dziesięć certyfikatów. Do czego służą?"
    }
  },
  "bonds": {
    "place": {
      "en": "Harbour Wall",
      "de": "Hafenmauer",
      "pl": "Mur portowy"
    },
    "summary": {
      "en": "Sam lends coins to Mayor Moss for a harbor wall. What does the scroll promise?",
      "de": "Sam leiht Bürgermeister Moss Münzen für eine Hafenmauer. Was verspricht die Rolle?",
      "pl": "Sam pożycza ratuszowi monety na falochron. Co obiecuje mu pergamin?"
    },
    "teaser": {
      "en": "Next stop: Trading Hall! Sam gets a scroll with little tickets to tear off. What are they for?",
      "de": "Nächster Halt: Handelshalle! Sam bekommt eine Rolle mit kleinen Scheinen zum Abreißen. Wofür sind die?",
      "pl": "Następny przystanek: Hala handlowa! Sam dostaje pergamin z małymi kuponami do oderwania. Po co one?"
    }
  },
  "stocksvsbonds": {
    "place": {
      "en": "Coral's Ship",
      "de": "Corals Schiff",
      "pl": "Statek Coral"
    },
    "summary": {
      "en": "Finn owns a piece of Captain Coral's ship, and Bea lends to it. Who does better?",
      "de": "Finn besitzt ein Stück von Kapitän Corals Schiff, Bea leiht ihm Geld. Wer fährt besser?",
      "pl": "Finn ma część statku kapitana Corala, a Bea pożycza na rejs. Komu pójdzie lepiej?"
    },
    "teaser": {
      "en": "Next stop: Trading Hall! Captain Coral's ship sails with Finn's and Bea's coins. Pearls or rocks?",
      "de": "Nächster Halt: Handelshalle! Kapitän Corals Schiff segelt mit Finns und Beas Münzen los. Perlen oder Felsen?",
      "pl": "Następny przystanek: Hala handlowa! Statek kapitana Corala płynie z monetami Finna i Bei. Perły czy skały?"
    }
  },
  "derivatives": {
    "place": {
      "en": "Windmill Farm",
      "de": "Windmühlenhof",
      "pl": "Farma wiatraków"
    },
    "summary": {
      "en": "In spring, Maya and Bea agree on a wheat price for autumn. Why so early?",
      "de": "Im Frühling einigen sich Maya und Bea auf einen Weizenpreis für den Herbst. Warum so früh?",
      "pl": "Wiosną Maya i Bea ustalają cenę pszenicy na jesień. Po co tak wcześnie?"
    },
    "teaser": {
      "en": "Next stop: Windmill Farm! Nobody knows the autumn weather yet, but Maya and Bea make a deal.",
      "de": "Nächster Halt: Windmühlenhof! Noch kennt niemand das Herbstwetter, aber Maya und Bea treffen eine Abmachung.",
      "pl": "Następny przystanek: Farma z wiatrakiem! Nikt nie zna jesiennej pogody, a Maya i Bea już się umawiają."
    }
  },
  "philanthropy": {
    "place": {
      "en": "Swim and Read",
      "de": "Schwimm- und Lesegarten",
      "pl": "Pływanie i czytanie"
    },
    "summary": {
      "en": "Captain Coral wants to help children read and swim for a very long time. How?",
      "de": "Kapitän Coral will Kindern sehr lange beim Lesen und Schwimmen helfen. Aber wie?",
      "pl": "Kapitan Coral chce bardzo długo pomagać dzieciom w czytaniu i pływaniu. Jak?"
    },
    "teaser": {
      "en": "Next stop: Giving Garden! Captain Coral has a thousand saved coins and a big wish for the children.",
      "de": "Nächster Halt: Garten der Gaben! Kapitän Coral hat tausend Münzen gespart und einen großen Wunsch für die Kinder.",
      "pl": "Następny przystanek: Ogród darów! Kapitan Coral ma tysiąc monet i wielkie marzenie dla dzieci z miasteczka."
    }
  },
  "supply_demand": {
    "place": {
      "en": "Market Street",
      "de": "Marktstraße",
      "pl": "Ulica targowa"
    },
    "summary": {
      "en": "After a storm, the apple stall has few apples and many buyers. Now what?",
      "de": "Nach einem Sturm hat der Apfelstand wenige Äpfel und viele Käufer. Was nun?",
      "pl": "Po burzy na straganie jest mało jabłek, a chętnych dużo. Co teraz?"
    },
    "teaser": {
      "en": "Next stop: Market Street! A storm blew through the orchard, and the apple stall is nearly empty.",
      "de": "Nächster Halt: Marktstraße! Ein Sturm ist durch den Obstgarten gefegt, und der Apfelstand ist fast leer.",
      "pl": "Następny przystanek: Ulica Targowa! Burza przeszła przez sad i na straganie zostało mało jabłek."
    }
  },
  "scarcity_prices": {
    "place": {
      "en": "Engine Shop",
      "de": "Motorenwerkstatt",
      "pl": "Warsztat silników"
    },
    "summary": {
      "en": "Why does fixing a jet engine pay more than carrying boxes?",
      "de": "Warum bringt es mehr Geld, ein Flugzeugtriebwerk zu reparieren, als Kisten zu tragen?",
      "pl": "Dlaczego naprawa silnika samolotu daje więcej pieniędzy niż noszenie pudeł?"
    },
    "teaser": {
      "en": "Next stop: Market Street! Pebbles are everywhere, and nobody pays for them. But gold?",
      "de": "Nächster Halt: Marktstraße! Kieselsteine liegen überall, und keiner zahlt dafür. Aber für Gold?",
      "pl": "Następny przystanek: Ulica Targowa! Kamyki leżą wszędzie i nikt za nie nie płaci. A złoto?"
    }
  },
  "profit": {
    "place": {
      "en": "Bea's Bakery",
      "de": "Beas Bäckerei",
      "pl": "Piekarnia Bei"
    },
    "summary": {
      "en": "Pip pays Bea four coins for a loaf. Does Bea get to keep all four?",
      "de": "Pip zahlt Bea vier Münzen für ein Brot. Darf Bea alle vier behalten?",
      "pl": "Pip płaci Bei cztery monety za bochenek. Czy Bea zatrzyma wszystkie cztery?"
    },
    "teaser": {
      "en": "Next stop: Toy Workshop! Flour, firewood, an oven. What does one loaf really cost Bea to make?",
      "de": "Nächster Halt: Spielzeugwerkstatt! Mehl, Holz, ein Ofen. Was kostet Bea ein Brot wirklich?",
      "pl": "Następny przystanek: Warsztat zabawek! Mąka, drewno, piec. Ile tak naprawdę Bea wydaje na jeden bochenek?"
    }
  },
  "sales": {
    "place": {
      "en": "Fish Market",
      "de": "Fischmarkt",
      "pl": "Targ rybny"
    },
    "summary": {
      "en": "Finn waits at his market table with crates of fresh fish. Will anyone come?",
      "de": "Finn wartet am Marktstand mit Kisten voller frischer Fische. Kommt jemand vorbei?",
      "pl": "Finn czeka przy straganie ze skrzynkami świeżych ryb. Czy ktoś przyjdzie?"
    },
    "teaser": {
      "en": "Next stop: Toy Workshop! Finn's crates are full of fish, but his coin box is empty. Why?",
      "de": "Nächster Halt: Spielzeugwerkstatt! Finns Kisten sind voller Fische, aber seine Kasse ist leer. Warum?",
      "pl": "Następny przystanek: Warsztat zabawek! Skrzynki Finna są pełne ryb, ale kasetka jest pusta. Czemu?"
    }
  },
  "ticketsize": {
    "place": {
      "en": "Shop Lane",
      "de": "Ladenstraße",
      "pl": "Aleja sklepów"
    },
    "summary": {
      "en": "Bea sells lots of cheap sweet rolls. Sam sells one fine pair of boots.",
      "de": "Bea verkauft viele günstige süße Brötchen. Sam verkauft ein Paar feine Stiefel.",
      "pl": "Bea sprzedaje mnóstwo tanich słodkich bułeczek. Sam sprzedaje jedną parę porządnych butów."
    },
    "teaser": {
      "en": "Next stop: Shop Lane! Bea sells sweet rolls and Sam sells boots. Whose shop takes more coins?",
      "de": "Nächster Halt: Ladengasse! Bea verkauft süße Brötchen und Sam Stiefel. Wer nimmt mehr Münzen ein?",
      "pl": "Następny przystanek: Sklepowa Uliczka! Bea sprzedaje bułeczki, a Sam buty. Kto zarobi więcej monet?"
    }
  },
  "marketshare": {
    "place": {
      "en": "Apple Stands",
      "de": "Apfelstände",
      "pl": "Stoiska z jabłkami"
    },
    "summary": {
      "en": "Ten fruit buyers, two apple stands. Who gets the bigger slice of the pie?",
      "de": "Zehn Obstkäufer, zwei Apfelstände. Wer bekommt das größere Stück vom Kuchen?",
      "pl": "Dziesięciu kupujących owoce, dwa stoiska z jabłkami. Kto dostanie większy kawałek tortu?"
    },
    "teaser": {
      "en": "Next stop: Ice Cream Bend! Clara has a sweet idea to win more fruit lovers. What could it be?",
      "de": "Nächster Halt: Eisecke! Clara hat eine süße Idee, um mehr Obstfans zu gewinnen. Welche wohl?",
      "pl": "Następny przystanek: Lodowy Zakręt! Clara ma słodki pomysł, jak zdobyć więcej klientów. Jaki?"
    }
  },
  "competition": {
    "place": {
      "en": "Two Bakeries",
      "de": "Zwei Bäckereien",
      "pl": "Dwie piekarnie"
    },
    "summary": {
      "en": "Luca opens a second bakery across the street. What will Bea do now?",
      "de": "Luca eröffnet gegenüber eine zweite Bäckerei. Was macht Bea jetzt?",
      "pl": "Luca otwiera drugą piekarnię po drugiej stronie ulicy. Co teraz zrobi Bea?"
    },
    "teaser": {
      "en": "Next stop: Ice Cream Bend! Warm sesame rolls smell great across the street. Is that bad news for Bea?",
      "de": "Nächster Halt: Eisecke! Gegenüber duften warme Sesambrötchen. Ist das schlecht für Bea?",
      "pl": "Następny przystanek: Lodowy Zakręt! Po drugiej stronie ulicy pachną ciepłe bułki z sezamem. Co na to Bea?"
    }
  },
  "marketing": {
    "place": {
      "en": "Big Sign",
      "de": "Großes Schild",
      "pl": "Wielki szyld"
    },
    "summary": {
      "en": "Sam made boots that keep feet dry, but nobody knows. How can he tell the town?",
      "de": "Sam hat Stiefel gemacht, die Füße trocken halten. Aber keiner weiß davon. Was nun?",
      "pl": "Sam uszył buty, w których stopy zostają suche, ale nikt o nich nie wie. Co teraz?"
    },
    "teaser": {
      "en": "Next stop: Kite Hill! Sam's new boots keep feet dry, but no one comes to buy them. Why not?",
      "de": "Nächster Halt: Drachenhügel! Sams Stiefel halten Füße trocken, doch niemand kauft sie. Warum?",
      "pl": "Następny przystanek: Latawcowe Wzgórze! Buty Sama chronią przed wodą, ale nikt ich nie kupuje. Dlaczego?"
    }
  },
  "hiring": {
    "place": {
      "en": "Busy Bakery",
      "de": "Volle Bäckerei",
      "pl": "Pełna piekarnia"
    },
    "summary": {
      "en": "Bea hires Leo so she can bake more bread. But what about rainy days?",
      "de": "Bea stellt Leo ein, damit sie mehr Brot backen kann. Doch was ist an Regentagen?",
      "pl": "Bea zatrudnia Leo, żeby piec więcej chleba. A co będzie w deszczowe dni?"
    },
    "teaser": {
      "en": "Next stop: Builder's Yard! A long line waits at Bea's bakery, but she has only two hands.",
      "de": "Nächster Halt: Baustelle! Vor Beas Bäckerei steht eine lange Schlange, doch sie hat nur zwei Hände.",
      "pl": "Następny przystanek: Plac budowy! Przed piekarnią Bei stoi długa kolejka, a ona ma tylko dwie ręce."
    }
  },
  "scale": {
    "place": {
      "en": "Boot Factory",
      "de": "Schuhfabrik",
      "pl": "Fabryka butów"
    },
    "summary": {
      "en": "Sam sews one pair of boots a week. Then a big boot factory opens across the bay.",
      "de": "Sam näht jede Woche ein Paar Stiefel. Dann eröffnet drüben am Hafen eine große Schuhfabrik.",
      "pl": "Sam szyje jedną parę butów na tydzień. Wtedy za zatoką rusza wielka fabryka butów."
    },
    "teaser": {
      "en": "Next stop: Boatworks! A big factory and Sam's tiny workshop both make boots. Who should make yours?",
      "de": "Nächster Halt: Bootswerft! Eine große Fabrik und Sams kleine Werkstatt machen Stiefel. Wer macht deine?",
      "pl": "Następny przystanek: Stocznia! Wielka fabryka i malutki warsztat Sama robią buty. Kto zrobi twoje?"
    }
  },
  "mughals": {
    "place": {
      "en": "Garden Palace",
      "de": "Gartenpalast",
      "pl": "Pałac ogrodowy"
    },
    "summary": {
      "en": "Meet Emperor Akbar and explore the domes, roads and gardens of the Mughals.",
      "de": "Lerne Kaiser Akbar kennen und entdecke die Kuppeln, Straßen und Gärten des Mogulreichs.",
      "pl": "Poznaj cesarza Akbara i odkryj kopuły, drogi i ogrody Imperium Mogołów."
    },
    "teaser": {
      "en": "Next stop: Garden Palace! Who sits around Emperor Akbar's table every Thursday night?",
      "de": "Nächster Halt: Gartenpalast! Wer sitzt jeden Donnerstagabend an Kaiser Akbars Tisch?",
      "pl": "Następny przystanek: Pałac Ogrodów! Kto co czwartek wieczorem siada przy stole cesarza Akbara?"
    }
  },
  "spicetrade": {
    "place": {
      "en": "Spice Port",
      "de": "Gewürzhafen",
      "pl": "Port przypraw"
    },
    "summary": {
      "en": "Follow a sack of pepper on its long trip by camel and by sailing ship.",
      "de": "Begleite einen Sack Pfeffer auf seiner langen Reise mit Kamel und Segelschiff.",
      "pl": "Wyrusz z workiem pieprzu w długą podróż na wielbłądzie i żaglowcem."
    },
    "teaser": {
      "en": "Next stop: Spice Port! Camel or sailing ship: which way gets the pepper home faster?",
      "de": "Nächster Halt: Gewürzhafen! Kamel oder Segelschiff: Wie kommt der Pfeffer schneller ans Ziel?",
      "pl": "Następny przystanek: Port Przypraw! Wielbłąd czy żaglowiec: którędy pieprz dotrze szybciej?"
    }
  },
  "britishinindia": {
    "place": {
      "en": "Old Station",
      "de": "Alter Bahnhof",
      "pl": "Stara stacja"
    },
    "summary": {
      "en": "Find out how new trade rules changed life for India's village weavers.",
      "de": "Finde heraus, wie neue Handelsregeln das Leben der Weber in Indiens Dörfern veränderten.",
      "pl": "Dowiedz się, jak nowe zasady handlu zmieniły życie tkaczy w indyjskich wioskach."
    },
    "teaser": {
      "en": "Next stop: Old Station! Where did the trains on India's new railways carry all that cotton?",
      "de": "Nächster Halt: Alter Bahnhof! Wohin brachten die Züge auf Indiens neuen Bahnstrecken die viele Baumwolle?",
      "pl": "Następny przystanek: Stary Dworzec! Dokąd pociągi na nowych kolejach Indii wiozły całą tę bawełnę?"
    }
  },
  "independence": {
    "place": {
      "en": "Salt Road",
      "de": "Salzstraße",
      "pl": "Słona droga"
    },
    "summary": {
      "en": "Find out how a walk to the sea and a spinning wheel helped India become free.",
      "de": "Finde heraus, wie ein Marsch zum Meer und ein Spinnrad Indien halfen, frei zu werden.",
      "pl": "Dowiedz się, jak marsz nad morze i kołowrotek pomogły Indiom odzyskać niepodległość."
    },
    "teaser": {
      "en": "Next stop: Weavers' Village! Why did Mahatma Gandhi walk all the way to the sea to pick up salt?",
      "de": "Nächster Halt: Weberdorf! Warum ging Mahatma Gandhi den ganzen Weg bis zum Meer, um Salz aufzuheben?",
      "pl": "Następny przystanek: Wioska Tkaczy! Dlaczego Mahatma Gandhi szedł aż nad morze, żeby podnieść garść soli?"
    }
  },
  "ww1": {
    "place": {
      "en": "Peace Table",
      "de": "Friedenstisch",
      "pl": "Stół pokoju"
    },
    "summary": {
      "en": "Find out how one quarrel in 1914 spread across Europe, and what came after.",
      "de": "Finde heraus, wie sich 1914 ein Streit über ganz Europa ausbreitete und was danach kam.",
      "pl": "Dowiedz się, jak w 1914 roku jeden spór ogarnął całą Europę i co było potem."
    },
    "teaser": {
      "en": "Next stop: Poppy Field! Why did leaders decide to settle their quarrels around one open table?",
      "de": "Nächster Halt: Mohnfeld! Warum wollten die Länder ihren Streit danach an einem offenen Tisch klären?",
      "pl": "Następny przystanek: Pole Maków! Dlaczego kraje postanowiły potem rozwiązywać spory przy jednym wspólnym stole?"
    }
  },
  "ww2": {
    "place": {
      "en": "Peace Garden",
      "de": "Friedensgarten",
      "pl": "Ogród pokoju"
    },
    "summary": {
      "en": "After a very hard time, see what promise the world wrote down for every person.",
      "de": "Sieh, welches Versprechen die Welt nach einer sehr schweren Zeit für jeden Menschen aufschrieb.",
      "pl": "Zobacz, jaką obietnicę świat spisał dla każdego człowieka po bardzo trudnym czasie."
    },
    "teaser": {
      "en": "Next stop: Peace Garden! What did Hans and Sophie Scholl print on their little leaflets?",
      "de": "Nächster Halt: Friedensgarten! Was druckten Hans und Sophie Scholl auf ihre kleinen Flugblätter?",
      "pl": "Następny przystanek: Ogród Pokoju! Co Hans i Sophie Scholl drukowali na swoich małych ulotkach?"
    }
  },
  "rebuilding": {
    "place": {
      "en": "New Bridge",
      "de": "Neue Brücke",
      "pl": "Nowy most"
    },
    "summary": {
      "en": "See how six countries shared their coal and steel to mend Europe's bridges.",
      "de": "Sieh, wie sechs Länder ihre Kohle und ihren Stahl teilten, um Europas Brücken zu reparieren.",
      "pl": "Zobacz, jak sześć krajów podzieliło się węglem i stalą, by naprawić mosty Europy."
    },
    "teaser": {
      "en": "Next stop: New Bridge! Can two old rivals become best friends?",
      "de": "Nächster Halt: Neue Brücke! Können zwei alte Rivalen beste Freunde werden?",
      "pl": "Następny przystanek: Nowy Most! Czy dawni rywale mogą zostać najlepszymi przyjaciółmi?"
    }
  },
  "whyhistory": {
    "place": {
      "en": "Museum",
      "de": "Museum",
      "pl": "Muzeum"
    },
    "summary": {
      "en": "Open the museum archive and find out what the past can teach us today.",
      "de": "Öffne das Archiv im Museum und finde heraus, was uns die Vergangenheit heute lehrt.",
      "pl": "Otwórz archiwum muzeum i dowiedz się, czego przeszłość może nas dziś nauczyć."
    },
    "teaser": {
      "en": "Next stop: Museum! What can an old letter or a stone seal tell a history detective?",
      "de": "Nächster Halt: Museum! Was verrät uns ein alter Brief oder ein Steinsiegel über früher?",
      "pl": "Następny przystanek: Muzeum! Co stary list albo kamienna pieczęć mówią nam o dawnych czasach?"
    }
  },
  "whygovernment": {
    "place": {
      "en": "Village Well",
      "de": "Dorfbrunnen",
      "pl": "Wiejska studnia"
    },
    "summary": {
      "en": "Find out who fixes the village well when it belongs to everyone.",
      "de": "Finde heraus, wer den Dorfbrunnen repariert, wenn er allen gehört.",
      "pl": "Dowiedz się, kto naprawi studnię, która należy do wszystkich."
    },
    "teaser": {
      "en": "Next stop: Meeting Tree! Why does nobody fix the cracked village well?",
      "de": "Nächster Halt: Versammlungsbaum! Warum repariert niemand den kaputten Dorfbrunnen?",
      "pl": "Następny przystanek: Drzewo Narad! Dlaczego nikt nie naprawia pękniętej studni?"
    }
  },
  "elections": {
    "place": {
      "en": "Voting Square",
      "de": "Wahlplatz",
      "pl": "Plac głosowania"
    },
    "summary": {
      "en": "Pier or pavilion? See how Ripple Town chooses with paper slips and a locked box.",
      "de": "Steg oder Pavillon? Sieh, wie Ripple Town mit Zetteln und einer verschlossenen Kiste wählt.",
      "pl": "Pomost czy pawilon? Zobacz, jak Ripple Town wybiera za pomocą kartek i zamkniętej skrzynki."
    },
    "teaser": {
      "en": "Next stop: Voting Square! Moss wants a pier and Pip a pavilion, so who gets to choose?",
      "de": "Nächster Halt: Wahlplatz! Moss will einen Steg, Pip einen Pavillon. Wer darf entscheiden?",
      "pl": "Następny przystanek: Plac Wyborczy! Moss chce pomost, a Pip pawilon. Kto o tym zdecyduje?"
    }
  },
  "democracy": {
    "place": {
      "en": "Voting Square",
      "de": "Wahlplatz",
      "pl": "Plac głosowania"
    },
    "summary": {
      "en": "Find out what happens when Moss wants to spend all the town's coins on a tower.",
      "de": "Finde heraus, was passiert, als Moss alle Münzen der Stadt für einen Turm ausgeben will.",
      "pl": "Dowiedz się, co się stanie, gdy Moss zechce wydać wszystkie monety miasta na jedną wieżę."
    },
    "teaser": {
      "en": "Next stop: Voting Square! Can ten tokens make sailors, bakers and families all happy?",
      "de": "Nächster Halt: Wahlplatz! Können zehn Marken Seeleute, Bäcker und Familien zufrieden machen?",
      "pl": "Następny przystanek: Plac Wyborczy! Czy dziesięć żetonów zadowoli żeglarzy, piekarzy i rodziny?"
    }
  },
  "monarchy": {
    "place": {
      "en": "Castle Island",
      "de": "Burginsel",
      "pl": "Wyspa zamkowa"
    },
    "summary": {
      "en": "Meet the royal family of Castle Island and find out who makes the rules there.",
      "de": "Lerne die Königsfamilie der Schlossinsel kennen und finde heraus, wer dort die Regeln macht.",
      "pl": "Poznaj rodzinę królewską z Wyspy Zamkowej i sprawdź, kto tam ustala zasady."
    },
    "teaser": {
      "en": "Next stop: Twin Hills! Nobody votes for the king on Castle Island, so who gets the crown?",
      "de": "Nächster Halt: Zwillingshügel! Auf der Schlossinsel wählt niemand den König. Wer bekommt also die Krone?",
      "pl": "Następny przystanek: Bliźniacze Wzgórza! Na Wyspie Zamkowej nikt nie wybiera króla. Kto więc dostaje koronę?"
    }
  },
  "dictatorship": {
    "place": {
      "en": "Far Harbor",
      "de": "Fernhafen",
      "pl": "Daleki port"
    },
    "summary": {
      "en": "Find out what happens in Far Harbor when nobody may tell Barnaby about a leak.",
      "de": "Finde heraus, was im Fernen Hafen passiert, wenn niemand Barnaby von einem Leck erzählen darf.",
      "pl": "Zobacz, co dzieje się w Odległej Przystani, gdy nikt nie może zgłosić przecieku Barnaby'emu."
    },
    "teaser": {
      "en": "Next stop: Twin Hills! Barnaby promises fast decisions, but who tells him about the leaking pipe?",
      "de": "Nächster Halt: Zwillingshügel! Barnaby verspricht schnelle Entscheidungen, aber wer erzählt ihm vom undichten Rohr?",
      "pl": "Następny przystanek: Bliźniacze Wzgórza! Barnaby obiecuje szybkie decyzje, ale kto powie mu o cieknącej rurze?"
    }
  },
  "capitalism": {
    "place": {
      "en": "Market Square",
      "de": "Marktplatz",
      "pl": "Rynek"
    },
    "summary": {
      "en": "Find out what changes when Leo opens a second bakery right across from Bea's.",
      "de": "Finde heraus, was sich ändert, als Leo gegenüber von Bea eine zweite Bäckerei eröffnet.",
      "pl": "Dowiedz się, co się zmieni, gdy Leo otworzy drugą piekarnię naprzeciwko Bei."
    },
    "teaser": {
      "en": "Next stop: Garden Valley! Two bakeries on one street: who will bake the freshest bread?",
      "de": "Nächster Halt: Gartental! Zwei Bäckereien in einer Straße: Wer backt das frischeste Brot?",
      "pl": "Następny przystanek: Dolina Ogrodów! Dwie piekarnie na jednej ulicy: kto upiecze najświeższy chleb?"
    }
  },
  "communism": {
    "place": {
      "en": "High Valley",
      "de": "Hohes Tal",
      "pl": "Wysoka Dolina"
    },
    "summary": {
      "en": "See how one planning desk in High Valley shares coats and shoes equally.",
      "de": "Sieh, wie eine Planungsstelle im Hohen Tal Mäntel und Schuhe gleich verteilt.",
      "pl": "Zobacz, jak jedno biuro planowania w Wysokiej Dolinie dzieli płaszcze i buty po równo."
    },
    "teaser": {
      "en": "Next stop: Garden Valley! What if every oven and boat belonged to everyone together?",
      "de": "Nächster Halt: Gartental! Was wäre, wenn jeder Ofen und jedes Boot allen zusammen gehören würde?",
      "pl": "Następny przystanek: Dolina Ogrodów! A gdyby każdy piec i każda łódź należały do wszystkich razem?"
    }
  },
  "powertriangle": {
    "place": {
      "en": "Three Houses",
      "de": "Drei Häuser",
      "pl": "Trzy domy"
    },
    "summary": {
      "en": "Find out how Pip, Bea and Moss each hold one corner of a triangle table.",
      "de": "Finde heraus, wie Pip, Bea und Moss je eine Ecke eines Dreieckstischs halten.",
      "pl": "Dowiedz się, jak Pip, Bea i Moss trzymają każde jeden róg trójkątnego stołu."
    },
    "teaser": {
      "en": "Next stop: Three Houses! What happens when Otto pulls one corner of the table away?",
      "de": "Nächster Halt: Drei Häuser! Was passiert, wenn Otto eine Ecke vom Tisch wegzieht?",
      "pl": "Następny przystanek: Trzy Domy! Co się stanie, gdy Otto odsunie jeden róg stołu?"
    }
  },
  "centralbanks": {
    "place": {
      "en": "Central Bank",
      "de": "Zentralbank",
      "pl": "Bank centralny"
    },
    "summary": {
      "en": "Find out why even Bea's bank needs a bank of its own.",
      "de": "Finde heraus, warum sogar Beas Bank eine eigene Bank braucht.",
      "pl": "Dowiedz się, dlaczego nawet bank Bei potrzebuje własnego banku."
    },
    "teaser": {
      "en": "Next stop: Central Bank! Should the bank print gift coins just because Mayor Moss asks?",
      "de": "Nächster Halt: Zentralbank! Soll die Bank Geschenkmünzen drucken, nur weil Bürgermeister Moss fragt?",
      "pl": "Następny przystanek: Bank Centralny! Czy bank ma drukować monety na prezenty, bo prosi o to burmistrz Moss?"
    }
  },
  "bailouts": {
    "place": {
      "en": "Central Bank",
      "de": "Zentralbank",
      "pl": "Bank centralny"
    },
    "summary": {
      "en": "Watch a row of dominoes and see what Mayor Moss does when a big bank falls.",
      "de": "Schau dir Dominosteine an und sieh, was Bürgermeister Moss tut, als eine große Bank fällt.",
      "pl": "Popatrz na kostki domina i zobacz, co robi burmistrz Moss, gdy upada duży bank."
    },
    "teaser": {
      "en": "Next stop: Central Bank! How can one little push knock down a whole row of dominoes?",
      "de": "Nächster Halt: Zentralbank! Wie kann ein kleiner Schubs eine ganze Reihe Dominosteine umwerfen?",
      "pl": "Następny przystanek: Bank Centralny! Jak jedno małe pchnięcie może przewrócić cały rząd kostek domina?"
    }
  },
  "deficit": {
    "place": {
      "en": "Tax Pot",
      "de": "Steuertopf",
      "pl": "Skarbonka podatkowa"
    },
    "summary": {
      "en": "Find out what Mayor Moss does when the town wants more than its tax pot holds.",
      "de": "Finde heraus, was Bürgermeister Moss tut, wenn die Stadt mehr will, als im Steuertopf ist.",
      "pl": "Dowiedz się, co robi burmistrz Moss, gdy miasto chce więcej, niż jest w garnku z podatkami."
    },
    "teaser": {
      "en": "Next stop: Counting House! Can ten coins pay for a school, a road, a park and a harbour wall?",
      "de": "Nächster Halt: Rechenstube! Reichen zehn Münzen für eine Schule, eine Straße, einen Park und eine Hafenmauer?",
      "pl": "Następny przystanek: Dom pod Liczydłem! Czy dziesięć monet wystarczy na szkołę, drogę, park i mur w porcie?"
    }
  },
  "gdp": {
    "place": {
      "en": "Tally Hill",
      "de": "Zählhügel",
      "pl": "Wzgórze liczenia"
    },
    "summary": {
      "en": "Count Finn's fish, Bea's bread and Sam's shoes at the market, coin by coin.",
      "de": "Zähl auf dem Markt Finns Fische, Beas Brote und Sams Schuhe, Münze für Münze.",
      "pl": "Policz na targu ryby Finna, chleb Bei i buty Sama, moneta po monecie."
    },
    "teaser": {
      "en": "Next stop: Lookout Hill! How much does all of Ripple Town make in one year?",
      "de": "Nächster Halt: Aussichtshügel! Wie viel macht ganz Ripple Town in einem Jahr?",
      "pl": "Następny przystanek: Wzgórze Widokowe! Ile wytwarza całe Ripple Town w ciągu roku?"
    }
  },
  "tools": {
    "place": {
      "en": "Steam Mill",
      "de": "Dampfmühle",
      "pl": "Młyn parowy"
    },
    "summary": {
      "en": "From plows pulled by oxen to the first engines that ran on steam.",
      "de": "Vom Pflug, den Ochsen zogen, bis zu den ersten Maschinen, die mit Dampf liefen.",
      "pl": "Od pługa ciągniętego przez woły do pierwszych maszyn napędzanych parą."
    },
    "teaser": {
      "en": "Next stop: Steam Mill! Can boiling water do the work of many horses?",
      "de": "Nächster Halt: Dampfmühle! Kann kochendes Wasser die Arbeit von vielen Pferden schaffen?",
      "pl": "Następny przystanek: Młyn parowy! Czy wrząca woda może pracować za wiele koni?"
    }
  },
  "massproduction": {
    "place": {
      "en": "Bike Factory",
      "de": "Fahrradfabrik",
      "pl": "Fabryka rowerów"
    },
    "summary": {
      "en": "Long ago, every clock was made by hand and cost a lot. How did that change?",
      "de": "Früher wurde jede Uhr von Hand gebaut und war sehr teuer. Wie hat sich das geändert?",
      "pl": "Dawniej każdy zegar robiono ręcznie i był bardzo drogi. Jak to się zmieniło?"
    },
    "teaser": {
      "en": "Next stop: Toy Factory! Why could only rich families buy a bicycle long ago?",
      "de": "Nächster Halt: Spielzeugfabrik! Warum konnten sich früher nur reiche Familien ein Fahrrad leisten?",
      "pl": "Następny przystanek: Fabryka zabawek! Dlaczego dawniej tylko bogate rodziny mogły kupić rower?"
    }
  },
  "computers": {
    "place": {
      "en": "Computer House",
      "de": "Computerhaus",
      "pl": "Dom komputerów"
    },
    "summary": {
      "en": "From wooden counting beads to the machines that play your songs and games.",
      "de": "Von Holzperlen zum Zählen bis zu Maschinen, die deine Lieder und Spiele abspielen.",
      "pl": "Od drewnianego liczydła po maszyny, na których słuchasz muzyki i grasz w gry."
    },
    "teaser": {
      "en": "Next stop: Computer House! Long ago, an inventor built a whole computer in a living room!",
      "de": "Nächster Halt: Computerhaus! Ein Erfinder hat einmal einen ganzen Computer im Wohnzimmer gebaut!",
      "pl": "Następny przystanek: Dom komputerów! Pewien wynalazca zbudował kiedyś cały komputer w salonie!"
    }
  },
  "internet": {
    "place": {
      "en": "Cable Hill",
      "de": "Kabelhügel",
      "pl": "Wzgórze kabli"
    },
    "summary": {
      "en": "Long ago, data went by post on a heavy tape. How do messages travel today?",
      "de": "Früher reisten Daten als schweres Band mit der Post. Wie reisen Nachrichten heute?",
      "pl": "Dawniej dane jechały pocztą na ciężkiej szpuli. Jak wędrują wiadomości dziś?"
    },
    "teaser": {
      "en": "Next stop: Signal Hill! Glass threads under the sea carry light. What could they be for?",
      "de": "Nächster Halt: Signalhügel! Glasfäden unter dem Meer tragen Licht. Wofür sind die wohl?",
      "pl": "Następny przystanek: Wzgórze sygnałów! Szklane nitki na dnie morza niosą światło. Do czego służą?"
    }
  },
  "automation": {
    "place": {
      "en": "Robot Workshop",
      "de": "Roboterwerkstatt",
      "pl": "Warsztat robotów"
    },
    "summary": {
      "en": "A strong robot arm joins the factory. Which jobs should it do?",
      "de": "Ein starker Roboterarm kommt in die Fabrik. Welche Arbeit soll er machen?",
      "pl": "Do fabryki trafia silne ramię robota. Jaką pracę ma wykonywać?"
    },
    "teaser": {
      "en": "Next stop: Robot Farm! An invisible wall made of light guards the robot arm.",
      "de": "Nächster Halt: Roboterhof! Eine unsichtbare Wand aus Licht bewacht den Roboterarm.",
      "pl": "Następny przystanek: Farma robotów! Niewidzialna ściana ze światła pilnuje ramienia robota."
    }
  },
  "ai": {
    "place": {
      "en": "Idea Lab",
      "de": "Ideenlabor",
      "pl": "Laboratorium pomysłów"
    },
    "summary": {
      "en": "How can a computer tell an apple from a pear when nobody wrote it a rule?",
      "de": "Wie erkennt ein Computer Apfel und Birne, wenn ihm niemand eine Regel schreibt?",
      "pl": "Jak komputer odróżni jabłko od gruszki, jeśli nikt nie napisał mu reguły?"
    },
    "teaser": {
      "en": "Next stop: Idea Lab! Apples or pears? Let's help a computer sort the fruit.",
      "de": "Nächster Halt: Ideenlabor! Äpfel oder Birnen? Hilf einem Computer, das Obst zu sortieren.",
      "pl": "Następny przystanek: Pracownia pomysłów! Jabłka czy gruszki? Pomóż komputerowi posortować owoce."
    }
  },
  "jobs": {
    "place": {
      "en": "Lamp Street",
      "de": "Laternenstraße",
      "pl": "Ulica latarni"
    },
    "summary": {
      "en": "Long ago, someone lit every street lamp by hand. Why do jobs keep changing?",
      "de": "Früher zündete jemand jede Straßenlaterne von Hand an. Warum ändern sich Berufe?",
      "pl": "Dawniej ktoś co wieczór zapalał latarnie. Dlaczego zawody się zmieniają?"
    },
    "teaser": {
      "en": "Next stop: Workshop Row! Which jobs did nobody have a hundred years ago?",
      "de": "Nächster Halt: Werkstattgasse! Welche Berufe gab es vor hundert Jahren noch gar nicht?",
      "pl": "Następny przystanek: Uliczka warsztatów! Jakich zawodów nie było jeszcze sto lat temu?"
    }
  },
  "humanedge": {
    "place": {
      "en": "Lighthouse Point",
      "de": "Leuchtturmpunkt",
      "pl": "Przylądek latarni"
    },
    "summary": {
      "en": "Computers count faster than anyone. So what can only people do?",
      "de": "Computer rechnen schneller als jeder Mensch. Was können nur Menschen?",
      "pl": "Komputery liczą szybciej niż ktokolwiek. Co potrafią tylko ludzie?"
    },
    "teaser": {
      "en": "Next stop: Lighthouse Point! Our river reaches the sea here, with one last big question.",
      "de": "Nächster Halt: Leuchtturmkap! Hier fließt unser Fluss ins Meer, und es wartet eine letzte große Frage.",
      "pl": "Następny przystanek: Przylądek latarni! Tu nasza rzeka wpada do morza i czeka ostatnie wielkie pytanie."
    }
  },
  "money": {
    "place": {
      "en": "Swap Stall",
      "de": "Tauschstand",
      "pl": "Stoisko wymiany"
    },
    "summary": {
      "en": "Finn has fish but wants bread. Why is a swap so hard, and how do coins help?",
      "de": "Finn hat Fische, will aber Brot. Warum ist Tauschen so schwer, und wie helfen Münzen?",
      "pl": "Finn ma ryby, a chce chleba. Czemu wymiana jest taka trudna i jak pomagają monety?"
    },
    "teaser": {
      "en": "Next stop: Otto's Den! Finn caught three fish, but he really wants bread. Can he get some?",
      "de": "Nächster Halt: Ottos Höhle! Finn hat drei Fische gefangen, aber er will Brot. Klappt das?",
      "pl": "Następny przystanek: Nora Otta! Finn złowił trzy ryby, ale bardzo chce chleba. Uda mu się?"
    }
  },
  "work": {
    "place": {
      "en": "Craft Lane",
      "de": "Handwerkerweg",
      "pl": "Aleja rzemiosła"
    },
    "summary": {
      "en": "Bea earns coins for each hour she bakes. Why does Sam earn more?",
      "de": "Bea bekommt für jede Stunde Backen Münzen. Warum verdient Sam mehr?",
      "pl": "Bea dostaje monety za każdą godzinę pieczenia. Czemu Sam zarabia więcej?"
    },
    "teaser": {
      "en": "Next stop: Berry Fields! Bea bakes bread all day. What does she get for her work?",
      "de": "Nächster Halt: Beerenfelder! Bea backt den ganzen Tag Brot. Was bekommt sie für ihre Arbeit?",
      "pl": "Następny przystanek: Jagodowe Pola! Bea cały dzień piecze chleb. Co dostaje za swoją pracę?"
    }
  },
  "savings": {
    "place": {
      "en": "Pip's Cottage",
      "de": "Pips Häuschen",
      "pl": "Domek Pipa"
    },
    "summary": {
      "en": "Pip wants a red bike, but it costs more than a whole week of pocket money.",
      "de": "Pip will ein rotes Fahrrad, doch es kostet mehr als ein ganzes Wochen-Taschengeld.",
      "pl": "Pip marzy o czerwonym rowerze, ale kosztuje więcej niż całe tygodniowe kieszonkowe."
    },
    "teaser": {
      "en": "Next stop: Savings Tree! Sweets now or a shiny red bike later? Pip has to choose.",
      "de": "Nächster Halt: Sparbaum! Süßigkeiten jetzt oder ein rotes Fahrrad später? Pip muss wählen.",
      "pl": "Następny przystanek: Skarbonkowe Drzewo! Słodycze teraz czy czerwony rower później? Pip musi wybrać."
    }
  },
  "business": {
    "place": {
      "en": "Ice Cream Cart",
      "de": "Eiswagen",
      "pl": "Wózek z lodami"
    },
    "summary": {
      "en": "Finn builds an ice cream cart and hires Leo. What happens when it rains?",
      "de": "Finn baut einen Eiswagen und stellt Leo ein. Was passiert, wenn es regnet?",
      "pl": "Finn buduje wózek z lodami i zatrudnia Leo. Co się dzieje, gdy pada deszcz?"
    },
    "teaser": {
      "en": "Next stop: Lemonade Stand! Finn has ten coins saved and a big idea. What will he build?",
      "de": "Nächster Halt: Limonadenstand! Finn hat zehn Münzen gespart und eine große Idee. Was baut er?",
      "pl": "Następny przystanek: Budka z lemoniadą! Finn ma dziesięć monet i wielki pomysł. Co zbuduje?"
    }
  },
  "equity": {
    "place": {
      "en": "Ice Cream Cart",
      "de": "Eiswagen",
      "pl": "Wózek z lodami"
    },
    "summary": {
      "en": "Finn's cart needs a waffle press. What does Mira get for her coins?",
      "de": "Finns Wagen braucht ein Waffeleisen. Was bekommt Mira für ihre Münzen?",
      "pl": "Wózek Finna potrzebuje gofrownicy. Co Mira dostanie za swoje monety?"
    },
    "teaser": {
      "en": "Next stop: Lemonade Stand! Everyone wants warm waffle cones. How can Finn get a waffle press?",
      "de": "Nächster Halt: Limonadenstand! Alle wollen warme Waffeltüten. Wie kommt Finn an ein Waffeleisen?",
      "pl": "Następny przystanek: Budka z lemoniadą! Wszyscy chcą ciepłych gofrów. Skąd Finn weźmie gofrownicę?"
    }
  },
  "loans": {
    "place": {
      "en": "River Bank",
      "de": "Flussufer",
      "pl": "Brzeg rzeki"
    },
    "summary": {
      "en": "Bea needs a big oven, and Pim has a jar of coins. What does borrowing mean?",
      "de": "Bea braucht einen großen Ofen, und Pim hat ein Glas voller Münzen. Was heißt leihen?",
      "pl": "Bea potrzebuje dużego pieca, a Pim ma słoik pełen monet. Co to znaczy pożyczać?"
    },
    "teaser": {
      "en": "Next stop: River Bank! Bea's oven is tiny, and the whole town wants more bread. What now?",
      "de": "Nächster Halt: Bank am Fluss! Beas Ofen ist winzig, und alle wollen mehr Brot. Was nun?",
      "pl": "Następny przystanek: Bank nad Rzeką! Piec Bei jest malutki, a całe miasto chce więcej chleba. Co teraz?"
    }
  },
  "banks": {
    "place": {
      "en": "River Bank",
      "de": "Flussufer",
      "pl": "Brzeg rzeki"
    },
    "summary": {
      "en": "Finn hides coins under his bed and Bea needs an oven. Who can help them both?",
      "de": "Finn versteckt Münzen unter dem Bett, und Bea braucht einen Ofen. Wer hilft beiden?",
      "pl": "Finn chowa monety pod łóżkiem, a Bea potrzebuje pieca. Kto pomoże im obojgu?"
    },
    "teaser": {
      "en": "Next stop: River Bank! What if the cat finds the coins Finn hid under his bed?",
      "de": "Nächster Halt: Bank am Fluss! Was, wenn die Katze Finns Münzen unter dem Bett findet?",
      "pl": "Następny przystanek: Bank nad Rzeką! A jeśli kot znajdzie monety, które Finn schował pod łóżkiem?"
    }
  },
  "interest": {
    "place": {
      "en": "River Bank",
      "de": "Flussufer",
      "pl": "Brzeg rzeki"
    },
    "summary": {
      "en": "Finn pays back more coins than he borrowed. Where do the extra coins go?",
      "de": "Finn zahlt mehr Münzen zurück, als er geliehen hat. Wohin gehen die zusätzlichen Münzen?",
      "pl": "Finn oddaje więcej monet, niż pożyczył. Dokąd trafiają te dodatkowe monety?"
    },
    "teaser": {
      "en": "Next stop: River Bank! Bea leaves her coins in the bank. Can coins grow like plants?",
      "de": "Nächster Halt: Bank am Fluss! Bea lässt ihre Münzen auf der Bank. Können Münzen wachsen wie Pflanzen?",
      "pl": "Następny przystanek: Bank nad Rzeką! Bea zostawia monety w banku. Czy monety mogą rosnąć jak rośliny?"
    }
  },
  "taxes": {
    "place": {
      "en": "Town Square",
      "de": "Marktplatz",
      "pl": "Rynek miejski"
    },
    "summary": {
      "en": "The road to the harbour is full of holes. Who pays to fix it?",
      "de": "Die Straße zum Hafen ist voller Löcher. Wer bezahlt die Reparatur?",
      "pl": "Droga do portu jest pełna dziur. Kto zapłaci za jej naprawę?"
    },
    "teaser": {
      "en": "Next stop: Town Square! A cart is stuck in a hole in the road. Can Finn fix it all alone?",
      "de": "Nächster Halt: Rathausplatz! Ein Karren steckt in einem Loch fest. Schafft Finn die Straße allein?",
      "pl": "Następny przystanek: Plac Ratuszowy! Wózek utknął w dziurze na drodze. Czy Finn sam to naprawi?"
    }
  },
  "inflation": {
    "place": {
      "en": "Town Square",
      "de": "Marktplatz",
      "pl": "Rynek miejski"
    },
    "summary": {
      "en": "Last summer a scoop of ice cream cost one coin. Why does it cost more now?",
      "de": "Letzten Sommer kostete eine Kugel Eis eine Münze. Warum kostet sie jetzt mehr?",
      "pl": "Zeszłego lata gałka lodów kosztowała jedną monetę. Czemu teraz kosztuje więcej?"
    },
    "teaser": {
      "en": "Next stop: Town Square! Finn brings his coin for ice cream, but something has changed.",
      "de": "Nächster Halt: Rathausplatz! Finn bringt seine Münze zum Eisstand, aber etwas ist anders.",
      "pl": "Następny przystanek: Plac Ratuszowy! Finn niesie monetę na lody, ale coś się zmieniło."
    }
  },
  "printing": {
    "place": {
      "en": "Town Square",
      "de": "Marktplatz",
      "pl": "Rynek miejski"
    },
    "summary": {
      "en": "The town chest is empty. What if Mayor Moss just makes lots of new coins?",
      "de": "Die Stadtkasse ist leer. Was, wenn Bürgermeister Moss einfach neue Münzen macht?",
      "pl": "Kasa miasta jest pusta. A gdyby burmistrz Moss po prostu zrobił nowe monety?"
    },
    "teaser": {
      "en": "Next stop: Town Square! Mayor Moss has a coin press. Will lots of new coins make everyone rich?",
      "de": "Nächster Halt: Rathausplatz! Bürgermeister Moss hat eine Münzpresse. Macht sie alle reich?",
      "pl": "Następny przystanek: Plac Ratuszowy! Burmistrz Moss ma prasę do monet. Czy wszyscy się wzbogacą?"
    }
  },
  "rates": {
    "place": {
      "en": "Big Dial",
      "de": "Große Drehscheibe",
      "pl": "Wielka tarcza"
    },
    "summary": {
      "en": "Ripple Town runs too hot or too cold. Meet the bank that turns the dial.",
      "de": "Ripple Town wird zu heiß oder zu kalt. Lerne die Bank kennen, die am Regler dreht.",
      "pl": "Ripple Town bywa zbyt rozgrzane albo zbyt zimne. Poznaj bank, który kręci pokrętłem."
    },
    "teaser": {
      "en": "Next stop: River Lock! Everyone in town is shopping, and prices rise fast. Who can cool things down?",
      "de": "Nächster Halt: Schleuse! Alle kaufen ein, und die Preise steigen schnell. Wer kühlt die Stadt ab?",
      "pl": "Następny przystanek: Śluza! Wszyscy robią zakupy, a ceny szybko rosną. Kto ostudzi miasto?"
    }
  }
};
