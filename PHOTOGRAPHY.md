# Photography with a point of view

Photographs carry more of a brand's personality than almost anything else, and they are where kits most often fall back on generic stock. This sheet covers:

- how to write an art direction;
- photographic styles worth considering, and the layers you can put over images;
- free and open sources, with their licences and whether an agent can search them;
- recording where each image came from, delivering images well, and writing them as tokens.

The treatments and the APIs were tested on 29 November 2026.

## Write the art direction

People notice real content and skip decoration. Nielsen Norman Group found that users “ignore stock photos of generic people”, while “photos of products and real people” get attention ([Photos as Web Content](https://www.nngroup.com/articles/photos-as-web-content/)). An art direction keeps every image, commissioned, chosen or generated, telling the same story.

Start the brief with a brand principle and an audience question. If a repair club values learning by doing, a newcomer might ask, “Could I do that?” A documentary frame of a needle going through cloth gives them a step they can imagine taking. If the promise is precision, the same garment calls for a close, side-lit photograph of the finished seam. The subject can stay the same while the reason for taking the photograph changes.

On the style card, finish this sentence in your own words: **We choose this photographic style because our audience needs to see ____ to believe ____.** Test it by handing the card and three candidate images to someone who missed the shoot. Ask which image they would publish and what visible detail earned its place.

| Decide | Questions to answer |
| --- | --- |
| **Subject** | Real people, places and products, or concepts? Whose work and which moments? |
| **People** | Candid or posed? Who appears, and how is everyone shown with dignity? Do you have consent? |
| **Light** | Natural or studio? Soft or hard? What time of day? |
| **Colour** | A grade (warm, cool, muted or vivid), or a treatment from the palette? |
| **Composition** | Centred or off-centre? How much space is left for text, and where? |
| **Depth and focus** | Shallow depth of field, everything sharp, or a selective focus band? |
| **Viewpoint** | Eye level, from above, close detail, wide context? |
| **Texture** | Clean digital or film grain? |
| **Avoid** | The clichés of the category: handshakes, pointing at screens, glowing brains |

Write it as a **style card**: three to five words for the feel, three things to do, three to avoid, and six reference images. Keep a card for each set the brand uses, such as people, places and details.

**Styles worth considering**

- **Documentary and candid:** real moments, natural light.
- **Environmental portraits:** a person in their own place.
- **Studio and product:** controlled light on a plain ground.
- **Detail and texture:** close-ups that work as backgrounds.
- **Aerial and from above.**
- **Monochrome.**
- **Hard flash.**
- **Tilt-shift.** Tilting the lens controls “the orientation of the plane of focus”. Selective focus “is often used to simulate a miniature scene”, and digital processing “can give results similar to those achieved with tilt” ([tilt–shift photography](https://en.wikipedia.org/wiki/Tilt%E2%80%93shift_photography)). It works best on scenes shot from above.

Pick one or two, not all of them. The set should look as if one photographer shot it.

## Layers over images

Treatments make photos from many sources look like one family, and they draw their colours from the palette. We rendered each of these in Chrome on a public-domain photograph, coloured from this starter's tokens:

```css
:root {
  --duotone-shadow: var(--palette-pine);
  --duotone-highlight: var(--palette-seafoam);
  --tint: var(--palette-plum);
  --tint-opacity: .55;
  --scrim: color-mix(in oklab, var(--palette-carbon) 75%, transparent);
}
.photo { position: relative; overflow: hidden; aspect-ratio: 3 / 2; isolation: isolate; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

/* Duotone: shadows and highlights from two palette colours */
.duotone { background: var(--duotone-highlight); }
.duotone img { filter: grayscale(1) contrast(1.2); mix-blend-mode: multiply; }
.duotone::after { content: ""; position: absolute; inset: 0; background: var(--duotone-shadow); mix-blend-mode: lighten; }

/* Tint: one colour laid over the photo */
.tint::after { content: ""; position: absolute; inset: 0; background: var(--tint); opacity: var(--tint-opacity); mix-blend-mode: multiply; }

/* Scrim: a gradient behind text, for legibility */
.scrim::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, var(--scrim), transparent 65%); }

/* Tilt-shift effect: a blurred copy on top, masked to leave a sharp band.
   The markup holds the image twice: <img><img aria-hidden="true" alt=""> */
.tiltshift img { filter: saturate(1.35) contrast(1.08); }
.tiltshift img + img { position: absolute; inset: 0; filter: blur(4px) saturate(1.35) contrast(1.08);
  mask-image: linear-gradient(to bottom, #000, transparent 40%, transparent 58%, #000); }

/* Glass: a frosted panel over the photo */
.glass .panel { background: color-mix(in oklab, var(--scrim), transparent 50%); backdrop-filter: blur(12px) saturate(1.2); }
```

A grain layer, a monochrome version and shape masks such as a circle worked the same way.

**Browser support**

- [`mix-blend-mode`](https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode): every current browser since January 2020.
- [`filter`](https://developer.mozilla.org/en-US/docs/Web/CSS/filter): since September 2016.
- [`mask-image`](https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image): since December 2023.
- [`backdrop-filter`](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter): since September 2024.

**Two cautions**

- **Masks:** image masks loaded from local files render as transparent, so use gradients or masks served over the web.
- **Glass:** any parent with `opacity` below 1 becomes a “backdrop root” and limits what the blur can see.

**Rules for treatments**

- **Keep them few.** One signature treatment plus a legibility scrim is plenty. Apply a treatment to a whole set, never to one image.
- **A legibility layer is not a treatment.** A brand owner may approve a dark overlay under white text but reject any recolouring, so name and approve them separately.
- **Measure text on photos.** Text over an image still needs 4.5:1 ([WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)). Check it on the lightest part under the text, and on narrow screens where the crop changes.

## Free and open sources

| Source | Licence | API | What an agent must do |
| --- | --- | --- | --- |
| [Unsplash](https://unsplash.com/license) | Free for commercial use, attribution “appreciated”. It may not be sold “without significant modification” or compiled into “a similar or competing service”. | [Key required](https://unsplash.com/documentation). 50 requests an hour in demo mode, 1,000 in production. | Through the API: use the hotlinked `urls`, call the photo's `download_location` when it's used, and credit the photographer and Unsplash with a link ([guidelines](https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines)). `source.unsplash.com` is retired. |
| [Unsplash+](https://unsplash.com/plus) | Paid. “All Unsplash+ images are model and property released.” | | For people in commercial work, when you need releases |
| [Pexels](https://www.pexels.com/license/) | Free, attribution not required. Don't sell unaltered copies, imply endorsement, or show identifiable people in a bad light. | [Key required](https://www.pexels.com/api/documentation/). 200 requests an hour. | Show a prominent link to Pexels, and credit photographers when possible. |
| [Pixabay](https://pixabay.com/service/license-summary/) | Free, attribution not required. Not to be sold “on a Standalone basis”, and no trademarked content on merchandise. | [Key required](https://pixabay.com/api/docs/). 100 requests a minute. | Cache results for 24 hours. Download images rather than hotlinking them permanently. No mass downloads. |
| [Openverse](https://openverse.org/) | Searches openly licensed and public-domain images from many sources | **No key** (tested) | Filter by licence, for example `license=cc0,pdm`, and record each result's creator, source and licence. |
| [Wikimedia Commons](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) | Mostly CC BY and CC BY-SA, or public domain. Some licences require attribution or ShareAlike, and people may have personality rights. | **No key** (tested). Send a descriptive User-Agent. | Follow each file's own licence, and download rather than hotlink. |
| [The Met](https://metmuseum.github.io/) | Open-access images are public domain, and the data is CC0 | **No key** (tested), “80 requests per second” | Use `/v1.1/search`. The old `/v1/search` now returns 410 Gone. |
| [Art Institute of Chicago](https://api.artic.edu/docs/) | Public-domain works are marked `is_public_domain` | **No key** (tested). Images come from its IIIF server. | Filter by `is_public_domain`. |
| [NASA](https://www.nasa.gov/nasa-brand-center/images-and-media/) | Generally not subject to US copyright. Acknowledge NASA. Its insignia and logotype are not public domain, and nothing may imply NASA's endorsement. | **No key** (tested): `images-api.nasa.gov` | Check people and third-party credits. |
| [Smithsonian Open Access](https://www.si.edu/openaccess) | CC0 for open-access items | An api.data.gov key; `DEMO_KEY` works for trials (tested) | Check each item's open-access flag. |
| [Library of Congress](https://www.loc.gov/free-to-use/) | “More than 100 sets of rights-free images” | [loc.gov APIs](https://www.loc.gov/apis/) | |
| [Rijksmuseum](https://data.rijksmuseum.nl/policy/) | Public domain or CC0 for much of the collection, CC BY 4.0 elsewhere. Credit is requested. | [Data services](https://data.rijksmuseum.nl/docs/) | |
| [Lorem Picsum](https://picsum.photos/) | Unsplash photos served as placeholders | **No key** (tested): `/800/600`, `/seed/<word>/800/600`, `?grayscale`, `?blur=2` | For prototypes and layout tests only, never final pages |

**Free licences don't cover everything.** They cover the photograph, not the people or brands in it. Wikimedia notes personality rights, Pexels and Pixabay restrict uses of identifiable people and trademarks, and only Unsplash+ promises model and property releases. If you arrange photography yourself, “get written consent from people” ([GOV.UK images guidance](https://guidance.publishing.service.gov.uk/formatting-content/images/)).

## Let an agent find and fetch images

These calls work without a key (tested):

```sh
# Openverse: public-domain and CC0 photos across many sources
curl -s "https://api.openverse.org/v1/images/?q=aerial%20street&license=cc0,pdm&aspect_ratio=wide&size=large"
# The Met: object IDs with images, then GET /public/collection/v1/objects/<id>
curl -s "https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&q=forest"
# Art Institute of Chicago: public-domain works; image at <iiif_url>/<image_id>/full/843,/0/default.jpg
curl -s "https://api.artic.edu/api/v1/artworks/search?q=forest&query%5Bterm%5D%5Bis_public_domain%5D=true&fields=id,title,image_id"
# NASA
curl -s "https://images-api.nasa.gov/search?q=earth&media_type=image"
# Wikimedia Commons, with a descriptive User-Agent
curl -s -A "my-project/1.0" "https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=forest%20filetype:bitmap&srnamespace=6&format=json"
```

Keep API keys for Unsplash, Pexels and Pixabay in environment variables, never in the repository.

**Record where every image came from,** in a file next to it:

```json
{
  "file": "city-aerial.jpg",
  "title": "City Aerial",
  "creator": "Matt Bango",
  "source": "StockSnap, found through Openverse",
  "url": "https://cdn.stocksnap.io/img-thumbs/960w/G4GWHYJWUV.jpg",
  "licence": "CC0 1.0",
  "attribution": "not required",
  "people": "none identifiable",
  "fetched": "2026-11-29",
  "alt": "A city skyline seen from a high window, under heavy cloud",
  "treatment": "duotone"
}
```

**Prompt for a coding assistant**

```text
Find six candidate photographs for <section>, following our art direction in PHOTOGRAPHY.md:
<three words>, <subject>, <viewpoint>. Search Openverse with license=cc0,pdm first, then The Met,
the Art Institute of Chicago or NASA where they fit. Use Unsplash, Pexels or Pixabay only through
their APIs and their rules. For each candidate, record the creator, source, licence, attribution
and whether identifiable people or trademarks appear. Download the files into
assets/photos/candidates/ with a provenance file each, show them as a contact sheet with and
without our duotone, and don't use any on the site until I've chosen.
```

## Delivery

- **Serve the right size.** Use `srcset` and `sizes`, and use `<picture>` when the crop should change with the screen, for example a wide crop on desktop and a tall one on phones ([MDN responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images)).
- **Use modern formats with a fallback.** AVIF works in Chrome 85, Firefox 93 and Safari 16.1. Provide “a fallback in WebP, JPEG or PNG format using the `<picture>` element” ([image formats](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types)). Build the sizes with [sharp](https://sharp.pixelplumbing.com/).
- **Prevent layout shift.** Set `width` and `height` or `aspect-ratio`, and choose the focal point with [`object-position`](https://developer.mozilla.org/en-US/docs/Web/CSS/object-position).
- **Lazy-load images below the fold** with `loading="lazy"`.
- **Write alt text** with the W3C [decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/): decorative images take `alt=""`, informative ones a brief description, and linked ones their destination. Don't put text in images, apart from logos ([WCAG 1.4.5](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html)). Never let an image be the only way information is given.

## Generated images

Image models can make abstract backgrounds, textures, concepts and scenes you can't shoot. The tools and their terms are compared in the AI section of [LOGOS.md](LOGOS.md). Hold generated images to the same art direction and treatments, and record the model, prompt and date in the provenance file. Don't present generated people as real customers, staff or events: readers trust photos of real people because they're real.

## In the token files

- **Ratios:** `image.ratio`, for example 1:1, 4:5, 3:2 and 16:9. Also image radii.
- **Treatment colours,** pointing at palette roles and set per theme: `image.duotone.shadow`, `image.duotone.highlight`, `image.tint` with its opacity, and `image.scrim`.
- **Effect strengths:** `image.grain.opacity`, and `image.blur` for glass and tilt-shift.
- **Style cards and provenance files** stay in the asset folder. Tokens hold only the values that CSS needs. `npm run assets -- assets/` fails any image without a record, or whose record names no licence the project allows.

## Lessons from building a kit

- **Keep full-size originals apart from web copies.** Store large originals with Git LFS, and commit resized copies (for example 2,400 px on the long side, metadata stripped) for everyday use. Tell agents how to recognise an LFS pointer file and fetch the real image.
- **Don't commit photos until the rights are clear.** Wait for the photographer's licence and the consent of the people in them. Removing a file from git history is hard.
- **Keep the credit in the file name** when you use free-licence photos (source and photographer), even where credit isn't required.
- **Decide which brands in a family use photography at all.** A parent brand may stay photo-free while its products use photos.
- **Photos placed in a brand book are references, not assets.**
