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

**Worked example.** The primary action is the role `color.action`. In a project's kit its value starts on the sketchbook's Colour palette page (the primary colour), lands in `palette.primary` through `npm run build`, and reaches the example page's “See the checklist” button through `var(--color-action)`. [`docs/kit/report.md`](docs/kit/report.md) shows the trail.

## 3. One working pattern

| Pattern and job | Roles it uses | States to inspect | Page and review result |
| --- | --- | --- | --- |
| […] | […] | […] | […] |

Start with the most common task on your page. Include the real label and show the pattern in position. Record how it works with a keyboard, on a narrow screen, and on each supported background.

## Work from a conversation to a brand decision

Use this workshop when the team has a page to build and the words or visual choices are still taking shape. Work across the rows with the same person and the same task. If you work alone, use a recent customer conversation and return to that person to check your interpretation.

| Sketchbook page | What to do | What to put in the book |
| --- | --- | --- |
| Direction | Recall one thing you did for someone this week. Imagine what could change in their life if that work succeeded over several years. Then ask why that change matters to you. | Three short entries. Our work today […] · The future we want […] · The reason we care […] |
| Audience and positioning | Describe the moment a person had to choose. What were they trying to do? What else could they have chosen? Which difference could they observe for themselves? | A sentence you can say aloud, plus the observation that supports it. Flag anything you still need to ask the customer. |
| Voice and on-ramps | Write the first invitation that person would see. Now write the message they receive if the thing they came for is unavailable. Read both aloud. | The two lines, the action each makes possible, and one rule that helps another writer sound like you. |
| Visual identity | Set that invitation in your chosen type. Try the primary colour on the masthead and a separate role for the action. Place the mark first at its normal size, then in the smallest space it will occupy. | A labelled specimen. Mark the reading order, the text and background pair, and the asset to use in the smaller space. |
| Applications | Take the invitation from one medium into another that your audience actually uses. Try a phone screen and a printed card, for example. | Both proofs and a caption naming what carried across and what changed to keep the invitation usable. |

**Worked example.** At a neighbourhood repair table, a visitor wants to leave able to mend the next lamp themselves. Paying someone to fix this lamp would solve a different problem. A draft invitation reads “Bring a lamp. Learn one repair.” The booking link reads “Find a Saturday session.” The printed card uses the same invitation and a short address in place of the link. Ask a first-time visitor what to bring, what they expect to learn and how they would find a session. Record where their answer surprises you.

**Make one value visible.** Suppose the repair table values teaching. Give a photographer two possible shots of the same repair. In one, the volunteer holds the tool while the visitor watches. In the other, the visitor holds it while the volunteer guides them. Choose the shot that delivers the promise. Turn the reason into a one-sentence brief and try it on the invitation.

**What becomes a token?** Keep the invitation in your content and the master mark in your assets. If the booking page and session page both use the same visual treatment for the main action, give that treatment a shared role. Record the role and its proof in section 2. A new headline or an updated logo can then be reviewed by the person who owns it.

**When a second brand joins.** Start with one named brand and one set of answers. When a child brand has its own audience or promise, put its invitation beside the parent's. Label what they share, what changes and where both names or marks appear together. A child can inherit a type scale and own its mark. Light and dark appearances can still belong to either brand. Give each exception an owner and prove it on one shared surface.

## Optional sections

Keep a row when you can name a consumer. Delete empty rows. A one-page site may already have everything it needs above.

| Section | When it earns a place | Fill in |
| --- | --- | --- |
| Positioning | A visitor has to choose you over another option | Who is choosing, the alternative they use today, your promise and evidence for it: […] |
| Brand source | A brand book, guidelines or an owner can settle a question | Where each value comes from (document and page), who rules on open questions, where rulings are recorded and which values still await one: […] |
| Mood and craft | A team or an agent needs to know what “good” looks like | An annotated mood board, three to five tensions, the one bold move, signature details and anti-references ([CRAFT.md](CRAFT.md)): […] |
| Voice and writing | Several people write interface or editorial copy | A principle, a before/after line, a vocabulary list and the person who reviews it ([WRITING.md](WRITING.md)): […] |
| Marks and imagery | Someone needs to choose a logo, photo, illustration or icon | Source asset, placement, minimum size, background and text alternative: […] |
| Type and layout | Articles, forms or tables need distinct hierarchy or density | A page specimen, type roles, grid, breakpoint and narrow-screen behaviour: […] |
| Themes and variants | A second appearance, brand or density must work | Supported combination, default, override owner and specimen: […] |
| Components and patterns | A second screen uses the same interaction | Purpose, covered states, semantic roles, accessibility behaviour and working example ([COMPONENTS.md](COMPONENTS.md)): […] |
| Motion and data display | Animation or chart encoding carries meaning | Reduced-motion treatment, chart labels and a non-colour cue ([MOTION.md](MOTION.md), [DATA.md](DATA.md)): […] |
| Channels and deliverables | The same identity appears in email, slides, print or an app | Recipient, format, font or colour constraints and proof in that medium ([CHANNELS.md](CHANNELS.md)): […] |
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
