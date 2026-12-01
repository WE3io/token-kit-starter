# The kit catalogue

A token kit defines a brand's elements in a standard, succinct and generic way: the Lego bricks. An LLM can then build new components from them, with nuance and novelty, without leaving the brand's rules.

The [catalogue](catalogue/) lists every piece a kit can have, once. A project doesn't research its kit from scratch. It works in the sketchbook, and every decision it makes there lands in its kit. Not every piece needs a decision, but every decision has a home. The format details were checked on 30 November 2026.

## Built on the standard, extended where it helps

The catalogue is written in the W3C Design Tokens Community Group format, [2025.10](https://www.designtokens.org/TR/2025.10/). It uses all three of the report's modules:

| Module | What the catalogue uses |
| --- | --- |
| [Format](https://www.designtokens.org/TR/2025.10/format/) | All seven types (colour, dimension, font family, font weight, duration, cubic Bézier and number) and all six composites (stroke style, border, transition, shadow, gradient and typography). Groups carry `$type`, `$description` and `$extensions`. `$root` gives each hue the brand's own colour, `$extends` makes a variant from another component, and `$deprecated` retires a token. A property-level `$ref` (JSON Pointer) lets the illustration paper follow the primary hue. Empty groups mark where book-only decisions live. |
| [Color](https://www.designtokens.org/TR/2025.10/color/) | OKLCH values with a hex fallback, numbered ramps from 50 to 950, and the module's three categories (base, alias and component) as tiers. |
| [Resolver](https://www.designtokens.org/TR/2025.10/resolver/) | Sets, plus modifiers for brand, density, motion and theme (with more contrast). `catalogue.resolver.json` puts them in order. |

The format is a framework, not a fence. Where it doesn't yet cover something a brand needs, the kit extends it, and says so:

| Extension | Used for |
| --- | --- |
| `fontStyle` type | Italic text styles. The format lists font style as a likely future type (§8.8). |
| `file` type | Logos, favicons, font files, icons, motifs and illustrations. The format lists file as a likely future type. |
| `string` type | Keywords such as cursors, corner shape, image treatment, the motif's shape, chart number formats and font features. |
| `fontStyle` and `fontFeatures` in `typography` | A quote in italic, tabular figures, and code without ligatures |
| `$extensions["io.github.we3io.kit"]` | Each piece's metadata, its `fedBy` links, ramp rules, millimetres for print, spring values, and print colours (`io.github.we3io.kit.print`) |

**Where the format is strict:** dimensions take only `px` or `rem`, so letter spacing is in `rem` and print sizes are `px` at 96 per inch, with millimetres alongside. Several composite types, including stroke style, border, transition and typography, are still open for feedback in the report.

## Tiers

| Tier | Holds | Example | Rule |
| --- | --- | --- | --- |
| **Base** | Raw values: palette ramps, type, space, radius, shadows, motion, icons, logo rules, images, illustration, channel sizes | `palette.primary.700` | Only roles read the palette. |
| **Alias** | Roles named by their job: colour roles per theme, icon, illustration, logo, image and chart colours, text styles, spacing roles, focus, dividers | `color.action`, `text.body`, `space.inset` | Pages and components read these. |
| **Component** | Recipes built from roles, with their states | `button.primary.hover.background` | Components read roles, never the palette. A variant uses `$extends`. |
| **Book** | Decisions that live in the sketchbook rather than in tokens: purpose, positioning, voice, interface copy and records | `book.positioning` | Empty groups, so the kit still shows where each one lives. |

## Pieces and scenarios

Every piece names the scenarios that need it and the sketchbook page that decides it. `npm run kit` lists them all.

| Scenario | Included when | Adds |
| --- | --- | --- |
| **core** | Always | Palette, type, space and spacing roles, layout and named spans, breakpoints, radius, borders, strokes, the motif, gradients, glass, shadows, opacity, motion, icons, logo rules, images, illustration, colour roles, text styles, focus, dividers, fluid web type, and the button (it carries the on-ramp) with its control height and target sizes |
| **product** | The product chapter is in use | Cursors, loaders, layers, and the field, card and toast with their states |
| **data** | The Data page is filled | Chart colours (categorical, sequential and diverging), chart furniture and mark settings |
| **print** | Cards, letterhead, posters, journals or stickers | Bleed, safe area and formats, with print colours on each brand hue |
| **email** | Signatures | Width, a fallback font stack and a PNG logo |
| **social** | Social or profiles | Canvas sizes, Stories safe zones, avatars and minimum text |
| **slides** | Decks | Canvas, margin and minimum text |
| **contact** | Contact cards | QR quiet zone and minimum sizes |
| **merch** | Apparel, bottles or stickers | Maximum colours, minimum line and text, and a reduced palette |
| **specialist** | Specialist content | Maths and script fallback families |
| **family** | More than one brand | A brand context per brand, overriding its hues |
| **modes** | Always, unless removed | A more-contrast version of each theme |
| **languages** | The About page lists two or more languages | The language switcher's tokens ([COMPONENTS.md](COMPONENTS.md#contract-language-switcher)). `locale.default` and `locale.supported` are in core. |

## The empty book is the sketch

The catalogue's placeholder values are the sketchbook's own look:
- warm greys from white sheet to ink;
- brand hues that stay grey until the book decides them;
- Archivo Black for display, Georgia for reading text, Courier Prime for utility and the system font for the interface.

So a fresh clone, with an empty book, builds a kit that looks like an empty notebook. Each decision the owner saves replaces one of those placeholders. After `npm run build`, the notebook and every page built on the kit wear the brand, a piece at a time.

**Add your own components the same way the sketchbook does.** `tokens/sketchbook.tokens.json` holds the notebook's chapter colours, dot matrix and proof fixtures. Its brand-related values point at kit roles, such as `{color.text}` and `{font.display}`. `kit:book --add` puts it into the kit as a `project` set, after the catalogue's components, so the checker validates every reference. A project adds its own component tokens with `--add` as well.

**Fonts:** write a fallback after the family on the Font families page, such as `Fraunces, Georgia, serif`. A bare name keeps the slot's placeholder fallback, and the report asks for one.

## Every decision has a home

Each saved field in the sketchbook lands in one of four homes:

| Home | What lives there | Example |
| --- | --- | --- |
| **Kit token** | Decisions with a job on a page | The primary colour, the type scale, the motion study's pace and easing, the icon colour mode |
| **Book** | Words and reasoning | Purpose, positioning, interface copy, the craft board, each study's sample wording, each page's words in other languages, open reviews and what was tried |
| **Asset** | Files and what travels with them | A photograph's focal point, alt text, credit and source, in its record |
| **Preview** | Settings that change only the sketchbook's preview | The layout study's frame width |

A piece declares what fills it with `fedBy`: the sketchbook field and how it lands. For example, `{ "field": "colour.roles.primary", "as": "rampRoot" }` rebuilds the primary ramp around the brand's colour.

| Transform | What it does |
| --- | --- |
| `rampRoot` | Sets the hue's `$root` to the chosen colour and rebuilds its ramp with the same rule |
| `colour`, `fontFamily`, `string`, `number` | Sets the value, keeping font fallbacks |
| `boolean` | Picks one of the two values the token lists, such as `scrim` or `none` |
| `typeScale`, `measure` | Computes the size scale, fluid web sizes and reading width |
| `motionScene` | Writes the chosen pace and easing into the named transition |
| `density` | Sets the default density |
| `locale` | Sets the main language and the full list from the About page's language tags |
| `file`, `iconSet` | Writes attachments to the asset folder and points the tokens at them |
| `book`, `asset`, `preview`, `note` | Records where the decision lives |

**If there isn't a home, make one.** `npm run build` (through `kit:book`) fails when a saved field has no home. Then:
1. Add a token, or a whole piece, to the catalogue, in the tier and scenario it belongs to. If it's words or reasoning, add it to a book piece instead.
2. Give it a `fedBy` link to the field.
3. Run `npm run kit -- --map`, then `npm run build`.

The same goes for a new study in the sketchbook: it isn't finished until its saved fields have homes.

## From the book to the kit

`npm run build` builds the project's kit from its sketchbook into `docs/kit/`. It runs `kit:book` on `docs/content.js` and adds the notebook's own components (`--add tokens/sketchbook.tokens.json`). The sketchbook, the example pages and the project's own pages all read `docs/kit/kit.css`, so what the book shows is what the website gets. Run `npm run kit:book -- other-book.js --out somewhere` to build a kit from another book.
1. **It reads `docs/content.js`.** That includes shared pages and every brand.
2. **It works out the scenarios** from the pages that are filled. `--with print,social` adds others.
3. **It keeps the pieces those scenarios need,** and applies every saved decision through its `fedBy` link.
4. **It writes `kit/`:** the token files, `kit.resolver.json`, `kit.css`, any attachments as asset files with their records, and `report.md`. A file token stays only when its file exists, so the CSS never points at a missing file. The report lists the files not added yet, and pages use the fallbacks meanwhile.

The report lists each piece as decided, still the catalogue's example, or living in the book. It shows each decision's home, any decision without one, and the result of checking the generated kit.

## CSS

`npm run kit:css` writes CSS custom properties from a kit's resolver. `npm run kit:book` runs it for you.
1. **The default combination goes on `:root`.** Aliases stay as `var()` references (`--color-action: var(--palette-primary-700)`), so brands, themes and density compose.
2. **Every other context becomes a data attribute** on `<html>`, holding only what changes: `data-theme`, `data-density`, `data-motion` and `data-brand`.
3. **Without an attribute, the reader's own settings choose:**
   - `prefers-color-scheme: dark` picks the dark theme;
   - `prefers-contrast: more` picks the more-contrast theme;
   - `prefers-reduced-motion: reduce` picks reduced motion.

   A page that fixes its theme with `data-theme="light"` or `"dark"` still gets the more-contrast version when the reader asks for more contrast. `color.scheme` becomes `color-scheme`, so form controls and scrollbars follow the theme.

   **To let readers switch,** load `docs/theme.js` in the `<head>` and add a `<button data-theme-toggle>`. It starts from the reader's system setting and remembers their choice. Choosing the system's own theme again follows the system from then on. The sketchbook and the example pages both use it.
4. **Each text style gets a class,** such as `.text-body` or `.text-quote`. Fluid web sizes become `clamp()` between the small and extra-large breakpoints, and a class uses its fluid size when there is one, so `.text-display` scales with the screen. Each font file loads with `@font-face` under the first name in its family slot.
5. **Composites become CSS values:**
   - a border becomes `width style colour`;
   - a shadow becomes the shadow list;
   - a transition becomes `duration easing delay`, to use as `transition: opacity var(--transition-confirm)`;
   - a gradient becomes `linear-gradient()`, or `radial-gradient()` or `conic-gradient()` when its extensions give a `kind`, with the angle, shape and colour space from its extensions;
   - a spring (stiffness, damping and mass in its extensions) also becomes a `linear()` curve and the duration it takes to settle, such as `--motion-spring-gentle-spring` and `--motion-spring-gentle-spring-duration`;
   - a file becomes `url()`.

The starter's own CSS uses the same engine: `npm run build` writes the example's and the sketchbook's stylesheets with it. The names follow the token paths: `color.onAction` becomes `--color-on-action`, and `space.inset` becomes `--space-inset`. The starter's example pages run unchanged on CSS built from the catalogue, in both themes, with no accessibility violations.

## Other platforms

`npm run kit:export` takes the kit to apps and other stacks. The kit's engine stays the source of truth, and [Style Dictionary](https://styledictionary.com/) translates it:
1. **The engine resolves each context:** the default, and each theme, brand, density and motion context.
2. **It writes a resolved file per context,** `platforms/resolved/<context>.tokens.json`. These use the format's standard types only, so any tool that reads the format can use them.
3. **Style Dictionary writes each platform's files:**

| Platform | Output |
| --- | --- |
| `ios` | A Swift class with `UIColor` and `CGFloat` values |
| `android` | Resources XML: colours, sizes in `dp`, text sizes in `sp`. The dark theme goes in `values-night`, so the system picks it up. |
| `compose` | A Kotlin object for Jetpack Compose |
| `flutter` | A Dart class |
| `js` | An ES module with TypeScript declarations |
| `scss` | Sass variables |

`ios`, `android` and `js` are the default. Choose others with `--platforms ios,android,compose,flutter,js,scss`.

With no arguments, the exporter uses the standalone kit in `kit/` if present, or the book built in `docs/kit/`. It writes to `kit/platforms/`. Pass an explicit resolver to select a kit when both exist.

Native platforms get plain values:
- durations in milliseconds;
- each easing as four numbers, `x1`, `y1`, `x2` and `y2`;
- one shadow per level;
- composites as separate values, such as `textBodyFontSize`.

Gradients, file paths, keywords and italic have no platform format. The web keeps them in `kit.css`.

## Names

- **Groups by kind,** in camelCase: `palette`, `font`, `spacing`, `color`, `text`, `button`.
- **Ramps are numbered** from 50 to 950. `$root` holds the brand's own colour.
- **Roles are named by job,** never by value: `color.action`, not `color.green`.
- **The sketchbook's words are used where it has them:**
  - durations are `quick`, `measured` and `deliberate`;
  - easings are `settle` and `smooth`;
  - transitions are `confirm`, `step` and `finish`;
  - density is `comfortable` or `compact`;
  - font families are primary for display, secondary for body and tertiary for utility.
- **Components name their parts and states:** `background`, `text`, `border`, `radius`, `hover`, `pressed`, `disabled`.

## Making new components

A new component is a new recipe from existing pieces:

1. **Start from roles and text styles,** never the palette.
2. **Compose.** Choose a colour role, a radius, a spacing role, a shadow, a transition and a text style.
3. **Make a variant with `$extends`** instead of copying a component.
4. **If a piece is missing,** use the nearest one and say so. Add a piece when the need recurs, and retire one with `$deprecated`.
5. **Run `npm run kit`.**

For example, a Field Notes "trail badge" isn't in the catalogue, but every part of it is:

```json
"badge": {
  "background": { "$type": "color", "$value": "{color.accent}" },
  "text": { "$type": "color", "$value": "{color.onAccent}" },
  "radius": { "$type": "dimension", "$value": "{radius.pill}" },
  "paddingInline": { "$type": "dimension", "$value": "{space.insetSquish}" },
  "type": { "$type": "typography", "$value": "{text.caption}" }
}
```

It's new and on brand, and it works in every theme, density and mode.

## Check it

**`npm run kit`** reads a resolver document and resolves every combination: 32 for the catalogue. It checks:
- names;
- every type, composite and extension;
- aliases, `$root`, `$extends`, `$deprecated` and `$ref` pointers;
- groups whose `$type` changes between files;
- the contrast of the colour roles in every theme.

Then it lists the pieces and modes.

**`npm run kit -- --map`** also checks that:
- every sketchbook topic has a home;
- every `fedBy` names a real topic;
- every token a sheet names in its "In the token files" section exists in the catalogue.

`npm run check` runs it.
