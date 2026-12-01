const toolkitStops = {
  "craft": [["Annotate your board", "For each of 8–15 references record the detail to carry forward, its source and what to leave behind."], ["Find the edges", "Name three to five tensions. Add anti-references and say where each crosses the line."], ["Choose one move", "Compare a few directions on the same surface. The taste rubric can help, and a fresh LLM session that reads only your book can give a second opinion. Record the one human choice that gives the page its character."]],
  "purpose": [["Frame the need", "Describe one moment when your work mattered. Which part of that moment would you still care about if your service changed?"], ["Reframe it", "Turn that need into an open design question you could explore."]],
  "mission": [["Name today’s work", "Underline a verb your team could demonstrate this week."], ["Check its meaning", "Read your sentence to someone and ask what they think you deliver."]],
  "vision": [["Picture the future", "Write the change a customer might experience if your work succeeds."], ["Draw the moment", "Sketch a before-and-after scene with the same person."]],
  "values": [["Choose a principle", "Start with a difficult trade-off and name the value behind it."], ["Test a choice", "Give a teammate the dilemma and see whether the principle helps them decide."]],
  "about": [["Introduce the audience", "Lead with the situation that brings someone to you."], ["Edit the introduction", "Read the paragraph aloud and replace one piece of team jargon."]],
  "audiences": [["Pick a first audience", "Define who benefits, who decides and whose perspective is missing."], ["Map a conversation", "Sort what you actually heard from what you still need to learn."]],
  "value": [["Map the benefit", "Connect one customer job with the specific improvement you offer."], ["Collect a proof point", "Ask someone to describe a change they noticed after using the service."]],
  "positioning": [["Compare alternatives", "Think of the last time someone chose another option. Record what made it a better fit for them that day."], ["Explain the choice", "Write the difference in language a visitor could repeat."]],
  "onramp": [["Write the action", "Try an action label that predicts what clicking it will do."], ["Make the first step clear", "Use the visitor’s immediate question as the starting point for the invitation."]],
  "voice": [["Compare situations", "Try the same brand voice when welcoming someone and when delivering a delay."], ["Edit for clarity", "Read both lines aloud and remove words that distance the reader."]],
  "vocabulary": [["Choose everyday words", "Replace a term from the internal glossary with the phrase a visitor uses."], ["Check the tone", "Put the preferred word in a real sentence and check its fit."]],
  "logos": [["Study clear space", "Place your mark beside a line of type. Move them apart until both are easy to recognise, then record that gap."], ["Name its job", "Choose the accessible name for a logo that links to your home page."]],
  "colour": [["Assign colour jobs", "Compare identity colours with the roles used for text, surfaces and actions."], ["Test an actual pair", "Enter your text and surface values together and record the result beside the swatches."]],
  "fonts": [["Plan an audition", "Try the same headline, paragraph and time label in each candidate family. Circle the detail that changes your choice."], ["Find a voice", "Collect a real use where the letterforms suit your audience. Name the detail that makes it work."], ["Find a distinctive face", "Compare two families using your own headline."], ["Find a pairing", "Take a suggestion from a pairing tool, then audition it with your own headline and paragraph. Put a competitor\u2019s name on it: if the pair still fits, keep looking."], ["Inspect your file", "Open an eligible font and look for the weights, language coverage and figure styles your brief needs."], ["Prepare delivery", "Record source and fallback. Test a project page with the preferred file loaded and unavailable."], ["Explore custom type", "If the shortlist misses an essential feature, define that gap before commissioning or drawing a family."]],
  "typography": [["Build a scale", "Compare the two scales with the same copy. Which lets a reader find the headline and still settle into the paragraph?"], ["Proof a paragraph", "Try your longest paragraph at phone width, then zoom the browser to 200%. Check for clipped text and controls you can no longer reach."], ["Hand off a text style", "Name a recurring job such as body or caption. Record its family and fallback, weight, size range, line height and tracking. Check the family includes the weight and glyphs you used."]],
  "icons": [["Choose your reference set", "Start with a circle, a diagonal and a detailed shape. Record the canvas, padding, stroke or fill, and how corners meet."], ["Name the action", "Use the words you would put on a button. A bookmark might mean Save a session here and Open saved items elsewhere. Give an icon-only control an accessible name and a generous hit area."], ["Extend the family", "Search your set before drawing. If a concept is missing, compare a candidate beside its closest neighbours. Check its weight, gaps and silhouette at the smallest size before adding it to the set."]],
  "photography": [["Brief the next shoot", "Compare a set of reference photos. For each keeper, point to one decision a photographer can repeat, such as shooting at bench height in window light."], ["Follow the subject", "Check where the hands, face or object sit when the picture becomes tall. If a single focal point cannot protect the story in every crop, plan a second shot."], ["Test the lettering", "Start with the original colours. Toggle the shaded gradient behind the headline, then check contrast where the letters cross the brightest detail in each crop."], ["Keep the credit with the photo", "Record who made the image, where you found it, the permitted use and any consent details. Write alt text for what a reader needs to know in this context."]],
  "motion": [["Match the cue to the job", "Use a brief acknowledgement for routine feedback. For a multi-step task, keep forward and back consistent. Reserve a signature gesture for a moment worth recognising."], ["Read the middle frame", "Compare a quick and a deliberate timing. Follow the element that moves first. Does it direct the eye to the changed information?"], ["Repeat without movement", "Use the keyboard to trigger the same change with reduced motion on. Look for a persistent label, a clear next action and focus that stays within reach."]],
  "illustration": [["Choose the moment", "Read the surrounding copy aloud. Sketch what the reader still needs to picture. A single object can signal a result. A scene can show what to expect."], ["Build the next drawing", "Keep one approved part. Give it a new setting while keeping the line weight and viewpoint. Name the ink, paper, fill and accent so another illustrator can reproduce it."], ["Hand it on", "Record the artist, source and permitted uses. If a drawing explains a step, write that step in words. If you use a style reference to generate more art, check permission for that use too."]],
  "graphics": [["Find a family resemblance", "Borrow one approved detail from a mark, drawing or material. Try your motif on two surfaces and decide how much can be cropped before it loses its character."], ["Give each line a meaning", "Make a small legend for a real process. Pair each change of line or colour with words someone can read."], ["Hand over a recipe", "Record the motif, grid, seed, palette role and allowed placements. Ask a teammate to recreate one version and make a second that still feels related."]],
  "layout": [["Choose the divisions", "A twelve-column grid can hold three equal stories or a half-width lead and two quarter-width details. Try both with the same headline. Which reflects what the reader came to find?"], ["Name the spaces", "The margin frames the page. The gutter separates panels. The inset protects the words inside each panel. Compare compact and roomy spacing with the guides on, then hide them and see which words still group together."], ["Find the first bad wrap", "Try your longest title, narrow the frame, and increase browser zoom. Check that words stay visible and that the supporting details follow the story in reading order. Record where your project should change layout."]],
  "website": [["Prototype the main action", "Place one real action and label it in context."], ["Walk the page", "Inspect the heading order, zoom and keyboard focus on the prototype."]],
  "business-cards": [["Choose a template", "Start with the size and safe area from the printer you intend to use."], ["Proof the trim", "Check bleed and crop marks in the file you send for a proof."]],
  "profiles": [["Try two crops", "Export square and circular-mask previews of the same source image."], ["Test recognition", "Study small-size mark rules, then inspect your avatar at its delivered size."]],
  "contact": [["Reserve a quiet zone", "Use the code area guidance to plan actual printed dimensions."], ["Fit the card", "Allow room for the readable destination and test a physical proof."]],
  "signatures": [["Check email support", "Look up the exact image or layout feature you intend to use."], ["Keep links meaningful", "Review image links with pictures disabled and give them useful text."]],
  "decks": [["Plan an accessible talk", "Pick one slide and check text size, contrast and the spoken equivalent of its visual."], ["Rebuild one slide", "Place a headline, image and source on a clear alignment grid."]],
  "letterhead": [["Set up the document", "Use your printer’s trim and bleed instructions for the stationery file."], ["Proof a real letter", "Set a full paragraph and a second page to test the text measure."]],
  "social": [["Proof the feed crop", "Try the same headline and image in two target aspect ratios."], ["Write the companion text", "Decide which visual information the post’s description must carry."]],
  "posters": [["Design for distance", "Set the headline and action at clearly different levels."], ["Make a physical proof", "Check the final size, trim and bleed for the actual printer."]],
  "stickers": [["Simplify the mark", "Compare a full lockup and a small-size alternative at print size."], ["Check the edge", "Ask the supplier for its cut path and bleed, then overlay both on the art."]],
  "hoodie": [["Choose the process", "Inspect which details survive embroidery before committing to the garment art."], ["Check placement", "Measure a mark at chest size and record the required clear space."]],
  "bottle": [["Use the object template", "Choose a representative object and use its printable area to plan the wrap."], ["Proof the join", "Wrap a paper strip around the actual diameter and mark the visible front."]],
  "journals": [["Lay out a spread", "Try the cover and an interior spread as different compositions."], ["Test the binding", "Make a folded proof and write close to its gutter."]],
  "components": [["Inspect a working component", "Record the action label and the states your own component must support."], ["Specify behaviour", "Choose the matching interaction pattern and check its keyboard requirements."]],
  "interaction": [["Trace a state sequence", "Follow an interaction with the keyboard and record focus and selection separately."], ["Check transitions", "Make sure feedback still reads when movement is reduced."]],
  "evidence": [["Explain a graphic", "Write a short summary plus the data a reader needs to recover exact values."], ["Check the encoding", "Check marks against their ground and provide a second cue where needed."]],
  "science": [["Typeset a real expression", "Inspect semantic notation that matches your real subject matter."], ["Check glyph coverage", "Compare the required symbols with the actual font file before selecting a fallback."]],
  "accessibility": [["Run a first review", "Try the relevant quick checks on one complete visitor task."], ["Inspect a specific pattern", "Use the matching pattern to investigate any keyboard or focus issue."]]
};

function toolkitFor(topic) {
  const shelf = el('section','','toolkit');
  shelf.setAttribute('aria-label',topic.name + ' toolkit');
  shelf.append(el('h4',topic.name + ' toolkit'));
  const list = el('ol');
  for (const [action,instruction] of toolkitStops[topic.id]) {
    const stop = el('li');
    stop.append(el('b',action),el('p',instruction));
    list.append(stop);
  }
  shelf.append(list);
  const related = {
    typography:[['product/science','Proof specialist type']],
    colour:[['product/evidence','Test chart ink on both papers']],
    graphics:[['product/interaction','Try keyboard feedback'],['product/evidence','Label a chart']],
    components:[['product/interaction','Rehearse this action']],
    interaction:[['product/accessibility','Record a review']],
    evidence:[['visual/colour','Edit your palette']],
    science:[['visual/fonts','Choose your font families']]
  };
  if (related[topic.id]) {
    const links = el('div','','product-links');
    for (const [route,label] of related[topic.id]) {
      const link = el('a',label); link.href = '#' + route; links.append(link);
    }
    shelf.append(links);
  }

  return shelf;
}
