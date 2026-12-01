function iconStudy(topic,page) {
  const limit = 12;
  const accept = 'image/svg+xml,image/png,image/webp,image/jpeg';
  const icons = (page.iconSet || []).filter(icon => safeImage(icon?.src)).map(icon => ({...icon}));
  const lab = el('section','','icon-study');
  const upload = el('input'); upload.type = 'file'; upload.multiple = true; upload.accept = accept;
  upload.id = 'icon-files';
  const add = el('label','Add icons from your set'); add.htmlFor = upload.id;
  const hint = el('small','Choose up to 12 SVG, PNG, WebP or JPEG files, up to 1 MB each. Transparent artwork works best for recolouring.');
  hint.id = 'icon-file-hint'; upload.setAttribute('aria-describedby',hint.id);
  const mode = el('select');
  for (const [name,value] of [['Theme ink','ink'],['Original artwork','original'],['Palette blend','blend']]) mode.add(new Option(name,value));
  if (['ink','original','blend'].includes(page.iconStudy?.mode)) mode.value = page.iconStudy.mode;
  const modeLabel = el('label','Preview colour '); modeLabel.append(mode);
  const hide = el('input'); hide.type = 'checkbox';
  const hideLabel = el('label'); hideLabel.append(hide,document.createTextNode(' Hide action labels'));
  const options = el('div','','icon-options'); options.append(modeLabel,hideLabel);
  const title = el('h4');
  const sheet = el('div','','icon-sheet');
  const palette = pageFor({id:'colour'})?.roles || {};
  for (const key of ['primary','secondary','lightPage','darkPage']) {
    if (/^#(?:[a-f0-9]{3}|[a-f0-9]{6})$/i.test(palette[key])) sheet.style.setProperty('--proof-' + key,palette[key]);
  }
  const modeNote = el('p');
  const notes = {
    ink:'Compare the silhouettes in dark and light ink. Look for strokes or gaps that disappear at the smallest size.',
    original:'Inspect the colours and tone layers in the source file on each ground.',
    blend:'The blend runs from your primary to secondary colour across the artwork. Unfilled palette roles use sketchbook greys.'
  };
  function drawSheet() {
    title.textContent = icons.length ? 'Your icon set' : 'Worked example · Heroicons outline';
    sheet.dataset.mode = mode.value;
    modeNote.textContent = notes[mode.value];
    sheet.replaceChildren();
    for (const icon of icons.length ? icons : exampleIcons) {
      const row = el('section','','icon-row');
      const action = el('h5',icon.label || 'Unlabelled action');
      action.hidden = hide.checked;
      row.append(action);
      for (const theme of ['Light','Dark']) {
        const ground = el('div','','icon-ground');
        ground.append(el('small',theme + ' ground'));
        const band = el('div','','icon-band ' + theme.toLowerCase());
        for (const [size,name] of [[16,'small'],[24,'regular'],[48,'large']]) {
          const cell = el('div','','icon-cell');
          const image = mode.value === 'original' ? el('img') : el('span');
          image.className = 'icon-sample'; image.style.setProperty('--icon-size','var(--sketch-icon-proof-' + name + ')');
          if (mode.value === 'original') { image.src = icon.src; image.alt = ''; }
          else image.style.maskImage = 'url("' + icon.src + '")';
          cell.append(image,el('small',size + ' px')); band.append(cell);
        }
        ground.append(band); row.append(ground);
      }
      sheet.append(row);
    }
  }

  const list = el('div','','icon-list');
  const status = el('p'); status.setAttribute('role','status'); status.id = 'icon-status';
  const save = el('button','Copy for your LLM'); save.id = 'save-icon-set'; save.disabled = true;
  function markEdited() { save.disabled = false; status.textContent = ''; }
  function drawList() {
    list.replaceChildren();
    icons.forEach((icon,index) => {
      const row = el('div','','icon-entry');
      const label = el('label',icon.name + ' · action label');
      const input = el('input'); input.type = 'text'; input.maxLength = 100; input.value = icon.label;
      input.setAttribute('aria-label','Action label for ' + icon.name);
      input.oninput = () => { icon.label = input.value; sheet.children[index].querySelector('h5').textContent = icon.label || 'Unlabelled action'; markEdited(); };
      label.append(input);
      const remove = el('button','Remove'); remove.setAttribute('aria-label','Remove ' + icon.name);
      remove.onclick = () => {
        icons.splice(index,1); drawList(); drawSheet(); markEdited();
        (list.children[Math.min(index,icons.length-1)]?.querySelector('button') || upload).focus();
      };
      row.append(label,remove); list.append(row);
    });
  }
  upload.onchange = async () => {
    const files = [...upload.files]; upload.value = '';
    if (!files.length) return;
    if (files.length + icons.length > limit) { status.textContent = 'This sheet holds 12 icons. Choose fewer files or remove a sample first.'; return; }
    upload.disabled = true; list.inert = true;
    const wasDisabled = save.disabled; save.disabled = true;
    try {
      const batch = await Promise.all(files.map(async file => {
        try {
          return {uploaded:true,name:file.name,label:file.name.replace(/\.[^.]*$/,'').replace(/[-_]+/g,' '),src:await readAttachment(file,false,accept)};
        } catch (error) { throw new Error(file.name + ' — ' + error.message); }
      }));
      icons.push(...batch); drawList(); drawSheet(); markEdited();
      status.textContent = 'Edit the action labels below the sheet, then copy the set for your LLM.';
    } catch (error) { status.textContent = error.message; save.disabled = wasDisabled; }
    finally { upload.disabled = false; list.inert = false; }
  };
  save.onclick = () => {
    // Icons tried from this computer aren't in the repository yet: the note names them, and the paths they'll take.
    const fresh = icons.filter(icon => icon.uploaded);
    const iconSet = icons.map(icon => ({name:icon.name,label:icon.label,src:icon.uploaded ? 'assets/icons/' + icon.name : icon.src}));
    handToLLM('icons',status,'Icons take their colour from: ' + mode.selectedOptions[0].text.toLowerCase() + (icons.length ? ', with these actions: ' + icons.map(icon => (icon.label || 'unlabelled') + ' (' + icon.name + ')').join(', ') : '') + '.',
      icons.length || page.iconSet?.length ? {iconStudy:{mode:mode.value},iconSet} : {iconStudy:{mode:mode.value}},fresh.map(icon => icon.name));
  };
  mode.onchange = () => { drawSheet(); markEdited(); }; hide.onchange = drawSheet;
  const controls = el('div','','icon-upload'); controls.append(add,upload,hint);
  lab.append(controls,status,title,options,modeNote,sheet,list,save);
  drawList(); drawSheet();
  return lab;
}
