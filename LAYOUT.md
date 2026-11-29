# Layout and spacing from one geometry

Layout works when columns, gutters, margins, spacing, line heights, icons and touch targets all come from one set of numbers. This sheet covers:

- why a 12-column grid divides so well;
- the frame around a page;
- one spacing scale, and the difference between space inside a component and space around it;
- how the pieces fit together.

It ends with a grid for this starter that we built and checked in a browser. Figures were checked on 29 November 2026.

## Why twelve columns

Twelve divides evenly into 1, 2, 3, 4, 6 and 12 parts. One grid gives halves, thirds, quarters and sixths, and every one of them lines up with the others.

| Columns | Divides evenly into | What you lose or gain |
| --- | --- | --- |
| 8 | 1, 2, 4, 8 | No thirds |
| **12** | **1, 2, 3, 4, 6, 12** | **Halves, thirds, quarters and sixths** |
| 16 | 1, 2, 4, 8, 16 | Finer steps, but no thirds |
| 24 | 1, 2, 3, 4, 6, 8, 12, 24 | Adds eighths, at the cost of many narrow columns |

Bootstrap, USWDS and the original [960 Grid System](https://960.gs/) all use 12 columns. Bootstrap says “Each breakpoint was chosen to comfortably hold containers whose widths are multiples of 12” ([breakpoints](https://getbootstrap.com/docs/5.3/layout/breakpoints/)). The 960 Grid System also offered 16 columns, chosen because 960 divides by 2, 3, 4, 5, 6, 8, 10, 12, 15, 16 and more. IBM Carbon uses 16 columns on large screens ([2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/)).

**The classic proof that a grid should be designed for its divisions** is Karl Gerstner's grid for *Capital* magazine (1962–63), published in *[Designing Programmes](https://www.lars-mueller-publishers.com/designing-programmes-0)* (1964). Its 58 units work as one to six columns with 2-unit gutters ([notes on the grid](https://ms-studio.net/notes/karl-gerstners-layout-grid/)):

| Columns | Arithmetic |
| --- | --- |
| 1 | 58 |
| 2 | 2 × 28 + 1 gutter of 2 |
| 3 | 3 × 18 + 2 × 2 |
| 4 | 4 × 13 + 3 × 2 |
| 5 | 5 × 10 + 4 × 2 |
| 6 | 6 × 8 + 5 × 2 |

The lesson carries over: count the gutters when you choose a grid, and choose it for the divisions your layouts need. Mark Boulton put it simply: “Ratios are at the core of any well designed grid system” ([Five simple steps to designing grid systems](http://www.markboulton.co.uk/journal/comments/five-simple-steps-to-designing-grid-systems-part-1)). Josef Müller-Brockmann's *Grid Systems in Graphic Design* (Niggli) remains the standard book on the subject.

**Fewer columns on smaller screens.** A common pattern is 4 columns on phones, 8 on tablets and 12 on desktops. Carbon uses 4, 8 and 16. Eight doesn't divide by three, so a third has to become a half or the full width on tablets. Name spans by their fraction, such as `third` or `two-thirds`, and set how many columns each covers at each breakpoint. Pages then ask for a fraction and never for a column count.

## The frame

From the outside in, a page has these layers:

1. **Safe area:** the part of the screen not covered by hardware or system interface.
2. **Page margin:** the space between the edge and the content.
3. **Container:** a maximum content width.
4. **Columns and gutters:** the gutters are the space between columns.
5. **Component padding:** the space inside each piece.

**What others use**

| System | Columns | Margins and gutters | Breakpoints | Maximum width |
| --- | --- | --- | --- | --- |
| [IBM Carbon](https://carbondesignsystem.com/elements/2x-grid/overview/) | 4, 8, then 16 | Built on “the 8-pixel square mini unit”. Padding of 16 px inside each column gives “a total gutter of 32 pixels”. The margin grows from 0 to 16 to 24 px. | 320, 672, 1056, 1312, 1584 | The largest breakpoint is 1584 |
| [Bootstrap](https://getbootstrap.com/docs/5.3/layout/grid/) | 12 | A gutter of 1.5rem | 576, 768, 992, 1200, 1400 | Containers from 540 to 1320 |
| [USWDS](https://designsystem.digital.gov/utilities/layout-grid/) | 12 | Container padding of 2 units, then 4 at desktop (a unit is 8 px) | 480, 640, 1024 by default | 1024 |
| [GOV.UK](https://design-system.service.gov.uk/styles/layout/) | Fractions: halves, thirds, quarters | | 640 | 1020. It recommends “two-thirds” for reading, with “no more than 75 characters per line”. |
| [Tailwind](https://tailwindcss.com/docs/responsive-design) | Your own | | 640, 768, 1024, 1280, 1536 | |
| [Android window size classes](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes) | | | Compact below 600 dp, medium to 840, expanded to 1200, large to 1600 | |

**How to set the frame**

- **Choose breakpoints where your content breaks,** not from a list of devices. [Every Layout](https://every-layout.dev/) shows how intrinsic layouts, which wrap and resize by themselves, remove many breakpoints altogether.
- **Respect safe areas.** `env(safe-area-inset-top)` and its siblings give the safe distance from each edge of a non-rectangular screen ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/env)). Apple's layout guidance builds on the same idea, and on television it insets content 60 points from the top and bottom and 80 from the sides ([Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout)).
- **Let some things run edge to edge.** Josh Comeau's [full-bleed layout](https://www.joshwcomeau.com/css/full-bleed/) uses a three-track grid, `1fr min(42rem, 100%) 1fr`. Content sits in the middle track, and a full-bleed element spans `1 / -1`.
- **Print pages have their own canon.** The Van de Graaf canon sets margins at “1/9 and 2/9 of the page size”, which gives inner, top, outer and bottom margins of 2:3:4:6 on a 2:3 page ([canons of page construction](https://en.wikipedia.org/wiki/Canons_of_page_construction)).
- **Keep reading widths separate from the grid.** A column of text should stay near 45–75 characters, whatever the columns allow (see [TYPOGRAPHY.md](TYPOGRAPHY.md)).

## One spacing scale

**Choose a base unit, then a short scale.** Most systems use 4 or 8 px. Bryn Jackson's [8-point grid](https://spec.fm/specifics/8-pt-grid) argues that “most popular screen sizes are divisible by 8”, and that “by removing 7 of every 8 spacing options, you reduce the amount of fiddling available to you”. He pairs an 8-point grid for interfaces with a 4-point baseline for type.

| System | Scale |
| --- | --- |
| [Carbon](https://carbondesignsystem.com/elements/spacing/overview/) | 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160 px, in “multiples of two, four, and eight” |
| [USWDS](https://designsystem.digital.gov/design-tokens/spacing-units/) | Multiples of 8 px (4, 8, 12, 16, 20, 24, 32, 40, 48 …) |
| [Radix Themes](https://www.radix-ui.com/themes/docs/theme/spacing) | Nine steps: 4, 8, 12, 16, 24, 32, 40, 48, 64 px |
| [Nathan Curtis](https://gist.github.com/nathanacurtis/bc5b1011f45f4764643014b580fd1bdd) | Doubling: 4, 8, 16, 32, 64 px |
| [GOV.UK](https://design-system.service.gov.uk/styles/spacing/) | Steps of 5 px that grow on screens wider than 640 px, such as 15 to 20 or 30 to 50 |
| [Tailwind](https://tailwindcss.com/docs/padding) | Multiples of one `--spacing` value |

**Fixed or fluid.** Carbon's tokens “do not change values based on the screen size”, though a layout may step down a size at a breakpoint. Utopia makes space fluid in the same way as type. Each step moves between a small-screen and a large-screen value, and a space pair spans two steps for “more dramatic space variance” ([Utopia space calculator](https://utopia.fyi/space/calculator/)). With Utopia's default settings (18 px at 360 px wide, 20 px at 1240 px):

| Step | Range | CSS |
| --- | --- | --- |
| s | 18 → 20 | `clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem)` |
| m | 27 → 30 | `clamp(1.6875rem, 1.6108rem + 0.3409vw, 1.875rem)` |
| l | 36 → 40 | `clamp(2.25rem, 2.1477rem + 0.4545vw, 2.5rem)` |
| xl | 54 → 60 | `clamp(3.375rem, 3.2216rem + 0.6818vw, 3.75rem)` |
| Pair s–l | 18 → 40 | `clamp(1.125rem, 0.5625rem + 2.5vw, 2.5rem)`, good for page margins |
| Pair m–xl | 27 → 60 | `clamp(1.6875rem, 0.8438rem + 3.75vw, 3.75rem)`, good for gaps between sections |

## Inside and outside

“Items close together are likely to be perceived as part of the same group” ([NN/g, proximity](https://www.nngroup.com/articles/gestalt-proximity/)). So space grows as relationships loosen:

**inside a component < between related items < between groups < between sections**

A label sits closer to its field than one field sits to the next, and a section break is bigger than either. When the space inside a card is larger than the space between cards, the cards stop reading as separate objects.

**Name the kinds of space.** Nathan Curtis's [Space in Design Systems](https://medium.com/eightshapes-llc/space-in-design-systems-188bcbae0d62) gives a vocabulary that most systems now borrow:

- **Inset:** padding on every side of a box. A **squish** inset has less space top and bottom, for buttons and tags. A **stretch** inset has more, for text fields.
- **Stack:** the vertical space between items.
- **Inline:** the horizontal space between items in a row.
- **Grid:** the gutters.

His own tokens use one doubling scale for insets and stacks: 4, 8, 16, 32 and 64.

**Let containers own the space between their children.** Use [`gap`](https://developer.mozilla.org/en-US/docs/Web/CSS/gap) in flex and grid layouts, widely available since 2017, instead of margins on each child. Then a component never carries space that belongs to its surroundings. Use logical properties such as `padding-inline` and `margin-block`, which follow “the content's writing direction, rather than a physical direction” ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values)).

**Reusable layout patterns** from [Every Layout](https://every-layout.dev/):

- **Stack:** vertical rhythm.
- **Box:** inset.
- **Center:** a centred, maximum-width column.
- **Cluster:** wrapping inline groups.
- **Sidebar.**
- **Switcher:** switches between rows and columns.
- **Cover, Grid, Frame and Reel.**

Each is one rule for one relationship, which keeps space consistent without per-page decisions.

## How the geometry fits together

One base unit links everything. With a 4 px base and an 8 px rhythm:

| Piece | On the grid |
| --- | --- |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96 |
| Line heights | Multiples of 4: 16/24 for body text, 20/28 and 32/40 for headings. GOV.UK uses multiples of 5 instead. |
| Icons | 16, 20, 24 and 32 px (see [ICONS.md](ICONS.md)) |
| Touch targets | At least 24 by 24 CSS px ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)), and 44 or 48 for primary controls on touch screens |
| Radii and borders | 2, 4, 8, 12 and 16 px radii, and 1 and 2 px borders |
| Gutters and margins | Spacing steps, fixed or fluid |
| Proportions | 1:1, 3:2, 4:3 and 16:9 (Carbon's set), the √2 of A-series paper, and the 1.618 golden ratio. Set them with [`aspect-ratio`](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio), widely available since 2021. |

**Components should respond to their container, not the window.** A card in a narrow sidebar and the same card in a wide panel need different layouts. [Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries) let a component restyle itself “based on certain attributes of its container”. Units such as `cqi` (1% of the container's inline size) scale it from within.

**Breakpoints can't be variables.** The CSS specification says `var()` “can not be used as property names, selectors, or anything else besides property values” ([CSS Variables](https://www.w3.org/TR/css-variables-1/)), so a media query can't read a token. Keep breakpoints as tokens anyway, and let the build write them into the queries.

**Reflow at 320 px.** Content must work at a width of 320 CSS pixels “without requiring scrolling in two dimensions” ([WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)). That's a 1280 px window at 400% zoom, so test it that way. Maps, diagrams, video, presentations and data tables are exceptions.

## Worked example: a 4, 8 and 12 column grid for this starter

We built this grid and checked it in Chrome at desktop, tablet and phone widths. The page margin is the fluid s–l pair (18 to 40 px), and the gutter is the s step (18 to 20 px). The columns go from 4 to 8 to 12, and each fraction is a variable set per breakpoint:

```css
:root {
  --space-s: clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem);
  --space-m: clamp(1.6875rem, 1.6108rem + 0.3409vw, 1.875rem);
  --page-margin: clamp(1.125rem, 0.5625rem + 2.5vw, 2.5rem);
  --gutter: var(--space-s);
  --columns: 4; --half: 4; --third: 4; --two-thirds: 4; --quarter: 2;
}
@media (min-width: 48rem) { :root { --columns: 8;  --half: 4; --third: 4; --two-thirds: 8; --quarter: 2; } }
@media (min-width: 64rem) { :root { --columns: 12; --half: 6; --third: 4; --two-thirds: 8; --quarter: 3; } }

.grid {
  display: grid;
  grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
  column-gap: var(--gutter);
  row-gap: var(--space-m);
  max-width: calc(72rem + 2 * var(--page-margin));
  margin-inline: auto;
  padding-inline: var(--page-margin);
}
.full { grid-column: 1 / -1; }
.half { grid-column: span var(--half); }
.third { grid-column: span var(--third); }
.two-thirds { grid-column: span var(--two-thirds); }
.quarter { grid-column: span var(--quarter); }

/* Cards in one row share their internal rows, so titles, text and links line up */
.row { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; row-gap: var(--space-m); }
.card { display: grid; grid-template-rows: subgrid; grid-row: span 3; row-gap: var(--space-s); padding: var(--space-s); }

/* A band that runs edge to edge while its text keeps the page margin */
.band { grid-column: 1 / -1; margin-inline: calc(var(--page-margin) * -1); padding-inline: var(--page-margin); }
```

What we saw:

- **On a desktop,** two-thirds and one-third sit side by side. Three cards line up their titles, text and links through [`subgrid`](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid) (widely available since September 2023), even when one title wraps to two lines.
- **On a tablet,** the third becomes a half because 8 doesn't divide by 3, two-thirds becomes the full width, and the quarters stay four across.
- **On a phone,** everything is full width and the quarters pair up as halves.
- **One fix we needed:** cards that span three rows for `subgrid` get packed awkwardly beside ordinary one-row items in the page grid. Give each set of cards its own `.row`, which spans the full width and takes the page's columns through `subgrid`.

The spacing follows the inside-and-outside rule. Card padding (s) is no larger than the gap between cards (m), the gap between sections is larger again, and the page margin frames it all.

## Right-to-left and longer text

A layout built from logical properties and grid flips for right-to-left scripts by itself. One built from left and right needs a second stylesheet.

- **Set the direction in the markup,** with `dir="rtl"` on the `html` element, never in CSS ([W3C](https://www.w3.org/International/questions/qa-html-dir)). Grid columns and flex rows then run from the right.
- **Use logical properties throughout:** `margin-inline-start` rather than `margin-left`, `inset-inline-end` rather than `right`, and `text-align: start`. Android's guidance makes the same point: convert “left” and “right” to “start” and “end”.
- **Style by direction with `:dir(rtl)`,** widely available since December 2023. It matches the direction an element inherits, which `[dir=rtl]` doesn't ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:dir)).
- **Let text grow.** Translated strings can be two or three times longer than short English ones ([WRITING.md](WRITING.md#writing-for-translation-and-other-scripts)). Give buttons, tabs and navigation a minimum width rather than a fixed one, and let them wrap.
- **Test both.** `npm run review` adds a right-to-left screenshot of every page. To test longer text, make a copy of a page with each string padded by about half its length.

## Tools

- **Fluid space:** [Utopia space calculator](https://utopia.fyi/space/calculator/)
- **Layout patterns:** [Every Layout](https://every-layout.dev/), with many layouts free to read
- **Full-bleed:** [Josh Comeau's full-bleed layout](https://www.joshwcomeau.com/css/full-bleed/)
- **Grids in CSS:** [CSS grid basics](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout), [subgrid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid) and [container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)
- **Checking:** browser developer tools can draw a CSS grid's lines over the page. Test reflow by zooming a 1280 px window to 400%.

## Learn from these

- **Classics:**
  - Karl Gerstner, *[Designing Programmes](https://www.lars-mueller-publishers.com/designing-programmes-0)*
  - Josef Müller-Brockmann, *Grid Systems in Graphic Design*
  - Mark Boulton, [Five simple steps to designing grid systems](http://www.markboulton.co.uk/journal/comments/five-simple-steps-to-designing-grid-systems-part-1)
  - The [canons of page construction](https://en.wikipedia.org/wiki/Canons_of_page_construction)
- **Spacing:**
  - Bryn Jackson, [The 8-Point Grid](https://spec.fm/specifics/8-pt-grid)
  - Nathan Curtis, [Space in Design Systems](https://medium.com/eightshapes-llc/space-in-design-systems-188bcbae0d62)
  - NN/g, [Proximity Principle in Visual Design](https://www.nngroup.com/articles/gestalt-proximity/)
- **Systems:**
  - [Carbon 2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/) and [spacing](https://carbondesignsystem.com/elements/spacing/overview/)
  - [USWDS layout grid](https://designsystem.digital.gov/utilities/layout-grid/)
  - [GOV.UK layout](https://design-system.service.gov.uk/styles/layout/) and [spacing](https://design-system.service.gov.uk/styles/spacing/)
  - [Bootstrap grid](https://getbootstrap.com/docs/5.3/layout/grid/)
  - [Radix spacing](https://www.radix-ui.com/themes/docs/theme/spacing)

**Prompt for a coding assistant**

```text
Using LAYOUT.md, set up layout tokens for this project. Use a 4px base with an 8px rhythm and
a short spacing scale, plus fluid page margins and section gaps from Utopia space pairs. Use
4, 8 and 12 columns, with breakpoints chosen where our content breaks, and named spans (full,
half, third, two-thirds, quarter) set per breakpoint. Define spacing roles for inset, squish,
stretch, stack, inline, gutter, section and page margin, keeping space inside components no
larger than the space between them. Lay out the example page with them, check reflow at 320px
and targets of at least 24px, and show me the page at three widths. Don't change the token
files until I agree.
```

## In the token files

- **Spacing scale:** `space.*` dimensions in `px` or `rem`. For fluid steps, store the minimum and maximum, and let the build write the `clamp()`.
- **Spacing roles:** `inset` (with squish and stretch), `stack`, `inline`, `gutter`, `section` and `page-margin`, each pointing at a scale step. Components use roles, never raw steps.
- **Layout:** the column count at each breakpoint, the spans at each breakpoint, container maximum widths, reading widths and container-query sizes.
- **Breakpoints:** dimension tokens that the build writes into media queries, because a query can't read a variable.
- **Density:** a compact density changes the roles, such as tighter insets and stacks, not the scale.

## Lessons from building a kit

- **Use a 4 px base with an 8 px rhythm above 8.** Icons, line heights and touch targets all land on it. A scale built on 3 px, which we tried and dropped, fits none of them.
- **Use 4, 8 and 12 columns by width.** Four suit phones, and 8 suit tablets and mid-width app panes as well as tablets. Three breakpoints were too coarse for product screens, so the kit settled on six, from 480 to 1920 px.
- **Keep reading widths, containers and panels as separate tokens:** prose of about 65 characters, a narrow measure of about 35, a content container and a wide one, and side panels for apps.
- **Give components container-query sizes** (small, medium, large, extra large), because the same widget lives in narrow and wide panels.
- **Let density change spacing roles,** so a compact product screen and a roomy marketing page share one scale.
