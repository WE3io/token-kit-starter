# Handoff: feedback from a real brand-book build, 1 December 2026

- **From:** a Claude session that built a client's brand book from this starter, in the client's private repository
- **To:** the session working on `WE3io/token-kit-starter` (Claude or Codex). Fetch first, because both push there.
- **Base:** starter `main` at `be08fdc`
- **Patch:** `2026-12-01-starter-prompts.patch`, which the owner will attach. It is generic and holds no client names, values or text. It touches `docs/manual.js`, `docs/plates.js`, `docs/toolkits.js`, `docs/spreads.js` and `docs/product-studies.js`, and `npm run check` passes.

Filed in the starter on 1 December 2026, with the owner's name replaced. The patch was applied as written.

---

We built a real brand book from this starter: one topic at a time, in conversation, with the owner reviewing on a phone and an agent editing `docs/content.js`. The work came out bland. It didn't use the research in the guides, because the book's own prompts had drifted from them, and nothing caught it. Make the starter better for the next person who copies it. File this note in `handoffs/` first.

## What the build showed

1. **The book's prompts contradicted or skipped the guides.** The agent followed the page, not the research.
   - Font families: the exercise and the worked example said to use one family in every job. TYPOGRAPHY.md "Choose a set for its purpose" says most systems need two families by job. The agent proposed one-family options until the owner caught it.
   - Colour: the exercise was "mix a scale from your primary". It skipped the palette layers, ramps, roles and "on" colours, and the colour wheel.
   - Voice: the purpose described tone, which contradicts WRITING.md's "voice stays, tone changes". Voice wasn't in the `primaryFiles` map at all, so its prompt linked PARTNER.md.
   - Logos treated clear space as a fixed gap rather than a unit from the mark. Positioning had no "For … Unlike …" template. Signatures skipped the dark-mode groups. The form rehearsal headed its error summary "Check your entry", where COMPONENTS.md says "There is a problem".
2. **Each "Discuss … with your LLM" prompt linked only one guide**, so the agent never read the section that held the method, such as TYPOGRAPHY.md#choose-a-set-for-its-purpose for fonts.
3. **Work in progress had no home in the book.** Options under review were built as proofs outside `docs/`, so the owner couldn't see them. The project then wrote a one-off renderer to show a shortlist on the topic page. Every topic needs a way to show three to five candidates live while a decision is open.
4. **Font auditions need the whole hierarchy.** The useful view set each candidate pairing as eyebrow, H1, lead, button, caption, H2, body, italic quote, H3, panel text and date label. Each line was labelled with its role and the family doing it, using real copy, with the font files in `docs/assets/` and their records.
5. **Feedback was slow to reach the screen.** The copy was deployed behind a test project and a preview branch, on a host that only deploys commits from the account owner (Vercel Hobby, private repository). A brand book needs a push to show up within about a minute.
6. **Colour count.** The owner's view: a brand needs a set, and three to four colours is about right. COLOUR.md's "The layers of a palette" already names primary, secondary, tertiary or accent, plus neutrals, with status and chart colours kept apart. "Start small" then defers secondary and tertiary until "a real surface needs them", and the book's prompts followed that.

## Do this

1. **Apply the patch.** Review it, then `git apply` it. It rewrites each topic's exercise, worked-example question and tool steps where they skipped or contradicted their guides. It also adds a `guides` list (one to three links with anchors) to each topic in `manual.js`, which the conversation starter lists. Run `npm run check`, then open the book and read the Discuss prompts for Font families, Colour and Tone of voice.
2. **Stop the drift from coming back.**
   - Lint: every topic in `manual.js` has one to three `guides`, each file exists, and each anchor matches a heading.
   - Add an eval (`evals/prompt-alignment.md`): a fresh session reads each topic's purpose, exercise, worked-example question and tool steps against its guides, and lists contradictions and omissions. Run it before each release and keep the results in `evals/results/`.
   - Add a maintenance rule: when a guide's method changes, update its topic's prompts in the same commit.
3. **Settle the colour count, then build the on-ramp.**
   - Research the number. Look at Material 3's roles (primary, secondary, tertiary, neutral, neutral variant, error), two or three other public design systems, and how brand guidelines present their core palette. Cite sources.
   - Evidence so far, checked 1 December 2026:
     - No measured study of "palette size on well-designed sites" turned up.
     - Logos: [Adobe's analysis of the top 100 brands by value](https://business.adobe.com/au/blog/basics/what-brand-colors-can-reveal-about-your-business) reports that 95% use one or two colours.
     - Raw CSS: the [Web Almanac 2019](https://almanac.httparchive.org/en/2019/css) found pages using dozens of distinct colours (a median of about 50, which may count text colours only). That's ad hoc tints and greys, not a designed palette.
     - Design systems: Material names three brand roles plus neutrals and error. [Polaris](https://polaris-react.shopify.com/design/colors/palettes-and-roles) and [Atlassian](https://www.atlassian.design/foundations/color) use one brand colour plus neutrals and semantic roles.
     - Practitioner guidance converges on one or two primaries, two to four supporting colours, and neutrals.
     - A widely repeated figure, "71.5% of sites use two dominant colours", traces to a page that has no such study. Don't use it.
   - My proposal to test: three brand colours (primary, secondary, and an accent that can be the action colour) plus one neutral family tinted towards the primary. Status and chart colours stay separate. The brand book decides the whole set up front, and the kit can still be built in stages.
   - Confirm the number with the owner before you change COLOUR.md. Then reconcile "The layers of a palette" with "Start small".
   - Rewrite the Colour topic as an on-ramp of four steps: primary, neutral, secondary, accent. Each step names its job, gives one action in the colour study and one check: contrast pairs at 4.5:1 and 3:1, a colour-vision simulation and the 60–30–10 balance.
   - Let the colour study hold the whole set at once.
4. **Give each topic an "options under review" state.** Add a generic content field that renders three to five candidates live on the topic page. Choosing one records it, and the rest go to `tried`. Start with Font families as the pairing audition described in point 4 above.
5. **Add "Publish your copy" to the README.** Recommend one branch, with `docs/` served directly: GitHub Pages as this starter does, or a host owned by whoever pushes. Warn about hosts that only deploy commits from the account owner, and about staging behind a preview branch.
6. **Report back:** what changed, what's still open and the commits. Keep client names and content out of the starter.
