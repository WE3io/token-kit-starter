// A spread presents recorded decisions. Teaching examples and controls live below it.
// wordsLang is the language of the brand's words. The sketchbook's labels keep the page's own language.
function brandSpread(topic,page,wordsLang) {
  const filled = has(page);
  const spread = el('section','','brand-spread');
  const ui = node => { if (spread.lang) node.lang = document.documentElement.lang; return node; };
  if (filled && wordsLang) spread.lang = wordsLang;
  spread.dataset.state = filled ? 'filled' : 'sketch';
  spread.dataset.subject = topic.id;
  const fonts = pageFor({id:'fonts'}) || {};
  const primary = colourStudy.hex(pageFor({id:'colour'})?.roles?.primary);
  if (filled && primary) spread.style.setProperty('--brand-accent',primary);
  const label = ui(el('small',filled ? topic.name : 'Sketch · '+topic.name));
  const feature = el('div','','spread-feature');
  const title = el('p',filled ? page.title || (page.websiteComposition && pageFor({id:'mission'})?.title) || topic.name : topic.label,'spread-title');
  if (filled) applyBookFace(title,'display',fonts);
  feature.append(title); spread.append(label,feature);

  function word(node, field, source = topic) {
    const translation = wordsIn && storedPageFor(source)?.translations?.[wordsIn];
    if (field && field.split('.').reduce((value, key) => value?.[key], translation)) node.lang = wordsIn;
    return node;
  }
  if (page.title) word(title,'title');
  else if (filled && page.websiteComposition && pageFor({id:'mission'})?.title) word(title,'title',{id:'mission'});
  else ui(title);

  function image(src,alt,cls,field) {
    if (!safeImage(src)) return;
    const picture = el('img','',cls); picture.src = src; picture.alt = alt || ''; feature.append(word(picture,field));
  }
  if (!filled) {
    const sample = el('div','','sketch-sample');
    sample.setAttribute('aria-hidden','true');
    if (['fonts','typography','vocabulary','voice','science'].includes(topic.id)) sample.textContent = 'Aa';
    else if (['logos','illustration','photography','craft','icons'].includes(topic.id)) sample.classList.add('sketch-frame');
    else if (['colour','graphics','layout','evidence'].includes(topic.id)) sample.classList.add('sketch-strip');
    else sample.classList.add('sketch-lines');
    feature.append(sample); spread.append(el('p',topic.purpose,'spread-reading')); return spread;
  }
  if (topic.id === 'logos' && safeImage(page.image)) {
    const marks = el('div','','spread-marks');
    for (const ground of ['Light','Dark']) {
      const panel = el('figure'); panel.dataset.paper = ground;
      const mark = el('img'); mark.src = page.image; mark.alt = page.title || 'Brand mark';
      panel.append(page.title ? word(mark,'title') : ui(mark),ui(el('figcaption',ground+' ground'))); marks.append(panel);
    }
    feature.append(marks);
  } else image(page.image,page.illustrationAlt || page.photoStudy?.alt || page.title,'spread-image',page.illustrationAlt ? 'illustrationAlt' : page.photoStudy?.alt ? null : 'title');
  image(page.favicon,'Small mark','spread-favicon');
  if (page.iconSet?.length) {
    const icons = el('div','','spread-icons');
    for (const item of page.iconSet.filter(item=>safeImage(item.src))) {
      const fig = el('figure'), img = el('img'); img.src = item.src; img.alt = '';
      fig.append(img,el('figcaption',item.label || item.name)); icons.append(fig);
    }
    feature.append(icons);
  }
  if (topic.kind === 'palette') {
    const colours = el('div','','spread-palette');
    const roles = Object.entries(page.roles || {}).map(([name,hex])=>({name,hex}));
    for (const {name,hex} of [...roles,...swatches(page.notes || '')]) {
      if (!colourStudy.hex(hex)) continue;
      const item = el('div'), chip = el('i'); chip.style.backgroundColor = hex;
      item.append(chip,el('b',name),el('small',hex)); colours.append(item);
    }
    if (colours.children.length) feature.append(colours);
  }
  if (topic.kind === 'font') {
    for (const [key,label] of typeRoles) {
      if (!page.roles?.[key] && !(key === 'display' && page.font)) continue;
      const sample = el('p',page.roles?.[key] || page.title || 'Aa','spread-font');
      applyBookFace(sample,key,page); feature.append(ui(el('small',label)),sample);
    }
  }
  const notes = el('div','','spread-reading');
  if (page.notes) notes.append(word(el('p',page.notes),'notes'));
  if (page.photoRationale) notes.append(word(el('p',page.photoRationale),'photoRationale'));
  if (topic.id === 'website' && page.websiteComposition) {
    const headline = pageFor({id:'mission'})?.title, invitation = pageFor({id:'onramp'})?.title;
    image(pageFor({id:'logos'})?.image,'Brand mark','spread-favicon');
    if (headline && title.textContent !== headline) feature.append(word(el('p',headline,'spread-font'),'title',{id:'mission'}));
    if (invitation) feature.append(word(el('strong',invitation,'spread-invitation'),'title',{id:'onramp'}));
  }
  const facts = el('dl','','spread-facts');
  function fact(name,value,field) {
    if (value === undefined || value === null || value === '') return;
    const part = el('div'); part.append(ui(el('dt',name)),word(el('dd',String(value)),field)); facts.append(part);
  }
  if (topic.id === 'about' && languages().length) fact('Languages',languages().map(languageName).join(', '));
  if (page.craft) {
    fact('Annotated references',page.craft.board,'craft.board'); fact('Tensions',page.craft.tensions,'craft.tensions'); fact('Anti-references',page.craft.limits,'craft.limits');
  }
  const type = page.typeStudy;
  if (type) {
    if (type.headline) {
      const headline = el('strong',type.headline,'spread-font'); applyBookFace(headline,'display',fonts); feature.append(headline);
    }
    if (type.copy) {
      const copy = el('p',type.copy); applyBookFace(copy,'body',fonts); notes.append(copy);
    }
    fact('Scale',type.scale); fact('Line length',type.measure && type.measure+' characters');
  }
  const layout = page.layoutStudy;
  if (layout) {
    const grid = el('div','','spread-grid'); grid.dataset.pattern = layout.pattern;
    for (const panel of layout.panels || []) {
      if (!panel.title && !panel.copy) continue;
      const block = el('div'); block.append(el('strong',panel.title),el('p',panel.copy)); grid.append(block);
    }
    if (grid.children.length) feature.append(grid);
    fact('Grid',layout.frame); fact('Composition',layout.pattern); fact('Density',layout.density);
  }
  const motion = page.motionStudy;
  if (motion) { fact('Cue',motion.scene); fact('Pace',motion.pace); fact('Easing',motion.ease); fact('Result',motion.wording?.[motion.scene]); }
  const photo = page.photoStudy;
  if (photo) { fact('Treatment',photo.treatment); fact('Headline',photo.headline); fact('Credit',photo.credit); fact('Source',photo.source); }
  const graphic = page.graphicStudy;
  if (graphic) {
    if (['dot','stitch','arc','own'].includes(graphic.motif) && (graphic.motif !== 'own' || safeImage(page.image))) {
      const ticket = el('div','','graphic-ticket'); ticket.dataset.ground = graphic.ground; ticket.dataset.crop = graphic.crop;
      if (primary) ticket.style.setProperty('--graphic-accent',primary);
      const strip = el('div','','graphic-strip'), tiles = el('div','','graphic-tiles');
      strip.setAttribute('aria-hidden','true');
      if (safeImage(page.image)) tiles.style.setProperty('--graphic-image','url("'+page.image+'")');
      graphicPattern(tiles,graphic.motif,graphic.seed); strip.append(tiles); ticket.append(strip);
      if (graphic.crop === 'edge') ticket.append(el('div',graphic.headline,'graphic-body'));
      feature.append(ticket);
    }
    fact('Motif',graphic.motif); fact('Placement',graphic.crop); fact('Pattern seed',graphic.seed); fact('Heading',graphic.headline); }
  const drawing = page.illustrationStudy;
  if (drawing) { fact('Drawing',drawing.source); fact('Thread accent',drawing.accent ? 'Brand colour' : 'Ink only'); }
  if (page.iconStudy) fact('Icon colour',page.iconStudy.mode);
  const product = page.productStudy;
  if (product) {
    const fields = {action:'Action',job:'Use',reason:'Unavailable when',density:'Spacing',label:'Field',error:'Correction',success:'Confirmation',question:'Question',unit:'Unit',summary:'Takeaway',rows:'Counts',seriesLight:'Light chart ink',seriesDark:'Dark chart ink',paper:'Paper',language:'Language',passage:'Passage',task:'Task',tester:'Reviewer',date:'Date'};
    for (const [key,name] of Object.entries(fields)) fact(name,product[key]);
    for (const [key,name] of [['automatic','Automated scan'],['emulated','Emulation'],['keyboard','Keyboard'],['reader','Screen reader'],['people','Participant session']]) {
      if (product[key]) fact(name,[product[key],product[key+'Notes']].filter(Boolean).join(' · '));
    }
  }
  if (facts.children.length) notes.append(facts);
  if (notes.children.length) spread.append(notes);
  return spread;
}

function topicGuidance(topic,page) {
  const entries = referenceGroups.flatMap(group=>group.entries).filter(entry=>entry.topics.includes(topic.id));
  const guides = entries.filter(e=>/github\.com\/WE3io\/token-kit-starter\/blob\/main\/[^#]+\.md$/i.test(e.url));
  const primaryFiles = {fonts:'FONTS',logos:'LOGOS',colour:'COLOUR',typography:'TYPOGRAPHY',icons:'ICONS',motion:'MOTION',graphics:'GRAPHICS',science:'TYPOGRAPHY',evidence:'DATA',accessibility:'ACCESSIBILITY',craft:'CRAFT',photography:'PHOTOGRAPHY',illustration:'ILLUSTRATION',layout:'LAYOUT',website:'CHANNELS',purpose:'STRATEGY',mission:'STRATEGY',vision:'STRATEGY',values:'STRATEGY',about:'STRATEGY',audiences:'STRATEGY',value:'STRATEGY',positioning:'STRATEGY',onramp:'STRATEGY',components:'COMPONENTS',interaction:'COMPONENTS'};
  const specialist = topic.id === 'science' && entries.find(e=>e.url.endsWith('TYPOGRAPHY.md#specialist-content'));
  const primary = specialist || guides.find(e=>e.url.endsWith('/'+primaryFiles[topic.id]+'.md')) || guides[0];
  const prompt = el('details','','book-drawer'); prompt.classList.add('conversation');
  prompt.append(el('summary','Discuss '+topic.name.toLowerCase()+' with your LLM'));
  const mission = pageFor({id:'mission'})?.title, audience = pageFor({id:'audiences'})?.title;
  const content = [
    projectRepositoryLine(),
    'Help me decide '+topic.name.toLowerCase()+' for '+(brand.name === 'My brand' ? 'my project' : brand.name)+'. Start with this section. Look at any relevant existing brand work and ask what I want to keep or change.',
    mission && 'Our stated mission: '+mission, audience && 'Our stated audience: '+audience,
    has(page) && 'I have already started this page. Ask which parts I have chosen and which are experiments.',
    languages().length > 1 && 'We publish in '+languages().map(languageName).join(', ')+'. The first is the main language.',
    translating() && 'I am writing this page in '+languageName(translating())+'. Help me keep our voice in that language rather than translating word for word.',
    page.title && 'Current entry: '+page.title,
    page.notes && 'Notes from this page: '+page.notes,
    Object.keys(page.roles || {}).length && 'Recorded roles: '+Object.entries(page.roles).map(([key,value])=>key+' = '+value).join(', '),
    // A topic can name several guide sections in manual.js (guides); otherwise its primary guide.
    (topic.guides?.length || primary) && ((topic.guides?.length || 1) > 1 ? 'Read these guides if you can access them, or ask me to share them:\n' : 'Read this guide if you can access it, or ask me to share it:\n')+(topic.guides?.length ? topic.guides : [primary.url]).map(url=>'- '+url).join('\n'),
    topic.start,
    'Ask one question at a time. Use a real audience situation to test the answer. Identify anything we are assuming. Offer alternatives, say which you would choose and why, and leave the final call to me.',
    'If we stall, or an answer could belong to any brand, try one of the moves in https://github.com/WE3io/token-kit-starter/blob/main/PARTNER.md#moves-that-push-exploration and tell me which one you are using.',
    'When I decide, record it in my project\'s docs/content.js on the '+topic.id+' page: the wording, the reason, and what we tried and why it lost, in the page\'s tried list. If you can\'t edit my project, keep the page in our conversation and give me the complete entry. If a design value will recur, propose its role, theme and consuming element, and name the kit piece it fills (https://github.com/WE3io/token-kit-starter/blob/main/KIT.md). Identify what belongs in copy or an asset file.',
    showSketchbookChange(topic.id),
    'When I paste a note from one of the sketchbook\'s studies, question it before you record it.'
  ].filter(Boolean).join('\n\n');
  const box = el('textarea'); box.value = content; box.readOnly = true; box.rows = 7; box.setAttribute('aria-label','Conversation starter for '+topic.name);
  const copy = el('button','Copy conversation starter'), receipt = el('span'); receipt.setAttribute('role','status');
  bindPromptCopy(copy,box,receipt);
  const actions = el('div','','colour-controls'); actions.append(copy,receipt);
  prompt.append(box,actions);

  const sources = el('details','','book-drawer topic-sources'); sources.append(el('summary','Guides and references'));
  if (primary) {
    const link = el('a','Read '+primary.url.split('/').pop()); link.href = primary.url; sources.append(link);
  }
  const list = el('ul');
  for (const entry of entries) {
    if (entry === primary) continue;
    const li = el('li'), a = el('a',entry.title); a.href = entry.url;
    li.append(a,el('small',entry.note)); list.append(li);
  }
  const index = el('a','Browse the full reference index'); index.href = '#references';
  const filtered = el('a','References for '+topic.name.toLowerCase()); filtered.href = '#references/'+topic.id;
  const links = el('div','','product-links'); links.append(filtered,index);
  sources.append(list,links); return {prompt,sources};
}

function bindPromptCopy(button,box,receipt) {
  button.onclick = async () => {
    try {await navigator.clipboard.writeText(box.value); receipt.textContent = 'Copied.';}
    catch {
      const drawer = box.closest('details');
      if (drawer) drawer.open = true;
      box.focus(); box.select(); receipt.textContent = 'Prompt selected. Use your device’s copy command.';
    }
  };
}
