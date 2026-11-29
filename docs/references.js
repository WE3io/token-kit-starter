// Topic IDs match manual.js. Each source has one home here.
const referenceGroups = [
  { name: "Brand strategy and writing", entries: [
    { publisher: "Map & Fire", title: "Brand Guide (2022)",
      url: "https://mapandfire.com/wp-content/uploads/2016/08/map-and-fire-brand-guide-2022.pdf",
      topics: ["audiences", "value", "positioning", "voice", "photography"], note: "A worked guide moving from customer situations and benefits to messages, tone and image choices." },
    { publisher: "Map & Fire", title: "Brand foundations",
      url: "https://mapandfire.com/blog/how-to-make-sense-and-use-of-your-brands-core-purpose-vision-mission-and-values/",
      topics: ["purpose", "mission", "vision", "values"], note: "Distinguishes the lasting purpose of a business, its present work, its intended future and the values that guide decisions." },
    { publisher: "StoryBrand", title: "Messaging field guide",
      url: "https://storybrand.com/storybrand-your-business-field-guide/",
      topics: ["about", "positioning", "onramp"], note: "Frames a message around the customer’s goal and the next action the business invites them to take." },
    { publisher: "IDEO.org Design Kit", title: "Define your audience",
      url: "https://www.designkit.org/methods/define-your-audience.html",
      topics: ["audiences"], note: "Prompts for identifying people affected by a design decision." },
    { publisher: "Nielsen Norman Group", title: "Empathy mapping",
      url: "https://www.nngroup.com/articles/empathy-mapping/",
      topics: ["audiences"], note: "A way to organise what customers say, think, do and feel." },
    { publisher: "Strategyzer", title: "Value Proposition Canvas",
      url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
      topics: ["value", "positioning"], note: "A worksheet relating an offer to the jobs and outcomes a customer cares about." },
    { publisher: "IDEO.org Design Kit", title: "How might we?",
      url: "https://www.designkit.org/methods/how-might-we.html",
      topics: ["purpose"], note: "Turns a finding from research into a question a team can explore." },
    { publisher: "IDEO.org Design Kit", title: "Storyboard",
      url: "https://www.designkit.org/methods/storyboard.html",
      topics: ["vision"], note: "Uses a sequence of scenes to explore a person’s experience." },
    { publisher: "IDEO.org Design Kit", title: "Get feedback",
      url: "https://www.designkit.org/methods/get-feedback.html",
      topics: ["mission", "values", "value"], note: "Guidance for learning from someone’s response to an idea." },
    { publisher: "Mailchimp", title: "Voice and tone",
      url: "https://styleguide.mailchimp.com/voice-and-tone/",
      topics: ["voice", "vocabulary"], note: "Shows how tone can shift with the reader’s situation." },
    { publisher: "GOV.UK", title: "Writing for GOV.UK",
      url: "https://www.gov.uk/guidance/content-design/writing-for-gov-uk",
      topics: ["about", "voice", "vocabulary"], note: "Editorial guidance for writing information that people can find and use." },
  ] },
  { name: "Marks, colour and imagery", entries: [
    { publisher: "Inkscape", title: "Prepare a vector master",
      url: "https://inkscape.org/",
      topics: ["logos"], note: "Use the vector editor to tidy your master artwork, fit the page to the drawing and export a clean logo." },
    { publisher: "Maskable.app", title: "Preview icon crops",
      url: "https://maskable.app/",
      topics: ["logos", "profiles"], note: "Open your icon and compare the safe area with circular, rounded and other app-icon masks." },
    { publisher: "Starter field guide", title: "Icons that extend cleanly",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/ICONS.md",
      topics: ["icons"], note: "The starter’s guide to icon libraries and licences, writing a style down as a seed, and extending it with an LLM." },
    { publisher: "Starter field guide", title: "One colour, duotone and blend",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/ICONS.md#one-colour-duotone-and-blend",
      topics: ["icons", "colour"], note: "A tested pattern for icons coloured by theme tokens, including a gradient between two palettes." },
    { publisher: "Heroicons", title: "Outline family used in the contact sheet",
      url: "https://github.com/tailwindlabs/heroicons/tree/v2.2.0/optimized/24/outline",
      topics: ["icons"], note: "The three worked examples come from the 24-unit outline set in release 2.2.0." },
    { publisher: "Lucide", title: "Icon design guide",
      url: "https://lucide.dev/guide/design/icon-design-guide",
      topics: ["icons"], note: "A precise public specification for a 24-pixel, 2-pixel-stroke icon style." },
    { publisher: "Iconify", title: "Icon search API",
      url: "https://iconify.design/docs/api/",
      topics: ["icons", "evidence"], note: "Searches over 300,000 open source icons from more than 200 sets, with each set’s licence." },
    { publisher: "IBM Design Language", title: "Logo usage",
      url: "https://www.ibm.com/design/language/ibm-logos/8-bar/",
      topics: ["logos", "profiles", "stickers", "hoodie"], note: "A worked example of mark variants, clear space and placement." },
    { publisher: "Starter field guide", title: "Logos that hold up everywhere",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md",
      topics: ["logos"], note: "The starter’s guide to what a logo section decides, with strong public examples, classic manuals and tools." },
    { publisher: "Starter field guide", title: "Icons and link previews",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#icons-and-link-previews",
      topics: ["logos", "profiles", "website", "signatures"], note: "Favicon, app icon, avatar, email and link-preview specifications in one place." },
    { publisher: "Starter field guide", title: "Generating logo ideas with AI",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#generating-logo-ideas-with-ai",
      topics: ["logos"], note: "A careful way to explore marks with image models, then redraw them and check that they’re yours." },
    { publisher: "Starter field guide", title: "Colour palettes that work as a system",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/COLOUR.md",
      topics: ["colour"], note: "The starter’s guide to palette layers, OKLCH ramps, roles and “on” colours, with a worked example." },
    { publisher: "Starter field guide", title: "Colour tools",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/COLOUR.md#tools",
      topics: ["colour", "evidence"], note: "Tools for exploring the colour wheel, building ramps, checking contrast and simulating colour blindness." },
    { publisher: "W3C WAI", title: "Contrast for text",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
      topics: ["colour", "accessibility"], note: "The contrast criterion behind the regular-text reading in the palette exercise." },
    { publisher: "W3C WAI", title: "Non-text contrast",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html",
      topics: ["colour", "accessibility"], note: "How to check meaningful visual cues against adjacent colours." },
    { publisher: "Radix Colors", title: "Understanding the scale",
      url: "https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale",
      topics: ["colour"], note: "A 12-step scale in which every step has a defined job, from app background to high-contrast text." },
    { publisher: "IBM Carbon", title: "Colour roles",
      url: "https://carbondesignsystem.com/elements/color/overview/",
      topics: ["colour"], note: "Shows how a design system assigns colours to recurring interface jobs." },
    { publisher: "WebAIM", title: "Contrast checker",
      url: "https://webaim.org/resources/contrastchecker/",
      topics: ["colour", "evidence"], note: "Measures contrast between a foreground and background colour." },
    { publisher: "Starter field guide", title: "Photography with a point of view",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/PHOTOGRAPHY.md",
      topics: ["photography"], note: "The starter’s guide to art direction, treatments coloured from tokens, open sources an agent can search and image provenance." },
    { publisher: "Starter field guide", title: "Layers over images",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/PHOTOGRAPHY.md#layers-over-images",
      topics: ["photography"], note: "Recipes for selective focus, frosted lettering panels, tint and other layers, with guidance on checking the result." },
    { publisher: "Starter field guide", title: "Free and open photo sources",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/PHOTOGRAPHY.md#free-and-open-sources",
      topics: ["photography", "evidence"], note: "Licences and API rules for Unsplash, Pexels, Pixabay, Openverse, museum collections and NASA, with tested keyless searches." },
    { publisher: "Nielsen Norman Group", title: "Photos as web content",
      url: "https://www.nngroup.com/articles/photos-as-web-content/",
      topics: ["photography"], note: "Evidence that people skip generic stock photos and look at real people and products." },
    { publisher: "Openverse", title: "Openly licensed images",
      url: "https://openverse.org/",
      topics: ["photography"], note: "Search across openly licensed and public-domain images, filterable by licence." },
    { publisher: "IBM Design Language", title: "Photography",
      url: "https://www.ibm.com/design/language/photography/overview/",
      topics: ["photography"], note: "Art direction for photographic subjects and composition." },
    { publisher: "IBM Design Language", title: "Illustration",
      url: "https://www.ibm.com/design/language/illustration/overview/",
      topics: ["illustration", "graphics"], note: "Examples of a consistent illustration style across subjects." },
    { publisher: "Starter field guide", title: "Layout and spacing from one geometry",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/LAYOUT.md",
      topics: ["layout", "website"], note: "The starter’s guide to 12-column grids, the frame around a page, one spacing scale and space inside and around components." },
    { publisher: "Starter field guide", title: "A 4, 8 and 12 column grid",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/LAYOUT.md#worked-example-a-4-8-and-12-column-grid-for-this-starter",
      topics: ["layout", "evidence"], note: "Grid CSS with named spans, subgrid cards and a full-bleed band, checked at three widths." },
    { publisher: "Utopia", title: "Fluid space calculator",
      url: "https://utopia.fyi/space/calculator/",
      topics: ["layout"], note: "Spacing steps and pairs that grow smoothly between a small and a large screen." },
    { publisher: "Every Layout", title: "Layout primitives",
      url: "https://every-layout.dev/",
      topics: ["layout"], note: "Stack, Box, Center, Cluster, Sidebar, Switcher and other intrinsic layouts that need few breakpoints." },
    { publisher: "IBM Design Language", title: "Layout studies",
      url: "https://www.ibm.com/design/language/layout/overview/",
      topics: ["graphics", "layout", "decks", "journals"], note: "Shows how a grid organises a composition." },
    { publisher: "GIMP", title: "Crop and resize an image",
      url: "https://www.gimp.org/tutorials/GIMP_Quickies/",
      topics: ["photography", "profiles", "social"], note: "Illustrated instructions for cropping, resizing and exporting a picture." },
  ] },
  { name: "Type and lettering", entries: [
    { publisher: "Starter field guide", title: "Finding fonts with character",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/FONTS.md",
      topics: ["fonts"], note: "The starter’s guide to finding and comparing type families." },
    { publisher: "Fonts In Use", title: "Type in context",
      url: "https://fontsinuse.com/",
      topics: ["fonts"], note: "An archive of published typography showing letterforms in context." },
    { publisher: "Indian Type Foundry", title: "Fontshare",
      url: "https://www.fontshare.com/",
      topics: ["fonts"], note: "A family catalogue with specimens for auditioning a face." },
    { publisher: "Wakamai Fondue", title: "Font inspector",
      url: "https://wakamaifondue.com/",
      topics: ["fonts", "science"], note: "An inspector for exploring the features of a font file." },
    { publisher: "Starter field guide", title: "Typography that stays consistent",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/TYPOGRAPHY.md",
      topics: ["typography", "fonts"], note: "The starter’s guide to choosing families for a purpose, building a scale and turning it into text styles and tokens." },
    { publisher: "Starter field guide", title: "A fluid scale that survives zoom",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/TYPOGRAPHY.md#worked-example-a-fluid-scale-for-this-starter",
      topics: ["typography", "evidence"], note: "A worked fluid scale for the example page, checked against the 2.5× rule for 200% zoom." },
    { publisher: "Utopia", title: "Fluid type calculator",
      url: "https://utopia.fyi/type/calculator/",
      topics: ["typography"], note: "Defines a type scale for small and large screens and interpolates between them with clamp()." },
    { publisher: "IBM Design Language", title: "Type scale",
      url: "https://www.ibm.com/design/language/typography/type-scale/",
      topics: ["typography", "posters"], note: "Specimens showing relationships between sizes and weights." },
    { publisher: "U.S. Web Design System", title: "Typography",
      url: "https://designsystem.digital.gov/components/typography/",
      topics: ["typography", "layout", "letterhead"], note: "Guidance on readable paragraphs, spacing and line length." },
    { publisher: "Starter field guide", title: "Prepare and deliver web fonts",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/FONTS.md#turn-a-font-into-web-fonts",
      topics: ["fonts"], note: "The starter’s notes on preparing files for delivery on the web." },
    { publisher: "Starter field guide", title: "Design a new family",
      url: "https://github.com/WE3io/token-kit-starter/blob/main/FONTS.md#when-nothing-fits-make-your-own",
      topics: ["fonts"], note: "A starting point for a custom family when an existing face cannot meet the brief." },
  ] },
  { name: "Print, objects and communication", entries: [
    { publisher: "MOO", title: "Business card templates",
      url: "https://www.moo.com/us/business-cards/design-guidelines",
      topics: ["business-cards", "contact"], note: "Supplier templates with business card sizes and safe areas." },
    { publisher: "Adobe InDesign", title: "Printer’s marks and bleed",
      url: "https://helpx.adobe.com/indesign/using/printers-marks-bleeds.html",
      topics: ["business-cards", "letterhead", "posters", "stickers", "bottle", "journals"], note: "A guide to print marks, trim and bleed." },
    { publisher: "DENSO WAVE", title: "Planning a QR code area",
      url: "https://www.qrcode.com/en/howto/code.html",
      topics: ["contact"], note: "Space and size considerations for a printed QR code." },
    { publisher: "Printful", title: "Preparing embroidery artwork",
      url: "https://help.printful.com/hc/en-us/articles/50263985175953-How-should-I-prepare-my-design-for-embroidery",
      topics: ["hoodie"], note: "Artwork preparation for an embroidered design." },
    { publisher: "Printful", title: "Bottle mockups",
      url: "https://www.printful.com/custom-water-bottles",
      topics: ["bottle"], note: "Product examples for exploring placement on a curved surface." },
    { publisher: "Can I Email", title: "Email support tables",
      url: "https://www.caniemail.com/",
      topics: ["signatures"], note: "Compatibility tables for features used in email." },
    { publisher: "W3C WAI", title: "Accessible presentations",
      url: "https://www.w3.org/WAI/teach-advocate/accessible-presentations/",
      topics: ["decks"], note: "Guidance for making slides and their accompanying talk accessible." },
  ] },
  { name: "Interface design and accessibility", entries: [
    { publisher: "GOV.UK Design System", title: "Button examples",
      url: "https://design-system.service.gov.uk/components/button/",
      topics: ["onramp", "website", "components"], note: "Examples of action labels, variants and button behaviour." },
    { publisher: "IBM Carbon", title: "Motion",
      url: "https://carbondesignsystem.com/elements/motion/overview/",
      topics: ["motion"], note: "Examples of motion used to communicate interface changes." },
    { publisher: "MDN", title: "Reduced motion",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion",
      topics: ["motion", "interaction"], note: "Documents the media query for a reader’s reduced-motion preference." },
    { publisher: "W3C WAI", title: "Images tutorial",
      url: "https://www.w3.org/WAI/tutorials/images/",
      topics: ["illustration", "social"], note: "Guidance on text alternatives for images in different contexts." },
    { publisher: "W3C WAI", title: "Functional images",
      url: "https://www.w3.org/WAI/tutorials/images/functional/",
      topics: ["logos", "icons", "signatures"], note: "Explains how to describe images used as links or controls." },
    { publisher: "W3C WAI", title: "Describing complex images",
      url: "https://www.w3.org/WAI/tutorials/images/complex/",
      topics: ["evidence"], note: "Shows ways to provide the meaning and data behind a complex image." },
    { publisher: "W3C WAI", title: "Interaction patterns",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/",
      topics: ["icons", "components", "interaction", "accessibility"], note: "Keyboard behaviour and accessible names for common interactive patterns." },
    { publisher: "MDN", title: "MathML",
      url: "https://developer.mozilla.org/en-US/docs/Web/MathML",
      topics: ["science"], note: "Documentation for representing mathematical notation on the web." },
    { publisher: "W3C WAI", title: "Easy Checks",
      url: "https://www.w3.org/WAI/test-evaluate/easy-checks/",
      topics: ["website", "accessibility"], note: "First checks for reviewing the accessibility of a page." },
  ] },
  { name: "Design tokens", entries: [
    { publisher: "Design Tokens Community Group", title: "Design tokens community repository",
      url: "https://github.com/design-tokens/community-group",
      topics: ["colour", "components"], note: "The community repository for design token specifications, proposals and discussions." },
  ] },
];

function renderReferences(topicId) {
  const filter = $('reference-topic');
  const topic = topics.find(item => item.id === topicId);
  if (!filter.options.length) {
    filter.add(new Option('All topics',''));
    for (const chapter of chapters) {
      const group = document.createElement('optgroup');
      group.label = chapter.name;
      for (const item of chapter.topics) group.append(new Option(item.name,item.id));
      filter.append(group);
    }
    filter.onchange = () => {
      location.hash = filter.value ? 'references/' + filter.value : 'references';
    };
  }
  filter.value = topic?.id || '';
  const back = $('reference-return');
  back.hidden = !topic;
  if (topic) {
    const chapter = chapters.find(item => item.topics.includes(topic));
    back.href = '#' + chapter.id + '/' + topic.id;
    back.textContent = '← ' + topic.name;
  }
  const catalogue = $('reference-list');
  catalogue.replaceChildren();
  let count = 0;
  for (const group of referenceGroups) {
    const entries = group.entries.filter(entry => !topic || entry.topics.includes(topic.id));
    if (!entries.length) continue;
    const section = el('section');
    section.append(el('h3',group.name));
    const list = el('ul');
    for (const entry of entries) {
      const row = el('li');
      const link = el('a',entry.title);
      link.href = entry.url;
      row.append(el('small',entry.publisher),link,el('p',entry.note));
      list.append(row);
    }
    count += entries.length;
    section.append(list);
    catalogue.append(section);
  }
  $('reference-count').textContent = count + (count === 1 ? ' reference' : ' references');
}
