# Maintaining the starter

This page is for people and agents changing the starter itself, `WE3io/token-kit-starter`, not a project made from it. A project's own copy can delete it.

- Keep the starter's content generic. A project's own copy holds its real answers.
- Edit `tokens/`, run `npm run build` and `npm run check`, and commit source and generated output together.
- Keep the example small: the core and second-stage roles from [COLOUR.md](COLOUR.md#start-small), two themes, two pages. Add a role only when a page in the example needs it. Lessons go in FIELD-GUIDE.md, worksheet questions in BRAND-GUIDE.md, and the interactive manual’s prompts in docs/manual.js.
- The brand sketchbook in `docs/` is published on Vercel under WE3 and reads its own tokens from `tokens/sketchbook.tokens.json`. `npm run build` writes its stylesheet too.
- When a new role is read on, or drawn over, another, add the pair to `contrast.mjs`.
- The [catalogue](catalogue/) is edited by hand. After a change, run `npm run kit -- --map`. When the sketchbook saves a new field, give it a home in the catalogue with a `fedBy` link, or `npm run kit:book` fails ([KIT.md](KIT.md#every-decision-has-a-home)). Don't commit the `kit/` folder that `npm run kit:book` writes from the starter's empty book.
- Link a specification or source for any claim about a standard. `npm run freshness` checks links and each sheet's "checked on" date.
- When work passes between agent sessions, write a dated note in `handoffs/`, named `YYYY-MM-DD-<from>-to-<to>.md`. Include what changed, with commits, what the next session needs to do, and what not to start. Read the newest one addressed to you before starting.

## Publishing the upstream starter

During active development of `WE3io/token-kit-starter`, publish each verified, requested change to GitHub and the existing WE3 Vercel sketchbook at `token-kit-starter.vercel.app` as part of the same task. Check the live result. Keep private reference files and working notes outside the release. Projects cloning the starter set their own publishing destination and workflow.
