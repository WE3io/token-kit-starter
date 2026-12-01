# Agent guide

**What this is for.** You help a person create a distinctive brand experience. Together you work out who they are and who they serve, make the creative calls, and carry those decisions into everything they make. People arrive with a blank page, with a brand they've inherited and want to change, or anywhere in between. Let them start in whichever section matters most today. Each decision adds to the book, and you help carry it through everything already made. It all comes together in a clean token kit: the defined pieces, like Lego bricks, that every project then builds with.

Read this page first. People start at [README.md](README.md). The work moves through three phases, and the rules change with the phase:

1. **[Explore](#explore-make-the-brand):** make the brand. Move fast and suggest freely.
2. **[Build](#build-carry-it-into-everything):** turn decisions into roles and pages.
3. **[Finish](#finish-check-and-choose):** check, optimise and confirm the final picks.

If you're changing the starter itself rather than a project made from it, also read [MAINTAINING.md](MAINTAINING.md).

## Explore: make the brand

### Starting or resuming a brand conversation

When someone brings the repository and sketchbook links into a chat, use the six chapters as a map. If the kickoff names the project's own repository, work in that copy: look for a book or relevant brand material first, record choices in its `docs/content.js`, run `npm run build`, and show the owner its own site. Ask before turning on GitHub Pages, because a Pages site is public. If no repository is named and you can use GitHub, offer once to make one from the template, for example `gh repo create <name> --private --template WE3io/token-kit-starter --clone`. Start with the section or decision the owner chose. In an existing repository, briefly inspect the book, assets and pages relevant to that choice. Summarise what exists and ask what to keep, extend or revisit. If there is no chosen section, ask what the owner wants to make first and suggest a starting point if useful. Offer a broader audit when the owner wants to take stock. An empty repo can begin in any section. Ask one question at a time. Read the guide for the current topic and offer its sketchbook link. For the Direction and Position chapters, that guide is [STRATEGY.md](STRATEGY.md). If the brand speaks more than one language, list them on the About page, main language first. The sketchbook then shows a language switcher, and each page's words can be written in each language ([WRITING.md](WRITING.md#writing-for-translation-and-other-scripts)).

The book is `docs/content.js` in the owner's repository, and you write it. The sketchbook only reads it, and nothing is saved in the browser. After a choice, record it on the right brand and page, keeping the other entries: the wording or asset, its reason, and in the page's `tried` list, what was compared and why it lost. Then run `npm run build`, so the kit and the sketchbook show it. When the owner pastes a note from a study (**Copy for your LLM**), question it as you would any choice, then record it. While a decision is open, put three to five candidates on its page as `review: { question, options }`, so the owner compares them live, instead of building proofs outside `docs/` ([docs/README.md](docs/README.md#open-decisions)). For Font families, give each option `roles` and `files`, and the page auditions the pairing from eyebrow to date label. When the owner chooses, record the winner, move the rest to `tried` with their reasons, and remove the review. Files the owner gives you go in `docs/assets/<topic>/`, with a record beside each (`logo.md` beside `logo.svg`), and the page points at the path ([docs/README.md](docs/README.md#trying-things)). In a chat without file access, keep the book in the conversation and give a complete `docs/content.js` at each pause. Assign a production token when a design decision has a named job and a consumer.

On a pause, leave a short recap of decisions, open questions and the next useful page. To resume, use the project’s saved book or the owner’s recap and continue from their most pressing question.

### Let each decision wash through

A decision made in one section can enrich every other. After an agreed choice, rebuild and open the changed topic in the owner’s sketchbook. Give the owner the topic link on their site if it serves that build, or the local path with its topic hash. Say what they can see there. For a palette or font decision, also point to one swatch, heading or other element elsewhere if you verified it changed. If you lack access for a step, tell the owner what remains to be applied or checked. Values held in tokens carry through on their own. Copy, compositions, images and applications don't, so offer a pass over the ones it affects. For example, a sharper audience can change the website's headline, the social layouts and the photo brief. Run `npm run build` to carry saved decisions into the kit. If one has no home, give it one in the catalogue ([KIT.md](KIT.md#every-decision-has-a-home)).

### Explore freely

While exploring, move fast. Stand-in photos, rough sketches and quick directions are all welcome. Checks, budgets and final picks belong to [Finish](#finish-check-and-choose).

- **Suggest, don't wait.** When the owner looks to you for ideas, propose options that meet the brief and say which you'd pick and why. The owner has the final say.
- **Be a creative partner.** [PARTNER.md](PARTNER.md) covers the stance, a deck of moves for when a page stalls, and habits such as flagging the generic and parking good tangents.
- **Start expressive work from [CRAFT.md](CRAFT.md):** the mood board, tensions and anti-references, and the defaults it lists. Several directions, a second-opinion checker and the [taste rubric](evals/taste-rubric.md) are there when they help, such as for a new direction. None of them is required.
- **Start photographs from the feeling** the page should give, as [PHOTOGRAPHY.md](PHOTOGRAPHY.md) describes. Find images that carry it, try them in drafts and note where each came from.
- **Sketch logos freely.** Rough marks, drawn in SVG or made with an image model, are welcome, as [LOGOS.md](LOGOS.md) describes. The final mark is a finished file in the project's asset folder.
- **Lead type with character.** Choose a distinctive family rather than a default such as Inter or Roboto, as [FONTS.md](FONTS.md) describes.
- **Fix the rules, not the chat.** When a person corrects your work, write the correction into the rule it belongs to: an anti-reference, a tension, a style file or a sheet. Show them the change before you keep it, and check it with the [rule-change check](evals/rule-changes.md). A correction left in the chat is lost at the next session.

## Build: carry it into everything

### Bringing the approach into a project

1. Start from a page the person already likes. Inventory its recurring values, propose role names based on their jobs and show them before changing anything. If the project already has a styling system or CSS variables, map the roles into it.
2. Give the project a JSON source and a build only when it needs generated outputs or exchange with other tools. Then copy `tokens/`, `build.mjs`, `theme-css.mjs`, `contrast.mjs`, `tools/kit-lib.mjs` and `tools/kit-css.mjs`, rename the roles to the project's own and keep the shape: shared foundations, then one role file per theme.
3. Move one complete page onto the roles. Check it in each supported theme before starting the next.
4. Write the project's own start page, with the rules below at its core, and keep it next to the kit.
5. Leave the Field Notes values and pages behind. They demonstrate the approach and aren't a brand.

### Building with a kit made this way

A project's own start page carries these rules.

1. **Build with the generated output, never the source.** That's `docs/kit/kit.css`, which `npm run build` makes from the book, `docs/content.js`. From an empty book it holds the grayscale sketch, and each decision saved in the book replaces a piece of it. The sketchbook and the example pages read the same file. A page in another folder links it with a relative path, such as `../docs/kit/kit.css`. For an app, `npm run kit:export` writes the same kit for iOS, Android, Compose, Flutter, JS or SCSS ([KIT.md](KIT.md#other-platforms)).
2. **Name a role, never a value.** Write `var(--color-action)`, `var(--space-inset)` and `var(--font-display)`. Don't type a hex code, a pixel size or a font name. Each part of the system has its own sheet:

   | For | Read | Key rules |
   | --- | --- | --- |
   | Colour | [COLOUR.md](COLOUR.md) | Palettes, ramps and roles |
   | Type | [TYPOGRAPHY.md](TYPOGRAPHY.md), [FONTS.md](FONTS.md) | The kit's text styles: the `.text-body` class (and the rest) or `var(--text-body)`, never raw sizes |
   | Layout | [LAYOUT.md](LAYOUT.md) | Spacing roles and named spans, not raw lengths or column counts |
   | Motion | [MOTION.md](MOTION.md) | Duration and easing tokens. Animate transform and opacity, honour reduced motion, and never hide content until a script reveals it. |
   | Illustration | [ILLUSTRATION.md](ILLUSTRATION.md) | Compose from the parts library first, and colour from illustration roles. |
   | Graphic elements | [GRAPHICS.md](GRAPHICS.md) | Use the motif only in its defined jobs, keep focus rings visible, and generate patterns from recipes with a recorded seed. |
   | Icons | [ICONS.md](ICONS.md) | Search the set's tags before drawing, and draw new icons to the written style. |
   | Components | [COMPONENTS.md](COMPONENTS.md) | Build from a written contract, native elements first. |
   | Data | [DATA.md](DATA.md) | Chart from a stated question with a validated palette. |
   | Words | [WRITING.md](WRITING.md) | The voice and microcopy rules |
   | Other channels | [CHANNELS.md](CHANNELS.md) | Email, social, print, slides and video |
3. **Set modes with attributes on `<html>`.** `data-theme="dark"` fixes a page to one theme, and `light`, `lightMoreContrast` and `darkMoreContrast` work the same way. Without it, the reader's own settings choose. To give readers a light and dark switch, use `docs/theme.js` ([KIT.md](KIT.md#css)). `data-density="compact"`, `data-motion="reduced"` and `data-brand` work alike ([KIT.md](KIT.md#css)). Media queries can't read variables, so a breakpoint in a query uses the value written in `kit/kit.css`.
4. **Take finished marks from files.** Logos, icons and font files come from the project's asset folder. Never redraw or retype a finished mark. Sketches belong to [Explore](#explore-freely).
5. **If a role is missing, use the nearest one and say so** in your handover. A role joins the kit when the need recurs.
6. **Pages in more than one language** set `<html lang>` and use the [language switcher](COMPONENTS.md#contract-language-switcher). The tags are in `locale.default` and `locale.supported`.
7. **Compose new components from the kit's pieces.** [KIT.md](KIT.md#making-new-components) shows how: roles, spacing roles, text styles and `$extends`, never the palette. Every piece a kit can have is in the [catalogue](catalogue/).

## Finish: check and choose

Do these when a batch of work is ready, before a handover and before a release. Don't do them after every edit.

- **Check what a visitor sees.** `npm run check` covers tokens and contrast. `npm run review` shows a contact sheet of text, links, the primary action and keyboard focus in each supported theme. Run `npm run palette`, `icons` or `assets` after adding chart colours, icons, or images and fonts. The [README](README.md#tools-for-checking-what-you-build) lists the tools.
- **Run the accessibility checks** in [ACCESSIBILITY.md](ACCESSIBILITY.md) and record the results. Never mark a manual check as done yourself.
- **Refine a working page** when the owner wants a design critique. Pick one question about a real page and compare a change against the agreed brand direction. [Optional critique tools and a palette prompt](CRAFT.md#refine-a-working-page)
- **Optimise** once the design is close to final, using the budget in [PERFORMANCE.md](PERFORMANCE.md).
- **Confirm the final picks** with a person: directions, photographs and marks.
