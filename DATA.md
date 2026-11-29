# Data and evidence

A chart is a claim. It's honest when it answers a stated question, shows the size of things accurately, says how certain it is, admits what's missing, and can be read without colour vision or a mouse. This sheet covers:

- choosing a form for the question;
- colour by the job it does, with a palette checked by computation rather than by eye;
- marks and chart furniture;
- uncertainty and gaps;
- accessible charts;
- a chart contract, and a loop for generating charts with an agent.

The palette and the worked chart were built and checked on 29 November 2026.

## Start from the question

- **Name the relationship.** The Financial Times' [Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary) sorts charts by nine relationships:
  - **deviation:** “variations (+/-) from a fixed reference point”;
  - **correlation;**
  - **ranking;**
  - **distribution;**
  - **change over time;**
  - **part-to-whole;**
  - **magnitude;**
  - **spatial;**
  - **flow.**

  Choose the relationship first, then the chart. On correlation, it warns that many readers will assume the relationships you show are causal unless you say otherwise.
- **Ask whether it should be a chart at all.** Show a single value as a number, perhaps with its change. Show a few headline values as a row of numbers. Show many categories that all matter as a table.
- **Distance beats area.** Wilke: “human perception primarily judges distances and not areas”, and “Bars on a linear scale should always start at 0” ([proportional ink](https://clauswilke.com/dataviz/proportional-ink.html)). Data-to-viz adds that “The human eye is bad at reading angles”, a caution about pie charts ([data-to-viz](https://www.data-to-viz.com/)).
- **One axis.** Never plot two measures on two different y-scales in one chart. Use two charts, or index both measures to a common base.

## Colour by the job it does

| Job | Encodes | Structure |
| --- | --- | --- |
| **Categorical** | Which series | A fixed order of distinct hues, assigned in sequence and never reshuffled when the data changes |
| **Sequential** | How much | One hue, light to dark |
| **Diverging** | Which side of a baseline | Two hues with a neutral grey midpoint |
| **Status** | Good, warning, error | Reserved for status, always shown with an icon and a label |

- **Keep categories few.** Wilke: qualitative scales “work best when there are three to five different categories”. Past about eight, use direct labels rather than more colours. Never use a rainbow for continuous data ([color pitfalls](https://clauswilke.com/dataviz/color-pitfalls.html)).
- **Datawrapper's rules:** “Choose 3-10 different colors”, give them “different lightnesses”, and make them “distinguishable for colorblind readers” ([colours for data vis style guides](https://www.datawrapper.de/blog/colors-for-data-vis-style-guides)).
- **A tested reference set:** the Okabe–Ito palette is designed to be told apart with colour blindness: `#E69F00`, `#56B4E9`, `#009E73`, `#F0E442`, `#0072B2`, `#D55E00`, `#CC79A7` and `#000000`. Its authors add: “Do not convey information in color only.”

**Compute the palette; don't eyeball it.** We built a three-colour categorical palette from this starter's hues (pine, plum and a warm amber). We checked it with a validator that measures (this starter's `npm run palette -- "#hex,#hex" --surface "#hex"` runs the same checks):

- each colour's lightness band and chroma;
- the colour difference between neighbouring colours, under simulated protanopia and deuteranopia and under normal vision;
- each colour's contrast against the chart surface.

Our first attempt looked fine and failed twice:

- **Pine and plum collapsed for people with deuteranopia,** with a difference of 5.4 against a floor of 6 and a target of 8.
- **The dark-theme plum** reached only 2.87:1 against its surface.

Reordering the slots so pine and plum aren't neighbours, separating their lightness, and giving dark mode its own lighter steps passed every check:

| Slot | Light (on white) | Dark (on `#2c3134`) |
| --- | --- | --- |
| 1 · pine | `#007e61` | `#269b7f` |
| 2 · amber | `#c17429` | `#d28937` |
| 3 · plum | `#a65091` | `#c471ae` |

The worst neighbouring pair now separates by 8.2 in light and 9.0 in dark, and every colour clears 3:1 on its surface. Validate a chart palette for each theme, against the surface it will sit on, and run it again whenever the palette changes.

## Marks and chart furniture

- **Thin marks.**
  - Lines are 2 px with round joins.
  - Markers are at least 8 px, with a 2 px ring in the surface colour where they cross a line.
  - Bars are at most 24 px thick, with the leftover space left as air.
  - Area fills are a pale wash of the series colour, about 10% opacity.
- **Recessive furniture.** Gridlines and axes are 1 px, solid, one step off the surface colour. Dashed gridlines read as projections.
- **Label sparingly.** Label the end of a line, the extreme or the series the story is about, never every point. Show a legend for two or more series. With one series, the title names it.
- **Text uses text colours,** never the series colour, so it stays readable. Use tabular figures in axes and tables.
- **Hover adds detail,** never gates it. Every value in a tooltip must also be in the labels or the table.

## Uncertainty and gaps

- **Say what the range means.** Wilke: “you must specify what quantity and/or confidence level the error bars represent”. Rules of thumb such as reading overlapping error bars as “not significant” “are not reliable and should be avoided” ([visualizing uncertainty](https://clauswilke.com/dataviz/visualizing-uncertainty.html)). For general audiences, frequencies (“9 in 10”) and quantile dot plots read better than error bars.
- **Separate estimates from measurements.** Show a forecast as a dashed line with a shaded range, and name the range (for example, a 90% range).
- **Show missing values as gaps, never zeros.** Label why (“not counted”), and keep the row in the table.
- **Don't imply causation** with correlation charts unless the evidence supports it, and say so in words.

## Accessible charts

- **Give a two-part text alternative.** The W3C says complex images such as charts need “a two-part text alternative”: a short one that names the chart and points to the long one, and a long one that is “a textual representation of the essential information”. A `<figure>` with a caption and a data table does both. `aria-describedby` can't carry a table ([complex images](https://www.w3.org/WAI/tutorials/images/complex/)).
- **Always offer the data.** Datawrapper gives every chart a “Get the data” link, alt text and keyboard navigation through a chart explorer ([how Datawrapper makes charts accessible](https://www.datawrapper.de/academy/how-we-make-sure-our-charts-maps-and-tables-are-accessible)).
- **Use keyboard and screen-reader modules where your library has them.** Highcharts' accessibility module adds keyboard navigation, screen-reader descriptions and audio charts ([Highcharts accessibility](https://www.highcharts.com/docs/accessibility/accessibility-module)).
- **Test with Chartability.** It's “a set of heuristics (testable questions)” built on WCAG's four principles (perceivable, operable, understandable, robust) plus compromising, assistive and flexible. Its 14-test shortlist takes 20–40 minutes ([Chartability](https://chartability.fizz.studio/), CC BY-SA 3.0).
- **Check contrast and colour:** marks 3:1 against the surface, and never colour alone. Use labels, shapes or patterns as well.

## The chart contract

```markdown
## <Chart name>

- **Question:** the one question this chart answers, and for whom.
- **Data:** source, date, units, and any filtering or rounding.
- **Form:** the relationship (deviation, ranking, change over time and so on) and why this chart type.
- **Encoding:** x, y, size; the colour job (categorical, sequential, diverging or status) and its palette roles.
- **Annotations:** what's labelled or highlighted, and why.
- **Uncertainty:** what the band or error bars mean.
- **Missing values:** how they're shown, and why they're missing.
- **Text alternative:** a short version, and a long one or a table.
- **Interaction:** tooltip contents and keyboard access, with every value also in the table.
- **Checks:** palette validated in both themes; marks 3:1 against the surface;
  a table present; reduced motion for any transitions.
```

## Generate charts with an agent

1. **Write the contract**, starting from the question, not the chart type.
2. **Build the chart** with the project's chart palette roles and mark settings. Use a library from the list below, or plain SVG for a one-off.
3. **Validate the palette** for both themes, and fix any failures before going further.
4. **Render it in both themes and look at it:** label collisions, overflow, the gap and the range.
5. **Check the text alternative and the table** against the data.
6. **A person approves it.**

**Prompt for a coding assistant**

```text
Using DATA.md, chart <question> from <data>. Write the chart contract first. Use our chart
palette roles and mark settings, show any missing values as labelled gaps and any estimate as
a labelled range, and add a caption, a short text alternative and a data table. Validate the
palette for light and dark against our chart surfaces, render both themes, and show me the
images before using the chart anywhere.
```

## Worked example: walkers per month

A single series over time, so a line, with no legend because the title names it:

- **The gap:** April wasn't counted, so it's a gap labelled “not counted”, and the table says so.
- **The forecast:** October to December is dashed, with its 90% range as a pale band and an end label, “330 forecast”.
- **The axis and colour:** the y-axis starts at zero, gridlines are 1 px and solid, and the series takes slot 1 in each theme.

We rendered it in light and dark, with a hover readout and the full table.

```js
// Missing values stay null, so the line breaks instead of dropping to zero
const data = [["Jan",120],["Feb",135],["Mar",160],["Apr",null],["May",205],["Jun",240],
  ["Jul",265],["Aug",290],["Sep",310],["Oct",315,295,340],["Nov",322,288,365],["Dec",330,280,390]];
// The forecast band runs along the upper bound and back along the lower bound
const band = data.map((d, i) => [i, d]).filter(([, d]) => d[2] != null);
```

```html
<figure>
  <figcaption>
    <h2>Walkers per month, 2026</h2>
    <p>Actual counts to September, forecast with a 90% range to December. April was not counted.</p>
  </figcaption>
  <svg role="img" aria-labelledby="title desc">…</svg>
  <table>…</table>
</figure>
```

## Libraries

| Library | Licence | Notes |
| --- | --- | --- |
| [Vega-Lite](https://vega.github.io/vega-lite/) | BSD-3-Clause | Declarative JSON specifications, easy for agents to write and review |
| [Observable Plot](https://observablehq.github.io/plot/) | ISC | Concise, with sensible defaults |
| [D3](https://d3js.org/) | ISC | Low level: full control, more to build |
| [Chart.js](https://www.chartjs.org/), [Recharts](https://recharts.github.io/), [visx](https://visx.airbnb.tech/) | MIT | Chart.js for plain pages, Recharts and visx for React |
| [Apache ECharts](https://echarts.apache.org/) | Apache 2.0 | Large and feature-rich, with an accessibility option |
| [Highcharts](https://www.highcharts.com/) | Commercial | Its accessibility module is the most complete we found |

## Learn from these

- **Choosing a form:** the FT's [Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary) (© Financial Times, link rather than copy) and [Data-to-viz](https://www.data-to-viz.com/) with its caveats.
- **Principles:** Claus Wilke's [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/) (free online, CC BY-NC-ND).
- **Practice:** the [Datawrapper Academy](https://www.datawrapper.de/academy/).
- **Accessibility:** [Chartability](https://chartability.fizz.studio/) and the W3C's [complex images tutorial](https://www.w3.org/WAI/tutorials/images/complex/).

## In the token files

- **Chart palette roles, set per theme:** categorical slots in a fixed order, a sequential ramp, a diverging pair with a neutral midpoint, and the reserved status colours. They're validated against the chart surface for each theme.
- **Chart furniture:** gridline, axis, annotation text and the chart surface.
- **Mark settings:** line width, marker size and ring, maximum bar thickness, and band opacity.
- **Number formats:** compact forms (12.9K), units and the locale.
