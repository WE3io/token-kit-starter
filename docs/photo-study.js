// The study previews a smaller copy of your photograph. To keep it, give the file to your LLM for docs/assets/photography/.
async function photoPreview(file) {
  if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 20_000_000)
    throw new Error('Choose a JPEG, PNG or WebP file up to 20 MB.');
  const url = URL.createObjectURL(file);
  try {
    const image = new Image(); image.src = url;
    await image.decode();
    const scale = Math.min(1,1600 / Math.max(image.naturalWidth,image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1,Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1,Math.round(image.naturalHeight * scale));
    canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
    return canvas.toDataURL('image/webp',.84);
  } catch { throw new Error('This photo could not be opened. Try another image.'); }
  finally { URL.revokeObjectURL(url); }
}

// Map greyscale luminance onto the two actual palette endpoints.
function photoInkFilter(shadow,highlight) {
  const svgNode = tag => document.createElementNS('http://www.w3.org/2000/svg',tag);
  const svg = svgNode('svg'); svg.setAttribute('width','0'); svg.setAttribute('height','0');
  svg.setAttribute('aria-hidden','true'); svg.style.position = 'absolute';
  const filter = svgNode('filter'); filter.id = 'photo-inks'; filter.setAttribute('color-interpolation-filters','sRGB');
  const grey = svgNode('feColorMatrix'); grey.setAttribute('type','saturate'); grey.setAttribute('values','0');
  const transfer = svgNode('feComponentTransfer');
  const channels = hex => (hex.length === 4 ? [...hex.slice(1)].map(n => n+n) : hex.slice(1).match(/../g)).map(n => parseInt(n,16)/255);
  const from = channels(shadow), to = channels(highlight);
  ['R','G','B'].forEach((key,i) => {
    const channel = svgNode('feFunc' + key); channel.setAttribute('type','table');
    channel.setAttribute('tableValues',from[i] + ' ' + to[i]); transfer.append(channel);
  });
  filter.append(grey,transfer); svg.append(filter); return svg;
}

function photoLayerExamples() {
  const section = el('section','','photo-examples');
  const title = el('h4','Compare photo layers');
  const intro = el('p','Each frame uses the same crop. Look at what happens to the fine detail, the edges and the space behind the headline.');
  const plain = el('input'); plain.type = 'checkbox';
  const toggle = el('label','','photo-compare'); toggle.append(plain,document.createTextNode('Show all without effects'));
  const grid = el('div','','photo-example-grid');
  const pictures = [];
  function image() {
    const picture = el('img'); picture.alt = ''; pictures.push(picture); return picture;
  }
  let glassHeadline;
  for (const [key,label,note] of [
    ['original','Original','Find a sharp edge and a patch of even tone. Use those same spots to judge the other frames.'],
    ['tilt','Simulated tilt-shift','A sharp band across the middle draws the eye while the foreground and distance soften. Try a street scene shot from above.'],
    ['glass','Frosted glass','A translucent panel blurs the detail directly behind the headline. Check that the letters stay readable over both bright and busy areas.'],
    ['tint','Palette tint','One wash of your primary colour ties a set together. Check whether skin and product colours still read as intended.'],
    ['grain','Film grain','Fine noise breaks up smooth areas. Inspect a quiet patch of sky, then check whether small details still hold up.'],
    ['mask','Circle mask','A round crop gives a portrait a clear silhouette. Look for faces or hands lost at the corners.']
  ]) {
    const card = el('div','','photo-example');
    const frame = el('div','','photo-layer'); frame.dataset.layer = key;
    frame.append(image());
    if (key === 'tilt') frame.append(image());
    if (key === 'glass') { glassHeadline = el('span','','photo-glass-line'); frame.append(glassHeadline); }
    card.append(el('h5',label),frame,el('p',note)); grid.append(card);
  }
  plain.onchange = () => grid.classList.toggle('show-originals',plain.checked);
  const references = el('a','Treatment recipes in References →'); references.href = '#references/photography';
  section.append(title,intro,toggle,grid,references);
  return {section,update(src,headline) {
    for (const picture of pictures) if (picture.getAttribute('src') !== src) picture.src = src;
    glassHeadline.textContent = headline;
  }};
}

// Source and reuse details are beside the teaching image in assets/.
const samplePhoto = {
  file:'assets/erwin-bosman-unsplash-mending.webp',
  credit:'Erwin Bosman',
  url:'https://unsplash.com/photos/a-person-sewing-fabric-with-a-needle-and-thread-5RQARpcmWmo',
  alt:'Hands draw a needle and thread through pale fabric, with sewing tools spread across the table.'
};

function photoDirection() {
  const section = el('section','','photo-direction');
  section.append(el('h4','One repair, three possible briefs'));
  const spread = el('div','','direction-spread');
  const figure = el('figure');
  const image = el('img'); image.src = samplePhoto.file; image.alt = samplePhoto.alt;
  image.width = 1500; image.height = 1000;
  const credit = el('a',samplePhoto.credit + ' / Unsplash'); credit.href = samplePhoto.url;
  const caption = el('figcaption'); caption.append(credit); figure.append(image,caption);
  const reading = el('div','','direction-reading');
  reading.append(el('small','Worked brief · The Mend Club'),
    el('h5','“Put the tools in the learner’s hands.”'),
    el('p','A first-time visitor wonders whether they could mend something themselves. Choose candid documentary photography. Stand at the table and wait for the needle to go through the cloth. Leave the tools in the frame so the viewer can follow the work.'),
    el('p','In this photograph the hands are mid-stitch. A portrait of a finished repair would show the result, but a newcomer would have to guess how anyone got there.'));
  spread.append(figure,reading);
  const alternatives = el('details');
  alternatives.append(el('summary','How would another principle change the shot?'));
  const briefs = el('dl');
  briefs.append(el('dt','Make everyone feel welcome · environmental portrait'),
    el('dd','A visitor arriving alone wants to know who will greet them. Pull back to eye level, include the host and an open place at the table, and keep the room recognisable.'),
    el('dt','Make the quality visible · studio detail'),
    el('dd','A customer trusting you with a favourite jacket wants evidence of care. Frame the finished seam close, light it from the side and hold the stitch line in focus so they can inspect the work.'));
  alternatives.append(briefs);
  const prompt = el('p');
  const values = el('a','Values'); values.href = '#direction/values';
  prompt.append('Pick a principle from ',values,' and write the brief for your next shoot. What should the viewer be able to see for themselves?');
  section.append(spread,alternatives,prompt);
  return section;
}

function photoStudy(topic,page) {
  const saved = page.photoStudy || {};
  let source = safeImage(page.image) ? page.image : '', fileName = '';
  const lab = el('section','','photo-study');
  const roles = pageFor({id:'colour'})?.roles || {};
  const tokens = getComputedStyle(document.documentElement);
  function ink(role,fallback) {
    return /^#(?:[a-f0-9]{3}|[a-f0-9]{6})$/i.test(roles[role]) ? roles[role] : tokens.getPropertyValue('--sketch-palette-' + fallback).trim();
  }
  const primary = ink('primary','ink'), secondary = ink('secondary','wash');
  const upload = el('input'); upload.type = 'file'; upload.id = 'photo-upload'; upload.accept = 'image/jpeg,image/png,image/webp';
  const label = el('label','Choose your photograph'); label.htmlFor = upload.id;
  const hint = el('small','JPEG, PNG or WebP, up to 20 MB. This preview stays here. Give your LLM the original file to keep it.');
  hint.id = 'photo-file-hint'; upload.setAttribute('aria-describedby',hint.id);
  const remove = el('button','Remove photo');
  const fileRow = el('div','','photo-file'); fileRow.append(label,upload,remove,hint);

  function field(title,input) {
    const label = el('label',title); label.append(input); return label;
  }
  function textField(key,length) {
    const input = el('input'); input.type = 'text'; input.id = 'photo-' + key;
    input.maxLength = length; input.value = saved[key] || ''; return input;
  }
  function position(key) {
    const input = el('input'); input.type = 'range'; input.id = 'photo-' + key;
    input.min = '0'; input.max = '100'; input.value = saved[key] ?? 50; return input;
  }
  const treatment = el('select'); treatment.id = 'photo-treatment';
  for (const [value,name] of [['original','Original colours'],['mono','Monochrome'],['duotone','Duotone · primary and secondary']])
    treatment.add(new Option(name,value));
  if ([...treatment.options].some(option => option.value === saved.treatment)) treatment.value = saved.treatment;
  const x = position('x'), y = position('y');
  const headline = textField('headline',100); headline.placeholder = 'At the repair table';
  const scrim = el('input'); scrim.type = 'checkbox'; scrim.id = 'photo-scrim'; scrim.checked = saved.scrim !== false;
  const scrimLabel = el('label','','photo-scrim-control'); scrimLabel.append(scrim,document.createTextNode('Shade behind headline'));
  const controls = el('div','','photo-controls');
  controls.append(field('Print treatment',treatment),field('Headline to test',headline),scrimLabel,
    field('Frame left to right',x),field('Frame top to bottom',y));
  const title = el('h4');
  const sampleCredit = el('small');
  const photoLink = el('a',samplePhoto.credit); photoLink.href = samplePhoto.url;
  sampleCredit.append('Example photograph by ',photoLink,' on Unsplash.');
  const sheet = el('div','','photo-sheet');
  const crops = [['wide','Banner · 16:9'],['square','Tile · 1:1'],['portrait','Cover · 4:5']].map(([shape,label]) => {
    const cell = el('div','','photo-cell');
    const window = el('div','','photo-window photo-' + shape);
    const picture = el('img'), line = el('span','','photo-line');
    window.append(picture,line); cell.append(window,el('small',label)); sheet.append(cell);
    return {picture,line};
  });
  const examples = photoLayerExamples();
  lab.style.setProperty('--photo-tint',primary);
  const record = el('details','','photo-record');
  record.append(el('summary','Photo credit and description'));
  const credit = textField('credit',240), origin = textField('source',500), alt = textField('alt',500);
  record.append(field('Photographer or creator',credit),field('Original source or URL',origin),
    field('Alt text · what should a reader know?',alt));
  const save = el('button','Copy for your LLM'); save.id = 'save-photo-proof';
  const status = el('p'); status.id = 'photo-status'; status.setAttribute('role','status');
  const receipt = el('span'); receipt.id = 'photo-receipt'; receipt.setAttribute('role','status');
  const actions = el('div','','colour-controls'); actions.append(save,receipt);
  function draw() {
    headline.placeholder = source ? 'Your headline' : 'At the repair table';
    title.textContent = source ? 'Your photograph in three crops' : 'At the repair table · crop study';
    sampleCredit.hidden = Boolean(source);
    const src = source || samplePhoto.file;
    examples.update(src,headline.value || headline.placeholder);
    for (const {picture,line} of crops) {
      if (picture.getAttribute('src') !== src) picture.src = src;
      picture.alt = source ? alt.value : samplePhoto.alt;
      line.textContent = headline.value || headline.placeholder;
    }
    sheet.dataset.treatment = treatment.value;
    sheet.classList.toggle('with-scrim',scrim.checked);
    lab.style.setProperty('--focus',x.value + '% ' + y.value + '%');
    remove.hidden = record.hidden = !source;
  }
  function changeImage(src) {
    source = src;
    for (const input of [credit,origin,alt]) input.value = '';
    x.value = y.value = '50'; draw();
  }
  upload.onchange = async () => {
    const file = upload.files[0]; upload.value = '';
    if (!file) return;
    upload.disabled = save.disabled = remove.disabled = true;
    try {
      changeImage(await photoPreview(file)); fileName = file.name;
      status.textContent = 'Photo ready. Check the crops and add the credit before copying the note.';
    } catch (error) { status.textContent = error.message; }
    finally { upload.disabled = save.disabled = remove.disabled = false; }
  };
  remove.onclick = () => { changeImage(''); fileName = ''; status.textContent = 'Photo removed from this proof.'; upload.focus(); };
  for (const input of [treatment,scrim,x,y,headline,alt]) input.oninput = draw;
  save.onclick = () => {
    const photoStudy = {treatment:treatment.value,scrim:scrim.checked,x:Number(x.value),y:Number(y.value),headline:headline.value};
    if (source) Object.assign(photoStudy,{alt:alt.value,credit:credit.value,source:origin.value});
    const tried = Boolean(fileName);
    const values = {photoStudy};
    if (source || page.image) values.image = tried ? 'assets/photography/' + fileName : source;
    handToLLM('photography',$('photo-receipt'),'I chose the ' + treatment.selectedOptions[0].text.toLowerCase() + ' treatment' + (scrim.checked ? ' with a shade behind the headline' : '') + (source ? ', focused ' + x.value + '% across and ' + y.value + '% down' : '') + '.',
      values,tried ? [fileName] : []);
  };
  lab.append(photoInkFilter(primary,secondary),fileRow,status,title,sampleCredit,
    el('p','Shift the framing toward the detail you want to keep. Duotone maps shadows to your primary colour and highlights to your secondary. The shade behind the headline can be switched on with any treatment.'),
    controls,sheet,record,actions,examples.section);
  draw(); return lab;
}
