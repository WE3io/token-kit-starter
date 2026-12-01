# Brand sketchbook and token kit

**Make a distinctive brand with an LLM, and carry it into everything you make.** Work out who you are and who you serve, make the creative calls together, then let one set of decisions run through your website, documents, social posts and print.

Start wherever you are: a blank page, a brand you've inherited and want to change, or anything in between. Work on whichever section matters most today. Each decision adds to the book and carries through everything already made. It all comes together in a clean token kit: the defined pieces, like Lego bricks, that every project then builds with.

There are three parts:

- **The [brand sketchbook](https://we3io.github.io/token-kit-starter/)** is where the brand gets made. Its six chapters run from purpose and audience to applications, and each page starts with a conversation.
- **The sheets,** such as [CRAFT.md](CRAFT.md), [WRITING.md](WRITING.md) and [COLOUR.md](COLOUR.md), hold the know-how an LLM draws on for each page.
- **The token kit** gives each recurring decision a name and keeps its value in one place. A button asks for the **action** colour, and each theme decides what that colour is, so one edit changes every page that uses it.

Checks for quality, accessibility and speed come in as the work gets close to final.

## The brand sketchbook

[Open the interactive brand sketchbook](https://we3io.github.io/token-kit-starter/) or its [References index](https://we3io.github.io/token-kit-starter/#references). For offline use, open `docs/index.html` from your clone. Each dot matrix page explains a brand decision, why it matters and one way to begin. Talk each page through with your LLM, and try things in its studies: palette swatches, type scales, motion, layouts and photographs. Untouched pages keep their prompts. The optional product chapter goes deeper into interaction, evidence and accessibility.

**The book lives in `docs/content.js`** in your project's repository. Your LLM writes it as you talk, and the sketchbook reads it. Nothing is saved in the browser. When a study gives you something worth keeping, **Copy for your LLM** hands it to the conversation, and the LLM records it with what you tried. One brand works immediately, and a family can share selected pages. [How the book works](docs/README.md) · [Sketchbook design tokens](tokens/sketchbook.tokens.json) · [Brand guide worksheet](BRAND-GUIDE.md).

**Starting or continuing a project?** Paste your project’s repository into the sketchbook if you have one. Choose a section or leave **Decide with my LLM** selected, then use **Copy kickoff prompt** to start the chat. Choosing a section also gives you a direct link to its page. The agent looks at the relevant material and asks what you want to make, keep or change. The agent records each choice in your project's book. In a chat without access to your files, it keeps the book in the conversation and gives you a complete `docs/content.js` when you pause. Each topic leads with the page you are making. Its tools, worked example and sources open underneath. **Read brand book** gathers the included entries into a reading edition. [Review the whole system with an LLM](REVIEW-PROMPT.md)

## Start a new project

This repository is the method: the sheets, the tools, the agent rules and the sketchbook app. Each new project gets its own copy and fills in its own content. The sketchbook works the same way in every copy. Only `docs/content.js`, which holds the answers, belongs to the project.

1. **Copy the starter.** Use the latest tagged release if there is one, or `main` until then. Note in the project's README which one you started from.
2. **Clear out the starter's own history.** Delete `handoffs/`, `TODO.md` and `MAINTAINING.md`. Delete the Field Notes example pages once your own pages replace them.
3. **Put the book online, if you want to.** In the copy's settings on GitHub, open **Pages**, choose **Deploy from a branch**, then `main` and `/docs`. Each push then updates the book at `https://<owner>.github.io/<repository>/` within a few minutes, so you can see what the agent writes. A Pages site is public even when the repository is private, unless the organisation uses GitHub Enterprise Cloud. If the brand must stay private until launch, open `docs/index.html` from the copy instead, or use a host with access control. `vercel.json` is ready for Vercel.

   Whatever the host, each push should show up within about a minute, because the owner reviews by looking. Publish one branch with `docs/` served directly, from an account owned by whoever pushes. Avoid two traps. On Vercel's free Hobby plan, a private repository in a GitHub organisation won't deploy, and only the plan owner's commits do ([Vercel](https://vercel.com/docs/git#deploying-private-git-repositories)). And staging behind a preview branch adds a step before anything shows.
4. **Fill in the sketchbook.** Choose a starting section on the front page and copy the kickoff, or open any topic and copy its conversation starter. The agent asks one question at a time and helps decide where to go next. See [Starting or resuming a brand conversation](AGENTS.md#starting-or-resuming-a-brand-conversation). When you reach the visual pages, [CRAFT.md](CRAFT.md) helps with a mood board, tensions and anti-references.

   The agent writes `docs/content.js` while you talk, and you see each page in the sketchbook. To try something, use the page's study and **Copy for your LLM**, then paste the note into the chat. The agent questions it, then records the choice and what you tried. Files such as a logo go in `docs/assets/`, with a record beside each.
5. **Turn decisions into the kit.** Run `npm run build`. It builds `docs/kit/` from the book: every decision lands in a token, the book or an asset. `docs/kit/report.md` shows what's decided, what's still the sketch, and anything without a home ([KIT.md](KIT.md)). The sketchbook and your pages then wear the brand.
6. **Check and record** as the work gets close to final. Run `npm run check` and `npm run review`. Write the project's own start page from [AGENTS.md](AGENTS.md).

| Yours: replace and keep | From the starter: keep, and update from newer releases |
| --- | --- |
| `docs/content.js` and its attachments | The sheets (`*.md`) and `evals/` |
| `docs/kit/`, which `npm run build` makes from your book | `tools/`, `catalogue/`, `tokens/`, `build.mjs`, `theme-css.mjs`, `contrast.mjs` |
| Your brand notes: mood board, tensions, voice, taste log, past briefs | The sketchbook app in `docs/` |
| Your pages, assets and their provenance records | The rules in AGENTS.md, which your start page builds on |

To take a later release, compare it with the one you started from and copy over the right-hand column only. When a project teaches something that would help every project, write it back into this starter without the project's specifics.

**Prompt for a coding assistant,** to set up the copy. The sketchbook's kickoff prompt starts the brand conversation itself.

```text
Copy https://github.com/WE3io/token-kit-starter into this project and read AGENTS.md first.
Note in our README which release or commit you copied. Remove handoffs/, TODO.md and
MAINTAINING.md. Ask me whether the book can be public. If it can, turn on GitHub Pages for
main and /docs. Then start the brand conversation as AGENTS.md describes, from wherever I am,
and write my answers into docs/content.js; don't invent them. When we reach the visual pages,
use CRAFT.md with me. Turn decisions into tokens as they settle, following COLOUR.md,
FONTS.md and TYPOGRAPHY.md, and run npm run check and npm run review at milestones.
```

## See the process work in five minutes

The sketchbook and the example website both run on the kit their book generates. With an empty book they're in the grayscale sketch. Each saved decision dresses them in the brand.

1. Download this repository from **Code → Download ZIP** and extract it, or clone it. Open `docs/index.html` (the sketchbook) and `example/index.html` (a website built from the same kit). Both read [`docs/kit/kit.css`](docs/kit/kit.css), and both work offline.
2. Give the book a primary colour. In `docs/content.js`, change `pages: {}` to `pages: { colour: { roles: { primary: '#3f6b4a' } } }`, or ask your LLM to do it. To find a colour first, use the sketchbook's colour study and **Copy for your LLM**.
3. Install Node.js 22 or newer. In the repository directory, run `npm ci`, then `npm run build`. Refresh both pages. The website's links and primary action take your colour, in light and dark (try **Dark theme**, or your system's dark mode). [`docs/kit/report.md`](docs/kit/report.md) shows where the decision landed.
4. Run `npm run check`. It confirms that the kit matches the book and that every colour pair has enough contrast, in every theme.

| Where to look | What it holds |
| --- | --- |
| [The book](docs/content.js) | Your decisions, saved by the sketchbook |
| [The kit](docs/kit/) | Generated by `npm run build`: the token files, `kit.css` and `report.md`. Don't edit it by hand. |
| [The catalogue](catalogue/) | Every piece a kit can have, and where each decision lands ([KIT.md](KIT.md)) |
| [The sketchbook's own pieces](tokens/sketchbook.tokens.json) | The notebook's chapter colours, dot matrix and proofs, built on the kit's roles and added to its kit |
| [Page styles](example/site.css) | Layout and recipes. The same primary action uses `var(--color-action)` and `var(--color-on-action)` everywhere. |
| [Example page](example/index.html) · [Style guide](example/guide.html) | Two consumers of the kit's stylesheet. Edit their content independently. |
| [A hand-written kit](tokens/) and its [contrast check](contrast.mjs) | The small kit that [COLOUR.md](COLOUR.md#worked-example-this-starters-colours) uses as its worked example |

## Bring the approach to your own site

Start with a page whose design you want to keep. Pick one repeated decision you can recognise in a second place. Name it by its job, wire both places to the same value, then change it once to prove the connection. If your site already has a theme or CSS variables, map these roles into that system. A small site can begin with a single CSS file. Add a JSON source and build step when you need generated outputs or exchange with other tools.

**Prompt for a site builder or coding assistant**

```text
Use the page I selected as the visual reference. Identify its recurring text, background, action, spacing and typography decisions. Show me the existing values and propose names based on their jobs. Use my site's existing styling system and keep my current appearance. Apply the roles to one page and a small style guide with the same button or link. Tell me which source to edit and show that one change updates both places. Check keyboard focus and text contrast in each theme we actually support.
```

## Guides by task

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
