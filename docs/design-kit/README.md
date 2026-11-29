# Ripples design kit

Responsive web app for 8-year-olds about money, markets, trade and history, guided by Otto the river otter.

Live design canvas: https://claude.ai/artifact/CiHmCq7yVmQ75zaDTa5SDS (pages: Phone, Tablet, Desktop, Otto, Group maps)

## What is in here

| Folder | Contents |
|---|---|
| `screens/` | PNG renders (@2x) of every screen and state, one subfolder per breakpoint. Start here. |
| `prototype/` | Clickable offline prototype. Open `prototype/index.html`; "Open the layout for this screen size" picks the breakpoint from the window width. |
| `design/` | Source of all artboards (`.dc.html`) and the canvas layout. Source of truth for layout, copy and states. |
| `assets/otto/` | Otto in 5 poses plus avatar, as SVG and PNG (1024 px, transparent). |
| `assets/icons/` | UI icons (SVG). Stroke icons use `currentColor`; illustrated ones (shell, apple, otter-buyer, storm, logo) carry their own colors. |
| `assets/illustrations/` | River map backgrounds as SVG and PNG: the original map (landscape and phone) and one pair per lesson group (`map-<group>.svg`, `map-<group>-portrait.svg`). Stones, labels and Otto are UI layered on top. |
| `tokens/` | Colors, type, radii, shadows, sizes, breakpoints as `tokens.json` and CSS variables in `tokens.css`. |
| `content/` | `lessons.json` (the original 8 stones, plus `groups`: every group's lessons with stone and label positions on both maps) and `lesson-04.json` (full script for the built lesson). |
| `fonts/` | Fredoka and Nunito, Latin subset, variable weight (SIL Open Font License, from Google Fonts). |
| `source/` | Python scripts that generate everything above. See "Rebuilding". |

## Breakpoints

Pick the layout by viewport width. Reference sizes are the artboard sizes; between references, layouts stretch (cards, grids) while the map scales as one picture.

| Breakpoint | Width | Reference | Artboards |
|---|---|---|---|
| Phone | < 600 | 390 x 844 | `MapPhone`, `LessonPhone`, `CelebrationPhone` |
| Tablet portrait | 600 to 1023 | 834 x 1194 | `MapTabletPortrait`, `LessonTabletPortrait`, `CelebrationTabletPortrait` |
| Tablet landscape | 1024 to 1279 | 1194 x 834 | `Main`, `Lesson`, `Celebration` (the original reference design) |
| Desktop | 1280 and up | 1440 x 900 | `MapDesktop`, `LessonDesktop`, `CelebrationDesktop` |

### How each screen adapts

**Map**

- The map is a fixed coordinate picture (the "stage") with stones and labels placed in its coordinates (`content/lessons.json`). Scale the whole stage with `transform: scale()` to fit; never move stones independently.
- Phone: a separate portrait map (390 x 1500) that scrolls vertically, trail running top to bottom from Otto's Den to the Harbor. Stones 56 px (current 68). Top bar collapses to logo mark, "3 of 8" progress, shell count and an icon-only Grown-ups button. The selected-stone card becomes a bottom sheet. On open, scroll so the current stone sits above the sheet.
- Tablet portrait: landscape stage scaled to the full width (0.7), top bar above it, Otto with his teaser and a large stone card below.
- Tablet landscape: stage at 1:1, top bar, Otto and card float over the map.
- Desktop: stage scaled to 0.84 inside a rounded frame on the left; Otto, teaser and stone card in a side column on the right.
- Scaled stages use 21 px landmark labels (18 px at 1:1) so labels stay readable. Stones must never render smaller than 44 px.

**Lesson**

- Phone: compact header (icon-only back and Read to me), full-width step bar, small Otto beside his bubble, compact story diagram (22 px icons). Answers are three square tiles pinned to the bottom with Next under them; the story area scrolls if needed.
- Tablet portrait: Otto and bubble in a row, story diagram fills the middle, three answers in a row, full-width Next.
- Tablet landscape and desktop: Otto column on the left, diagram on the right, answers and Next in one row. Desktop adds side margins and slightly larger diagram icons.

**Lesson complete**

- Phone: everything stacks; reward and unlocked stone side by side; buttons stacked full width with Back to the trail first.
- Tablet portrait: stacked and centered; takeaway card full width, reward and unlocked stone side by side.
- Tablet landscape and desktop: takeaway, Otto and rewards in three columns.

## Behavior (all breakpoints)

### Map

- Stone states:
  - **done**: `sun` fill, check icon, `sunShadow` drop.
  - **current**: `accent` fill, white number, two pulsing ripple rings (2.4 s loop, second ring delayed 1.2 s).
  - **locked**: `stoneLocked` fill, lock icon.
  - **selected** (any state): adds a 6 px surface ring and a 4 px ink ring outside it.
- Stone shape: `border-radius: 48% 52% 46% 54% / 55% 48% 52% 45%` (pebble). Shadows are hard offsets without blur, for a tactile "press me" feel.
- Tapping a stone selects it and updates the card: current shows **Let's go!**; done shows "Finished" and **Play again**; locked explains which lesson opens it. Default selection is the current stone.
- Grown-ups opens a parent gate (not designed yet).

### Lesson

- Otto's line and pose follow the answer state: no answer, **point** pose and intro line; right answer, **cheer** and the explanation; wrong answer, **encourage** and a hint specific to that wrong choice.
- Wrong pick: coral border and tint plus "Not quite, try again" ("Try again" on phone). The child can pick again.
- Right pick: teal border and tint plus "Yes, that is right!" ("Right!" on phone); other choices fade to 50%; Next turns accent and leads to Lesson complete; step 2 turns done.
- Next is disabled until the right answer. **Read to me** reads Otto's current line aloud.
- All lines and feedback are in `content/lesson-04.json`.

### Lesson complete

- Ripple rings and drifting confetti (3 s loop). **Play again** returns to the lesson; **Back to the trail** returns to the map, where stone 4 should now be done and stone 5 current.

### Otto

See `screens/otto-character-sheet.png`: poses and when to use them, colors, rules. Always wears the neckerchief (it follows the accent color); never sad or angry; use the avatar below 64 px.

## Group maps

The app has 60 lessons in 6 groups; each group has its own river map, and together they form one world, read in order: Otto's home village (1 Money and Work), the makers' quarter (2 Business), the market town (3 Markets), the old hill country (4 Governments), the places that remember (5 History), and the inventors' coast where the river meets the sea (6 Technology). Renders are in `screens/maps/`, artboards on the canvas page "Group maps".

- **One river, one world.** Every group map is a stretch of the same river: it enters on the left (top on phone) and leaves on the right (bottom on phone), so the maps join end to end. Group 1 is the exception at the start: the river rises in the spring beside Otto's Den; Group 6 is the end, where it flows into the sea at Lighthouse Point. All maps share the ground, water, tree, house and roof colors of the original map.
- **Stones** follow the river in lesson order. Landscape stones are at least 140 px apart; phone stones at least 170 px apart.
- **Two sizes per group**: landscape 1194 x 834 (scale it like the original map) and phone 390 wide, as tall as the trail needs, scrolling vertically.
- **Overlays** (`groups[].map.overlayZones`): on landscape, stones and labels stay out of the top bar, the stone card (bottom left) and Otto's spot (right middle, Otto plus bubble as on Main). On phone, Otto stands on the top edge of the stone sheet with a short bubble, so he never needs a spot on the map; on open, scroll so the current stone sits `scrollCurrentStoneToScreenY` (300 px) from the top of the screen.
- **Data** (`content/lessons.json`, `groups[]`): for each lesson its `slug`, `title`, `place`, `summary` (stone card text), and the stone centre on both maps (`map`, `mapPortrait`); label pills (top-left corner) for both maps; and the background asset paths.
- **Adding a group**: copy `source/world_markets.py` to `source/world_<id>.py`, draw its places, register it in `source/worlds.py`, rerun the build.

### Group 1: Money and Work

Where Otto's journey begins and where the app opens. The trail follows a child's first steps with money: earn it, keep it, make more, borrow it, share it, and watch its value move.

| Place | Lessons | What is drawn |
|---|---|---|
| Swap Stall | 1 What is money? | A basket of fish and a basket of bread with a swap arrow between them, coins in the middle. Otto's Den and the spring pond sit just upstream. |
| Craft Lane | 2 Work and pay | Bea's bakery, Sam's shop with a boot sign, and an upturned boat being fixed, each with its coins. |
| Pip's Cottage | 3 Savings | A piggy bank and a rainy-day jar in the window, the red bike outside. |
| Ice Cream Cart | 4 Starting a business, 5 Assets and equity | Finn's cart with Mira's waffle press, and a small rain cloud for the days nobody buys. |
| River Bank | 6 Loans, 7 Banks, 8 Interest | The bank on the river bank, where coins are kept and lent. |
| Town Square | 9 Taxes, 10 Prices and inflation, 11 Why not print money? | The town chest beside the mended harbour road, an ice cream price board (1 coin, then more), and the Mint. |
| Big Dial | 12 Interest rates up and down | The town bank's thermostat dial, from cool blue to hot red. |

### Group 2: Business

The makers' quarter between Otto's home village and the market town. The trail follows Bea, Finn, Sam and their neighbours running small businesses.

| Place | Lessons | What is drawn |
|---|---|---|
| Bea's Bakery | 1 Costs and profit | Bea's bakery with flour sacks by the door and the day's coins split into costs and profit. |
| Fish Market | 2 Making sales | Finn's fish table at the harbour market, waiting for buyers. |
| Shop Lane | 3 Small and big prices | A sweet roll stall with many cheap rolls beside Sam's shop with one pricey pair of boots. |
| Apple Stands | 4 Market share | Finn's and Clara's apple stands side by side, sharing the same buyers. |
| Two Bakeries | 5 Friendly competition | Bea's bakery and Luca's new bakery facing each other across the street. |
| Big Sign | 6 Spreading the word | Sam's big billboard of dry boots under a rain cloud at the harbour crossroads, paint pots below. |
| Busy Bakery | 7 Hiring and risk | Bea's bakery with bread stacked outside and a helper-wanted board with an apron: time to hire Leo. |
| Boot Factory | 8 Big and small business | A big boot factory across the bay, with Sam's one-otter boot stall beside it. |

### Group 3: Markets

A busy market town downstream of the farms. The trail follows how goods and money move, from the field to the shop.

| Place | Lessons | What is drawn |
|---|---|---|
| Town Pier | 1 Supply and demand | Finn's six fish on a table at the pier, with price tags. |
| Grain Silo | 2 Raw commodities | The town silo with a wheat cart and a weather vane. |
| Shell Vault | 3 Gold and safe harbors | The vault with a gold bar inside. |
| Exchange Bridge | 4 Currencies, 5 Exchange rates | A bridge between two banks with a money-swap booth and scales. |
| Cider Mill | 6 Shares and dividends | Maya's cider mill with an apple press, barrels and apples. |
| Harbour Wall | 7 Bonds and debt | A harbour wall being built from stone blocks, with Sam's loan written on a scroll. |
| Coral's Ship | 8 Stocks vs bonds | Captain Coral's ship on the river. |
| Windmill Farm | 9 Contracts and risk hedging | The windmill and the wheat field, where the autumn price is agreed in spring. |
| Swim and Read | 10 Giving back forever | A library kiosk and a swimming pond with lane ropes, paid for by Captain Coral's fund. |
| Market Street | 11 Prices and Scarcity | The apple stall from the Lesson screen, under bunting. |
| Engine Shop | 12 Salaries and Assets | A jet engine on its stand beside piles of boxes: a rare skill next to a common one. |

### Group 4: Governments

The old hill country where towns decide how to run themselves. Kept neutral on purpose: every way of running a place gets a building of the same size, palette and care (lit windows, flowers, plain one-colour pennants, never real flags), and paired ideas stand side by side as equals.

| Place | Lessons | What is drawn |
|---|---|---|
| Village Well | 1 Why Government? | A shared well with a broken rope and a bucket on its side that nobody fixes. |
| Voting Square | 2 How Leaders are Chosen, 3 Democracy | A voting tent with a locked ballot box, and the pavilion the town voted on. |
| Castle Island | 4 Monarchy | A castle on a ring island. |
| Far Harbor | 5 Dictatorship | A tall tower on its own island, with a slow-dripping pipe nobody may mention. Same size and care as the castle. |
| Market Square | 6 Capitalism | Bea's bakery and Leo's new one facing each other across the square. |
| High Valley | 7 Communism | A planning desk sharing out coats and shoes equally. |
| Three Houses | 8 The Power Triangle | Pip's house, Bea's bakery and the town hall joined by a three-cornered path. |
| Central Bank | 9 Central Banks, 10 Bank bailouts | The bank of banks on an island in a river pool, with a row of dominoes stopped by a post. |
| Tax Pot | 11 Deficits and national debt | A pot of coins beside a wish board: school, road, park and harbour wall. |
| Tally Hill | 12 GDP | A tally board counting the year's fish, bread and shoes, with full crates below. |

### Group 5: History

The river runs past places that remember the past, from the Mughal gardens to today. Calm by design: no battles, soldiers or weapons. Hard times are quiet places to remember, and the trail then crosses a rebuilt bridge. Real places are suggested by architecture and things, never by flags, logos or people; Akbar and Gandhi appear only through places and objects.

| Place | Lessons | What is drawn |
|---|---|---|
| Garden Palace | 1 The Mughals | A domed palace and a four-part water garden. |
| Spice Port | 2 The Spice Trade | A tall ship, spice baskets and a camel with a sack. |
| Old Station | 3 The British in India | The station clock and a little steam train. |
| Salt Road | 4 The Independence Movement | A footpath to salt pans by the sea, with a spinning wheel. |
| Peace Table | 5 World War 1 | One round open table with empty chairs, lamps and a dove. |
| Peace Garden | 6 World War 2 and Human Rights | A promise wall, lanterns and doves beside an old broken bridge overgrown with flowers. |
| New Bridge | 7 Rebuilding Europe | A rebuilt bridge, with a crane on phone. |
| Museum | 8 Why History Matters | A museum with an hourglass over the door. |

### Group 6: Technology

The last stretch of the river, from the first machines to AI, ending at the sea. Friendly and hopeful: machines are smiling helpers, ideas glow, and old workshops sit beside new ones.

| Place | Lessons | What is drawn |
|---|---|---|
| Steam Mill | 1 Tools to Steam | An ox pulling a plow beside the water wheel and puffing engine house. |
| Bike Factory | 2 Mass Production | A production line carrying identical bikes and clocks out of the door. |
| Computer House | 3 Computers | A big friendly computer next to an abacus. |
| Cable Hill | 4 The Internet | A post cart with tape reels, and houses linked by cables on poles. |
| Robot Workshop | 5 Robots and Automation | Robot arms building a bike behind a light curtain. |
| Idea Lab | 6 Artificial Intelligence | A glass dome with a glowing bulb and a screen sorting apples from pears. |
| Lamp Street | 7 Changing Jobs | Old street lamps with the lamplighter's ladder beside new shops. |
| Lighthouse Point | 8 The Human Edge | An easel, music and the lighthouse where the river meets the sea. |

## Implementation notes

- **Prototype runtime**: `prototype/dc-mini.js` is a tiny interpreter so the design files run as-is. Review only; build the real app in your own framework from the screens, tokens and content files.
- **Touch targets**: at least 48 px on phone, 56 px elsewhere (hard minimum 44 px).
- **Contrast**: all text meets WCAG AA (4.5:1). White on `accent` is 4.6:1; do not lighten the accent.
- **Motion**: respect `prefers-reduced-motion` (stone pulse and confetti stop).
- **Audio**: every Otto line needs a recorded voice clip for Read to me.
- **Color is never the only signal**: right and wrong answers also differ in text.
- **Phone safe areas**: keep the bottom sheet and answer bar above the home indicator (`env(safe-area-inset-bottom)`); the designs do not draw device status bars.
- **Accent**: `#C24E2E` (coral) is the default; teal `#1F6B7A` and purple `#6E4AA8` are alternatives.

## Placeholders to decide

- Lesson titles 1 to 3 and 5 to 8, their summaries, and the 5-step structure of a lesson (only step 2 of lesson 4 is designed).
- Shell rewards (+3 per lesson) and the starting balance (12).
- The Grown-ups area, sign-in and settings are not designed.

## Rebuilding

Requires Python 3, Playwright for Python with Chromium, and `rsvg-convert`. From the kit folder:

```
python3 source/screens.py   # regenerate design/*.dc.html (screens.py: tablet landscape, responsive.py: other breakpoints, worlds.py: group maps)
python3 source/export.py    # rebuild prototype, assets, renders and zip into dist/
```

Otto, icons and the original maps are drawn in `source/parts.py`; group map scenery in `source/scenery.py` and `source/world_<group>.py`; shared screen pieces live in `source/components.py`. Change them there and rebuild so every breakpoint and asset stays in sync.
