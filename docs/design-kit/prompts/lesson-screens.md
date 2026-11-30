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
| Story beat, toy, In real life, Meanwhile, Ask Dad | Nothing | All five (the toy, Meanwhile and fact card layouts are left to Claude Design) |
| Question screen | One choice question | The apple stall widget question, "Question n of 3" |
| Lesson complete | Shells and unlocked stone | Medal, shell slots (best score), replay and last-stone variants |
| Parent fact card | Nothing | One card |
| Settings sheet, Medal sheet | Nothing (built in code in #437) | Both |
| Map | Header with progress and Grown-ups, stone card | New header order, shell row on a done stone's card |

---

## The prompt

```
We are turning the Ripples design into the real app, one screen family at a time. The map, Otto, the tokens and the lesson question screen are done. A lesson in the app is longer than the one question the Lesson artboard shows, and a few controls have no design yet. Use the kit's existing look (tokens, Otto, icons, cards, buttons, shells) and keep every existing artboard, token, Otto pose and map unchanged unless a piece below says to change it.

I am not a designer, so I am counting on you for the look. Below are two lists. MUST HAVE is what each screen has to contain so the app works. YOURS TO DESIGN is everything else: layout, composition, proportions, how things move and how they feel. Be creative there. Where nothing in the kit gives an example, propose the layout you think works best for an 8-year-old, and tell me in one line why.

MUST HAVE: THE LESSON FLOW
A lesson has 5 steps, shown in a step bar as "Step n of 5", with the step names Story, Toy, Questions, In real life, Ask Dad. After step 5 comes Lesson complete, as the last screen outside the 5 steps.
1. Story: 5 to 8 beats. Each tap of Next shows the next line from Otto and the next part of one picture.
2. Toy: free play, no score. The Ready button is disabled until the child has tried the toy, and a small hint says so.
3. Questions: exactly 3 in a row, shown inside step 3 as "Question 1 of 3". Questions 1 and 2 are the choice screen already drawn. Question 3 is a toy question: the child changes something in a picture, then presses Check.
4. In real life: one card with a title and a short paragraph about the real world.
5. Ask Dad: one conversation question for the parent, which Otto asks the child to talk about with a grown-up.
The badge and the shells are earned and saved when question 3 is answered, so a child who leaves early keeps them. Lesson complete only celebrates.

MUST HAVE: SAMPLE LESSON
Use the lesson in content/lesson-04.json: the storm and the apple stall, stone 11 of 12 on the Markets map, place "Market Street", title "Prices and Scarcity". One change: the same 10 otters want apples before and after the storm, so the storm is the only change (10 apples, then 3 apples, and 10 otters both times). Write the sample copy yourself, short and in English. The real text comes later in English, German and Polish, so leave room: German runs about 30 percent longer, and Polish needs the letters ą ę ł ś ż ź ć ń.

MUST HAVE: WHAT EACH PIECE CONTAINS (draw all of them at the same 4 breakpoints as the existing artboards: phone, tablet portrait, tablet landscape, desktop)
Do 1 to 6 first, then the rest.
1. Lesson header, as a change to the existing Lesson artboards: Back (labelled "Map"), the lesson title with its place and stone number, the step bar, Read to me, and a new gear button for Settings. Start over, Sound and the language switch are no longer in the header; they move into the Settings sheet (piece 12).
2. Story beat: Otto and his line, the apple stall picture building up with each tap, Back and Next. Show one early beat and one late beat.
3. Toy: the child sees how the number of apples left and the number of otters who want one change the price of an apple. Show the Ready button disabled with its hint, and the same screen enabled.
4. Question 3, the toy question: a picture the child changes, a Check button, and three states: waiting, wrong (a hint and a retry, no red cross, no word "wrong"), right (Otto cheers).
5. Question progress: how "Question n of 3" shows inside step 3 on the choice screen already drawn.
6. Lesson complete, as a change to the existing Celebration artboards. The reward card shows the lesson's medal and the words "Badge earned!" above the shells. Shells are 3 slots, filled when earned and outlined when not. The slots show the child's best score after this run, and a "+n" chip appears only when this run raised it. Draw three states: first time with 2 of 3, a replay that raised 2 to 3, and a replay that did not (no chip, "Badge earned again!"). The "New stone unlocked" card shows the next lesson's stone. Also draw the variant for the last lesson of a map, which shows the first stone of the next map. After lesson 60 the card is left out.
7. In real life: the card and Next.
8. Meanwhile card, only for lessons in the History group: "Meanwhile around the world", a short text, a year control, and what was happening in six places at that year (India, Europe, the Americas, East Asia, Middle East and Africa, Science). Show it with 3 entries and with none.
9. Ask Dad: Otto, the question, and a Finish button that leads to Lesson complete.
10. Parent fact card, inside the Parents area, so it can look calmer than the child screens but from the same kit. It lists at least 5 claims, each with a source link, and a "What we simplified for a child" block. It is not a lesson step.
11. Medal sheet, opened from a medal icon on the map: title "My badges", the count "5 of 60", the medals (earned and not yet earned look different), and an empty state "Your first badge is waiting". A bottom sheet on phones and a centred panel elsewhere.
12. Settings sheet, opened from the gear. On the map its rows are Language (EN, DE, PL), Sound (on or off) and Parents (with a lock icon). In a lesson its rows are Language, Sound and Start over. Same sheet shape as the Medal sheet.
13. Map header and stone card, as a change to the existing Map artboards. Header order, left to right: logo, shell pill, Timeline icon, Medal icon, Gear icon, and the child's avatar and name at the far right. There is no "n of N stones" pill and no Grown-ups pill. A done stone's card gets a row of 3 shell slots showing the best score.

MUST HAVE: RULES FOR EVERY SCREEN
- Buttons big enough for an 8-year-old's finger on an iPad. Icon-only buttons need a visible focus ring and a spoken name.
- No emoji, no real flags, logos or people, nothing scary. Otto is never sad or angry and always wears the neckerchief.
- Colour is never the only signal: right and wrong also differ in text and shape. Text meets WCAG AA.
- Respect prefers-reduced-motion.
- A wrong answer gets a hint and a retry. No red cross.
- Keep the phone's bottom actions above the home indicator.
- Short words, one idea per screen.
- Shells are the only reward currency. No streaks, no timers, no shop.

MUST HAVE: HOW TO WORK
- Draw it as code in the project source like the existing screens, and name the artboards in the existing pattern (for example StoryPhone, StoryTabletPortrait, Story, StoryDesktop). Do not paint by hand.
- Put the sample copy and the 10-otter numbers in a new content file next to lesson-04.json.
- Update the canvas so the new artboards appear on the Phone, Tablet and Desktop pages, and export renders to screens/<breakpoint>/, numbered after the existing ones.
- Before you draw, tell me in a few lines how you read the step bar and where you put the gear on each breakpoint, then start with piece 1. Do not stop to ask; I will give feedback screen by screen afterwards.

YOURS TO DESIGN
Everything not named above: how the screens are laid out, how big Otto is, how the pictures are composed, the motion, the little details that make it feel like Ripples. For the toy, the Meanwhile card and the parent fact card there is no example in the kit, so this is where I most want your own ideas.
```

---

## What comes back and what happens next

- New artboards and renders merge into `docs/design-kit/` through its `source/` scripts, never by hand (ADR 0018, decision 1).
- Sunny approves the renders. That closes #429 and unblocks #433.
- The same renders are the spec for the Settings sheet and Medal sheet already built in code (#437): if the kit differs, a follow-up ticket aligns the app.
