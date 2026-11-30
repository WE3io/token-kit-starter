# Typography that stays consistent

Fonts are the material, and [FONTS.md](FONTS.md) covers where to find them. Typography is the system built from them: which families, which of their styles, which sizes, and the rules that keep every page and screen consistent. This sheet covers choosing a set of families for its purpose, taking stock of what each family offers and building a scale. It then turns the scale into named text styles and tokens, and lists the checks that keep text readable and the tools that help. Figures were checked on 29 November 2026.

## Choose a set for its purpose

Most systems need two families and sometimes a third: one with character for display and headings, one built for reading and interface text, and a monospace for code or data. A superfamily, such as a sans, serif and mono drawn on one skeleton, gives you all three already in agreement.

- **Contrast or concord.** Pair families that clearly differ, such as a serif for display with a sans for text, or that come from one superfamily. Two similar sans-serifs look like a mistake.
- **Match the proportions.** Families with similar x-heights and widths sit well together on one line and switch without a jolt.
- **Match the tone.** Look at the shapes, the period they come from and how they were drawn. A geometric display face and a calligraphic text face pull against each other.
- **Audition with real content.** Set the same headline, paragraph, button label and date in each candidate pair. Find what you'd use on the real site or in the app.

| Purpose | What matters | Learn from |
| --- | --- | --- |
| **App or product interface** | A legible sans with many weights, tabular figures and clear small sizes. A compact, mostly fixed scale with few sizes. Let people choose their text size. | IBM Carbon's productive set (14 px base, fixed headings). Apple's iOS default body text is 17 pt, with a minimum of 11 pt, and Dynamic Type lets people set their own size. |
| **Website or marketing** | An expressive display family, a wider scale with larger headings, and fluid sizes between screen widths | Carbon's expressive set (16 px base, “a more dramatic, graphic use of type”, fluid headings) and Utopia |
| **Editorial and long reading** | Comfortable body sizes, a measure of 45–75 characters, generous line height, true italics, and old-style figures where they suit | Butterick's *Practical Typography*, *The Elements of Typographic Style Applied to the Web* |
| **Data and dashboards** | Tabular lining figures, a monospace for code, compact line heights, and clearly different `1`, `l`, `I`, `0` and `O` | `font-variant-numeric: tabular-nums` |

An app can set its body text in the system font for speed and a native feel, and keep the brand family for headings.

## Take stock of each family

Before building a scale, write down what each family offers. Then decide what each role will use, and use nothing else.

| Feature | What to check | How to use it |
| --- | --- | --- |
| **Weights** | Which of 100–900 exist, from thin to black | Pick two or three per family. Each static weight is a separate file to load, while a variable font holds the whole range in one. |
| **Italics** | A true italic, or a slanted roman (oblique)? | Use real styles. `font-synthesis: none` stops the browser from faking bold, italic or small caps that the family lacks. |
| **Width** (`wdth`) | Condensed or wide styles | Condensed for headlines and dense tables |
| **Optical size** (`opsz`) | Designs tuned for small and large sizes | Applied automatically: “Optical sizing is enabled by default for fonts that have an optical size variation axis” ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing)) |
| **Figures** | Lining or old-style, tabular or proportional | Tabular figures for tables, prices and timers ([`font-variant-numeric`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric)) |
| **Other features** | Small caps, ligatures, stylistic sets, case-sensitive forms | Inspect them with [Wakamai Fondue](https://wakamaifondue.com/) |
| **Languages** | Every script and accent you publish in | See [FONTS.md](FONTS.md) |

## Build a scale

**How others do it**

- **Material** has five roles, display, headline, title, body and label, each in large, medium and small, for 15 styles. Each style's tokens are named `--md-sys-typescale-<scale>-<size>-<property>` ([Material web docs](https://github.com/material-components/material-web/blob/main/docs/theming/typography.md), [type scale tokens](https://m3.material.io/styles/typography/type-scale-tokens)).
- **Apple** offers text styles from Large Title down to Caption 2. Using them “ensures support for Dynamic Type and larger accessibility type sizes” ([Apple typography](https://developer.apple.com/design/human-interface-guidelines/typography)).
- **IBM Carbon** builds one scale from a single formula, from 12 px to 92 px in 17 steps. It then splits the scale into a productive set for products and an expressive set for editorial work ([type sets](https://carbondesignsystem.com/elements/typography/type-sets/)).
- **GOV.UK** uses seven points: 80, 48, 36, 27, 24, 19 and 16. “Every point on the type scale uses a line height in a multiple of 5px.” Sizes step down below a 640 px screen width ([type scale](https://design-system.service.gov.uk/styles/type-scale/)).
- **Radix Themes** uses nine steps, each pairing a size with its line height and letter spacing: 16/24 at 0em, up to 60/60 at −0.025em ([typography](https://www.radix-ui.com/themes/docs/theme/typography)).
- **Tailwind** runs from `text-xs` to `text-9xl`, and each size comes with a default line height ([font size](https://tailwindcss.com/docs/font-size)).

**Modular scales.** Multiply a base size by a ratio again and again. A ratio of 1.2 (a minor third) keeps an app compact. Ratios of 1.25 or 1.333 suit websites, and larger ratios suit posters. Explore ratios with [Modular Scale](https://www.modularscale.com/) or [Typescale](https://typescale.com/).

**Fluid scales.** Instead of switching sizes at breakpoints, define one scale for small screens and one for large screens. Let the browser move between them with `clamp()`. Utopia's method is: “Define type and space scales for a small screen”, then for a large screen, then “interpolate between the two” ([Utopia calculator](https://utopia.fyi/type/calculator/), [Fluid Type Scale calculator](https://www.fluid-type-scale.com/)).

**Make fluid type survive zoom.** Text must be resizable to 200% ([WCAG 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)), and sizing text in viewport units alone is a listed failure ([F94](https://www.w3.org/WAI/WCAG22/Techniques/failures/F94)). Browsers don't scale `vw` when zooming. Maxwell Barvian's rule: if “the maximum font size is less than or equal to 2.5 times the minimum font size, then the text will always pass WCAG SC 1.4.4, at least on all modern browsers” ([Smashing Magazine](https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type/)). Set the minimum and maximum in `rem`. Adrian Roselli's [Responsive Type and Zoom](https://adrianroselli.com/2019/12/responsive-type-and-zoom.html) explains the failures. Whatever the formula, test at 200% zoom in each browser. `npm run lint` fails any `font-size` clamp that grows by more than 2.5 times.

**Line height.** Use unitless values. Long text needs at least 1.5 (USWDS), and Butterick suggests 120–145% of the size. Headings sit between 1 and 1.35. Line height falls as size grows, as the Radix and Tailwind scales show.

**Letter spacing.** Tighten large display sizes a little, such as −0.025em at 60 px in Radix, and loosen uppercase and small labels. Set it in `em` so it scales with the text.

**Measure.** “Anything from 45 to 75 characters is widely regarded as a satisfactory length of line” ([webtypography.net](http://webtypography.net/2.1.2)). USWDS suggests 66 for long texts. Set the limit with `max-width` in `ch` or `em`.

**Body size.** Butterick recommends 15–25 px for web body text, and USWDS “at least an effective size of 16px”.

## Worked example: a fluid scale for this starter

Utopia's default settings are 18 px body text with a 1.2 ratio at a 360 px screen width, and 20 px with a 1.25 ratio at 1240 px. They give this scale:

| Step | Role | At 360 px | At 1240 px | Max ÷ min | CSS |
| --- | --- | --- | --- | --- | --- |
| −2 | Caption | 12.50 | 12.80 | 1.02 | `clamp(0.7813rem, 0.7736rem + 0.0341vw, 0.8rem)` |
| −1 | Label, small text | 15.00 | 16.00 | 1.07 | `clamp(0.9375rem, 0.9119rem + 0.1136vw, 1rem)` |
| 0 | Body | 18.00 | 20.00 | 1.11 | `clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem)` |
| 1 | Lead | 21.60 | 25.00 | 1.16 | `clamp(1.35rem, 1.2631rem + 0.3864vw, 1.5625rem)` |
| 2 | Heading 4 | 25.92 | 31.25 | 1.21 | `clamp(1.62rem, 1.4837rem + 0.6057vw, 1.9531rem)` |
| 3 | Heading 3 | 31.10 | 39.06 | 1.26 | `clamp(1.944rem, 1.7405rem + 0.9044vw, 2.4414rem)` |
| 4 | Heading 2 | 37.32 | 48.83 | 1.31 | `clamp(2.3328rem, 2.0387rem + 1.3072vw, 3.0518rem)` |
| 5 | Heading 1 | 44.79 | 61.04 | 1.36 | `clamp(2.7994rem, 2.384rem + 1.8461vw, 3.8147rem)` |
| 6 | Display | 53.75 | 76.29 | 1.42 | `clamp(3.3592rem, 2.7828rem + 2.5621vw, 4.7684rem)` |

Every step grows by less than 1.5 times, well inside the 2.5 limit. The example page's body text (1.125rem) already matches step 0 at small widths. Its headline, `clamp(2.5rem, 9vw, 5rem)`, grows by exactly 2, which also passes.

## Text styles: the layer that keeps it consistent

- **Bundle each job into a named text style:** family, size, weight, line height, letter spacing and any features. A typical set is display, h1 to h4, lead, body, small, label, caption, code, and an eyebrow (the small label above a title). Components use styles, never raw sizes.
- **Name styles by role, not size.** Write `heading-2`, not `32px`. Resist one-off sizes, and add a style when a need recurs, as you would a component.
- **Keep text styles to what a surface uses.** A kit we built settled on 16 styles for websites, documents, slides and print together. Most products need fewer.
- **Write them as DTCG typography tokens.** The `typography` type bundles `fontFamily`, `fontSize`, `fontWeight`, `letterSpacing` and `lineHeight` ([Format Module](https://www.designtokens.org/TR/2025.10/format/)):

```json
{
  "text": {
    "$type": "typography",
    "body": {
      "$value": {
        "fontFamily": "{font.body}",
        "fontSize": { "value": 1.125, "unit": "rem" },
        "fontWeight": 400,
        "letterSpacing": { "value": 0, "unit": "rem" },
        "lineHeight": 1.6
      }
    }
  }
}
```

Three gaps in the format to plan for:

- **Units:** a dimension “may only be "px" or "rem"”, so letter spacing in `em` needs a number token or an extension that the build converts.
- **Fluid sizes:** there is no fluid size type. Store each step's minimum and maximum, and let the build write the `clamp()`. Media without a screen width, such as print, slides and email, take fixed sizes.
- **Line height:** a plain number, read as a multiple of the font size. The specification still lists this as an open question.

## Readability checks

- **Zoom:** 200% without loss of content ([1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)).
- **Text spacing:** content must keep working when people increase line height “to at least 1.5 times the font size”, paragraph spacing to 2 times, letter spacing to 0.12 times and word spacing to 0.16 times ([1.4.12](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)). Avoid fixed heights on boxes that hold text.
- **Line length and spacing:** at most 80 characters per line and line spacing of 1.5 ([1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html), level AAA).
- **Units:** use `rem`, so a person's own text-size setting applies.
- **Contrast:** see [COLOUR.md](COLOUR.md).

## Loading, fallbacks and finishing touches

- **Match the fallback's size** so text doesn't jump when the web font arrives. `size-adjust` and the other `@font-face` overrides are widely supported ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/size-adjust)). `font-size-adjust` has been in every current browser since July 2024 ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/font-size-adjust)). [Fontaine](https://github.com/unjs/fontaine) writes the overrides automatically, and [Font Style Matcher](https://meowni.ca/font-style-matcher/) lets you tune them by eye.
- **Trim the space above capitals and below the baseline** so spacing tokens measure what you see. Use [`text-box`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box) (in every current browser since August 2026) or [Capsize](https://seek-oss.github.io/capsize/) for older ones.
- **Balance headings:** [`text-wrap: balance`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap) evens out lines in short blocks (six lines or fewer in Chromium). `pretty` improves paragraphs where it's supported.
- **Prepare the web fonts** as [FONTS.md](FONTS.md) describes, and keep each role to the weights it uses.

## Specialist content

Technical and multilingual pages need characters and layouts that the brand fonts may not cover. We rendered maths, chemistry, units, code and five scripts together in Chrome.

- **Maths:** use [MathML](https://developer.mozilla.org/en-US/docs/Web/MathML), in every current browser since January 2023. It's real, accessible text that screen readers can speak. Set `math { font-family: math; }`, and load an open maths font such as [STIX Two Math](https://github.com/stipub/stixfonts) or [Noto Sans Math](https://github.com/notofonts/math) (both OFL), so formulas match on every system. To author in LaTeX, [KaTeX](https://katex.org/) (MIT) and [MathJax](https://www.mathjax.org/) (Apache 2.0) convert it.
- **Chemistry:** simple formulas work with `<sub>` and `<sup>` (H<sub>2</sub>O). But a subscript followed by a superscript sits side by side rather than stacked, so the charge on SO<sub>4</sub><sup>2−</sup> lands beside the 4. For stacked charges and reactions, use MathML or the mhchem extension for KaTeX and MathJax.
- **Numbers and units:**
  - Put a non-breaking space between a number and its unit (`3.4&nbsp;km/h`).
  - Use a true minus sign (−), not a hyphen, and an en dash for ranges (5–30 °C).
  - Format numbers for the reader's locale with `Intl.NumberFormat`.
  - Use tabular figures in tables.
- **Code:** set code in the kit's monospace ([FONTS.md](FONTS.md)), and avoid programming ligatures in teaching material, where readers need to see the actual characters.
- **Other scripts:**
  - Mark each passage's language with `lang` so screen readers pronounce it correctly and the browser picks matching fonts, and add `dir="rtl"` for Arabic and Hebrew.
  - Brand fonts rarely cover every script. Choose a fallback per script, for example from the Noto families, and load it with `unicode-range` so it downloads only when needed.
  - Hyphenation (`hyphens: auto`) follows the `lang` too.

## Tools

| Job | Tools |
| --- | --- |
| **Choose a scale** | [Modular Scale](https://www.modularscale.com/), [Typescale](https://typescale.com/) (scale and CSS; some features are paid) |
| **Make it fluid** | [Utopia type calculator](https://utopia.fyi/type/calculator/), [Fluid Type Scale calculator](https://www.fluid-type-scale.com/) (free, open source) |
| **Find pairings** | [Fontjoy](https://fontjoy.com/) (machine-learning pairings), [FontPair](https://www.fontpair.co/) (curated Google Fonts pairs), [Typewolf](https://www.typewolf.com/) (fonts on live sites), [Fonts In Use](https://fontsinuse.com/). [FONTS.md](FONTS.md#find-a-pairing) compares them and says how to check a pair. |
| **Inspect a font** | [Wakamai Fondue](https://wakamaifondue.com/) |
| **Fallbacks and trimming** | [Capsize](https://seek-oss.github.io/capsize/) (MIT), [Fontaine](https://github.com/unjs/fontaine) (MIT), [Font Style Matcher](https://meowni.ca/font-style-matcher/) |

## Learn from these

- **Systems:**
  - [IBM Carbon type sets](https://carbondesignsystem.com/elements/typography/type-sets/)
  - [GOV.UK type scale](https://design-system.service.gov.uk/styles/type-scale/)
  - [USWDS typography](https://designsystem.digital.gov/components/typography/)
  - [Radix Themes typography](https://www.radix-ui.com/themes/docs/theme/typography)
  - [Tailwind font size](https://tailwindcss.com/docs/font-size)
  - [Material type scale tokens](https://m3.material.io/styles/typography/type-scale-tokens)
  - [Apple typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- **Reading:**
  - Matthew Butterick, [Practical Typography](https://practicaltypography.com/)
  - Richard Rutter, [The Elements of Typographic Style Applied to the Web](http://webtypography.net/), after Bringhurst
  - Adrian Roselli, [Responsive Type and Zoom](https://adrianroselli.com/2019/12/responsive-type-and-zoom.html)
  - Maxwell Barvian, [Addressing Accessibility Concerns With Using Fluid Type](https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type/)

**Prompt for a coding assistant**

```text
Using FONTS.md and TYPOGRAPHY.md, propose a type system for this [app / website]. Choose a
display family, a text family and, if we show code or data, a monospace. For each, list the
weights, italics, axes and features each role will use. Build a fluid scale with the Utopia
method and check that every step's maximum is no more than 2.5 times its minimum. Define text
styles for display, h1 to h4, lead, body, small, label, caption and code, each with size, line
height, letter spacing and weight, as DTCG typography tokens that refer to font and size
primitives. Set the example page and style guide in them, then test at 200% zoom and with the
WCAG 1.4.12 text spacing. Don't change the token files until I agree.
```

## Lessons from building a kit

- **One fallback per role,** chosen for similar proportions. Check that a page still reads well when only the fallback loads, as it will in a file sent without its fonts.
- **Fluid sizes belong to the web.** Store minimums and maximums, and let the build write `clamp()` for websites and fixed sizes for slides, documents, print and email.
- **Email needs email-safe font stacks** and literal values, so write its text styles out in full.
- **Name the small label above a title.** The eyebrow recurs on almost every page and slide, and without a style every surface invents its own.
