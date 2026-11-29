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
