// The sketchbook also runs from file://. Keep the colour study dependency-free.
const colourStudy = (() => {
  const steps = [50,100,200,300,400,500,600,700,800,900,950];
  function hex(value) {
    if (typeof value !== 'string' || !/^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(value.trim())) return '';
    const digits = value.trim().slice(1).toLowerCase();
    return '#' + (digits.length === 3 ? [...digits].map(c => c+c).join('') : digits);
  }

  function linearRGB(colour) {
    return colour.slice(1).match(/../g).map(pair => {
      const v = parseInt(pair,16) / 255;
      return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
    });
  }

  // Linear sRGB ↔ Oklab matrices. Polar coordinates give OKLCH hue and chroma.
  function toLch(colour) {
    const [r,g,b] = linearRGB(colour);
    const l = Math.cbrt(.4122214708*r + .5363325363*g + .0514459929*b);
    const m = Math.cbrt(.2119034982*r + .6806995451*g + .1073969566*b);
    const s = Math.cbrt(.0883024619*r + .2817188376*g + .6299787005*b);
    const a = 1.9779984951*l - 2.428592205*m + .4505937099*s;
    const y = .0259040371*l + .7827717662*m - .808675766*s;
    return {light:.2104542553*l + .793617785*m - .0040720468*s, chroma:Math.hypot(a,y), hue:Math.atan2(y,a)};
  }
  function toLinear(light,chroma,hue) {
    const a = chroma*Math.cos(hue), b = chroma*Math.sin(hue);
    const l = (light + .3963377774*a + .2158037573*b) ** 3;
    const m = (light - .1055613458*a - .0638541728*b) ** 3;
    const s = (light - .0894841775*a - 1.291485548*b) ** 3;
    return [4.0767416621*l - 3.3077115913*m + .2309699292*s,
      -1.2684380046*l + 2.6097574011*m - .3413193965*s,
      -.0041960863*l - .7034186147*m + 1.707614701*s];
  }
  function inGamut(light,chroma,hue) {
    let rgb = toLinear(light,chroma,hue);
    if (rgb.some(c => c < 0 || c > 1)) {
      let low = 0, high = chroma;
      for (let i=0; i<18; i++) {
        const mid = (low + high)/2;
        if (toLinear(light,mid,hue).every(c => c >= 0 && c <= 1)) low = mid;
        else high = mid;
      }
      rgb = toLinear(light,low,hue);
    }
    return '#' + rgb.map(c => {
      const channel = c <= .0031308 ? 12.92*c : 1.055*c**(1/2.4)-.055;
      return Math.round(255*Math.min(1,Math.max(0,channel))).toString(16).padStart(2,'0');
    }).join('');
  }
  function ramp(base) {
    const {light,chroma,hue} = toLch(base);
    const targets = steps.map((_,i) => .95 - i*.075);
    const anchor = targets.reduce((best,target,i) => Math.abs(light-target) < Math.abs(light-targets[best]) ? i : best,0);
    return steps.map((step,i) => {
      if (i === anchor) return {step,colour:base,anchor:true};
      const target = targets[i];
      const taper = target < light ? target/light : (1-target)/(1-light);
      return {step,colour:inGamut(target,chroma*taper,hue)};
    });
  }
  function luminance(colour) {
    const [r,g,b] = linearRGB(colour);
    return .2126*r + .7152*g + .0722*b;
  }
  function contrast(a,b) {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
  }
  const ratioLabel = ratio => (Math.floor(ratio*100)/100).toFixed(2) + ':1';
  const readableInk = colour => contrast('#ffffff',colour) >= contrast('#000000',colour) ? '#ffffff' : '#000000';

  function specimen(name,ground,colour) {
    const card = el('section','','colour-proof');
    const sample = el('div','','colour-proof-sample');
    sample.style.backgroundColor = ground;
    const line = el('span','Saturday repair table');
    line.style.color = colour;
    const action = el('span','Reserve a seat','colour-action');
    const ink = readableInk(colour);
    action.style.backgroundColor = colour;
    action.style.color = ink;
    sample.append(line,action);
    const ratio = contrast(colour,ground);
    const findings = el('div','','colour-findings');
    findings.append(el('b',ratioLabel(ratio) + ' on the page'),
      el('span',(ratio>=4.5?'Pass':'Below target') + ' · regular text (4.5:1)'),
      el('span',(ratio>=3?'Pass':'Below target') + ' · icons and chart marks (3:1)'),
      el('span',(ink==='#ffffff'?'White':'Black') + ' button label · ' + ratioLabel(contrast(ink,colour))));
    card.append(el('h5',name + ' page · ' + ground),sample,findings);
    return card;
  }

  function create(topic,page,draft = {}) {
    const lab = el('section','','colour-lab');
    const style = getComputedStyle(document.documentElement);
    const token = name => hex(style.getPropertyValue(name));
    const lightPage = hex(page.roles?.lightPage) || token('--palette-neutral-50');
    const darkPage = hex(page.roles?.darkPage) || token('--palette-neutral-900');
    const saved = paletteRoles.map(([key,name]) => ({name,hex:page.roles?.[key]})).concat(swatches(page.notes || ''));
    const colours = saved.filter(item => hex(item.hex));
    const startingColour = hex(draft.base) || hex(colours[0]?.hex) || token('--sketch-study-secondary');
    let selected = startingColour;
    lab.append(el('h4','Mix a colour scale'),el('p','The scale varies perceptual lightness in OKLCH and keeps your starting hex at the nearest step. Choose a swatch to see where it reads well.'));
    const form = el('form','','colour-controls');
    const pick = el('input'); pick.type = 'color'; pick.id = 'study-picker';
    const pickerLabel = el('label','','colour-picker');
    pickerLabel.htmlFor = pick.id;
    pickerLabel.append(pick,el('span','Pick a colour'));
    const input = el('input'); input.type = 'text'; input.id = 'study-hex'; input.maxLength = 7;
    input.required = true; input.pattern = '#([a-fA-F0-9]{3}|[a-fA-F0-9]{6})'; input.title = 'Enter #RGB or #RRGGBB.';
    const label = el('label','Hex'); label.htmlFor = input.id;
    const mix = el('button','Mix scale'); mix.type = 'submit';
    form.append(pickerLabel,label,input,mix);
    if (colours.length) {
      const choices = el('select'); choices.setAttribute('aria-label','Start from a saved swatch');
      choices.add(new Option('Use a saved swatch…',''));
      for (const item of colours) choices.add(new Option((item.name || 'Swatch') + ' · ' + item.hex,hex(item.hex)));
      choices.onchange = () => { if (choices.value) setBase(choices.value); choices.value = ''; };
      form.append(choices);
    }
    const strip = el('div','','scale-strip');
    const wheel = el('div','','harmony-strip');
    const proofs = el('div','','colour-proofs');
    const current = el('h5'); current.setAttribute('aria-live','polite');
    const role = el('select'); role.setAttribute('aria-label','Palette role to fill');
    for (const [key,name] of [...paletteRoles,...pageColourRoles]) role.add(new Option(name,key));
    const nextRole = paletteRoles.find(([key]) => !page.roles?.[key]);
    role.value = nextRole?.[0] || draft.role || 'primary';
    const keep = el('button','Copy for your LLM');
    keep.id = 'keep-study-colour';
    const status = el('p',draft.notice,'colour-notice');
    status.setAttribute('role','status');
    keep.onclick = () => {
      const name = role.selectedOptions[0].text;
      const choice = (lab.querySelector('[aria-pressed=true]')?.getAttribute('aria-label') || '').replace(selected,'').trim();
      const from = choice.endsWith('· base') ? ' This is the base swatch.' : choice ? ' I found it as ' + (/^\d+$/.test(choice) ? 'step ' + choice + ' of the ramp' : 'the ' + choice.toLowerCase()) + ' from ' + pick.value + '.' : '';
      handToLLM('colour',status,'I\'d use ' + selected + ' as the ' + name.toLowerCase() + ' colour.' + from,
        {roles:{[role.value]:selected}});
    };
    const actions = el('div','','colour-controls');
    const assign = el('label','Use as ');
    assign.append(role); actions.append(assign,keep);
    lab.append(form,status,strip,el('h5','Colour-wheel partners'),wheel,current,proofs,actions);
    function swatchButton(name,colour) {
      const button = el('button',name);
      button.style.setProperty('--swatch',colour);
      button.dataset.colour = colour;
      button.setAttribute('aria-label',name + ' ' + colour);
      button.onclick = () => preview(colour,button);
      return button;
    }
    function preview(colour,choice) {
      selected = colour;
      for (const button of lab.querySelectorAll('button[data-colour]')) button.setAttribute('aria-pressed',String(choice === button));
      current.textContent = 'In use · ' + colour;
      proofs.replaceChildren(specimen('Light',lightPage,colour),specimen('Dark',darkPage,colour));
    }
    function setBase(base) {
      pick.value = base; input.value = base;
      strip.replaceChildren(); wheel.replaceChildren();
      let pinned;
      for (const entry of ramp(base)) {
        const button = swatchButton(String(entry.step),entry.colour);
        if (entry.anchor) {
          pinned = button;
          button.append(el('small','Base'));
          button.setAttribute('aria-label',entry.step + ' · base ' + base);
        }
        strip.append(button);
      }
      const {light,chroma,hue} = toLch(base);
      if (chroma < .00001) wheel.append(el('p','Choose a colour with a hue to explore its neighbours and opposite.'));
      else for (const [name,angle] of [['Neighbour −30°',-30],['Neighbour +30°',30],['Opposite 180°',180]]) {
        wheel.append(swatchButton(name,inGamut(light,chroma,hue + angle*Math.PI/180)));
      }
      preview(base,pinned);
    }
    form.onsubmit = event => { event.preventDefault(); setBase(hex(input.value)); };
    pick.oninput = () => setBase(pick.value);
    pick.onchange = () => { if (input.value !== pick.value) setBase(pick.value); };
    setBase(startingColour);
    if (draft.choice) {
      const choice = Array.from(lab.querySelectorAll('button[data-colour]')).find(button => button.getAttribute('aria-label') === draft.choice);
      if (choice) preview(choice.dataset.colour,choice);
    }
    return lab;
  }
  return {create,hex,contrast,ratioLabel,readableInk};
})();
