# Brand sketchbook and token kit

**Make a distinctive brand with an LLM, and carry it into everything you make.** Work out who you are and who you serve, make the creative calls together, then let one set of decisions run through your website, documents, social posts and print.

Start wherever you are: a blank page, a brand you've inherited and want to change, or anything in between. Work on whichever section matters most today. Each decision adds to the book and carries through everything already made. It all comes together in a clean token kit: the defined pieces, like Lego bricks, that every project then builds with.

There are three parts:

- **The [brand sketchbook](https://token-kit-starter.vercel.app/)** is where the brand gets made. Its six chapters run from purpose and audience to applications, and each page starts with a conversation.
- **The sheets,** such as [CRAFT.md](CRAFT.md), [WRITING.md](WRITING.md) and [COLOUR.md](COLOUR.md), hold the know-how an LLM draws on for each page.
- **The token kit** gives each recurring decision a name and keeps its value in one place. A button asks for the **action** colour, and each theme decides what that colour is, so one edit changes every page that uses it.

Checks for quality, accessibility and speed come in as the work gets close to final.

## The brand sketchbook

[Open the interactive brand sketchbook](https://token-kit-starter.vercel.app/) or its [References index](https://token-kit-starter.vercel.app/#references). For offline use, open `docs/index.html` from your clone. Each dot matrix page explains a brand decision, why it matters and one way to begin. Write your mission, try two palette swatches, preview a typeface or place your mark. Untouched pages keep their prompts. The optional product chapter goes deeper into interaction, evidence and accessibility.

**Download book** saves your local answers and attachments as `content.js` for your clone. One brand works immediately; a family can share selected pages. [Editing and sharing a book](docs/README.md) · [Sketchbook design tokens](tokens/sketchbook.tokens.json) · [Brand guide worksheet](BRAND-GUIDE.md).

**Starting a new project with an LLM?** Hand your agent [this repository](https://github.com/WE3io/token-kit-starter) and [the sketchbook](https://token-kit-starter.vercel.app/). Open **Start a brand with your LLM** on the front page for a copyable kickoff. Begin with your audience and purpose, or bring the material you already have. Move between topics as decisions arise. The agent can record choices in your own project copy or give you the exact page and wording to save. Each topic leads with the page you are making. Its tools, worked example and sources open underneath. **Read brand book** gathers the included entries from this browser or clone into a reading edition. [Review the whole system with an LLM](REVIEW-PROMPT.md)

## Start a new project

This repository is the method: the sheets, the tools, the agent rules and the sketchbook app. Each new project gets its own copy and fills in its own content. The sketchbook works the same way in every copy. Only `docs/content.js`, which holds the answers, belongs to the project.

1. **Copy the starter.** Use the latest tagged release if there is one, or `main` until then. Note in the project's README which one you started from.
2. **Clear out the starter's own history.** Delete `handoffs/`, `TODO.md` and `MAINTAINING.md`. Delete the Field Notes example pages once your own pages replace them.
3. **Fill in the sketchbook.** Copy **Start a brand with your LLM** from the sketchbook's front page. The agent then follows [Starting or resuming a brand conversation](AGENTS.md#starting-or-resuming-a-brand-conversation): it starts from purpose and audience, or from whatever you bring, and asks one question at a time. Inheriting a brand? Bring its guide, site or files, and the agent records what's already decided before anything changes. Start in any chapter, and each new decision carries back through the pages already made. When you reach the visual pages, [CRAFT.md](CRAFT.md) helps with a mood board, tensions and anti-references.

   Fill pages in the browser and use **Download book**. An agent can also write `docs/content.js` directly while you talk, and you review it in the browser.
4. **Turn decisions into the kit.** Run `npm run kit:book`. It builds `kit/` from the book: every decision lands in a token, the book or an asset, and `kit/report.md` shows what's decided, what's still an example and anything without a home ([KIT.md](KIT.md)).
5. **Check and record** as the work gets close to final. Run `npm run check` and `npm run review`. Write the project's own start page from [AGENTS.md](AGENTS.md).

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
Note in our README which release or commit you copied. Remove handoffs/, TODO.md and
MAINTAINING.md. Then start the brand conversation as AGENTS.md describes, from wherever I am,
and write my answers into docs/content.js; don't invent them. When we reach the visual pages,
use CRAFT.md with me. Turn decisions into tokens as they settle, following COLOUR.md,
FONTS.md and TYPOGRAPHY.md, and run npm run check and npm run review at milestones.
```

## See the token kit work in five minutes

1. Download this repository from **Code → Download ZIP** and extract it, or clone it. Open `example/index.html` in your browser. The example works offline with the included stylesheet.
2. Open **Style guide**. Compare its primary link with the one on the example page. Try **Dark theme** on each page and use Tab to see keyboard focus.
3. To change the design, install Node.js 22 or newer. In the repository directory, run `npm ci`. In [the light theme](tokens/light.tokens.json), change the action alias from `{palette.pine}` to `{palette.plum}`.
4. Run `npm run build` and refresh both pages. Their light-theme links and primary actions turn plum together. Switch to dark and the action still uses seafoam. Run `npm run check` to check that the committed stylesheet matches the sources and that text, links, status colours, borders, the action label and focus have enough contrast on every surface in both themes. Try `{palette.seafoam}` in the light theme to see the check fail.

| Where to look | What you own there |
| --- | --- |
| [Foundations](tokens/foundations.tokens.json) | Palette, font families and spacing values that may serve several roles. |
| [Light theme](tokens/light.tokens.json) · [Dark theme](tokens/dark.tokens.json) | Stable role names. The core six are page, text, action, on-action, link and focus. The second stage adds surfaces (plain, raised and sunken), border, muted text and four status colours. Each theme assigns values by reference. |
| [Build](build.mjs) | Reads the shared foundations with one theme and writes CSS variables, through the same engine as `npm run kit:css` ([theme-css.mjs](theme-css.mjs)). Light goes on `:root`, dark on `[data-theme="dark"]`. |
| [Contrast check](contrast.mjs) | The colour pairs a visitor reads together and the contrast each pair needs: every text and status colour on every surface, focus and borders at 3:1, and the action label on its fill. |
| [Page styles](example/site.css) | Layout and recipes. The same primary action uses `var(--color-action)` and `var(--color-on-action)` everywhere. |
| [Example page](example/index.html) · [Style guide](example/guide.html) | Two consumers of the [generated stylesheet](example/tokens.css). Edit their content independently. |

## Bring the approach to your own site

Start with a page whose design you want to keep. Pick one repeated decision you can recognise in a second place. Name it by its job, wire both places to the same value, then change it once to prove the connection. If your site already has a theme or CSS variables, map these roles into that system. A small site can begin with a single CSS file. Add a JSON source and build step when you need generated outputs or exchange with other tools.

**Prompt for a site builder or coding assistant**

```text
Use the page I selected as the visual reference. Identify its recurring text, background, action, spacing and typography decisions. Show me the existing values and propose names based on their jobs. Use my site's existing styling system and keep my current appearance. Apply the roles to one page and a small style guide with the same button or link. Tell me which source to edit and show that one change updates both places. Check keyboard focus and text contrast in each theme we actually support.
```

## Make it yours

- **Working out who you are?** The [strategy sheet](STRATEGY.md) guides the sketchbook's first two chapters: purpose, mission, vision and values, an audience in a situation, value and evidence, positioning, messages and on-ramps, and how to read an inherited brand into the book. The [references](references/) folder has two workshop studies.
- **Starting a site?** Fill in the first three sections of the [brand guide worksheet](BRAND-GUIDE.md) using a page you already like. Add optional sections when someone needs the decision.
- **Already have tokens?** Try your released colours, type and spacing on both sample pages with the [existing-kit walkthrough](EXISTING-KIT.md).
- **Growing the kit?** The [field guide](FIELD-GUIDE.md) covers naming roles, adopting one screen at a time, writing a start page for the people and agents who build with the kit, the one loop every sheet follows, checking releases for drift and looking after the kit as more people use it.
- **Making it beautiful, not just correct?** The [craft sheet](CRAFT.md) covers writing taste down so others can use it (an annotated mood board, tensions, one bold move, anti-references and the defaults generated work falls into), the details that make work look considered, critique, keeping agents from being formulaic, and where to find great work. Score directions with the [taste rubric](evals/taste-rubric.md).
- **Choosing fonts?** The [font sheet](FONTS.md) leads with distinctive families rather than the usual defaults. It lists where to find them, how to find a pairing, a checked shortlist and how to prepare web fonts.
- **Setting up type?** The [typography sheet](TYPOGRAPHY.md) covers choosing families for an app or a website, taking stock of each family's styles, building a fixed or fluid scale that survives zoom, and turning it into text styles and tokens, plus specialist content: maths, chemistry, code and other scripts.
- **Building a palette?** The [colour sheet](COLOUR.md) covers the layers of a palette, ramps built in OKLCH, roles and “on” colours, the colour wheel and tools, and works the starter's own colours through as an example.
- **Building components?** The [components sheet](COMPONENTS.md) covers native-first controls, one state model, pattern contracts, forms, choosing between a toast, a banner and a dialog, and a loop for generating components with an agent.
- **Checking accessibility?** The [accessibility sheet](ACCESSIBILITY.md) gathers every sheet's rules into one checklist, sets out four layers of testing, and gives a template for recording what was checked.
- **Showing data?** The [data sheet](DATA.md) covers choosing a form for the question, a chart palette checked by computation, uncertainty and gaps, and accessible charts.
- **Defining graphic elements?** The [graphic elements sheet](GRAPHICS.md) sorts out what belongs where, covers a brand's motif, shapes, lines, patterns, gradients and materials, the interface's focus rings, cursors, selection and loaders, and diagram vocabulary, and shows how to write graphics as seeded recipes an agent can extend.
- **Using illustration?** The [illustration sheet](ILLUSTRATION.md) covers when to illustrate, writing a style down, colouring illustrations from tokens, a parts library agents can extend, generating from a seed set with AI, and free libraries.
- **Adding motion?** The [motion sheet](MOTION.md) catalogues the kinds of motion, from micro-interactions to parallax and 3D depth, and covers durations, easings and springs, monitoring movement on screen and keeping motion safe.
- **Choosing photographs?** The [photography sheet](PHOTOGRAPHY.md) covers writing an art direction, treatments such as duotone, scrims and tilt-shift coloured from tokens, free and open sources an agent can search, and recording where each image came from.
- **Laying out pages?** The [layout sheet](LAYOUT.md) covers why 12 columns divide so well, the frame around a page, one spacing scale, space inside and around components, and a 4-8-12 column grid checked in a browser.
- **Choosing or extending icons?** The [icon sheet](ICONS.md) compares open libraries, shows how to write a style down as a seed an LLM can extend, and gives a token-driven pattern for one-colour, duotone and blended icons.
- **Setting up a logo?** The [logo sheet](LOGOS.md) covers what a logo section decides, strong public examples, favicon and app icon specifications, tools an agent can run and how to explore marks with AI image models.
- **Writing the words?** The [writing sheet](WRITING.md) covers voice and tone, plain language, buttons, links and error messages, inclusive language, and writing for translation and right-to-left scripts.
- **Taking the kit beyond the website?** The [channels sheet](CHANNELS.md) covers email and dark mode, social and link-preview sizes, print colour, bleed and PDF/X, slides, video captions, signage and merchandise.
- **Keeping it fast?** The [performance sheet](PERFORMANCE.md) covers Core Web Vitals, budgets, fonts, images, motion and the W3C's Web Sustainability Guidelines. Use it in an optimisation pass once the design is close to final.
- **Want the LLM to push your thinking?** The [partner sheet](PARTNER.md) covers being a sounding board rather than an order-taker, a rhythm of opening up and narrowing down, a deck of twelve moves for when a page stalls, and habits such as flagging the generic and parking good tangents. The [partner test](evals/partner.md) checks whether a model does it.
- **Turning the book into a kit?** The [kit catalogue](KIT.md) lists every piece a kit can have, built on the Design Tokens format and extended where it helps, and shows how each sketchbook decision finds its home.
- **Working with a coding agent?** Point it at [AGENTS.md](AGENTS.md). It sets out the goal and three phases: explore the brand, build it into roles and pages, then check and choose. The [cold-start test](evals/cold-start.md) checks whether a fresh agent can use your kit from that page alone.

## How the sheets fit together

```mermaid
flowchart TB
  M["Method<br>STRATEGY · BRAND-GUIDE · PARTNER · FIELD-GUIDE · AGENTS"] --> F["Foundations<br>COLOUR · TYPOGRAPHY · FONTS · LAYOUT · LOGOS · ICONS"]
  F --> E["Brand elements<br>GRAPHICS · ILLUSTRATION · PHOTOGRAPHY · MOTION"]
  F --> P["Product<br>COMPONENTS · DATA"]
  E --> CH["CHANNELS<br>email · social · print · slides · video · signage"]
  P --> CH
  X["Across everything<br>CRAFT · WRITING · ACCESSIBILITY · PERFORMANCE · KIT"] -.-> E & P & CH
```

Foundations hold the values. Brand elements and product components are built from them, and channels carry both into email, print, slides and beyond. Four sheets apply everywhere: craft and writing make the work good, and accessibility and performance make it work for everyone. The field guide, the worksheet, the agent guide and the partner sheet explain the method behind all of it.

## Tools for checking what you build

Each tool runs with Node.js 22 after `npm ci`, needs no account, and writes anything it renders to the Git-ignored `review/` folder, in a new dated folder each run. Run them at milestones, such as before a handover or a release, not after every edit.

| Command | What it checks |
| --- | --- |
| `npm run check` | The committed stylesheet matches the tokens, every colour pair has enough contrast, and lint passes |
| `npm run lint -- <files>` | Typed colours and font names, components reading the palette, fluid type that breaks zoom, typed durations and motion with no reduced-motion rule. Add `*.md` to check the sheets' own CSS examples |
| `npm run review -- <pages>` | Screenshots in each theme and width, with forced colours, reflow, text spacing and reduced motion. Also runs axe-core, records each Tab stop's focus and writes an [accessibility record](ACCESSIBILITY.md#record-what-was-checked) that leaves the manual checks to a person. Uses your installed Chrome |
| `npm run palette -- "#hex,…" --surface "#hex"` | A chart palette's lightness, chroma and contrast, and how far apart neighbouring colours stay with colour blindness ([DATA.md](DATA.md)) |
| `npm run icons -- icons/ [--sheet]` | Icons against the written style in `icons/style.json`, with an optional contact sheet ([ICONS.md](ICONS.md)) |
| `npm run assets -- assets/` | A record of where every image, video and font came from, with a source link, plus each font's family and version |
| [evals/](evals/) | Not code: the [taste rubric](evals/taste-rubric.md) for judging expressive work, the [cold-start test](evals/cold-start.md) for the start page, the [rule-change check](evals/rule-changes.md) for corrections written into the rules, and the [partner test](evals/partner.md) for whether an LLM pushes the thinking |
| `npm run kit [-- x.resolver.json] [--map]` | Resolves every combination of a kit's resolver and checks it against the Design Tokens format and the kit's extensions, plus colour-role contrast in every theme. `--map` also checks that every sketchbook topic has a home and every token a sheet names exists ([KIT.md](KIT.md)) |
| `npm run kit:css [-- x.resolver.json] [--out file]` | Writes CSS custom properties from a kit: defaults on `:root`, other contexts as `data-theme`, `data-density`, `data-motion` and `data-brand`, with media queries for the reader's settings, and a class per text style. `kit:book` runs it |
| `npm run kit:export [-- x.resolver.json] [--platforms ios,android,js]` | Takes a kit to apps and other stacks. It writes a resolved DTCG file per context, then Style Dictionary turns each into Swift, Android resources (dark in `values-night`), Compose, Flutter, JS and TypeScript, or SCSS |
| `npm run kit:book [-- content.js] [--out dir]` | Builds a project's kit from its sketchbook and writes `report.md`: each piece decided, example or in the book, and every decision's home. Fails when a saved decision has no home |
| `npm run freshness` | Links and headings between files, and each sheet's “checked on” date. `--claims` lists dated claims to re-verify, `--external` requests outside links and `--baseline <feature>` looks up browser support |

## Specifications and implementation resources

The [workshop reference studies](references/README.md) cover brand strategy and an anonymized brand-book example, with exercises to try in your own project.

The Design Tokens Community Group (DTCG) publishes its work through the W3C Community Groups programme. The dated documents below are Final Community Group Reports, published on 28 October 2025. They have a different status from a W3C Recommendation. The starter follows 2025.10. A living draft, dated 8 September 2026 when we last checked, is marked as a preview that tools shouldn't implement yet. Check the [technical reports index](https://www.designtokens.org/technical-reports/) for a newer stable version.

- **Follow the work and open issues.** [Official GitHub repository](https://github.com/design-tokens/community-group) · [W3C group and report index](https://www.w3.org/community/design-tokens/)
- **Write portable token data.** The Format Module covers groups, types, values and aliases such as `{palette.pine}`. It recommends the `.tokens.json` extension used here, and the media type `application/design-tokens+json`. Names can't start with `$` or contain `{`, `}` or `.`. [Format Module 2025.10](https://www.designtokens.org/TR/2025.10/format/)
- **Represent colour explicitly.** The starter uses sRGB components from 0 to 1. The build and `contrast.mjs` also read OKLCH, the `none` keyword, and other colour spaces that give the optional `hex` fallback. [Color Module 2025.10](https://www.designtokens.org/TR/2025.10/color/)
- **Learn how to combine sets for different contexts.** Consult the Resolver Module when theme or brand combinations outgrow the starter’s explicit file selection. Its documents list sets and modifiers, plus a resolution order where later entries win, and use the `.resolver.json` extension. [Resolver Module 2025.10](https://www.designtokens.org/TR/2025.10/resolver/)
- **Generate outputs for another platform.** Style Dictionary’s examples show token inputs and build configuration. [Basic GitHub example](https://github.com/style-dictionary/style-dictionary/tree/main/examples/basic) · [Getting started](https://styledictionary.com/getting-started/installation/)
