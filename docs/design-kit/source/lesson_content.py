"""Sample lesson copy: Markets lesson 11, "Prices and Scarcity" (the storm and the apple stall).

Single source for the lesson-flow artboards and for content/lesson-markets-11.json.
The same 10 otters want apples before and after the storm, so the storm is the only change.
"""

LESSON = {
    "group": "markets", "groupTitle": "Markets", "number": 11, "of": 12,
    "slug": "scarcity", "title": "Prices and Scarcity", "place": "Market Street",
    "steps": ["Story", "Toy", "Questions", "In real life", "Ask Dad"],
    "numbers": {
        "otters": 10, "applesBefore": 10, "applesAfter": 3, "priceBefore": 2,
        "priceRule": "price in shells = min(10, ceil(2 * otters / apples)); apples and otters each 1 to 10",
    },
    "story": {
        "title": "Clara's apple stall",
        "beats": [
            {"line": "This is Clara's apple stall on Market Street.", "pose": "point",
             "shows": ["stall", "orchard"]},
            {"line": "Every morning, Clara brings 10 apples from her orchard.", "pose": "point",
             "shows": ["apples"], "apples": 10},
            {"line": "10 otters want an apple today.", "pose": "wave", "shows": ["otters"], "otters": 10},
            {"line": "One apple costs 2 shells. There is one for everyone!", "pose": "point", "shows": ["priceTag"], "price": 2},
            {"line": "But one night, a big storm blows through the orchard.", "pose": "think", "shows": ["storm"]},
            {"line": "In the morning, only 3 apples are left.", "pose": "point", "apples": 3},
            {"line": "The same 10 otters still want an apple. What will happen to the price?", "pose": "think", "price": "?"},
        ],
    },
    "toy": {
        "line": "Your turn! Change the apples and the otters. Watch the price tag.",
        "lineTried": "See? Fewer apples or more otters make the price go up.",
        "start": {"apples": 10, "otters": 10},
        "applesLabel": "Apples left", "ottersLabel": "Otters who want one", "priceLabel": "One apple costs",
        "readyHint": "Try the toy first", "ready": "Ready!",
    },
    "questions": [
        {"kind": "choice", "question": "What happens to the price of one apple?",
         "intro": "Oh no! The storm left only 3 apples, and 10 otters still want one!",
         "choices": [
             {"id": "up", "label": "It goes up", "icon": "arrow-up", "correct": True,
              "line": "You got it! Only a few apples, and lots of otters want one. So Clara can ask for more shells."},
             {"id": "down", "label": "It goes down", "icon": "arrow-down", "correct": False,
              "line": "Hmm, look again. 10 otters want an apple, but there are only 3. Would Clara make them cheaper?"},
             {"id": "same", "label": "It stays the same", "icon": "equals", "correct": False,
              "line": "Good guess! But something changed: there are fewer apples now. Try another answer."},
         ]},
        {"kind": "choice", "question": "What changed at the stall after the storm?",
         "intro": "Look at both pictures. What is different after the storm?",
         "choices": [
             {"id": "apples", "label": "Fewer apples", "icon": "arrow-down", "correct": True,
              "line": "Yes! Only the apples changed. The otters stayed the same."},
             {"id": "otters", "label": "More otters", "icon": "arrow-up", "correct": False,
              "line": "Count the otters again. 10 before, and 10 after!"},
             {"id": "nothing", "label": "Nothing", "icon": "equals", "correct": False,
              "line": "Look at the apples. 10 before, and only 3 after."},
         ]},
        {"kind": "toy", "question": "How can the price go down? Change the picture, then press Check.",
         "intro": "Can you help Clara? Make the price of an apple go down.",
         "start": {"apples": 3, "otters": 10}, "rightWhen": "price < price at start (7 shells)",
         "waitingHint": "Change the picture first", "check": "Check",
         "hint": "Hmm, the price did not go down. Try more apples, or fewer otters.",
         "hintLine": "Good try! Look at the price tag. What could make apples less rare?",
         "retry": "Try again",
         "right": "Yes! The price went down.",
         "rightLine": "You did it! More apples, or fewer otters who want one, and the price goes down.",
         "saved": "Your badge is saved"},
    ],
    "realLife": {
        "title": "Strawberries in winter",
        "text": "In summer, lots of strawberries grow, so they cost less. In winter, only a few are around, "
                "but people still want them. So the price goes up.",
        "line": "This happens in real life too!",
    },
    "askDad": {
        "line": "Time to talk! Ask a grown-up this question.",
        "question": "What costs more at some times of the year? Why do you think that is?",
        "finish": "Finish",
    },
    "completion": {
        "headline": "Lesson complete!", "subline": "You found out why prices change.",
        "takeaway": "When there is only a little of something and lots of otters want it, the price goes up.",
        "takeawayChip": "Fewer apples, same otters, higher price",
        "badge": "Badge earned!", "badgeAgain": "Badge earned again!",
        "next": {"number": 12, "title": "Salaries and Assets", "place": "Engine Shop"},
    },
    "parentFacts": {
        "claims": [
            {"text": "Scarcity means people want more of something than there is.",
             "source": "OpenStax, Principles of Economics 3e, 1.1",
             "url": "https://openstax.org/books/principles-economics-3e/pages/1-1-what-is-economics-and-why-is-it-important"},
            {"text": "A change in natural conditions, such as weather, changes supply. Less supply with the same demand "
                     "means a higher price.",
             "source": "OpenStax, Principles of Economics 3e, 3.3",
             "url": "https://openstax.org/books/principles-economics-3e/pages/3-3-changes-in-equilibrium-price-and-quantity-the-four-step-process"},
            {"text": "Prices are signals: the market price is where the amount buyers want meets the amount sellers offer.",
             "source": "St. Louis Fed, Page One Economics (2013)",
             "url": "https://www.stlouisfed.org/publications/page-one-economics/2013/04/01/prices-the-marketplaces-communication-system"},
            {"text": "In early 2024, cocoa prices rose sharply after heavy rains cut the harvest in Côte d'Ivoire, "
                     "the largest cocoa grower.",
             "source": "World Bank, Data Blog (11 March 2024)",
             "url": "https://blogs.worldbank.org/en/opendata/beverage-prices-surge-amid-supply-shortfalls"},
            {"text": "Grapes and strawberries are cheapest in their harvest season, when supply is plentiful.",
             "source": "St. Louis Fed, Page One Economics (November 2024)",
             "url": "https://www.stlouisfed.org/publications/page-one-economics/2024/nov/data-seasonality-with-fred"},
            {"text": "Prices do not always move right away: in the US, people buy more ice cream in summer, "
                     "but its price shows no seasonal pattern.",
             "source": "FRED Blog (May 2024)",
             "url": "https://fredblog.stlouisfed.org/2024/05/ice-cream-is-a-seasonal-product-right/"},
        ],
        "simplified": [
            "One stall, one fruit. Real markets have many sellers, and buyers can shop elsewhere.",
            "We kept the 10 otters the same so only supply changes. In real life, demand moves too.",
            "The toy's price rule is made up to show the direction, not real numbers.",
            "Real prices often change slowly. A seller may sell out first instead of raising the price.",
            "Shells stand in for money.",
        ],
    },
}

# History lesson used only to show the Meanwhile card (step 4, History group).
MEANWHILE = {
    "lesson": {"group": "history", "number": 1, "of": 8, "title": "The Mughals", "place": "Garden Palace"},
    "title": "Meanwhile around the world",
    "text": "What else was happening in the world? Pick a year.",
    "years": list(range(1560, 1660, 10)),
    "places": ["India", "Europe", "The Americas", "East Asia", "Middle East and Africa", "Science"],
    "entries": {
        1600: [
            {"place": "India", "text": "Emperor Akbar rules from Agra. His builders make domes, roads and gardens."},
            {"place": "Europe", "text": "In London, a new round theatre called the Globe puts on plays."},
            {"place": "Science", "text": "In England, William Gilbert shows that the Earth works like a giant magnet."},
        ],
    },
    "empty": "Nothing in our book for this year yet. Try another year.",
}

CHILD = {"name": "Mia", "shells": 12, "badges": 5, "badgesTotal": 60}
