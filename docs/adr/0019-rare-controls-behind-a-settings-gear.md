# ADR 0019: Rare controls sit behind a settings gear

## Status

Accepted, 30.11.2026 ([#435](https://github.com/sredhu37/ripples/issues/435)). Changes the map screen only. Supersedes the header part of point 4 of [0018](0018-design-kit-source-of-truth.md) and the global language switcher of [0006](0006-multilingual-i18n-cultural-localization.md) for the map screen. Issue [#438](https://github.com/sredhu37/ripples/issues/438) later changed the header order and removed its progress pill.

## Context

The map header had an avatar, the logo, three labelled buttons (Sound, Timeline, Parents) and the EN/DE/PL switch, with a badge shelf under the map. The kit header is calmer: logo, "n of N stones", shells and one Grown-ups pill. Every extra button on screen is noise for an 8-year-old.

## Decision

1. **Frequency rule.** What a kid needs often stays visible on the map: the shell pill, the Timeline icon, the Medal icon and the profile button. What is rare or set once goes behind the gear: Language, Sound, Parents. As changed by #438, the order is logo, shell pill, Timeline, Medal, Gear, then profile button. The progress pill and its bar are removed without replacement; the map stones, stone card and group bar already show progress.
2. **One sheet part.** A `Sheet` serves the Settings gear and the Medal icon: centred on tablet and desktop, a bottom sheet on phones. It closes with a button, a tap outside or Escape, traps focus and returns it to the opener.
3. **Badge shelf is gone.** The badges open from the Medal icon, as ADR 0018 point 4 says ("behind a tap").
4. **The kit's Grown-ups pill is not built.** The gear replaces it; Parents is a row in the Settings sheet and still opens the maths gate.
5. **Only the map header changes.** The name screen, picker, lesson, timeline, parent and legal screens keep their own header and visible language switch.
6. **60 px touch targets** for every header control (`docs/design.md`), not the kit's 56 px.

## Consequences

- Changing language or sound on the map takes two taps (gear, then the control). Inside a lesson the sound switch stays in the lesson header.
- The language switch is no longer on every screen at once: on the map it lives in the Settings sheet.
- Shells are shown as a pill from day one with the number 0 and a `shells` prop; [#433](https://github.com/sredhu37/ripples/issues/433) wires the real count.

## Alternatives

- **Everything visible** (kit pieces plus language, sound, timeline): too many controls for a phone row, and noise for a child.
- **Sound and Timeline in a menu**: the Timeline is a kid feature and would be hidden behind a tap for no gain.
