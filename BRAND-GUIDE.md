# Brand guide worksheet

Start with one page and one person who will build or review it. Fill in sections 1–3 together. Keep the remaining sections that answer a question your project actually has. Link to the editable source or the live example wherever you can.

## 1. Purpose and audience

- Project and audience: […]
- A task visitors should be able to complete: […]
- What should the experience feel like? Name one decision that would make that visible: […]

**Worked example.** Field Notes helps a walker use a checklist outdoors. Large headings and short, high-contrast instructions make the list easy to scan on a phone.

## 2. Foundations and roles

| Decision | Your choice | Where to edit it | Where to see it |
| --- | --- | --- | --- |
| Page and reading text | […] | […] | […] |
| Inline link on the page | […] | […] | […] |
| Primary action fill and its label | […] | […] | […] |
| Keyboard focus | […] | […] | […] |
| Heading and body type, including fallback | […] | […] | […] |
| Spacing inside a control and between sections | […] | […] | […] |

**Worked example.** The light theme assigns pine to the primary action. The role is `color.action`, its source is [light.tokens.json](tokens/light.tokens.json), and the “See the checklist” link uses it on the [example page](example/index.html). A text link can share that value today and take its own colour later.

## 3. One working pattern

| Pattern and job | Roles it uses | States to inspect | Page and review result |
| --- | --- | --- | --- |
| […] | […] | […] | […] |

Start with the most common task on your page. Include the real label and show the pattern in position. Record how it works with a keyboard, on a narrow screen, and on each supported background.

## Optional sections

Keep a row when you can name a consumer. Delete empty rows. A one-page site may already have everything it needs above.

| Section | When it earns a place | Fill in |
| --- | --- | --- |
| Positioning | A visitor has to choose you over another option | Who is choosing, the alternative they use today, your promise and evidence for it: […] |
| Brand source | A brand book, guidelines or an owner can settle a question | Where each value comes from (document and page), who rules on open questions, where rulings are recorded and which values still await one: […] |
| Voice and writing | Several people write interface or editorial copy | A principle, a before/after line and the person who reviews it: […] |
| Marks and imagery | Someone needs to choose a logo, photo, illustration or icon | Source asset, placement, minimum size, background, rights and text alternative: […] |
| Type and layout | Articles, forms or tables need distinct hierarchy or density | A page specimen, type roles, grid, breakpoint and narrow-screen behaviour: […] |
| Themes and variants | A second appearance, brand or density must work | Supported combination, default, override owner and specimen: […] |
| Components and patterns | A second screen uses the same interaction | Purpose, covered states, semantic roles, accessibility behaviour and working example: […] |
| Motion and data display | Animation or chart encoding carries meaning | Reduced-motion treatment, chart labels and a non-colour cue: […] |
| Channels and deliverables | The same identity appears in email, slides, print or an app | Recipient, format, font or colour constraints and proof in that medium: […] |
| Ownership and releases | Other people or projects depend on the kit | Authoring source, generated output, reviewer, version and adoption steps: […] |

## When a section is still taking shape

Keep a short entry for a question someone is actively working on. A blank section becomes easier to fill when the next contributor can see what evidence exists and what would settle the decision.

| Topic and status | Starting material | Open question | What would settle it? |
| --- | --- | --- | --- |
| Typography · working | Field Notes uses a system font for checklist text | Can a walker read the longest instruction comfortably on a small phone? | Review the real checklist at its intended size on a phone and record the chosen size and line spacing. |
| […] | […] | […] | […] |

Useful status labels are **to define**, **visual study**, **working guidance** and **established**. A colour study can guide exploration. An established role can be used in a release. For several brands, link to the shared decision and record which product or channel needs a different answer.

## Sources behind the worksheet

- IBM Design Language shows how typography, grid and imagery can be documented as distinct subjects. Use its navigation to spot a missing subject when your team starts asking about it. [IBM Design Language](https://www.ibm.com/design/language/)
- Carbon documents how a role keeps its meaning while its value changes across themes. Use that distinction when filling out the role table. [Carbon themes](https://carbondesignsystem.com/elements/themes/overview/)
- Airbnb Design’s account of building its visual language describes auditing screens and bringing reusable components together. Use one real pattern as the unit of documentation. [Building a Visual Language, Karri Saarinen](https://medium.com/airbnb-design/building-a-visual-language-behind-the-scenes-of-our-airbnb-design-system-224748775e4e)
