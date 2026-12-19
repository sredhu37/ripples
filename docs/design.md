# Design decisions

Settled with Sunny before building. Change one only by naming it as a change.

## Product

1. **Audience:** a family tool for one child (age 8). No accounts, no product features.
2. **Lesson shape:** story, then toy, then 3 questions, about 5 minutes.
3. **Languages:** English, German and Polish with a switch. Every lesson is written in all three.
4. **Scope order:** Money and Work first. Then Business, Markets, Governments, History, Technology (dependency order, groups 2 and 4 can swap).
5. **Real world link:** every lesson ends with an "In real life" card in Germany and euros.
6. **Parent role:** the child plays alone. One "Ask Dad" question per lesson. No parent dashboard.
7. **Fact check:** every lesson has a fact card (5 claims, a source each, what was simplified and why). Sunny approves it before the lesson goes live.
8. **Out of scope for now:** how to present sensitive history (world wars, colonization, slavery) fairly. Decide before the History group.

## Group 1 lessons, in order

1. What is money? 2. Work and pay 3. Savings 4. Loans 5. Banks 6. Interest 7. Taxes 8. Prices and inflation 9. Why not print money? 10. Interest rates up and down

Lessons unlock in order: the next one opens after the badge. Finished lessons can be replayed.

## Group 2 lessons (Business), in order

11. Costs and profit (profit)
12. Making sales (sales)
13. Small and big prices (ticketsize)
14. Market share (marketshare)
15. Friendly competition (competition)
16. Spreading the word (marketing)
17. Hiring and risk (hiring)
18. Big and small business (scale)

See docs/adr/0001-group-2-business-curriculum.md for the full curriculum and toy mechanics specification.

## Group 3 lessons (Markets), in order

19. Supply and demand (supplydemand)
20. Raw goods and commodities (commodities)
21. Gold and safe harbors (gold)
22. Owning a piece of a company (stocks)
23. Lending with bonds (bonds)
24. Stocks or bonds? (stocksvsbonds)
25. Price locks and protection (derivatives)
26. Giving back forever (philanthropy)

See [docs/adr/0003-group-3-markets-curriculum-and-toy-mechanics.md](adr/0003-group-3-markets-curriculum-and-toy-mechanics.md) for the full curriculum, pedagogical metaphors, and toy mechanics specification.

## Group 4 lessons (Governments), in order

27. Why Government? 28. How Leaders are Chosen (Elections) 29. Democracy 30. Monarchy 31. Dictatorship 32. Capitalism 33. Communism 34. The Power Triangle

Political neutrality and framing decisions: see [docs/adr/0002-group-4-governments-neutrality-framing.md](adr/0002-group-4-governments-neutrality-framing.md).

## Experience

- **Map and badges.** A trail on a map with one stop per lesson, and a Medal sheet with the badges. Shells are the only reward currency, one for each question answered right on the first try (changed 29.11.2026, [ADR 0018](adr/0018-design-kit-source-of-truth.md)). No streaks, no timers.
- **Quiz rule.** A wrong answer gets a hint and a retry, with no red cross. The badge comes after all 3 are right. Toy actions (set the slider so bread stays at 2 coins) are mixed into the questions so random tapping does not pass.
- **Guide.** Otto the otter, drawn as flat SVG, with CSS animation. Art is code, not generated images.
- **Voice.** Every speech bubble has a read-aloud button. Outside lessons (name screen, trail map) Otto speaks only when tapped. Inside a lesson Otto reads each new line by himself: each story line, the toy intro, the quiz prompt, the hint after a wrong answer and the right-answer line. Next or Back stops the voice and starts the new line; the speaker button replays it. The Sound off switch silences voice and sound effects together. Otto speaks with warm female voices made in advance as voice files (Kokoro Bella in English, Kokoro Kerstin in German, Piper Justyna in Polish; [#372](https://github.com/sredhu37/ripples/issues/372)). A line without a file, or offline before its first play, falls back to the device voice. Otto is the only speaker, so the voice is Otto's voice in every language.
- **Sound effects.** Synthesized with Web Audio (tap, correct, hint, badge), with a mute button. The iPad needs a first tap before audio plays.
- **Name.** The child types a first name once. It lives on the device only.

UX rules (the ux-ui review agent checks these first):

- **One "Back" per screen.** The lesson header shows "← All lessons" (to the trail map) and "Start over" (reset the lesson). "Back" / "Next" live only in the bottom lesson navigation.
- **Verbs, not toggles.** Buttons say what they do and change with state ("Start a bank run" / "Calm the crowd down"), never "ON / OFF".
- **One action button per step.** Show only the button for the current step, then the Next button when the step is done.
- **One way to act.** If the toy asks for drag and drop, do not also offer a button or a tappable character for the same action.
- **No emoji.** All pictures, icons and badges are flat SVG drawn in code. A plain text arrow on a button is fine.
- **Instructions never look like buttons.** Instructions sit in the dashed, non-clickable `ActionPrompt` card. Action buttons are solid with a verb phrase.
- **Say it once.** The same explanatory text never appears in both a card and the mascot's speech bubble.
- **Language switcher on every screen.** `LangSwitch` sits in the header of every screen, except the map. On the map it is a row in the Settings sheet behind the gear, with Sound and Parents ([ADR 0019](adr/0019-rare-controls-behind-a-settings-gear.md)). Switching keeps the child's place.
- **Map header and sheets.** The map header shows, in order, the logo, shell pill, Timeline, Medal, Gear and profile button ([#438](https://github.com/sredhu37/ripples/issues/438)). It has no progress pill; the map itself shows progress. The gear opens the Settings sheet, the medal icon the Medal sheet (the badges). A sheet is centred on tablet and desktop and a bottom sheet on phones; Escape, its Close button and a tap outside close it.
- **Profile pictures.** The profile form's picture choices have no visible character names, but each button keeps its accessible name. Profile picker and family settings lists still show nicknames.

## AI-slop ban list and Ripples exceptions

Every screen, lesson text and badge is checked against [ai-slop-ban-list.md](ai-slop-ban-list.md) (70 signs) before building and before showing. Report "N of 70 fired". Most of the list targets marketing pages, so most signs cannot fire here (no pricing, logos, testimonials or stats).

Exceptions, because this is a tool for one child aged 8 (drafted 19.12.2026, Sunny approves in the pull request):

1. **Celebration moments only.** The `pop-in` scale overshoot (up to 1.12, 0.4 s or less) and the confetti float on a correct answer, a badge and the lesson celebration screen, including the ring pattern behind the celebration. Not on buttons, cards, hover or navigation. Sign 65 (bouncy easing) and signs 26 and 66 (decorative motion) are waived for these only, and they must respect `prefers-reduced-motion`.
2. **Fredoka** as the rounded heading font. Chosen for a young reader and not a default of the sources. Signs 29 and 30 are waived for it.
3. **Hard-stop gradients on progress bars** (`.dot-now` and the slider fills). They draw a fill level, not decoration. Sign 21 does not apply to them.

Not exempt, and open for Sunny to decide (found by search, not changed here):

- The modal scrim `backdrop-filter: blur(2px)` in `styles.css` (sign 24).
- Uppercase labels in five CSS rules (sign 32).
- Only 7 CSS files respect `prefers-reduced-motion`. The celebration animations should be checked for it (sign 67).

## Technology and hosting

- React, TypeScript and Vite. Output is static files.
- Public GitHub repo `sredhu37/ripples`. No personal names in the repo.
- Progress (nickname, language, mute, badges, disabled lessons) is saved per kid profile through the API, so it follows the family to any device. Kids tap their picture on the profile picker; only parents log in. Profiles are managed in family settings behind a maths gate.
- Offline: a small service worker caches the app after the first visit.
- Tablet first (iPad), also works on phone and Mac. Touch targets are at least 60 px.

## Review status

All 10 group 1 lessons exist. None is approved yet: Sunny reads each fact card in the app (gear icon, maths question, Fact cards) and fixes or approves. German text has not been read by a native speaker.
