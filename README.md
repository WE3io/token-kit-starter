# Token kit starter

Give recurring design decisions a name and keep their values in one place. A button asks for the **action** colour. Each theme decides what that colour is. The website and its style guide read the same generated stylesheet, so you can change both with one edit.

## Colour in your brand book

[Open the interactive brand sketchbook](https://we3io.github.io/token-kit-starter/), or open `docs/index.html` in the downloaded repository. The grayscale paper uses a dot matrix, with a denser dot pattern inside the comic panels. Pick a panel, add a real brand decision and an example, then choose its ink colour. Saved panels show your content and a text status. The count tracks which sections have content.

Edits stay in your browser. **Download book** exports `content.js`. Place it at `docs/content.js` in your own checkout to supply starting content for other readers. Use a fresh browser profile to see the published starting point without your local edits. The [sketchbook tokens](tokens/sketchbook.tokens.json) control paper, ink, dot matrix spacing and dot size, type families, outlines and the six default panel colours. Run `npm run build` after changing the tokens. The [worksheet](BRAND-GUIDE.md) has prompts for deeper decisions and optional sections.

## Try it in five minutes

1. Download this repository from **Code → Download ZIP** and extract it, or clone it. Open `example/index.html` in your browser. The example works offline with the included stylesheet.
2. Open **Style guide**. Compare its primary link with the one on the example page. Try **Dark theme** on each page and use Tab to see keyboard focus.
3. To change the design, install Node.js 22 or newer. In the repository directory, run `npm ci`. In [the light theme](tokens/light.tokens.json), change the action alias from `{palette.pine}` to `{palette.plum}`.
4. Run `npm run build` and refresh both pages. Their light-theme links and primary actions turn plum together. Switch to dark and the action still uses seafoam. Run `npm run check` to check that the committed stylesheet matches the sources and that text, links, the action label and focus have enough contrast in both themes. Try `{palette.seafoam}` in the light theme to see the check fail.

| Where to look | What you own there |
| --- | --- |
| [Foundations](tokens/foundations.tokens.json) | Palette, font families and spacing values that may serve several roles. |
| [Light theme](tokens/light.tokens.json) · [Dark theme](tokens/dark.tokens.json) | Stable role names for page, text, action, on-action, link and focus. Each theme assigns values by reference. |
| [Build](build.mjs) | Style Dictionary reads one theme with the shared foundations and emits CSS variables. Repeat for the second theme. This build selects the themes explicitly. |
| [Contrast check](contrast.mjs) | The colour pairs a visitor reads together and the contrast each pair needs. |
| [Page styles](example/site.css) | Layout and recipes. The same primary action uses `var(--color-action)` and `var(--color-on-action)` everywhere. |
| [Example page](example/index.html) · [Style guide](example/guide.html) | Two consumers of the [generated stylesheet](example/tokens.css). Edit their content independently. |

## Bring the approach to your own site

Start with a page whose design you want to keep. Pick one repeated decision you can recognise in a second place. Name it by its job, wire both places to the same value, then change it once to prove the connection. If your site already has a theme or CSS variables, map these roles into that system. A small site can begin with a single CSS file. Add a JSON source and build step when you need generated outputs or exchange with other tools.

**Prompt for a site builder or coding assistant**

```text
Use the page I selected as the visual reference. Identify its recurring text, background, action, spacing and typography decisions. Show me the existing values and propose names based on their jobs. Use my site's existing styling system and keep my current appearance. Apply the roles to one page and a small style guide with the same button or link. Tell me which source to edit and show that one change updates both places. Check keyboard focus and text contrast in each theme we actually support.
```

## Make it yours

- **Starting a site?** Fill in the first three sections of the [brand guide worksheet](BRAND-GUIDE.md) using a page you already like. Add optional sections when someone needs the decision.
- **Already have tokens?** Try your released colours, type and spacing on both sample pages with the [existing-kit walkthrough](EXISTING-KIT.md).
- **Growing the kit?** The [field guide](FIELD-GUIDE.md) covers naming roles, adopting one screen at a time, writing a start page for the people and agents who build with the kit, and checking releases for drift.
- **Working with a coding agent?** Point it at [AGENTS.md](AGENTS.md). It covers bringing this approach into a project and the rules for building with a kit.

## Specifications and implementation resources

The Design Tokens Community Group (DTCG) publishes its work through the W3C Community Groups programme. The dated documents below are Final Community Group Reports. They have a different status from a W3C Recommendation.

- **Follow the work and open issues.** [Official GitHub repository](https://github.com/design-tokens/community-group) · [W3C group and report index](https://www.w3.org/community/design-tokens/)
- **Write portable token data.** The Format Module covers groups, types, values and aliases such as `{palette.pine}`. [Format Module 2025.10](https://www.designtokens.org/TR/2025.10/format/)
- **Represent colour explicitly.** The starter uses sRGB components from 0 to 1. [Color Module 2025.10](https://www.designtokens.org/TR/2025.10/color/)
- **Learn how to combine sets for different contexts.** Consult the Resolver Module when theme or brand combinations outgrow the starter’s explicit file selection. [Resolver Module 2025.10](https://www.designtokens.org/TR/2025.10/resolver/)
- **Generate outputs for another platform.** Style Dictionary’s examples show token inputs and build configuration. [Basic GitHub example](https://github.com/style-dictionary/style-dictionary/tree/main/examples/basic) · [Getting started](https://styledictionary.com/getting-started/installation/)

## Licence

A reuse licence for this repository is pending. Linked resources and third-party packages have their own terms.
