# Logos that hold up everywhere

A logo section turns a few drawings into rules that people and agents can follow wherever the brand appears, from a poster to a 16-pixel browser tab. This sheet covers what the section should decide and which public guidelines to learn from. It also gives the specifications for icons and link previews, tools an agent can run, and a careful way to use AI image models when there's no designer to draw the mark. Figures and terms were checked on 29 November 2026.

## What a logo section decides

| Element | What to decide | Learn from |
| --- | --- | --- |
| Lockups | The mark (symbol), the logotype (wordmark) and the combined logo, in horizontal and stacked versions. Say where each is used, and when the mark may stand alone. | Spotify allows the icon alone only “if you do not have enough room for the full logo”. The wordmark “should never exist without the icon”. |
| Clear space | One unit taken from the mark itself, so the space scales with the logo | Spotify: “The exclusion zone is equal to half the height of the icon.” NASA: a protected area of “1N height” from the sphere's edge. |
| Size | A minimum for each lockup, on screen and in print, plus the sizes you normally use. When lockups differ in shape, set minimums as widths. | Spotify: the full logo is “never smaller than 70px in digital or 20mm in print”, and the icon never below 21 px or 6 mm. |
| Placement | Where the logo sits on a page, slide, screen or poster, and how it aligns to the grid. An asymmetric mark may need an optical centre. | NASA centres its insignia on the sphere, not on the whole object. |
| Colour | Full colour, one colour, black, white and reversed. Print specifications (spot colour, CMYK), and which version goes with light and dark themes. | GitHub: the logo appears “in white, black, or in few cases grey or green”. NASA: four insignia variations, and full colour is never reversed. |
| Backgrounds | Approved pairs of logo and background, how to place the logo on photography, and what counts as too busy | Spotify keeps its green for “black, white, and non-duotoned photography”. GitHub: “Don't place the logo over busy backgrounds”. |
| Incorrect use | A gallery of don'ts, each with its reason: stretching, rotating, recolouring, effects, rearranging, busy or low-contrast backgrounds | GitHub's do and don't lists give a plain reason for every rule and show retired logos. |
| Sub-brands and partners | Endorsement lockups for products or programmes, co-branding with partners, and who else may use the logo | Atlassian uses attribution logos only “when the Atlassian context is not clear”. NASA says its marks “should not be used as branding devices”. Spotify allows no co-branding. |
| Icons and previews | Favicon, app icons, social avatars, link-preview images and email signatures, all made from the master | [Icons and link previews](#icons-and-link-previews), below |
| Files | Formats for each medium, a naming scheme, the master files, which files are approved, and one place to download them | GitHub and Atlassian offer zipped logo sets for each use. |
| Accessibility | Alt text, linked logos, contrast | [Accessibility](#accessibility), below |
| Motion and legal | An animated version and its reduced-motion fallback. The ® and ™ symbols, and who may use them. | |

## Brand architecture

Once there's more than one brand, decide how they relate before drawing any lockups. David Aaker and Erich Joachimsthaler's *brand relationship spectrum* describes the common models:

| Model | How it looks | What the kit does |
| --- | --- | --- |
| **Branded house** | One master brand. Products are described, not branded: “Field Notes Walks”. | One kit. Products differ by content, not tokens. |
| **Endorsed brands** | Each product has its own name and mark, with “by” or “from” the parent. | Shared foundations and type. Each brand gets its own colour roles and mark, and an endorsement lockup. |
| **Sub-brands** | The parent's name and mark lead, with a product name beside them. | Shared kit. The sub-brand gets an accent and a lockup, never its own type system. |
| **House of brands** | Independent brands, and the parent is barely visible. | Separate kits, sharing only tooling and method. |

Most organisations end up as a hybrid. Write down which model applies to each brand, and three rules that follow from it:

- **Which name leads.** In each pairing, say which name comes first and which is smaller.
- **What's shared and what's owned.** For example, a child brand can inherit the type scale and own its mark and accent ([BRAND-GUIDE.md](BRAND-GUIDE.md#work-from-a-conversation-to-a-brand-decision)). In the token files, every brand gives a value for every role under the same names ([FIELD-GUIDE.md](FIELD-GUIDE.md#grow-past-two-themes)).
- **The lockups.** Draw each permitted combination once, as files, with clear space between the marks. Never let a combination be assembled by hand.

## Learn from these

**Brand guidelines with strong logo pages**

- [GitHub](https://brand.github.com/foundations/logo): do and don't lists with a plain reason for each, retired logos shown, one zip of files, and a [co-branding page](https://brand.github.com/brand-identity/cobranding).
- [Spotify](https://developer.spotify.com/documentation/design#using-our-logo): one proportion of the icon defines clear space, and minimum sizes come in both pixels and millimetres.
- [Atlassian](https://atlassian.design/foundations/logos): a family of lockups (app straplines, attribution and property logos) with strict rules against recomposing them.
- [NASA](https://www.nasa.gov/nasa-brand-center/brand-guidelines/): the insignia and the logotype side by side, clear space in units of the letter N, and approved backgrounds.
- Also worth opening in a browser: [Uber](https://brand.uber.com/) and [Wise](https://wise.design/) publish full brand sites. Both need JavaScript to show their pages.

**Classic manuals and critique**

- [Standards Manual](https://www.standardsmanual.com/) publishes editions of landmark identity manuals: NASA's Graphics Standards Manual, the 1970 New York City Transit Authority manual, the EPA's 1977 graphic standards and Chermayeff & Geismar & Haviv's *Identity*.
- [Brand New](https://www.underconsideration.com/brandnew/) reviews new logos and identities every day, with critique you can learn from.
- [Logobook](https://www.logobook.com/) is a directory of marks by letter, shape, object, nature and business, useful for studying how marks are built.
- [Branding Style Guides](https://brandingstyleguides.com/) archives about 2,900 brand guideline documents, filterable by year, country and tag, for comparing how real guidelines are structured.

## Icons and link previews

**Favicons.** Evil Martians' guide, [How to Favicon in 2026](https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs) (updated 21 January 2026), recommends a small set:

| File | Size | Used by |
| --- | --- | --- |
| `favicon.ico` | 32×32 | Older browsers and tools that request `/favicon.ico` |
| `icon.svg` | Square | Current browsers. It can switch colours for dark mode. |
| `apple-touch-icon.png` | 180×180 | iOS and iPadOS home screens |
| `icon-192.png`, `icon-512.png` | 192×192, 512×512 | The web app manifest |
| `icon-mask.png` | 512×512, artwork within a 409×409 circle | The manifest's maskable icon, which Android crops to its own shape |

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
```

```json
{
  "icons": [
    { "src": "/icon-192.png", "type": "image/png", "sizes": "192x192" },
    { "src": "/icon-mask.png", "type": "image/png", "sizes": "512x512", "purpose": "maskable" },
    { "src": "/icon-512.png", "type": "image/png", "sizes": "512x512" }
  ]
}
```

To make the SVG favicon follow the browser's theme, give it its own media query. The values here are this starter's pine and seafoam:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <style>
    .mark { fill: #1f5747; }
    @media (prefers-color-scheme: dark) { .mark { fill: #abe0c2; } }
  </style>
  <circle class="mark" cx="50" cy="50" r="50"/>
</svg>
```

Preview a maskable icon with [maskable.app](https://maskable.app/). [RealFaviconGenerator](https://realfavicongenerator.net/) makes a full set with its markup, and its [favicon checker](https://realfavicongenerator.net/favicon-checker) shows how an icon looks on each platform.

**App icons**

- **Apple** ([app icons](https://developer.apple.com/design/human-interface-guidelines/app-icons)): iOS, iPadOS and macOS take one square, layered 1024×1024 px icon. The system rounds the corners. Plan its appearances: default, dark, clear light, clear dark, tinted light and tinted dark. Apple's Icon Composer, which comes with Xcode, assembles the layers. tvOS icons are 800×480 px.
- **Android** ([adaptive icons](https://developer.android.com/develop/ui/views/launch/icon_design_adaptive)): size all layers to 108×108 dp. “The 66x66 safe zone” is never clipped, and the outer 18 dp on each side is reserved for masking and effects. Keep the logo between 48×48 and 66×66 dp. Provide a single monochrome layer if you want to support themed icons (Android 13 and later).

**Link previews.** The [Open Graph protocol](https://ogp.me/) defines `og:image` with `og:image:width`, `og:image:height` and `og:image:alt`. “If the page specifies an og:image it should specify og:image:alt.” It doesn't set an image size. Many sites use 1200×630, but check the platforms you care about.

**Avatars and email.** Social platforms crop avatars to a circle, so keep the mark inside it. Many email clients don't show SVG, so a signature logo is a PNG at twice its display size, with `width`, `height` and alt text set.

## Accessibility

- **A linked logo describes where it goes.** W3C's [functional images tutorial](https://www.w3.org/WAI/tutorials/images/functional/) gives a linked logo the alt text “W3C home”. When visible link text beside the logo already says “Home”, the image takes `alt=""`.
- **Contrast.** WCAG says “Text that is part of a logo or brand name has no contrast requirement” ([1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)). The same page notes this “can be problematic” when a logo acts as a link, and encourages a version with enough contrast. Other text in brand colours is not exempt.
- **Inline SVG** gets `role="img"` and a `<title>` with the brand name.

## Tools an agent can run

```sh
# Clean and minify an SVG
npx svgo logo.svg -o logo.min.svg
# Crop the page to the artwork, so the width you set is the logo's width
inkscape logo.svg --export-area-drawing --export-plain-svg -o logo-tight.svg
# Make the favicon set from icon.svg with ImageMagick (#faf7f0 is a solid ground for the icons that need one)
magick -background none -density 384 icon.svg -resize 32x32 favicon.ico
magick -background none -density 384 icon.svg -resize 180x180 -background "#faf7f0" -flatten apple-touch-icon.png
magick -background none -density 768 icon.svg -resize 192x192 -depth 8 icon-192.png
magick -background none -density 768 icon.svg -resize 512x512 -depth 8 icon-512.png
magick -background none -density 768 icon.svg -resize 409x409 -background "#faf7f0" -gravity center -extent 512x512 -depth 8 icon-mask.png
# Compress the PNGs without changing how they look
oxipng -o 4 --strip safe *.png
```

- [SVGO](https://github.com/svg/svgo) cleans SVG. [SVGOMG](https://svgomg.net/) does the same in a browser.
- [Inkscape](https://inkscape.org/) exports from the command line ([manual](https://inkscape.org/doc/inkscape-man.html)).
- [ImageMagick](https://imagemagick.org/) and [oxipng](https://github.com/oxipng/oxipng) make and compress the raster files.
- [resvg](https://github.com/linebender/resvg) and [sharp](https://sharp.pixelplumbing.com/) render SVG to PNG inside a build script.
- [vtracer](https://github.com/visioncortex/vtracer) (MIT) and [Vectorizer.AI](https://vectorizer.ai/) trace a raster image to SVG. Treat the result as a starting point to redraw.
- [Brandfetch](https://brandfetch.com/) finds a company's logo and colours by domain, which is handy for co-branding drafts. Get approved files from the partner before you publish.
- [Frontify](https://www.frontify.com/) and [zeroheight](https://zeroheight.com/) host brand guidelines when a team outgrows a repository.

## Generating logo ideas with AI

A coding assistant asked to “make a logo” writes SVG shapes by hand, and the result rarely looks like a brand. Image models do better at exploring directions. Even so, a good mark is simple, distinctive, legible at 16 pixels, works in one colour and is yours to protect. Use a model to explore, then redraw what you choose. A wordmark is different: set it in the brand's font from its files and adjust the letters by hand. Check that the font's licence allows logo use first. The OFL does, and so does the ITF Free Font License (see [FONTS.md](FONTS.md)).

| Tool | Output | Terms on 29 November 2026 | Good for |
| --- | --- | --- | --- |
| [Recraft](https://www.recraft.ai/) | Editable vector (SVG) as well as images | Paid plans: “You own all Assets you create”. Free images are public and “not licensed for commercial use”. Use of your images for training is on by default and can be switched off. | Vector marks, icons and illustration-led logos |
| [Ideogram](https://ideogram.ai/), with [Ideogram Vector](https://ideogram.ai/models/vector/) | Images. Ideogram Vector makes SVG from a prompt or from an image. | It claims no ownership of what you make. Free outputs are public and paid ones private. | Lettering and logos that include text |
| [Adobe Firefly](https://www.adobe.com/products/firefly.html), [Text to Vector](https://www.adobe.com/products/illustrator/text-to-vector-graphic.html) in Illustrator | Editable vector inside Illustrator | Adobe calls the output “safe for commercial use”. Its own models are trained on licensed content and “never train on what you create or upload”. | Teams already working in Illustrator |
| [Higgsfield](https://higgsfield.ai/ai-logo-generator) | Images up to 4K, transparent PNG. Many models side by side, including GPT Image, Nano Banana Pro, Seedream, FLUX and Ideogram. | Paid plans include “commercial usage rights and no watermark”. | Comparing models quickly, mood boards, a brand kit, and animating a finished logo |
| [Kittl](https://www.kittl.com/) | A vector generator and a vectorizer. Vector export is on paid plans. | Free is personal use only. Pro and Expert are capped at 500,000 copies, and Max has no cap. Its [licensing](https://www.kittl.com/licensing) gives Kittl rights in designs and AI images you publish to its community. | Merchandise, social posts and templates |

Terms change, so read the current terms before you choose a tool. A generated mark you might register calls for a paid, private plan.

**A way of working that avoids junk**

1. **Write the brief first.** Fill in the first section of the [brand guide worksheet](BRAND-GUIDE.md), and name three qualities the mark should carry.
2. **Generate widely, in plain terms.** Describe qualities, not other brands. For example: “A flat vector logomark for a field-notes app for walkers. Calm, precise, outdoors. One colour on white, simple geometric shapes, no text, no gradients or shadows, centred, readable at small sizes.” Make many options across several models.
3. **Choose with logo tests, not on looks alone.** Shrink each candidate to 16 pixels and view it in one colour, in black and white and reversed. Then see it beside competitors' logos.
4. **Redraw the one you choose.** Trace it if that helps, then rebuild it with clean geometry, few points and optical corrections. Don't ship a traced image as it is.
5. **Check that it's yours.** Search for similar marks with an image search, and in trademark databases such as the [WIPO Global Brand Database](https://branddb.wipo.int/), [TMview](https://www.tmdn.org/tmview/) for Europe and the [USPTO](https://tmsearch.uspto.gov/) for the United States.
6. **Record where it came from.** Note the tool, model, plan, date and prompts, and keep your human edits. The US Copyright Office [found](https://www.copyright.gov/newsnet/2025/1060.html) that prompts alone don't make someone an author, but human selection, arrangement and changes can be protected ([more on AI and copyright](https://www.copyright.gov/ai/)). Trademark rights rest on use and registration, a separate question. Ask a lawyer before registering a mark.
7. **Then write the logo section** at the top of this sheet: lockups, clear space, sizes, colour, icons and files.

**Prompt for a coding assistant**

```text
Don't draw a logo yourself in SVG. Read the brief in BRAND-GUIDE.md and LOGOS.md. Write six
prompts for an image model that describe the qualities we named, each a different direction,
asking for a flat mark in one colour with no text. When I've picked and redrawn a mark, clean
the SVG, crop it to the artwork, build the lockups with our brand font, make the favicon and
app icon set, and draft the logo section's rules for me to review.
```

## Lessons from building a kit

- **Crop each SVG to its artwork.** The width you set is then the logo's width. Uneven blank margins, up to 11% on one side in one kit we built, throw off sizes and clear space.
- **Turn lettering into outlines** in logo files, so they render without the font installed. The logo's font may be licensed for the logo alone.
- **Keep each master next to its exports,** with one artboard per lockup. Export from the master rather than editing the exports.
- **Generate icons, avatars and link-preview images from the master in the build,** so they change together.
- **Give display sizes as well as a minimum.** An agent that knows only the minimum has no way to size a logo in a top bar.
- **When brands in a family share a page,** decide which logo gives way. For example, allow one brand accent per piece and set the other logo in black or white.
- **Mark the files meant only for mock-ups,** and record which files the brand owner has approved.

## In the token files

- **Clear space:** a number token for its ratio to the logo's width, measured from the mark. CSS computes the padding from it.
- **Sizes:** minimum widths for screen and print, and display widths (small, medium, large).
- **Colour roles:** for example, logo on light and logo on dark, pointing at existing roles rather than palette values.
- **Placement:** offsets and safe zones for each medium, such as slides, social formats and print.
- **The drawing stays in files.** Tokens hold the rules. A check can confirm that every listed variant exists, that each SVG is cropped to its artwork and that one-colour files match their colour role.
