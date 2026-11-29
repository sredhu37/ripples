# Fonts

`npm run fonts` builds the app fonts in `web/src/kit/fonts/` (`fonts.css` there declares them):

| File                                     | Used for  | Weights                        | Characters                                                                                                   |
| ---------------------------------------- | --------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `Fredoka-600.woff2`, `Fredoka-700.woff2` | headings  | 600 and 700, static, width 100 | Latin, Latin Extended A and B, combining accents, punctuation, euro sign; plus the Polish letters added here |
| `Nunito.woff2`                           | body text | 200 to 1000, variable          | the same, plus the rupee sign                                                                                |

Why not the kit fonts: `docs/design-kit/fonts/` holds Latin subsets without the Polish letters (ADR 0018).

Why Fredoka is modified: even the full Google Fonts Fredoka has no precomposed ą ę ś ż ź ć ń (only ł). Chromium draws them from base letter plus combining accent, Safari falls back to another font for the whole letter. So `build.py` cuts the two weights the kit uses (600 headings, 700 bold headings) as static fonts and adds the 14 letters as composite glyphs, base plus accent, placed by Fredoka's own mark anchors (how Fredoka builds á). `web/e2e/kit.spec.ts` checks that no Polish letter falls back to another font, and it fails with the kit's Latin subset.

One file per face, no Latin / Latin Extended split with `unicode-range`: every font is small (17 to 56 KB).

Sources: the variable TTFs from [google/fonts](https://github.com/google/fonts), pinned by commit and sha256 in `build.py`. License: SIL Open Font License 1.1, copies next to the fonts (`OFL-Fredoka.txt`, `OFL-Nunito.txt`). Neither font declares a Reserved Font Name, so the modified Fredoka keeps its name.
