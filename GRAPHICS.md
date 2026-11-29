# Graphic elements

Graphic elements are the system's own drawing vocabulary: everything visual that isn't type, a photograph, an illustration, an icon or the logo. That means:

- the shapes, lines, patterns, gradients, surfaces and markers a brand draws with;
- the interface's own graphics: focus rings, selection, cursors, scrollbars and loaders;
- the vocabulary of diagrams.

They make a brand recognisable at a glance. They're also where inconsistency creeps in fastest, because they're the easiest pieces to improvise.

This sheet sorts out what belongs here and what belongs elsewhere, lists the elements a kit should define, and shows how to express many of them as recipes an agent can extend reproducibly. The interface graphics, the brand language and the seeded patterns were built and checked in Chrome on 29 November 2026. Browser support comes from the web-features dataset that feeds MDN's Baseline labels.

## What belongs where

The rule: **this sheet owns an element's form** (shape, colour, states, when to use it). [MOTION.md](MOTION.md) owns how it moves, and the other sheets own where its source comes from.

| Element | Its form: here | How it moves | Where it comes from |
| --- | --- | --- | --- |
| Cursor states and custom cursors | ✓ | Trails and cursor-following effects: pointer-reactive motion | |
| Loaders, progress bars and skeletons | ✓ | Their timing | A spinner glyph from the icon set ([ICONS.md](ICONS.md)) |
| Focus rings, selection, caret, accent colour, scrollbars | ✓ | A focus ring's transition | |
| The brand motif | ✓ | An animated motif as a brand moment | The logo ([LOGOS.md](LOGOS.md)) |
| Patterns, textures and gradients | ✓ | Ambient and generative motion | The palette ([COLOUR.md](COLOUR.md)) |
| Shapes, radii, borders, shadows and materials | ✓ | A change of elevation | The spacing base ([LAYOUT.md](LAYOUT.md)) |
| Dividers, markers, badges, highlights, quote marks, step numbers | ✓ | | Type ([TYPOGRAPHY.md](TYPOGRAPHY.md)) |
| Arrows, connectors, callouts and diagram lines | ✓ | Line drawing | The illustration style ([ILLUSTRATION.md](ILLUSTRATION.md)) |
| Image treatments (duotone, scrims) | [PHOTOGRAPHY.md](PHOTOGRAPHY.md) | | |

So cursor trails and loader timing were already in the motion sheet, but the **cursor states themselves**, focus rings, selection and scrollbars weren't defined anywhere. They belong here.

## 1. The brand's graphic language

**The motif.** Most strong systems take one shape from the mark and use it as a recurring device, with rules for how it may appear:

- Cloudflare's “Flare” is “the hero element of the design system”. The guidelines say: “we never show a complete flare”, with at most “two arcs of a single flare” visible ([Cloudflare design elements](https://www.cloudflare.com/brand/design-elements/)).
- Lenovo's alpha blocks are “derived from geometric forms within the Lenovo wordmark”. Lenovo's rules: “Let either the gradient or the alpha blocks lead the composition, not both”, and “Avoid creating new graphics from alpha block elements” ([Lenovo gradients and patterns](https://brandworld.lenovo.com/visual-identity/gradients-pattern/)).

Define the motif's allowed crops, sizes, counts and colours. Then define every job it does: bullet, frame, divider, loader, cursor. Otherwise each surface invents new ones.

**Shapes.** A radius scale, a shape library and the rules for corners:

- **Squircles:** `corner-shape: squircle` draws continuous, superellipse corners. So far it's Chrome only, so treat it as an enhancement.
- **Curved shapes in CSS:** CSS `shape()`, in every current browser since February 2026, draws curved shapes in `clip-path`.
- **Morphing shapes:** Android's graphics-shapes library models shapes as rounded polygons that can morph. It notes that “Morphing is difficult between arbitrary shapes” ([Compose shapes](https://developer.android.com/develop/ui/compose/graphics/draw/shapes)).

**Lines.** One family of stroke weights, with a meaning for each style:

- **Airbus** draws annotations with continuous lines and technical connections with dotted ones.
- **Cloudflare** allows at most “two lemon line strokes”.
- **A suggested starting set:** solid for boundaries, dashed for drafts and links, dotted for guides.

**Patterns and textures.**

- **Generate them from tokens** with CSS gradients, SVG patterns and noise, so they recolour with the theme.
- **Keep them under control.** Lenovo: “Avoid unapproved repeating patterns.”
- **Generators:**
  - [Hero Patterns](https://heropatterns.com/) (CC BY 4.0, so credit it);
  - [Haikei](https://haikei.app/) (waves, blobs, steps, peaks, grids and gradients as SVG, which also hosts the former Blobmaker and getwaves);
  - [fffuel](https://www.fffuel.co/) (blobs, waves, textures, isometric patterns).
  - Read each one's terms before shipping its output.

**Gradients.** Choose the colour space on purpose:

- **sRGB:** the default. Our pine-to-plum gradient went muddy in the middle.
- **OKLCH:** `linear-gradient(in oklch, …)`, in every current browser since June 2024. It stayed vivid, but swung through a blue that's in neither colour.
- **OKLab:** gives the straightest blend.

Pick per gradient, and record the space in the token. Lenovo also limits blending: “Soft Light blending mode, up to 35% opacity” for deep gradients.

**Materials and depth.**

- **Elevation.** Josh Comeau: “every shadow on the page should share the same ratio” from one light source. Stack several soft shadows rather than one hard one, and tint them with the surface colour ([Designing beautiful shadows](https://www.joshwcomeau.com/css/designing-shadows/)). Fluent combines “sharp, directional shadows (key)” with “soft, diffused shadows (ambient)”, numbered by blur from 2 to 64 ([Fluent elevation](https://fluent2.microsoft.design/elevation)).
- **Materials.** Fluent defines four, each with a job ([Fluent materials](https://fluent2.microsoft.design/material)):
  - **solid;**
  - **mica,** tinted by the desktop;
  - **acrylic,** “frosted glass” for menus and popovers;
  - **smoke,** which dims what's behind a dialog.

  Apple's Liquid Glass is for controls and navigation that float above content, and Apple says “Don't use Liquid Glass in the content layer” ([Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials)). On the web, `backdrop-filter` (in every current browser since September 2024) makes glass. Respect people's “reduce transparency” settings.
- **Dark themes.** In our test, shadows nearly vanished on the dark page. Raise surfaces in dark themes with lighter fills as well as shadows.

**Typographic graphics.** Marker highlights, accent underlines (`text-decoration-thickness`, `text-underline-offset`), oversized quote marks, step numbers drawn with CSS counters, and dividers made from the motif. `::marker` styling for list bullets isn't fully supported in Safari, so a pseudo-element bullet is the safer choice.

**Badges, tags and status dots.** Pills for labels and counts, and dots for status. Pair every status colour with a word or icon, because colour can't carry meaning alone.

## 2. Interface graphics

**Focus indicators.**

- **Visible:** keyboard focus must have a visible indicator ([WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), level AA).
- **Not hidden:** it must not be entirely hidden by sticky headers or footers ([2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html), AA). `scroll-padding` helps.
- **Large and contrasting enough** ([2.4.13](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html), AAA):
  - its area must be at least “a 2 CSS pixel thick perimeter” of the control;
  - it must have “a contrast ratio of at least 3:1” between focused and unfocused states;
  - a solid 2 px outline passes, but a 2 px inset ring fails and needs 3 px.
- **Keyboard only:** use [`:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible) (widely supported since March 2022), so rings show for keyboard use without appearing on every click.
- **Tokens:** set the ring's width, offset and colour per theme.

**Selection, caret and accent.**

- **Selection:** [`::selection`](https://developer.mozilla.org/en-US/docs/Web/CSS/::selection) styles selected text. MDN: “Don't override selected text styles for purely aesthetic reasons”, and keep 4.5:1.
- **Caret:** [`caret-color`](https://developer.mozilla.org/en-US/docs/Web/CSS/caret-color) (widely supported) colours the text cursor.
- **Accent:** [`accent-color`](https://developer.mozilla.org/en-US/docs/Web/CSS/accent-color) brands checkboxes, radios, sliders and progress bars in one line. It isn't yet in every browser, so the native colour remains the fallback.

**Scrollbars.**

- [`scrollbar-color`](https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-color) sets the thumb and track. It's in every current browser since December 2025.
- `scrollbar-width` has been since December 2024. MDN: “Avoid using none, as hiding a scrollbar negatively impacts accessibility.”
- On systems with overlay scrollbars, such as macOS by default, the colours may not show at all.

**Cursors.** Decide which cursor each kind of element shows, and document it ([MDN cursor](https://developer.mozilla.org/en-US/docs/Web/CSS/cursor), [Apple pointing devices](https://developer.apple.com/design/human-interface-guidelines/pointing-devices)):

| Cursor | Means |
| --- | --- |
| `default` | The ordinary arrow |
| `pointer` | “Indicates a link”. Apple uses the pointing hand when “the content beneath the pointer is a URL link”. Whether buttons also get it is a decision to record. |
| `text` | Selectable or editable text (the I-beam) |
| `grab` / `grabbing` | Something can be dragged, or is being dragged |
| `move`, the resize cursors, `col-resize` and `row-resize` | Moving or resizing |
| `not-allowed`, `no-drop` | The action won't happen, or a drop isn't possible here |
| `progress` / `wait` | Busy, while people can still interact, or busy and blocked |
| `crosshair`, `zoom-in`, `zoom-out`, `help`, `copy`, `alias`, `context-menu` | Precise selection, magnifying, help, copy, shortcut, menu |

**Custom cursors**

- **Syntax:** `cursor: url(brand-cursor.svg) 4 4, auto;` gives the image, its hotspot, and a keyword fallback, which is required.
- **Size:** keep images to 32×32. Browsers ignore anything over 128×128.
- **iPad:** only `text` changes the pointer.
- **Apple's guidance:** “Keep custom pointer shapes simple”, “Avoid creating gratuitous pointer and content effects” and “Avoid displaying instructional text with a pointer”.
- **Where to use them:** keep a branded cursor for brand moments, never for the whole interface, and never hide the cursor (`none`) outside games and media.
- **Touch:** touch screens have no cursor at all.

**Pointer effects.** iPadOS defines three, a useful model for web hover states:

- **highlight**, for grouped controls;
- **lift**, which scales up a standalone control with a shadow below;
- **hover**, for large elements.

Its hit regions add about 12 points of padding around controls with a bezel, and 24 around those without.

**Loading and progress.** Nielsen Norman Group's thresholds ([progress indicators](https://www.nngroup.com/articles/progress-indicators/), [skeleton screens](https://www.nngroup.com/articles/skeleton-screens/)):

| Wait | Show |
| --- | --- |
| Under about 1 second | Nothing, but “always give some type of immediate feedback” to the action itself |
| 2–10 seconds | A looped indicator, such as a spinner, for one module or card. A skeleton screen for a full page load. |
| 10 seconds or more | A percent-done progress bar, such as “Updating address 3 of 50” |
| Uploads, downloads and conversions | A progress bar, never a skeleton |

- **Plain "Loading…" text alone:** NN/g's advice is “Don't use them.”
- **Animated skeletons** can be “distracting, annoying, or even create accessibility problems”.
- **Branded loaders:** build them from the motif, such as the brand dot, and keep a plain spinner for small inline waits.
- **For screen readers:** expose progress with `<progress>` or `role="progressbar"` and `aria-busy`.

**Tooltips, popovers and their pointers.** Define the arrow shape, the elevation and the maximum width. The [popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API) has been in every current browser since January 2025. CSS anchor positioning, which ties a popover to its trigger, isn't in Firefox yet. Their keyboard and screen-reader behaviour is in [COMPONENTS.md](COMPONENTS.md).

## 3. Information graphics

Diagrams need a vocabulary as much as illustrations do:

- arrows and connectors;
- callouts and numbered markers;
- annotation lines;
- chart chrome such as gridlines and axes.

Airbus keeps a graphic toolbox of “Charts, Data tables, Arrows, Quote boxes, Maps, Key line, Carbon grid, Silhouettes”, and asks for “only one highlight colour per chart or per page” ([Airbus graphic toolbox](https://brand.airbus.com/en/asset-library/graphic-toolbox)). Define arrowheads, line weights and their meanings, label styles and the highlight rule once. Chart palettes and chart rules live in [DATA.md](DATA.md).

## Graphic elements an agent can extend

Graphic elements are the part of a brand most naturally written as code: tokens, rules and a seed. That makes them the part an agent can extend most safely, because the same recipe always gives the same result, and a new seed gives a variation that still obeys the rules.

Generative identities have done this for years:

- **Casa da Música** (2007): Sagmeister's identity used a colour tool that samples an image, such as a painting of Beethoven, for 17 colours to fill the logo's facets ([Sagmeister](https://sagmeister.com/work/casa-da-musica/), [Cooper Hewitt](https://collection.cooperhewitt.org/objects/18794271/people)).
- **MIT:** a logo system offered 40,000 permutations, so each person could have their own ([Rune Madsen on dynamic logos](https://printingcode.runemadsen.com/lecture-logo)).
- **Fugue:** Sagmeister & Walsh's identity “constantly regenerates itself” ([It's Nice That](https://www.itsnicethat.com/articles/sagmeister-walsh-fugue)).

**The recipe pattern**

1. **Tokens:** the palette roles, the grid unit, stroke widths and radii.
2. **Rules:** the allowed shapes, their density, crop limits, the maximum number of colours and the minimum contrast for any text above.
3. **A seed:** a number that drives a seeded random generator, so the same seed always draws the same artwork.
4. **Provenance:** store the seed with the asset, so it can be redrawn at any size, in any theme, at any time.

We built a pattern this way: circles and quarter-arcs on a 20-unit grid, coloured from the palette. Seed 7 drawn twice produced identical artwork, and seeds 42 and 1234 gave new variations with the same character.

```js
// A seeded random number generator: the same seed always gives the same sequence
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0;
  let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function pattern(seed, palette) {
  const random = mulberry32(seed);
  let svg = `<svg viewBox="0 0 200 140"><rect width="200" height="140" fill="${palette.ground}"/>`;
  for (let y = 0; y < 140; y += 20) for (let x = 0; x < 200; x += 20) {   // the grid unit
    const roll = random(), fill = palette.marks[Math.floor(random() * palette.marks.length)];
    if (roll < 0.30) svg += `<circle cx="${x + 10}" cy="${y + 10}" r="${3 + Math.floor(random() * 3) * 2}" fill="${fill}"/>`;
    else if (roll < 0.55) { const turn = [0, 90, 180, 270][Math.floor(random() * 4)];
      svg += `<path d="M${x} ${y + 20} A20 20 0 0 1 ${x + 20} ${y}" fill="none" stroke="${fill}" stroke-width="3" transform="rotate(${turn} ${x + 10} ${y + 10})"/>`; }
  }
  return svg + '</svg>';
}
```

**What an agent can do with recipes**

- **Propose:** suggest recipes from the brand's motif.
- **Generate:** make variations and render contact sheets in both themes.
- **Check:** confirm the rules hold, such as no more than two arcs of the motif and one highlight colour, and that text placed on a pattern keeps its contrast.
- **Export and record:** export SVG or CSS, and record each seed.

Some brands forbid new graphics made from their motif, Lenovo among them. Respect that, and keep generation inside the rules the brand owner approved. For textures that aren't geometric, image models can help (see [ILLUSTRATION.md](ILLUSTRATION.md)). Code-drawn elements stay reproducible and recolourable, so prefer code wherever the element is geometric.

**Prompt for a coding assistant**

```text
Read GRAPHICS.md and our tokens. List the graphic elements this project needs from the three
families: brand language, interface graphics and information graphics. Propose:
- the motif's allowed uses, a radius and line scale, and elevation for light and dark;
- focus, selection, caret, accent and scrollbar colours, and a cursor map for each kind of element;
- loader rules by wait time;
- one seeded pattern recipe from our motif.
Render everything as a contact sheet in both themes, check contrast and the focus-ring rules,
and record each pattern's seed. Don't change the token files until I agree.
```

## Worked examples we checked

**Interface graphics from tokens, in both themes:**

- a 2 px focus ring with a 2 px offset;
- selection colours;
- `accent-color` on a checkbox, radio, slider and progress bar;
- a spinner, a dot loader and a skeleton;
- round and squircle corners;
- three layered elevation levels;
- solid, dashed and dotted lines;
- pills, and a tooltip with its pointer.

```css
:root { accent-color: var(--color-action); }
::selection { background: var(--selection-bg); color: var(--selection-text); }
input, textarea { caret-color: var(--color-action); }
.btn:focus-visible { outline: var(--focus-width) solid var(--color-focus); outline-offset: var(--focus-offset); }
.scroll { scrollbar-color: var(--color-action) transparent; scrollbar-width: thin; }
.card { border-radius: 22px; corner-shape: squircle; }   /* squircle where supported, round elsewhere */
:root {
  --shadow-color: 160deg 30% 20%;
  --elevation-2: 0 1px 1px hsl(var(--shadow-color) / .1), 0 2px 4px hsl(var(--shadow-color) / .1),
                 0 6px 10px hsl(var(--shadow-color) / .1);
}
```

**A brand language from the starter's mark:**

- arcs cropped from the mark;
- a dot pattern;
- the same gradient in sRGB and in OKLCH;
- glass over colour and grain;
- a marker highlight, an accent underline and a dotted divider;
- a quote mark and step numbers.

```css
:root { --gradient-from: var(--palette-pine); --gradient-to: var(--palette-plum); --highlight: var(--palette-seafoam); }
.motif::before { content: ""; position: absolute; width: 220px; height: 220px; inset-inline-end: -90px; top: -70px;
  border-radius: 50%; border: 14px solid color-mix(in oklab, var(--color-on-action), transparent 70%); }
.dots { background-image: radial-gradient(circle, var(--color-action) 2.2px, transparent 2.6px); background-size: 14px 14px; }
.blend { background: linear-gradient(90deg in oklab, var(--gradient-from), var(--gradient-to)); }
.glass { background: color-mix(in oklab, var(--color-surface), transparent 45%); backdrop-filter: blur(14px) saturate(1.2); }
mark { background: linear-gradient(transparent 55%, var(--highlight) 55%); }
.steps li::before { content: counter(s); width: 24px; height: 24px; border-radius: 50%;
  background: var(--color-action); color: var(--color-on-action); display: grid; place-items: center; }
```

## Learn from these

- **Motifs and rules:**
  - [Cloudflare design elements](https://www.cloudflare.com/brand/design-elements/)
  - [Lenovo gradients and patterns](https://brandworld.lenovo.com/visual-identity/gradients-pattern/)
  - [Airbus graphic toolbox](https://brand.airbus.com/en/asset-library/graphic-toolbox)
- **Materials and depth:**
  - [Fluent materials](https://fluent2.microsoft.design/material) and [elevation](https://fluent2.microsoft.design/elevation)
  - [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials)
  - Josh Comeau's [shadows](https://www.joshwcomeau.com/css/designing-shadows/)
- **Interaction:**
  - [Apple pointing devices](https://developer.apple.com/design/human-interface-guidelines/pointing-devices)
  - [MDN cursor](https://developer.mozilla.org/en-US/docs/Web/CSS/cursor)
  - WCAG [2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) and [2.4.13](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)
  - NN/g on [progress indicators](https://www.nngroup.com/articles/progress-indicators/) and [skeleton screens](https://www.nngroup.com/articles/skeleton-screens/)
- **Generative identities:**
  - [Casa da Música](https://sagmeister.com/work/casa-da-musica/)
  - Rune Madsen's [dynamic logos](https://printingcode.runemadsen.com/lecture-logo)
  - [Fugue](https://www.itsnicethat.com/articles/sagmeister-walsh-fugue)

## In the token files

DTCG gives several of these types:

- **`border`:** colour, width and style.
- **`strokeStyle`:** a keyword, or a dash array with a line cap.
- **`shadow`:** one shadow or a list, each with colour, x and y offsets, blur, spread and an optional inset.
- **`gradient`:** colour stops with positions from 0 to 1. The specification doesn't yet say whether a gradient is linear, radial or conic, so record the angle and colour space beside it.

| Group | Tokens |
| --- | --- |
| **Shape** | Radius scale, corner shape, the shape library |
| **Line** | Border widths, stroke styles and their meanings, divider styles |
| **Elevation and materials** | Shadow levels per theme, surface tints for dark themes, glass blur and tint, the dimming layer (scrim) |
| **Gradients and patterns** | Gradient stops with their colour space, and pattern recipes (grid unit, shapes, density, palette roles) as extensions the build turns into CSS or SVG |
| **Interface graphics** | Focus width, offset and colour; selection; caret; accent; scrollbar thumb and track |
| **Cursors** | A map from each kind of element to its cursor, and any custom cursor with its hotspot |
| **Loaders** | Size, stroke and colour, with the wait-time rules alongside |
| **Motif** | Allowed crops, counts, sizes and colours |

## Lessons from building a kit

- **One element from the mark did many jobs.** In one kit we built, a single dot from the logo served as the title mark, bullet, frame, loader, favicon and a candidate cursor. Writing each use down stopped people inventing more.
- **Mark brand moments as pending until approved:** the custom cursor, the branded loader and the animated motif.
- **Offer a toolbox, not free styling.** Optional classes for glass, glow, scrims, fades, frames, lines and diagrams were built only from tokens. A surface picks and tunes them within their ranges, but never restyles their ingredients: colours, fonts or the motif.
- **Measure from the brand book and round to the scale.** Card corners measured at 18 px became the scale's 16 px.
