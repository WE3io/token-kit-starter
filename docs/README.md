# How the brand book works

The book is one file, `docs/content.js`, in your project's repository. Your LLM writes it as you talk, and the sketchbook only reads it. Nothing is saved in the browser, so there is one book, and everyone sees the same one. Open `index.html` from your copy (it works offline) or your project's published site.

Each page explains a brand decision, shows a worked example, and gives you an exercise with a way to check your work. Its **Discuss … with your LLM** prompt starts the conversation for that page. The LLM asks one question at a time, offers options, says which it would choose and why, and records what you decide.

**Try the distinction between mission and vision.** A fictional neighbourhood repair café might write “We run Saturday workshops where neighbours learn to fix household objects” as its mission. Its vision might be “Everyone on our street can find the help they need to repair something they love.” The first statement can be checked against this week’s calendar. The second helps someone choose what to work toward. These are examples, so a new copy opens with both pages empty.

## Reading and making

Open a topic to see its brand-book spread. A blank topic shows a dot-matrix sketch and the decision it asks for. A filled topic shows the decision from the book. **What we tried** lists the options you compared and why they lost, so the reasoning stays with the decision. **Discuss … with your LLM** gives a copyable question with the relevant guide and context. **Try the tools and worked example** opens the studies. **Guides and references** draws that topic's sources from the same catalogue as the index.

**Read brand book** gathers filled topics in chapter order. A page with `showInBook: false` stays out of the reading edition. Print it from the browser.

## Trying things

The studies are playgrounds. Nothing you do in them is kept, until you hand it over. When something works, choose **Copy for your LLM** and paste the note into your chat. The note says what you chose and gives the exact entry for the book. The LLM questions the choice, then records it with what you compared.

- **[Colour](https://we3io.github.io/token-kit-starter/#visual/colour):** pick a colour to update the 11-step OKLCH scale live, or mix from a hex value or a colour already in the book. Select a shade or a colour-wheel partner to test text, icons and a button label on light and dark. The note names the swatch and the role it would fill.
- **[Fonts](https://we3io.github.io/token-kit-starter/#visual/fonts):** previews the display, body and utility families named in the book, in a headline, a paragraph and a time label.
- **[Typography](https://we3io.github.io/token-kit-starter/#visual/typography):** compare two scales with your own headline and paragraph. Change the line length or test increased text spacing.
- **[Photography](https://we3io.github.io/token-kit-starter/#visual/photography):** read how one brand principle shapes a workshop shoot. Try the credited photograph or one of your own, adjust its framing across three crops, and try a palette treatment and a headline shade. **Compare photo layers** auditions selective focus, frosted glass, a tint, grain and a circle mask.
- **[Motion](https://we3io.github.io/token-kit-starter/#visual/motion):** try a confirmation, a change of step or a completion mark with your own wording. Compare pace and easing, inspect the frames and try the still version.
- **[Illustration](https://we3io.github.io/token-kit-starter/#visual/illustration):** compare a spot and a scene made from the same spool, with or without a brand colour on the thread, at 144 and 36 px on light and dark paper.
- **[Graphic elements](https://we3io.github.io/token-kit-starter/#visual/graphics):** proof a motif as a header band or side margin on a repair ticket, in your primary colour. Try other seeds to rearrange it.
- **[Layout & geometry](https://we3io.github.io/token-kit-starter/#visual/layout):** set a lead story and two details in a 4-, 8- or 12-column frame. Compare equal panels with a wider lead, adjust density and toggle the guides. **Find the space** hatches each term on the first panel.
- **[Icons](https://we3io.github.io/token-kit-starter/#visual/icons):** try up to 12 of your own icons, label their actions, and compare them at 16, 24 and 48 px in theme ink, their original colours or a palette blend.
- **[Product system](https://we3io.github.io/token-kit-starter/#product):** a component recipe, a form rehearsal, a count chart with an exact-value table, a specialist type specimen and an accessibility review record.

**Files** go in the repository, not the browser. Logos, favicons, font files, photographs, icons and artwork live in `docs/assets/<topic>/`, each with a record beside it, such as `logo.svg` with `logo.md`, saying where it came from. The page points at the path, and `npm run build` points the kit at it. `npm run assets -- docs/assets` checks the records. A file you choose in a study is only previewed. Give it to your LLM to keep it.

## Open decisions

While a choice is open, your LLM can put three to five candidates on the page, and you compare them live, on any screen. The page shows them under the spread, and the reading edition leaves them out. **Choose** copies a note for your LLM, which records the winner, moves the rest to the page's tried list with their reasons, and removes the review.

```js
fonts: { review: { question: 'Which pairing carries the brand?', options: [
  { name: 'Serif headings, sans reading', roles: { display: 'Sentient, Georgia, serif', body: 'General Sans, system-ui, sans-serif' },
    files: { display: 'assets/fonts/sentient.woff2', body: 'assets/fonts/general-sans.woff2' } },
  { name: 'One family throughout', roles: { display: 'Georgia, serif', body: 'Georgia, serif' } }
] } }
```

On Font families, each option is auditioned from eyebrow to date label: every line names its role and the family doing it, in the book's own words where it has them. Other topics show an option's `colours`, `image`, `title` and `notes`. Give each option `values`, the exact entry to record if it's chosen.

## The book's format

```js
window.sketchbookContent = {
  version: 2,
  shared: {},
  brands: [{
    id: 'main', name: 'Long Way Home',
    pages: {
      about: { title: 'Long Way Home', notes: 'Walking routes for people who take the long way back.', languages: ['en', 'pt'],
        translations: { pt: { title: 'O Caminho Mais Longo' } } },
      typography: { title: 'Editorial type', typeStudy: { scale: 'editorial', measure: '60' },
        tried: ['Compact scale: felt cramped for people reading on the walk home.'] },
      logos: { title: 'Long Way Home', image: 'assets/logos/logo.svg' }
    }
  }]
};
```

Each page takes `title` and `notes`, plus its study's entry (the note from **Copy for your LLM** gives it), `review`, `tried`, `showInBook` and `translations`. The topic IDs and chapter order are in [manual.js](manual.js). Every field has a home in the kit or the book ([KIT.md](../KIT.md#every-decision-has-a-home)).

## One brand or a family

A new copy starts with one book, `main`. Change its display name in `content.js`. To add a second brand, add a book with its own ID, and the brand switcher appears. Keep IDs stable.

In this example both books draw on the same palette page. A brand's own page replaces a shared one. Remove it to inherit again.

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

Only named shared pages are inherited. A missing page shows its instructions. Books from the first six-panel edition can still supply starting content.

## Adding references

Open **References** at the end of Contents to browse the full index. Each lesson links to its topic in that index. The index is outside the book’s progress count.

Add a source once in [references.js](references.js), under the subject where readers would look for it. Give it a publisher, title, public URL, a short description of what the source contributes, and the relevant topic IDs from [manual.js](manual.js). For example, use `fonts` for typeface discovery, `logos` for mark usage, and `colour` for palette tools. A source can serve several topics. Write any new exercises for the reader’s own brand in [toolkits.js](toolkits.js).

## Product exercise verification

The 29 November 2026 browser check covered the five Product system lesson panels, when they still saved in the browser. An axe-core 4.10.3 scan using WCAG A/AA rule tags through 2.2 reported zero violations in the five panels, including a separate dark chart check. The panels fitted a 320 CSS-pixel viewport with forced colours and reduced motion emulated. Human keyboard, screen-reader and participant reviews remain open.

On Website, the proof composes from your mission, first invitation, mark, display type and primary colour when the book sets `websiteComposition: true`. Changes to those pages flow into the composition.
