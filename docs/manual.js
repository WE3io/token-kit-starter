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
        "detail": "What that changes for someone"
      },
      {
        "id": "mission",
        "name": "Mission",
        "purpose": "A plain account of your work today. It helps someone recognise what they can actually come to you for.",
        "start": "Recall a recent delivery. Name who came to you, what you did together and the benefit they could see. Turn that into a sentence you could say aloud.",
        "label": "What we do today",
        "detail": "One real example"
      },
      {
        "id": "vision",
        "name": "Vision",
        "purpose": "A picture of a future your audience could experience. Use it to decide which work moves you in the right direction.",
        "start": "Imagine your work has succeeded over several years. Describe an ordinary moment that would feel different for the people you serve.",
        "label": "The future we want",
        "detail": "A sign we are getting closer"
      },
      {
        "id": "values",
        "name": "Values",
        "purpose": "Principles that guide choices when two good options compete.",
        "start": "Pick a difficult decision. Write what you chose, what it cost and the behaviour you would want someone to repeat.",
        "label": "A principle we act on",
        "detail": "What it looks like in a difficult choice"
      },
      {
        "id": "about",
        "name": "About us",
        "purpose": "A short introduction others can repeat accurately.",
        "start": "Name the project, explain how it began, and keep one detail that helps a newcomer understand the work.",
        "label": "Brand or project name",
        "detail": "Our introduction"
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
        "start": "Start with one recent conversation. What was that person trying to do? Record their words with identifying details removed.",
        "label": "Who we serve first",
        "detail": "What brings them here"
      },
      {
        "id": "value",
        "name": "Value & evidence",
        "purpose": "A concrete benefit gives a promise meaning. Evidence helps a reader decide whether to trust it.",
        "start": "Write one benefit a customer can observe. Put a real example or a source alongside it.",
        "label": "What improves",
        "detail": "What supports that claim"
      },
      {
        "id": "positioning",
        "name": "Positioning",
        "purpose": "Your place among the alternatives someone already considers, including doing the job themselves.",
        "start": "Put two plausible options side by side. Explain when your approach is the right fit and what makes it different.",
        "label": "When to choose us",
        "detail": "The alternative and the difference"
      },
      {
        "id": "onramp",
        "name": "On-ramps",
        "purpose": "A first step someone can take from interest to action. Its job is to make the next move feel clear and manageable.",
        "start": "Choose a visitor who is unsure where to begin. Write the exact link or button label and describe what happens immediately after they use it.",
        "label": "First action in the visitor’s words",
        "detail": "What happens next"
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
        "purpose": "The way your brand sounds in a particular situation. Examples help the next writer apply it consistently.",
        "start": "Take a real welcome, delay or mistake. Rewrite the message as you would say it to the person affected.",
        "label": "A writing principle",
        "detail": "The line we would publish"
      },
      {
        "id": "vocabulary",
        "name": "Vocabulary",
        "purpose": "Shared terms make it easier for people to recognise the same thing in different places.",
        "start": "Choose a term your team uses internally. Record the words a customer uses and show them in a sentence.",
        "label": "Preferred wording",
        "detail": "In a sentence"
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
        "detail": "Why this move fits the brand"
      },
      {
        "id": "logos",
        "name": "Logos & marks",
        "purpose": "Can you recognise your brand in a browser tab? Compare the same artwork in a page header and a 16-pixel favicon on two backgrounds.",
        "start": "Start with your full logo in both places. If the lettering disappears at tab size, try a separate symbol. Record which file works at each size and on which background.",
        "label": "Name or variant",
        "detail": "Usage and master file",
        "kind": "image"
      },
      {
        "id": "colour",
        "name": "Colour palette",
        "purpose": "Primary, secondary and tertiary colours give an identity its range. Try them on the ticket below to see which colour leads, which supports it and where a small accent helps.",
        "start": "Mix a scale from your primary colour. Try a darker step as lettering on the light page, then try a lighter step on the dark page. Save a shade or colour-wheel partner when you know its job.",
        "label": "Palette notes",
        "detail": "Additional colour roles and hex values, one per line",
        "kind": "palette"
      },
      {
        "id": "fonts",
        "name": "Font families",
        "purpose": "Read one invitation three ways. The headline sets the voice, the paragraph does the explaining and the small print gets someone to the right table on time.",
        "start": "Try the same family in all three roles, then change one. Read the invitation at phone width. Record your source, fallback and the weights you need.",
        "label": "Featured family or specimen title",
        "detail": "Source, weights and fallback",
        "kind": "font"
      },
      {
        "id": "typography",
        "name": "Typography",
        "purpose": "A reader sees the headline first, settles into the paragraph and scans the small print for details. Give each of those jobs a text style you can use again.",
        "start": "Proof the longest headline and a real paragraph from your project. Save a scale and line length, then use the page notes to record where this hierarchy belongs.",
        "label": "Text role",
        "detail": "Settings and sample text"
      },
      {
        "id": "icons",
        "name": "Icons",
        "purpose": "A good set helps someone recognise an action before they read its label. Compare a simple shape, a detailed symbol and a diagonal from the same family to see what holds them together.",
        "start": "Add icons from one family and label each with its action. In the family notes, record the source, licence and drawing rules someone would need to add the next icon.",
        "label": "Family and version",
        "detail": "Source, licence, grid and drawing rules",
        "kind": "image"
      },
      {
        "id": "photography",
        "name": "Photography",
        "purpose": "What should someone believe about your brand after seeing three photographs with the captions covered? Choose a point of view you can repeat. Across a website, a leaflet and a campaign, that repetition teaches people what your brand pays attention to.",
        "start": "Start with one of your brand values and a person you want to reach. Choose a photographic style, explain why it serves that person, and name one shot to commission and one to pass over.",
        "label": "Photographic style and feel",
        "detail": "What to shoot, what to repeat and what to avoid"
      },
      {
        "id": "motion",
        "name": "Motion",
        "purpose": "What question does the reader have after they act? A quick confirmation can reassure someone that their place is booked. A measured change of scene can help them keep their bearings. Choose the cue your brand would give in that moment.",
        "start": "Choose one action from your project. Write the question someone might ask afterwards, the outcome they need to see and why this timing suits your brand. Record when to use the cue again.",
        "label": "Movement and trigger",
        "detail": "Why this cue fits the brand and how the outcome reads without movement"
      },
      {
        "id": "illustration",
        "name": "Illustration",
        "purpose": "What can a drawing help someone understand or feel here? A repair club can draw a tool a beginner will recognise, then use it again to make an unfamiliar workshop feel welcoming. Choose one job for your illustration before choosing its style.",
        "start": "Pick a moment in your project where a reader needs help. Add a drawing you can share, name its job and record two rules the next illustrator can follow.",
        "label": "Where the drawing appears and why",
        "detail": "Reusable parts, line and palette rules, artist and permission to reuse",
        "kind": "image"
      },
      {
        "id": "graphics",
        "name": "Graphic elements",
        "purpose": "Which detail would still feel like your brand if you covered the logo? A repeated shape can make two pieces feel related. A line can tell a reader where to look or what has changed. Give each a specific job.",
        "start": "Try a shape from your own brand in the header or margin. Save a recipe you would use again. In the motif notes, record where others may repeat or crop it and which areas need to stay quiet.",
        "label": "Motif name and purpose",
        "detail": "Source, permitted uses, and rules for repetition and cropping",
        "kind": "image"
      },
      {
        "id": "layout",
        "name": "Layout & geometry",
        "purpose": "Lay out one story and two supporting details. Use column widths to signal what comes first and spacing to show which words belong together.",
        "start": "Try the same content in equal columns and with a wider lead story. Switch to a narrow frame and record the point where your copy needs more room.",
        "label": "Layout pattern",
        "detail": "Spacing and responsive behaviour",
        "kind": "image"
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
        "start": "Choose a page people use. Add a screenshot and record its job and the first action it offers.",
        "label": "Page or URL",
        "detail": "Its job and first action",
        "kind": "image"
      },
      {
        "id": "business-cards",
        "name": "Business cards",
        "purpose": "A small printed introduction should make the next contact easy.",
        "start": "Mock up one card at actual size. Check the essential details on a printed proof.",
        "label": "Card format",
        "detail": "Contact details and print notes",
        "kind": "image"
      },
      {
        "id": "profiles",
        "name": "Profile pictures",
        "purpose": "The smallest public expression of the identity has to survive cropping.",
        "start": "Try an avatar in a circle and a square. Record which artwork stays recognisable at the smallest size.",
        "label": "Avatar variant",
        "detail": "Crop and size",
        "kind": "image"
      },
      {
        "id": "contact",
        "name": "QR & contact cards",
        "purpose": "A scannable link connects a physical encounter to a digital first step.",
        "start": "Scan a printed proof on a phone. Record its destination and the readable alternative printed beside it.",
        "label": "Destination",
        "detail": "Printed fallback and scan test",
        "kind": "image"
      },
      {
        "id": "signatures",
        "name": "Email signatures",
        "purpose": "A compact sign-off helps a recipient identify the sender and respond.",
        "start": "Send a sample to yourself. Check which details still work when images are blocked.",
        "label": "Signature layout",
        "detail": "Text-only version",
        "kind": "image"
      },
      {
        "id": "decks",
        "name": "Slide decks",
        "purpose": "A slide layout helps a presenter deliver one idea at a time.",
        "start": "Add a title slide or content slide. Read it across a room and note which type and spacing choices held up.",
        "label": "Slide type",
        "detail": "Presentation and export notes",
        "kind": "image"
      },
      {
        "id": "letterhead",
        "name": "Letterhead",
        "purpose": "A document frame makes correspondence identifiable across several pages.",
        "start": "Put a real paragraph in the template. Print or export it and check that the margins leave room for the message.",
        "label": "Document format",
        "detail": "Margins and required details",
        "kind": "image"
      },
      {
        "id": "social",
        "name": "Social layouts",
        "purpose": "A repeatable post format keeps the message legible as feeds crop it.",
        "start": "Place a real headline in the most common crop. Record the safe area and the accompanying text.",
        "label": "Channel and format",
        "detail": "Safe area and caption",
        "kind": "image"
      },
      {
        "id": "posters",
        "name": "Posters",
        "purpose": "A poster needs a clear reading order from across a room.",
        "start": "Place one headline and one action. Name the viewing distance and test the hierarchy there.",
        "label": "Poster and location",
        "detail": "Headline and next step",
        "kind": "image"
      },
      {
        "id": "stickers",
        "name": "Stickers",
        "purpose": "A small standalone mark must remain recognisable at its physical size.",
        "start": "Choose a cut line and print a proof. Record the smallest useful version.",
        "label": "Sticker format",
        "detail": "Cut line and minimum size",
        "kind": "image"
      },
      {
        "id": "hoodie",
        "name": "Apparel",
        "purpose": "Clothing places artwork on fabric that moves and changes how colours appear.",
        "start": "Choose one garment and production method. Review placement and the mark on the actual fabric.",
        "label": "Garment and placement",
        "detail": "Production notes",
        "kind": "image"
      },
      {
        "id": "bottle",
        "name": "Bottles & objects",
        "purpose": "A curved object changes how much of a mark can be seen at once.",
        "start": "Place the artwork on a wrap or physical sample. Identify the visible area and supplier constraints.",
        "label": "Object and artwork",
        "detail": "Wrap and finish",
        "kind": "image"
      },
      {
        "id": "journals",
        "name": "Journals",
        "purpose": "A cover identifies the object while the interior supports writing.",
        "start": "Add a cover or spread. Check the gutter, line spacing and material against intended use.",
        "label": "Journal or spread",
        "detail": "Paper and binding notes",
        "kind": "image"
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
        "start": "Choose a repeating control. Record the design roles it consumes and show it in a real screen.",
        "label": "Component",
        "detail": "Roles and behaviour",
        "kind": "image"
      },
      {
        "id": "interaction",
        "name": "Interaction states",
        "purpose": "What does someone need to hear after a mistake? Write a specific correction and a confirmation in your brand’s voice, then try both on the same form.",
        "start": "Walk through one control by keyboard. Describe its resting, focused, active and unavailable states.",
        "label": "Control",
        "detail": "States and feedback"
      },
      {
        "id": "evidence",
        "name": "Data & evidence",
        "purpose": "A count of zero means someone counted. An empty entry might mean nobody did. Compare categories from a common baseline and show the reader which figures are estimates.",
        "start": "Take one real data question. Label its units and explain what an absent value means.",
        "label": "Data question",
        "detail": "Encoding, labels and limitations",
        "kind": "image"
      },
      {
        "id": "science",
        "name": "Specialist content",
        "purpose": "Technical text may require symbols, notation or scripts your default font cannot cover.",
        "start": "Try one representative equation, name or multilingual phrase. Check it in the supported fonts and layouts.",
        "label": "Content requirement",
        "detail": "Specimen and fallback"
      },
      {
        "id": "accessibility",
        "name": "Accessibility",
        "purpose": "Choose a task someone needs to finish. Record what a tool measured, what a person observed, and what still needs a session with a reader or participant.",
        "start": "Pick one task. Try it by keyboard, enlarge the text, and inspect the contrast of text and focus on their actual backgrounds.",
        "label": "Task and surface",
        "detail": "Checks, results and open issues"
      }
    ]
  }
];
