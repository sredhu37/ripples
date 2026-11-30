# Design kit in the app

Copies of `docs/design-kit/` the app imports. ADR 0018: the kit is the source of truth for the look.

| Here          | Kit source                          | Rule                                                             |
| ------------- | ----------------------------------- | ---------------------------------------------------------------- |
| `tokens.css`  | `docs/design-kit/tokens/tokens.css` | byte for byte                                                    |
| `otto/*.svg`  | `docs/design-kit/assets/otto/`      | byte for byte                                                    |
| `icons/*.svg` | `docs/design-kit/assets/icons/`     | byte for byte                                                    |
| `fonts/`      | built by `npm run fonts`            | the kit fonts lack Polish letters, see `scripts/fonts/README.md` |

`kit.test.ts` fails when a copy drifts from the kit. To update: rebuild the kit (`docs/design-kit/README.md`, Rebuilding), copy the files again, run `npm test`.

Components: `components/Otto.tsx` (poses and avatar), `components/KitIcon.tsx` (icons).

## Where the app differs from the kit

The map screen follows the kit render at every breakpoint, with these deliberate differences (Sunny, 30.11.2026, issue #432):

- **D2** Place names on the map are plain text, not white pills: a pill looks tappable and does nothing.
- **D3** The stone card sits inside the map at every size, with only "Lesson n of N", the title and the action. The kit puts it in a side column on desktop and adds a place name and a summary.
- **D4** Otto says what to do ("Tap the red stone to start"), not a "Next stop" hook.
- **D5** A locked stone says "Finish lesson k first", k being the open (red) stone.
- **D9** The kit header is built (#435, [ADR 0019](../../../docs/adr/0019-rare-controls-behind-a-settings-gear.md)) with these differences: a gear icon instead of the Grown-ups pill (Parents, Sound and Language are rows in the Settings sheet), a medal icon that opens the badges (the kit has no shelf), a Timeline icon and a profile switch, and 60 px touch targets instead of 56 px. Issue #438 puts the logo first and profile button last, with shells, Timeline, Medal and Gear between them; it removes the kit's progress pill and bar without replacement. The shell pill shows 0 until shells exist (#433).
