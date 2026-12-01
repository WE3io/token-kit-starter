// Editorial prompts are separate from project-owned answers in content.js.
const chapters = [
  {
    "id": "direction",
    "name": "Direction",
    "brief": "Define why you exist, what you do today and the future you want to help create.",
    "art": "direction",
    "topics": [
      {
        "id": "purpose",
        "name": "Purpose",
        "purpose": "The human need that makes your work worth doing. It gives you a reason to turn some opportunities down.",
        "start": "Think of a time this work mattered to one person. What would still matter if your current offering disappeared?",
        "label": "Why we exist",
        "detail": "What that changes for someone",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#direction-purpose-mission-vision-and-values",
          "https://github.com/WE3io/token-kit-starter/blob/main/references/brand-strategy-study.md#direction",
          "https://github.com/WE3io/token-kit-starter/blob/main/BRAND-GUIDE.md#work-from-a-conversation-to-a-brand-decision"
        ]
      },
      {
        "id": "mission",
        "name": "Mission",
        "purpose": "A plain account of your work today. It helps someone recognise what they can actually come to you for.",
        "start": "Recall a recent delivery. Name who came to you, what you did together and the benefit they could see. Turn that into a sentence you could say aloud.",
        "label": "What we do today",
        "detail": "One real example",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#direction-purpose-mission-vision-and-values",
          "https://github.com/WE3io/token-kit-starter/blob/main/BRAND-GUIDE.md#work-from-a-conversation-to-a-brand-decision",
          "https://github.com/WE3io/token-kit-starter/blob/main/references/brand-strategy-study.md#direction"
        ]
      },
      {
        "id": "vision",
        "name": "Vision",
        "purpose": "A picture of a future your audience could experience. Use it to decide which work moves you in the right direction.",
        "start": "Imagine your work has succeeded over several years. Describe an ordinary moment that would feel different for the people you serve.",
        "label": "The future we want",
        "detail": "A sign we are getting closer",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#direction-purpose-mission-vision-and-values",
          "https://github.com/WE3io/token-kit-starter/blob/main/BRAND-GUIDE.md#work-from-a-conversation-to-a-brand-decision",
          "https://github.com/WE3io/token-kit-starter/blob/main/references/brand-strategy-study.md#direction"
        ]
      },
      {
        "id": "values",
        "name": "Values",
        "purpose": "Principles that guide choices when two good options compete.",
        "start": "Pick a decision where two good options competed. Write what you chose, what it cost and the principle behind it, as a behaviour someone could repeat. Put a competitor’s name on it: if it still fits, as “integrity” or “excellence” would, it isn’t yours yet.",
        "label": "A principle we act on",
        "detail": "What it looks like in a difficult choice",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#direction-purpose-mission-vision-and-values",
          "https://github.com/WE3io/token-kit-starter/blob/main/BRAND-GUIDE.md#work-from-a-conversation-to-a-brand-decision",
          "https://github.com/WE3io/token-kit-starter/blob/main/CRAFT.md#from-strategy-to-expression"
        ]
      },
      {
        "id": "about",
        "name": "About us",
        "purpose": "A short introduction others can repeat accurately.",
        "start": "Write the plain facts: who you are, what you do, where and since when. Add one detail from how it began that helps a newcomer picture the work. Could a journalist quote it as it stands?",
        "label": "Brand or project name",
        "detail": "Our introduction",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#how-the-pages-fit-together",
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#writing-for-translation-and-other-scripts",
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#plain-language"
        ]
      }
    ]
  },
  {
    "id": "position",
    "name": "Position & message",
    "brief": "Explain who is choosing you, what they need and how they can begin.",
    "art": "voice",
    "topics": [
      {
        "id": "audiences",
        "name": "Audience",
        "purpose": "A sketch of the person making a decision and the situation that brings them to you.",
        "start": "Start with one recent conversation and describe a moment, not a demographic. Record the situation, what motivates the person and the outcome they want, in their own words with identifying details removed. Mark each guess as a question for the next conversation.",
        "label": "Who we serve first",
        "detail": "What brings them here",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#audience-a-person-in-a-situation",
          "https://github.com/WE3io/token-kit-starter/blob/main/references/brand-strategy-study.md#audience-value-and-positioning",
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#in-the-kit"
        ]
      },
      {
        "id": "value",
        "name": "Value & evidence",
        "purpose": "A concrete benefit gives a promise meaning. Evidence helps a reader decide whether to trust it.",
        "start": "Name the outcome your audience cares about, in the most precise word you can find. Pair it with evidence they could inspect or experience for themselves: something to try, a photograph of the real thing or a number with its source. Leave out any claim your evidence doesn’t support.",
        "label": "What improves",
        "detail": "What supports that claim",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#value-and-evidence",
          "https://github.com/WE3io/token-kit-starter/blob/main/references/brand-strategy-study.md#audience-value-and-positioning",
          "https://github.com/WE3io/token-kit-starter/blob/main/DATA.md#uncertainty-and-gaps"
        ]
      },
      {
        "id": "positioning",
        "name": "Positioning",
        "purpose": "Your place among the alternatives someone already considers, including doing the job themselves.",
        "start": "Fill in: For [who, in what situation], [your name] is a [category] that [key benefit]. Unlike [what they do today, even nothing], it [difference]. Put a competitor’s name in it: if it still reads true, it isn’t positioning yet.",
        "label": "When to choose us",
        "detail": "The alternative and the difference",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#positioning",
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#messages",
          "https://github.com/WE3io/token-kit-starter/blob/main/references/brand-strategy-study.md#audience-value-and-positioning"
        ]
      },
      {
        "id": "onramp",
        "name": "On-ramps",
        "purpose": "A first step someone can take from interest to action. Its job is to make the next move feel clear and manageable.",
        "start": "Choose a visitor who is unsure where to begin and offer one small, safe first step rather than a generic “Sign up”. Write the exact link or button label and describe what happens immediately after they use it.",
        "label": "First action in the visitor’s words",
        "detail": "What happens next",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/STRATEGY.md#on-ramps-the-first-step",
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#buttons",
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#links"
        ]
      }
    ]
  },
  {
    "id": "writing",
    "name": "Voice & writing",
    "brief": "Give the brand words that sound like it, especially when someone needs help.",
    "art": "type",
    "topics": [
      {
        "id": "voice",
        "name": "Tone of voice",
        "purpose": "Your voice stays the same everywhere, while your tone changes with the reader’s situation. Written principles and examples help the next writer sound like you.",
        "start": "Write three or four voice principles in a “this, not that” form, such as “warm, not chummy”. Rewrite one real line for each, before and after. Then write the same message as a welcome and as an error: the voice stays, the tone changes, and being clear matters more than being entertaining.",
        "label": "A writing principle",
        "detail": "The line we would publish",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#write-the-voice-down",
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#voice-and-tone",
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#errors"
        ]
      },
      {
        "id": "vocabulary",
        "name": "Vocabulary",
        "purpose": "Shared terms make it easier for people to recognise the same thing in different places.",
        "start": "List the words your brand uses and the words it avoids, including product names and how to write them. Start with a term your team uses internally: record what a customer says instead and show it in a sentence. Add words that introduce an opinion, such as “easy” and “simple”, to the avoid list.",
        "label": "Preferred wording",
        "detail": "In a sentence",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#write-the-voice-down",
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#inclusive-language",
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#writing-for-translation-and-other-scripts"
        ]
      }
    ]
  },
  {
    "id": "visual",
    "name": "Visual identity",
    "brief": "Collect the actual ingredients of the identity and show how they work together.",
    "art": "colour",
    "topics": [
      {
        "id": "craft",
        "name": "Mood & craft",
        "purpose": "Give the next designer an eye for what belongs. Which quality in a reference would you keep, and where would you draw the line?",
        "start": "Collect 8–15 references and annotate the detail you would borrow from each. Name three to five tensions, one bold move and the examples that show where the direction goes too far.",
        "label": "The one bold move",
        "detail": "Why this move fits the brand",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/CRAFT.md#write-taste-down",
          "https://github.com/WE3io/token-kit-starter/blob/main/CRAFT.md#the-defaults-to-avoid",
          "https://github.com/WE3io/token-kit-starter/blob/main/CRAFT.md#keeping-agents-from-being-formulaic"
        ]
      },
      {
        "id": "logos",
        "name": "Logos & marks",
        "purpose": "Can you recognise your brand in a browser tab? Compare the same artwork in a page header and a 16-pixel favicon on two backgrounds.",
        "start": "Put your full logo in the header and the tab, on both backgrounds. If the lettering disappears at 16 pixels, try the symbol alone. Record which lockup and colour version works at each size and background, and the smallest size where it still reads.",
        "label": "Name or variant",
        "detail": "Usage and master file",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#what-a-logo-section-decides",
          "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#icons-and-link-previews",
          "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#accessibility"
        ]
      },
      {
        "id": "colour",
        "name": "Colour palette",
        "purpose": "A brand decides its colours as a set: a primary that leads, a neutral tinted toward it that fills most of every screen, a secondary that widens the range, and an accent for highlights. Judged together, each one earns its place. Status and chart colours stay separate.",
        "start": "Build the set in four steps, and check each one before the next. 1. Primary: the colour people recognise you by. Mix its scale and check it at 4.5:1 for text and 3:1 for icons on both pages. 2. Neutral: tint a grey toward the primary, and choose the light and dark pages from it. 3. Secondary: pick from the colour-wheel partners for quieter sections and illustration, and check it stays distinct from the primary for people with colour-vision deficiencies. 4. Accent: a contrasting colour for highlights, which can be the action colour. Check the balance: about 60% neutral, 30% primary, 10% accent. Tell your LLM each colour’s job.",
        "label": "Palette notes",
        "detail": "Additional colour roles and hex values, one per line",
        "kind": "palette",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/COLOUR.md",
          "https://github.com/WE3io/token-kit-starter/blob/main/COLOUR.md#roles-and-on-colours",
          "https://github.com/WE3io/token-kit-starter/blob/main/ACCESSIBILITY.md#one-checklist-gathered-from-every-sheet"
        ]
      },
      {
        "id": "fonts",
        "name": "Font families",
        "purpose": "Read one invitation three ways. The headline sets the voice, the paragraph does the explaining and the small print gets someone to the right table on time.",
        "start": "Pair families by job: one with character for display and headings, one built for reading and interface text, and the text family or a monospace for labels and figures. Choose pairs that clearly contrast or share a superfamily, with similar proportions and tone, and audition each from H1 down to the eyebrow with your real headline, paragraph, button label and date. Record each family’s source, the weights each role uses and a fallback with similar proportions.",
        "label": "Featured family or specimen title",
        "detail": "Source, weights and fallback",
        "kind": "font",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/FONTS.md",
          "https://github.com/WE3io/token-kit-starter/blob/main/TYPOGRAPHY.md#choose-a-set-for-its-purpose",
          "https://github.com/WE3io/token-kit-starter/blob/main/FONTS.md#find-a-pairing"
        ]
      },
      {
        "id": "typography",
        "name": "Typography",
        "purpose": "A reader sees the headline first, settles into the paragraph and scans the small print for details. Give each of those jobs a text style you can use again.",
        "start": "Pick a scale for the surface’s purpose: compact for an app or product, expressive for a website or long reading. Try both with your longest headline and a real paragraph, and keep the line between 45 and 75 characters. Copy your choice for your LLM and name the text styles you need, from display and headings down to body, label, caption and eyebrow.",
        "label": "Text role",
        "detail": "Settings and sample text",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/TYPOGRAPHY.md#build-a-scale",
          "https://github.com/WE3io/token-kit-starter/blob/main/TYPOGRAPHY.md#text-styles-the-layer-that-keeps-it-consistent",
          "https://github.com/WE3io/token-kit-starter/blob/main/TYPOGRAPHY.md#readability-checks"
        ]
      },
      {
        "id": "icons",
        "name": "Icons",
        "purpose": "A good set helps someone recognise an action before they read its label. Compare a simple shape, a detailed symbol and a diagonal from the same family to see what holds them together.",
        "start": "Pick one family and stay with it. Add 8 to 12 seed icons that show its range, such as one built on a circle, one on a diagonal and a detailed one, and label each with its action. In the family notes, record the source and version, the drawing rules (canvas, padding, stroke, corners and gaps) and one metaphor per concept.",
        "label": "Family and version",
        "detail": "Source, grid and drawing rules",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/ICONS.md#what-an-icon-system-decides",
          "https://github.com/WE3io/token-kit-starter/blob/main/ICONS.md#write-the-style-down-the-seed",
          "https://github.com/WE3io/token-kit-starter/blob/main/ICONS.md#extend-the-set-with-an-llm"
        ]
      },
      {
        "id": "photography",
        "name": "Photography",
        "purpose": "What should someone believe about your brand after seeing three photographs with the captions covered? Choose a point of view you can repeat. Across a website, a leaflet and a campaign, that repetition teaches people what your brand pays attention to.",
        "start": "Start with one brand value, a moment in the visitor’s experience and what they should feel there. Finish the sentence “We choose this photographic style because our audience needs to see ____ to believe ____.” Then write a style card: three to five words for the feel, three things to do, three to avoid and six reference images.",
        "label": "Photographic style and feel",
        "detail": "What to shoot, what to repeat and what to avoid",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/PHOTOGRAPHY.md#write-the-art-direction",
          "https://github.com/WE3io/token-kit-starter/blob/main/PHOTOGRAPHY.md#layers-over-images",
          "https://github.com/WE3io/token-kit-starter/blob/main/PHOTOGRAPHY.md#free-and-open-sources"
        ]
      },
      {
        "id": "motion",
        "name": "Motion",
        "purpose": "What question does the reader have after they act? A quick confirmation can reassure someone that their place is booked. A measured change of scene can help them keep their bearings. Choose the cue your brand would give in that moment.",
        "start": "Choose one action and write the question someone asks right after it. Give the cue one job, such as a quick acknowledgement, a consistent direction between steps or a signature gesture kept for a rare moment, at the shortest timing that doesn’t feel abrupt. Write the result wording so the outcome reads with movement turned off, and record when to use the cue again.",
        "label": "Movement and trigger",
        "detail": "Why this cue fits the brand and how the outcome reads without movement",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/MOTION.md#what-motion-is-for",
          "https://github.com/WE3io/token-kit-starter/blob/main/MOTION.md#how-interactions-should-move",
          "https://github.com/WE3io/token-kit-starter/blob/main/MOTION.md#keep-motion-safe"
        ]
      },
      {
        "id": "illustration",
        "name": "Illustration",
        "purpose": "What can a drawing help someone understand or feel here? A repair club can draw a tool a beginner will recognise, then use it again to make an unfamiliar workshop feel welcoming. Choose one job for your illustration before choosing its style.",
        "start": "Pick a moment where a reader needs help, and check first whether an icon, a line of copy or a pattern would do. If a drawing earns its place, choose a spot for one idea or a scene for a page, and name its job. Record its palette roles, line weight and one thing to avoid, so the next illustrator can build from the same parts.",
        "label": "Where the drawing appears and why",
        "detail": "Reusable parts, line and palette rules, artist and permission to reuse",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/ILLUSTRATION.md#when-to-illustrate",
          "https://github.com/WE3io/token-kit-starter/blob/main/ILLUSTRATION.md#write-the-style-down",
          "https://github.com/WE3io/token-kit-starter/blob/main/ILLUSTRATION.md#a-modular-parts-library"
        ]
      },
      {
        "id": "graphics",
        "name": "Graphic elements",
        "purpose": "Which detail would still feel like your brand if you covered the logo? A repeated shape can make two pieces feel related. A line can tell a reader where to look or what has changed. Give each a specific job.",
        "start": "Take one shape from your mark and repeat it in the header band or side margin, on both papers. Record the recipe: motif, seed, palette role and placement. List its allowed crops, sizes and colours, every job it does, such as bullet, divider or loader, and the areas that stay quiet for text.",
        "label": "Motif name and purpose",
        "detail": "Source, permitted uses, and rules for repetition and cropping",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/GRAPHICS.md#1-the-brands-graphic-language",
          "https://github.com/WE3io/token-kit-starter/blob/main/GRAPHICS.md#graphic-elements-an-agent-can-extend",
          "https://github.com/WE3io/token-kit-starter/blob/main/GRAPHICS.md#2-interface-graphics"
        ]
      },
      {
        "id": "layout",
        "name": "Layout & geometry",
        "purpose": "Lay out one story and two supporting details. Use column widths to signal what comes first and spacing to show which words belong together.",
        "start": "Set your own story and two details in equal panels, then give the lead story a wider column. Keep the space inside each panel no larger than the gap between panels. Narrow the frame and record where your copy breaks, because that is where the layout should change.",
        "label": "Layout pattern",
        "detail": "Spacing and responsive behaviour",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/LAYOUT.md#why-twelve-columns",
          "https://github.com/WE3io/token-kit-starter/blob/main/LAYOUT.md#inside-and-outside",
          "https://github.com/WE3io/token-kit-starter/blob/main/LAYOUT.md#the-frame"
        ]
      }
    ]
  },
  {
    "id": "applications",
    "name": "Applications",
    "brief": "Follow the identity into a real format. Fill only the formats your team produces.",
    "art": "applications",
    "topics": [
      {
        "id": "website",
        "name": "Website",
        "purpose": "A working page lets you see whether words, type, colours and actions hold together.",
        "start": "Choose a page people use and add a screenshot. Record its job and the first action it offers. List the colours, sizes and fonts that recur on it and the job each one does, so they can become roles.",
        "label": "Page or URL",
        "detail": "Its job and first action",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/FIELD-GUIDE.md#start-from-a-real-screen",
          "https://github.com/WE3io/token-kit-starter/blob/main/FIELD-GUIDE.md#adopt-and-release-the-kit",
          "https://github.com/WE3io/token-kit-starter/blob/main/PERFORMANCE.md#what-to-measure"
        ]
      },
      {
        "id": "business-cards",
        "name": "Business cards",
        "purpose": "A small printed introduction should make the next contact easy.",
        "start": "Start from your printer’s template for the card size, bleed and safe area. Run the background past the trim, keep text and logos inside the safe area, and use the print values stored beside each brand colour. Export the PDF/X version the printer asks for and check a printed proof at actual size.",
        "label": "Card format",
        "detail": "Contact details and print notes",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#print",
          "https://github.com/WE3io/token-kit-starter/blob/main/COLOUR.md#print-and-wide-gamut-screens",
          "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#what-a-logo-section-decides"
        ]
      },
      {
        "id": "profiles",
        "name": "Profile pictures",
        "purpose": "The smallest public expression of the identity has to survive cropping.",
        "start": "Make the avatar from your master mark, not a screenshot. Try it in a circle and a square, keeping the mark inside the circle that platforms crop to. Record which artwork stays recognisable at the smallest size.",
        "label": "Avatar variant",
        "detail": "Crop and size",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#icons-and-link-previews",
          "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#lessons-from-building-a-kit",
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#social-posts-and-link-previews"
        ]
      },
      {
        "id": "contact",
        "name": "QR & contact cards",
        "purpose": "A scannable link connects a physical encounter to a digital first step.",
        "start": "Size the code from the kit’s minimum print size and keep its quiet zone clear, inside the card’s safe area. Print the destination beside it in words someone can type. Scan the printed proof with a phone and record where it lands.",
        "label": "Destination",
        "detail": "Printed fallback and scan test",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/KIT.md#pieces-and-scenarios",
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#print"
        ]
      },
      {
        "id": "signatures",
        "name": "Email signatures",
        "purpose": "A compact sign-off helps a recipient identify the sender and respond.",
        "start": "Build the signature from resolved values written inline, a fallback font stack you’d be happy to see, and a PNG logo at twice its display size with width, height and alt text. Keep the name and contact details as text, never in an image. Send it to yourself, then check it with images blocked and in a client that inverts colours for dark mode.",
        "label": "Signature layout",
        "detail": "Text-only version",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#email",
          "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#icons-and-link-previews"
        ]
      },
      {
        "id": "decks",
        "name": "Slide decks",
        "purpose": "A slide layout helps a presenter deliver one idea at a time.",
        "start": "Build a title slide and a content slide in a theme that carries the kit’s colours and text styles, with the fonts embedded. Give each slide a unique title and keep text at 18 pt or larger. Open it on a machine without your fonts, run the app’s accessibility checker, then read it on a projector from across the room.",
        "label": "Slide type",
        "detail": "Presentation and export notes",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#slides",
          "https://github.com/WE3io/token-kit-starter/blob/main/FIELD-GUIDE.md#adopt-and-release-the-kit"
        ]
      },
      {
        "id": "letterhead",
        "name": "Letterhead",
        "purpose": "A document frame makes correspondence identifiable across several pages.",
        "start": "Set a real two-page letter on the paper size you send, such as A4 or US Letter. Keep the logo and details inside the safe area, and the text near 45–75 characters a line. Print it and check that the second page still leaves room for the message.",
        "label": "Document format",
        "detail": "Margins and required details",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#print",
          "https://github.com/WE3io/token-kit-starter/blob/main/LAYOUT.md#the-frame"
        ]
      },
      {
        "id": "social",
        "name": "Social layouts",
        "purpose": "A repeatable post format keeps the message legible as feeds crop it.",
        "start": "Choose the format you post most and take its size from the platform’s own help. Build it as an HTML page at that exact size from the kit’s roles and text styles, then render it to an image. Keep the headline large and clear of the platform’s overlays, and write alt text that carries what the image says.",
        "label": "Channel and format",
        "detail": "Safe area and caption",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#social-posts-and-link-previews",
          "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#icons-and-link-previews"
        ]
      },
      {
        "id": "posters",
        "name": "Posters",
        "purpose": "A poster needs a clear reading order from across a room.",
        "start": "Place one headline and one action. Name where the poster hangs and how far away people read it. Print it at full size from the printer’s template, and test the hierarchy at that distance and in that light.",
        "label": "Poster and location",
        "detail": "Headline and next step",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#print",
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#signage-and-wayfinding"
        ]
      },
      {
        "id": "stickers",
        "name": "Stickers",
        "purpose": "A small standalone mark must remain recognisable at its physical size.",
        "start": "Ask the supplier for its cut path, bleed, minimum line weight and number of colours. Try the full lockup and a simplified small-size mark at actual size, in a reduced palette. Print a proof and record the smallest version that still reads.",
        "label": "Sticker format",
        "detail": "Cut line and minimum size",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#merchandise",
          "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#what-a-logo-section-decides",
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#print"
        ]
      },
      {
        "id": "hoodie",
        "name": "Apparel",
        "purpose": "Clothing places artwork on fabric that moves and changes how colours appear.",
        "start": "Choose one garment and production method, and ask the supplier for its minimum text height, line weight and number of colours. Simplify the mark to fit, using a reduced palette. Approve a physical sample on the actual fabric, not a screen mock-up.",
        "label": "Garment and placement",
        "detail": "Production notes",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#merchandise",
          "https://github.com/WE3io/token-kit-starter/blob/main/LOGOS.md#what-a-logo-section-decides"
        ]
      },
      {
        "id": "bottle",
        "name": "Bottles & objects",
        "purpose": "A curved object changes how much of a mark can be seen at once.",
        "start": "Start from the supplier’s printable area for the object, and ask for its minimum line weight and number of colours. Keep the name within the front someone sees at a glance, away from the wrap seam. Approve a physical sample, because colours shift on coloured and textured materials.",
        "label": "Object and artwork",
        "detail": "Wrap and finish",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#merchandise"
        ]
      },
      {
        "id": "journals",
        "name": "Journals",
        "purpose": "A cover identifies the object while the interior supports writing.",
        "start": "Lay out the cover and an interior spread at trim size, from the printer’s template with bleed. Try a page canon for the margins, then check there is room to write near the binding. Proof it on the real paper with a pen, checking the gutter and line spacing.",
        "label": "Journal or spread",
        "detail": "Paper and binding notes",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/LAYOUT.md#the-frame",
          "https://github.com/WE3io/token-kit-starter/blob/main/CHANNELS.md#print"
        ]
      }
    ]
  },
  {
    "id": "product",
    "name": "Product system · optional",
    "brief": "Document the behaviours and specialist content a product team actually ships.",
    "art": "marks",
    "topics": [
      {
        "id": "components",
        "name": "Components & recipes",
        "purpose": "When a booking action appears twice, people should recognise what it does in both places. Give it a label, a job and a reason it might be unavailable. Try the same recipe on two backgrounds.",
        "start": "Choose an action that recurs on your real screens and give it a label, a job and a reason it can be unavailable. Try it on light and dark paper at both spacings, then Tab to it and press Enter or Space. With your LLM, turn it into a contract: the native element it’s built on, the role each part uses and every state.",
        "label": "Component",
        "detail": "Roles and behaviour",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/COMPONENTS.md#the-component-contract",
          "https://github.com/WE3io/token-kit-starter/blob/main/COMPONENTS.md#native-first",
          "https://github.com/WE3io/token-kit-starter/blob/main/COMPONENTS.md#generate-components-with-an-agent"
        ]
      },
      {
        "id": "interaction",
        "name": "Interaction states",
        "purpose": "What does someone need to hear after a mistake? Write a specific correction and a confirmation in your brand’s voice, then try both on the same form.",
        "start": "Take one required field from a real form. Write its error as an instruction that says how to fix it, and a confirmation that says what happened in a few words. Submit it empty, follow the error to the field, then fix it and confirm, using only the keyboard.",
        "label": "Control",
        "detail": "States and feedback",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/COMPONENTS.md#forms",
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#errors",
          "https://github.com/WE3io/token-kit-starter/blob/main/COMPONENTS.md#feedback-inline-banner-toast-or-dialog"
        ]
      },
      {
        "id": "evidence",
        "name": "Data & evidence",
        "purpose": "A count of zero means someone counted. An empty entry might mean nobody did. Compare categories from a common baseline and show the reader which figures are estimates.",
        "start": "Write the one question your chart answers, and its unit. Enter real counts, with ? for a missing value and ~ for an estimate, and note why each gap wasn’t counted. Try the series ink on both papers until it clears 3:1 against each.",
        "label": "Data question",
        "detail": "Encoding, labels and limitations",
        "kind": "image",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/DATA.md#the-chart-contract",
          "https://github.com/WE3io/token-kit-starter/blob/main/DATA.md#uncertainty-and-gaps",
          "https://github.com/WE3io/token-kit-starter/blob/main/DATA.md#accessible-charts"
        ]
      },
      {
        "id": "science",
        "name": "Specialist content",
        "purpose": "Technical text may require symbols, notation or scripts your default font cannot cover.",
        "start": "Set one real passage your readers need, such as a formula, a measurement or a phrase in another script. Mark its language, and its direction for Arabic or Hebrew, then check every character in your body font. Record a fallback font for each script and a maths font for formulas.",
        "label": "Content requirement",
        "detail": "Specimen and fallback",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/TYPOGRAPHY.md#specialist-content",
          "https://github.com/WE3io/token-kit-starter/blob/main/WRITING.md#writing-for-translation-and-other-scripts",
          "https://github.com/WE3io/token-kit-starter/blob/main/FONTS.md#turn-a-font-into-web-fonts"
        ]
      },
      {
        "id": "accessibility",
        "name": "Accessibility",
        "purpose": "Choose a task someone needs to finish. Record what a tool measured, what a person observed, and what still needs a session with a reader or participant.",
        "start": "Pick one task on one surface and note its version. Run an automated scan and the emulated settings first, then walk the task by keyboard and with a screen reader. Record each result, leave untested rows open, and name what still needs a session with a disabled participant.",
        "label": "Task and surface",
        "detail": "Checks, results and open issues",
        "guides": [
          "https://github.com/WE3io/token-kit-starter/blob/main/ACCESSIBILITY.md#four-layers-of-testing",
          "https://github.com/WE3io/token-kit-starter/blob/main/ACCESSIBILITY.md#record-what-was-checked",
          "https://github.com/WE3io/token-kit-starter/blob/main/ACCESSIBILITY.md#one-checklist-gathered-from-every-sheet"
        ]
      }
    ]
  }
];
