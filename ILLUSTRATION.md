# Illustration that warms a system

Illustration warms a page, explains an idea a photo can't, and gives empty and error states some kindness. It only works as part of a brand when the pieces agree: images “should cohere to form a uniform system, not form standalone scenes” ([Smashing Magazine](https://www.smashingmagazine.com/2019/12/brand-illustration-systems-visual-identity/)). This sheet covers:

- when to illustrate, and how to write a style down;
- how illustrations plug into a token kit;
- a modular parts library that people and agents can extend;
- generating new illustrations from a seed set with AI;
- free libraries and their licences, and the guidelines worth studying.

The parts library and its recolouring were built and checked in Chrome on 29 November 2026.

## When to illustrate

Atlassian asks first whether an illustration is “really necessary”. Use it “to support copy and surrounding elements”, and reach for an icon, a line of copy or a pattern before an illustration ([Atlassian illustrations](https://atlassian.design/foundations/illustrations)). Lenovo keeps photography as the default for real-world stories, and illustrates abstract or complex ideas and multi-step processes ([Lenovo illustration](https://brandworld.lenovo.com/visual-identity/illustration/)).

| Type | Use it for | Notes from the guidelines |
| --- | --- | --- |
| **Spot** | One idea, small: empty, error and success states | Atlassian's spots “usually do not include any people” |
| **Scene or hero** | The top of a page or a campaign | Keep it coherent with the spots |
| **Onboarding and low-fidelity interface** | Showing how the product works without real screenshots | Atlassian draws these “mostly gray tones” |
| **Editorial** | Articles and stories | Commission or choose for the story, in the house style |
| **Diagrams and infographics** | Processes, systems, data | Airbus uses continuous lines for annotations and dotted lines for technical connections |
| **Patterns and textures** | Backgrounds for messages and promotions | Atlassian's “ambient pattern” |
| **Characters and mascots** | A recurring cast | A real choice: Airbus says not to “develop or use mascots” |
| **Isometric and 3D** | Products, objects and systems with depth | Cloudflare uses isometric “in some cases”, and Lenovo rules it out |
| **Stickers and emoji** | Chat, social posts and celebration | Use an open set, or draw your own in the house style |

**Sizes.** GitLab defines four illustration sizes: 288 px for feature promotion, 144 px for empty and error states, 72 px for small spots and 36 px for pieces combined into compositions ([GitLab illustration](https://design.gitlab.com/product-foundations/illustration)). Cloudflare requires illustrations to be “just as legible” small as large ([Cloudflare illustration](https://www.cloudflare.com/brand/illustration/)).

## Write the style down

| Decide | Examples from published guidelines |
| --- | --- |
| **Palette** | Cloudflare: “Strictly follow” the brand palette, with red always meaning danger and green success. Airbus: one fill colour for technical drawings and up to three for context scenes. Netguru: three colours, green, black and white. Lenovo: an illustration-only palette, a nature palette for plants, and a human palette of three skin-tone families. |
| **Line** | GitLab: “A single stroke weight should be used consistently”, 2 px on screen and 15 px in large print. Lenovo: 1.5 px, used “sparingly”. Airbus: two weights, the thicker double the thinner. |
| **Geometry and perspective** | GitLab: a corner radius of 25–30% of a square's width. Lenovo: flat characters, cabinet perspective at 45° for objects, no isometric. |
| **Shading and texture** | Lenovo: “Apply linear gradients only”, blending colours two or three steps apart. Cloudflare: subtle gradients for depth. |
| **People** | Cloudflare: “Different features, skin tones, hairstyles and clothing”, and never “homogeneous”. Lenovo: “a range of ages, skin tones, abilities, and body types”, with adults 6–9 heads tall and no detailed faces. |
| **Tone** | GitLab: “Be simple. Be optimistic. Be helpful.” Smashing's case study removed people from a sad cancellation banner to lower the drama. |
| **Don'ts** | Mixing styles (Airbus, Cloudflare), clichés and stereotypes (Cloudflare), logos inside illustrations and textures that add complexity (Lenovo), collage and decoration-only images in a product (Atlassian) |
| **Accessibility** | Cloudflare: “alternative text descriptions for all non-decorative illustrations”, and patterns and labels rather than colour alone. Keep words out of illustrations so pages translate. |

## Plug illustrations into the token kit

Draw illustrations from named layers and colour each layer from an illustration role. This is the same technique as [ICONS.md](ICONS.md): custom properties reach inside `<use>` copies by inheritance, and selectors don't.

```css
:root {
  --ill-ink: var(--palette-carbon);
  --ill-paper: var(--palette-paper);
  --ill-land: var(--palette-seafoam);
  --ill-accent: var(--palette-plum);
}
[data-theme="dark"] {
  --ill-ink: var(--palette-porcelain);
  --ill-paper: color-mix(in oklab, var(--palette-carbon), white 12%);
  --ill-land: var(--palette-pine);
  --ill-accent: color-mix(in oklab, var(--palette-plum), white 40%);
}
.ink    { fill: none; stroke: var(--ill-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.paper  { fill: var(--ill-paper); }
.land   { fill: var(--ill-land); }
.accent { fill: var(--ill-accent); }
```

- **Give illustrations their own roles.** Lenovo keeps its illustration palettes “only inside illustration assets”. Point illustration roles at the palette, but keep them separate from interface roles, so an illustration never borrows the action colour by accident.
- **Keep skin tones the same in every theme.** Line work, paper and landscape change with the theme. People never change skin colour when the page goes dark.
- **Deliver as a sprite or components.** GitLab renders its illustrations from a sprite sheet with “automatic colour-mode adaptation”.
- **Animate with care.** Lottie and Rive bring illustrations to life (see [MOTION.md](MOTION.md)).

## A modular parts library

Netguru wrote a 30-page guideline and found the style still drifted. They then built a modular library of parts that designers assemble, so that non-illustrators could produce work in the house style ([Netguru](https://www.netguru.com/blog/design-system-for-illustrations-example)). [Open Peeps](https://www.openpeeps.com/) and [Humaaans](https://www.humaaans.com/), both public domain, work the same way for characters.

A parts library is also the safest way to let an agent make new illustrations. The agent composes scenes from approved parts, adds simple props inside the style's rules, and leaves colour to the tokens. We built five parts (sky, sun, hill, notebook and tree) as SVG symbols with layer classes. We composed them into two scenes, and both recoloured correctly between light and dark from the roles above.

```html
<symbol id="notebook" viewBox="0 0 200 140">
  <rect class="paper" x="70" y="58" width="56" height="46" rx="4"/>
  <rect class="ink" x="70" y="58" width="56" height="46" rx="4"/>
  <path class="ink" d="M84 58v46M94 72h22M94 82h22M94 92h14"/>
</symbol>

<svg viewBox="0 0 200 140" role="img" aria-label="A notebook on a hill under the sun">
  <use href="#sky"/><use href="#sun"/><use href="#hill"/><use href="#notebook"/>
</svg>
```

Keep a style file beside the parts, as [ICONS.md](ICONS.md) describes for icons. It records the canvas, stroke, layer classes, palette roles, people rules and seed scenes.

## Generate from a seed with AI

Several image tools can now take a handful of on-style images and generate new work in the same style. Checked on the vendors' own documentation:

| Tool | How it takes a seed | Output | Notes |
| --- | --- | --- | --- |
| [Recraft](https://www.recraft.ai/docs/api-reference) | Custom styles from “1 to 10 reference images, with no training step”, with flexible or precise matching | Vector (SVG) models as well as images, through an API with `style_id` | The closest match to “seed a style, then extend it”. Priced per image. |
| [Ideogram](https://docs.ideogram.ai/create/style-reference) | Style reference with up to 10 images (Ideogram 3.0). [Custom models](https://docs.ideogram.ai/create/custom-models) trained on 15–100 images. | Images, and SVG through Ideogram Vector (see [LOGOS.md](LOGOS.md)) | Custom models start private. A training run costs 4,000 credits. |
| [Gemini image models](https://aistudio.google.com/docs/image-generation) | “Up to 14 reference images”. Gemini 3 Pro Image takes up to 3 as style references. | Images | Every image carries a SynthID watermark |
| [FLUX](https://docs.bfl.ml/) (Black Forest Labs) | Multi-reference editing with up to 10 images, and style training (LoRA) | Images | Through its API |
| [Scenario](https://docs.scenario.com/get-started/training/training-models) | Trains a custom style model (LoRA) on 5–15 images, 50 at most | Images, with separate vectorization models | Built for consistent game and brand assets |
| [Adobe Firefly](https://www.adobe.com/products/firefly/enterprise.html) | Custom Models “on your brand assets”, for enterprise | Images | Adobe positions it as commercially safe |
| [OpenAI image generation](https://developers.openai.com/api/docs/guides/image-generation) | Accepts input images for edits | Images | Through its API |
| [Leonardo](https://docs.leonardo.ai/), [Krea](https://www.krea.ai/docs/), Midjourney | Trained elements, style training and style references | Images | Midjourney's documentation blocked automated reading, so check it directly |

**Open-source routes**

- [IP-Adapter](https://github.com/tencent-ailab/IP-Adapter) (Apache 2.0) adds image prompts, including style references, to open diffusion models.
- [ComfyUI](https://github.com/comfyanonymous/ComfyUI) (GPL 3.0) builds such workflows visually.
- [OmniSVG](https://github.com/OmniSVG/OmniSVG) (Apache 2.0, NeurIPS 2025), [StarVector](https://github.com/joanrod/star-vector) (Apache 2.0) and [SVGDreamer](https://github.com/ximinng/SVGDreamer) (MIT) generate SVG directly. They're research projects worth watching.
- Model weights carry their own licences, separate from the code.

**A way of working**

1. **Assemble a seed set** of 8–12 on-style pieces that you own or that are public domain. Check the licence first: unDraw, DrawKit and Absurd forbid using their illustrations to train AI.
2. **Write the style file:** palette roles, stroke, geometry, people rules and don'ts.
3. **Create the style** (Recraft, Ideogram) or train one (Ideogram, FLUX, Scenario, Firefly), and generate widely.
4. **Choose with people,** then redraw or vectorize the chosen pieces. Separate the layers into the token classes, so the kit can recolour them.
5. **Add them to the parts library,** and record the tool, model, seed set and date.

**Prompt for a coding assistant**

```text
Read ILLUSTRATION.md and our illustration style file. For an empty state that says "<message>",
first try to compose a spot illustration from our parts library, using only its parts and layer
classes, with colour from the illustration roles. If the parts can't express the idea, write
three prompts for our seeded image style that follow the style file. Render light and dark
versions at 144px, give each an alt text or mark it decorative, and don't add anything to the
library until I've chosen.
```

## Free libraries

| Library | Licence | What you may do |
| --- | --- | --- |
| [Open Peeps](https://www.openpeeps.com/), [Humaaans](https://www.humaaans.com/), [Open Doodles](https://www.opendoodles.com/) | CC0 (public domain) | Anything, including recolouring, committing to a public repository and using as AI seeds. Open Peeps: “The black and white colors are just a starting point”. |
| [Openclipart](https://openclipart.org/share) | Public domain | Anything, and no credit needed |
| [illlustrations](https://illlustrations.co/license) | Older packs CC0. Newer premium packs under their own licence. | Premium files may not be published “to public repositories” |
| [IRA Design](https://iradesign.io/) | MIT | Gradient characters you can recolour on the site |
| [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) | MIT | Microsoft's emoji set |
| [OpenMoji](https://openmoji.org/) | CC BY-SA 4.0 | Credit required, and changes shared alike |
| [unDraw](https://undraw.co/license), [ManyPixels](https://www.manypixels.co/gallery) | Their own free licences | Use and change freely with no credit, but no packs, no competing service, and for unDraw no AI training |
| [Blush](https://blush.design/license), [DrawKit](https://www.drawkit.com/license) | Their own licences | Use and modify, but no redistribution. DrawKit also forbids templates and AI training. |
| [Storyset](https://storyset.com/terms) | Freepik terms | Credit required on the free tier. Colours and animation are editable on the site. |
| [Absurd Design](https://absurd.design/freelicense) | Free licence for non-commercial use | Credit required, no commercial use and no AI training on the free works |

Only public-domain and MIT illustrations belong in a public template or repository. For the rest, name the source and link it.

## Guidelines worth studying

- **[Atlassian](https://atlassian.design/foundations/illustrations):** the types (spot, low-fidelity interface, ambient pattern) and the habit of asking first whether an illustration is needed.
- **[Cloudflare](https://www.cloudflare.com/brand/illustration/):** a strict palette, colour that keeps its meaning, inclusive people and alt text.
- **[GitLab](https://design.gitlab.com/product-foundations/illustration):** size tiers and a sprite component. Its [brand illustrations](https://design.gitlab.com/brand-design/visual-design-brand-illustrations) add stroke and corner numbers.
- **[Lenovo](https://brandworld.lenovo.com/visual-identity/illustration/):** the most prescriptive of the set, with human palettes, proportions, shading rules and don'ts.
- **[Airbus](https://brand.airbus.com/en/guidelines/imagery-and-audiovisual/illustration-guidelines):** stroke ratios and a cap on the number of colours, for technical and context drawings.
- **[Smashing Magazine](https://www.smashingmagazine.com/2019/12/brand-illustration-systems-visual-identity/):** how one team built an illustration system, from moodboard to reference library.
- **[Netguru](https://www.netguru.com/blog/design-system-for-illustrations-example):** why guidelines alone drift, and how a parts library fixes it.

## In the token files

- **Illustration roles,** set per theme and kept apart from interface roles: `illustration.ink`, `illustration.paper`, `illustration.fill.*` and `illustration.accent`.
- **Skin tones** (`illustration.skin.*`), the same in every theme.
- **Line and sizes:** `illustration.stroke`, and `illustration.size` with sizes such as 36, 72, 144 and 288 px.
- **The rest lives with the assets:** the style file, the parts library, the seed set and each piece's provenance.
