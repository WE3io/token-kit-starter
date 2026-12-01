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
  // Colour-vision simulation: Machado, Oliveira and Fernandes (2009), full severity, in linear sRGB.
  const VISION = {
    protanopia: [[.152286,1.052583,-.204868],[.114503,.786281,.099216],[-.003882,-.048116,1.051998]],
    deuteranopia: [[.367322,.860646,-.227968],[.280085,.672501,.047413],[-.01182,.04294,.968881]],
    tritanopia: [[1.255528,-.076749,-.178779],[-.078411,.930809,.147602],[.004733,.691367,.3039]]
  };
  function simulate(colour,matrix) {
    const rgb = linearRGB(colour);
    return '#' + matrix.map(row => row.reduce((sum,k,i) => sum + k*rgb[i],0)).map(c => {
      c = Math.min(1,Math.max(0,c));
      const channel = c <= .0031308 ? 12.92*c : 1.055*c**(1/2.4)-.055;
      return Math.round(255*channel).toString(16).padStart(2,'0');
    }).join('');
  }
  // Distance in OKLab, times 100. Below about 8, two colours are hard to tell apart.
  function distance(x,y) {
    const p = toLch(x), q = toLch(y);
    return 100*Math.hypot(p.light-q.light,p.chroma*Math.cos(p.hue)-q.chroma*Math.cos(q.hue),p.chroma*Math.sin(p.hue)-q.chroma*Math.sin(q.hue));
  }
  // The brand's set while it's being decided, per book. It lives only in this page: the LLM records it.
  const drafts = new Map();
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
    const keep = el('button','Put in your set');
    keep.id = 'keep-study-colour'; keep.type = 'button';
    const status = el('p',draft.notice,'colour-notice');
    status.setAttribute('role','status');
    const key = (typeof brand !== 'undefined' && brand?.id) || 'main';
    if (!drafts.has(key)) drafts.set(key,Object.fromEntries([...paletteRoles,...pageColourRoles].map(([k]) => [k,hex(page.roles?.[k])]).filter(([,v]) => v)));
    const set = drafts.get(key);
    keep.onclick = () => {
      set[role.value] = selected;
      status.textContent = role.selectedOptions[0].text + ' is ' + selected + ' in your set.';
      drawSet();
    };
    const actions = el('div','','colour-controls');
    const assign = el('label','Use as ');
    assign.append(role); actions.append(assign,keep);
    const setPanel = el('section','','colour-set');
    lab.append(form,status,strip,el('h5','Colour-wheel partners'),wheel,current,proofs,actions,setPanel);
    // The whole set at once, with the three checks from COLOUR.md: contrast, colour vision and balance.
    function drawSet() {
      setPanel.replaceChildren(el('h5','Your set'),el('p','Decide the brand colours together, in this order. Nothing here is saved until your LLM records it.','colour-set-hint'));
      const slots = el('ol','','colour-set-slots');
      for (const [k,name,job] of paletteRoles) {
        const slot = el('li'); const chip = el('i'); if (set[k]) chip.style.backgroundColor = set[k]; else chip.className = 'empty';
        const text = el('div'); text.append(el('strong',name),el('small',set[k] || 'Not chosen yet'),el('span',job));
        slot.append(chip,text);
        if (set[k]) { const clear = el('button','Clear'); clear.type = 'button'; clear.setAttribute('aria-label','Clear ' + name.toLowerCase()); clear.onclick = () => { delete set[k]; drawSet(); }; slot.append(clear); }
        slots.append(slot);
      }
      setPanel.append(slots);
      const tools = el('div','','colour-controls');
      if (set.primary) {
        const tint = el('button','Tint a neutral from the primary'); tint.type = 'button';
        tint.onclick = () => { set.neutral = inGamut(.66,.015,toLch(set.primary).hue); setBase(set.neutral); status.textContent = 'Neutral is ' + set.neutral + ', a grey with the primary\'s hue.'; drawSet(); };
        tools.append(tint);
      }
      const brandKeys = paletteRoles.map(([k]) => k).filter(k => set[k]);
      const filled = brandKeys.map(k => [k,paletteRoles.find(r => r[0] === k)[1],set[k]]);
      if (filled.length) {
        // 1. Contrast on both pages: 4.5:1 for text, 3:1 for icons and large marks.
        const table = el('table','','colour-set-contrast');
        const head = el('tr'); for (const h of ['Colour','On the light page','On the dark page']) head.append(el('th',h));
        table.append(el('caption','Contrast: 4.5:1 for text, 3:1 for icons and large marks'),head);
        const failures = [];
        for (const [,name,colour] of filled) {
          const row = el('tr'); row.append(el('th',name));
          for (const [pageName,ground] of [['light',set.lightPage || lightPage],['dark',set.darkPage || darkPage]]) {
            const ratio = contrast(colour,ground);
            row.append(el('td',ratioLabel(ratio) + (ratio >= 4.5 ? ' · text' : ratio >= 3 ? ' · icons only' : ' · decoration only')));
            if (ratio < 3) failures.push(name + ' on the ' + pageName + ' page (' + ratioLabel(ratio) + ')');
          }
          table.append(row);
        }
        setPanel.append(table);
        // 2. Colour vision: pairs that become hard to tell apart.
        const vision = el('div','','colour-set-vision');
        vision.append(el('h6','As people with colour-vision deficiencies may see it'));
        const alike = [];
        for (const [kind,matrix] of Object.entries(VISION)) {
          const row = el('div'); row.append(el('small',kind[0].toUpperCase() + kind.slice(1)));
          const seen = filled.map(([,name,colour]) => [name,simulate(colour,matrix)]);
          for (const [name,colour] of seen) { const chip = el('i'); chip.style.backgroundColor = colour; chip.title = name; row.append(chip); }
          for (let i = 0; i < seen.length; i++) for (let j = i + 1; j < seen.length; j++) if (distance(seen[i][1],seen[j][1]) < 8) alike.push(seen[i][0] + ' and ' + seen[j][0].toLowerCase() + ' (' + kind + ')');
          vision.append(row);
        }
        vision.append(el('p',alike.length ? 'Hard to tell apart: ' + alike.join('; ') + '. Don\'t let colour alone carry their difference.' : 'Every pair stays distinct.'));
        setPanel.append(vision);
        // 3. Balance: about 60% neutral, 30% primary, 10% accent, as a starting point.
        if (set.primary) {
          const balance = el('div','','colour-set-balance'); balance.setAttribute('aria-hidden','true');
          const neutralSurface = set.neutral ? inGamut(.95,toLch(set.neutral).chroma*.4,toLch(set.neutral).hue) : (set.lightPage || lightPage);
          for (const [share,colour] of [[60,neutralSurface],[30,set.primary],[10,set.tertiary || set.secondary || set.primary]]) { const part = el('span'); part.style.flexGrow = share; part.style.backgroundColor = colour; balance.append(part); }
          setPanel.append(el('h6','Balance: about 60% neutral, 30% primary, 10% accent'),balance);
        }
        const copy = el('button','Copy the set for your LLM'); copy.type = 'button'; copy.id = 'copy-colour-set';
        copy.onclick = () => handToLLM('colour',receipt,'My colour set so far: ' + filled.map(([,name,colour]) => name.toLowerCase() + ' ' + colour).join(', ') + '.' +
          (filled.length < paletteRoles.length ? ' Still open: ' + paletteRoles.filter(([k]) => !set[k]).map(([,name]) => name.toLowerCase()).join(', ') + '.' : '') +
          (failures.length ? ' Below 3:1: ' + failures.join('; ') + '.' : '') + (alike.length ? ' Hard to tell apart: ' + alike.join('; ') + '.' : ''),
          {roles:Object.fromEntries(Object.entries(set).filter(([,v]) => v))});
        tools.append(copy);
      }
      const receipt = el('p','','colour-set-receipt'); receipt.setAttribute('role','status');
      setPanel.append(tools,receipt);
    }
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
          button.append(' ',el('small','Base'));
          button.setAttribute('aria-label',entry.step + ' Base · ' + base);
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
    drawSet();
    if (draft.choice) {
      const choice = Array.from(lab.querySelectorAll('button[data-colour]')).find(button => button.getAttribute('aria-label') === draft.choice);
      if (choice) preview(choice.dataset.colour,choice);
    }
    return lab;
  }
  return {create,hex,contrast,ratioLabel,readableInk};
})();
