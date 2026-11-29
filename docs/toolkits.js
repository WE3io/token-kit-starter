// Each stop assigns a task; links shared by lessons have one editorial source.
const toolkitSources = {
  "foundations": ["Map & Fire","Brand foundations","https://mapandfire.com/blog/how-to-make-sense-and-use-of-your-brands-core-purpose-vision-mission-and-values/"],
  "story": ["StoryBrand","Messaging field guide","https://storybrand.com/storybrand-your-business-field-guide/"],
  "empathy": ["Nielsen Norman Group","Empathy mapping","https://www.nngroup.com/articles/empathy-mapping/"],
  "question": ["IDEO.org Design Kit","How might we?","https://www.designkit.org/methods/how-might-we.html"],
  "value": ["Strategyzer","Value Proposition Canvas","https://www.strategyzer.com/library/the-value-proposition-canvas"],
  "voice": ["Mailchimp","Voice and tone","https://styleguide.mailchimp.com/voice-and-tone/"],
  "language": ["GOV.UK","Writing for GOV.UK","https://www.gov.uk/guidance/content-design/writing-for-gov-uk"],
  "button": ["GOV.UK Design System","Button examples","https://design-system.service.gov.uk/components/button/"],
  "colour": ["IBM Carbon","Colour roles","https://carbondesignsystem.com/elements/color/overview/"],
  "contrast": ["WebAIM","Contrast checker","https://webaim.org/resources/contrastchecker/"],
  "fontinspect": ["Wakamai Fondue","Font inspector","https://wakamaifondue.com/"],
  "scale": ["IBM Design Language","Type scale","https://www.ibm.com/design/language/typography/type-scale/"],
  "typesystem": ["U.S. Web Design System","Typography","https://designsystem.digital.gov/components/typography/"],
  "mark": ["IBM Design Language","Logo usage","https://www.ibm.com/design/language/ibm-logos/8-bar/"],
  "layout": ["IBM Design Language","Layout studies","https://www.ibm.com/design/language/layout/overview/"],
  "photo": ["IBM Design Language","Photography","https://www.ibm.com/design/language/photography/overview/"],
  "illustration": ["IBM Design Language","Illustration","https://www.ibm.com/design/language/illustration/overview/"],
  "motion": ["IBM Carbon","Motion","https://carbondesignsystem.com/elements/motion/overview/"],
  "reduce": ["MDN","Reduced motion","https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion"],
  "alt": ["W3C WAI","Images tutorial","https://www.w3.org/WAI/tutorials/images/"],
  "functional": ["W3C WAI","Functional images","https://www.w3.org/WAI/tutorials/images/functional/"],
  "chart": ["W3C WAI","Describing complex images","https://www.w3.org/WAI/tutorials/images/complex/"],
  "gimp": ["GIMP","Crop and resize an image","https://www.gimp.org/tutorials/GIMP_Quickies/"],
  "print": ["Adobe InDesign","Printer’s marks and bleed","https://helpx.adobe.com/indesign/using/printers-marks-bleeds.html"],
  "qr": ["DENSO WAVE","Planning a QR code area","https://www.qrcode.com/en/howto/code.html"],
  "email": ["Can I Email","Email support tables","https://www.caniemail.com/"],
  "present": ["W3C WAI","Accessible presentations","https://www.w3.org/WAI/teach-advocate/accessible-presentations/"],
  "aria": ["W3C WAI","Interaction patterns","https://www.w3.org/WAI/ARIA/apg/patterns/"],
  "notation": ["MDN","MathML","https://developer.mozilla.org/en-US/docs/Web/MathML"],
  "audit": ["W3C WAI","Easy Checks","https://www.w3.org/WAI/test-evaluate/easy-checks/"],
  "audience": ["IDEO.org Design Kit","Define your audience","https://www.designkit.org/methods/define-your-audience.html"],
  "feedback": ["IDEO.org Design Kit","Get feedback","https://www.designkit.org/methods/get-feedback.html"],
  "scene": ["IDEO.org Design Kit","Storyboard","https://www.designkit.org/methods/storyboard.html"],
  "cards": ["MOO","Business card templates","https://www.moo.com/us/business-cards/design-guidelines"],
  "stitch": ["Printful","Preparing embroidery artwork","https://help.printful.com/hc/en-us/articles/50263985175953-How-should-I-prepare-my-design-for-embroidery"],
  "bottle": ["Printful","Bottle mockups","https://www.printful.com/custom-water-bottles"],
  "fontguide": ["Starter field guide","Finding fonts with character","https://github.com/WE3io/token-kit-starter/blob/main/FONTS.md"],
  "fontshare": ["Indian Type Foundry","Fontshare","https://www.fontshare.com/"],
  "fontsinuse": ["Fonts In Use","Type in context","https://fontsinuse.com/"],
  "webprep": ["Starter field guide","Prepare and deliver web fonts","https://github.com/WE3io/token-kit-starter/blob/main/FONTS.md#turn-a-font-into-web-fonts"],
  "newface": ["Starter field guide","Design a new family","https://github.com/WE3io/token-kit-starter/blob/main/FONTS.md#when-nothing-fits-make-your-own"]
};
const toolkitStops = {
  "purpose": [["foundations","Frame the need","Describe the human need that would survive a change in your offering."],["question","Reframe it","Turn that need into an open design question you could explore."]],
  "mission": [["foundations","Name today’s work","Underline a verb your team could demonstrate this week."],["feedback","Check its meaning","Read your sentence to someone and ask what they think you deliver."]],
  "vision": [["foundations","Picture the future","Write the change a customer might experience if your work succeeds."],["scene","Draw the moment","Sketch a before-and-after scene with the same person."]],
  "values": [["foundations","Choose a principle","Start with a difficult trade-off and name the value behind it."],["feedback","Test a choice","Give a teammate the dilemma and see whether the principle helps them decide."]],
  "about": [["story","Introduce the audience","Lead with the situation that brings someone to you."],["language","Edit the introduction","Read the paragraph aloud and replace one piece of team jargon."]],
  "audiences": [["audience","Pick a first audience","Define who benefits, who decides and whose perspective is missing."],["empathy","Map a conversation","Sort what you actually heard from what you still need to learn."]],
  "value": [["value","Map the benefit","Connect one customer job with the specific improvement you offer."],["feedback","Collect a proof point","Ask someone to describe a change they noticed after using the service."]],
  "positioning": [["value","Compare alternatives","Fill one canvas for the same customer using their usual alternative."],["story","Explain the choice","Write the difference in language a visitor could repeat."]],
  "onramp": [["button","Write the action","Try an action label that predicts what clicking it will do."],["story","Make the first step clear","Use the visitor’s immediate question as the starting point for the invitation."]],
  "voice": [["voice","Compare situations","Try the same brand voice when welcoming someone and when delivering a delay."],["language","Edit for clarity","Read both lines aloud and remove words that distance the reader."]],
  "vocabulary": [["language","Choose everyday words","Replace a term from the internal glossary with the phrase a visitor uses."],["voice","Check the tone","Put the preferred word in a real sentence and check its fit."]],
  "logos": [["mark","Study clear space","See how a mark is specified across backgrounds and sizes, then measure your own."],["functional","Name its job","Choose the accessible name for a logo that links to your home page."]],
  "colour": [["colour","Assign colour jobs","Compare identity colours with the roles used for text, surfaces and actions."],["contrast","Test an actual pair","Enter your text and surface values together and record the result beside the swatches."]],
  "fonts": [["fontguide","Plan an audition","Build a shortlist around the jobs below. Try the same title, paragraph and numbers in every candidate."],["fontsinuse","Find a voice","Collect a real use where the letterforms suit your audience. Name the detail that makes it work."],["fontshare","Find a distinctive face","Compare two families using your own headline. Check each download’s licence for your intended use."],["fontinspect","Inspect your file","Open an eligible font and look for the weights, language coverage and figure styles your brief needs."],["webprep","Prepare delivery","Record source, licence and fallback. Test a project page with the preferred file loaded and unavailable."],["newface","Explore custom type","If the shortlist misses an essential feature, define that gap before commissioning or drawing a family."]],
  "typography": [["scale","Build a scale","Compare the roles of display, heading and body type at different sizes."],["typesystem","Proof a paragraph","Test measure, leading and spacing against a continuous passage of your own copy."]],
  "icons": [["functional","Label the action","Write what the icon does in the place it will appear."],["aria","Check the control","Compare the keyboard behaviour of the component that contains it."]],
  "photography": [["photo","Art-direct the shot","Select two reference shots and describe the framing and viewpoint you want to repeat."],["gimp","Test the crop","Make wide and narrow crops of one permitted photograph."]],
  "motion": [["motion","Plan the change","Choose which movement communicates a state change and which is decorative."],["reduce","Build the alternative","Write the equivalent result when a visitor prefers reduced motion."]],
  "illustration": [["illustration","Choose a drawing rule","Pick a consistent treatment of line, perspective or detail."],["alt","Describe the content","Decide what a reader needs to know when the illustration is unavailable."]],
  "graphics": [["illustration","Find a graphic vocabulary","Extract one repeatable shape or stroke from your own illustration study."],["layout","Place it","Show where the motif can live without interrupting the reading order."]],
  "layout": [["layout","Compose the page","Mark columns, margins and alignment on one real composition."],["typesystem","Check reading width","Apply your proposed layout to a long paragraph and inspect its line length."]],
  "website": [["button","Prototype the main action","Place one real action and label it in context."],["audit","Walk the page","Inspect the heading order, zoom and keyboard focus on the prototype."]],
  "business-cards": [["cards","Choose a template","Start with the size and safe area from the printer you intend to use."],["print","Proof the trim","Check bleed and crop marks in the file you send for a proof."]],
  "profiles": [["gimp","Try two crops","Export square and circular-mask previews of the same source image."],["mark","Test recognition","Study small-size mark rules, then inspect your avatar at its delivered size."]],
  "contact": [["qr","Reserve a quiet zone","Use the code area guidance to plan actual printed dimensions."],["cards","Fit the card","Allow room for the readable destination and test a physical proof."]],
  "signatures": [["email","Check email support","Look up the exact image or layout feature you intend to use."],["functional","Keep links meaningful","Review image links with pictures disabled and give them useful text."]],
  "decks": [["present","Plan an accessible talk","Pick one slide and check text size, contrast and the spoken equivalent of its visual."],["layout","Rebuild one slide","Place a headline, image and source on a clear alignment grid."]],
  "letterhead": [["print","Set up the document","Use your printer’s trim and bleed instructions for the stationery file."],["typesystem","Proof a real letter","Set a full paragraph and a second page to test the text measure."]],
  "social": [["gimp","Proof the feed crop","Try the same headline and image in two target aspect ratios."],["alt","Write the companion text","Decide which visual information the post’s description must carry."]],
  "posters": [["scale","Design for distance","Set the headline and action at clearly different levels."],["print","Make a physical proof","Check the final size, trim and bleed for the actual printer."]],
  "stickers": [["mark","Simplify the mark","Compare a full lockup and a small-size alternative at print size."],["print","Check the edge","Ask the supplier for its cut path and bleed, then overlay both on the art."]],
  "hoodie": [["stitch","Choose the process","Inspect which details survive embroidery before committing to the garment art."],["mark","Check placement","Measure a mark at chest size and record the required clear space."]],
  "bottle": [["bottle","Use the object template","Choose a representative object and use its printable area to plan the wrap."],["print","Proof the join","Wrap a paper strip around the actual diameter and mark the visible front."]],
  "journals": [["layout","Lay out a spread","Try the cover and an interior spread as different compositions."],["print","Test the binding","Make a folded proof and write close to its gutter."]],
  "components": [["button","Inspect a working component","Record the action label and the states your own component must support."],["aria","Specify behaviour","Choose the matching interaction pattern and check its keyboard requirements."]],
  "interaction": [["aria","Trace a state sequence","Follow an interaction with the keyboard and record focus and selection separately."],["reduce","Check transitions","Make sure feedback still reads when movement is reduced."]],
  "evidence": [["chart","Explain a graphic","Write a short summary plus the data a reader needs to recover exact values."],["contrast","Check the encoding","Check marks against their ground and provide a second cue where needed."]],
  "science": [["notation","Typeset a real expression","Inspect semantic notation that matches your real subject matter."],["fontinspect","Check glyph coverage","Compare the required symbols with the actual font file before selecting a fallback."]],
  "accessibility": [["audit","Run a first review","Try the relevant quick checks on one complete visitor task."],["aria","Inspect a specific pattern","Use the matching pattern to investigate any keyboard or focus issue."]]
};

function toolkitFor(topic) {
  const shelf = el('section','','toolkit');
  shelf.setAttribute('aria-label',topic.name + ' toolkit');
  shelf.append(el('h4',topic.name + ' toolkit'));
  const list = el('ol');
  for (const [key,action,instruction] of toolkitStops[topic.id]) {
    const [publisher,title,url] = toolkitSources[key];
    const stop = el('li');
    const link = el('a',title + ' ↗'); link.href = url;
    stop.append(el('b',action),el('p',instruction),el('small',publisher + ' · '),link);
    list.append(stop);
  }
  shelf.append(list); return shelf;
}
