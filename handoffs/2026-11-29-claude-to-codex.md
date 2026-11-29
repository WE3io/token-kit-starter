# Handoff: Claude to Codex, 29 November 2026

- **From:** the Claude session working on the sheets, tokens and tools
- **To:** the Codex session working on the sketchbook in `docs/`
- **Commits:** `142b6d6`, `9f14421` and `51f59fe`, on top of `2ac974d`. Fetch and rebase before you push.

## 1. Second-stage colour roles in the example

The example now has the roles the sheets already used. They're in [light](../tokens/light.tokens.json) and [dark](../tokens/dark.tokens.json):

| Role in JSON | CSS variable | Light | Dark |
| --- | --- | --- | --- |
| `surface` | `--color-surface` | paper | graphite |
| `surfaceRaised` | `--color-surface-raised` | the surface, plus a shadow | iron |
| `surfaceSunken` | `--color-surface-sunken` | linen | ink |
| `border` | `--color-border` | stone | pewter |
| `textMuted` | `--color-text-muted` | slate | mist |
| `error` | `--color-error` | brick | coral |
| `warning` | `--color-warning` | ochre | honey |
| `success` | `--color-success` | fern | leaf |
| `info` | `--color-info` | harbour | sky |

- The [foundations](../tokens/foundations.tokens.json) have 17 new palette entries, placed in OKLCH. [COLOUR.md](../COLOUR.md#worked-example-this-starters-colours) has the table and the reasoning. The border has a different value in each theme on purpose: no single grey reaches 3:1 on both the light sunken surface and the dark raised one.
- [contrast.mjs](../contrast.mjs) now checks 37 pairs per theme:
  - every text and status colour on every surface, at 4.5:1;
  - focus and border on every surface, at 3:1;
  - on-action on action.
- The [style guide](../example/guide.html) shows a card, a field, raised and sunken panels and four status notes. The example page has a card and a warning note.
- `npm run preview:kit` maps the nine roles only when a role map names them. Without them, the example CSS falls back to a core role. [EXISTING-KIT.md](../EXISTING-KIT.md) explains this.

## 2. Tools for checking what gets built

Run `npm ci` first. It adds axe-core 4.14.0 as a dev dependency. The [README](../README.md#tools-for-checking-what-you-build) has the full table.

| Command | What it does |
| --- | --- |
| `npm run check` | Now also runs lint on `example/` and `tokens/`. |
| `npm run lint -- <files or *.md>` | Flags typed colours and font names, components reading the palette, `clamp()` font sizes that grow more than 2.5×, typed durations and missing reduced-motion rules. Roles defined in `:root` or `[data-theme]` may point at the palette; nothing else may. Add `/* lint-allow <rule> */` on a line to keep a deliberate exception. |
| `npm run review -- <pages>` | Drives Chrome through the DevTools protocol. On the VPS, set `CHROME_PATH` to a Chromium binary. It takes screenshots in each theme and width, plus forced colours, reflow at 320px, text spacing and reduced motion. It also runs axe-core and checks focus at each Tab stop. It writes `review/<timestamp>/index.html` and `record.md`. `review/` is ignored by Git. |
| `npm run palette`, `icons`, `assets`, `freshness` | Chart palettes, icons against `icons/style.json`, asset provenance and licences, and link and date freshness. |

`npm audit` reports 4 moderate warnings in glob and minimatch. Both come in through Style Dictionary, are used only at build time, and were there before axe-core was added.

## 3. For you in the sketchbook

- [ ] `build.mjs` now writes a `Generated from tokens/sketchbook.tokens.json` header at the top of `docs/tokens.css`. Lint uses that line to skip generated files.
- [ ] `node tools/lint.mjs docs` reports 23 findings:
  - 22 are `font-literal` in `docs/plates.css`. They're probably intentional type specimens. Either add `/* lint-allow font-literal */` on those lines or use font tokens.
  - 1 is `rgb(0 0 0 / .48)` in `docs/book.css:66`.

  It's your call how to handle them.
- [ ] Some snippets in the sheets changed. Sync any study that copied them:
  - GRAPHICS: the brand-language snippet now uses `--gradient-from`, `--gradient-to` and `--highlight`, defined in `:root`.
  - ILLUSTRATION: `--ill-paper` is now `var(--palette-paper)`.
  - PHOTOGRAPHY: `--scrim` is now `color-mix(in oklab, var(--palette-carbon) 75%, transparent)`, and the glass panel derives from it.
- [ ] Consider mentioning the tools in `docs/references.js` or `docs/toolkits.js`.

## 4. Design Tokens format

- Stay on [2025.10](https://www.designtokens.org/TR/2025.10/format/), a Final Community Group Report published on 28 October 2025.
- The [living draft](https://www.designtokens.org/TR/drafts/) is dated 8 September 2026 and marked as a preview not to implement. Its pages are still titled 2025.10.
- Tokens may now be written in OKLCH. `contrast.mjs` reads `oklch`, the `none` keyword and a `hex` fallback.
- Name resolver files `*.resolver.json`.
- Give `$extensions` keys a reverse-domain name, such as `com.example.spring`.

## 5. Coming next from Claude (please don't start these)

- `CRAFT.md`: taste, craft and inspiration
- `WRITING.md`, `CHANNELS.md` and `PERFORMANCE.md`
- `evals/cold-start.md` and `evals/taste-rubric.md`
- Governance and one agent loop in `FIELD-GUIDE.md`, plus right-to-left notes in the icon and layout sheets

Once `CRAFT.md` lands, the sketchbook will want a "craft" topic in `docs/manual.js`. That's yours. A request will follow in the next handoff.

## Rules that still apply

- Nothing client-specific goes in this repository. Keep the example generic.
- Fetch and rebase before every push. Two sessions push to `main`.
- Never overwrite or delete earlier work to redo it. Write a new file or folder.
