# What we learned building a token kit

## Start from a real screen

Take a screenshot of one page that already feels right. Inventory the values that recur and identify the job each does. Two identical colours can mean different things. A selected tab and a warning may coincide in today's palette but need to change independently tomorrow.

Trace one choice from its source to something a visitor sees. In this starter the trace is **pine → action → primary link background**. The label has its own **on-action** role so it can stay legible when the background changes. The guide and example use the same link recipe.

## Choose the right home for a decision

| Decision | Where to put it | Example |
| --- | --- | --- |
| A raw material used by several roles | Foundation | A palette entry, a font family, a spacing step |
| A job that has meaning across screens | Semantic role | Text on a page, a focus indicator, a selected item |
| A stable detail specific to a repeated control | Component recipe, with a component token if consumers need to vary it | A compact field's inset or a navigation item's selected fill, referring to existing roles. [Components](COMPONENTS.md) |
| A composition or calculation | Layout or application code | A grid's column count at one breakpoint or the width of a progress bar. [Layout](LAYOUT.md) |
| Artwork or a font file | Asset library, with where each file came from | A wordmark SVG, an icon family, a font file. A font-family token still needs a loaded or installed font. [Finding fonts](FONTS.md) · [Logos](LOGOS.md) |

References point one way. Roles refer to foundations, and component tokens refer to roles. A button that refers to `palette.pine` directly skips the role each theme uses to change it, so the dark theme can't reach that button. Once a kit has component tokens, make the build fail when one refers to a foundation.

Bring a wireframe in for its content, structure and behaviour. Render it with existing components and roles first. Create a new variant after identifying a recurring need. This keeps a pasted prototype from becoming a second styling system.

## Know where each value comes from

When a brand book or a brand owner exists, it is the authority. Check it before deciding, and measure a value from its source file rather than estimating it from a screenshot. Record where each hand-typed value came from, such as the document and page or the decision that set it. Record an owner's ruling in their own words, next to the kit. Mark values that still await a ruling so nobody treats them as final.

## Separate brand, theme and state

A brand expresses identity. A theme adapts that identity to a context such as light or dark. A state communicates something about a control. Give each a clear owner.

- Keep a role name stable across themes. Inspect the action and label together on their actual background. A palette that works on light surfaces may need a different action colour on dark surfaces.
- Decide each surface's starting theme. A website can follow the visitor's device setting until they choose. A slide, poster or social image is designed in one theme and sets it.
- Review hover, selection, focus, disabled, read-only and error states in context. A visitor must be able to see keyboard focus on an already-selected item. Give errors text or another cue in addition to colour.
- Keep chart or evidence scales separate from status and action roles. An attractive midpoint on a chart has no inherent meaning as a warning or button.
- For several brands, share decisions with demonstrated reuse. Keep a product-specific control or specialist typography role in the product that needs it. Label experiments and working assets so readers know which values are ready to consume.

## Grow past two themes

This starter selects each theme's files by hand. When brand, theme, density or channel combine, describe the combinations in a resolver file, named `*.resolver.json` (see the [Resolver Module](https://www.designtokens.org/TR/2025.10/resolver/)), and let the build produce each one.

- A theme can't see which brand is active, but a role's value depends on both. Give each brand file its value for every role in both themes, under the same names, and let the theme file pick a side.
- Make the build refuse a combination the kit doesn't ship. If one brand has no dark theme, the build should say so rather than produce one.
- Keep anything the format has no type for, such as springs or pattern recipes, under `$extensions`, with a reverse-domain key such as `com.example.spring` so it can't clash with another tool's data (Format Module 5.2.3).
- The token format has no colour arithmetic. Type only the source colours by hand. Generate ramps and hover or pressed shades with a script, and record the rule each generated value came from. Mark generated files so nobody edits them by hand. [Colour palettes](COLOUR.md) walks through the method.

## Test against a larger kit

A compact specimen is useful because it forces you to name exactly what the page consumes. Start with a released pair of themes. Map the existing roles into the specimen and inspect the rendered elements. A link on the page needs contrast against the page background. A label inside an action needs contrast against the action fill. The two pairs can require different colours.

When density, brand or channel varies independently, change one at a time. Keep a list of combinations the kit actually ships. Include a second density only if the page uses a density-dependent value. Otherwise two identical screenshots tell you little. Record the scope of each check so someone reviewing a chart or a print layout knows which specimen to open next. [Try an existing kit](EXISTING-KIT.md)

## Write one start page for people and agents

Anyone building with the kit, including a coding agent, should find what they need to start on one page. [AGENTS.md](AGENTS.md) is this starter's. Keep it to:

- **What to use.** Build with the generated output, never the source tokens. Name a role, never a value: `var(--color-action)`, not a hex code. Take logos, icons and fonts from files, never redraw or retype them.
- **What to do when a role is missing.** Use the nearest role and say so in the handover. Add a role when the need recurs.
- **Which file serves which surface,** the supported combinations and the current release. Let the build write these parts and fail when the page is out of date, so the page can't drift from the kit.

Test the page on someone with no context. Give a fresh agent one sentence, such as “Build a one-page event announcement with this kit, in dark theme.” Ask it to report which files it read, which one told it what to do, any colour or font it typed by hand and anything it almost used but shouldn't have. Repeat the test whenever the page or the kit's layout changes.

## One loop for making new things

Every sheet describes the same loop for making something new, whether it's an icon, a pattern, a palette, a component, a photograph or a page. People and agents follow it the same way:

1. **Write the rules and a seed.** A style file and seed icons ([ICONS.md](ICONS.md)), a parts library ([ILLUSTRATION.md](ILLUSTRATION.md)), a recipe with a recorded seed ([GRAPHICS.md](GRAPHICS.md)), an art direction ([PHOTOGRAPHY.md](PHOTOGRAPHY.md)), a component contract ([COMPONENTS.md](COMPONENTS.md)), or a mood board with tensions ([CRAFT.md](CRAFT.md)).
2. **Generate options,** usually three, that differ on purpose.
3. **Render them side by side** at real sizes, in every theme and width: `npm run review`, or the sheet's own contact sheet.
4. **Run the checks a script can run:** `npm run check`, `lint`, `palette`, `icons`, `assets`.
5. **A person chooses.** The [taste rubric](evals/taste-rubric.md) can help with expressive work. An agent never marks a manual check or a taste decision as done.
6. **Record the decision** and where the result came from: the provenance file, the taste log or the decision record. The chosen option becomes part of the seed for the next round.

When something goes wrong, find the step it skipped. Most problems are a missing rule in step 1 or a skipped person in step 5.

**The six pieces of a loop.** Writing about agent loops for product teams, Aakash Gupta gives every loop the same pieces: “A trigger, a skill file, a maker, a checker, a gate, a state file. Most people build the first three and then wonder why the output never gets better” ([LinkedIn, 30 September 2026](https://www.linkedin.com/posts/aagupta_pm-is-now-the-slowest-part-of-an-ai-native-activity-7511098417482244096-O94U)). They map onto the steps above:

| Piece | In this loop |
| --- | --- |
| Trigger | What starts a round: a brief, a request, a token change or a date. Making usually starts from a brief. Looking after the kit runs on changes and dates ([Look after the kit](#look-after-the-kit)). |
| Rules | Step 1: the sheets, style files, mood board, tensions and anti-references. They play the part of his skill file. |
| Maker | Step 2: the agent or person who generates the options. |
| Checker | Steps 3 and 4, plus, when you want a second opinion, another agent that reviews the options before a person sees them. |
| Gate | Step 5: a person chooses. |
| State | Step 6: the taste log, provenance files and decision records. The next round starts from them. |

**For a second opinion, keep the maker and the checker apart.** It's optional, and worth doing when a round matters, such as a new direction. Anthropic calls this the evaluator-optimizer workflow: “one LLM call generates a response while another provides evaluation and feedback in a loop”. It is “particularly effective when we have clear evaluation criteria” ([Building effective agents](https://www.anthropic.com/research/building-effective-agents)). The [taste rubric](evals/taste-rubric.md)'s two gates and the anti-references are those criteria. Don't let the maker grade its own work. Research on self-preference found cases where “an LLM evaluator scores its own outputs higher than others' while human annotators consider them of equal quality” ([Panickssery, Bowman and Feng, 2024](https://arxiv.org/abs/2404.13076)).

- **Start the checker fresh.** Use a second agent session with none of the maker's conversation.
- **Give it only what's written in the repository:** the brief, the sketchbook's answers, the tensions, the anti-references, the taste log and the rubric. A checker can only grade against sources it trusts. If the direction lives in a chat, it grades against whatever it happens to find.
- **Send failures back.** An option that fails a gate, or repeats something the anti-references rule out, goes back to the maker with the checker's notes. Allow two rounds at most. Then stop and show the person.
- **Show the person what passed,** plus one line for each dropped option saying why it was dropped. Nothing is hidden, only sorted.
- **The checker's scores are notes.** It never chooses.

**Fix the rules, not the chat.** Gupta's first rule: “Never correct a loop in chat. Write the fix into the skill file, where it compounds.” When a person corrects a result, for example “too loud” or “not that green”, write the correction into the rule it belongs to: an anti-reference, a tension, a style file or a sheet. Show the person the change before you keep it. A correction left in a chat helps one round. A correction in the rules helps every round after it. Because it changes every later result, test it like code, with [the rule-change check](evals/rule-changes.md).

**Retire what nobody edits.** His second rule: “Retire any loop whose output you've stopped editing. Nobody is checking it anymore.” The taste log records each result as taken as is, edited or rejected. If a loop's results have been taken as is for a month, look hard at the next one. If it's genuinely good, keep the loop and spot-check it. If nobody is really looking, retire the loop.

## Adopt and release the kit

1. **Move one complete surface.** Inventory its hard-coded values, migrate the repeated roles and document intentional exceptions. Sort each value by how close the nearest role is: identical, close or no role yet. A change meant to leave the page looking the same uses only identical swaps. Close matches are design decisions to review. Check the actual page before expanding to the next one.
2. **Use the same output in the guide and the product.** Keep editable aliases in source. Generate CSS for websites and resolved JSON if a receiving tool needs literal values. Test the import in that tool. A static export needs refreshing after source changes. Some channels need their own packaging. Email clients need literal values rather than variables. A deck or page sent as an attachment carries the kit inside the one file. A live page links a fixed release.
3. **Check both generation and appearance.** Rebuild from a clean checkout. Fail a check when committed output is stale or a pair a visitor reads together lacks contrast. Inspect text against its background, visible focus, font fallback, touch targets, narrow layouts and any reduced-motion behaviour on real components. Passing a token check alone cannot tell you what is visible on a busy page. Before a release, compare the rendered pages with the previous release. A release that only renames tokens should change no pixels. When a defect gets past the checks, fix it and add the check that would have caught it.
4. **Release intentionally.** For one site, commit source and generated output together. With several consumers, version the kit, pin each consumer to a release, and record changed roles and migration steps. A rename can break a page even when the replacement colour looks identical. Never change a release once others use it. A fix is a new release. Consumers copy the kit from a release, never from work in progress. Stamp the release into every output, so you can list which consumer uses which release from the stamps instead of a hand-kept list. Move each consumer up when it is next worked on, not all at once.
5. **Keep a short decision record.** Record what changed, where it applies, what evidence was checked and what still needs review. For example, “Light-theme links use plum. Checked against the page and button label. The photography overlay still needs review.” Record the outcome with the kit so the next person can act on it.

## Look after the kit

A kit that many people use needs a way to accept changes, retire old parts and stay true as the web changes.

- **Decide what gets in.** GOV.UK's design system asks two questions of a proposal: is it **useful** (“evidence that this component or pattern would be useful for many teams or services”) and **unique** (“It does not replicate something already in the Design System”)? Before publishing, it must also be **usable**, **consistent** with existing styles and components, and **versatile** enough for different services ([contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/)). The same test fits a role or a component: it joins when the need recurs.
- **Keep experiments apart.** Carbon runs new work through “Carbon Labs”, “a dedicated environment for explorations, separate from the stable design system assets” ([Carbon](https://carbondesignsystem.com/contributing/overview/)). Label working and experimental tokens so nobody builds on them by mistake ([BRAND-GUIDE.md](BRAND-GUIDE.md#when-a-section-is-still-taking-shape)).
- **Version by what breaks.** [Semantic Versioning](https://semver.org/) increments the major version “when you make incompatible API changes”, the minor version for backward-compatible additions and the patch version for backward-compatible fixes. For a kit:
  - removing or renaming a role is **major**;
  - adding a role or component is **minor**;
  - correcting a value to match its source is a **patch**.
- **Deprecate before removing.** SemVer's advice: document the change, then “issue a new minor release with the deprecation in place”, and remove it only in a later major release. DTCG has a `$deprecated` property for exactly this, so tools can warn.
- **Name owners.** Give each part of the kit an owner, who rules on changes and on questions about the brand ([Know where each value comes from](#know-where-each-value-comes-from)).
- **Keep the guidance fresh.**
  - Every sheet records when its figures were checked.
  - `npm run freshness` flags dates older than six months and broken links. `--claims` lists the browser-support dates, prices and other perishable claims to verify again.
  - When you re-verify a sheet, update its date in the same commit.
- **Run the upkeep as standing loops.** Some checks should run without anyone asking. Give each one a trigger, a check and a state file committed beside the kit, for example `loops/freshness.md`. The state file records the last run, what it found, what was done and what is still waiting. The next run reads it first and reports only what changed, so the same finding doesn't arrive every week.

  | Loop | Trigger | Check | Findings go to |
  | --- | --- | --- | --- |
  | Token change | A commit that changes `tokens/` | `npm run check` and `npm run review`, compared with the last release's screenshots | Whoever made the change |
  | Links and dates | Weekly | `npm run freshness -- --external` | The owner of each sheet |
  | Candidate roles | Monthly | `npm run lint` on each site that uses the kit, collecting the one-off values it finds | The kit's owner. A value becomes a role when the need recurs. |

  Any scheduler can fire the trigger: a scheduled job in continuous integration, a cron job on a server or an agent's scheduled task. On GitHub Actions, scheduled workflows run only on the default branch, and “In a public repository, scheduled workflows are automatically disabled when no repository activity has occurred in 60 days” ([GitHub Docs](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)). A loop may fix a mechanical finding, such as a link that has moved, itself. Anything that changes a value or a rule waits for a person. Retire a standing loop whose findings nobody acts on, as you would one whose results nobody edits ([One loop for making new things](#one-loop-for-making-new-things)).
- **Pass work on in writing.** When work moves between people or agent sessions, leave a dated note in `handoffs/`: what changed, what the next person needs to do, and what not to start.
