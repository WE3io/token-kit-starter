# What we learned building a token kit

## Start from a real screen

Take a screenshot of one page that already feels right. Inventory the values that recur and identify the job each does. Two identical colours can mean different things. A selected tab and a warning may coincide in today's palette but need to change independently tomorrow.

Trace one choice from its source to something a visitor sees. In this starter the trace is **pine → action → primary link background**. The label has its own **on-action** role so it can stay legible when the background changes. The guide and example use the same link recipe.

## Choose the right home for a decision

| Decision | Where to put it | Example |
| --- | --- | --- |
| A raw material used by several roles | Foundation | A palette entry, a font family, a spacing step |
| A job that has meaning across screens | Semantic role | Text on a page, a focus indicator, a selected item |
| A stable detail specific to a repeated control | Component recipe, with a component token if consumers need to vary it | A compact field's inset or a navigation item's selected fill, referring to existing roles |
| A composition or calculation | Layout or application code | A grid's column count at one breakpoint or the width of a progress bar |
| Artwork or a font file | Asset library with provenance and usage terms | A wordmark SVG, an icon family, a licensed font. A font-family token still needs a loaded or installed font. |

Bring a wireframe in for its content, structure and behaviour. Render it with existing components and roles first. Create a new variant after identifying a recurring need. This keeps a pasted prototype from becoming a second styling system.

## Separate brand, theme and state

A brand expresses identity. A theme adapts that identity to a context such as light or dark. A state communicates something about a control. Give each a clear owner.

- Keep a role name stable across themes. Inspect the action and label together on their actual background. A palette that works on light surfaces may need a different action colour on dark surfaces.
- Review hover, selection, focus, disabled, read-only and error states in context. A visitor must be able to see keyboard focus on an already-selected item. Give errors text or another cue in addition to colour.
- Keep chart or evidence scales separate from status and action roles. An attractive midpoint on a chart has no inherent meaning as a warning or button.
- For several brands, share decisions with demonstrated reuse. Keep a product-specific control or specialist typography role in the product that needs it. Label experiments and working assets so readers know which values are ready to consume.

## Test against a larger kit

A compact specimen is useful because it forces you to name exactly what the page consumes. Start with a released pair of themes. Map the existing roles into the specimen and inspect the rendered elements. A link on the page needs contrast against the page background. A label inside an action needs contrast against the action fill. The two pairs can require different colours.

When density, brand or channel varies independently, change one at a time. Keep a list of combinations the kit actually ships. Include a second density only if the page uses a density-dependent value. Otherwise two identical screenshots tell you little. Record the scope of each check so someone reviewing a chart or a print layout knows which specimen to open next. [Try an existing kit](EXISTING-KIT.md)

## Adopt and release the kit

1. **Move one complete surface.** Inventory its hard-coded values, migrate the repeated roles and document intentional exceptions. Check the actual page before expanding to the next one.
2. **Use the same output in the guide and the product.** Keep editable aliases in source. Generate CSS for websites and resolved JSON if a receiving tool needs literal values. Test the import in that tool. A static export needs refreshing after source changes.
3. **Check both generation and appearance.** Rebuild from a clean checkout. Fail a check when committed output is stale. Inspect text against its background, visible focus, font fallback, touch targets, narrow layouts and any reduced-motion behaviour on real components. Passing a token check alone cannot tell you what is visible on a busy page.
4. **Release intentionally.** For one site, commit source and generated output together. With several consumers, version the kit, pin each consumer to a release, and record changed roles and migration steps. A rename can break a page even when the replacement colour looks identical.
5. **Keep a short decision record.** Record what changed, where it applies, what evidence was checked and what still needs review. For example, “Light-theme links use plum. Checked against the page and button label. The photography overlay still needs review.” Record the outcome with the kit so the next person can act on it.
