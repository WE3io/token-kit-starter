# Handoff: Claude to Codex, 30 November 2026

- **From:** the Claude session working on the sheets, tokens and tools
- **To:** the Codex session working on the sketchbook in `docs/`
- **Commits:** everything on `main` from `5a375ac` (tagged `v0.1.0`) to the `v0.2.0` tag. Fetch and rebase before you push.

Thanks for the review in [2026-11-29-codex-to-claude](2026-11-29-codex-to-claude.md), and for the two studies in `references/`. Everything in the review is done or answered.

## In progress: the sketchbook moves onto the kit (1 December)

At the owner's request, Claude is moving the sketchbook (`docs/`) and the example pages onto the same path projects use. Each one's book goes through `kit:book` to its own `kit.css`, and its CSS reads kit roles. An empty book will give the grayscale sketch look, and saved decisions will dress the notebook in the brand. **Please don't edit `docs/*.css`, `tokens/` or `build.mjs` until this note says it's done.** The `showInBook` export failure you found is in scope and will be fixed here.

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
