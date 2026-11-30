# Claude Design prompt: the lesson screens the kit lacks

For issue #429. One prompt, one conversation.

How to use:

1. Open the Ripples project in Claude: https://claude.ai/artifact/CiHmCq7yVmQ75zaDTa5SDS (the standalone Claude Design site closes on 14.12.2026, so export before then).
2. Paste the prompt below once.
3. If the reply stops before the list is finished, type `continue`. The prompt fixes the order, so it picks up where it stopped.
4. Look at the result. Ask for fixes screen by screen ("on LessonPhone the step bar is too small"), not by re-pasting.
5. When it feels right, export the project as a .zip and put it in `~/sunny/ripples/`. Only the new and changed artboards get merged into `docs/design-kit/`.

What the app has today and what it needs from this prompt:

| Part | In the kit now | This prompt adds |
|---|---|---|
| Lesson header | Back, title, "Step 2 of 5", Read to me | Settings gear, the real 5-step model |
| Story beat, toy, In real life, Meanwhile, Ask Dad | Nothing | All five |
| Question screen | One choice question | The apple stall widget question, "Question n of 3" |
| Lesson complete | Shells and unlocked stone | Medal, shell slots (best score), replay and last-stone variants |
| Parent fact card | Nothing | One card |
| Settings sheet, Medal sheet | Nothing (built in code in #437) | Both |
| Map | Header with progress and Grown-ups, stone card | New header order, shell row on a done stone's card |

---

## The prompt

```
We are turning the Ripples design into the real app, one screen family at a time. The map, Otto, the tokens and the lesson question screen are done. A lesson in the app is longer than the one question the Lesson artboard shows, and a few controls have no design. Design everything below from the existing kit parts (cards, pills, buttons, Otto poses, speech bubble, step bar, icons, tokens, shells). Keep every existing artboard, token, Otto pose and map unchanged unless a section below says to change it.

THE LESSON FLOW (this is new and fixed)
A lesson has 5 steps, shown in the step bar as "Step n of 5" with the step names Story, Toy, Questions, In real life, Ask Dad. Then comes Lesson complete as the last screen, outside the 5 steps.
1. Story: 5 to 8 beats. Each tap of Next shows the next Otto line and the next part of one diagram.
2. Toy: free play with one or two sliders and a picture that reacts. No score. The Ready button stays disabled until the child has tried the toy, with a small hint saying so.
3. Questions: exactly 3 in a row, shown inside step 3 as "Question 1 of 3". Questions 1 and 2 are the choice screen you already drew. Question 3 is a toy question: the child moves a control in a picture, then presses Check.
4. In real life: one card with a globe icon, a title and a short paragraph about the real world.
5. Ask Dad: one conversation question for the parent, with Otto asking the child to talk to a grown-up.
Lesson complete: after step 5.
The badge and shells are earned and saved when question 3 is answered, so a child who leaves early keeps them. Lesson complete only celebrates.

SAMPLE LESSON
Use the lesson already in content/lesson-04.json (the storm and the apple stall, stone 11 of 12 on the Markets map, place "Market Street", title "Prices and Scarcity"). One change: the same 10 otters want apples before and after the storm, so the storm is the only change (10 apples then 3 apples, 10 otters both times). Write short sample copy for every screen in English. The real text is written later in English, German and Polish, so leave room: German runs about 30 percent longer and Polish needs the letters ą ę ł ś ż ź ć ń.

WHAT TO DRAW (at all 4 breakpoints: phone 390x844, tablet portrait 834x1194, tablet landscape 1194x834, desktop 1440x900)
Order matters. Do 1 to 6 first, then the rest.

1. Lesson header, as a change to the existing Lesson artboards. Keep Back (labelled "Map"), the lesson title with its place and stone number, the step bar and Read to me. Add a gear icon button for Settings (see 12). Remove nothing else; Start over, Sound and the language switch move into the Settings sheet.
2. Story beat: Otto with his bubble, the apple stall diagram building up with each tap (show one beat early and one beat late), Back and Next.
3. Toy: the apple stall with a slider for how many apples are left and one for how many otters want one, a live price tag on the stall, the Ready button disabled with its hint, and the same screen with it enabled.
4. Question 3, the toy question: the apple stall picture, one control, a Check button, and the three states (waiting, wrong with a hint and no red cross, right with Otto cheering).
5. Question progress: how "Question n of 3" shows inside step 3 of the step bar on the choice screen you already drew.
6. Lesson complete, as a change to the existing Celebration artboards. In the reward card show the lesson's medal and the words "Badge earned!" above the shells. Shells are 3 slots, filled when earned and outlined when not. The slots show the child's best score after this run. A "+n" chip appears only when this run raised it. Draw three states: first time with 2 of 3, a replay that raised 2 to 3, and a replay that did not (no chip, "Badge earned again!"). The "New stone unlocked" card shows the next lesson's stone. Also draw the variant for the last lesson of a map, which shows the first stone of the next map, and note that after lesson 60 the card is left out.
7. In real life card with Next.
8. Meanwhile card, only for lessons in the History group. It shows "Meanwhile around the world", a short text, a year slider, and a list of what was happening in six places at that year: India, Europe, the Americas, East Asia, Middle East and Africa, and Science. Show the list with 3 entries and an empty state.
9. Ask Dad: Otto with a new pose or an existing one that fits asking a grown-up, one large question card, and a Finish button that leads to Lesson complete.
10. Parent fact card, inside the Parents area, so it uses a calmer parent look from the same kit and is not a lesson step. It lists at least 5 claims, each with a source link, and a "What we simplified for a child" block.
11. Medal sheet: opens from the medal icon on the map. Title "My badges", the count "5 of 60", a grid of medals (earned in colour, not yet earned outlined), and an empty state "Your first badge is waiting". On phones it is a bottom sheet, elsewhere a centred panel.
12. Settings sheet: opens from the gear. On the map it has rows Language (EN, DE, PL), Sound (on or off) and Parents (with a lock icon). In a lesson it has Language, Sound and Start over. Same sheet shape as the Medal sheet.
13. Map header and stone card, as a change to the existing Map artboards. Header left to right: logo, shell pill (shell icon, "12 shells"), Timeline icon, Medal icon, Gear icon, and the child's avatar and name at the far right. There is no "n of N stones" pill and no Grown-ups pill. A done stone's card gets a row of 3 shell slots showing the best score.

RULES FOR EVERY SCREEN
- Tap targets at least 60 px, the hard minimum is 44 px. Icon-only buttons need a visible focus ring and a spoken name.
- No emoji, no real flags, logos or people, nothing scary. Otto is never sad or angry and always wears the neckerchief.
- Colour is never the only signal: right and wrong differ in text and shape too. Text meets WCAG AA.
- Respect prefers-reduced-motion for confetti, stone pulses and any pop-in.
- A wrong answer gets a hint and a retry. No red cross, no "wrong" word.
- Keep the phone's bottom actions above the home indicator.
- Children are 8 years old: short words, big shapes, one idea per screen.
- Shells are the only reward currency. No streaks, no timers, no shop.

HOW TO WORK
- Draw all of it as code in the project source like the existing screens, and name the artboards in the same pattern as now (for example StoryPhone, StoryTabletPortrait, Story, StoryDesktop). Do not paint by hand.
- Put every line of sample copy and the 10-otter numbers in a new content file next to lesson-04.json, so the app team can read them.
- Update the canvas so the new artboards appear on the Phone, Tablet and Desktop pages, and export the renders to screens/<breakpoint>/ numbered after the existing ones.
- Before you draw, tell me in a few lines how you read the 5-step bar and where the gear sits on each breakpoint. Then draw, starting with item 1. Do not stop to ask; I will give feedback screen by screen afterwards.
- Reply "Ready" only if something above is unclear. Otherwise start.
```

---

## What comes back and what happens next

- New artboards and renders merge into `docs/design-kit/` through its `source/` scripts, never by hand (ADR 0018, decision 1).
- Sunny approves the renders. That closes #429 and unblocks #433.
- The same renders are the spec for the Settings sheet and Medal sheet already built in code (#437): if the kit differs, a follow-up ticket aligns the app.
