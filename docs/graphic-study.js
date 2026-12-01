// Generate the same grid for a given seed. Changing the crop reveals a different part of it.
function graphicPattern(container, motif, seed) {
  let state = seed;
  function next() {
    state = (Math.imul(state,1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  }
  const cells = document.createDocumentFragment();
  for (let i = 0; i < 40 * 16; i++) {
    const visible = next() < .62;
    const turn = Math.floor(next() * 4);
    const cell = el('span');
    if (visible) {
      const mark = el('i','','graphic-mark');
      mark.dataset.shape = motif;
      if (motif !== 'own') mark.style.setProperty('--turn',turn * 90 + 'deg');
      cell.append(mark);
    }
    cells.append(cell);
  }
  container.replaceChildren(cells);
}

function graphicStudy(topic,page) {
  const saved = page.graphicStudy || {};
  const hasArt = safeImage(page.image);
  const lab = el('section','','graphic-study');
  const controls = el('div','','graphic-controls');
  function field(label,input) {
    const wrap = el('label',label); wrap.append(input); controls.append(wrap); return input;
  }
  function choice(label,options,value) {
    const select = field(label,el('select'));
    for (const [id,name] of options) select.add(new Option(name,id));
    if (options.some(([id])=>id === value)) select.value = value;
    return select;
  }
  const motifs = [['stitch','Running stitch'],['arc','Quarter circle'],['dot','Dot']];
  if (hasArt) motifs.push(['own','Your uploaded motif']);
  const motif = choice('Repeat this motif',motifs,saved.motif || (hasArt ? 'own' : 'stitch'));
  const crop = choice('Place the pattern',[['band','Header band'],['edge','Side margin']],saved.crop);
  const ground = choice('Proof paper',[['light','Light'],['dark','Dark']],saved.ground);
  const headline = field('Ticket heading',el('input')); headline.type = 'text'; headline.maxLength = 80;
  headline.value = saved.headline || ''; headline.placeholder = 'Saturday repair table';
  const seed = field('Pattern seed',el('input')); seed.type = 'number'; seed.min = 0; seed.max = 9999; seed.required = true;
  seed.value = Number.isInteger(saved.seed) && saved.seed >= 0 && saved.seed <= 9999 ? saved.seed : 7;
  const vary = el('button','Next variation'); vary.type = 'button'; controls.append(vary);

  const ticket = el('div','','graphic-ticket');
  const strip = el('div','','graphic-strip'); strip.setAttribute('aria-hidden','true');
  const tiles = el('div','','graphic-tiles'); strip.append(tiles);
  if (hasArt) tiles.style.setProperty('--graphic-image','url("' + page.image + '")');
  const body = el('div','','graphic-body'), title = el('strong','','graphic-title');
  const state = el('span','','graphic-state');
  const path = el('div','','graphic-path');
  const line = el('i'); line.setAttribute('aria-hidden','true');
  path.append(el('span','Received'),line,state);
  const ready = el('input'); ready.type = 'checkbox';
  const control = el('label','','graphic-ready'); control.append(ready,document.createTextNode('Mark repair ready'));
  body.append(el('small','Repair ticket'),title,path,control);
  ticket.append(strip,body);
  function updateState() {
    path.dataset.ready = String(ready.checked);
    state.textContent = ready.checked ? 'Ready to collect' : 'Awaiting repair';
  }
  ready.onchange = updateState;
  const primary = pageFor({id:'colour'})?.roles?.primary;
  const hasPrimary = /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(primary);
  if (hasPrimary) ticket.style.setProperty('--graphic-accent',primary);
  const note = el('p','','graphic-reading');
  const receipt = el('span'); receipt.id = 'graphic-receipt'; receipt.setAttribute('role','status');
  function redraw() {
    if (seed.validity.valid) graphicPattern(tiles,motif.value,seed.valueAsNumber);
    receipt.textContent = '';
  }
  function surface() {
    ticket.dataset.ground = ground.value; ticket.dataset.crop = crop.value;
    title.textContent = headline.value.trim() || headline.placeholder;
    note.textContent = motif.value === 'own' ? 'Your motif keeps its original colours and orientation. Check its edges against both papers.'
      : hasPrimary ? 'The pattern uses your saved primary colour. Switch papers to check where the motif loses definition.'
        : 'The pattern opens in grayscale. Save a primary swatch in Colour palette to proof these shapes in your own ink.';
    receipt.textContent = '';
  }
  motif.onchange = () => { redraw(); surface(); }; seed.oninput = redraw;
  vary.onclick = () => { seed.value = ((seed.valueAsNumber || 0) + 1) % 10000; redraw(); };
  ground.onchange = surface; crop.onchange = surface; headline.oninput = surface;
  const save = el('button','Copy for your LLM'); save.id = 'save-graphic-recipe';
  save.onclick = () => {
    if (!seed.reportValidity()) return;
    const graphicStudy = {motif:motif.value,seed:seed.valueAsNumber,crop:crop.value,ground:ground.value,headline:headline.value.trim()};
    handToLLM('graphics',$('graphic-receipt'),'I chose the ' + motif.selectedOptions[0].text.toLowerCase() + ' motif with pattern seed ' + graphicStudy.seed + ', placed as a ' + crop.selectedOptions[0].text.toLowerCase() + ' on the ' + ground.selectedOptions[0].text.toLowerCase() + ' ground.',
      {graphicStudy},graphicStudy.motif === 'own' && !safeImage(pageFor(topic)?.image) ? ['my own motif artwork'] : []);
  };
  const actions = el('div','','colour-controls'); actions.append(save,receipt);
  lab.append(el('h4','From one stitch to a repair ticket'),
    el('p','The Mend Club repeats a stitch along the ticket edge so neighbours can recognise its paperwork. The quiet centre leaves space for the repair details. Try another seed to rearrange the stitches, or enter an earlier number to bring its pattern back.'),
    controls,ticket,note,el('p','Tab to the checkbox and press Space. The ring tells you where you are. The dashed line becomes solid and the label changes when the repair is ready.'),actions);
  redraw(); surface(); updateState();
  return lab;
}
