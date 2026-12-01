# Editing a brand book

Open `index.html` to use the book offline. Choose a chapter and a page. Each page explains a brand decision, shows a worked example, and gives you an exercise with a way to check your work. The toolkit gives you practical tasks. Its References link opens the source index filtered to that topic. Choose **Make it yours** to add your own words, swatches, type or art. The worked examples stay available as teaching material and only your entries count toward progress.

**Try the distinction between mission and vision.** A fictional neighbourhood repair café might write “We run Saturday workshops where neighbours learn to fix household objects” as its mission. Its vision might be “Everyone on our street can find the help they need to repair something they love.” The first statement can be checked against this week’s calendar. The second helps someone choose what to work toward. These are examples, so the clone opens with both pages empty.

## Reading and making

Open a topic to see its brand-book spread. A blank topic shows a dot-matrix sketch and the decision it asks for. A saved topic shows the owner’s words, artwork or recorded choices. **Discuss … with your LLM** gives a copyable question with the relevant guide and available context. **Try the tools and worked example** opens the existing proof. **Guides and references** draws that topic’s sources from the same catalogue as the index.

**Read brand book** gathers filled topics in chapter order. In the page editor, clear **Include this page in the reading edition** to keep an experiment in the sketchbook. Print the reading edition from the browser. To share your decisions with another person, export the book into your own clone. A link to the public reader opens the recipient’s own book.

## Move your work into a clone

- Edits stay in this browser on this site. **Download book** saves the current books as `content.js`. Put that file beside `index.html` in your clone and commit it when you are ready to share its contents. A later edit in the browser is local until you export it again.
- On the [colour page](https://we3io.github.io/token-kit-starter/#visual/colour), enter any of the three identity colours to see it on a swatch and a sample ticket. Vacant roles stay grayscale. Choose **Pick a colour** to update the 11-step OKLCH scale live, or mix from a hex value or saved swatch. Select a shade or harmony to test regular text, meaningful icons and a button label. The light and dark test backgrounds are editable in the palette dialog. **Save colour** keeps the swatch and moves the destination to the next empty identity role. You can also choose any role to revise it. For additional swatches, include a name and hex value on a separate line in the notes, such as `Primary link #215A48`.
- The [fonts page](https://we3io.github.io/token-kit-starter/#visual/fonts) previews display, body and utility families in a headline, paragraph and time label. A named family previews with the fonts available in the browser. Attach a WOFF2 file to see a specific face. Attach a PNG, JPEG or WebP image for artwork or page specimens. The export includes those attachments. A clone can also reference its own mark as `image: 'assets/logo.svg'`. Use assets you have permission to distribute.
- On the [typography page](https://we3io.github.io/token-kit-starter/#visual/typography), compare two scales using your own headline, paragraph and saved font families. Change the line length or test increased text spacing. **Save type proof** keeps the copy, scale and measure in your book.
- On the [Photography page](https://we3io.github.io/token-kit-starter/#visual/photography), read how one brand principle shapes a workshop shoot, then use **Edit style card** to record your style, audience rationale and shot rules. Try the credited photograph or choose your own, adjust its framing across three crops, and try a palette treatment and a separate headline gradient. **Save photo proof** keeps a web-sized copy, its credit and your settings in the book. Use **Compare photo layers** to audition selective focus, frosted glass, a palette tint, grain and a circle mask on the same crop.
- On the [Motion page](https://we3io.github.io/token-kit-starter/#visual/motion), try a confirmation, a change of step or a completion mark with your own result wording. Compare pace and easing, inspect the frames and try the still version. **Save motion proof** keeps your choices in the book. **Edit motion brief** records the brand principle behind the cue.
- On the [Illustration page](https://we3io.github.io/token-kit-starter/#visual/illustration), compare a spot and a scene made from the same spool. Try an accent on the thread, then attach your own artwork to check it at 144 and 36 px on light and dark paper. Your book keeps the original file, text alternative and style notes.
- On the [Graphic elements page](https://we3io.github.io/token-kit-starter/#visual/graphics), proof a motif as a header band or side margin on a repair ticket. Try a built-in shape in your primary colour, or upload a motif with its original colours. Save the seed, placement, paper and ticket heading with **Save graphic recipe**. Use **Edit motif notes and artwork** for the source file and its usage rules.
- On the [Layout & geometry page](https://we3io.github.io/token-kit-starter/#visual/layout), set a lead story and two supporting details in a responsive 4-, 8- or 12-column frame. Compare equal panels with a wider lead, adjust density, and toggle column guides. Under **Find the space**, choose a term to see its definition and the matching space hatched on the first panel. Choose it again to clear the highlight. **Save layout proof** keeps your copy and choices in the downloaded book. **Edit layout notes** holds the rationale and any existing specimen.
- On the [Icons page](https://we3io.github.io/token-kit-starter/#visual/icons), add up to 12 SVG or raster files, label their actions, and compare them at 16, 24 and 48 px on light and dark grounds. Try original colours, theme ink or a blend from your palette. **Save icon set** includes your files and labels in the downloaded book. Use **Edit family notes** for the source and drawing rules.
- On the Logos & marks page, attach a header logo to compare its appearance on a light and a dark surface. The 16-pixel tab uses the same artwork until you attach a separate favicon. Both logo fields accept SVG, PNG, JPEG or WebP up to 1 MB each and travel with the downloaded book.
- The optional [Product system](https://we3io.github.io/token-kit-starter/#product) includes a component recipe, a form rehearsal that uses its saved action label, a count chart with an exact-value table, a specialist type specimen and an accessibility review record. Each exercise saves separately. Review results start untested. **Edit page notes** keeps earlier wording and attachments alongside the proof.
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

## Adding references

Open **References** at the end of Contents to browse the full index. Each lesson links to its topic in that index. The index is outside the book’s progress count.

Add a source once in [references.js](references.js), under the subject where readers would look for it. Give it a publisher, title, public URL, a short description of what the source contributes, and the relevant topic IDs from [manual.js](manual.js). For example, use `fonts` for typeface discovery, `logos` for mark usage, and `colour` for palette tools. A source can serve several topics. Write any new exercises for the reader’s own brand in [toolkits.js](toolkits.js).

## Product exercise verification

The 29 November 2026 browser check covered the five Product system lesson panels. Chrome automation exercised save, reload, export, form recovery and navigation from Visual identity. An axe-core 4.10.3 scan using WCAG A/AA rule tags through 2.2 reported zero violations in the five panels, including a separate dark chart check. The panels fitted a 320 CSS-pixel viewport with forced colours and reduced motion emulated. Human keyboard, screen-reader and participant reviews remain open.

On Website, **Compose from my brand pages** uses your mission, first invitation, mark, display type and primary colour when available. Changes to those source pages flow into the composition. The reading-edition switch controls a section’s own spread. A decision deliberately reused on another included spread still appears there.
