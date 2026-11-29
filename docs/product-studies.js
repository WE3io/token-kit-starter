// Product proofs stay local to the current book, including when the source page is inherited.
function productStudy(topic,page) {
  const lab = el('section','','product-study');
  const fields = el('div','','product-fields');
  const proof = el('div','','product-proof');
  const saved = page.productStudy || {};
  const controls = {};
  function field(key,label,{initial = '',options,area = false,hint = '',type = 'text',parent = fields} = {}) {
    const wrap = el('div','','product-field');
    const input = el(options ? 'select' : area ? 'textarea' : 'input');
    input.id = 'product-' + key;
    if (options) {
      for (const [value,name] of options) input.add(new Option(name,value));
    } else if (area) { input.rows = 3; input.maxLength = 2400; }
    else { input.type = type; input.maxLength = 200; }
    input.value = saved[key] ?? initial;
    if (options && input.selectedIndex < 0) input.selectedIndex = 0;
    const caption = el('label',label); caption.htmlFor = input.id;
    wrap.append(caption,input);
    if (hint) {
      const note = el('small',hint); note.id = input.id + '-hint';
      input.setAttribute('aria-describedby',note.id); wrap.append(note);
    }
    parent.append(wrap); controls[key] = input; return input;
  }
  const fonts = pageFor({id:'fonts'}) || {};
  const palette = pageFor({id:'colour'})?.roles || {};
  const recipe = pageFor({id:'components'})?.productStudy || {};
  const name = brand.name === 'My brand' ? 'The Mend Club' : brand.name;
  const context = {field,fields,proof,fonts,palette,recipe,name};
  const build = {components:componentProof,interaction:interactionProof,evidence:evidenceProof,science:specialistProof,accessibility:accessRecord}[topic.id];
  const {paint,saveLabel} = build(context);
  const button = el('button',saveLabel); button.id = 'save-product-proof';
  const receipt = el('span'); receipt.id = 'product-receipt'; receipt.setAttribute('role','status');
  const actions = el('div','','colour-controls'); actions.append(button,receipt);
  fields.addEventListener('input',()=>{ receipt.textContent = ''; paint(); });
  button.onclick = () => {
    paint();
    for (const input of Object.values(controls)) if (!input.reportValidity()) return;
    const productStudy = Object.fromEntries(Object.entries(controls).map(([key,input])=>[key,input.value]));
    const stored = writePage(topic,{...pageFor(topic),productStudy});
    render(); $('save-product-proof').focus({preventScroll:true});
    $('product-receipt').textContent = stored ? 'Saved in your book.' : 'Saved in this tab. Download your book to keep it.';
  };
  lab.append(fields,proof,actions); paint(); return lab;
}

function applyProductRecipe(card,palette,fonts) {
  const fill = colourStudy.hex(palette.primary);
  if (fill) {
    card.style.setProperty('--color-action',fill);
    card.style.setProperty('--color-on-action',colourStudy.readableInk(fill));
  }
  applyBookFace(card,'body',fonts);
}

function componentProof({field,proof,fonts,palette,name}) {
  const action = field('action','Action label',{initial:'Reserve a place'}); action.required = true;
  const job = field('job','When to use this action',{initial:'When a visitor has chosen a workshop.'});
  const reason = field('reason','Why it can be unavailable',{initial:'All places are booked.'}); reason.required = true;
  const compact = field('density','Spacing',{options:[['comfortable','Comfortable'],['compact','Compact']]});
  const sheet = el('div','','product-pair'); proof.append(sheet);
  const specimens = [];
  for (const mode of ['Light','Dark']) {
    const card = el('div','','product-card'); card.dataset.paper = mode;
    const label = el('small',name + ' · ' + mode + ' paper');
    const active = el('button','','product-action'); active.type = 'button';
    const disabled = el('button','','product-action'); disabled.disabled = true;
    const why = el('small'), result = el('span'); result.setAttribute('role','status');
    const context = el('p');
    applyProductRecipe(card,palette,fonts);
    active.onclick = () => { result.textContent = 'Action received in this example.'; };
    card.append(label,context,active,result,el('small','Unavailable'),disabled,why);
    sheet.append(card); specimens.push({active,disabled,context,why,result});
  }
  proof.append(el('p','The fill uses color.action and the label uses color.on-action. This proof tries your primary swatch as the fill and chooses readable lettering.'),el('p','Tab to the available action and press Enter or Space. The same label appears when capacity runs out, with the reason beside it.'));
  return {saveLabel:'Save component recipe',paint() {
    sheet.dataset.density = compact.value;
    for (const s of specimens) {
      s.active.textContent = s.disabled.textContent = action.value.trim() || 'Reserve a place';
      s.context.textContent = job.value; s.why.textContent = reason.value; s.result.textContent = '';
    }
  }};
}

function interactionProof({field,proof,recipe,palette,fonts}) {
  const label = field('label','Required field label',{initial:'Workshop name'});
  const error = field('error','How to fix an empty entry',{initial:'Enter the workshop you want to attend.'});
  const success = field('success','Confirmation wording',{initial:'Your place is reserved.'});
  for (const input of [label,error,success]) input.required = true;
  const form = el('form','','product-card'); form.noValidate = true;
  form.dataset.density = recipe.density; applyProductRecipe(form,palette,fonts);
  const summary = el('div','','product-error'); summary.tabIndex = -1; summary.hidden = true;
  const summaryLink = el('a'); summaryLink.href = '#trial-field';
  const title = el('strong','Check your entry'); summary.append(title,summaryLink);
  const caption = el('label'); caption.htmlFor = 'trial-field';
  const trial = el('input'); trial.id = 'trial-field'; trial.required = true;
  const message = el('span'); message.id = 'trial-error'; message.hidden = true;
  const submit = el('button',recipe.action || 'Reserve a place','product-action'); submit.type = 'submit';
  const result = el('p'); result.setAttribute('role','status');
  summaryLink.onclick = event => {event.preventDefault();trial.focus();};
  function reset() {
    summary.hidden = message.hidden = true; result.textContent = '';
    trial.removeAttribute('aria-invalid'); trial.removeAttribute('aria-describedby');
  }
  trial.oninput = () => {result.textContent = '';};
  form.onsubmit = event => {
    event.preventDefault(); reset();
    if (!trial.value.trim()) {
      summaryLink.textContent = message.textContent = error.value.trim() || 'Enter a workshop name.';
      summary.hidden = message.hidden = false;
      trial.setAttribute('aria-invalid','true'); trial.setAttribute('aria-describedby',message.id);
      summary.focus(); return;
    }
    result.textContent = success.value.trim() || 'Entry saved.';
  };
  form.append(summary,caption,trial,message,submit,result);
  proof.append(el('h4','Try both journeys'),el('p','Submit an empty entry. Follow the error link, type a value and submit again. This rehearsal keeps the value in the field.'),form);
  return {saveLabel:'Save feedback wording',paint(){reset();caption.textContent = (label.value.trim() || 'Workshop name') + ' (required)';}};
}

function evidenceProof({field,proof,palette}) {
  const question = field('question','Question the chart answers',{initial:'How many items came to each repair table?'}); question.required = true;
  const unit = field('unit','Unit',{initial:'items'}); unit.required = true;
  const rows = field('rows','Counts to compare',{area:true,initial:'Lamps | 12\nRadios | 0\nClocks | ?\nBags | ~8',
    hint:'One category per line. Use a vertical bar before its count, ? for missing, or ~ before an estimate.'});
  const summary = field('summary','What should the reader notice?',{hint:'Add your takeaway, or keep the automatic count of observations and gaps.'});
  const theme = field('paper','Chart paper',{options:[['Light','Light'],['Dark','Dark']]});
  const seriesFields = {};
  for (const mode of ['Light','Dark']) {
    const input = field('series'+mode,mode+' paper · series ink',{hint:'Optional hex colour. Blank uses your primary swatch, or the sketch ink.'});
    input.maxLength = 7; input.pattern = '#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})'; input.placeholder = '#RRGGBB';
    seriesFields[mode] = input;
  }
  const card = el('section','','product-card');
  const heading = el('h4'), caption = el('p'), chart = el('div','','count-chart'), contrastNote = el('p');
  chart.setAttribute('aria-hidden','true');
  const table = el('table'), tableTitle = el('caption','Values behind the chart');
  table.append(tableTitle);
  const head = table.createTHead().insertRow();
  for (const text of ['Category','Count','Evidence']) {const th = el('th',text); th.scope='col';head.append(th);}
  const body = table.createTBody();
  const warning = el('p'); warning.id = 'counts-error'; warning.setAttribute('role','status');
  rows.setAttribute('aria-describedby',rows.getAttribute('aria-describedby') + ' ' + warning.id);
  card.append(heading,caption,chart,table); proof.append(warning,card,contrastNote);
  return {saveLabel:'Save data proof',paint() {
    const data = [];
    const lines = rows.value.trim().split('\n');
    let problem = lines.length > 24 ? 'Use up to 24 categories for this comparison.' : '';
    for (const [i,line] of lines.entries()) {
      if (problem) break;
      const parts = line.split('|').map(part=>part.trim());
      const [category,count] = parts; const n = Number(count?.replace(/^~/,''));
      if (parts.length !== 2 || !category || !(count === '?' || (/^~?\d+$/.test(count) && Number.isSafeInteger(n)))) {
        problem = 'Line ' + (i+1) + ' needs a category and a whole count, ? or ~ followed by a count.'; break;
      }
      data.push({category,n:count === '?' ? null : n,kind:count === '?' ? 'Missing' : count.startsWith('~') ? 'Estimate' : 'Observed'});
    }
    rows.setCustomValidity(problem); warning.textContent = problem; card.hidden = contrastNote.hidden = Boolean(problem);
    if (problem) return;
    const dark = theme.value === 'Dark';
    const tokens = getComputedStyle(document.documentElement);
    const base = key=>colourStudy.hex(tokens.getPropertyValue('--sketch-palette-'+key));
    const paper = colourStudy.hex(dark ? palette.darkPage : palette.lightPage) || base(dark?'ink':'sheet');
    const ink = colourStudy.readableInk(paper);
    const series = colourStudy.hex(seriesFields[theme.value].value) || colourStudy.hex(palette.primary) || ink;
    const ratio = colourStudy.contrast(series,paper);
    card.style.setProperty('--proof-paper',paper); card.style.setProperty('--proof-ink',ink); card.style.setProperty('--series',series);
    contrastNote.textContent = 'Series ink on '+theme.value.toLowerCase()+' paper · '+colourStudy.ratioLabel(ratio)+(ratio<3?' · below the 3:1 mark target. Try another series ink for this paper.':' · meets the 3:1 mark target.');
    heading.textContent = question.value; caption.textContent = summary.value.trim() || data.filter(d=>d.kind === 'Observed').length + ' observed · ' + data.filter(d=>d.kind === 'Estimate').length + ' estimated · ' + data.filter(d=>d.kind === 'Missing').length + ' missing'; head.cells[1].textContent = unit.value || 'Count';
    body.replaceChildren(); chart.replaceChildren();
    const max = Math.max(1,...data.map(d=>d.n || 0));
    for (const d of data) {
      const row = body.insertRow(); const key = el('th',d.category); key.scope = 'row'; row.append(key);
      row.insertCell().textContent = d.n === null ? '—' : d.n.toLocaleString();
      row.insertCell().textContent = d.kind;
      const bar = el('div','','count-row'); const track = el('span','','count-track');
      const mark = el('i'); mark.style.width = (100 * (d.n || 0) / max)+'%'; mark.hidden = !d.n; mark.dataset.kind = d.kind;
      track.append(mark); bar.append(el('span',d.category),track,el('span',d.n === null ? 'Missing' : (d.kind === 'Estimate'?'≈ ':'') + d.n.toLocaleString())); chart.append(bar);
    }
  }};
}

function specialistProof({field,proof,fonts}) {
  const language = field('language','Passage language',{options:[['en','English'],['ar','Arabic'],['he','Hebrew'],['fr','French'],['ja','Japanese']]});
  const passage = field('passage','Your specimen',{area:true,hint:'Leave blank to try a sample for the selected language.'});
  const samples = {en:'Repair station',ar:'محطة الإصلاح',he:'תחנת תיקון',fr:'Atelier de réparation',ja:'修理工房'};
  const card = el('div','','product-card'); const line = el('p','','script-line'), units = el('p');
  applyBookFace(line,'body',fonts);
  const formula = el('div'); formula.innerHTML = '<math aria-label="one half"><mfrac><mn>1</mn><mn>2</mn></mfrac></math> · H<sub>2</sub>O · <code>i != 1</code>';
  card.append(el('small','Passage in your body type'),line,el('small','Numbers and units'),units,el('small','Fraction, chemical formula and code'),formula);
  proof.append(card,el('p','Ask a reader of the language to check punctuation, order and character shapes. Record the fallback font for any missing glyphs in your page notes.'));
  return {saveLabel:'Save type specimen',paint() {
    line.textContent = passage.value || samples[language.value];
    line.lang = language.value; line.dir = ['ar','he'].includes(language.value) ? 'rtl' : 'ltr';
    units.lang = language.value; units.dir = line.dir;
    units.textContent = new Intl.NumberFormat(language.value,{style:'unit',unit:'kilometer',unitDisplay:'short'}).format(1234.5);
  }};
}

function accessRecord({field,fields,proof}) {
  const task = field('task','Surface, version and task',{hint:'For example, reserve a place on the workshop booking page.'}); task.required = true;
  field('tester','Checked by'); field('date','Review date',{type:'date'});
  const checks = [
    ['automatic','Automated scan','Record the tool, scope and findings.'],
    ['emulated','Emulated settings','Try forced colours, reduced motion or a narrow viewport.'],
    ['keyboard','Keyboard journey','Follow the task from entry to confirmation.'],
    ['reader','Screen reader','Record the reader, browser and what was announced.'],
    ['people','Session with a disabled participant','Record the observed barrier or outcome without personal details.']
  ];
  const observations = [];
  for (const [key,name,hint] of checks) {
    const row = el('fieldset','','review-row'); const legend = el('legend',name); row.append(legend);
    fields.append(row);
    const status = field(key,'Result',{parent:row,options:[['untested','Untested'],['observed','Worked as expected'],['issue','Issue found']]});
    const notes = field(key+'Notes','Evidence or next step',{parent:row,hint}); observations.push([status,notes]);
  }
  const count = el('strong'); proof.append(count,el('p','Keep untested rows open. For an issue, describe what happened, who will follow up and what to try again.'));
  return {saveLabel:'Save review record',paint() {
    let tested = 0, issues = 0;
    for (const [status,notes] of observations) {
      const checked = status.value !== 'untested';
      if (checked) tested++;
      if (status.value === 'issue') issues++;
      notes.setCustomValidity(checked && !notes.value.trim() ? 'Describe what you observed for this result.' : '');
    }
    count.textContent = tested+' of '+checks.length+' checks recorded · '+issues+' open '+(issues===1?'issue':'issues');
  }};
}
