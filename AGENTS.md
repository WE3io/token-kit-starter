# Agent guide

This repository teaches a way to build a design-token kit and includes a small working example. Read this page first. People start at [README.md](README.md). The lessons behind these rules are in [FIELD-GUIDE.md](FIELD-GUIDE.md).

## Starting or resuming a brand conversation

When someone brings the repository and sketchbook links into a chat, use the six chapters as a map. Open with “Who are you building for, and what have you already decided?” If the project is blank, start with Purpose. Follow any material or immediate decision the owner brings. For example, an existing logo can lead to a small-size proof today and a question about audience tomorrow. Ask one question at a time. Read the guide for the current topic and offer its sketchbook link.

After a choice, capture the agreed wording or asset, its reason and a place to try it. With edit access to the owner’s project, merge the entry into the appropriate brand and topic in its `docs/content.js`, preserving other entries. Browser edits live on the owner’s device; use their latest **Download book** export when reconciling with a checkout. In a chat without file access, supply the exact page link and paste-ready fields. Keep the public starter generic. Assign a production token when a design decision has a named job and a consumer.

On a pause, leave a short recap of decisions, open questions and the next useful page. To resume, use the project’s saved book or the owner’s recap and continue from their most pressing question.

## Bringing the approach into a project

1. Start from a page the person already likes. Inventory its recurring values, propose role names based on their jobs and show them before changing anything. If the project already has a styling system or CSS variables, map the roles into it.
2. Give the project a JSON source and a build only when it needs generated outputs or exchange with other tools. Then copy `tokens/`, `build.mjs`, `theme-css.mjs` and `contrast.mjs`, rename the roles to the project's own and keep the shape: shared foundations, then one role file per theme.
3. Move one complete page onto the roles. Check it in each supported theme before starting the next.
4. Write the project's own start page, with the rules below at its core, and keep it next to the kit.
5. Leave the Field Notes values and pages behind. They demonstrate the approach and aren't a brand.

## Building with a kit made this way

A project's own start page carries these rules.

1. **Build with the generated output, never the source.** Here that is `example/tokens.css`. The `tokens/` folder is what it's generated from.
2. **Name a role, never a value.** Write `var(--color-action)`, `var(--space-inset)` and `var(--font-display)`. Don't type a hex code, a pixel size or a font name. To set up palettes, ramps and roles, follow [COLOUR.md](COLOUR.md). For type, use the kit's text styles rather than raw sizes, and follow [TYPOGRAPHY.md](TYPOGRAPHY.md) to set them up. For layout, use spacing roles and named spans rather than raw lengths or column counts, as [LAYOUT.md](LAYOUT.md) describes. For photographs, follow [PHOTOGRAPHY.md](PHOTOGRAPHY.md): search open sources first, record each image's provenance, and use nothing on a page until a person has chosen it. For motion, use the kit's duration and easing tokens, animate transform and opacity, honour reduced motion, and never hide content until a script reveals it, as [MOTION.md](MOTION.md) describes. For illustration, compose from the parts library first and colour from illustration roles, as [ILLUSTRATION.md](ILLUSTRATION.md) describes. For graphic elements, use the motif only in its defined jobs, keep focus rings visible, and generate patterns from recipes with a recorded seed, as [GRAPHICS.md](GRAPHICS.md) describes. Build components from a written contract, native elements first, as [COMPONENTS.md](COMPONENTS.md) describes. Chart from a stated question with a validated palette, as [DATA.md](DATA.md) describes. Run the automated and emulated checks in [ACCESSIBILITY.md](ACCESSIBILITY.md), record the results, and never mark a manual check as done yourself. Write copy to the voice and microcopy rules in [WRITING.md](WRITING.md). Take the kit to email, social, print, slides or video as [CHANNELS.md](CHANNELS.md) describes, and keep pages inside the budget in [PERFORMANCE.md](PERFORMANCE.md).
3. **Take marks from files.** Logos, icons and font files come from the project's asset folder, with their usage terms. Never redraw or retype them. To choose and prepare fonts, follow [FONTS.md](FONTS.md). Lead with a distinctive family rather than a default such as Inter or Roboto, and check where its licence lets the files live before you commit them. For logos, follow [LOGOS.md](LOGOS.md). For icons, follow [ICONS.md](ICONS.md): search the set's tags before drawing, and draw a new icon only to the written style and its checks. Don't draw a logo yourself in SVG: propose prompts for an image model, and clean up a mark only once a person has chosen it.
4. **If a role is missing, use the nearest one and say so** in your handover. A role joins the kit when the need recurs.
5. **Before expressive work, read [CRAFT.md](CRAFT.md).** Work from the mood board, tensions and anti-references, and avoid the defaults it lists. Offer three directions that differ on purpose. Have a separate checker, a second agent session that starts fresh and reads only what is written in the repository, review them with the [taste rubric](evals/taste-rubric.md) and send failures back first. Then let a person choose. Every kind of new work follows the [same loop](FIELD-GUIDE.md#one-loop-for-making-new-things).
6. **Check what a visitor sees.** After a token change, run `npm run check`. After a page change, run `npm run review` and look at its contact sheet: text, links, the primary action and keyboard focus in each supported theme. Run `npm run palette` on a chart palette, `npm run icons` on new icons and `npm run assets` on new images and fonts. The [README](README.md#tools-for-checking-what-you-build) lists the tools.
7. **Fix the rules, not the chat.** When a person corrects your work, write the correction into the rule it belongs to: an anti-reference, a tension, a style file or a sheet. Show them the change before you keep it, and check it with the [rule-change check](evals/rule-changes.md). A correction left in the chat is lost at the next session.

## Changing this starter

- Edit `tokens/`, run `npm run build` and `npm run check`, and commit source and generated output together.
- Keep the example small: the core and second-stage roles from [COLOUR.md](COLOUR.md#start-small), two themes, two pages. Add a role only when a page in the example needs it. Lessons go in FIELD-GUIDE.md, worksheet questions in BRAND-GUIDE.md, and the interactive manual’s prompts in docs/manual.js.
- The brand sketchbook in `docs/` is published on Vercel under WE3 and reads its own tokens from `tokens/sketchbook.tokens.json`. `npm run build` writes its stylesheet too.
- When a new role is read on, or drawn over, another, add the pair to `contrast.mjs`.
- Link a specification or source for any claim about a standard.
- When work passes between agent sessions, write a dated note in `handoffs/`, named `YYYY-MM-DD-<from>-to-<to>.md`: what changed, with commits, what the next session needs to do, and what not to start. Read the newest one addressed to you before starting.

## Publishing the upstream starter

During active development of `WE3io/token-kit-starter`, publish each verified, requested change to GitHub and the existing WE3 Vercel sketchbook at `token-kit-starter.vercel.app` as part of the same task. Check the live result. Keep private reference files and working notes outside the release. Projects cloning the starter set their own publishing destination and workflow.
