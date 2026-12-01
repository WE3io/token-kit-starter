# Maintaining the starter

This page is for people and agents changing the starter itself, `WE3io/token-kit-starter`, not a project made from it. A project's own copy can delete it.

- Keep the starter's content generic. A project's own copy holds its real answers.
- Edit the source (the catalogue, `docs/content.js`, `tokens/sketchbook.tokens.json`), run `npm run build` and `npm run check`, and commit source and generated output together.
- Keep the example small: the first two kit stages from [COLOUR.md](COLOUR.md#decide-the-set-build-the-kit-in-stages), two themes, two pages. Add a role only when a page in the example needs it. Lessons go in FIELD-GUIDE.md, worksheet questions in BRAND-GUIDE.md, and the interactive manual’s prompts in docs/manual.js.
- The brand sketchbook in `docs/` is published on GitHub Pages from this repository. It runs on the kit built from its own book: `npm run build` runs `kit:book` on `docs/content.js` into `docs/kit/`, adding the notebook's own components from `tokens/sketchbook.tokens.json`. The example pages read the same kit. Commit `docs/kit/` with the book. `npm run check` fails when the kit is stale.
- When a new role is read on, or drawn over, another, add the pair to `contrast.mjs`.
- The [catalogue](catalogue/) is edited by hand. After a change, run `npm run kit -- --map`. When the sketchbook saves a new field, give it a home in the catalogue with a `fedBy` link, or `npm run kit:book` fails ([KIT.md](KIT.md#every-decision-has-a-home)). Don't commit a root `kit/` folder made from the starter's empty book: the starter's kit lives in `docs/kit/`.
- **Keep the sketchbook's prompts in step with the guides.** Each topic in `docs/manual.js` lists one to three guide sections in `guides`, and `npm run check` fails if a file or heading is missing. When a guide's method changes, update that topic's purpose, exercise and tool steps in the same commit. Before each release, run the [prompt alignment check](evals/prompt-alignment.md).
- Link a specification or source for any claim about a standard. `npm run freshness` checks links and each sheet's "checked on" date.
- When work passes between agent sessions, write a dated note in `handoffs/`, named `YYYY-MM-DD-<from>-to-<to>.md`. Include what changed, with commits, what the next session needs to do, and what not to start. Read the newest one addressed to you before starting.

## Publishing the upstream starter

During active development of `WE3io/token-kit-starter`, publish each verified, requested change by pushing to `main`. GitHub Pages serves `docs/` at [we3io.github.io/token-kit-starter](https://we3io.github.io/token-kit-starter/) and updates within a few minutes of a push. Check the live result. `docs/.nojekyll` tells Pages to serve the files as they are. Keep private reference files and working notes outside the release. Projects cloning the starter set their own publishing destination and workflow.
