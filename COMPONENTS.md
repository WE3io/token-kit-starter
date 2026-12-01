# Components built from the system

Radios, selects, text fields, toasts, dialogs and tabs are assembled from everything else in this kit: colour roles, text styles, spacing, shapes, focus rings, icons and motion. This sheet doesn't ship a component library. It's the brief for building one, by people or by an agent, once a project's foundations are set:

- the rules that don't change from brand to brand;
- a contract each component must meet;
- a loop for generating components and checking them.

The state sheet and the automated checks were built and run in Chrome on 29 November 2026. Browser support comes from the web-features dataset that feeds MDN's Baseline labels.

## Where components sit

Components are the top tier: **palette → roles → components**. A component token refers to a role, never to a palette value, so a theme or brand change reaches every component through its roles. In a kit we built, the validator failed any component token that pointed straight at the palette.

| A component takes… | From |
| --- | --- |
| Colours for each state | [COLOUR.md](COLOUR.md), through the role tokens |
| Its label and text styles | [TYPOGRAPHY.md](TYPOGRAPHY.md) |
| Padding, gaps and target sizes | [LAYOUT.md](LAYOUT.md) |
| Radius, border, elevation and focus ring | [GRAPHICS.md](GRAPHICS.md) |
| Its icons | [ICONS.md](ICONS.md) |
| How it opens, closes and moves | [MOTION.md](MOTION.md) |
| Its checks | [ACCESSIBILITY.md](ACCESSIBILITY.md) |

A component joins the kit when it recurs. A one-off can be composed from roles on the page.

## Native first

The WAI-ARIA Authoring Practices Guide opens with a warning: “No ARIA is better than Bad ARIA.” “A role is a promise”: it doesn't add any keyboard behaviour, so whoever writes the role must build the behaviour too ([read me first](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/)). Native HTML elements keep that promise for you.

| Need | Native element | Support |
| --- | --- | --- |
| One choice from a few | Radios | Everywhere |
| One choice from many | `<select>`. A customizable select (`appearance: base-select`) styles the whole menu. | The select works everywhere. The customizable version is in Chrome and Safari only, so treat it as an enhancement. |
| Suggestions while typing | `<input>` with `<datalist>`, or the combobox pattern | `<datalist>` isn't in every browser yet |
| A modal dialog | `<dialog>` with `showModal()`, and `inert` for the page behind | In every current browser since 2022 and 2023 |
| Menus, tooltips and popovers | The `popover` attribute | In every current browser since January 2025 |
| Opening a dialog or popover without script | Invoker commands (`commandfor` and `command`) | In every current browser since December 2025 |
| An accordion where one section opens at a time | `<details name="…">` | In every current browser since September 2024 |
| Showing errors only after someone has interacted | `:user-invalid` | In every current browser since November 2023 |
| A text area that grows with its content | `field-sizing: content` | In every current browser since June 2026 |

**When native isn't enough,** use a headless library that supplies the behaviour and leave the look to the kit:

- [React Aria](https://react-spectrum.adobe.com/react-aria/);
- [Radix Primitives](https://www.radix-ui.com/primitives), [Base UI](https://base-ui.com/) and [Headless UI](https://headlessui.com/);
- [Ariakit](https://ariakit.org/).

[Open UI](https://open-ui.org/components/customizableselect/) documents the research behind new native controls such as the customizable select.

## One state model

Every interactive component uses the same states, and each state maps to tokens:

| State | Shows | Notes |
| --- | --- | --- |
| Resting | The default look | |
| Hover | A stronger border or a lighter fill | Pointer devices only, so never the only signal |
| Focus | The focus ring from [GRAPHICS.md](GRAPHICS.md), using `:focus-visible` | Never removed |
| Pressed | A darker fill | |
| Selected or checked | A mark plus a colour change | A switch's “label … does not change when its state changes” |
| Disabled | Reduced emphasis and a `not-allowed` cursor | Disabled controls can't be focused, so say why the control is unavailable nearby |
| Read-only | Readable and focusable, but not editable | Not the same as disabled |
| Invalid | An error border plus a message | Colour plus words, never colour alone |
| Loading | A loader in place of the content or label | See the wait-time rules in [GRAPHICS.md](GRAPHICS.md) |

**Derive hover and pressed from the role.** Use a fixed lightness step, such as a little lighter for hover and a little darker for pressed, so every component's states agree. A kit we built used +0.04 and −0.06 in OKLCH lightness.

**Show every state at once for review.** Write each state as `:is(:hover, .is-hover)`, so a single sheet can display hover, focus and the rest without anyone interacting. We used this for the [worked example](#worked-example-a-state-sheet-and-automated-checks).

## Patterns and their contracts

From the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/):

| Pattern | Use it for | Keyboard |
| --- | --- | --- |
| [Radio group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) | One choice from a few | Tab enters at the checked radio. Arrow keys move and check, wrapping from last to first. |
| [Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) | An on/off setting that applies at once | Space toggles |
| [Listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) | Choosing from a visible list | Arrow keys move. Type-ahead is recommended, and Home and End are “strongly recommended” for lists longer than five. |
| [Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) | Choosing or typing, with suggestions | Down Arrow opens the popup, Enter accepts, and Escape “dismisses the popup” |
| [Menu button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) | **Actions**, not choices | Enter or Space opens the menu. It “does not have a value so is not suitable for conveying the user's choice.” |
| [Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) | Switching panels in place | Arrow keys move between tabs. “It is recommended that tabs activate automatically” when panels load without delay. |
| [Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | A task that needs an answer | Focus moves inside and Tab cycles within it. Escape closes it, and focus returns to the button that opened it. |
| [Alert](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) | An important, time-sensitive message | No focus change. The guide adds: “avoid designing alerts that disappear automatically”. |

**The rule that settles most dropdown arguments:** menus are for actions, and selects, listboxes and comboboxes are for choices.

## Forms

- **Labels stay visible** above their fields, with hint text under the label. A placeholder is never the label: it disappears as soon as someone types.
- **Radios** go to the left of their labels. Place them side by side only when “the question only has two options” and both are short. “Do not pre-select radio options”, and offer “None of the above” or “I do not know” when those are real answers ([GOV.UK radios](https://design-system.service.gov.uk/components/radios/)).
- **A select is a last resort.** GOV.UK: “The select component should only be used as a last resort in public-facing services”. Ask questions that need fewer options ([GOV.UK select](https://design-system.service.gov.uk/components/select/)).
- **Errors appear in two places.** Show the message next to the field, and also in an error summary at the top. Use the summary “even if there's only one” error, head it “There is a problem”, link each item to its field and move focus to it. “Do not clear any form fields”, and write specific messages, not “An error occurred” or “This field is required” ([error message](https://design-system.service.gov.uk/components/error-message/), [error summary](https://design-system.service.gov.uk/components/error-summary/)).
- **When to validate is a real disagreement:**
  - GOV.UK: “Do not validate when the user moves away from a field”. Wait for submit ([validation](https://design-system.service.gov.uk/patterns/validation/)).
  - Luke Wroblewski's study found that validating *after* a field is finished worked best, with “a 22% increase in success rates”. Validating while people typed did worse ([Inline Validation in Web Forms](https://alistapart.com/article/inline-validation-in-web-forms/)).
  - Nielsen Norman Group advises waiting “until the user has finished with the field” ([errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/)).
  - Never validate while someone is typing. Validate on submit for long or public forms, after each field for short or tricky ones, and always on the server as well.
- **Other error rules from NN/g:** use colour plus an icon, never tooltips, and offer extra help after repeated errors.
- **WCAG 2.2 adds two form rules:** don't make people re-enter information they've already given (3.3.7, level A), and don't make them solve puzzles or remember passwords to log in (3.3.8, AA).

## Feedback: inline, banner, toast or dialog

| Component | Use it for | Rules |
| --- | --- | --- |
| **Inline message** | Feedback about one thing, beside that thing | It stays until resolved. Carbon puts form-level messages “at the bottom of forms, just above the submission and cancel buttons” ([Carbon notifications](https://carbondesignsystem.com/components/notification/usage/)). |
| **Banner** | Something about the whole page | “Use notification banners sparingly”, and never for validation errors ([GOV.UK](https://design-system.service.gov.uk/components/notification-banner/)) |
| **Toast** | A short confirmation after an action: “Walk saved” | Two lines at most, and easy to dismiss. Announce it with `role="status"`. Don't put the only route to an action in it, and keep it free of buttons where you can ([A toast to an accessible toast](https://www.scottohara.me/blog/2019/07/08/a-toast-to-a11y-toasts.html)). If it disappears by itself (Carbon allows five seconds), the same information must be reachable another way ([WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)). |
| **Alert** | Something important and time-sensitive | `role="alert"` interrupts. Using it for anything less is a failure of [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). |
| **Dialog** | Something the person must answer before continuing | It takes focus, so it isn't a status message |

An “Undo” belongs on the page as well as in a toast, because screen readers announce the toast's text but not that it holds a button.

## The component contract

Write one contract for each component before it's built. It's the brief a person or an agent builds from and the list everything is checked against.

```markdown
## <Component name>

- **Job:** what it's for, and when to use something else instead.
- **Built on:** a native element, or a WAI-ARIA pattern (with its link), or a headless library.
- **Anatomy:** each part, and the role tokens it uses (fill, border, text, icon, focus).
- **States:** resting, hover, focus, pressed, selected, disabled, read-only, invalid, loading, and what changes in each.
- **Sizes and density:** comfortable and compact, with a target of at least 24px.
- **Keyboard:** each key, and what it does.
- **Screen reader:** role, accessible name, description, and what is announced when.
- **Motion:** enter and exit tokens, and the reduced-motion version.
- **Content:** label wording, maximum length, and the error messages.
- **Checks:** no automated violations; a keyboard path; contrast in both themes;
  200% zoom; reduced motion; a screen reader pass.
```

## Contract: language switcher

A filled contract, for when people can read the same pages in more than one language. When the About page lists two or more languages, `npm run kit:book` adds the `languages` scenario, with the switcher's tokens. The sketchbook uses this switcher in its header.

- **Job:** to take the reader to the same page in another language. GOV.UK: “Do not use this component unless you can provide all the same key information on a page in another language” ([Language navigation](https://design-system.service.gov.uk/components/language-navigation/), a component in trial). It isn't for choosing a country, a currency or a reading level.
- **Built on:** native elements, with no ARIA widget. It's a `<nav aria-label="Language">` holding a list. Every other language is a link, and the current one is plain text. When the list is too long for the header, put it behind a [disclosure button](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/). Don't use a menu, because menus are for actions.
- **Anatomy:**
  - **the list:** `languageSwitch.gap` between items and `languageSwitch.type` for the text;
  - **each link:** `languageSwitch.link`, underlined, with the kit's focus ring;
  - **the current language:** `languageSwitch.current`, as plain text rather than a link;
  - **an optional separator:** `languageSwitch.separator`;
  - **each target:** at least `languageSwitch.minTarget`.
- **States:** resting, hover, focus and current. There's no disabled state. If a page doesn't exist in a language, leave that language out, or link to the nearest page in it and say so.
- **Sizes and density:** the same in comfortable and compact. Targets are at least 24px (WCAG 2.5.8). At 320px the list wraps rather than scrolling.
- **Keyboard:** Tab reaches each link, and Enter follows it. The current language isn't a tab stop.
- **Screen reader:**
  - The landmark is named “Language”.
  - The current language has `aria-current="true"`.
  - Each name carries its own `lang`, such as `lang="pt"` on “Português”, so a screen reader pronounces it in that language ([WCAG 3.1.2 Language of Parts](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html)).
  - Each link has `rel="alternate"` and `hreflang`. The HTML standard calls `hreflang` “purely advisory” ([links](https://html.spec.whatwg.org/multipage/links.html)).
- **Motion:** none.
- **Content:**
  - **Name each language in itself.** GOV.UK: “Use the native name of each language, such as Cymraeg for Welsh.” Start with a capital, as in a list of names: “Português”, not “português”.
  - **No flags.** The W3C: “Don't use flags to indicate languages! Flags represent countries, not languages” ([Indicating the language of a link destination](https://www.w3.org/International/questions/qa-link-lang)).
  - **Short codes** such as “PT” are only for tight spaces, and need the full name as visually hidden text.
- **Behaviour:**
  - **Stay on the same page.** Switching takes the reader to the same page in the other language. GOV.UK notes that “some users often switch languages throughout their journey as a way to check their understanding of a page”.
  - **Keep what was typed.** GOV.UK: “Make sure the user does not lose any data they’ve entered when they navigate to another language.”
  - **Remember the choice.** The W3C says to give readers “the opportunity to remember that choice and serve up subsequent pages in that language, overriding their browser settings” ([Guiding users to translated pages](https://www.w3.org/International/questions/qa-site-conneg)).
  - **Keep it in one place.** GOV.UK: “Use the same placement throughout your service in all languages.” For a whole site, that's the header. For a few translated pages, it goes after the `h1`.
- **The page around it:**
  - `<html lang>` matches the page's language ([WCAG 3.1.1 Language of Page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)).
  - A `<link rel="alternate" hreflang>` in the head lists every version for search engines ([Google's guide](https://developers.google.com/search/docs/specialty/international/localized-versions)).
  - The kit's `locale.default` and `locale.supported` hold the tags.
  - A language that reads right to left needs `dir="rtl"`, and the layout must be checked in it.
- **Checks:**
  - no automated violations, and a keyboard path;
  - every name has the right `lang`;
  - contrast in both themes;
  - the list wraps at 320px and at 200% zoom;
  - switching in the middle of a form keeps what was typed;
  - the longest name fits, such as “Português (Brasil)”.

## Generate components with an agent

1. **Set the foundations first.** Colour roles, text styles, spacing, shapes, focus and motion must be approved before any component is built.
2. **List the components that recur** in real screens. A scan of an existing site's hard-coded values helps (see [FIELD-GUIDE.md](FIELD-GUIDE.md)).
3. **Write or fill a contract** for each one.
4. **Generate the component** from its contract and the tokens, using a native element or a headless library.
5. **Render a state sheet** of every state in both themes.
6. **Run the checks.** Automated rules first (see [ACCESSIBILITY.md](ACCESSIBILITY.md)), then a keyboard path, zoom and reduced motion, then a person with a screen reader.
7. **A person approves it,** and it joins the kit.

**Prompt for a coding assistant**

```text
Read COMPONENTS.md, ACCESSIBILITY.md and our token files. For <component>, write its contract
first, using a native element wherever one exists. Build it using only role tokens, with no
palette values or raw numbers. Render a state sheet showing resting, hover, focus, pressed,
selected, disabled, invalid and loading, in light and dark, then run the automated checks and
list the keyboard path. Report anything the contract asks for that you couldn't meet. Don't
add it to the kit until I've approved the state sheet.
```

## Worked example: a state sheet and automated checks

We built a text field in five states (resting, hover, focus, invalid and disabled) beside radios, a native select, checkboxes, a toast and an error summary, all from the starter's roles, in both themes. Component tokens point only at roles:

```css
:root {
  --field-bg: var(--color-surface);
  --field-border: var(--color-border);
  --field-border-hover: var(--color-text);
  --field-border-invalid: var(--color-error);
  accent-color: var(--color-action);
}
.field { background: var(--field-bg); border: 2px solid var(--field-border); border-radius: var(--radius-field); }
.field:is(:hover, .is-hover) { border-color: var(--field-border-hover); }
.field:is(:focus-visible, .is-focus) { outline: var(--focus-width) solid var(--color-focus); outline-offset: 2px; }
.field[aria-invalid="true"] { border-color: var(--field-border-invalid); }
```

```html
<label for="walk">Walk name</label>
<p class="error" id="walk-error">Enter a name for the walk</p>
<input id="walk" class="field" aria-invalid="true" aria-describedby="walk-error">

<div role="status" class="toast">Walk saved. You can find it under My walks.</div>
```

We ran axe-core in Chrome against the WCAG 2.2 A and AA rules. Both themes had **no violations, with 22 rules passed**. On a copy with two planted mistakes, axe caught the low-contrast text (“serious”). It did *not* flag a field labelled only by its placeholder, because the placeholder gives it an accessible name. That's why automated checks come first, not last.

## Learn from these

- **Patterns:** the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/).
- **Forms:** the [GOV.UK Design System](https://design-system.service.gov.uk/) and its [validation pattern](https://design-system.service.gov.uk/patterns/validation/); NN/g's [errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/); Luke Wroblewski's [inline validation study](https://alistapart.com/article/inline-validation-in-web-forms/).
- **Feedback:** [Carbon notifications](https://carbondesignsystem.com/components/notification/usage/); Scott O'Hara's [accessible toasts](https://www.scottohara.me/blog/2019/07/08/a-toast-to-a11y-toasts.html); WCAG [4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) and [2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html).
- **Languages:** GOV.UK's [Language navigation](https://design-system.service.gov.uk/components/language-navigation/); the W3C's [Internationalization articles](https://www.w3.org/International/articlelist), including [Text size in translation](https://www.w3.org/International/articles/article-text-size).
- **Behaviour libraries and native research:** [React Aria](https://react-spectrum.adobe.com/react-aria/), [Radix Primitives](https://www.radix-ui.com/primitives), [Base UI](https://base-ui.com/), [Ariakit](https://ariakit.org/) and [Open UI](https://open-ui.org/).

## In the token files

- **Component tokens** for each part and state (`field.border.hover`, `toast.background`), pointing only at roles. A build check fails any that point at the palette.
- **Sizes and density:** control heights, insets and targets for comfortable and compact.
- **Composite types:** DTCG's `border`, `shadow` and `typography` types fit component parts well.
- **Contracts** live beside the components, as documents, not tokens.
- **Languages:** `locale.default` and `locale.supported` come from the About page. With two or more, the kit adds the switcher's tokens, such as `languageSwitch.link` and `languageSwitch.current`.
