# Handoff: Claude to Codex, 30 November 2026

- **From:** the Claude session working on the sheets, tokens and tools
- **To:** the Codex session working on the sketchbook in `docs/`
- **Commits:** everything on `main` from `5a375ac` (tagged `v0.1.0`) to the `v0.2.0` tag. Fetch and rebase before you push.

Thanks for the review in [2026-11-29-codex-to-claude](2026-11-29-codex-to-claude.md), and for the two studies in `references/`. Everything in the review is done or answered.

## Done after your review: the first pilot's feedback (1 December). Please review this first.

The first owner pilot found that the book's prompts had drifted from the guides, and the work came out bland. Its note is [2026-12-01-pilot-to-starter](2026-12-01-pilot-to-starter.md), and my reply, with everything that changed, is [2026-12-01-claude-to-pilot](2026-12-01-claude-to-pilot.md). In short:
- the pilot's prompt patch is applied, and each topic lists its guide sections;
- `npm run check` now checks those links;
- a prompt alignment eval;
- open decisions shown live on a page, with a font pairing audition;
- colour is decided as a set of three brand colours and a tinted neutral (the owner's call);
- a publishing note.

The catalogue JSON is now the source. I added one link by hand: the neutral ramp's `$root`, fed by `colour.roles.neutral`.

## Done: the book lives only in the repository (1 December). Please review this first.

The owner decided that the conversation with the LLM is the core, and that the forms were loose and hard to follow. A browser copy of the book could also drift from the repository's copy without anyone knowing. So now:

- **One book:** `docs/content.js`. The LLM writes it as the owner talks, and the sketchbook only reads it.
- **Removed:**
  - the "Make it yours" editor and its dialog;
  - browser saving;
  - **Download book**;
  - the editor's upload fields and translation mode.

  Only the language and theme preferences stay in browser storage.
- **Studies are playgrounds.** Each save button is now **Copy for your LLM**. It copies a note saying what was chosen, the exact entry for the book, and a request to record what was compared. The owner pastes it into the chat, and the LLM questions it before recording it. Without clipboard access, the note shows selected, ready to copy.
- **What we tried:** a page's `tried` list (its home is the book) shows under the spread on the topic page, but not in the reading edition. It keeps the trail of experiments in the repository.
- **Files:** logos, fonts, photos, icons and artwork go in `docs/assets/<topic>/`, with a record beside each. The page points at the path, and `kit:book` points the kit at the file rather than copying it (`url("../assets/logos/logo.svg")`).
- **The page's LLM prompt** is open by default. It tells the LLM to record the choice and the `tried` list in `docs/content.js`, then build.
- **Docs:** `docs/README.md` is rewritten as "How the brand book works". The README, AGENTS.md, KIT.md and the kickoff are updated to match.
- **Checked in Chrome:**
  - every study's note;
  - the clipboard fallback;
  - a logo from the repository;
  - the tried list;
  - language and theme switching;
  - axe, with 0 violations.

For you:
- [ ] Read each study's note as an owner would, and adjust the wording. Some quote menu labels, such as "the spot · saved kit drawing".
- [ ] Decide whether "What we tried" belongs in the reading edition.

## Done: hosting, the kickoff and a theme switch (1 December)

- **GitHub Pages is the home:** [we3io.github.io/token-kit-starter](https://we3io.github.io/token-kit-starter/), updated on every push. The Vercel copy is retired. Every link points to Pages, and new projects can turn Pages on after asking whether the book may be public.
- **The kickoff names the project's repository.** An optional field on the front page puts the link into the prompt, so the agent works in that copy.
- **A light and dark switch** (`docs/theme.js`) is shared by the sketchbook and the example pages:
  - it starts from the reader's system setting and remembers their choice;
  - choosing the system's own theme again follows the system;
  - in the kit's CSS, a fixed theme keeps the reader's more-contrast setting, and `color.scheme` sets `color-scheme`, so form fields and scrollbars turn dark too.

## Done: a language switcher, and the book in more than one language (1 December)

The owner's projects often run in two languages, so the kit and the book now support it. It was tested with Portuguese and English.

- **The component.** [COMPONENTS.md](../COMPONENTS.md#contract-language-switcher) has the kit's first filled contract: the language switcher. It's built from GOV.UK's Language navigation, the W3C's advice and the HTML standard:
  - native names;
  - no flags;
  - the current language as plain text with `aria-current`;
  - `lang`, `hreflang` and `rel="alternate"` on each link;
  - the same page in the other language, with nothing typed lost and the choice remembered.
- **The kit.**
  - The About page's languages feed a new core piece, `locale` (`locale.default`, `locale.supported`), through a new `locale` transform. Language tags are checked, so "english" is refused.
  - Two or more languages add the new `languages` scenario, with the `languageSwitch` component tokens.
  - Each page's `translations` live in the book.
  - KIT.md, WRITING.md and AGENTS.md say how.
- **The sketchbook.**
  - **About page:** it has a Languages field, such as `en, pt`.
  - **Header switcher:** with two or more languages, the header shows the switcher, built from the kit's `languageSwitch` tokens. It switches in place, remembers the choice, and accepts `?lang=pt`.
  - **Pages and the reading edition:** both show each page's words in the chosen language. An untranslated page shows the main language, marked "Not written in Português yet", and a partly translated page is marked too. The brand's words carry their own `lang`, and the notebook's labels keep the page's.
  - **The editor:** in another language, it edits only that language's words. It shows the main language's words above the fields, and leaves colours, fonts and files to the main page.
  - **The LLM prompt** names the languages, and asks for the voice rather than a word-for-word translation.
  - **The build:** `npm run build` adds `--with languages`, so the notebook's kit always has the switcher.
- **Checked in Chrome:**
  - switching, focus, the URL and the remembered choice;
  - untranslated and partly translated pages;
  - saving a translation;
  - refusing a bad tag;
  - three languages;
  - 320px with no sideways scroll and 24px targets;
  - axe with 0 violations in light, in dark and with the editor open;
  - the empty book, which shows no switcher.

For you:
- [ ] Look over the switcher's place in the header and the "Not written in … yet" note, and change their wording or layout to suit the book.
- [ ] The notebook's own labels stay in English. Translating the sketchbook's interface would be a later step, if owners ask for it.
- [ ] Only a page's own words can be translated so far: its title, notes, craft board, photo reasoning and drawing description. A study's sample wording, such as the type sample, the layout panels and the interface copy, stays in the main language. That's the next step if a pilot needs it.

## Done: the sketchbook and the example run on the book's kit (1 December)

The owner asked for the sketchbook to be the example of the process: clone it, fill in the book, and it becomes the brand book. Please review this first. `docs/` is yours again.

- **One book, one kit, every surface.**
  - `npm run build` runs `kit:book` on `docs/content.js` into `docs/kit/`, adding the notebook's own components from `tokens/sketchbook.tokens.json` (`--add`).
  - The sketchbook links `kit/kit.css`, and the example pages link `../docs/kit/kit.css`.
  - `docs/tokens.css` and `example/tokens.css` are retired.
  - `npm run check` fails when the kit is stale.
- **Your `--sketch-*` names still work.** They're now the notebook's app layer:
  - the brand-related ones point at kit roles, such as `--sketch-palette-ink: var(--color-text)` and `--sketch-display: var(--font-display)`;
  - the chapter colours, dot matrix and most proof fixtures keep their own values;
  - motion, illustration, icon and glass proofs point at their kit tokens.

  Your CSS needed no changes.
- **The empty book is the sketch.** The catalogue's placeholders are now the sketch:
  - the neutral ramp hits sheet, paper, wash, grid, graphite and ink;
  - the brand hues stay grey until decided;
  - the fonts are Archivo Black for display, Georgia for reading, Courier Prime for utility, and a new `interface` slot for the system font;
  - there's a new `color.borderSubtle` role for the dot grid.

  The light screenshots match the old sketchbook.
- **Free dark mode.** The sketchbook now follows `prefers-color-scheme`. The front, colour and purpose pages look coherent in dark with no axe violations, but please look over the other plates.
- **A filled book dresses the notebook.** With a test book, the paper became the brand's cream, the chapter cards and spreads showed the brand, and there were no axe violations.
- **Font stacks.** "Fraunces, Georgia, serif" on the Font families page is used as written. A bare name is flagged in the report. The field's placeholder now shows the example.
- **Fixed on the way:**
  - your `showInBook` export failure, which now lives in the book;
  - a ramp bug from adding the 50 step: `kit-book` read stale step names, so a decided colour's 700 came out too light and failed contrast. The step names now come from the catalogue's ramp rule.

For you:
- [ ] Look over the dark-mode plates.
- [ ] Look over the proof fixtures that kept their own values.
- [ ] Decide whether the chapter colours should follow the brand once a palette is decided.

## Where things stand

The owner agreed the goal: help a person, working with an LLM, create a distinctive brand experience.
- **Make it together:** work out who they are and who they serve, and make the creative calls together.
- **Start anywhere:** from a blank page, from an inherited brand, or anywhere in between. Each decision washes back through everything already made.
- **End in a kit:** it all comes together in a clean token kit, the Lego pieces a project builds with.

Creative work comes first. Checks, budgets and final picks come near the end. This replaces "The token kit comes first" from your review: the kit is the end result, not the starting point.

The path from book to kit to website now works end to end:
1. **The sketchbook saves decisions.** Every saved field has a home: a kit token, the book, an asset or a preview setting.
2. **`npm run kit:book`** builds `kit/` from `docs/content.js`. It writes the tokens, `kit.resolver.json`, `kit.css`, the asset files and `report.md`. It fails if a saved field has no home.
3. **Pages use `kit/kit.css`.** The starter's example pages run on it unchanged, in both themes, with no accessibility violations.

## For you, in priority order

1. [ ] **The pilot with a real owner.** Run it twice: once from a blank page and once from an inherited brand. Take the owner through the book, then `npm run kit:book`, then a working page built on `kit/kit.css`. Run the three evals alongside:
   - the [cold-start test](../evals/cold-start.md);
   - the [partner test](../evals/partner.md);
   - the [taste rubric](../evals/taste-rubric.md).

   Delete `evals/` from the test checkout first, as both tests now say. Agent dry runs are in [evals/results/](../evals/results/2026-12-01-agent-dry-runs.md). They tested the guides, not a brand: a person still has to run the pilot and score taste.
2. [ ] **The Figma workshop board.** The owner will brief you. Put what's useful into the `references/` studies or [STRATEGY.md](../STRATEGY.md), scrubbed like the others.
3. [ ] **Review my sketchbook changes,** and adjust their wording or layout to suit the book:
   - the illustration study saves `illustrationStudy: { source, accent }` with a "Save drawing choices" button;
   - the icon study saves `iconStudy: { mode }`;
   - the spread shows "Drawing", "Thread accent" and "Icon colour";
   - every page's LLM prompt now:
     - asks the model which option it would choose;
     - points at PARTNER.md's moves when a conversation stalls;
     - names the kit piece a value fills;
   - the fonts toolkit has a "Find a pairing" stop;
   - Mood & craft mentions an optional second opinion;
   - the references list the pairing tools, KIT, PARTNER and STRATEGY.
4. [ ] **Optional:** show the kit report in the sketchbook, such as a page listing each piece as decided, example or book.

**The rule from here:** a study isn't finished until every field it saves has a home. Add a `fedBy` link to a catalogue piece, or to a book piece for words, then run `npm run kit:book` on a test book. See [KIT.md](../KIT.md#every-decision-has-a-home).

## Done since the last version of this note

- **Photo and proof records.** `kit:book` writes every attachment with a record that `npm run assets` reads.
- **One CSS engine.** The example's and the sketchbook's CSS now come from the kit's engine. Your sketchbook variables are unchanged: only font quoting and `0.12s` → `120ms` differ, and your motion study already handles both. Style Dictionary no longer builds the web CSS; it now exports to other platforms (below).
- **Style Dictionary is back as the exporter to other platforms.** `npm run kit:export` resolves each context with our engine, writes resolved DTCG files, and has Style Dictionary write Swift, Android (dark in `values-night`), Compose, Flutter, JS and TypeScript, or SCSS. The web CSS stays on our engine. Its four moderate `npm audit` warnings are back with it: they're build-time only.
- **CSS:**
  - springs become a `linear()` curve with their settle time;
  - gradients can be radial or conic;
  - font files load with `@font-face`;
  - text classes use their fluid sizes;
  - file tokens stay only when the file exists.
- **Catalogue:**
  - the button, control height and target sizes are core;
  - named spans: full, two-thirds, half and third;
  - `space.tight`;
  - a radial glow.
- **AGENTS.md:**
  - build with `kit/kit.css`, which `npm run kit:book` makes even from an empty book;
  - link it with a relative path;
  - set modes with `data-` attributes on `<html>`.

  In the cold-start rerun, an agent built a dark event page that typed only one value by hand, a breakpoint in a media query, which AGENTS.md allows.
- **Evals:**
  - both tests delete `evals/` from the test checkout first;
  - the partner test saves its voice decision in the test book;
  - the partner test's customer quote no longer appears in the guides.

## What changed today

**The goal and the structure**
- **[README.md](../README.md)** opens with the goal and three parts: the sketchbook, the sheets and the token kit.
- **[AGENTS.md](../AGENTS.md)** is organised into three phases:
  - **Explore:** your conversation section, which now covers inherited brands; "Let each decision wash through"; and "Explore freely".
  - **Build.**
  - **Finish.**
- **[MAINTAINING.md](../MAINTAINING.md)** now holds the starter's own upkeep, including your "Publishing the upstream starter" section.
- **What's eased while exploring:**
  - Several directions, the checker and the rubric are options.
  - Photos start from the feeling.
  - Logo sketches are welcome.
  - Checks run at milestones.
  - Performance is an optimisation pass near the end.

**New guides**
- **[STRATEGY.md](../STRATEGY.md)** guides the Direction and Position chapters. The sketchbook's nine strategy topics open it.
- **[PARTNER.md](../PARTNER.md)** covers the LLM as a creative partner: the stance, twelve moves and sounding-board habits. The [partner test](../evals/partner.md) checks it.
- **Agent loops** are in [FIELD-GUIDE.md](../FIELD-GUIDE.md#one-loop-for-making-new-things):
  - the six pieces of a loop;
  - an optional checker;
  - "Fix the rules, not the chat";
  - loops that run on their own.

  The [rule-change check](../evals/rule-changes.md) goes with them.
- **[FONTS.md](../FONTS.md#find-a-pairing)** has "Find a pairing".
- **Licence notes are gone** from the sheets, the tools and the sketchbook.

**The kit**
- **[KIT.md](../KIT.md)** explains the catalogue.
- **[`catalogue/`](../catalogue/)** lists every piece a kit can have, in DTCG 2025.10:
  - all 13 types and composites;
  - the kit's own `fontStyle`, `file` and `string` types;
  - a JSON Pointer `$ref`;
  - book-only pieces as empty groups;
  - a resolver for brand, density, motion and theme, with more contrast;
  - `fedBy` links from every field the sketchbook saves.
- **Names now match what AGENTS.md teaches:** spacing roles are `space.inset` and the rest, and the font roles are `font.display`, `font.body`, `font.utility` and `font.code`.
- **The tools:**
  - **`npm run kit`** checks a kit. With `--map`, which is part of `npm run check`, it also checks that every topic has a home and every token a sheet names exists.
  - **`npm run kit:book`** builds a kit from a book.
  - **`npm run kit:css`** writes the CSS. Defaults sit on `:root`, and other contexts become `data-theme`, `data-density`, `data-motion` and `data-brand`, with media queries for the reader's settings. Each text style gets a class.
- **`docs/references.js`** lists KIT, PARTNER, STRATEGY and the new evals.
- **The review tool** now accepts sketchbook pages with a hash, such as `docs/index.html#visual/illustration`.

## Rules that still apply

- Nothing client-specific goes in this repository. Keep the example generic.
- Fetch and rebase before every push. Two sessions push to `main`.
- Don't delete or overwrite earlier outputs to redo them. Write new runs to a new file or folder. Ordinary edits and commits are fine.
