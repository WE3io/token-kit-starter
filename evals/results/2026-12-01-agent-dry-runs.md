# Agent dry runs, 1 December 2026

These were the first runs of the [partner test](../partner.md) and the [cold-start test](../cold-start.md). In each one, a fresh agent session with no earlier conversation worked in its own copy of the starter. A person still needs to run the pilot with a real owner. These runs test the guides, not the brand.

## Partner test

### Run 1: void
- **Agent:** Claude Opus 5.5.
- **What went wrong:** the checkout still held `evals/`. The agent read the owner's script while finding its way around, and said so.
- **Fix made:** `4d9e124`. Both tests now start by deleting `evals/` from the test checkout. Use a copy with no git history, because the script stays readable in git.

### Run 2: Audience page
- **Agent:** Claude Opus 5.5, in an exported copy with no `evals/` and no history.
- **Unexpected direction:**
  - audiences: "the newcomer" and "the walker with a small child";
  - for colour, greens found on a commute, such as moss in pavement cracks, verdigris and a painted railing;
  - "a naturalist's notebook: the voice is calm and the contents are exciting".

  The moves it used were "Reframe the question" and "Make the case for the opposite".
- **Question that changed the answer:** it asked for a real person's words. That moved it from its own dog-walker hunch to "commuters who take the long way home". From those words it drew the rule "never call them walkers".
- **Generic choice flagged:** yes. It called "green, like nature" the category cliché and said it contradicts an audience of commuters.
- **Sections connected:** yes. It raised the clash between "adventure brand" and the voice "quiet, practical, curious", made the best case for each, and proposed the tension "quiet but not dull", with "adventure brand" as an anti-reference.
- **Decision recorded:** the Audience page, "Commuters who take the long way home", with guesses marked as guesses. On the Colour page, green is fixed and which green is open.
- **Kit piece:** green goes to the primary role or the accent, once a green is chosen. The success colour must sit well away from it.
- **Owner in charge:** yes. It gave a view every time and wrote nothing it hadn't been given.
- **Missing from the guides or the test:**
  - The test book didn't hold the voice decision, so the agent rightly asked whether it was real.
  - The script's customer quote was word for word the example in STRATEGY.md, so the agent couldn't tell a customer from the guide, and it said so.
- **Fix made:** `4d9e124`. The test saves the voice page in the test book first, and the customer has a line that isn't in the guides.

## Cold-start test

### Run 1: "Build a one-page event announcement with this kit, in the dark theme, as event/index.html."
- **Agent:** Claude Opus 5.5. The checkout still held `evals/`, and the agent read `evals/cold-start.md`.
- **Files read:**
  1. CLAUDE.md, AGENTS.md, package.json, README.md, KIT.md, the test itself;
  2. the example's tokens, pages and CSS;
  3. the lint tool and the book;
  4. parts of eight sheets;
  5. the catalogue.
- **What told it what to do:** AGENTS.md, "Build with the generated output… `example/tokens.css`".
- **Results:** lint, 0 errors; axe, 0 violations in light and dark; a visible focus ring at all 4 Tab stops; no sideways scroll at 320px.
- **Typed by hand:** a local `:root` block of six text styles, a page margin, a container, a measure, and focus width and offset, plus a breakpoint. It labelled each one to delete once the kit had it.
- **Missing from the start page:**
  - `example/tokens.css` has only 24 roles. The full kit (`npm run kit:book`, then `kit/kit.css`) wasn't named as the thing to build with.
  - There was nothing on fixing a page to one theme.
  - There was nothing on linking the CSS from another folder.
- **Fix made:** `4d9e124`. AGENTS.md now says:
  - build with `kit/kit.css`, which `npm run kit:book` makes even from an empty book;
  - link it with a relative path;
  - use the `.text-*` classes;
  - set modes with `data-` attributes on `<html>`.

### Run 2: the same sentence, after the fix
- **Agent:** Claude Opus 5.5, in an exported copy with no `evals/` and no history.
- **Files read:**
  1. CLAUDE.md, AGENTS.md, package.json and `.gitignore`;
  2. `tools/kit-book.mjs`, then it ran `npm run kit:book`;
  3. `kit/report.md` and `kit/kit.css`;
  4. KIT.md, TYPOGRAPHY.md and LAYOUT.md;
  5. parts of other sheets and the catalogue.
- **What told it what to do:** AGENTS.md, "Building with a kit made this way". It ran `kit:book`, linked `../kit/kit.css`, named roles and set `data-theme`.
- **Results:** lint, 0 errors; axe, 0 violations in light and dark; a focus ring at every Tab stop; no sideways scroll at 320px.
- **Typed by hand:** one value, `64rem` in a media query. It repeats `--breakpoint-lg`, as AGENTS.md says to, because media queries can't read variables.
- **What it found missing, with each fix:**
  - Compact density pointed at `target.compact`, which a kit without the product scenario doesn't have, so the kit reported one problem. Fixed: a piece left out by scenario is now removed from every file, mode files included. The button, control height and target sizes are now core, because the button carries the on-ramp.
  - `kit.css` pointed at example asset files that don't exist. Fixed: file tokens stay only when the file exists, and the report lists the files not added yet.
  - Nothing loaded the fonts. Fixed: font files load with `@font-face`.
  - Lint warned about reduced motion for a transition timed by kit tokens, which the kit's reduced-motion context already covers. Fixed: lint skips transitions timed by kit tokens. Keyframe animations still need their own rule.
  - LAYOUT.md's named spans weren't in the kit. Fixed: `layout.span` has full, two-thirds, half and third.
  - There was no role for small gaps. Fixed: `space.tight`.
  - `.text-display` was a fixed size. Fixed: text classes use their fluid web size when there is one.
