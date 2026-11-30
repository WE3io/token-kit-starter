# Channels: email, social, print, slides, video and more

A kit built for websites meets other media quickly. Each one changes what the kit can do: email clients ignore CSS variables, print needs CMYK and bleed, a slide deck travels as one file, and a social post is cropped by the platform. This sheet covers how the kit travels to each channel, the specifications worth knowing and the checks to run there. Figures were checked on 29 November 2026. Platform sizes change often, so check the platform's own help before a campaign.

## How the kit travels

| Channel | What changes | How the kit gets there | Check |
| --- | --- | --- | --- |
| Website or app | Nothing | The generated CSS, linked from a fixed release | `npm run check` and `npm run review` |
| Email | Variables and many CSS features aren't supported | Resolved values, written inline | Test sends to the main clients, in light and dark |
| Social and link previews | Fixed sizes, and the platform crops | HTML templates sized to each format, rendered to images | View at feed size, on a phone |
| Print | CMYK or spot inks, bleed, physical size | Print values stored beside each colour, and a PDF/X export | The printer's proof |
| Slides | One file, often opened on someone else's machine | A theme or template carrying the kit inside it | The app's accessibility checker, then on a projector |
| Video | Time, sound and platform overlays | Title cards and lower thirds from HTML templates | Captions checked by a person |
| Signage and merchandise | Distance, material and the production process | Simplified marks and reduced palettes | A full-size print at viewing distance, and the supplier's proof |

The rule from the [field guide](FIELD-GUIDE.md#adopt-and-release-the-kit) holds: keep editable aliases in source, and generate each channel's format from them. The [catalogue](KIT.md) has the channel pieces: print formats, bleed and safe areas, social sizes and safe zones, slides, email, QR codes and merchandise limits. Never retype values into a channel by hand.

## Email

**Support varies widely.** [Can I email](https://www.caniemail.com/) tracks HTML and CSS support across email clients, in the style of caniuse:

- **CSS variables:** “45.24% supported”. In Gmail, “The var() function is supported, but not the variable declaration” ([CSS variables](https://www.caniemail.com/features/css-variables/), last tested February 2020).
- **SVG images:** 88% full support, and about 10% partial. Gmail's webmail renders them “rasterized in PNG” ([SVG](https://www.caniemail.com/features/image-svg/), tested September 2026).
- **`prefers-color-scheme`:** “41.86% supported”. Apple Mail supports it, Outlook needs extra attributes, and Yahoo, AOL, HEY and Fastmail don't ([prefers-color-scheme](https://www.caniemail.com/features/css-at-media-prefers-color-scheme/), tested March 2023).

So emails take **resolved values, written inline**: export literal colours and sizes from the kit's build, not variables. Use PNG for logos and icons. Load brand fonts with a fallback stack you'd be happy to see, because many clients will show the fallback ([FONTS.md](FONTS.md)).

**Dark mode rewrites your colours.** Litmus sorts email clients into three groups, as of February 2025 ([Litmus](https://www.litmus.com/blog/the-ultimate-guide-to-dark-mode-for-email-marketers)):

| Behaviour | Clients (Litmus, February 2025) |
| --- | --- |
| No colour changes | Apple Mail on macOS, Gmail on desktop, AOL, Yahoo Mail |
| Partial invert | Outlook.com, the Outlook apps for iOS and Android, the Gmail app for Android, Office 365 for Mac |
| Full invert, “the most invasive color scheme” | The Gmail app for iOS, Outlook 2021 and Office 365 for Windows, Windows Mail |

Design for all three:
- Give logos a version that works on dark, or a transparent PNG with a light outline.
- Don't put text in images, where a client can't adjust it.
- Check every send in each group's main client.

**Width.** Design to the width of your sending tool's templates, and check the layout on a phone.

## Social posts and link previews

Sizes from [Sprout Social's guide](https://sproutsocial.com/insights/social-media-image-sizes-guide/) (updated 2 November 2026):

| Format | Size | Notes |
| --- | --- | --- |
| Instagram feed | 1080 × 1080 or 1080 × 1350 px | Portrait is 4:5 |
| Stories and Reels, Instagram and Facebook | 1080 × 1920 px, 9:16 | For Reels, leave 14% (250 px) clear at the top and 20% (340 px) at the bottom for the platform's overlays |
| LinkedIn post | 1200 × 1200 px square, 1200 × 627 px landscape | The guide's own section gives 1200 × 628 |
| X post | 1600 × 900 px | The guide contradicts itself. Check X's help |
| YouTube thumbnail | 1280 × 720 px | The guide also lists larger sizes. Check YouTube Help |

**Link previews.** The Open Graph `og:image` is “An image URL which should represent your object within the graph”. Add `og:image:alt`, “A description of what is in the image (not a caption)” ([Open Graph](https://ogp.me/)). Facebook recommends images “at least 1200 x 630 pixels”, with 600 × 315 as the minimum for the larger preview ([Meta](https://developers.facebook.com/docs/sharing/webmasters/images/)). The favicon and app icon specifications are in [LOGOS.md](LOGOS.md).

**Build social images from the kit.** Make each format an HTML page at its exact size, using the kit's CSS and components, and render it to PNG with headless Chrome. `tools/review.mjs` shows how to drive Chrome. The images then stay on brand when the kit changes, and an agent can produce a set from a spreadsheet of headlines. Keep text large: a post is first seen as a thumbnail in a feed.

## Print

**Bleed and safe area.** Extend the background past the trim edge “to avoid nasty white edges”. Keep text and logos “inside the safe area (to avoid the chop!)” ([MOO](https://www.moo.com/us/business-cards/design-guidelines)). The amount depends on the printer and the product: MOO's standard business card works out to about 2 mm of bleed per side. Always start from the printer's own template.

**Colour for ink.** Screens mix light (RGB). Presses mix ink:

- **Process colour (CMYK)** builds every colour from four inks. Many bright screen colours, especially saturated greens, oranges and blues, can't be matched exactly.
- **Spot colour** is “any color generated by an ink (pure or mixed) that is printed using a single run” ([Wikipedia](https://en.wikipedia.org/wiki/Spot_color)). Brands use spot inks “because the standardized inks can be matched consistently across different presses, print runs, and suppliers”.
- **Colour profiles** describe a printing condition. Fogra publishes the [characterisation data](https://fogra.org/) behind the standard European offset profiles, and a new edition of the offset standard, ISO 12647-2, is being introduced. Ask your printer which profile to convert to.

**Export as PDF/X.** PDF/X is a subset of PDF, standardised as ISO 15930, whose purpose “is to facilitate graphics exchange” ([Wikipedia](https://en.wikipedia.org/wiki/PDF/X)). Ask the printer which version they want:
- **PDF/X-1a:** “all fonts need to be embedded and all images need to be CMYK or spot colors”.
- **PDF/X-4:** allows colour-managed RGB, live transparency and optional content.

**In the token files.** The DTCG Color Module takes its colour spaces from CSS Color 4, which has no CMYK or spot inks. Store each brand colour's print values under `$extensions` on the same token, with a reverse-domain key ([FIELD-GUIDE.md](FIELD-GUIDE.md#grow-past-two-themes)):

```json
"pine": {
  "$value": { "colorSpace": "srgb", "components": [0.12, 0.34, 0.28] },
  "$extensions": {
    "com.example.print": { "cmyk": [80, 30, 65, 40], "spot": "<the ink reference you chose>", "checkedOn": "<proof date>" }
  }
}
```

The CMYK values here are placeholders. Take real ones from a proof on your stock, and record the proof date. Brand books list print values because a screen preview can't be trusted for them.

## Slides

- **Size.** PowerPoint's widescreen setting is 13.333 × 7.5 inches ([Microsoft](https://support.microsoft.com/en-us/office/change-the-size-of-your-slides-040a811c-be43-40b9-8d04-0de5ed79987e)).
- **Carry the kit inside.** A deck is opened on machines that don't have your fonts or files. Build a theme with the kit's colours and text styles, embed the fonts, and test on a machine without them. An HTML deck sent as an attachment should be one file with the kit inlined ([FIELD-GUIDE.md](FIELD-GUIDE.md#adopt-and-release-the-kit)).
- **Accessibility.** [Microsoft's checklist](https://support.microsoft.com/en-us/office/make-your-powerpoint-presentations-accessible-to-people-with-disabilities-6f7772b2-2f33-4bd2-8ca7-dae3b2b3ef25):
  - “Give every slide a unique title.”
  - Check the reading order.
  - Add alternative text to all visuals.
  - Use sufficient contrast, and never colour alone.
  - Use “a larger font size (18pt or larger)” with enough white space.
  - Keep tables simple, with header rows.
  - Run the built-in Accessibility Checker before sending.
- **Projectors wash colours out.** Check the action colour and any thin lines on a real projector or a cheap screen.

## Video

- **Captions are required.** WCAG 1.2.2, Level A: “Captions are provided for all prerecorded audio content in synchronized media” ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html)). Captions identify who is speaking and include meaningful sounds, not only dialogue.
- **Check automatic captions.** “Automatically-generated captions do not meet user needs or accessibility requirements, unless they are confirmed to be fully accurate” ([W3C WAI](https://www.w3.org/WAI/media/av/captions/)). A person checks them, especially names and brand terms.
- **Use WebVTT on the web.** The W3C calls it “the most common format for captions on the web”. A page loads it through the `<track>` element ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API)).
- **Style captions and titles from the kit.** Use its text styles and colours for captions, title cards and lower thirds. Keep them inside the platform's safe zone. Motion follows [MOTION.md](MOTION.md), including the limit on flashes.

## Signage and wayfinding

Distance and lighting decide legibility. In the United States, the ADA standard for signs ([US Access Board, 703.5](https://www.access-board.gov/ada/#ada-703)) requires:
- “Characters and their background shall have a non-glare finish.”
- Characters must contrast with their background, light on dark or dark on light.
- Visual characters must be at least 40 inches (1015 mm) above the floor.
- Character height follows a table set by mounting height and viewing distance. For signs mounted between 40 and 70 inches and read from less than 72 inches away, the minimum is 5/8 inch (16 mm), plus 1/8 inch for every further foot of distance.

Other countries have their own standards. Mock signs up at full size and check them at the real distance and in the real light.

## Merchandise

Printing on fabric, ceramics and other materials limits detail and colour:
- Screen printing and embroidery reproduce each colour separately, so use a reduced palette and a simplified mark. The small-size versions from [LOGOS.md](LOGOS.md) are a good start.
- Thin lines and small text close up or disappear. Ask the supplier for their minimum text height, line weight and number of colours before designing.
- Colours shift on coloured and textured materials. Approve a physical sample, not a screen mock-up.

## Prompt for a coding assistant

```text
We need <asset> for <channel>. Read CHANNELS.md for that channel's limits and the kit's
start page. Build it from the kit's roles and text styles: resolved inline values for email,
an HTML template at the exact size for social images, the print values in $extensions for
print. List anything the channel can't reproduce (fonts, colours, effects) and what you used
instead. Render a proof at real size, and tell me which checks in that channel's section still
need a person or a supplier.
```
