# Icons that extend cleanly

An icon set is a small visual language: one grid, one stroke, one way of turning corners, and a vocabulary of metaphors. A kit needs that language written down precisely enough that a person, or a language model, can draw the icon you're missing and have it sit beside the others without anyone noticing. This sheet covers:

- what an icon system decides;
- open libraries worth building on, with their licences;
- how to write the style down as a seed and extend it with an LLM;
- one-colour, duotone and blended icons driven by tokens;
- accessibility and delivery.

Figures and licences were checked on 29 November 2026.

## What an icon system decides

The examples come from Lucide's [design guide](https://lucide.dev/guide/design/icon-design-guide), [specification](https://lucide.dev/contribute/icons/specification) and [code conventions](https://lucide.dev/contribute/icons/code-conventions), the most precise public icon specification we found.

| Element | What to decide | Lucide's answer |
| --- | --- | --- |
| Canvas | The size icons are drawn at | “Icons must be designed on a 24 × 24-pixel canvas”, `viewBox="0 0 24 24"` |
| Padding | Space between the artwork and the canvas edge | “At least 1 pixel” |
| Stroke | Width, alignment, caps and joins | “Strokes must be 2 pixels wide”, centred, never mixed. Round caps and joins. |
| Corners | The radius for each size of shape | 2 px for shapes at least 8 px wide or tall, 1 px for smaller ones. “Don't round corners where more than two lines meet.” |
| Spacing | The minimum gap between parts | “At least 2 pixels” between distinct elements |
| Elements | What an icon file may contain | Only `path`, `line`, `polyline`, `polygon`, `circle`, `ellipse` and `rect`. “Do not use transforms, filters, fills, or explicit stroke colors.” |
| Weight | How heavy an icon looks next to the others | Compare against a circle and a square, then view it at size and blur it |
| Styles | Outline, filled, duotone and weights | Phosphor offers six weights: thin, light, regular, bold, fill and duotone. SF Symbols offers nine weights in three scales. |
| Sizes | The sizes used and what the stroke does at each | See [Sizes and stroke](#one-colour-duotone-and-blend) below |
| Colour | Where colour comes from | `stroke="currentColor"`, so an icon takes the colour of the text around it |
| Metaphors and names | One agreed metaphor per concept, a name and search tags | Every Lucide icon has a metadata file with its tags |

## Libraries worth building on

Pick one set and stay with it. Mixing sets breaks the language faster than anything else. If you expect to extend the set, choose one with a published specification.

| Library | Style | Size | Licence |
| --- | --- | --- | --- |
| [Lucide](https://lucide.dev/) | Outline, 24 px grid, 2 px stroke | 2,100+ | ISC |
| [Tabler](https://tabler.io/icons) | Outline and filled, “a consistent 24x24 grid and 2px stroke” | 6,550+ | MIT |
| [Phosphor](https://phosphoricons.com/) | Six weights including duotone, drawn as filled outlines on a 256-unit grid ([working from Phosphor](#working-from-phosphor)) | 1,512 per weight (version 2.1.1) | MIT |
| [Material Symbols](https://developers.google.com/fonts/docs/material_symbols) | Outlined, rounded and sharp, as a variable font with fill (0–1), weight (100–700), grade and optical size (20–48) | Thousands | Apache 2.0 |
| [Heroicons](https://heroicons.com/) | Outline and solid | Hundreds | MIT |
| [Iconoir](https://iconoir.com/) | Outline, with solid variants | 1,383 | MIT |
| [Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons) | Regular and filled, from Microsoft | Thousands | MIT |
| [IBM Carbon icons](https://github.com/carbon-design-system/carbon) | IBM's product set | Thousands | Apache 2.0 |
| [Radix Icons](https://radix-ui.com/icons) | Crisp 15×15 icons | Hundreds | MIT |
| [Octicons](https://primer.style/octicons/) | GitHub's set | Hundreds | MIT |
| [Bootstrap Icons](https://icons.getbootstrap.com/) | Outline and filled | Thousands | MIT |
| [Hugeicons](https://hugeicons.com/icons) | A large set with a free tier (`@hugeicons/core-free-icons`) | Thousands | MIT for the free set |
| [Remix Icon](https://remixicon.com/) | Line and fill | Thousands | Remix Icon License 1.0 (January 2026): free for commercial use and changes, but “NOT” to be sold or packaged “as an independent icon pack, icon library, or icon font” |
| [Font Awesome Free](https://fontawesome.com/) | Solid, regular and brand icons | Thousands | Icons under CC BY 4.0, which requires attribution. Its duotone style is Pro only. |
| [Feather](https://feathericons.com/) | The outline set Lucide grew from | Hundreds | MIT. Little recent activity, so prefer Lucide. |

Apple's [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) are for Apple platforms. Its guidelines prohibit using symbols, or anything “confusingly similar”, in “app icons, logos, or any other trademarked use”. Read Apple's terms before using them anywhere else.

To search across sets, use [Iconify](https://iconify.design/). It holds “over 300k icons from more than 200 open source icon sets”, and its [collections list](https://api.iconify.design/collections) records each set's licence. [Icônes](https://icones.js.org/) lets you browse the same sets.

## Write the style down: the seed

An icon style becomes extendable once it's written as rules and shown with examples. Keep both next to the icons.

**A style file.** Record each rule as a value a script can check:

```json
{
  "canvas": 24,
  "viewBox": "0 0 24 24",
  "padding": 1,
  "stroke": { "width": 2, "linecap": "round", "linejoin": "round", "color": "currentColor" },
  "cornerRadius": { "default": 2, "small": 1, "smallBelow": 8 },
  "minGap": 2,
  "elements": ["path", "line", "polyline", "polygon", "circle", "ellipse", "rect"],
  "forbidden": ["transform", "filter", "style", "fill or stroke colours", "use"],
  "layers": { "line": "the outline, class=\"line\"", "tone": "an optional filled shape behind it, class=\"tone\"" },
  "decimals": 3,
  "seed": ["notebook", "leaf", "house", "search", "calendar", "user", "settings", "arrow-right"]
}
```

**Seed icons.** Choose 8 to 12 existing icons that show the style's range: one built on a circle, one on a square, one on diagonals, a detailed one, a sparse one, and one with a tone layer. They are the examples every new icon is drawn against.

**A metaphor list.** For each concept, record the metaphor you chose and why, such as “settings: a cog, never sliders”. Consistent metaphors matter as much as consistent strokes.

## Extend the set with an LLM

Icons in a style like this are short lists of coordinates on a 24-unit grid. A language model that reads the rules and a few examples can write them. The quality comes from the checks, not the first draft. Asked for “an icon” with no rules, a model draws whatever it likes, and the result rarely matches.

1. **Search before you draw.** Look in your own set's tags first. Then use the Iconify search API, with no key needed: `curl "https://api.iconify.design/search?query=notebook"`. If another set has the concept, use its metaphor as a reference, but redraw it to your rules rather than mixing sets.
2. **Brief the model.** Give it:
   - the style file;
   - the three to five seed icons closest in shape;
   - the concept and its metaphor;
   - a strict output contract: one SVG with the root attributes from the style file, only the allowed elements, and the classes `line` and `tone`.
3. **Ask for three variants,** with different compositions or metaphors.
4. **Check them with a script.** This starter's `npm run icons -- icons/` reads `icons/style.json` and confirms each rule below. Add `--sheet` for the contact sheet in step 5. It should confirm:
   - the root attributes and viewBox;
   - that only the allowed elements are used, with no transforms or colours;
   - that every coordinate sits inside the padding, between 1 and 23;
   - the stroke width;
   - decimals rounded to the agreed precision.

   Then run [SVGO](https://github.com/svg/svgo) with a configuration that keeps the viewBox and the classes. Lucide's own repository lints every contributed icon (`pnpm run lint:icons`), which is a good model.
5. **Check them by eye.** Make a contact sheet at 16, 24 and 48 px, beside the seed icons, on light and dark backgrounds, and in each colour mode. Use Lucide's tests: compare the weight against a circle and a square, and blur the icon at its intended size.
6. **Finish by hand.** Fix optical balance and snap points to the grid. Add the icon's tags, and record where it came from: the model, the date, the style file's version and who edited it.

For illustrative icons that need more than lines, generate vector options with an image model (see the AI section of [LOGOS.md](LOGOS.md)), then redraw the one you choose to the style file. An open-source [icon-set-generator skill](https://github.com/jezweb/claude-skills/blob/main/plugins/design-assets/skills/icon-set-generator/SKILL.md) (MIT) for Claude Code takes the same approach: a `style-spec.json`, an identical viewBox and stroke attributes for every icon, and `currentColor` throughout.

**Prompt for a coding assistant**

```text
We need an icon for "<concept>", using the metaphor "<metaphor>". Read icons/style.json and the
seed icons it lists. First search our icon tags and the Iconify API in case one exists. If not,
draw three variants as SVG that follow every rule in style.json: the same root attributes,
only the allowed elements, coordinates between 1 and 23, a "line" layer and an optional
"tone" layer. Check each one with our icon check, then render a contact sheet at 16, 24 and
48 px beside the five closest seed icons, in light, dark and blend modes. Don't add any icon
to the set until I've picked one.
```

## One colour, duotone and blend

Draw every icon in two layers. The `line` layer is the outline. The optional `tone` layer is a filled shape behind it. Tokens then give three modes, and each theme supplies its own colours:

- **One colour:** the line in the text colour, with the tone hidden.
- **Duotone:** the line plus a soft tone in a second colour.
- **Blend:** the line runs as a gradient from one palette to another, with a tone from the second.

```css
:root {
  --icon-primary: var(--color-text);
  --icon-secondary: var(--palette-pine);
  --icon-from: var(--palette-pine);
  --icon-to: var(--palette-plum);
}
[data-theme="dark"] {
  --icon-secondary: var(--palette-seafoam);
  --icon-from: var(--palette-seafoam);
  --icon-to: color-mix(in oklab, var(--palette-plum), white 45%);
}
.icon { width: var(--icon-size, 24px); height: var(--icon-size, 24px); fill: none;
  stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.line { stroke: var(--icon-stroke, var(--icon-primary, currentColor)); }
.tone { fill: var(--icon-secondary, currentColor); opacity: var(--icon-tone-opacity, 0); stroke: none; }
.is-duotone { --icon-tone-opacity: .3; }
.is-blend { --icon-stroke: url(#icon-blend); --icon-tone-opacity: .2; --icon-secondary: var(--icon-to); }
```

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="icon-blend" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
    <stop offset="0" style="stop-color: var(--icon-from)"/>
    <stop offset="1" style="stop-color: var(--icon-to)"/>
  </linearGradient>
  <symbol id="notebook" viewBox="0 0 24 24">
    <rect class="tone" x="4" y="2" width="16" height="20" rx="2"/>
    <g class="line"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 2v20"/><path d="M12 7h4"/><path d="M12 11h4"/></g>
  </symbol>
</defs></svg>

<svg class="icon is-blend" aria-hidden="true"><use href="#notebook"/></svg>
```

We rendered this in a browser, in both themes and at 16, 24 and 48 px. Three things we learned:

- **Styles must reach icons by inheritance.** A selector such as `.icon .line` doesn't match inside a `<use>` copy, so the first attempt drew nothing. Custom properties do inherit, which is why every colour above is a variable.
- **A shared gradient takes its colours from where it's defined.** Define it once per page, coloured from the page's theme tokens. Switching `data-theme` on `<html>` then recolours every blended icon. Icons that each carry their own gradient need unique IDs.
- **Large icons get heavier.** At 48 px, a 24-unit icon draws its 2-unit stroke 4 px wide. Keep the stroke constant with [`vector-effect: non-scaling-stroke`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/vector-effect) (Lucide's React package has an `absoluteStrokeWidth` option), or draw a separate master for large sizes.

This pattern colours strokes. For a set drawn as filled outlines, such as Phosphor, colour the fill instead ([below](#working-from-phosphor)).

Others solve the same problem:

- **Font Awesome Pro:** its duotone icons give “the secondary layer … an opacity of 40%”, controlled by `--fa-primary-color`, `--fa-secondary-color` and `--fa-secondary-opacity` ([duotone docs](https://docs.fontawesome.com/web/style/duotone)).
- **SF Symbols:** offers “monochrome, hierarchical, palette, and multicolor” rendering.
- **Material Symbols:** moves from outline to filled along its fill axis.

Check contrast in every mode. Icons that carry meaning need 3:1 against their background ([WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)), and that includes the lighter end of a blend.

## Working from Phosphor

Duotone is one of Phosphor's six weights, which makes it a natural base for two-colour icons. Here is what its package, `@phosphor-icons/core` (MIT), contains, checked in version 2.1.1:

- **1,512 icons in each weight,** as `assets/<weight>/<name>-<weight>.svg`, with catalogue data (tags, categories and release versions) that agents can search.
- **A 256-unit grid of filled shapes.** Every file uses `viewBox="0 0 256 256"` and `fill="currentColor"`. The strokes are already turned into outlines, so there's no `stroke` to set.
- **Each weight has its stroke built in:** thin is 8 units, light 12, regular 16 and bold 24. At 24 px that draws 0.75, 1.1, 1.5 and 2.25 px.
- **Duotone is the regular icon plus one shape behind it** at `opacity="0.2"`.

**Choose the weight by size to keep the stroke steady.** Regular draws 1.5 px at 24 px. At 32 px, light gives the same 1.5 px, and at 48 px thin does.

**Colour the two layers separately.** Phosphor's React package offers `color`, `size`, `weight` and `mirrored`, so its duotone layer always follows the main colour at 20%. A small build step turns the duotone files into a two-layer sprite:

```js
// sprite.mjs: node sprite.mjs <assets/duotone> <out> notebook leaf house …
import { readFile, writeFile } from 'node:fs/promises';
const [dir, out, ...names] = process.argv.slice(2);
const symbols = [];
for (const name of names) {
  const svg = await readFile(`${dir}/${name}-duotone.svg`, 'utf8');
  const body = svg.replace(/^<svg[^>]*>|<\/svg>$/g, '')
    .replace(/<(path|circle|rect|line|polyline|polygon|ellipse)([^>]*?)\sopacity="0\.2"/g, '<$1 class="tone"$2')
    .replace(/<(path|circle|rect|line|polyline|polygon|ellipse)(?![^>]*class=)/g, '<$1 class="line"');
  symbols.push(`<symbol id="${name}" viewBox="0 0 256 256">${body}</symbol>`);
}
await writeFile(out, symbols.join('\n') + '\n');
```

Then colour fills rather than strokes, and place the blend gradient on the 256-unit grid:

```css
.line { fill: var(--icon-fill, var(--icon-primary, currentColor)); }
.tone { fill: var(--icon-secondary, currentColor); opacity: var(--icon-tone-opacity, 0); }
.is-duotone { --icon-tone-opacity: .2; }
.is-blend { --icon-fill: url(#icon-blend); --icon-tone-opacity: .2; --icon-secondary: var(--icon-to); }
/* <linearGradient id="icon-blend" gradientUnits="userSpaceOnUse" x1="32" y1="32" x2="224" y2="224"> */
```

We rendered Phosphor's notebook, leaf, house, gear, calendar and chat icons this way, in all three modes and both themes.

**Extend it with an LLM.** Phosphor's files are outlines, which a model can't reliably write by hand. Have it draw centre lines instead, on the same grid and at the stroke of the weight you use. Then let [picosvg](https://github.com/googlefonts/picosvg) (Apache 2.0) turn the strokes into outlines like Phosphor's:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
  <path d="M32 208H224M56 208L128 48L200 208M96 208L128 144L160 208"
    fill="none" stroke="#000" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

```sh
python3 -m venv .venv && .venv/bin/pip install picosvg
.venv/bin/picosvg tent-lines.svg > tent.svg
```

Add the duotone shape (here, the tent's triangle) as a separate filled path with the class `tone`. Our test tent sat beside Phosphor's own icons at the same weight, in every mode. Measure the live area on your seed icons: the regular notebook's outline runs from 32 to 224.

A style file for a Phosphor-based set:

```json
{
  "grid": 256,
  "viewBox": "0 0 256 256",
  "draw": "centre lines, then outlines with picosvg",
  "stroke": { "thin": 8, "light": 12, "regular": 16, "bold": 24, "linecap": "round", "linejoin": "round" },
  "liveArea": "outline edges mostly between 32 and 224, measured on the seed icons",
  "duotone": "one filled shape behind the outline, class tone, shown at 20%",
  "seed": ["notebook", "leaf", "house", "gear", "calendar", "chat-circle"]
}
```

Pin the version, for example `@phosphor-icons/core@2.1.1`, and move every consumer to a new version together.

## Accessibility

- **Hide decorative icons** with `aria-hidden="true"`. An icon that carries meaning gets its name from the button or link text, or from `aria-label` on an icon-only button.
- **Make targets at least 24 by 24 CSS pixels** ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). Pad the button, not the icon.
- **Don't rely on an icon alone.** Pair unfamiliar metaphors with a visible label.

## Right-to-left

In right-to-left scripts, icons that point along the reading direction should flip: back and forward arrows, chevrons in navigation, indent, and “send” or “reply” arrows. Icons that show a physical object, or something that runs the same way in every script, stay as drawn. Clocks, media playback controls, check marks and logos usually stay. Android's rule covers the rest: if reflecting an icon “changes its interpretation”, draw a mirrored version yourself rather than flipping it ([Android](https://developer.android.com/training/basics/supporting-devices/languages#MirroringGuidelines)). Material's [bidirectionality guidance](https://m2.material.io/design/usability/bidirectionality.html) lists the cases.

Mark directional icons in the set's tags, and flip them in CSS. The SVG itself stays free of transforms:

```css
.icon.is-directional:dir(rtl) { transform: scaleX(-1); }
```

## Delivery

- **Use inline SVG** or a sprite of `<symbol>` elements referenced with `<use>`, or a library's components in a framework. Avoid icon fonts: they render less crisply, work worse with screen readers and lose control of the stroke.
- **Keep the source SVGs, a tags file and the pinned library version** together. Agents search the tags to find the right icon instead of drawing one. Update every consumer to a new library version at the same time.
- **Keep brand symbols separate.** Favicons and app icons belong with the logo ([LOGOS.md](LOGOS.md)), not with the interface icons.

## In the token files

- **Sizes:** `icon.size` (for example 16, 20, 24 and 32), `icon.stroke` (2), and `icon.gap` for the space between an icon and its label.
- **Colour roles:** `icon.primary` pointing at the text role, `icon.secondary`, `icon.tone-opacity`, and a `from` and `to` pair for the blend, all set per theme.
- **Rules:** the style file lives beside the icons. The tokens hold sizes and colours, and the file holds the drawing rules.

## Lessons from building a kit

- **One icon family across every brand** in a family. Brands differ through colour, not through different icons.
- **Don't draw one-off icons.** A new icon joins the set through the style file and the checks, or not at all.
- **Ship a tags file.** An agent that can search tags uses the right icon instead of inventing one.
- **Keep the stroke the same width above 24 px.** That's the most common way a set starts to look inconsistent.
