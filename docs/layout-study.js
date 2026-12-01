function layoutStudy(topic,page) {
  const saved = page.layoutStudy || {};
  const type = pageFor({id:'typography'})?.typeStudy || {};
  const families = pageFor({id:'fonts'}) || {};
  const primary = pageFor({id:'colour'})?.roles?.primary;
  const lab = el('section','','layout-study');
  const controls = el('div','','layout-controls');
  function select(key,label,choices) {
    const group = el('label',label);
    const input = el('select'); input.id = 'layout-' + key;
    for (const [value,name] of choices) input.add(new Option(name,value));
    if (choices.some(([value]) => value === saved[key])) input.value = saved[key];
    group.append(input); controls.append(group);
    return input;
  }
  const frame = select('frame','Preview width',[['available','Available space'],['medium','Medium frame'],['narrow','Narrow frame']]);
  const pattern = select('pattern','Composition',[['feature','Lead story + details'],['equal','Equal panels']]);
  const density = select('density','Spacing',[['roomy','Roomy'],['compact','Compact']]);
  const guides = el('input'); guides.type = 'checkbox'; guides.checked = saved.guides !== false;
  const toggle = el('label','','layout-guides'); toggle.append(guides,document.createTextNode('Show columns'));
  controls.append(toggle);

  const preview = el('div','','layout-frame');
  const paper = el('div','','layout-paper');
  if (/^#(?:[a-f0-9]{3}|[a-f0-9]{6})$/i.test(primary)) paper.style.setProperty('--layout-accent',primary);
  const ruler = el('div','','layout-ruler'); ruler.setAttribute('aria-hidden','true');
  for (let n=1;n<=12;n++) ruler.append(el('span',String(n)));
  const readout = el('p','','layout-readout');
  for (const [size,note] of [['small','4 columns · panels stack'],['medium','8 columns'],['wide','12 columns']])
    readout.append(el('span',note,'frame-' + size));
  const panels = el('div','','layout-panels');
  paper.append(readout,ruler,panels); preview.append(paper);

  const inspector = el('fieldset','','layout-inspector');
  inspector.append(el('legend','Find the space'));
  const choices = el('div','','layout-space-choices');
  const definition = el('p'); definition.setAttribute('role','status');
  const spaces = [
    ['margin','Page margin','From the edge of the page to the first panel. This space frames the whole layout.'],
    ['gutter','Gutter','Between the first panel and the next. Watch the marked strip move below the first panel when the panels wrap.'],
    ['inset','Panel inset','From the inside edge of the first panel to its text. This padding keeps the words clear of the border.'],
    ['stack','Text gap','Between the first headline and its paragraph. This space keeps the two pieces of text grouped together.']
  ];
  function highlight(role) {
    paper.dataset.space = role;
    inspector.classList.toggle('is-marked',Boolean(role));
    for (const button of choices.children) button.setAttribute('aria-pressed',String(button.value === role));
    const selected = spaces.find(([id]) => id === role);
    definition.textContent = selected ? selected[2] : 'Choose a term to mark its position on the proof.';
  }
  for (const [role,label] of spaces) {
    const button = el('button',label); button.type = 'button'; button.value = role;
    button.onclick = () => highlight(paper.dataset.space === role ? '' : role);
    choices.append(button);
  }
  inspector.append(choices,definition);
  highlight('margin');

  const editor = el('details','','layout-editor'); editor.append(el('summary','Edit the three panels'));
  const examples = [
    ['Lead story',type.headline || 'Mend a favourite thing.',type.copy || 'Bring a broken household object to the Saturday repair table. Work through one repair with a neighbour, then take the skill home.'],
    ['First detail','What to bring','Pack the loose pieces and a photo of the object before it broke.'],
    ['Second detail','Where to find us','Look for the workbench beside the west entrance. Doors open at ten.']
  ];
  const fields = examples.map(([name,exampleTitle,exampleCopy],i) => {
    const group = el('fieldset'); group.append(el('legend',name));
    const panel = el('section','','layout-panel');
    const heading = el('h5'), body = el('p');
    applyBookFace(heading,'display',families); applyBookFace(body,'body',families);
    panel.append(heading,body); panels.append(panel);
    function field(labelText,tag,key,example,sample) {
      const label = el('label',labelText);
      const input = el(tag);
      input.maxLength = key === 'title' ? 180 : 2400;
      input.placeholder = example; input.value = saved.panels?.[i]?.[key] || '';
      sample.textContent = input.value || example;
      input.oninput = () => { sample.textContent = input.value || example; status.textContent = ''; };
      label.append(input); group.append(label);
      return input;
    }
    const title = field('Headline','input','title',exampleTitle,heading);
    const copy = field('Text','textarea','copy',exampleCopy,body);
    editor.append(group);
    return {title,copy};
  });
  const save = el('button','Copy for your LLM'); save.id = 'save-layout-proof';
  const status = el('span'); status.id = 'layout-status'; status.setAttribute('role','status');
  const actions = el('div','','colour-controls'); actions.append(save,status);
  function update() {
    preview.dataset.frame = frame.value; paper.dataset.density = density.value;
    paper.dataset.pattern = pattern.value; ruler.hidden = !guides.checked;
    status.textContent = '';
  }
  for (const control of [frame,pattern,density,guides]) control.onchange = update;
  save.onclick = () => {
    const layoutStudy = {frame:frame.value,pattern:pattern.value,density:density.value,guides:guides.checked,
      panels:fields.map(({title,copy}) => ({title:title.value,copy:copy.value}))};
    handToLLM('layout',$('layout-status'),'I chose the ' + pattern.selectedOptions[0].text.toLowerCase() + ' composition in the ' + frame.selectedOptions[0].text.toLowerCase() + ' frame, at ' + density.selectedOptions[0].text.toLowerCase() + ' density.',{layoutStudy});
  };
  lab.append(controls,inspector,preview,editor,actions);
  update();
  return lab;
}
