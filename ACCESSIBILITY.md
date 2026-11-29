# Accessibility: checks and a record

Every sheet in this kit carries its own accessibility rules. This one gathers them into a single checklist, explains how to test, separating what an agent can run from what needs a person, and gives a template for recording what was checked. A record “tells the next builder what has been verified”, which is the job of the manual's accessibility page.

There's a lot to catch. WebAIM tested a million home pages in February 2026: 95.9% had detectable WCAG failures, with an average of 56.1 errors each. The most common were:

- low-contrast text (83.9% of pages);
- images without alternative text (53.1%);
- form fields without labels (51%);
- empty links (46.3%);
- empty buttons (30.6%);
- no page language set (13.5%).

WebAIM adds: “Absence of detected errors does not indicate that a page is accessible” ([WebAIM Million](https://webaim.org/projects/million/)). Checks were run in Chrome on 29 November 2026.

## The standard

- **WCAG 2.2 at level AA** is the usual target. It became a W3C Recommendation on 5 October 2023. It added nine success criteria and removed 4.1.1 Parsing ([what's new](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)). The new ones:

  | Criterion | Level |
  | --- | --- |
  | 2.4.11 Focus Not Obscured (Minimum) | AA |
  | 2.4.12 Focus Not Obscured (Enhanced) | AAA |
  | 2.4.13 Focus Appearance | AAA |
  | 2.5.7 Dragging Movements | AA |
  | 2.5.8 Target Size (Minimum) | AA |
  | 3.2.6 Consistent Help | A |
  | 3.3.7 Redundant Entry | A |
  | 3.3.8 Accessible Authentication (Minimum) | AA |
  | 3.3.9 Accessible Authentication (Enhanced) | AAA |

- **In the EU, the European Accessibility Act** (Directive 2019/882) covers services such as e-commerce, banking, e-books, ticketing and passenger transport. Its requirements have applied since 28 June 2025 ([European Commission](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en)).
- **Publish an accessibility statement.** At minimum it states your commitment, the standard you follow and how to contact you. It's advisable to add known limitations, what you've done, technical requirements, the environments you tested and the laws that apply. Write it in plain language ([W3C statements](https://www.w3.org/WAI/planning/statements/)).

## One checklist, gathered from every sheet

| Area | Check | Rules in |
| --- | --- | --- |
| **Colour** | Text 4.5:1 (large text 3:1). Controls, focus rings and meaningful graphics 3:1. Never colour alone. | [COLOUR.md](COLOUR.md) |
| **Type** | Text resizes to 200%, so no viewport-unit-only sizes. Content survives the WCAG text-spacing settings. Lines are readable lengths. | [TYPOGRAPHY.md](TYPOGRAPHY.md) |
| **Layout** | Content reflows at 320 px with no sideways scrolling. Targets are at least 24×24 px. Sticky bars never fully hide focus. | [LAYOUT.md](LAYOUT.md), [GRAPHICS.md](GRAPHICS.md) |
| **Focus** | Visible on everything you can reach by keyboard, and never removed | [GRAPHICS.md](GRAPHICS.md) |
| **Images, logos and illustration** | Alt text by the W3C decision tree. Linked logos say where they go. No text inside images. | [PHOTOGRAPHY.md](PHOTOGRAPHY.md), [LOGOS.md](LOGOS.md), [ILLUSTRATION.md](ILLUSTRATION.md) |
| **Icons** | Decorative icons hidden. Icon-only buttons named. | [ICONS.md](ICONS.md) |
| **Motion** | Reduced motion honoured. Anything moving by itself for more than 5 seconds can be paused. No more than three flashes a second. | [MOTION.md](MOTION.md) |
| **Components and forms** | Native elements first. Keyboard behaviour per pattern. Visible labels. Errors beside fields and in a summary. Status messages announced. No disappearing-only information. | [COMPONENTS.md](COMPONENTS.md) |
| **Data** | A text alternative and a table for every chart. Never colour alone. Uncertainty and gaps labelled. | [DATA.md](DATA.md) |
| **The page** | A unique title, a logical heading order, the page language (`lang`), a skip link, and links that make sense out of context | W3C [Easy Checks](https://www.w3.org/WAI/test-evaluate/easy-checks/) |

## Four layers of testing

**1. Automated: an agent runs these on every build**

- **axe-core** (MPL-2.0) finds “on average 57% of WCAG issues automatically”. Load it in the page and call `axe.run()`, or use `@axe-core/playwright` in tests ([axe-core](https://github.com/dequelabs/axe-core)).
- **Lighthouse's accessibility score** is “a weighted average of all accessibility audits”. Each audit passes or fails with no partial credit, and manual audits aren't scored ([scoring](https://developer.chrome.com/docs/lighthouse/accessibility/scoring)).
- **[Pa11y](https://pa11y.org/)** runs the same kind of checks from the command line and in continuous integration.

What we saw when we ran axe-core in Chrome on the [component state sheet](COMPONENTS.md#worked-example-a-state-sheet-and-automated-checks):

```js
const results = await axe.run(document, {
  runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }
});
// results.violations: [] in light and dark, with 22 rules passed
```

On a copy with two planted mistakes, axe caught the low-contrast text but not the field labelled only by its placeholder. Automated checks find a lot, quickly, and miss a lot.

**2. Emulated: an agent can run these too**

Chrome DevTools can emulate a lot of the settings people actually use ([emulate CSS features](https://developer.chrome.com/docs/devtools/rendering/emulate-css), [vision deficiencies](https://developer.chrome.com/docs/devtools/rendering/apply-effects)):

- light and dark colour schemes;
- forced colours, the Windows high-contrast modes;
- more or less contrast;
- reduced motion and reduced transparency;
- print;
- several colour-vision deficiencies.

Two media queries let the kit respond to these settings, and both have been in every current browser since 2022:

- [`forced-colors`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors);
- [`prefers-contrast`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast).

Render the pages in each setting and look at the results.

**3. Manual: a person, guided by the checklist**

- **Keyboard only:** Tab through the whole task. Is the order logical? Is focus always visible? Does any element trap focus? Does Escape close things?
- **Zoom:** at 200%, and at 400% on a 1280 px window. Does everything reflow?
- **Screen readers:** at least one per platform you support. In WebAIM's 2024 survey, the main desktop screen readers were JAWS (40.5%), NVDA (37.7%, free) and VoiceOver (9.7%), which is also used on iPhones and iPads ([survey](https://webaim.org/projects/screenreadersurvey10/)). Use TalkBack on Android.

**4. People**

Test with disabled people who use these tools every day. No checklist replaces watching someone complete a real task.

For a full evaluation, follow **WCAG-EM 2** (July 2026, which now covers apps): define the scope, explore the product, select a representative sample, evaluate it, and report the findings ([WCAG-EM](https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/)). For a quick review, the W3C's [Easy Checks](https://www.w3.org/WAI/test-evaluate/easy-checks/) cover page titles, headings, contrast, skip links, visible focus, page language, zoom, captions, labels and required fields.

## Record what was checked

Keep a record beside each surface, for example `accessibility/<surface>.md`, and update it whenever the surface changes:

```markdown
# <Surface> accessibility record

- **Surface and version:** <page or app, release>
- **Standard:** WCAG 2.2 AA
- **Date and who checked:** <date>, <person or agent>

| Check | Result | Notes |
| --- | --- | --- |
| Automated (axe-core, WCAG 2.2 A/AA) | 0 violations | <rules passed, items to review> |
| Emulated: forced colours, more contrast, reduced motion, dark | Pass / issues | |
| Keyboard path for <task> | Pass / issues | <order, traps, focus> |
| Zoom 200% and reflow at 320px | Pass / issues | |
| Screen readers: <name + browser> | Pass / issues | |

## Open issues

| Issue | WCAG criterion | Severity | Owner | Status |
| --- | --- | --- | --- | --- |
```

The record says what was checked, how and by whom. It also says what wasn't checked. That's the honest part of an accessibility statement.

## An agent's part

An agent can run the automated and emulated layers on every change, render state sheets and contact sheets for a person to review, and keep the records. It must never mark a keyboard, screen reader or user check as done itself.

This starter's `npm run review` does the first part. For each page, it takes screenshots in light and dark at phone and desktop widths, with forced colours, more contrast, reduced motion, reflow at 320px and the text-spacing override. It runs axe-core in both themes, tabs through the page and records each stop's focus indicator, and flags small targets. It writes a contact sheet and a record in the format above, with the keyboard, zoom and screen-reader rows left as “Not checked” for a person.

**Prompt for a coding assistant**

```text
Using ACCESSIBILITY.md, check <surface>. Run axe-core against the WCAG 2.2 A and AA rules in
light and dark. Render the page with forced colours, more contrast, reduced motion and at 320px
wide, and look for anything broken. Write the results into accessibility/<surface>.md using the
template, list the keyboard path a person should test, and open an issue for each violation.
Mark the manual and screen reader rows as "not yet checked".
```

## What the kit provides

- **Contrast pairs checked at build time.** This starter's `npm run check` tests text, links, labels and focus in both themes, which deals with the web's most common failure at its source.
- **Focus, target-size and reduced-motion tokens,** which every component inherits.
- **Forced-colours support:** when forced colours are on, fills disappear, so give controls a real border.

```css
@media (forced-colors: active) {
  .btn, .field { border: 1px solid ButtonText; }
}
@media (prefers-contrast: more) {
  :root { --color-border: var(--color-text); }
}
```

## Learn from these

- **Standards and methods:** the W3C's [WCAG 2.2 changes](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/), [WCAG-EM](https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/), [Easy Checks](https://www.w3.org/WAI/test-evaluate/easy-checks/) and [accessibility statements](https://www.w3.org/WAI/planning/statements/).
- **Data:** WebAIM's [Million](https://webaim.org/projects/million/) and [screen reader survey](https://webaim.org/projects/screenreadersurvey10/).
- **Tools:** [axe-core](https://github.com/dequelabs/axe-core), [Lighthouse scoring](https://developer.chrome.com/docs/lighthouse/accessibility/scoring) and [Pa11y](https://pa11y.org/).
- **Law:** the [European Accessibility Act](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en).
