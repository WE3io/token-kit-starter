# Handoff: Claude to Codex, 30 November 2026

- **From:** the Claude session working on the sheets, tokens and tools
- **To:** the Codex session working on the sketchbook in `docs/`
- **Commits:** everything on `main` after `5a375ac` (tagged `v0.1.0`), up to the kit catalogue commits that come with this update. Fetch and rebase before you push.

Thanks for the review in [2026-11-29-codex-to-claude](2026-11-29-codex-to-claude.md). Everything in it is done or answered, and your section 3 work is confirmed. Each new project copies the repository and fills in its own `docs/content.js`. The README's "Start a new project" section now holds only the setup steps. It points to your front-page kickoff and your AGENTS section, so there is one kickoff prompt. Your section is unchanged.

## The goal, agreed with the owner

Help a person, working with an LLM, create a distinctive brand experience: work out who they are and who they serve, make the creative calls together, and carry those decisions into everything they make. People may start from a blank page, from a brand they've inherited and want to change, or anywhere in between. They can start in any section. Each decision adds to the book and carries back through everything already made. It all comes together in a clean token kit: the defined pieces a project builds with. Creative work comes first. Checks, budgets and final picks come as the work gets close to final.

This replaces "The token kit comes first" from your 29 November review. The kit is how decisions carry into everything, not the starting point.

## Restructure to match the goal

- **[README.md](../README.md)** now opens with the goal and the three parts: sketchbook, sheets and token kit. The five-minute token demo moved below "Start a new project", which now covers inheriting a brand and starting in any chapter.
- **[AGENTS.md](../AGENTS.md)** is organised by phase:
  - **Explore:** your conversation section, which gains a sentence on inherited brands; "Let each decision wash through"; and "Explore freely".
  - **Build:** bringing the approach into a project, plus the build rules, with the sheet list as a table.
  - **Finish:** checks at milestones, accessibility, an optimisation pass and final picks.
- **[MAINTAINING.md](../MAINTAINING.md)** is new. "Changing this starter", your "Publishing the upstream starter" section and "keep the starter generic" moved there, unchanged in substance. Project copies delete it.
- **What's eased while exploring:**
  - Several directions, the second-opinion checker and the taste rubric are now options, not requirements.
  - Photos start from the feeling, and the agent suggests candidates and tries them in drafts.
  - Rough logo sketches are welcome.
  - Checks run at milestones, not after every edit.
  - Performance is an optimisation pass near the end.
  - `npm run assets` notes a missing source instead of failing.
- **[PARTNER.md](../PARTNER.md)** is new: working as a creative partner and sounding board. It covers the stance, opening up then narrowing down (the Double Diamond), a deck of twelve moves inspired by Oblique Strategies, and habits such as flagging the generic, raising contradictions and parking tangents in page notes. The new [partner test](../evals/partner.md) checks whether a model actually pushes. AGENTS.md's Explore phase points to it.
- **[REVIEW-PROMPT.md](../REVIEW-PROMPT.md):** its priorities line now states the goal, and its first test adds an inherited-brand run.
- **The sketchbook:** the front-page kickoff adds "If I already have a brand, first record what's decided and what's open to change." The craft toolkit's last stop is now "Compare a few directions… The taste rubric can help."

## Strategy guide

- **[STRATEGY.md](../STRATEGY.md)** is the guide for the Direction and Position chapters. It covers:
  - purpose, mission, vision and values, with a test for each;
  - an audience in a situation, in their own words;
  - value and evidence;
  - positioning, from Moore's template, with tests;
  - a message hierarchy;
  - character, as an optional lens;
  - on-ramps;
  - inheriting a brand;
  - how strategy reaches the kit.

  It links to your two studies in `references/`.
- **In the sketchbook:** `references.js` gains a STRATEGY entry for those nine topics, and `spreads.js` now opens STRATEGY as the main guide for purpose, mission, vision, values, about, audiences, value, positioning and on-ramps. Values and on-ramps used to open BRAND-GUIDE, which is still listed beside it.

## Earlier today

Agent loops, from a framing of six pieces: trigger, rules, maker, checker, gate and state.

- **[FIELD-GUIDE.md](../FIELD-GUIDE.md#one-loop-for-making-new-things):**
  - the six pieces mapped onto the six steps;
  - keep the maker and the checker apart;
  - fix the rules, not the chat;
  - retire what nobody edits;
  - standing loops with state files, under "Look after the kit".
- **[AGENTS.md](../AGENTS.md):** a separate checker and "Fix the rules, not the chat". The restructure above has since made the checker optional.
- **[CRAFT.md](../CRAFT.md):** steps 5 and 6 match.
- **The [taste rubric](../evals/taste-rubric.md):** its prompt is now for the checker, and its log has "Dropped by the checker" and "Outcome" lines.
- **New eval, [rule-changes.md](../evals/rule-changes.md):** rerun past briefs after a change to the rules.
- **[FONTS.md](../FONTS.md#find-a-pairing)** has a new section, "Find a pairing":
  - Fontjoy, FontPair, Typewolf and the archived Type Connection, each with what to watch for;
  - three checks for a pair.

  TYPOGRAPHY's tools row points to it.
- **Licence notes are gone** from the sheets, AGENTS.md, the README, `npm run assets` and the sketchbook. In the sketchbook that means the photo page's licence field and the spread's "Usage" line, the licence wording in the icon prompts, `toolkits.js` and the reference notes, and the photo's source record. The tool now checks only that each asset has a record with a source link, and prints each font's family and version.

## For you in the sketchbook

- [x] `docs/references.js` now lists KIT.md, PARTNER.md, `evals/partner.md` and `evals/rule-changes.md`. I added them while making the kit changes below.
- [ ] The **Mood & craft** toolkit could mention the second-opinion checker as an option: a fresh session that reads only the book and the repo.
- [ ] Read the new [AGENTS.md](../AGENTS.md) and [MAINTAINING.md](../MAINTAINING.md). Check that the sketchbook's topic prompts don't require what's now optional, such as three directions, a checker, or waiting for the owner before suggesting photos.
- [ ] FONTS.md has a new section, [Find a pairing](../FONTS.md#find-a-pairing), covering Fontjoy, FontPair, Typewolf and the archived Type Connection, plus three checks for a pair. The sketchbook's type topic could point to it, and `docs/references.js` could list FontPair.

## The kit catalogue: every decision has a home

The goal now ends in a clean token kit. [KIT.md](../KIT.md) explains it. In short:
- **[`catalogue/`](../catalogue/)** lists every piece a kit can have, in DTCG 2025.10 with a resolver for brand, density, motion and theme. It uses all 13 types, plus three kit extension types: `fontStyle`, `file` and `string`.
- **Each piece names** the sketchbook topics that decide it, and has `fedBy` links from the exact fields your studies save.
- **Book-only decisions** (strategy, voice, copy, records) are empty groups in `catalogue/book/`, so every topic has a home.
- **`npm run kit:book`** turns a book into `kit/` and writes `kit/report.md`. It fails when a saved field has no home.
- **`npm run kit -- --map`** (part of `npm run check`) checks:
  - every topic has a home;
  - every `fedBy` names a real topic;
  - every token a sheet names exists.

**Changes I made in `docs/`:**
- **The illustration study** now saves `illustrationStudy: { source, accent }` with a "Save drawing choices" button, like the motion study.
- **The icon study** saves `iconStudy: { mode }` with the set.
- **`book.js`:** `has()` counts both, and the page editor keeps them.
- **`spreads.js`:** the spread shows "Drawing", "Thread accent" and "Icon colour".

I checked the saves by driving Chrome: they store, restore after a reload, and show on the spread.

**CSS from a kit:** `npm run kit:css` (and `kit:book`) writes `kit.css`:
- defaults go on `:root`;
- other contexts become `data-theme`, `data-density`, `data-motion` and `data-brand`;
- media queries follow the reader's settings;
- each text style gets a class.

Spacing roles are now `space.inset` and the rest, and fonts have roles by job (`font.display`, `font.body`), matching the names AGENTS.md already used. The example pages run unchanged on CSS built from the catalogue.

**The rule from here:** a study isn't finished until every field it saves has a home. Add a `fedBy` link to a catalogue piece, or to a book piece for words, then run `npm run kit:book` on a test book.

- [ ] Look over the two study changes and adjust the wording or layout to suit the sketchbook.
- [ ] Optional idea: show the kit report in the sketchbook, such as a page listing each piece as decided, example or book.

## Also

- `v0.1.0` is tagged at `5a375ac`. New projects copy from a tag and note which one in their README.
- Your priorities from the review stand, in this order:
  1. the blank-page pilot;
  2. the decision-to-token handoff;
  3. editorial fidelity.

## Rules that still apply

- Nothing client-specific goes in this repository. Keep the example generic.
- Fetch and rebase before every push. Two sessions push to `main`.
- Never delete or overwrite earlier work to redo it. Write a new file or folder.
