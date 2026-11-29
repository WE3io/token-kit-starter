# Performance and sustainability

A brand is also how fast it arrives. A page that takes five seconds to show its headline, or jumps as fonts and images load, feels careless however good it looks. Every byte also costs energy, on servers, networks and the visitor's device. A token kit makes many of these decisions once: how many font files to load, which image formats and ratios to use, how much motion to run. This sheet covers what to measure, what to budget, and the choices in fonts, images and motion that matter most. Figures were checked on 29 November 2026.

## What to measure

Google's Core Web Vitals are the common yardstick ([web.dev](https://web.dev/articles/vitals)):

| Metric | What it measures | Good |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | When the main content appears: “the render time of the largest image, text block, or video visible in the viewport” ([LCP](https://web.dev/articles/lcp)) | 2.5 s or less |
| Interaction to Next Paint (INP) | How quickly the page responds to taps, clicks and keys | 200 ms or less |
| Cumulative Layout Shift (CLS) | How much the page jumps while loading | 0.1 or less |

Measure at “the 75th percentile of page loads, segmented across mobile and desktop devices”. That means three in four visits must meet the target, not the average visit. A fast laptop on office Wi-Fi tells you little. Test on a mid-range phone with a throttled connection.

**Tools:**
- [PageSpeed Insights](https://pagespeed.web.dev/) shows field data from real Chrome visitors, where there's enough traffic.
- Lighthouse, in Chrome DevTools, gives lab results for one load.
- [WebPageTest](https://www.webpagetest.org/) shows filmstrips and request waterfalls from real devices and locations.

## Set a budget

“A performance budget is a set of limits imposed on metrics that affect site performance” ([web.dev](https://web.dev/articles/performance-budgets-101)). Budgets come in three kinds:
- **Quantities,** such as the maximum size of images or the number of web fonts;
- **Milestone timings,** such as LCP;
- **Rules,** such as a minimum Lighthouse score.

The article's suggested baseline includes “Under 170 KB of critical-path resources (compressed/minified)”.

**For scale:** the median web page weighed 2,652 KB on desktop and 2,311 KB on mobile in October 2024 ([HTTP Archive Web Almanac](https://almanac.httparchive.org/en/2024/page-weight)). This starter's example page is 7.3 KB in total (HTML, CSS and script), or 2.5 KB compressed. A kit doesn't have to be heavy.

Write the budget down with the kit and check it in each release:

| Budget | Starting point |
| --- | --- |
| Web font files on a page | 2 to 4 WOFF2 files, or one variable font per family |
| CSS, compressed | Under 50 KB |
| Hero image, compressed | Under 200 KB at the largest size served |
| LCP, INP and CLS | The good thresholds above, at the 75th percentile on mobile |

Adjust the starting points to your audience and record why.

## Fonts

The [font best practices](https://web.dev/articles/font-best-practices) in short:

- **Use fewer fonts and use WOFF2.** Each family, weight and style is a separate file. A variable font can replace several ([FONTS.md](FONTS.md)).
- **Choose `font-display` on purpose:**
  - `swap` “delays text render the least”, but the text reflows when the font arrives.
  - `optional` is best for performance: the browser keeps the fallback if the font is late.

  Pick a fallback with similar proportions to keep the shift small ([TYPOGRAPHY.md](TYPOGRAPHY.md)).
- **Subset with `unicode-range`,** which “informs the browser which characters a font can be used for”. First check that the licence allows subsetting. A font with a Reserved Font Name must be renamed if you subset it ([FONTS.md](FONTS.md)). `npm run assets` flags those.
- **Be careful with preload.** Preloading the main text font can help LCP, but “preload ignores unicode-range declarations”, so you can end up downloading a subset the page doesn't need.

## Images and video

From [Choose the right image format](https://web.dev/articles/choose-the-right-image-format):

- **Use vectors for marks.** SVG suits “logos, text, or icons”.
- **Use modern formats for photos:** “Use JPEG, lossy WebP, or AVIF.” WebP and AVIF “should be used where possible”.
- **Use video for animation:** “Do you need animation? Use `<video>` elements.” Don't use animated GIFs.
- **Serve the right size.** Use responsive images with `srcset`, and set `width` and `height` or `aspect-ratio`, so the page doesn't jump ([PHOTOGRAPHY.md](PHOTOGRAPHY.md#delivery)).
- **Keep text out of images.** “If the image asset contains text, stop and reconsider.”
- **Lazy-load below the fold, never the LCP image.** The hero should load first, with `fetchpriority="high"` if it's the largest element. Fetch priority has been in every major browser since October 2024.

## Motion and scripts

- **Keep motion in CSS.** Animate `transform` and `opacity`, which the browser can run without redoing layout ([MOTION.md](MOTION.md)). A scroll or animation library adds script that every visitor downloads and runs.
- **Ship less JavaScript.** Most of the controls in [COMPONENTS.md](COMPONENTS.md) are native elements first, because a native `<dialog>`, `<details>` or popover needs no script to work.
- **Long tasks hurt INP.** Heavy work on a click, such as rendering a chart or validating a large form, should be split up or deferred.

## Sustainability

The W3C's [Web Sustainability Guidelines](https://www.w3.org/TR/web-sustainability-guidelines/) (a Group Note Draft, dated 16 October 2026) cover the same ground from the environmental side. Several map directly onto a token kit:

- **2.8 Use a design system for interface consistency.** Reused components mean less code, and fewer one-off assets.
- **2.9 Optimize media to reduce resource use.**
- **2.10 Ensure animation is proportionate and easy to control.**
- **2.11 Use optimized web typography.**
- **5.24 Define performance, environmental, and human budgets.**

Performance and sustainability point the same way: fewer, smaller, well-chosen files.

## In the kit

- **Font tokens decide what loads.** Each family and weight in the kit is a file that some page will request. Keep the type system's weights to the ones the scale uses ([TYPOGRAPHY.md](TYPOGRAPHY.md)).
- **Image tokens fix the ratios** and so prevent layout shift. Record the widths the build should generate beside them.
- **Motion tokens with a reduced-motion context** let one switch turn movement down everywhere ([MOTION.md](MOTION.md)).
- **Keep the budget beside the release notes,** and compare it with the last release, as you compare screenshots ([FIELD-GUIDE.md](FIELD-GUIDE.md#adopt-and-release-the-kit)).

**Prompt for a coding assistant**

```text
Read PERFORMANCE.md and our budget. Measure <page> with Lighthouse in mobile mode and list
LCP, CLS, total transfer size, and the size and number of font, image and script files. Name
the LCP element. For each budget line, say pass or fail. For each failure, propose the smallest
change that fixes it, such as fewer font weights, an AVIF hero with srcset, an aspect ratio on
images, or native elements in place of a script. Don't remove a brand font or an image without
asking me.
```
