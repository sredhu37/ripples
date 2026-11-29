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
- **Data** (`content/lessons.json`, `groups[]`): for each lesson its `slug`, `title`, `place`, a draft `summary`, and the stone centre on both maps (`map`, `mapPortrait`); label pills (top-left corner) for both maps; and the background asset paths.
- **Adding a group**: copy `source/world_markets.py` to `source/world_<id>.py`, draw its places, register it in `source/worlds.py`, rerun the build.

### Group 1: Money and Work

Where Otto's journey begins and where the app opens. The trail follows a child's first steps with money: earn it, keep it, make more, borrow it, share it, and watch its value move.

| Place | Lessons | Why |
|---|---|---|
| Otto's Den (spring pond) | 1 What is money? | Otto's home, where the river and the journey start; the same den as on the original map. |
| Berry Fields | 2 Work and pay | A first job a child understands: pick berries, get paid. |
| Savings Tree (a jar of shells in the hollow) | 3 Savings | Squirrel away shells for later. |
| Lemonade Stand and lemon cart | 4 Starting a business, 5 Assets and equity | The classic first business; the stand and cart are things you own. |
| River Bank | 6 Loans, 7 Banks, 8 Interest | A bank on the river bank. |
| Town Square: Town Hall, Bakery (price board), Mint | 9 Taxes, 10 Prices and inflation, 11 Why not print money? | Shared money, rising bread prices, and where coins are made. |
| River Lock | 12 Interest rates up and down | The water level rises and falls, like rates. |

### Group 2: Business

The makers' quarter between Otto's home village and the market town. The trail follows one small business growing up.

| Place | Lessons | Why |
|---|---|---|
| Toy Workshop (toy boats in the window, a sales table) | 1 Costs and profit, 2 Making sales | Make something, count what it cost, sell it. |
| Shop Lane: sweet kiosk and bike shop | 3 Small and big prices | Many small sales next to a few big ones. |
| Ice Cream Bend: two carts on opposite banks | 4 Market share, 5 Friendly competition | Two rivals sharing one crowd. |
| Kite Hill (notice board, kites) | 6 Spreading the word | Posters and kites carry the news. |
| Builder's Yard (half-built house, helpers board) | 7 Hiring and risk | More helpers build faster, but must be paid either way. |
| Boatworks with a one-otter stall beside it | 8 Big and small business | Big and tiny side by side. |

### Group 3: Markets

A busy market town downstream of the farms. The trail follows how goods and money move, from the field to the shop:

| Place | Lessons | Why |
|---|---|---|
| Orchard Farms (barn, wheat, logs, apple trees) | 1 Supply and demand, 2 Raw commodities | Where goods start: apples, grain and wood. |
| Shell Vault | 3 Gold and safe harbors | The strong, safe place to keep treasure. |
| Exchange Bridge (with a money-swap booth) | 4 Currencies, 5 Exchange rates | Two banks of the river with different coins meet in the middle. |
| Trading Hall and boatyard | 6 Shares, 7 Bonds, 8 Stocks vs bonds | Own a piece of the boatyard, or lend shells to the Trading Hall. |
| Windmill Farm | 9 Contracts and risk hedging | The miller and the farmer agree on a price before the harvest. |
| Giving Garden (fountain, heart-lantern tree) | 10 Giving back forever | A shared gift the whole town enjoys. |
| Market Street (apple stall, bakery, wheelwright, tailor) | 11 Prices and Scarcity, 12 Salaries and Assets | Lesson 11's apple stall from the Lesson screen; workshops where otters earn shells. |

Lesson summaries for this group are draft copy for the stone card; replace them with the authors' text.

### Group 4: Governments

The old hill country where towns decide how to run themselves. Kept neutral on purpose: every way of running a place gets a building of the same size, palette and care (lit windows, flowers, plain one-colour pennants, never real flags), and paired ideas stand side by side as equals.

| Place | Lessons | Why |
|---|---|---|
| Meeting Tree (a ring of stools under a big tree) | 1 Why Government? | Neighbours gathering to agree on shared rules. |
| Voting Square: voting tent with ballot box, round assembly pavilion | 2 How Leaders are Chosen, 3 Democracy | Choosing together. |
| Twin Hills: a castle and a tall tower, the same size | 4 Monarchy, 5 Dictatorship | Two ways to lead, shown as equals. |
| Garden Valley: one shared field beside family garden plots | 6 Capitalism, 7 Communism | Two ways to own and share, side by side. |
| Three Houses: council, mayor's hall and court, joined by a triangle path | 8 The Power Triangle | Make the rules, carry them out, check them. |
| Central Bank on an island in a river pool, a rescue boat nearby | 9 Central Banks, 10 Bank bailouts | The bank in the middle; bailing out a leaky boat. |
| Counting House (abacus sign, stack of ledgers) | 11 Deficits and national debt | Keeping count of what is spent and owed. |
| Lookout Hill | 12 GDP | See everything the land makes. |

### Group 5: History

The river runs past places that remember the past, from the Mughal gardens to today. Calm by design: no battles, soldiers or weapons. Hard times are quiet places to remember, and the trail then crosses a rebuilt bridge. Real places are suggested by architecture and things, never by flags, logos or people.

| Place | Lessons | Why |
|---|---|---|
| Garden Palace (domed pavilion, four-part water garden) | 1 The Mughals | Gardens and domes of the Mughal era. |
| Spice Port (tall ship, baskets of spices) | 2 The Spice Trade | Ships sailing far for spices. |
| Old Station (station clock, little steam train) | 3 The British in India | The railway era, shown through the trains. |
| Weavers' Village (spinning wheels, cloth drying) | 4 The Independence Movement | The spinning wheel as a peaceful symbol of self-reliance. |
| Poppy Field with a stone memorial | 5 World War 1 | Remembering, quietly. |
| Peace Garden (promise wall, lanterns, doves) beside an old broken bridge overgrown with flowers | 6 World War 2 and Human Rights | A hard time remembered, and a promise of rights for everyone. |
| New Bridge, with a crane on phone | 7 Rebuilding Europe | Mending what was broken. |
| Museum (hourglass over the door) | 8 Why History Matters | Where the whole trail is remembered. |

### Group 6: Technology

The last stretch of the river, from the first machines to AI, ending at the sea. Friendly and hopeful: machines are smiling helpers, ideas glow, and old workshops sit beside new ones.

| Place | Lessons | Why |
|---|---|---|
| Steam Mill (water wheel, engine house with a puffing chimney) | 1 Tools to Steam | From water power to steam. |
| Toy Factory (conveyor of identical toy boats) | 2 Mass Production | Many of the same thing, quickly. |
| Computer House (a big friendly old computer) | 3 Computers | Machines that follow instructions fast. |
| Signal Hill (radio tower, houses linked by message dots) | 4 The Internet | Everyone connected. |
| Robot Farm (round helper robots watering and picking) | 5 Robots and Automation | Machines as helpers. |
| Idea Lab (glass dome with a glowing light bulb) | 6 Artificial Intelligence | Computers that learn. |
| Workshop Row (an old wheelwright beside repair, design and app workshops) | 7 Changing Jobs | Old jobs change, new ones appear. |
| Lighthouse Point (easel, music, lighthouse where the river meets the sea) | 8 The Human Edge | Imagination and care: the light people bring. Echoes the harbor on the original map. |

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
