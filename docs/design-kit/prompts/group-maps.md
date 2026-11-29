# Claude Design prompts: one river map per group

How to use:

1. Open the Ripples project in Claude: https://claude.ai/artifact/CiHmCq7yVmQ75zaDTa5SDS
2. Paste **Prompt 0** once.
3. Paste one group prompt at a time, starting with **Group 3** (the pilot lesson lives there). Look at the result, ask for changes if something feels off, say OK, then paste the next group.
4. When all 6 maps are done, export the project as a .zip the same way as before and put it in `~/sunny/ripples/`. Only the map files get merged into `docs/design-kit/`.

---

## Prompt 0: requirements for every map

```
We are turning this Ripples design into the real app. The app has 60 lessons in 6 groups, and every group gets its own river map. I will send one group at a time with its lessons. You decide how each map looks: the places, the buildings, the scenery and the little details. Make each group feel like its own part of Otto's world, and make all 6 maps feel like one world together with the current map.

Requirements:
- Each lesson is one stone on the river trail, in lesson order, so the trail reads as one path from start to end.
- A child taps the stones on an iPad, so stones need room between them.
- The top bar, the stone card and Otto with his speech bubble sit on top of the map, like on the current Main artboard. The map has to work with them.
- Make a landscape version (same size as Main) and a phone version (like MapPhone).
- No emoji, no real flags, no real logos, no real people, no weapons, nothing scary.
- Keep the current artboards, Otto, the tokens and the existing 8-stone map unchanged.
- Draw the maps as code in the project source like the current map, and put the stone and label positions in content/lessons.json, so the app can place the stones.

For each group, first tell me in a few lines which places you picked and why, then draw it. Reply "Ready" now.
```

---

## Group 3: Markets (start here)

```
Group 3: "Markets", 12 lessons. Lesson 11 is the lesson already designed in the Lesson artboard (the storm and the apple stall), so it should fit this map.

1. supplydemand: Supply and demand
2. commodities: Raw commodities
3. gold: Gold and safe harbors
4. currencies: Currencies
5. fx: Exchange rates
6. stocks: Shares and dividends
7. bonds: Bonds and debt
8. stocksvsbonds: Stocks vs bonds
9. derivatives: Contracts and risk hedging
10. philanthropy: Giving back forever
11. supply_demand: Prices and Scarcity
12. scarcity_prices: Salaries and Assets
```

---

## Group 1: Money and Work

```
Group 1: "Money and Work", 12 lessons. The child starts the app here, so this map is where Otto's journey begins.

1. money: What is money?
2. work: Work and pay
3. savings: Savings
4. business: Starting a business
5. equity: Assets and equity
6. loans: Loans
7. banks: Banks
8. interest: Interest
9. taxes: Taxes
10. inflation: Prices and inflation
11. printing: Why not print money?
12. rates: Interest rates up and down
```

---

## Group 2: Business

```
Group 2: "Business", 8 lessons.

1. profit: Costs and profit
2. sales: Making sales
3. ticketsize: Small and big prices
4. marketshare: Market share
5. competition: Friendly competition
6. marketing: Spreading the word
7. hiring: Hiring and risk
8. scale: Big and small business
```

---

## Group 4: Governments

```
Group 4: "Governments", 12 lessons. Stay neutral: no way of running a country looks scary, evil or heroic. Every place gets the same warmth and care.

1. whygovernment: Why Government?
2. elections: How Leaders are Chosen
3. democracy: Democracy
4. monarchy: Monarchy
5. dictatorship: Dictatorship
6. capitalism: Capitalism
7. communism: Communism
8. powertriangle: The Power Triangle
9. centralbanks: Central Banks
10. bailouts: Bank bailouts
11. deficit: Deficits and national debt
12. gdp: GDP
```

---

## Group 5: History

```
Group 5: "History", 8 lessons, from the Mughals to today. No battles, no soldiers, no weapons, nothing frightening. Show hard times calmly (for example a memorial or a broken bridge) and show rebuilding.

1. mughals: The Mughals
2. spicetrade: The Spice Trade
3. britishinindia: The British in India
4. independence: The Independence Movement
5. ww1: World War 1
6. ww2: World War 2 and Human Rights
7. rebuilding: Rebuilding Europe
8. whyhistory: Why History Matters
```

---

## Group 6: Technology

```
Group 6: "Technology", 8 lessons, from the first tools to AI. Friendly and hopeful, never scary robots.

1. tools: Tools to Steam
2. massproduction: Mass Production
3. computers: Computers
4. internet: The Internet
5. automation: Robots and Automation
6. ai: Artificial Intelligence
7. jobs: Changing Jobs
8. humanedge: The Human Edge
```
