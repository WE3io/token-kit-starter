# Try an existing kit on a small website

Use the two example pages as a test surface for a kit you already maintain. Supply two **resolved** DTCG JSON exports and map ten website roles to your names, plus any of nine optional ones. The preview uses the selected values on a page and its style guide. You can run it locally with private inputs.

1. From the starter checkout, install Node.js 22 or newer and run `npm ci`.
2. Export a light and dark combination from your own build. Hold brand, density and medium constant. For a single-theme project, pass the same export twice. To compare densities, repeat the exercise with a second pair.
3. Copy [role-map.example.json](role-map.example.json) to a local file. Keep the keys on the left. Replace the paths on the right with dot-separated paths to your exported tokens. For a group root, include the final `.$root`. For example, `"color.link": "text.link"` selects the token under `text` → `link`. Each file must expose the same paths.
4. Run the command below with paths to your files. Open the printed local HTML path, follow **Style guide**, and try **Dark theme** on each page. Every run gets its own output folder.

```sh
npm run preview:kit -- /path/to/light.json /path/to/dark.json /path/to/my-map.json
```

The default output parent is the Git-ignored `local-preview/` directory. An optional fourth path selects another output parent. Generated HTML and CSS contain the selected design values. Keep private previews and mappings in a private directory.

## What to map

| Website job | Input type | What to check |
| --- | --- | --- |
| Page and body text | Two colours | Read a whole paragraph on each ground. |
| Link, primary fill and its label | Three colours | The header link sits on the page. The primary label sits on a fill. Check each pair on its own background. |
| Keyboard focus | Colour | Tab onto the switch and links. Inspect the outline against its surroundings. |
| Inset and section gap | Two dimensions | Inspect the page padding and section spacing on a phone-sized viewport. |
| Body and display font families | Two font families | Check the fallback stack. To review a custom font, load your own licensed font locally. |
| Optional: surfaces, border, muted text and status | Up to nine colours: `color.surface`, `color.surfaceRaised`, `color.surfaceSunken`, `color.border`, `color.textMuted`, `color.error`, `color.warning`, `color.success`, `color.info` | Add a key to your map only for roles your kit has. Each one you leave out falls back to a core role. The style guide shows a card, a field, a sunken well and four status notes. |

The preview reads `color`, `dimension` and `fontFamily` leaves with literal `$value` data and explicit or inherited `$type`. Resolve aliases, theme modifiers and file composition with the kit's own build before import. The mapping deliberately selects a small slice of the released kit. Charts, motion, other media and specialist components each need their own specimen if you depend on them.

## Record the result

| Release and combination | Pages and widths inspected | Pair or state that failed | Source decision or follow-up |
| --- | --- | --- | --- |
| […] | […] | […] | […] |

Check computed values on the actual elements. A successful export establishes that the files were readable. Legibility, appropriate density and a visible keyboard focus ring need separate checks on the rendered pages.
