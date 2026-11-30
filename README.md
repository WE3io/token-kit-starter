# Token kit starter

Give recurring design decisions a name and keep their values in one place. A button asks for the **action** colour. Each theme decides what that colour is. The website and its style guide read the same generated stylesheet, so you can change both with one edit.

## Colour in your brand book

[Open the interactive brand sketchbook](https://token-kit-starter.vercel.app/) or its [References index](https://token-kit-starter.vercel.app/#references). For offline use, open `docs/index.html` from your clone. Each dot matrix page explains a brand decision, why it matters and one way to begin. Write your mission, try two palette swatches, preview a typeface or place your mark. Untouched pages keep their prompts. The optional product chapter goes deeper into interaction, evidence and accessibility.

**Download book** saves your local answers and attachments as `content.js` for your clone. One brand works immediately; a family can share selected pages. [Editing and sharing a book](docs/README.md) · [Sketchbook design tokens](tokens/sketchbook.tokens.json) · [Brand guide worksheet](BRAND-GUIDE.md).

**Starting a new project with an LLM?** Hand your agent [this repository](https://github.com/WE3io/token-kit-starter) and [the sketchbook](https://token-kit-starter.vercel.app/). Open **Start a brand with your LLM** on the front page for a copyable kickoff. Begin with your audience and purpose, or bring the material you already have. Move between topics as decisions arise. The agent can record choices in your own project copy or give you the exact page and wording to save. Each topic leads with the page you are making. Its tools, worked example and sources open underneath. **Read brand book** gathers the included entries from this browser or clone into a reading edition. [Review the whole system with an LLM](REVIEW-PROMPT.md)

## Try it in five minutes

1. Download this repository from **Code → Download ZIP** and extract it, or clone it. Open `example/index.html` in your browser. The example works offline with the included stylesheet.
2. Open **Style guide**. Compare its primary link with the one on the example page. Try **Dark theme** on each page and use Tab to see keyboard focus.
3. To change the design, install Node.js 22 or newer. In the repository directory, run `npm ci`. In [the light theme](tokens/light.tokens.json), change the action alias from `{palette.pine}` to `{palette.plum}`.
4. Run `npm run build` and refresh both pages. Their light-theme links and primary actions turn plum together. Switch to dark and the action still uses seafoam. Run `npm run check` to check that the committed stylesheet matches the sources and that text, links, status colours, borders, the action label and focus have enough contrast on every surface in both themes. Try `{palette.seafoam}` in the light theme to see the check fail.

| Where to look | What you own there |
| --- | --- |
| [Foundations](tokens/foundations.tokens.json) | Palette, font families and spacing values that may serve several roles. |
| [Light theme](tokens/light.tokens.json) · [Dark theme](tokens/dark.tokens.json) | Stable role names. The core six are page, text, action, on-action, link and focus. The second stage adds surfaces (plain, raised and sunken), border, muted text and four status colours. Each theme assigns values by reference. |
| [Build](build.mjs) | Style Dictionary reads one theme with the shared foundations and emits CSS variables. Repeat for the second theme. This build selects the themes explicitly. |
| [Contrast check](contrast.mjs) | The colour pairs a visitor reads together and the contrast each pair needs: every text and status colour on every surface, focus and borders at 3:1, and the action label on its fill. |
| [Page styles](example/site.css) | Layout and recipes. The same primary action uses `var(--color-action)` and `var(--color-on-action)` everywhere. |
| [Example page](example/index.html) · [Style guide](example/guide.html) | Two consumers of the [generated stylesheet](example/tokens.css). Edit their content independently. |

## Start a new project

This repository is the method: the sheets, the tools, the agent rules and the sketchbook app. Each new project gets its own copy and fills in its own content. The sketchbook works the same way in every copy. Only `docs/content.js`, which holds the answers, belongs to the project.

1. **Copy the starter.** Use the latest tagged release if there is one, or `main` until then. Note in the project's README which one you started from.
2. **Clear out the starter's own history.** Delete `handoffs/` and `TODO.md`. Delete the Field Notes example pages once your own pages replace them.
3. **Fill in the sketchbook.** Copy **Start a brand with your LLM** from the sketchbook's front page. The agent then follows [Starting or resuming a brand conversation](AGENTS.md#starting-or-resuming-a-brand-conversation): it starts from purpose and audience, or from whatever you bring, and asks one question at a time. Before the visual pages, work through [CRAFT.md](CRAFT.md) together: mood board, tensions and anti-references.

   Fill pages in the browser and use **Download book**. An agent can also write `docs/content.js` directly while you talk, and you review it in the browser.
4. **Turn decisions into tokens.** Replace the example's values in `tokens/` with your own, following the sheets. Swatches in the book record choices. The token files are where pages read them from.
5. **Check and record.** Run `npm run check` and `npm run review`. Write the project's own start page from [AGENTS.md](AGENTS.md).

| Yours: replace and keep | From the starter: keep, and update from newer releases |
| --- | --- |
| `docs/content.js` and its attachments | The sheets (`*.md`) and `evals/` |
| `tokens/` and the generated CSS | `tools/`, `build.mjs`, `theme-css.mjs`, `contrast.mjs` |
| Your brand notes: mood board, tensions, voice, taste log, past briefs | The sketchbook app in `docs/` |
| Your pages, assets and their provenance records | The rules in AGENTS.md, which your start page builds on |

To take a later release, compare it with the one you started from and copy over the right-hand column only. When a project teaches something that would help every project, write it back into this starter without the project's specifics.

**Prompt for a coding assistant,** to set up the copy. The sketchbook's kickoff prompt starts the brand conversation itself.

```text
Copy https://github.com/WE3io/token-kit-starter into this project and read AGENTS.md first.
Note in our README which release or commit you copied. Remove handoffs/ and TODO.md.
Then start the brand conversation as AGENTS.md describes, and write my answers into
docs/content.js; don't invent them. Before any visual page, work through CRAFT.md with me.
Only then replace the example tokens with ours, following COLOUR.md, FONTS.md and
TYPOGRAPHY.md, and run npm run check and npm run review.
```

## Bring the approach to your own site

Start with a page whose design you want to keep. Pick one repeated decision you can recognise in a second place. Name it by its job, wire both places to the same value, then change it once to prove the connection. If your site already has a theme or CSS variables, map these roles into that system. A small site can begin with a single CSS file. Add a JSON source and build step when you need generated outputs or exchange with other tools.

**Prompt for a site builder or coding assistant**

```text
Use the page I selected as the visual reference. Identify its recurring text, background, action, spacing and typography decisions. Show me the existing values and propose names based on their jobs. Use my site's existing styling system and keep my current appearance. Apply the roles to one page and a small style guide with the same button or link. Tell me which source to edit and show that one change updates both places. Check keyboard focus and text contrast in each theme we actually support.
```

## Make it yours

- **Starting a site?** Fill in the first three sections of the [brand guide worksheet](BRAND-GUIDE.md) using a page you already like. Add optional sections when someone needs the decision.
- **Already have tokens?** Try your released colours, type and spacing on both sample pages with the [existing-kit walkthrough](EXISTING-KIT.md).
- **Growing the kit?** The [field guide](FIELD-GUIDE.md) covers naming roles, adopting one screen at a time, writing a start page for the people and agents who build with the kit, the one loop every sheet follows, checking releases for drift and looking after the kit as more people use it.
- **Making it beautiful, not just correct?** The [craft sheet](CRAFT.md) covers writing taste down so others can use it (an annotated mood board, tensions, one bold move, anti-references and the defaults generated work falls into), the details that make work look considered, critique, keeping agents from being formulaic, and where to find great work. Score directions with the [taste rubric](evals/taste-rubric.md).
- **Choosing fonts?** The [font sheet](FONTS.md) leads with distinctive families rather than the usual defaults. It lists where to find them, what each licence lets you do, a checked shortlist and how to prepare web fonts.
- **Setting up type?** The [typography sheet](TYPOGRAPHY.md) covers choosing families for an app or a website, taking stock of each family's styles, building a fixed or fluid scale that survives zoom, and turning it into text styles and tokens, plus specialist content: maths, chemistry, code and other scripts.
- **Building a palette?** The [colour sheet](COLOUR.md) covers the layers of a palette, ramps built in OKLCH, roles and “on” colours, the colour wheel and tools, and works the starter's own colours through as an example.
- **Building components?** The [components sheet](COMPONENTS.md) covers native-first controls, one state model, pattern contracts, forms, choosing between a toast, a banner and a dialog, and a loop for generating components with an agent.
- **Checking accessibility?** The [accessibility sheet](ACCESSIBILITY.md) gathers every sheet's rules into one checklist, sets out four layers of testing, and gives a template for recording what was checked.
- **Showing data?** The [data sheet](DATA.md) covers choosing a form for the question, a chart palette checked by computation, uncertainty and gaps, and accessible charts.
- **Defining graphic elements?** The [graphic elements sheet](GRAPHICS.md) sorts out what belongs where, covers a brand's motif, shapes, lines, patterns, gradients and materials, the interface's focus rings, cursors, selection and loaders, and diagram vocabulary, and shows how to write graphics as seeded recipes an agent can extend.
- **Using illustration?** The [illustration sheet](ILLUSTRATION.md) covers when to illustrate, writing a style down, colouring illustrations from tokens, a parts library agents can extend, generating from a seed set with AI, and free libraries with their licences.
- **Adding motion?** The [motion sheet](MOTION.md) catalogues the kinds of motion, from micro-interactions to parallax and 3D depth, and covers durations, easings and springs, monitoring movement on screen and keeping motion safe.
- **Choosing photographs?** The [photography sheet](PHOTOGRAPHY.md) covers writing an art direction, treatments such as duotone, scrims and tilt-shift coloured from tokens, free and open sources an agent can search, and recording where each image came from.
- **Laying out pages?** The [layout sheet](LAYOUT.md) covers why 12 columns divide so well, the frame around a page, one spacing scale, space inside and around components, and a 4-8-12 column grid checked in a browser.
- **Choosing or extending icons?** The [icon sheet](ICONS.md) compares open libraries and their licences, shows how to write a style down as a seed an LLM can extend, and gives a token-driven pattern for one-colour, duotone and blended icons.
- **Setting up a logo?** The [logo sheet](LOGOS.md) covers what a logo section decides, strong public examples, favicon and app icon specifications, tools an agent can run and how to explore marks with AI image models.
- **Writing the words?** The [writing sheet](WRITING.md) covers voice and tone, plain language, buttons, links and error messages, inclusive language, and writing for translation and right-to-left scripts.
- **Taking the kit beyond the website?** The [channels sheet](CHANNELS.md) covers email and dark mode, social and link-preview sizes, print colour, bleed and PDF/X, slides, video captions, signage and merchandise.
- **Keeping it fast?** The [performance sheet](PERFORMANCE.md) covers Core Web Vitals, budgets, fonts, images, motion and the W3C's Web Sustainability Guidelines.
- **Working with a coding agent?** Point it at [AGENTS.md](AGENTS.md). It covers bringing this approach into a project and the rules for building with a kit. The [cold-start test](evals/cold-start.md) checks whether a fresh agent can use your kit from that page alone.

## How the sheets fit together

```mermaid
flowchart TB
  M["Method<br>FIELD-GUIDE · BRAND-GUIDE · AGENTS"] --> F["Foundations<br>COLOUR · TYPOGRAPHY · FONTS · LAYOUT · LOGOS · ICONS"]
  F --> E["Brand elements<br>GRAPHICS · ILLUSTRATION · PHOTOGRAPHY · MOTION"]
  F --> P["Product<br>COMPONENTS · DATA"]
  E --> CH["CHANNELS<br>email · social · print · slides · video · signage"]
  P --> CH
  X["Across everything<br>CRAFT · WRITING · ACCESSIBILITY · PERFORMANCE"] -.-> E & P & CH
```

Foundations hold the values. Brand elements and product components are built from them, and channels carry both into email, print, slides and beyond. Four sheets apply everywhere: craft and writing make the work good, and accessibility and performance make it work for everyone. The field guide, the worksheet and the agent guide explain the method behind all of it.

## Tools for checking what you build

Each tool runs with Node.js 22 after `npm ci`, needs no account, and writes anything it renders to the Git-ignored `review/` folder, in a new dated folder each run.

| Command | What it checks |
| --- | --- |
| `npm run check` | The committed stylesheet matches the tokens, every colour pair has enough contrast, and lint passes |
| `npm run lint -- <files>` | Typed colours and font names, components reading the palette, fluid type that breaks zoom, typed durations and motion with no reduced-motion rule. Add `*.md` to check the sheets' own CSS examples |
| `npm run review -- <pages>` | Screenshots in each theme and width, with forced colours, reflow, text spacing and reduced motion. Also runs axe-core, records each Tab stop's focus and writes an [accessibility record](ACCESSIBILITY.md#record-what-was-checked) that leaves the manual checks to a person. Uses your installed Chrome |
| `npm run palette -- "#hex,…" --surface "#hex"` | A chart palette's lightness, chroma and contrast, and how far apart neighbouring colours stay with colour blindness ([DATA.md](DATA.md)) |
| `npm run icons -- icons/ [--sheet]` | Icons against the written style in `icons/style.json`, with an optional contact sheet ([ICONS.md](ICONS.md)) |
| `npm run assets -- assets/` | A provenance record and an allowed licence beside every image, video and font, plus each font's Reserved Font Names ([FONTS.md](FONTS.md)) |
| [evals/](evals/) | Not code: the [taste rubric](evals/taste-rubric.md) for judging expressive work, the [cold-start test](evals/cold-start.md) for the start page and the [rule-change check](evals/rule-changes.md) for corrections written into the rules |
| `npm run freshness` | Links and headings between files, and each sheet's “checked on” date. `--claims` lists dated claims to re-verify, `--external` requests outside links and `--baseline <feature>` looks up browser support |

## Specifications and implementation resources

The Design Tokens Community Group (DTCG) publishes its work through the W3C Community Groups programme. The dated documents below are Final Community Group Reports, published on 28 October 2025. They have a different status from a W3C Recommendation. The starter follows 2025.10. A living draft, dated 8 September 2026 when we last checked, is marked as a preview that tools shouldn't implement yet. Check the [technical reports index](https://www.designtokens.org/technical-reports/) for a newer stable version.

- **Follow the work and open issues.** [Official GitHub repository](https://github.com/design-tokens/community-group) · [W3C group and report index](https://www.w3.org/community/design-tokens/)
- **Write portable token data.** The Format Module covers groups, types, values and aliases such as `{palette.pine}`. It recommends the `.tokens.json` extension used here, and the media type `application/design-tokens+json`. Names can't start with `$` or contain `{`, `}` or `.`. [Format Module 2025.10](https://www.designtokens.org/TR/2025.10/format/)
- **Represent colour explicitly.** The starter uses sRGB components from 0 to 1. The build and `contrast.mjs` also read OKLCH, the `none` keyword, and other colour spaces that give the optional `hex` fallback. [Color Module 2025.10](https://www.designtokens.org/TR/2025.10/color/)
- **Learn how to combine sets for different contexts.** Consult the Resolver Module when theme or brand combinations outgrow the starter’s explicit file selection. Its documents list sets and modifiers, plus a resolution order where later entries win, and use the `.resolver.json` extension. [Resolver Module 2025.10](https://www.designtokens.org/TR/2025.10/resolver/)
- **Generate outputs for another platform.** Style Dictionary’s examples show token inputs and build configuration. [Basic GitHub example](https://github.com/style-dictionary/style-dictionary/tree/main/examples/basic) · [Getting started](https://styledictionary.com/getting-started/installation/)

## Licence

A reuse licence for this repository is pending. Linked resources and third-party packages have their own terms.
