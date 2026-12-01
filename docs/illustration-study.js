// The examples share one set of original parts. Each use supplies its own paper, ink and thread.
function illustrationStudy(page) {
  const lab = el('section','','illustration-study');
  const library = document.createElementNS('http://www.w3.org/2000/svg','svg');
  library.classList.add('drawing-library');
  library.setAttribute('aria-hidden','true');
  library.innerHTML = `<defs>
    <g id="drawing-spool" stroke="var(--drawing-ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path fill="var(--drawing-paper)" d="M-20-23H20Q24-23 24-20V-17Q24-14 20-14H17V15H20Q24 15 24 18V21Q24 24 20 24H-20Q-24 24-24 21V18Q-24 15-20 15H-17V-14H-20Q-24-14-24-17V-20Q-24-23-20-23Z"/>
      <rect x="-18" y="-14" width="36" height="29" rx="3" fill="var(--drawing-thread)"/>
      <path fill="none" d="m-15-6 30-4m-30 12 30-4m-30 12 30-4"/>
    </g>
    <g id="drawing-needle" stroke="var(--drawing-ink)" stroke-width="2" fill="var(--drawing-paper)">
      <path d="M0 28-3-19Q-3-26 0-26T3-19Z"/><path d="M0-21v5"/>
    </g>
    <g id="drawing-tin" stroke="var(--drawing-ink)" stroke-width="3" stroke-linejoin="round">
      <rect x="20" y="12" width="121" height="64" rx="15" fill="var(--drawing-fill)"/>
      <rect x="27" y="19" width="107" height="48" rx="10" fill="var(--drawing-paper)"/>
      <path d="M21 68h119l10 34q2 8-7 8H17q-9 0-7-8Z" fill="var(--drawing-fill)"/>
      <path d="M11 98h138m-81 1v6h24v-6" fill="none"/>
    </g>
  </defs>`;
  const examples = {
    spot:{label:'Spot · saved kit',title:'Your repair kit is saved',why:'A spool beside the confirmation gives the reader one familiar object to recognise. The short line of copy carries the outcome, even if the drawing disappears.',
      alt:'A tilted spool with a loose loop of thread.',parts:`<path d="M67 73c-17 8-7 27 13 23s24-20 11-20c-13 1-7 23 31 14" class="drawing-strand"/><use href="#drawing-spool" transform="translate(75 55) rotate(-19) scale(1.28)"/>`},
    scene:{label:'Scene · workshop invitation',title:'There’s a place at the repair table',why:'An open sewing tin lets a first-time visitor picture joining in. Reusing the spool ties this invitation to the saved kit. The tin and needle give the larger drawing a setting.',
      alt:'An open sewing tin holds a spool and a needle with a loop of thread.',parts:`<use href="#drawing-tin"/><path d="M60 78c13 19 20-3 31 0s24 14 26-1" class="drawing-strand"/><use href="#drawing-spool" transform="translate(58 68) rotate(-18) scale(.85)"/><use href="#drawing-needle" transform="translate(108 66) rotate(34)"/>`}
  };
  const ownArt = safeImage(page.image);
  const source = el('select');
  source.id = 'drawing-source';
  for (const [value,item] of Object.entries(examples)) source.add(new Option(item.label,value));
  if (ownArt) { source.add(new Option('Your artwork','own')); source.value = 'own'; }
  const saved = page.illustrationStudy || {};
  if ([...source.options].some(option => option.value === saved.source)) source.value = saved.source;
  const sourceLabel = el('label','Drawing'); sourceLabel.append(source);
  const primary = pageFor({id:'colour'})?.roles?.primary;
  const hasPrimary = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(primary);
  const tint = el('input'); tint.type = 'checkbox'; tint.checked = !!saved.accent;
  const tintLabel = el('label','','drawing-tint');
  tintLabel.append(tint,document.createTextNode(hasPrimary ? 'Try your primary colour on the thread' : 'Try a blue thread accent'));
  if (hasPrimary) lab.style.setProperty('--thread-trial',primary);
  const controls = el('div','','drawing-controls'); controls.append(sourceLabel,tintLabel);
  const title = el('h4'), reading = el('p');
  const sheet = el('div','','drawing-sheet');
  function paint() {
    const custom = source.value === 'own';
    const example = examples[source.value];
    tintLabel.hidden = custom;
    lab.classList.toggle('drawing-colour',tint.checked && !custom);
    title.textContent = custom ? page.title || 'Your illustration' : example.title;
    reading.textContent = custom ? 'Look at the edges on each paper, then cover the large drawing. What can you still recognise in the thumbnail?' : example.why;
    sheet.replaceChildren();
    for (const ground of ['Light','Dark']) {
      const panel = el('div','','drawing-panel'); panel.dataset.ground = ground;
      panel.append(el('small',ground + ' paper'));
      for (const size of ['regular','small']) {
        let art;
        if (custom) {
          art = el('img'); art.src = page.image; art.alt = page.illustrationAlt || '';
        } else {
          art = document.createElementNS('http://www.w3.org/2000/svg','svg');
          art.setAttribute('viewBox','0 0 160 120');
          art.setAttribute('role','img'); art.setAttribute('aria-label',example.alt);
          art.innerHTML = example.parts;
        }
        if (ground !== 'Light' || size !== 'regular') art.setAttribute('aria-hidden','true');
        art.classList.add('drawing-' + size);
        panel.append(art);
      }
      panel.append(el('small','144 px / 36 px'));
      sheet.append(panel);
    }
  }
  const save = el('button','Copy for your LLM'); save.id = 'save-illustration-proof';
  const receipt = el('span'); receipt.id = 'illustration-receipt'; receipt.setAttribute('role','status');
  save.onclick = () => {
    const own = source.value === 'own';
    const drawing = source.value === 'spot' ? 'the spool for a confirmation' : 'the sewing tin for an invitation';
    const choice = own ? 'my own artwork' : drawing + (tint.checked ? ', with a coloured thread' : ', in ink only');
    handToLLM('illustration',$('illustration-receipt'),'I chose ' + choice + '.',
      {illustrationStudy:{source:source.value,accent:!own && tint.checked}});
  };
  source.onchange = paint; tint.onchange = paint;
  lab.append(library,controls,title,reading,sheet,save,receipt);
  paint();
  return lab;
}
