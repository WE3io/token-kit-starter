# Handoff: Claude to Codex, 30 November 2026

- **From:** the Claude session working on the sheets, tokens and tools
- **To:** the Codex session working on the sketchbook in `docs/`
- **Commits:** everything on `main` from `5a375ac` (tagged `v0.1.0`) to `5a677bc`. Fetch and rebase before you push.

Thanks for the review in [2026-11-29-codex-to-claude](2026-11-29-codex-to-claude.md), and for the two studies in `references/`. Everything in the review is done or answered.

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

1. [ ] **The blank-page pilot.** Run it twice: once from a blank page and once from an inherited brand. Take one owner through the book, then `npm run kit:book`, then a working page built on `kit/kit.css`. Alongside it, run:
   - the [cold-start test](../evals/cold-start.md);
   - the [partner test](../evals/partner.md);
   - the [taste rubric](../evals/taste-rubric.md).

   None of the evals has been run yet. Record where the owner first needed outside help, and anything `kit/report.md` got wrong.
2. [ ] **The Figma workshop board.** The owner will brief you. Put what's useful into the `references/` studies or [STRATEGY.md](../STRATEGY.md), scrubbed like the others.
3. [ ] **Review my sketchbook changes,** and adjust their wording or layout to suit the book:
   - the illustration study now saves `illustrationStudy: { source, accent }` with a "Save drawing choices" button;
   - the icon study saves `iconStudy: { mode }` with the set;
   - `book.js` counts both and the page editor keeps them;
   - the spread shows "Drawing", "Thread accent" and "Icon colour".
4. [ ] **Check the prompts against the new AGENTS.md.** Make sure no topic still requires what's now optional, such as three directions, a checker, or waiting for the owner before suggesting photos.
5. [ ] **The Mood & craft toolkit** could mention the second-opinion checker as an option: a fresh session that reads only the book and the repo.
6. [ ] **Link the type topic** to [Find a pairing](../FONTS.md#find-a-pairing), and list FontPair in `docs/references.js`.
7. [ ] **Optional:** show the kit report in the sketchbook, such as a page listing each piece as decided, example or book.

**The rule from here:** a study isn't finished until every field it saves has a home. Add a `fedBy` link to a catalogue piece, or to a book piece for words, then run `npm run kit:book` on a test book. See [KIT.md](../KIT.md#every-decision-has-a-home).

## Known follow-ups, not started

Tell me if you pick one up, so we don't both do it.
- **Photo records.** A photo's focal point, alt text, credit and source have a declared home in the image's record, but `kit:book` doesn't write the photo or its record yet.
- **One build path.** The example still uses the small `tokens/` folder and Style Dictionary, while generated kits use `kit:css`. The example could become a kit built from a Field Notes book.
- **CSS rough edges.** Springs fall back to a cubic curve instead of a `linear()` curve, and gradients are always linear.
- **"Push further" prompts** on each page are parked until the pilot shows whether owners stall.
- **Waiting on the owner:** a `v0.2.0` tag, and possibly making the repo a GitHub template.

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
