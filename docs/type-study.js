// Two settings for the same invitation. Step zero is always body text.
function typeStudy(topic,page) {
  const saved = page.typeStudy || {};
  const fonts = pageFor({id:'fonts'}) || {};
  const lab = el('section','','type-study');
  lab.append(el('h4','Set the invitation'),el('p','Compare the same words on a compact sign-up page and an editorial spread. Both use the families from your Font families page.'));
  const controls = el('div','','type-controls');
  function field(labelText,input) {
    const label = el('label',labelText);
    label.append(input);
    return label;
  }
  const scales = {
    compact:{name:'Compact · product', small:16,large:16,narrowRatio:1.2,wideRatio:1.2},
    editorial:{name:'Expressive · editorial', small:18,large:20,narrowRatio:1.2,wideRatio:1.25}
  };
  const scale = el('select');
  for (const [key,settings] of Object.entries(scales)) scale.add(new Option(settings.name,key));
  scale.value = Object.hasOwn(scales,saved.scale) ? saved.scale : 'editorial';
  const measure = el('select');
  for (const width of ['45','60','75']) measure.add(new Option(width + ' characters',width));
  measure.value = ['45','60','75'].includes(saved.measure) ? saved.measure : '60';
  controls.append(field('Type scale',scale),field('Maximum line length',measure));
  const headline = el('input');
  headline.type = 'text'; headline.maxLength = 180;
  headline.placeholder = 'Mend a favourite thing.';
  headline.value = saved.headline || '';
  const copy = el('textarea');
  copy.rows = 3; copy.maxLength = 2400;
  copy.placeholder = 'Bring a broken household object to the repair table. A neighbour will help you find the fault, choose a tool and make the repair. Take the skill home for next time.';
  copy.value = saved.copy || '';
  const proof = el('div','','type-proof');
  const styles = [
    {role:'Label',family:'utility',step:-1,weight:600,leading:1.4,tracking:.04,text:'Saturday workshop'},
    {role:'Headline',family:'display',step:4,weight:700,leading:1.12,tracking:-.025},
    {role:'Body',family:'body',step:0,weight:400,leading:1.55,tracking:0},
    {role:'Caption',family:'utility',step:-1,weight:400,leading:1.4,tracking:0,text:'Table 01 · Doors open at 10:30'}
  ];
  const key = el('dl','','type-key');
  for (const row of styles) {
    row.sample = el('div',row.text,'type-' + row.family);
    applyBookFace(row.sample,row.family,fonts);
    proof.append(row.sample);
    const pair = el('div'); row.spec = el('dd');
    pair.append(el('dt',row.role),row.spec); key.append(pair);
  }
  const spaced = el('input'); spaced.type = 'checkbox';
  const spacingLabel = el('label','','type-spacing');
  spacingLabel.append(spaced,document.createTextNode('Try increased text spacing'));
  const keep = el('button','Copy for your LLM'); keep.id = 'save-type-proof';
  const notice = el('span'); notice.setAttribute('role','status');
  const actions = el('div','','colour-controls'); actions.append(keep,notice);
  const sizing = el('details');
  sizing.append(el('summary','Read the text styles'),el('p','Size at narrow and wide screens · weight · line height · letter spacing. Sizes below assume a 16 px browser default.'),key);
  function update() {
    const settings = scales[scale.value];
    for (const row of styles) {
      const min = settings.small * settings.narrowRatio ** row.step;
      const max = settings.large * settings.wideRatio ** row.step;
      // Interpolate from 360px to 1240px at the default root size.
      const slope = (max-min) / (1240-360);
      row.sample.style.fontSize = min === max ? min/16 + 'rem' :
        'clamp(' + min/16 + 'rem,' + (min-360*slope)/16 + 'rem + ' + 100*slope + 'vw,' + max/16 + 'rem)';
      row.sample.style.fontWeight = row.weight;
      row.sample.style.lineHeight = spaced.checked ? Math.max(1.5,row.leading) : row.leading;
      row.sample.style.letterSpacing = (spaced.checked ? .12 : row.tracking) + 'em';
      row.spec.textContent = min.toFixed(1) + (min === max ? '' : '–' + max.toFixed(1)) + ' px · ' + row.weight + ' · ' + row.leading + ' · ' + row.tracking + ' em';
    }
    styles[1].sample.textContent = headline.value || headline.placeholder;
    styles[2].sample.textContent = copy.value || copy.placeholder;
    styles[2].sample.style.maxWidth = measure.value + 'ch';
    proof.classList.toggle('spaced',spaced.checked);
    notice.textContent = '';
  }
  for (const control of [scale,measure,headline,copy,spaced]) control.oninput = update;
  keep.onclick = () => {
    const others = [...scale.options].filter(o => o.value !== scale.value).map(o => o.value);
    handToLLM('typography',notice,'I chose the ' + scale.value + ' type scale' + (others.length ? ' over the ' + others.join(' and ') + ' one' : '') + ', with a ' + measure.value + '-character line.',
      {typeStudy:{scale:scale.value,measure:measure.value,headline:headline.value,copy:copy.value}});
  };
  const glyphs = el('details');
  const specimen = el('p','−5–12 °C · 3.4 km/h · H₂O · SO₄²⁻');
  applyBookFace(specimen,'body',fonts);
  glyphs.append(el('summary','Check symbols in the body face'),specimen,
    el('p','Compare the minus sign, range, subscript and charge at reading size. Use Specialist content to proof a passage in its own language.'));
  lab.append(controls,field('Your headline',headline),field('Your paragraph',copy),spacingLabel,proof,sizing,glyphs,actions);
  update();
  return lab;
}
