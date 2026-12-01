# Colour palettes that work as a system

A brand palette is a few colours someone chose. A token kit needs those colours to work as a system: ramps of tints and shades, a role for every job, pairs that stay readable in light and dark themes, and separate scales for status and charts. This sheet explains how to set that up and points to the systems and tools worth learning from. It also works one example through with this starter's own colours. Figures were checked on 29 November 2026.

## The layers of a palette

| Layer | What it's for | How much of a screen |
| --- | --- | --- |
| **Primary** | The colour people recognise the brand by, usually from the logo | Brand moments, key surfaces and often the main action |
| **Secondary** | Supports the primary and widens the range: sections, illustration, marketing | Less than the primary |
| **Accent** (the tertiary) | A contrasting colour for highlights and emphasis. It can be the action colour. | Sparingly |
| **Neutrals** | Greys for text, surfaces and borders. They can lean slightly toward the primary's hue. | Most of every screen |
| **Status** | Success, warning, error and information, with the same meaning everywhere | Only where status is shown |
| **Data visualisation** | Categorical, sequential and diverging scales for charts | Only in charts |

Keep status and chart colours apart from brand colours. A green brand colour shouldn't read as “success”, and a midpoint in a chart has no meaning as a warning. A common rule of thumb for balance is 60% neutral, 30% primary and 10% accent. Treat it as a starting point and adjust it for each surface.

Material Design names three brand roles, primary, secondary and tertiary. Each comes in a stronger and a softer “container” version, and every role has an “on” colour for the content placed on it ([Material roles](https://m3.material.io/styles/color/roles); the [Material web docs](https://github.com/material-components/material-web/blob/main/docs/theming/color.md) list every token).

## Decide the set, build the kit in stages

**A brand decides its colours as a set: three brand colours and a neutral.** Decide them together in the book, in this order, and check each before the next:

1. **Primary:** the colour people recognise the brand by. Check it at 4.5:1 for text and 3:1 for icons, on the light and the dark page.
2. **Neutral:** a grey ramp tinted toward the primary, for text, surfaces and borders. It fills most of every screen, and the light and dark pages come from it.
3. **Secondary:** widens the range for quieter sections and illustration. Check that it stays distinct from the primary for people with colour-vision deficiencies.
4. **Accent:** a contrasting colour for highlights. It can be the action colour, so keep it rare. Check the balance against the 60–30–10 rule of thumb above.

Status and chart colours stay separate, as above. Three brand colours matches Material's primary, secondary and tertiary roles, and gives enough range to be recognisable. A palette grown one colour at a time, only when a surface asks for one, tends to stop at one colour and greys, and the work comes out bland. The sketchbook's colour study holds the whole set at once and runs these checks.

**Then build the kit in stages,** as the [field guide](FIELD-GUIDE.md) grows a kit:

1. **The primary, the neutral ramp and the core roles:** page, text, link, action, on-action and focus.
2. **Status colours**, plus raised and sunken surfaces, borders and muted text. The other sheets use these names, which become `--color-…` variables in CSS: `color.surface`, `color.surface-raised`, `color.surface-sunken`, `color.border`, `color.text-muted`, `color.error`, `color.warning`, `color.success` and `color.info`. This starter's example has stages 1 and 2. Its JSON writes the longer names in camel case, like `onAction`, so `surfaceRaised` becomes `--color-surface-raised`.
3. **Secondary and accent roles** where surfaces use them, such as illustration, a marketing section or a highlight.
4. **Chart palettes, dark-theme tuning and further brands.** With several brands, each brand file gives its value for every role in both themes.

The **action colour** is where a visitor starts: the one colour that says “do this next”. Keep it for actions and links, and don't spend it on decoration. Everywhere else it appears, it competes with the button.

## From a few colours to ramps

> “You can't build anything with five hex codes.” — [Refactoring UI](https://www.refactoringui.com/previews/building-your-color-palette)

Refactoring UI suggests 8 to 10 shades of grey, and for a complex interface “as many as ten different colors with 5-10 shades each”, all defined up front. Don't generate them on the fly with functions such as `lighten()` and `darken()`.

**How others name the steps**

- [Tailwind CSS](https://tailwindcss.com/docs/colors): 11 steps, from 50 (lightest) to 950 (darkest). The default palette is written in OKLCH.
- [Radix Colors](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale): “There are 12 steps in each scale,” and each has a job:
  - steps 1 and 2 are backgrounds;
  - steps 3 to 5 are component backgrounds (normal, hover, selected);
  - steps 6 to 8 are borders and focus rings;
  - steps 9 and 10 are solid fills;
  - steps 11 and 12 are text.
- [U.S. Web Design System](https://designsystem.digital.gov/design-tokens/color/overview/): grades from 0 (white) to 100 (black), with the same lightness at the same grade in every colour family. That makes contrast predictable from the numbers: “A magic number of 50+ results in WCAG 2.0 AA contrast.”
- [Material](https://material-foundation.github.io/material-theme-builder/): tonal palettes that vary “only in tone”, in its own HCT colour space ([material-color-utilities](https://github.com/material-foundation/material-color-utilities)).

**Build ramps in a perceptual colour space.** In HSL, two colours with the same “lightness” can look very different. In [OKLCH](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch), L is perceived lightness from 0 to 1, C is chroma (the amount of colour) and H is the hue angle. Browsers have supported it widely since May 2023. Evil Martians explain the switch, with “no more unexpected results, like we had with `darken()` in Sass” ([OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)). Stripe rebuilt its palette in a perceptually uniform space for the same reason. In its scale, small text sits “at least five levels apart” from its background ([Designing accessible color systems](https://stripe.com/blog/accessible-color-systems)).

**A method that works:**

1. **Convert the brand colours to OKLCH,** for example with [oklch.com](https://oklch.com/).
2. **Set even lightness steps** across the ramp, from near white to near black. Use the same targets for every colour family, so a step number means the same lightness everywhere.
3. **Hold the hue,** and taper the chroma toward both ends so tints and shades don't turn harsh. Learn UI Design notes that darker variations usually want more saturation and lighter ones less ([a practical framework](https://www.learnui.design/blog/color-in-ui-design-a-practical-framework.html)).
4. **Pin each brand colour unchanged** to the step nearest its own lightness.
5. **Keep every step inside the sRGB gamut** by reducing chroma only, never lightness or hue.
6. **Generate the ramp with a script,** record the rule beside the values, and never edit generated files by hand.

For tints at runtime, [`color-mix()`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix) blends in Oklab by default. Precomputed steps are easier to check and to hand to tools that need literal values.

## Roles and “on” colours

- **Name roles by their job,** such as page, surface, text, muted text, border, action, on-action, link, focus and each status. Each theme assigns a ramp step to each role, as this starter's [light](tokens/light.tokens.json) and [dark](tokens/dark.tokens.json) files do.
- **Give every fill an “on” colour** for the text and icons placed on it. Material pairs every role this way, with “a corresponding `--md-sys-color-on-<token>` for content color”.
- **Check pairs, not single colours.** Text and links need 4.5:1 against their background ([WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)). Controls, focus indicators and meaningful graphics need 3:1 against their surroundings, and the ratio “should not be rounded” ([1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)). This starter's `npm run check` tests its pairs in both themes ([contrast.mjs](contrast.mjs)).
- **Don't rely on colour alone.** Colour may not be the only visual means of conveying information ([1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)). Colour blindness “affects approximately 1 in 12 men (8%) and 1 in 200 women” ([Colour Blind Awareness](https://www.colourblindawareness.org/colour-blindness/)).
- **Bright brand colours often fail as text on white.** Use them as fills behind dark text, or as decoration, on light themes. On dark themes they often work as text. For each brand colour, record which steps serve as text, as interface elements or as decoration only, on light and on dark.
- **A dark theme is not an inversion.** Choose lighter steps for text and accents, keep the role names, and check every pair again.
- **APCA** ([calculator](https://apcacontrast.com/)) measures perceived contrast and is useful for dark themes. It is still a public beta with “preliminary” levels, so use it alongside WCAG 2, not instead.

## The colour wheel

The classic relationships:

- **monochromatic:** one hue in many steps;
- **analogous:** neighbours about 30° apart;
- **complementary:** opposite, 180°;
- **split-complementary:** about 150° either side;
- **triadic:** three hues 120° apart;
- **tetradic:** four hues 90° apart.

They're a way to find candidates. Tweaking and testing decide: “It's the tweaking of color that counts, not the picking of them from the color theory hat” ([Learn UI Design](https://www.learnui.design/blog/color-in-ui-design-a-practical-framework.html)).

- **Different wheels give different answers.** A painter's wheel, an HSL wheel and a perceptual OKLCH wheel put the “complement” in different places. Most online tools use an RGB-based wheel.
- **Give harmony colours equal weight.** Place each candidate hue at the primary's own OKLCH lightness and chroma, so it carries the same visual weight. Then sort the candidates:
  - **Supporting:** usable in interfaces, illustration and charts.
  - **Charts only:** within about 15° of a status hue.
  - **Rejected:** too close to the brand colour itself, or to a sibling brand's colour.
- **Colour is relative.** Josef Albers showed that the same colour looks different beside different neighbours. *[Interaction of Color](https://interactionofcolor.com/)* is available as an interactive edition from Yale University Press (paid).

## Worked example: this starter's colours

The starter's palette in OKLCH:

| Colour | Hex | L | C | H |
| --- | --- | --- | --- | --- |
| Porcelain | `#faf7f0` | 0.977 | 0.010 | 91.5 |
| Carbon | `#212629` | 0.266 | 0.009 | 229.2 |
| Pine | `#1f5747` | 0.414 | 0.064 | 172.1 |
| Seafoam | `#abe0c2` | 0.862 | 0.070 | 159.5 |
| Plum | `#733363` | 0.424 | 0.110 | 337.4 |

Seafoam sits only 13° of hue from pine, so it's effectively a light step of the same family. That's why it works as pine's partner in the dark theme. Plum sits about 165° from pine, near its complement, which is why switching the action colour to plum in the [README](README.md) exercise changes the page so visibly.

A pine ramp built with the method above, with lightness stepping by 0.075 and pine pinned at 700. The last two columns show contrast against the light page (porcelain) and the dark page (carbon):

| Step | Hex | On porcelain | On carbon | Job |
| --- | --- | --- | --- | --- |
| 50 | `#dafff2` | 1.01 | 14.20 | Light backgrounds. Text on dark. |
| 100 | `#bde7d9` | 1.26 | 11.35 | Light backgrounds. Text on dark. |
| 200 | `#a2d0c0` | 1.60 | 8.93 | Text on dark |
| 300 | `#88b8a8` | 2.07 | 6.91 | Text on dark |
| 400 | `#6fa291` | 2.72 | 5.24 | Text on dark |
| 500 | `#578b7b` | 3.65 | 3.91 | Borders and icons on either (3:1), not text |
| 600 | `#3f7565` | 4.99 | 2.86 | Text on light |
| 700 | `#1f5747` (pine) | 7.86 | 1.82 | Text and actions on light |
| 800 | `#104b3c` | 9.45 | 1.51 | Text on light |
| 900 | `#003629` | 12.67 | 1.13 | Text on light. Dark backgrounds. |
| 950 | `#002118` | 16.00 | 1.12 | Dark backgrounds |

Harmonies placed at pine's own lightness and chroma (L 0.414, C 0.064) all carry the same muted weight. That fits a calm brand, and it's a useful pool for illustration and secondary colours.

| Relationship | Hue | Hex |
| --- | --- | --- |
| Analogous | 142.1 / 202.1 | `#365433` / `#11565a` |
| Complementary | 352.1 | `#663c4f` |
| Split-complementary | 22.1 / 322.1 | `#6a3d3b` / `#5c3f60` |
| Triadic | 52.1 / 292.1 | `#674129` / `#4c456c` |

**The second stage.** The example then grew surfaces, a border, muted text and status colours. Each value was placed in OKLCH and checked against every surface it sits on before it went into [the foundations](tokens/foundations.tokens.json):

| Role | Light | Dark | How it was placed |
| --- | --- | --- | --- |
| Surface | paper `#fffcfa` | graphite `#2b3036` | L 0.99 near white. L 0.31, a step above carbon |
| Raised surface | the surface, plus a shadow | iron `#383d42` | Dark themes show height with lighter steps, L 0.36 |
| Sunken surface | linen `#edebe3` | ink `#141a1c` | L 0.94 at porcelain's hue. L 0.21 |
| Border | stone `#7a8285` | pewter `#8c9496` | L 0.60 and 0.66, for 3:1 on every surface |
| Muted text | slate `#575e63` | mist `#b5bdbf` | L 0.48 and 0.79, for 4.5:1 on every surface |
| Error | brick `#ab3326` | coral `#f79687` | Hue 30. L 0.50 on light, 0.77 on dark |
| Warning | ochre `#915c08` | honey `#f5c761` | Hue 70–85. Yellow needs a dark, brownish step to work as text on light |
| Success | fern `#2e7536` | leaf `#96d987` | Hue 140–145, kept 27° or more from pine so success never reads as the action |
| Info | harbour `#2166a3` | sky `#82c2f7` | Hue 245–250 |

One border couldn't serve both themes. A border needs 3:1 on the lightest surface it meets in light (linen) and on the lightest in dark (iron). Stone at L 0.60 passes on linen but reaches only 2.8:1 on iron. Pewter at L 0.66 passes on iron but not on linen. So each theme got its own value under the same role name, which is what roles are for. Run `npm run check` to see the closest pair in each theme.

## Tools

| Job | Tools |
| --- | --- |
| **Explore the wheel and harmonies** | [Adobe Color](https://color.adobe.com/): a wheel with harmony rules, themes extracted from images and a contrast checker. [Paletton](https://paletton.com/): harmony models from one base colour, with colour-blindness simulation and contrast of pairs. [Coolors](https://coolors.co/): fast generation, an image picker and exports (the free account has limits). |
| **Generate ideas** | [Huemint](https://huemint.com/) and [Khroma](https://www.khroma.co/) suggest palettes with machine learning. Check every pair afterwards. |
| **See a palette on a page** | [Realtime Colors](https://www.realtimecolors.com/) applies a palette and fonts to a sample site, with contrast checks and exports. |
| **Build ramps and themes** | [Leonardo](https://leonardocolor.io/) (Adobe, open source): “Color swatches are generated by target contrast ratios”, for light and dark themes. [Accessible Palette](https://accessiblepalette.com/): ramps with consistent lightness and the contrast of each step. [Huetone](https://github.com/ardov/huetone) (open source): accessible colour systems. [Radix custom palettes](https://www.radix-ui.com/colors/custom). [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/): a full role set from one colour. [uicolors.app](https://uicolors.app/): Tailwind-style shades. [oklch.com](https://oklch.com/): converts colours to OKLCH and checks the gamut. |
| **Check contrast** | [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/) (WCAG 2) and the [APCA calculator](https://apcacontrast.com/) (perceived contrast, in beta). In this starter, `npm run check`. |
| **Simulate colour blindness** | [Coblis](https://www.color-blindness.com/coblis-color-blindness-simulator/). [Sim Daltonism](https://michelf.ca/projects/sim-daltonism/) for Mac and iOS. Chrome DevTools can [emulate vision deficiencies](https://developer.chrome.com/docs/devtools/rendering/apply-effects) on any page. |
| **Charts** | [ColorBrewer](https://colorbrewer2.org/): sequential, diverging and qualitative schemes, with colour-blind-safe and print-friendly filters. Checking a chart palette by computation is covered in [DATA.md](DATA.md). |

## Learn from these

- **Systems:** [Radix Colors](https://www.radix-ui.com/colors), [USWDS colour](https://designsystem.digital.gov/design-tokens/color/overview/), [Tailwind colours](https://tailwindcss.com/docs/colors), [Material colour roles](https://m3.material.io/styles/color/roles) and [IBM Carbon colour](https://carbondesignsystem.com/elements/color/overview/)
- **Articles:** Stripe's [Designing accessible color systems](https://stripe.com/blog/accessible-color-systems), Evil Martians' [OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl), Learn UI Design's [Color in UI Design](https://www.learnui.design/blog/color-in-ui-design-a-practical-framework.html) and Refactoring UI's [Building your color palette](https://www.refactoringui.com/previews/building-your-color-palette)
- **The classic:** Josef Albers, [Interaction of Color](https://interactionofcolor.com/)
- **Standards:** the [DTCG Color Module](https://www.designtokens.org/TR/2025.10/color/), and WCAG [1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html), [1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

## Print and wide-gamut screens

Take print colours (spot and CMYK) from the brand book, rather than converting screen values by eye. Some screens show colours beyond sRGB. Offer those as extras inside `@media (color-gamut: p3)`, and keep an sRGB value for everything else.

**Prompt for a coding assistant**

```text
Take our brand colours from the brand book and convert each to OKLCH. Build an 11-step ramp for
each colour at the same even lightness targets. Pin each brand colour unchanged to its nearest
step, and reduce chroma only to stay inside sRGB. For each step, show its contrast on our light
and dark page colours and whether it can serve as text, as an interface element or as decoration
only. Propose secondary colours from harmonies placed at the primary's own lightness and chroma,
and flag any within 15° of a status hue. Map roles for light and dark, add each new pair to
contrast.mjs and run npm run check. Don't change the token files until I agree.
```

## In the token files

- **Foundations** hold the ramps. In DTCG a colour can be written in OKLCH: `{"colorSpace": "oklch", "components": [0.414, 0.064, 172.1], "hex": "#1f5747"}`. The optional `hex` gives tools a fallback. Record the rule that generated each ramp.
- **Themes** assign ramp steps to roles. Components refer to roles, never to ramps.
- **Status and chart colours** live in their own groups.
- **Every new pair** of text and background, or of fill and its “on” colour, goes into the contrast check.
