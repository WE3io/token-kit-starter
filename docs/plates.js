// Worked examples belong to the textbook. Only deliberate edits enter a brand's export.
// A brand decides its colour set up front, in this order (COLOUR.md): three brand colours and a
// neutral tinted toward the primary. The kit is still built in stages. "tertiary" is the accent's key.
const paletteRoles = [
  ['primary','Primary','The colour people recognise the brand by, usually from the logo. It leads: brand moments and key surfaces.'],
  ['neutral','Neutral','Greys for text, surfaces and borders, tinted toward the primary so they belong to it. They fill most of every screen.'],
  ['secondary','Secondary','Supports the primary and widens the range: quieter sections, illustration and marketing.'],
  ['tertiary','Accent','A contrasting colour for highlights. It can be the action colour, so keep it rare.']
];
const pageColourRoles = [
  ['lightPage','Light page','The background on which you want to test light-theme lettering and icons.'],
  ['darkPage','Dark page','The background on which you want to test dark-theme lettering and icons.']
];
const typeRoles = [
  ['display','Display','Give headings and brand moments a voice, in a family with character. Try your longest title and see where it wraps.'],
  ['body','Body','Carry paragraphs and interface text in a family built for reading. Compare several lines at reading size and check the spacing.'],
  ['utility','Utility','Make labels, times and figures easy to scan, in the text family or a monospace. Check that 1, l, I, 0 and O stay distinct.']
];

const lessons = {
  purpose: ['statement','The need','Good objects get thrown away when a small repair feels out of reach.','Why we exist','Everyone deserves the confidence to mend an everyday object.','Would this purpose still hold if the workshop moved online?'],
  mission: ['sequence','Who','Neighbours with a broken household item','What we do','Pair each visitor with a volunteer repairer','Immediate outcome','They leave knowing how to make one repair.','Could a new teammate act on this sentence today?'],
  vision: ['contrast','Today','A broken lamp goes into a cupboard.','A possible future','Every neighbourhood has a place to learn the repair.','Describe a change someone outside your organisation could see.'],
  values: ['contrast','A choice','Fix the visitor’s radio for them to clear the queue.','Our principle in action','Put the screwdriver in their hand, even if it takes longer.','Name what you would give up to keep this principle.'],
  about: ['statement','First introduction','The Mend Club','Origin in one detail','Our first repair table was a borrowed kitchen table. Now neighbours bring their broken objects every Saturday.','Could someone repeat the introduction after hearing it once?'],
  audiences: ['sequence','Person','A first-time repairer','Moment','The handle comes off a favourite bag.','Need','A patient guide and a tool they can borrow.','Use one real situation; check the wording with someone who has lived it.'],
  value: ['contrast','Promise','Leave able to make the repair yourself.','Evidence to collect','Ask a visitor to demonstrate the last step without help.','Can a reader trace your claim to evidence you actually have?'],
  positioning: ['contrast','When a repair shop fits','I need someone to fix this for me today.','When the club fits','I have time to learn and want to fix the next one myself.','Name an occasion when the alternative is the better choice. Then put its name in your line: if it still reads true, sharpen the difference.'],
  onramp: ['sequence','Hesitation','Will anyone know how to fix my lamp?','First action','Ask about an item','What follows','A volunteer replies with the tools and session to try.','Read the action aloud. Does it predict what the visitor gets?'],
  voice: ['contrast','First draft','Your submission has been processed.','In our voice','We saved you a seat. Bring the lamp on Saturday.','Keep the fact the same and change how it sounds.'],
  vocabulary: ['contrast','Team shorthand','Intake triage','Visitor wording','Tell us what broke','Use the chosen words on a real sign or form.'],
  craft: ['contrast','Reference detail','A repair manual gives the hands and the tool a whole page. Borrow the scale of the gesture.','Boundary','Keep the drawing precise and the invitation warm. A fault diagram on the welcome page would make a beginner feel examined.','Can another person make a new page from your directions and explain one choice they rejected?'],
  logos: ['mark','At normal zoom, look at the tab first. Which detail survives at 16 pixels? Check the edges of the header logo against both backgrounds.'],
  colour: ['palette','Check pairs, not swatches: on each page, text needs 4.5:1 and icons or chart marks 3:1, and the dark page usually needs a lighter step. Where a brand colour fails as text, keep it for fills and decoration and give text its own role.'],
  fonts: ['faces','Does the headline carry a voice while the paragraph and time stay easy to read? Two similar sans serifs look like a mistake, so choose families that clearly differ or share a superfamily, with similar x-heights.'],
  typography: ['hierarchy','Read the label, headline, paragraph and caption at phone width: are the steps between sizes big enough to show the order at a glance? Then switch on increased text spacing and check that nothing clips or overlaps.'],
  icons: ['icons','Cover the labels and ask someone what each icon does. Look again at 16 px. Which interior gaps disappear? At 48 px, does one symbol look heavier than its neighbours?'],
  photography: ['photo','Give a teammate your brief and three candidate photos. Can they choose one and point to the detail that expresses your principle? Check that the detail survives the portrait crop.'],
  motion: ['motion','Try the action twice in quick succession. Can you change course immediately? Turn movement off and ask a teammate what changed using only the final words.'],
  illustration: ['drawing','At thumbnail size, which part still tells the story? On dark paper, do the thread and the silhouette still read?'],
  graphics: ['graphic','Try both papers. Can you read your heading, find the keyboard focus and tell the repair status with the colour covered?'],
  layout: ['layout','Hide the guides and read the narrow proof from top to bottom. Does the most important information still come first? Which details belong together?'],
  website: ['web','Mend a favourite thing.','Bring one broken object to a Saturday repair table.','Choose a session','Can a first-time visitor find the main action without scrolling?'],
  'business-cards': ['card','The Mend Club','Repair table · Saturdays','hello@example.org','Print at actual size and see whether the contact line is still readable.'],
  profiles: ['avatar','MC','Round crop','Square crop','Check the mark in both masks at the smallest profile size.'],
  contact: ['contact','Meet at the repair table','Find the next session','example.org/sessions','Scan your actual code from a printed proof. Keep a readable destination beside it.'],
  signatures: ['mail','Rae · Repair host','The Mend Club','Next session →','Read the signature with images disabled, then in dark mode. Can someone still tell who sent it and reply?'],
  decks: ['slide','Where does a repair begin?','With the object you already own.','Saturday workshop','Stand across the room from a projector. Which line do you read first, and have the action colour or thin lines washed out?'],
  letterhead: ['letter','The Mend Club','Dear neighbour,','Saturday’s table is ready. Bring your lamp and its plug.','Print two pages. Does the second page leave enough room for the letter?'],
  social: ['poster','Repair Saturday','Bring a broken lamp','10 AM · Community hall','View it at feed size on a phone, then crop it to a square. Do the date and subject stay together and readable?'],
  posters: ['poster','Fix it together.','Saturday repair table','10 AM · Free entry','From the far side of the room, what do you read first?'],
  stickers: ['sticker','MEND','Small-run sticker','Die-cut proof','Print one at its smallest size and check the thinnest stroke.'],
  hoodie: ['garment','MC','Left chest','One-colour print','Check the artwork against the fabric and the smallest printable detail.'],
  bottle: ['wrap','Mend Club','Front-facing area','Wrap seam','Roll a paper proof around the object. Can you read the name in one glance?'],
  journals: ['journal','Repair notes','Object / Fault / Fix','Leave room at the binding.','Write on a sample spread to check line spacing and gutter.'],
  components: ['product','Could another builder recreate the label, spacing and unavailable state from your recipe?'],
  interaction: ['product','Submit once without an answer, recover by keyboard, then confirm. Does the error say how to fix it without “please”, “sorry” or “invalid”, and does the confirmation say what happened?'],
  evidence: ['product','Compare zero, a missing observation and an estimate. Can a reader distinguish all three from the labels alone?'],
  science: ['product','Check the passage at reading size with someone who uses its language or notation.'],
  accessibility: ['product','Could someone repeat the recorded task on the same surface and locate each unresolved issue?']
};

function logoSpecimen(src, label, size) {
  if (!safeImage(src)) {
    const sketch = el('span',size === 'header' ? 'Your logo' : '', 'logo-placeholder logo-' + size);
    sketch.setAttribute('aria-label','Empty ' + size + ' artwork');
    return sketch;
  }
  const image = el('img','','logo-' + size);
  image.alt = label;
  image.src = src;
  return image;
}

function logoProof(page) {
  const pair = el('div','','logo-pair');
  const favicon = safeImage(page.favicon) ? page.favicon : page.image;
  for (const theme of ['Light','Dark']) {
    const proof = el('section','','logo-proof');
    proof.append(el('h4',theme + ' background'));
    const window = el('div','','logo-window logo-' + theme.toLowerCase());
    const tab = el('div','','logo-tab');
    tab.append(logoSpecimen(favicon,'Favicon on ' + theme.toLowerCase(),'favicon'),
      el('span', 'Home'), el('i','×'));
    const rail = el('div','','logo-rail');
    rail.append(tab);
    const header = el('div','','logo-mast');
    const menu = el('span','☰');
    menu.setAttribute('aria-hidden','true');
    header.append(logoSpecimen(page.image,(page.title || 'Logo') + ' on ' + theme.toLowerCase(),'header'),menu);
    window.append(rail,header);
    proof.append(window);
    pair.append(proof);
  }
  return pair;
}

function applyBookFace(sample,key,fonts) {
  const name = fonts.roles?.[key];
  if (name) sample.style.fontFamily = name;
  else if (key === 'display' && fonts.title) sample.style.fontFamily = fonts.title;
  const featured = fonts.roles?.display || fonts.title;
  if (fonts.font && (key === 'display' || (name && name === featured))) renderFont(sample,fonts.font);
}

function createPlate(topic, page, colourDraft) {
  const [format,...copy] = lessons[topic.id];
  const plate = el('figure','','plate plate-' + format);
  const proof = copy.pop();
  const caption = el('figcaption', 'Worked example · The Mend Club');
  plate.append(caption);
  if (format === 'product') {
    caption.textContent = {components:'Component recipe · booking action',interaction:'Form rehearsal · validation and recovery',evidence:'Data study · counts by category',science:'Type proof · language and notation',accessibility:'Accessibility review · evidence log'}[topic.id];
    plate.append(productStudy(topic,page));
  } else if (format === 'mark') {
    caption.textContent = 'Size test · page header and 16 px tab icon';
    plate.append(logoProof(page));
  } else if (format === 'palette') {
    caption.textContent = 'Palette study · identity colours';
    const strip = el('div','','palette-strip');
    for (const [key,label,reason] of paletteRoles) {
      const col = el('div','','swatch-column');
      const ink = page.roles?.[key];
      const face = el('div','','ink-sample ink-' + key);
      if (ink) face.style.setProperty('--ink-fill',ink);
      face.append(el('span',ink || 'Sketch','chip-label'));
      col.append(face,el('h4',label),el('p',reason)); strip.append(col);
    }
    plate.append(strip);
    const demo = el('div','','ticket-demo');
    for (const [key] of paletteRoles) if (page.roles?.[key]) demo.style.setProperty('--' + key,page.roles[key]);
    demo.append(el('span','Saturday repair table'),el('span','Session A'),el('i','●'));
    plate.append(demo,el('small','In use · masthead, session band and date marker'),colourStudy.create(topic,page,colourDraft));
  } else if (format === 'icons') {
    caption.textContent = 'Icon contact sheet';
    plate.append(iconStudy(topic,page));
  } else if (format === 'graphic') {
    caption.textContent = 'Pattern and line study · The Mend Club';
    plate.append(graphicStudy(topic,page));
  } else if (format === 'drawing') {
    caption.textContent = 'Illustration proof · The Mend Club';
    plate.append(illustrationStudy(page));
  } else if (format === 'motion') {
    caption.textContent = 'Motion proof · The Mend Club';
    plate.append(motionStudy(topic,page));
  } else if (format === 'photo') {
    caption.textContent = 'Photography contact sheet';
    plate.append(photoStudy(topic,page));
  } else if (format === 'layout') {
    caption.textContent = 'Layout proof';
    plate.append(layoutStudy(topic,page));
  } else if (format === 'hierarchy') {
    caption.textContent = 'Typesetter’s proof';
    plate.append(typeStudy(topic,page));
  } else if (format === 'faces') {
    caption.textContent = 'Type specimen · three jobs';
    const fonts = pageFor({id:'fonts'}) || {};
    const samples = ['Mend a favourite thing.', 'Bring a broken household object. Work through one repair with a neighbour, then take the skill home.', 'SAT 10:30  /  TABLE 01'];
    typeRoles.forEach(([key,label,why],i) => {
      const line = el('div','','spec-line');
      const meta = el('div','','spec-meta');
      meta.append(el('b',label),el('small', why));
      const sample = el('div', samples[i], 'glyph glyph-' + key);
      applyBookFace(sample,key,fonts);
      line.append(meta,sample); plate.append(line);
    });
  } else if (['contrast','statement','sequence','states'].includes(format)) {
    const composition = el('div','','study');
    for (let i=0;i<copy.length;i+=2) {
      const bit = el('div','','study-bit');
      bit.append(el('small',copy[i]),el('strong',copy[i+1])); composition.append(bit);
    }
    plate.append(composition);
  } else {
    const stage = el('div','','proof-stage');
    const mock = el('div','','mock mock-' + format);
    mock.append(el('strong',copy[0]),el('span',copy[1]),el('small',copy[2]));
    stage.append(mock); plate.append(stage);
  }
  return {plate,proof};
}
