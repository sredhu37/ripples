# AI slop ban list (70 signs)

Standing rule from Sunny (19.12.2026): every visual and every line of copy an agent produces is checked against this list before building (as a ban list) and before showing (as an audit). Report "N of 70 fired" and what was fixed. Applies to websites, web apps, slides, emails, thumbnails and video graphics.

Precedence: a locked brand token in this repo, an explicit request from Sunny, or the subject's own method wins over a sign. Everything else gets fixed.

# AI slop ban list: signs 1 to 20 (Sunny's slide, 19.12.2026)

Source: social slide "20 Signs a Design Is AI Slop (in under 25 seconds)", author not given. Sunny wants it applied to every design the agent makes: websites, web apps, slides, emails, banners, thumbnails, video graphics, anything visual. Run it before building (as a ban list) and again before showing (as an audit). Each hit is a point of slop; fix every hit unless a rule at the bottom exempts it.

Signs 21 to 70 follow in the second half of this file. Read Rule 0 there first.

## The list, with what to do instead

| #   | Sign                                                                               | Instead                                                                                                                                         |
| --- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Arrows on every button ("Get started ->")                                          | Plain text button. An arrow only where direction is the meaning (next, external link), never as a default.                                      |
| 2   | Little dots between words (middle-dot separators in eyebrows, meta lines, footers) | Line break, comma, slash, or separate elements with spacing.                                                                                    |
| 3   | Overusing eyebrows (small uppercase label above every heading)                     | Heading alone. At most one eyebrow on a page, only when it carries a fact the heading lacks.                                                    |
| 4   | Cream backgrounds                                                                  | Take the ground from the subject: its screen, wall, night, material. See exception 1.                                                           |
| 5   | One italic word in the headline ("Build **faster**")                               | One consistent headline style. Emphasis by size, weight or position, not one italicised word.                                                   |
| 6   | Sparkle icons (the AI star, magic wand, stars)                                     | No sparkle. Say the feature in words, or draw something specific to it.                                                                         |
| 7   | Everything in a card                                                               | Let type, rules and whitespace group content. Cards only for things that are actual objects (a product, a video, a person).                     |
| 8   | The word "quiet" ("quiet confidence", "quietly powerful")                          | Delete. Say the concrete thing.                                                                                                                 |
| 9   | Numbered sections (01, 02, 03 badges and numerals)                                 | Number only when order matters to the reader (steps they follow). Never as decoration.                                                          |
| 10  | Pulsing green dots ("live", "available now", status that is not real)              | Show real status only, as static text. No pulse.                                                                                                |
| 11  | Blurry glows behind the hero                                                       | Flat colour ground. Depth from layout and scale, not blur.                                                                                      |
| 12  | Instrument Serif                                                                   | Choose the typeface from the brand or subject. Do not default to this one (or any trendy serif) for contrast with a sans.                       |
| 13  | Coloured left borders (accent rail on callouts and cards)                          | Plain rule above, or no box. Use weight and spacing for emphasis.                                                                               |
| 14  | Three icon cards in a row                                                          | One idea per section with a real visual (screenshot, chart, photo, diagram). If three parallel items are real, vary their weight or use a list. |
| 15  | Pills above the headline (badge chip: "New", "Now in beta", "AI-powered")          | Remove. If the news matters, it is the headline.                                                                                                |
| 16  | The word "real" ("real results", "real people", "real engineering")                | Delete. Show the real thing instead of claiming it.                                                                                             |
| 17  | Made-up stats ("10x faster", "99.9%", "500+ users")                                | Only numbers from a saved run or primary source, computed in code, with the source known. No number beats a fake number.                        |
| 18  | Two-word sentences ("No fluff. Just results.", "Built different.")                 | Full sentences with a subject and a fact.                                                                                                       |
| 19  | Sections fading in on scroll                                                       | Content is visible on load. Motion only where it carries information (matches the impeccable rule).                                             |
| 20  | Dithering (noise or dot-pattern gradients used as texture)                         | Flat fills. See exception 2.                                                                                                                    |

## Exceptions and precedence

1. **Locked brand tokens win.** sunnyredhu.com's poster look uses a cream ground, and the YouTube Fun theme uses Cream Paper `#FFFDF0`. Those were chosen by Sunny and stay. Sign 4 applies to new work where the ground is the agent's choice, and a cream ground still needs a reason from the subject.
2. **Dithering is allowed only when it is the subject's method**, for example a piece about 1-bit screens. As background decoration it is slop.
3. **The user's explicit request wins.** If Sunny asks for a pill, an eyebrow or a card, make it.
4. **Swapping one tell for its sibling does not count.** Replacing a sparkle with a different decorative icon, or an eyebrow with a pill, is the same slop. Remove the element, then check the layout still has a clear primary focus.

## Where each sign shows up outside web pages

Translation for non-web surfaces (not from the slide):

- **Video and motion graphics:** sparkle stickers and glow pulses on keywords (6, 10, 11), dithered or noise overlays (20), every scene fading in as a card on a panel (7, 19), numbered "Step 01, 02, 03" badges where the narration has no steps (9), invented on-screen numbers (17, already banned by the video standard), chips above titles (15), arrows on every lower third or CTA (1).
- **Slides and thumbnails:** pills above the title (15), glow behind the face (11), left-border callouts (13), three icon cards (14).
- **Copy anywhere:** the words "quiet" and "real" (8, 16), two-word punch lines (18), made-up stats (17).

## Audit procedure

1. Before building, read the table as a ban list and note which signs the default layout for this surface would produce.
2. After building, search the markup or the frame list for each sign (grep for "·", "->", "→", "sparkle", "quiet", "real", `border-left`, `filter: blur`, `animation: pulse`, IntersectionObserver fade-ins, dither patterns, `Instrument Serif`) and look at the render.
3. Report in one line: "AI-slop list: N of 70 fired (20 from Sunny's slide, 50 researched), fixed: ...". Do not claim the page passes without having looked at it.
4. This list catches surface tells. Passing it alone does not make a design good.

---

# AI slop ban list: signs 21 to 70, researched additions (19.12.2026)

Sunny's slide had 20 signs from one person (the first half of this file). He asked for a wider check, so these come from about 15 pages: Scalr "20 signs", Kesai "30 tells", Undefault, Unslop Kit, Designers slop-tells catalog, Strict Themes, Aymu ban list, Embercode, plus the antiwebslop data (509 real sites scanned, Nov 2026) and Reddit threads (r/web_design, r/webdesign, r/vibecoding; Reddit blocks fetching, so only the text shown in search results was read). Only items that at least 3 sources agree on are here. Same rules as the 20: ban list before building, audit before showing, same exceptions (locked brand tokens, explicit request, subject's own method, no sibling swaps).

## Rule 0: a ban list alone moves the default, it does not remove it

The sources call cream, an italic serif word, terracotta and near-black with one acid colour the "second-generation tasteful default": the look models moved to after people banned purple. Every ban needs a replacement that comes from the subject (its material, place, brand, audience), chosen on purpose. If no subject-based reason exists for a choice, it is the default, whatever it looks like.

## Colour and surface

| #   | Sign                                                                               | Instead                                                                                                              |
| --- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 21  | Purple, indigo or violet-to-blue gradients                                         | Flat ground from the brand or subject. Flat violet that Sunny locked (video hero) is fine; the gradient is the tell. |
| 22  | Gradient-filled headline text                                                      | Solid ink colour.                                                                                                    |
| 23  | Coloured glow or coloured shadow around buttons and cards                          | Flat fill, one hard edge or none.                                                                                    |
| 24  | Frosted-glass cards over blurred colour                                            | Opaque surface.                                                                                                      |
| 25  | Mid-grey text on near-black (fails contrast)                                       | Near-white on dark, checked at 4.5:1.                                                                                |
| 26  | Animated, drifting or particle background                                          | Static ground.                                                                                                       |
| 27  | Second-generation palettes: cream plus terracotta, near-black plus one acid colour | Palette taken from the subject. See sign 4 exceptions.                                                               |
| 28  | More than one accent, or red used for non-errors                                   | One accent for actions, links and data.                                                                              |

## Type

| #   | Sign                                                                                                     | Instead                                                           |
| --- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 29  | Inter, Geist, Poppins or the system font as the only family (57% of 509 sites, the heaviest tell)        | A chosen pairing: one face with character, one built for reading. |
| 30  | The 2025/26 font trio (Space Grotesk, Instrument Sans or Serif, Fraunces, Geist as the "editorial" pick) | Face chosen from the subject.                                     |
| 31  | Every heading at weight 800 or 900                                                                       | A real weight ramp, a few sizes with clear roles.                 |
| 32  | Tracked all-caps mono labels                                                                             | Sentence-case labels.                                             |
| 33  | Em dashes in copy and on screen (already Sunny's standing rule)                                          | Comma, full stop, rewrite.                                        |
| 34  | Decorative "01 / 02 / 03" in front of rows (covered by sign 9, includes rows and list items)             | No numbers unless it is a sequence.                               |
| 35  | Hairline rule above every section, list item and card                                                    | Spacing, one rule where it separates something.                   |

## Copy

| #   | Sign                                                                                                                                                      | Instead                                               |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 36  | Hype words: seamless, unlock, elevate, empower, supercharge, effortless, robust, leverage, delve, cutting-edge, game-changer, "built for the modern team" | What it does, for whom, with a noun and a number.     |
| 37  | "Not just X, it's Y"                                                                                                                                      | Say what it is.                                       |
| 38  | Lists of exactly three adjectives or benefits                                                                                                             | One specific claim, or two or four items.             |
| 39  | "Get started" and "Learn more" as the only buttons, or a sentence as a button                                                                             | One to three words naming the action ("Book a call"). |
| 40  | The same fact said twice (value, then "+12%", then a sentence restating it; captions that repeat the title)                                               | Say it once next to the value.                        |
| 41  | Headline that fits any product                                                                                                                            | What this does, for whom, in one line.                |
| 42  | Placeholder people and companies: John Doe, Acme, Lorem ipsum, "Welcome back, User"                                                                       | Realistic sample data labelled as sample, or nothing. |
| 43  | Fake proof: "Trusted by 10,000+ teams", grey logo wall, five stars with no reviews, countdown with no deadline, invented testimonials                     | Real proof with permission, or leave the section out. |
| 44  | An FAQ answering questions nobody asked ("Is my data secure?", "What makes us different?")                                                                | Only questions that came from real users.             |
| 45  | Explanatory paragraphs under daily-use controls                                                                                                           | Labels and data; explanation in a tooltip.            |

## Components and layout

| #   | Sign                                                                                                      | Instead                                                                  |
| --- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 46  | Emoji as icons or heading decoration                                                                      | Words, or a drawn mark specific to the thing.                            |
| 47  | An icon in a tinted rounded square on every card                                                          | No icon, or one drawn for the idea.                                      |
| 48  | Cards inside cards, frame inside a frame                                                                  | One surface level; spacing groups.                                       |
| 49  | The same corner radius on everything (15 to 24 px), pills for badges, inputs and cards alike              | Radius by role, or square.                                               |
| 50  | Untouched shadcn tokens and Lucide icons in every slot                                                    | Own tokens, own icon decisions.                                          |
| 51  | Everything centred: hero, headings, cards, CTA                                                            | Left-aligned body, centre only a short headline when it earns it.        |
| 52  | "How it works" as three numbered circles                                                                  | Show the actual process (screenshot, diagram, recording).                |
| 53  | The stock section order: hero, logos, features, stats, testimonials, pricing, FAQ, CTA                    | Sections from what this subject needs, in the order the reader asks.     |
| 54  | The template hero: pill, heading, subheading, two buttons, all centred                                    | One decision per hero, led by the subject.                               |
| 55  | Coloured status dots with no text, "New" or "Beta" pills on many things, orphan labels ("Updated 2m ago") | State in a word, next to the thing. Pill only for a state that changes.  |
| 56  | Stat banner ("10K+ users, 99.9% uptime, 4.9 stars")                                                       | Only real, sourced numbers (sign 17), and only if the reader needs them. |
| 57  | Fourteen shades of grey, one-off spacing values (mt-[13px])                                               | One spacing scale and one neutral ramp.                                  |
| 58  | Dead bands, squashed areas, thin empty states                                                             | Layout sized to its content; empty states that say what to do.           |
| 59  | Mobile layout never checked                                                                               | Render at 375 px and look.                                               |

## Motion

| #   | Sign                                                                       | Instead                                                                                                                    |
| --- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 60  | Every card or button lifts or scales on hover                              | Hover changes colour or underline only.                                                                                    |
| 61  | One catch-all transition on every element                                  | Transition only what changes state.                                                                                        |
| 62  | Glow that follows the cursor, custom funny pointer                         | Default pointer.                                                                                                           |
| 63  | Bouncing scroll arrow                                                      | None.                                                                                                                      |
| 64  | Scroll-jacking, parallax on text, scroll-driven animation on every section | Page scrolls normally; text stays still.                                                                                   |
| 65  | Bouncy or elastic easing (`back.out`, spring overshoot) as the house style | ease-out, 150 to 250 ms for UI, up to 400 ms for larger moves. An overshoot only where the thing really lands with weight. |
| 66  | Things that pulse or breathe while nothing happens                         | Static until state changes.                                                                                                |
| 67  | Motion that ignores `prefers-reduced-motion`                               | Respect it.                                                                                                                |

## Imagery and finish

| #   | Sign                                                                                            | Instead                                                      |
| --- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 68  | No images of your own: AI stock people, abstract lightning-bolt logo, fake dashboard screenshot | Real photos, real screenshots, real recordings, or no image. |
| 69  | Default metadata left in (title, description, favicon, share image)                             | Written for this page.                                       |
| 70  | Everything polished to the same level, no point of view                                         | One strong decision leads, the rest serves it.               |

## Counting

Sources agree that no single tell proves slop; a page with a median of 12 tells scores as vibe-coded, handmade sites a median of 2 to 4. Audit rule: report "N of 70 fired". Zero hits from the 20 and from this list on anything shipped. If a hit stays, give the reason (locked token, explicit request, subject's method).

## Video and slide translation

Signs 21 to 28 (gradient, glow, glass, drifting backgrounds), 36 to 44 (copy and fake proof), 46 to 50 (emoji, tinted icon squares, nested cards), 60 to 66 (hover and bounce become: no overshoot entrances, no pulse on keywords, no looping motion under a talking head) all apply to HyperFrames graphics, thumbnails and carousels. Typography floor from the video standard (28 px) still wins over any "smaller label" idea.
