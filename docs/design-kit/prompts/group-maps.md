# Claude Design prompts: one river map per group

How to use:

1. Open the Ripples project in Claude: https://claude.ai/artifact/CiHmCq7yVmQ75zaDTa5SDS
2. Paste **Prompt 0** once. It sets the rules for all maps.
3. Paste one group prompt at a time. Check both renders, ask for fixes, say OK, then paste the next group.
4. When all 6 maps are done, export the project as a .zip the same way as before and put it in `~/sunny/ripples/`. Only the map files get merged into `docs/design-kit/`, so nothing else in the kit is overwritten.

Start with **Group 3**: the pilot lesson (prices, apple stall) lives there.

---

## Prompt 0: rules for every map

```
We are turning this Ripples design into the real app. The app has 60 lessons in 6 groups, and every group gets its own river map, drawn in exactly the same style as the current map (artboards Main and MapPhone). I will send one group at a time. These rules apply to every map.

STYLE
- Same look as map_illustration() and portrait_map_illustration() in source/parts.py: flat shapes, no outlines, no gradients, no textures, no glow. Soft ink shadows at 8 to 10% opacity under buildings and trees.
- Ground #F3EAD2, meadow patches #E4ECC6 and #E9EDCB, river #7CC6D3 with a #E6D3A3 bank, a #A3D9E2 centre line and the white dashed current, sea #3E93A6. Buildings use the colors already in parts.py and tokens/tokens.json. No new colors.
- Reuse _house, _tree, _stall, _wave and _tuft. Draw each new landmark as its own function in the same style and at the same level of detail as _town_hall and _market.
- No text inside the picture. Landmark names are label pills on top, like now.
- No emoji, no real flags, no real logos, no real people, no weapons, nothing scary.

LAYOUT
- Two stages per map: landscape 1194 x 834 (tablet landscape at 1:1; tablet portrait and desktop scale it) and portrait 390 x H for phones, where H is as tall as needed (about 130 px per stone) and the river runs top to bottom.
- One stone per lesson, on or right beside the river, in lesson order from upstream to the sea, so the trail reads as one path.
- Stone sizes as now: 64 px, current 84 px, selected adds a 10 px ring. At least 100 px between stone centres on landscape and 110 px on portrait, so a child's finger hits the right one.
- Keep these areas free on landscape: the top 96 px (top bar), a 470 x 300 box in the bottom-left corner (stone card), and a 230 x 260 spot beside every stone where Otto and his speech bubble stand when that stone is current.
- Labels never overlap stones, Otto spots or each other. Labels stay 18 px Fredoka at 1:1.

DELIVER FOR EACH MAP
- In source/parts.py: map_<groupid>() and portrait_map_<groupid>(), with stone and label positions for both stages.
- In content/lessons.json: add a "groups" list. Each group has id, title, mapSize, mapPortraitSize, landmarks, landmarksPortrait and lessons (id, title, place, map {x, y}, mapPortrait {x, y}). Use my lesson ids and titles exactly as written.
- Two new artboards, Map_<groupid> (1194 x 834) and Map_<groupid>_Phone (390 x 844, scrollable), using the same top bar, Otto, stone card and stone states as Main and MapPhone. Sample state: stones 1 to 3 done, stone 4 current, the rest locked.
- Do not change anything else in the project: Main, Lesson, Celebration, the Otto sheet, tokens and the existing 8-stone map stay as they are.

Show me both renders when a map is done and wait for my OK before the next group. Reply "Ready" now.
```

---

## Group 3: Markets (start here)

```
Map for group3, "Markets", 12 lessons. A lively trading town where the river meets the sea. The current Market Square and apple stall belong here: lesson 11 is the lesson already designed in the Lesson artboard (storm, apple stall).

LANDMARKS
1. Market Square: reuse _market() (plaza and three stalls).
2. Gold Hill: a small hill with a mine entrance, a wooden cart and a little pile of gold-colored rocks.
3. Harbor: reuse the harbor (pier, boats, lighthouse) and add a money-changer's booth with three coin piles in different colors.
4. Exchange House: a tall friendly building with a big board of up and down arrows on its front. No real logos or tickers.
5. Apple Orchard: rows of apple trees by the river, the apple stall from the lesson, and one tree bent by the storm.

STONES (in this order)
1. supplydemand: Supply and demand (Market Square)
2. commodities: Raw commodities (Market Square)
3. gold: Gold and safe harbors (Gold Hill)
4. currencies: Currencies (Harbor)
5. fx: Exchange rates (Harbor)
6. stocks: Shares and dividends (Exchange House)
7. bonds: Bonds and debt (Exchange House)
8. stocksvsbonds: Stocks vs bonds (Exchange House)
9. derivatives: Contracts and risk hedging (Exchange House)
10. philanthropy: Giving back forever (Apple Orchard: an orchard planted for the whole town)
11. supply_demand: Prices and Scarcity (Apple Orchard)
12. scarcity_prices: Salaries and Assets (Apple Orchard)

For the sample artboards, make stone 11 current and stones 1 to 10 done, so I can compare the map with the Lesson artboard.
```

---

## Group 1: Money and Work

```
Map for group1, "Money and Work", 12 lessons. The child starts the app here, so this is Otto's home village: small, warm and safe, with the river starting at Otto's Den.

LANDMARKS
1. Otto's Den: reuse the den from the current map, with a small vegetable patch.
2. Workshop Lane: three small workshops in a row, a carpenter's bench, a potter's wheel and a bakery oven with bread on a shelf.
3. Riverside Bank: a sturdy stone bank house with four columns and a big round vault door, right on the river bank.
4. Town Square: a town hall with a clock (reuse _town_hall), one market stall and a little mint with a coin press.

STONES (in this order)
1. money: What is money? (Otto's Den)
2. work: Work and pay (Otto's Den)
3. savings: Savings (Otto's Den)
4. business: Starting a business (Workshop Lane)
5. equity: Assets and equity (Workshop Lane)
6. loans: Loans (Riverside Bank)
7. banks: Banks (Riverside Bank)
8. interest: Interest (Riverside Bank)
9. taxes: Taxes (Town Square)
10. inflation: Prices and inflation (Town Square)
11. printing: Why not print money? (Town Square, by the mint)
12. rates: Interest rates up and down (Town Square)
```

---

## Group 2: Business

```
Map for group2, "Business", 8 lessons. A busy shopping street along the river, from one tiny stall to a big workshop.

LANDMARKS
1. Otto's Stall: one small stall with a striped awning and a price board. Otto's first shop.
2. Market Row: four stalls of different sizes side by side, each in a different awning color, selling similar goods.
3. Notice Board: a wooden town notice board with colorful posters (shapes only, no words) and a bell on a post.
4. The Mill: a big watermill workshop with a wheel turning in the river, many windows and a long workbench outside.

STONES (in this order)
1. profit: Costs and profit (Otto's Stall)
2. sales: Making sales (Otto's Stall)
3. ticketsize: Small and big prices (Market Row)
4. marketshare: Market share (Market Row)
5. competition: Friendly competition (Market Row)
6. marketing: Spreading the word (Notice Board)
7. hiring: Hiring and risk (The Mill)
8. scale: Big and small business (The Mill)
```

---

## Group 4: Governments

```
Map for group4, "Governments", 12 lessons. A river valley with different ways of running a town. Stay neutral: no landmark looks scary, evil or heroic. Every landmark is equally friendly, equally detailed and in equally warm colors.

LANDMARKS
1. Town Hall: reuse _town_hall() and add a ballot box on the steps and a small crowd of otter shapes in front.
2. Castle Hill: a storybook castle with round towers and a crown banner (no real coat of arms). Beside it, one tall tower with a closed gate for the lesson about one ruler with all the power: calm and plain, not dark.
3. Crossroads: the road forks into two small villages of the same size. Left: many different little shops. Right: one big shared barn and shared fields.
4. Central Bank: a calm stone building with a big clock and a balance scale symbol over the door.

STONES (in this order)
1. whygovernment: Why Government? (Town Hall)
2. elections: How Leaders are Chosen (Town Hall)
3. democracy: Democracy (Town Hall)
4. monarchy: Monarchy (Castle Hill)
5. dictatorship: Dictatorship (Castle Hill, by the tall tower)
6. capitalism: Capitalism (Crossroads, shops side)
7. communism: Communism (Crossroads, barn side)
8. powertriangle: The Power Triangle (Crossroads, at the fork)
9. centralbanks: Central Banks (Central Bank)
10. bailouts: Bank bailouts (Central Bank)
11. deficit: Deficits and national debt (Central Bank)
12. gdp: GDP (Central Bank)
```

---

## Group 5: History

```
Map for group5, "History", 8 lessons. A journey through time along one long river: old at the source, modern near the sea. Strict rules for this map: no battles, no soldiers, no weapons, no ruins with people in them, no real flags. Conflict appears only as a broken bridge and a calm memorial.

LANDMARKS
1. Palace Gardens: a garden in the style of Mughal India, a white domed pavilion, straight water channels, fountains and a small stone observatory. Inspired by the style, not a copy of a real monument.
2. Spice Harbor: a harbor with tall sailing ships, sacks of pepper, bundles of cinnamon, bales of cotton and a trading house with a warehouse.
3. Freedom Square: a village square by the sea with a spinning wheel, small white salt heaps on the shore and a line of otters walking together.
4. Memorial Hill: a quiet hill with a simple stone memorial, a field of red poppies, and a broken bridge across the river below.
5. New Town: the bridge rebuilt, new houses with wooden scaffolding, and a small museum with columns.

STONES (in this order)
1. mughals: The Mughals (Palace Gardens)
2. spicetrade: The Spice Trade (Spice Harbor)
3. britishinindia: The British in India (Spice Harbor)
4. independence: The Independence Movement (Freedom Square)
5. ww1: World War 1 (Memorial Hill)
6. ww2: World War 2 and Human Rights (Memorial Hill)
7. rebuilding: Rebuilding Europe (New Town, by the new bridge)
8. whyhistory: Why History Matters (New Town, by the museum)
```

---

## Group 6: Technology

```
Map for group6, "Technology", 8 lessons. Things get more modern along the river: hand tools at the source, the future near the sea. Friendly and hopeful, never scary robots.

LANDMARKS
1. Steam Mill: a blacksmith's anvil under a roof, and a steam-engine mill with a chimney puffing round white clouds and a short assembly belt carrying identical boxes.
2. Signal Tower: a tall tower with an antenna, cables strung across the river on poles, and a small room with a big old boxy computer.
3. Robot Workshop: a bright workshop with round friendly robot arms, a small helper robot on wheels and a screen showing a simple speech bubble shape.
4. Otto's School: a school house with a garden where otters paint, build with blocks and look after plants.

STONES (in this order)
1. tools: Tools to Steam (Steam Mill)
2. massproduction: Mass Production (Steam Mill)
3. computers: Computers (Signal Tower)
4. internet: The Internet (Signal Tower)
5. automation: Robots and Automation (Robot Workshop)
6. ai: Artificial Intelligence (Robot Workshop)
7. jobs: Changing Jobs (Otto's School)
8. humanedge: The Human Edge (Otto's School)
```
