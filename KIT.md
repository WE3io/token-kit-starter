# The kit catalogue

A token kit defines a brand's elements in a standard, succinct and generic way: the Lego bricks. An LLM can then build new components from them, with nuance and novelty, without leaving the brand's rules.

The [catalogue](catalogue/) lists every piece a kit can have, once. A project doesn't research its kit from scratch. It takes the pieces its scenario needs and fills them with the decisions made in the sketchbook. The format details were checked on 30 November 2026.

## Built on the standard

The catalogue is written in the W3C Design Tokens Community Group format, [2025.10](https://www.designtokens.org/TR/2025.10/). The report has three modules, and the catalogue uses each one:

| Module | What the catalogue uses |
| --- | --- |
| [Format](https://www.designtokens.org/TR/2025.10/format/) | All seven types (colour, dimension, font family, font weight, duration, cubic Bézier and number) and all six composites (stroke style, border, transition, shadow, gradient and typography). Groups carry `$type`, `$description` and `$extensions`. Aliases connect the tiers. `$root` gives each hue the brand's own colour, `$extends` makes a variant from another component, and `$deprecated` retires a token. |
| [Color](https://www.designtokens.org/TR/2025.10/color/) | OKLCH values with a hex fallback, numbered ramps from 100 to 950, and the module's three categories (base, alias and component) as the catalogue's three tiers. |
| [Resolver](https://www.designtokens.org/TR/2025.10/resolver/) | Sets for the parts every combination shares, and modifiers for brand, theme (with a more-contrast variant) and motion. `catalogue.resolver.json` puts them in order. |

**Where the format is strict:**
- Dimensions take only `px` or `rem`. So letter spacing is in `rem`, and print sizes are in `px` at 96 per inch, with millimetres kept in `$extensions`.
- The report marks several composite types, including stroke style, border, transition and typography, as open for feedback. Expect small changes in a later version.

## Three tiers

| Tier | Holds | Example | Rule |
| --- | --- | --- | --- |
| **Base** | Raw values: palette ramps, type, space, radius, shadows, motion, icon and logo sizes, channel sizes | `palette.primary.700` | Only roles read the palette. |
| **Alias** | Roles named by their job, per theme. Text styles. The focus ring. | `color.action`, `text.body` | Pages and components read these. |
| **Component** | Recipes built from roles | `button.primary.background` | Components read roles, never the palette. A variant uses `$extends`. |

## Pieces and scenarios

Every piece names the scenarios that need it and the sketchbook page that decides it. Run `npm run kit` to list them all.

| Scenario | Include it when | Adds |
| --- | --- | --- |
| **core** | Always | Palette, type, space, layout, radius, borders, strokes, motion, icons, logo sizing, image ratios and treatments, colour roles, text styles, the focus ring, fluid web type |
| **product** | The book's product chapter is in use | Breakpoints, target sizes, shadows, opacity, layers, and components such as the button, input and card |
| **data** | There are charts or dashboards | Chart colours (categorical and sequential), checked with `npm run palette` |
| **print** | Cards, letterhead or posters are on the list | Page sizes and bleed |
| **email** | Emails or signatures are on the list | Width and a fallback font stack |
| **social** | Social posts or profiles are on the list | Canvas sizes |
| **slides** | Decks are on the list | Canvas size |
| **family** | The book has more than one brand | A brand modifier. Each brand overrides its hues, and roles and components follow. |
| **modes** | People need more contrast | A more-contrast variant of each theme |

Reduced motion is part of core, because every kit that moves should honour it.

## Modes

The resolver layers sets and modifiers in order:
1. base;
2. brand;
3. motion;
4. shared roles;
5. theme;
6. components;
7. channels.

With two brands, four theme variants and two motion settings, that's 16 combinations. `npm run kit` resolves and checks every one.

## Names

- **Groups by kind:** `palette`, `font`, `space`, `radius`, `color`, `text`, `button`. Names are in camelCase.
- **Ramps are numbered** from 100, the lightest, to 950, the darkest, as the Color module suggests. `$root` holds the brand's own colour for each hue.
- **Roles are named by job,** never by value: `color.action`, not `color.green`.
- **Components name their parts:** `background`, `text`, `border`, `radius`, `paddingInline`, `type`, `transition`.
- **Metadata lives in one place:** `$extensions["io.github.we3io.kit"]` on each piece, with `piece`, `tier`, `scenarios`, `decidedBy` (sketchbook page IDs) and `optional`.

## Making new components

The point of a kit is what an LLM can build with it. A new component is a new recipe from existing pieces:

1. **Start from roles and text styles,** never the palette.
2. **Compose.** Choose a colour role, a radius, space, a shadow, a transition and a text style.
3. **Make a variant with `$extends`** instead of copying a component.
4. **If a piece is missing,** use the nearest one and say so. Add a piece when the need recurs, and retire one with `$deprecated`.
5. **Run `npm run kit`.**

For example, a Field Notes "trail badge" doesn't exist in the catalogue, but every part of it does:

```json
"badge": {
  "background": { "$type": "color", "$value": "{color.accent}" },
  "text": { "$type": "color", "$value": "{color.onAccent}" },
  "radius": { "$type": "dimension", "$value": "{radius.pill}" },
  "paddingInline": { "$type": "dimension", "$value": "{space.2}" },
  "type": { "$type": "typography", "$value": "{text.caption}" }
}
```

It's new, it's on brand, and it works in every theme and mode without extra work.

## From the book to the kit

Each piece's `decidedBy` names the sketchbook pages whose decisions fill it:
- the Colour palette page fills `palette`;
- Font families fills `font.family`;
- On-ramps decides what the `action` role is for.

A project's kit holds the pieces its scenarios need, and fills them as decisions land.

## Check it

`npm run kit` reads a resolver document and resolves every combination. It checks:
- names;
- every type and composite against the format's rules;
- aliases, `$root`, `$extends` and `$deprecated`;
- the contrast of the colour roles in every theme.

Then it lists the pieces and modes. Point it at a project's resolver with `npm run kit -- path/to/kit.resolver.json`.
