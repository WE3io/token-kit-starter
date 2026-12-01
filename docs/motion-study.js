function motionStudy(topic,page) {
  const scenes = {
    confirm:{name:'Confirm a booking',pace:'quick',surface:'Workshop booking',before:'Place available',after:'Place reserved',
      action:'Reserve a place',back:'Release the place',
      brief:'A first-time visitor needs to know the booking worked. Let the confirmation settle beside the action and leave the result on the ticket.'},
    step:{name:'Guide a next step',pace:'measured',surface:'Workshop sign-up',before:'Choose a session',after:'Review your booking',
      action:'Next step',back:'Previous step',
      brief:'A calm guide helps people find their way back. Slide the next sheet in from the right. Reverse the direction when someone returns to the earlier step.'},
    finish:{name:'Mark a completed repair',pace:'deliberate',surface:'Repair log',before:'On the workbench',after:'Ready to collect',
      action:'Finish the repair',back:'Reopen the repair',
      brief:'For a club that values work done by hand, a final line of stitching can sign off a finished repair. Keep this gesture for the handover so it feels earned.'}
  };
  const saved = page.motionStudy || {};
  const wording = {...saved.wording};
  const lab = el('section','','motion-study');
  const controls = el('div','','motion-controls');
  function choice(key,label,options) {
    const wrap = el('label',label);
    const input = el('select'); input.id = 'motion-' + key;
    for (const [value,name] of options) input.add(new Option(name,value));
    if (options.some(([value]) => value === saved[key])) input.value = saved[key];
    wrap.append(input); controls.append(wrap); return input;
  }
  const scene = choice('scene','What should the movement do?',Object.entries(scenes).map(([key,s]) => [key,s.name]));
  const brief = el('p','','motion-brief');
  const pace = choice('pace','Duration',[['auto','Suggested for this action'],['quick','Quick'],['measured','Measured'],['deliberate','Deliberate']]);
  const ease = choice('ease','Easing',[['settle','Quick start, gentle stop'],['smooth','Gentle start and stop']]);
  const still = el('input'); still.type = 'checkbox'; still.checked = saved.still === true;
  const stillLabel = el('label','','motion-still');
  stillLabel.append(still,document.createTextNode('Try without movement')); controls.append(stillLabel);
  const preference = el('small','Your device has requested reduced motion. The proof shows each change immediately.','motion-preference');
  const stage = el('div','','motion-stage'); stage.setAttribute('aria-live','polite'); stage.setAttribute('aria-atomic','true');
  const trigger = el('button'); trigger.type = 'button'; trigger.id = 'motion-trigger';
  const timingNote = el('small');
  const playback = el('div','','colour-controls'); playback.append(trigger,timingNote);
  const result = el('input'); result.type = 'text'; result.maxLength = 100; result.id = 'motion-result';
  const resultLabel = el('label','Your result wording'); resultLabel.append(result);
  const review = el('details'); review.append(el('summary','Inspect the frames'));
  const frames = el('div','','motion-frames');
  review.append(el('p','The middle frame freezes halfway through the selected duration.'),frames);
  const save = el('button','Copy for your LLM'); save.id = 'save-motion-proof';
  const status = el('span'); status.id = 'motion-receipt'; status.setAttribute('role','status');
  const actions = el('div','','colour-controls'); actions.append(save,status);
  const colour = pageFor({id:'colour'})?.roles?.primary;
  if (/^#(?:[a-f0-9]{3}|[a-f0-9]{6})$/i.test(colour)) lab.style.setProperty('--motion-accent',colour);
  let finished = false;

  function card(done,play) {
    const s = scenes[scene.value];
    const ticket = el('div','','motion-ticket');
    ticket.dataset.play = play;
    const meta = el('small',scene.value === 'step' ? (done ? 'Step 2 of 2' : 'Step 1 of 2') : s.surface);
    const message = el('strong',done ? wording[scene.value] || s.after : s.before,'motion-message');
    const seam = el('span','','motion-seam');
    seam.setAttribute('aria-hidden','true');
    ticket.dataset.done = String(done);
    ticket.append(meta,message,seam);
    return ticket;
  }
  function showState(play = 'none') {
    const s = scenes[scene.value];
    stage.replaceChildren(card(finished,play));
    trigger.textContent = finished ? s.back : s.action;
  }
  function settings() {
    const s = scenes[scene.value];
    const timing = pace.value === 'auto' ? s.pace : pace.value;
    const token = getComputedStyle(document.documentElement).getPropertyValue('--sketch-motion-proof-duration-' + timing).trim();
    const milliseconds = parseFloat(token) * (token.endsWith('ms') ? 1 : 1000);
    timingNote.textContent = 'Timing · ' + Math.round(milliseconds) + ' ms';
    lab.style.setProperty('--motion-time','var(--sketch-motion-proof-duration-' + timing + ')');
    lab.style.setProperty('--motion-ease','var(--sketch-motion-proof-ease-' + ease.value + ')');
    lab.dataset.scene = scene.value; lab.dataset.still = String(still.checked);
    brief.textContent = s.brief;
    result.placeholder = s.after;
    result.value = wording[scene.value] || '';
    frames.replaceChildren();
    for (const [name,done,play] of [['Before',false,'none'],['Halfway',true,'frozen'],['After',true,'none']]) {
      const frame = el('div');
      frame.append(el('small',name),card(done,play)); frames.append(frame);
    }
    status.textContent = '';
    showState();
  }
  scene.onchange = () => { finished = false; settings(); };
  for (const control of [pace,ease,still]) control.onchange = settings;
  result.oninput = () => {
    wording[scene.value] = result.value;
    lab.querySelectorAll('.motion-ticket[data-done=true] .motion-message').forEach(node => {
      node.textContent = result.value || scenes[scene.value].after;
    });
    status.textContent = '';
  };
  trigger.onclick = () => { finished = !finished; showState(finished ? 'forward' : 'back'); };
  save.onclick = () => {
    const motionStudy = {scene:scene.value,pace:pace.value,ease:ease.value,still:still.checked,wording};
    handToLLM('motion',$('motion-receipt'),'For the "' + scene.selectedOptions[0].text.toLowerCase() + '" cue, I chose ' + (pace.value === 'auto' ? 'the suggested pace' : 'the ' + pace.selectedOptions[0].text.toLowerCase() + ' pace') + ' and "' + ease.selectedOptions[0].text.toLowerCase() + '" easing.',{motionStudy});
  };
  lab.append(controls,brief,resultLabel,preference,stage,playback,review,actions);
  settings();
  return lab;
}
