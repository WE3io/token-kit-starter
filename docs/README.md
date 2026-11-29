# Editing a brand book

Open `index.html` to use the book offline. Choose a chapter and a page. The first paragraph explains the decision and why it matters. The pencil note suggests a first action. Save whatever you have. Your own words, swatches, type or art occupy the page; the editor keeps the instructions available for the next pass.

**Try the distinction between mission and vision.** A fictional neighbourhood repair café might write “We run Saturday workshops where neighbours learn to fix household objects” as its mission. Its vision might be “Everyone on our street can find the help they need to repair something they love.” The first statement can be checked against this week’s calendar. The second helps someone choose what to work toward. These are examples, so the clone opens with both pages empty.

## Move your work into a clone

- Edits stay in this browser on this site. **Download book** saves the current books as `content.js`. Put that file beside `index.html` in your clone and commit it when you are ready to share its contents. A later edit in the browser is local until you export it again.
- Give a colour a role and a hex value on its own line, such as `Primary link #215A48`. Each valid line draws a swatch. Other notes remain readable.
- A font family previews with the fonts available in the browser. Attach a WOFF2 file to see a specific face. Attach a PNG, JPEG or WebP image for artwork or page specimens. The export includes those attachments. A clone can also reference its own mark as `image: 'assets/logo.svg'`. Use assets you have permission to distribute.
- A filled page means someone has contributed. Record review or approval in its notes if your process needs that distinction. Swatches document brand choices; mapping them into the website’s theme tokens is a separate implementation decision.

## One brand or a family

The clone starts with one stable book ID, `main`. Change its display name in `content.js`. The single-book interface needs no brand switcher. To add a second brand, add a book with its own ID. The switcher appears automatically. Keep IDs stable across edits. Themes belong to the project’s token kit and can vary within either brand.

In this example both books draw on the same palette page. Each owns its mission. Editing an inherited page in a book creates a local override. To resume inheritance, remove its entry (including any explicit `null`) from that book’s exported `pages` object and open the revised seed in a fresh browser profile.

```js
window.sketchbookContent = {
  version: 2,
  shared: { colour: { notes: 'Primary link #215A48' } },
  brands: [
    { id: 'main', name: 'Studio', useShared: ['colour'], pages: {} },
    { id: 'workshop', name: 'Workshop', useShared: ['colour'], pages: {} }
  ]
};
```

Only named shared pages are inherited. A missing page shows its instructions. For the topic IDs, chapter order and editable prompts, see [manual.js](manual.js). Books exported from the first six-panel edition can still supply starting content.

## Instruction sources

The editorial prompts are original to this starter. The direction chapter draws on Map & Fire’s distinction between purpose, mission, vision and values. The position chapter uses StoryBrand’s customer perspective to frame a need and a first action. [Map & Fire on brand foundations](https://mapandfire.com/blog/how-to-make-sense-and-use-of-your-brands-core-purpose-vision-mission-and-values/) · [StoryBrand on messaging](https://storybrand.com/storybrand-your-business-field-guide/).
