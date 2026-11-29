# ADR 0018: The design kit is the source of truth for the look

## Status

Accepted, 29.11.2026 ([#426](https://github.com/sredhu37/ripples/issues/426)). Supersedes [0017](0017-river-trail-design-c-redesign.md) for colors, fonts, Otto, the map and the lesson layout.

## Context

PRs #423 and #425 rebuilt the look from `Ripples.pdf`, two screenshots of a Claude Design project. Agents redrew the art by eye, kept the old layout for test compatibility, and left the lesson diagrams on their own template colors. The result looked like a cheap copy.

The Claude Design project is now exported as a kit in [`docs/design-kit/`](../design-kit/README.md): renders for 4 breakpoints, tokens, fonts, Otto in 5 poses, icons, both map backgrounds, stone positions, the script of lesson 4 and the Python source that draws all of it.

## Decision

1. **Kit first.** Colors, type, radii, shadows and sizes come from `docs/design-kit/tokens/`. Otto, icons and maps come from `docs/design-kit/assets/`. New art is drawn in `docs/design-kit/source/parts.py` in the same style and rebuilt, not drawn by hand in a component.
2. **One river map per group.** Each curriculum group gets its own map with 8 to 12 stones. The stage is a fixed coordinate picture scaled as a whole; stones never move on their own.
3. **12 stones fit.** On tablet landscape and desktop all stones of a group show on one screen. On phones the portrait map scrolls.
4. **Header from the kit.** Logo, "n of N stones", shell count and Grown-ups. The badge shelf moves behind a tap.
5. **Shells.** One shell per correct answer. This changes the rule "No coins" in [design.md](../design.md): shells are the only reward currency. Still no streaks, no timers, no shop.
6. **Rollout.** First the map, the lesson layout and the pilot lesson `supply_demand`, then one ticket per lesson for its diagrams and toy.
7. **Acceptance.** A UI pull request shows its screens next to the matching kit render at the same breakpoint. Passing specs alone is not enough.

## Consequences

- The kit fonts are a Latin subset without Polish letters (ą ę ł ś ż ź ć ń). The app ships the Latin Extended subset of Fredoka and Nunito.
- `docs/design-kit/` is generated: it is in `.prettierignore` and is changed only through its `source/` scripts.
- Screens the kit does not cover yet (story beats, toy, In real life, Ask Dad, fact card, profiles, Grown-ups, timeline) need a design decision before they are built.
