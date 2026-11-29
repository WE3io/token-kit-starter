const $ = id => document.getElementById(id);
const topics = chapters.flatMap(chapter => chapter.topics);
const topicIds = new Set(topics.map(topic => topic.id));
const seed = window.sketchbookContent || {};
const isNewBook = seed.version === 2 && seed.brands?.length > 0;
const brands = isNewBook ? seed.brands : [{ id: 'main', name: 'My brand', pages: {} }];
const shared = isNewBook ? seed.shared || {} : {};
const oldKey = 'we3-sketchbook-v1/' + location.pathname;
const localKey = id => 'we3-manual-v2/' + location.pathname + '/' + id;
const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
const sessionEdits = new Map();
let brand = brands[0], edits, active, lastTrigger;

function migrate(data) {
  const names = {direction:'about', voice:'voice', colour:'colour', type:'typography', marks:'logos', applications:'website'};
  const pages = {};
  for (const [old, id] of Object.entries(names)) {
    if (!own(data || {}, old)) continue;
    const row = data[old];
    pages[id] = row ? {title:row.title || '', notes:row.notes || ''} : null;
    if (row && id === 'colour' && /^#[a-f0-9]{6}$/i.test(row.colour)) {
      pages[id].notes = [row.title + ' ' + row.colour, row.notes].filter(Boolean).join('\n');
    }
  }
  return pages;
}
if (!isNewBook) brands[0].pages = migrate(seed);
function loadEdits() {
  if (sessionEdits.has(brand.id)) return sessionEdits.get(brand.id);
  try {
    const local = localStorage.getItem(localKey(brand.id));
    if (local !== null) return JSON.parse(local) || {};
    if (brand.id === 'main') return migrate(JSON.parse(localStorage.getItem(oldKey)));
  } catch { $('storage').textContent = 'Browser storage is unavailable. Download your book to keep your work.'; }
  return {};
}
edits = loadEdits();

function pageFor(topic) {
  if (own(edits, topic.id)) return edits[topic.id];
  if (own(brand.pages || {}, topic.id)) return brand.pages[topic.id];
  if (brand.useShared?.includes(topic.id)) return shared[topic.id];
  return null;
}
function has(page) { return !!(page && (page.title || page.notes || page.image || page.font)); }
function el(tag, value, cls) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (cls) node.className = cls;
  return node;
}
function swatches(value = '') {
  return value.split('\n').flatMap(line => {
    const match = line.match(/^(.*?)\s*(#[0-9a-f]{6}|#[0-9a-f]{3})\s*$/i);
    return match ? [{name:match[1].trim(), hex:match[2]}] : [];
  });
}
function safeImage(url) {
  return typeof url === 'string' && (/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(url) ||
    /^[\w-]+(?:\/[\w.-]+)+\.(?:png|jpe?g|webp|svg)$/i.test(url));
}
const faces = new Map();
async function renderFont(sample, data) {
  let font = faces.get(data);
  try {
    if (!font) {
      font = new FontFace('BookFace' + faces.size, 'url(' + data + ')');
      faces.set(data, font);
      await font.load();
      document.fonts.add(font);
    }
    await font.loaded;
    sample.style.fontFamily = font.family;
  } catch { sample.after(el('small','This font could not be loaded. A browser fallback is shown.')); }
}

function selectBrand(list) {
  $('brand-control').hidden = list.length < 2;
  for (const item of list) $('brand').add(new Option(item.name, item.id));
  $('brand').onchange = () => {
    brand = brands.find(item => item.id === $('brand').value);
    edits = loadEdits();
    render();
  };
}
const reading = {
  direction:['Map & Fire on purpose, mission, vision and values','https://mapandfire.com/blog/how-to-make-sense-and-use-of-your-brands-core-purpose-vision-mission-and-values/'],
  position:['StoryBrand on writing from the customer’s point of view','https://storybrand.com/storybrand-your-business-field-guide/']
};
function render() {
  $('book-name').textContent = brand.name === 'My brand' ? 'Brand sketchbook' : brand.name;
  const chapter = chapters.find(item => '#' + item.id === location.hash);
  $('panels').hidden = Boolean(chapter);
  document.querySelector('.hero').hidden = Boolean(chapter);
  document.querySelector('.section-head').hidden = Boolean(chapter);
  $('spread').hidden = !chapter;
  $('count').textContent = topics.filter(t => has(pageFor(t))).length + ' of ' + topics.length + ' pages started';
  $('panels').replaceChildren();
  for (const c of chapters) {
    const link = el('a', '', 'panel ' + c.art);
    link.href = '#' + c.id;
    const art = el('span', '', 'panel-art');
    art.setAttribute('aria-hidden','true');
    art.append(el('span', ({voice:'…',type:'Aa'})[c.art], 'figure'));
    const body = el('span', '', 'panel-body');
    const started = c.topics.filter(t => has(pageFor(t)));
    const palette = swatches(pageFor({id:'colour'})?.notes);
    if (started.length && palette.length) link.style.setProperty('--accent', palette[0].hex);
    body.append(el('span', started.length + '/' + c.topics.length + ' started', 'panel-meta'),
      el('strong',c.name),el('span',c.brief,'panel-copy'));
    link.append(art,body); $('panels').append(link);
  }
  if (!chapter) return;
  $('chapter-title').textContent = chapter.name;
  $('chapter-brief').textContent = chapter.brief;
  $('reading').replaceChildren();
  if (reading[chapter.id]) {
    const [title,href] = reading[chapter.id];
    const a = el('a',title); a.href = href;
    $('reading').append('Further reading · ',a);
  }
  $('topics').replaceChildren();
  for (const topic of chapter.topics) {
    const page = pageFor(topic) || {};
    const card = el('article','',has(page) ? 'leaf started' : 'leaf');
    const heading = el('h3',topic.name);
    card.append(heading);
    if (!has(page)) card.append(el('p',topic.purpose),el('p',topic.start,'pencil-note'));
    else {
      card.append(el('p',page.title || topic.label,page.title?'entry-title':'pencil-note'));
      if (topic.kind === 'font' && (page.title || page.font)) {
        const sample = el('p','Aa Bb 0123 · The quick brown fox','sample');
        sample.style.fontFamily = page.title || 'serif';
        if (/^data:font\/woff2;base64,[a-z0-9+/=]+$/i.test(page.font || '')) renderFont(sample,page.font);
        else card.append(el('small','Specimen uses the fonts available in this browser.'));
        card.append(sample);
      }
      if (topic.kind === 'palette') {
        const row = el('div','','swatches');
        for (const {name,hex} of swatches(page.notes)) {
          const chip = el('span',name || hex);
          chip.style.setProperty('--chip',hex); row.append(chip);
        }
        card.append(row);
      }
      if (safeImage(page.image)) { const img = el('img'); img.src = page.image; img.alt = page.title || topic.name; card.append(img); }
      card.append(el('p',page.notes || topic.detail,page.notes?'answer':'pencil-note'));
      if (brand.useShared?.includes(topic.id) && !own(edits,topic.id) && !own(brand.pages || {},topic.id)) card.append(el('small','From family foundations'));
    }
    const button = el('button',has(page)?'Edit page':'Fill in this page');
    button.id = 'edit-' + topic.id;
    button.onclick = () => edit(topic,button.id);
    card.append(button); $('topics').append(card);
  }
}
function edit(topic,trigger) {
  active = topic; lastTrigger = trigger;
  const page = pageFor(topic) || {};
  $('edit-title').textContent = topic.name;
  $('prompt').textContent = topic.purpose; $('method').textContent = topic.start;
  $('headline-label').textContent = topic.label; $('notes-label').textContent = topic.detail;
  $('headline').placeholder = topic.label; $('notes').placeholder = topic.kind === 'palette' ? 'One role and value per line, e.g. Link #215A48' : topic.detail;
  $('headline').value = page.title || ''; $('notes').value = page.notes || '';
  const font = topic.kind === 'font';
  $('art-field').hidden = !font && topic.kind !== 'image';
  document.querySelector('label[for=art]').textContent = font ? 'Font file (optional)' : 'Artwork or specimen';
  $('art').accept = font ? '.woff2' : 'image/png,image/jpeg,image/webp';
  $('file-hint').textContent = (font ? 'WOFF2' : 'PNG, JPEG or WebP') + ', up to 1 MB. Use files you have permission to share.';
  $('art').value = ''; $('art').setCustomValidity(''); $('remove-art').checked = false;
  $('remove-art').parentElement.hidden = !page.image && !page.font;
  $('clear').hidden = !has(page);
  $('editor').showModal(); $('headline').focus();
}
function save(page) {
  edits[active.id] = page;
  sessionEdits.set(brand.id, edits);
  try {
    localStorage.setItem(localKey(brand.id),JSON.stringify(edits));
  } catch { $('storage').textContent = 'Changes are only in this tab. Download your book to keep them.'; }
  $('editor').close(); render(); $(lastTrigger)?.focus();
}
$('form').onsubmit = async event => {
  event.preventDefault();
  const page = {title:$('headline').value.trim(), notes:$('notes').value.trim()};
  const old = pageFor(active) || {};
  if (old.image && !$('remove-art').checked) page.image = old.image;
  if (old.font && !$('remove-art').checked) page.font = old.font;
  const file = $('art').files[0];
  if (file) {
    const isFont = active.kind === 'font';
    const allowed = isFont ? /\.woff2$/i.test(file.name) : ['image/png','image/jpeg','image/webp'].includes(file.type);
    if (!allowed || file.size > 1_000_000) {
      $('art').setCustomValidity('Choose a supported file of 1 MB or less.'); $('art').reportValidity(); return;
    }
    const reader = new FileReader();
    const dialogTopic = active;
    const submit = event.submitter;
    if (submit) submit.disabled = true;
    try {
      const data = await new Promise((ok,fail)=>{reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(file);});
      if (isFont) page.font = 'data:font/woff2;base64,' + data.split(',')[1];
      else page.image = data;
      if (!$('editor').open || active !== dialogTopic) return;
    } catch { $('art').setCustomValidity('This file could not be read. Choose it again.'); $('art').reportValidity(); return; }
    finally { if (submit) submit.disabled = false; }
  }
  save(has(page)?page:null);
};
$('art').onchange = () => $('art').setCustomValidity('');
$('cancel').onclick = () => $('editor').close();
$('clear').onclick = () => { if (confirm('Clear this page in your book?')) save(null); };
$('export').onclick = () => {
  const current = brand, currentEdits = edits;
  const books = brands.map(b => {
    brand = b;
    const local = b.id === current.id ? currentEdits : loadEdits();
    const pages = {...b.pages};
    for (const id of topicIds) if (own(local,id)) pages[id] = local[id];
    return {...b,pages};
  });
  brand = current;
  const content = {version:2, shared, brands:books};
  const url = URL.createObjectURL(new Blob(['window.sketchbookContent = '+JSON.stringify(content,null,2)+';\n'],{type:'text/javascript'}));
  const link = el('a'); link.href = url; link.download = 'content.js'; link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
};
selectBrand(brands); render();
window.addEventListener('hashchange',()=>{render(); const title=$('chapter-title'); if (!$('spread').hidden) title.focus(); else document.getElementById('top').scrollIntoView();});
