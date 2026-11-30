# Ripples design kit

Responsive web app for 8-year-olds about money, markets, trade and history, guided by Otto the river otter.

Live design canvas: https://claude.ai/artifact/CiHmCq7yVmQ75zaDTa5SDS (pages: Phone, Tablet, Desktop, Otto, Group maps)

## What is in here

| Folder | Contents |
|---|---|
| `screens/` | PNG renders (@2x) of every screen and state, one subfolder per breakpoint, numbered `01` to `34`. Start here. |
| `prototype/` | Clickable offline prototype. Open `prototype/index.html`; "Open the layout for this screen size" picks the breakpoint from the window width. |
| `design/` | Source of all artboards (`.dc.html`) and the canvas layout. Source of truth for layout, copy and states. |
| `assets/otto/` | Otto in 5 poses plus avatar, as SVG and PNG (1024 px, transparent). |
| `assets/icons/` | UI icons (SVG). Stroke icons use `currentColor`; illustrated ones (shell, apple, otter-buyer, storm, logo) carry their own colors. |
| `assets/illustrations/` | River map backgrounds as SVG and PNG: the original map (landscape and phone) and one pair per lesson group (`map-<group>.svg`, `map-<group>-portrait.svg`). Stones, labels and Otto are UI layered on top. |
| `tokens/` | Colors, group colors, type, radii, shadows, sizes, motion and breakpoints as `tokens.json` and CSS variables in `tokens.css`. |
| `content/` | `lessons.json` (the original 8 stones, plus `groups`: every group's lessons with stone and label positions on both maps), `lesson-markets-11.json` (the full 5-step sample lesson: story beats, toy, 3 questions, in real life, Ask Dad, completion, parent facts with sources, and a Meanwhile example) and `lesson-04.json` (the first single-question script, kept for reference). |
| `fonts/` | Fredoka and Nunito, Latin and Latin Extended subsets (Polish ą ę ł ś ż ź ć ń), variable weight (SIL Open Font License, from Google Fonts). |
| `source/` | Python scripts that generate everything above. See "Rebuilding". |

## Breakpoints

Pick the layout by viewport width. Reference sizes are the artboard sizes; between references, layouts stretch (cards, grids) while maps and the story picture scale as one picture.

| Breakpoint | Width | Reference | Artboard suffix |
|---|---|---|---|
| Phone | < 600 | 390 x 844 | `Phone` (for example `StoryPhone`) |
| Tablet portrait | 600 to 1023 | 834 x 1194 | `TabletPortrait` |
| Tablet landscape | 1024 to 1279 | 1194 x 834 | none (`Story`; the landscape map is `Main`) |
| Desktop | 1280 and up | 1440 x 900 | `Desktop` |

Every screen exists at all four breakpoints:

| Screen | Artboards (landscape name) | Render |
|---|---|---|
| Map | `Main`; done stone selected | 01, 02, 07 |
| Map with Settings / My badges / My badges before the first badge | `MapSettings`, `MapBadges`, `MapBadgesEmpty` | 08 to 10 |
| 1 Story, early and late beat | `Story`, `StoryLate` | 11, 12 |
| 2 Toy, not tried and tried | `Toy`, `ToyTried` | 13, 14 |
| 3 Questions 1 and 2 (choice) | `Lesson` | 03 to 05, 15 |
| 3 Question 3 (toy question): waiting, hint, right | `Question3`, `Question3Hint`, `Question3Right` | 16 to 18 |
| 4 In real life | `RealLife` | 19 |
| 4 Meanwhile (History lessons only), with and without entries | `Meanwhile`, `MeanwhileEmpty` | 20, 21 |
| 5 Ask Dad | `AskDad` | 22 |
| Settings in a lesson | `LessonSettings` | 23 |
| Lesson complete: first time 2 of 3, replay raised 2 to 3, replay without a new best, last stone of a map | `Celebration`, `CelebrationBest`, `CelebrationAgain`, `CelebrationMapEnd` | 06, 24 to 26 |
| Parents: lesson facts | `ParentFacts` | 27 |
| Profiles: first kid (empty, filled, could not save), picker with one and three kids, family settings add and edit a kid | `FirstKid`, `FirstKidFilled`, `FirstKidError`, `Picker1`, `Picker3`, `ProfileAdd`, `ProfileEdit` | 28 to 34 |

### How each screen adapts

**Map**

- The map is a fixed coordinate picture (the "stage") with stones and labels placed in its coordinates (`content/lessons.json`). Scale the whole stage with `transform: scale()` to fit; never move stones independently.
- Header, left to right: logo, shell pill, Timeline, My badges (medal), Settings (gear), and the child's avatar and name at the far right. On phone the logo shrinks to its mark, the shell pill to the number, the icons to 44 px, and a long name truncates.
- Phone: a separate portrait map (390 x 1500) that scrolls vertically. Stones 56 px (current 68). The selected-stone card is a bottom sheet with 34 px under its button for the home indicator.
- Tablet portrait: landscape stage scaled to the full width (0.7), header above it, Otto with his teaser and a large stone card below.
- Tablet landscape: stage at 1:1; header, Otto and card float over the map.
- Desktop: stage scaled to 0.84 inside a rounded frame on the left; Otto, teaser and stone card in a side column on the right.
- Scaled stages use 21 px landmark labels (18 px at 1:1). Stones never render smaller than 44 px.

**Lesson (every step)**

- One frame for all steps: header (Map, lesson title with its place and stone number, Read to me, gear), the step bar under it, Otto with his line, one card, and the bottom actions.
- Tablet landscape and desktop: Otto column on the left (bubble above Otto), the card on the right, actions bottom right.
- Tablet portrait and phone: Otto and his bubble in a row above the card, actions full width at the bottom. Phone: icon-only Map and Read to me, kicker shortened to "Place · Stone n", step bar as five thin bars with "Step n of 5 · Name" under them, 34 px kept free under the actions for the home indicator.

**Lesson complete**

- Phone: everything stacks: Otto, reward card, unlocked card, what you learned, then Back to the trail and Play again full width.
- Tablet portrait: stacked and centered.
- Tablet landscape and desktop: what you learned, Otto and the two reward cards in three columns.

## Behavior (all breakpoints)

### Map

- Stone states:
  - **done**: `sun` fill, check icon, `sunShadow` drop.
  - **current**: `accent` fill, white number, two pulsing ripple rings (2.4 s loop, second ring delayed 1.2 s).
  - **locked**: `stoneLocked` fill, lock icon.
  - **selected** (any state): adds a 6 px surface ring and a 4 px ink ring outside it.
- Stone shape: `border-radius: 48% 52% 46% 54% / 55% 48% 52% 45%` (pebble). Shadows are hard offsets without blur, for a tactile "press me" feel.
- Tapping a stone selects it and updates the card: current shows **Let's go!** (opens Story); done shows "Your best" with 3 shell slots (filled up to the best score, dashed outline for the rest) and **Play again**; locked explains which lesson opens it.
- **My badges** opens the badge sheet; **Settings** opens the settings sheet with Language, Sound and Parents. Timeline has no design yet.

### Sheets

- Same shape everywhere: a bottom sheet on phones (grabber, up to 88 % of the height, scrolls inside), a centred panel on tablets and desktop, over a 48 % ink scrim. Tapping the scrim or **Done** closes it.
- **Settings**: Language is a three-way switch (EN English, DE Deutsch, PL Polski); the chosen one is filled teal with a tick. Sound is a switch with the words On or Off and a speaker icon. On the map the third row is **Parents** (lock icon, opens the Parents area behind a parent gate); in a lesson it is **Start over**, which goes back to step 1.
- **My badges**: the count ("5 of 60") and every map's badges in lesson order. Earned badges are round, in the group's color with the group's symbol and a ribbon; not yet earned ones are dashed outlines showing the stone number. Empty state: one dashed badge gently rocking and "Your first badge is waiting".

### Lesson flow

- Five steps in the step bar: Story, Toy, Questions, In real life, Ask Dad. Done steps: sun fill with a tick; current: accent fill, white text; to come: pale. Lesson complete follows step 5 and is outside the bar.
- **1 Story**: 5 to 8 beats. Each Next shows Otto's next line and adds the next part of the picture (stall, apples, otters, price tag, storm, apples gone, price unknown). New parts pop in (0.45 s rise and scale); the storm rains gently. Beat dots under the picture show "n of N". Back steps back a beat; on beat 1 it is a dashed, disabled outline. Next on the last beat opens the Toy.
- **2 Toy**: free play, no score. Two steppers (Apples left, Otters who want one; 1 to 10) change the picture live; the price tag swings when the price changes and "One apple costs n" shows the price with n shells. Price rule: `min(10, ceil(2 * otters / apples))`. **Ready!** stays disabled with the hint "Try the toy first" until the child changes a stepper.
- **3 Questions**: exactly 3, shown as "Question n of 3" with three dots on the question card. Questions 1 and 2 are the choice screen. A right pick turns teal with "Yes, that is right!"; a wrong pick turns sun-yellow with a dashed border and "Not quite, try again", and Otto gives a hint for that choice. Next leads from question 1 to 2, and from 2 to the toy question.
- **Question 3 (toy question)**: the picture starts after the storm (3 apples, 10 otters, price hidden). Check stays disabled with "Change the picture first" until the child changes something. Check reveals the price: if it went down, the panel turns teal with a tick and "Yes! The price went down", Otto cheers, and Next appears; if not, the panel turns sun-yellow with a bulb and a hint, Otto encourages, and **Try again** resets the picture. No red, no cross, no word "wrong".
- **The badge and shells are saved the moment question 3 is answered right** ("Your badge is saved" appears next to Next), so a child who leaves before Lesson complete keeps them.
- **4 In real life**: one card with a picture, a title and a short paragraph. History lessons add the **Meanwhile** card after it: a year stepper with a timeline (years with stories are teal dots), six place chips (filled dot: a story this year; outline: none) and the stories for that year, or a dashed empty card with Otto thinking.
- **5 Ask Dad**: Otto asks the child to talk with a grown-up; the question is large and centred. **Finish** opens Lesson complete.
- **Read to me** reads Otto's current line aloud; the gear opens Settings on every step.

### Lesson complete

- Only celebrates; nothing is saved here. Reward card: the lesson's badge (spins in), "Badge earned!" (replays: "Badge earned again!"), 3 shell slots showing the best score after this run (filled shells pop in one by one), and a teal "+n" chip only when this run raised the best. "Your best: n of 3 shells" repeats it in words.
- The unlocked card shows the next lesson's stone. On the last stone of a map it says "New map unlocked" and shows the first stone of the next map with that map's name. After lesson 60 the card is left out.
- Ripple rings and drifting confetti (3 s loop). **Play again** returns to step 1; **Back to the trail** returns to the map.

### Parents: lesson facts

- Part of the Parents area, not a lesson step. Calmer than the child screens: lighter ground, hairline borders instead of hard shadows, no Otto, smaller type. Lists the claims behind the lesson with a source link each, "What we simplified for a child", and the Ask Dad question so the grown-up knows what is coming.

### Profiles (draft, waiting for approval)

Three screens, drawn in `source/profiles.py`, for review before any app code (issue #439).

- **Picking a picture**: a grid of the 11 round portraits (`assets/illustrations/people/`, happy expression), 4 per row on phone and tablet portrait, 6 per row on tablet landscape and desktop. No names are shown; each button is named "Picture n of 11" for screen readers. The stored value stays the character name (Finn, Bea, Sam, Pim, Moss, Pip, Clara, Luca, Leo, Maya, Mira), in that order. Otto is not a choice: he is the guide.
- **Selected**: the kit's selected ring (surface ring, 4 px ink ring) plus a teal tick badge, so the choice does not rely on colour. The first picture is preselected on the first-kid screen; a new kid in family settings gets the first picture no sibling uses. A larger copy of the chosen picture sits left of the nickname field and smiles wide.
- **Nickname**: label, field (20 characters, counter), hint "A real name is not needed." The button stays disabled until there is a nickname. A save that fails shows a sun-yellow dashed panel (bulb, no red) and Otto encourages.
- **First kid**: Otto, "Who is learning with Otto?", one card with the form. Tablet landscape and desktop put Otto and the title left and the card right.
- **Picker**: Otto, "Who is playing?", one tile per kid (picture and nickname), a dashed "Add a kid" tile with a lock badge (a grown-up helps) while fewer than 6 kids exist, a "Grown-ups" button with a lock, and the legal links.
- **Family settings** (Parents area, calmer style like Parents: lesson facts): kid list with "2 of 6", then the same form with hairline borders and no Otto. Edit adds Save and a quiet "Delete Skye" link; the lesson list below the form is unchanged and not drawn.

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
- **Touch targets**: at least 48 px on phone, 56 px elsewhere (hard minimum 44 px, used only in the phone map header).
- **Icon-only buttons** (Map on phone, Read to me on phone, gear, Timeline, My badges, steppers) carry a spoken name (`aria-label`) and show a 4 px teal focus ring with 3 px offset on keyboard focus.
- **Contrast**: all text meets WCAG AA (4.5:1). White on `accent` is 4.6:1; do not lighten the accent.
- **Color is never the only signal**: right and wrong also differ in words, icon (tick or bulb) and border (solid or dashed); done, current and to-come steps differ in tick, fill and text; earned badges differ in shape (ribbon, symbol) from the dashed not-yet badges.
- **Motion**: respect `prefers-reduced-motion`: every animation and transition stops (`tokens.json` lists them).
- **Room for German and Polish**: German runs about 30 % longer. Buttons, pills and step names size to their text; titles and labels wrap instead of truncating (only the phone kicker and the child's name truncate). Ship the Latin Extended font files for Polish.
- **Audio**: every Otto line needs a recorded voice clip for Read to me.
- **Phone safe areas**: bottom actions and sheets keep 34 px (`env(safe-area-inset-bottom)`) above the home indicator; the designs do not draw device status bars.
- **Accent**: `#C24E2E` (coral) is the default; teal `#1F6B7A` and purple `#6E4AA8` are alternatives.

## Placeholders to decide

- Lesson copy beyond the sample lesson (Markets 11) and the copy for the original 8-stone map.
- How a run's score (0 to 3 shells) is counted, and the starting balance (12).
- The Timeline button, the parent gate and the rest of the Parents area are not designed.
- Meanwhile stories exist for 1600 only; the other years show the empty state.

## Rebuilding

Requires Python 3, Playwright for Python with Chromium, and `rsvg-convert`. From the kit folder:

```
python3 source/screens.py   # regenerate design/*.dc.html and canvas.json
python3 source/export.py    # rebuild prototype, assets, renders and zip into dist/
```

Where things live in `source/`:

- `parts.py`: Otto, icons, palette and the original maps.
- `components.py`: map stones, labels, stone card and the before/after story diagram.
- `ui.py`: breakpoints, buttons, lesson header and step bar, map header, badges, the child's avatar and both sheets.
- `scene.py`: the apple stall picture used by Story, Toy and Question 3.
- `flow.py` (Story, Toy, Questions) and `flow_more.py` (In real life, Meanwhile, Ask Dad, Lesson complete, Parents).
- `maps.py`: the original map at four breakpoints; `world_screens.py`, `worlds.py`, `world_<group>.py`, `scenery.py` and `scenery_story.py`: the group maps.
- `lesson_content.py`: the sample lesson copy, also written to `content/lesson-markets-11.json`.
- `screens.py`: page wrapper, Otto sheet and the canvas layout.

Change a piece there and rebuild so every breakpoint and asset stays in sync.
