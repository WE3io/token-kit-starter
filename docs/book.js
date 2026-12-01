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

function storedPageFor(topic) {
  if (own(edits, topic.id)) return edits[topic.id];
  if (own(brand.pages || {}, topic.id)) return brand.pages[topic.id];
  if (brand.useShared?.includes(topic.id)) return shared[topic.id];
  return null;
}
// While a spread is drawn in another language, every page it reads (its own and, say, the
// mission on the website proof) gives its words in that language.
let wordsIn = null;
function pageFor(topic) {
  const page = storedPageFor(topic);
  return wordsIn ? inLanguage(page, wordsIn).page : page;
}

// ---------- languages ----------
// The About page lists the book's languages, main first. The words of each page can be written
// in each language (page.translations[tag]); everything else is shared by every language.
const WORD_FIELDS = ['title', 'notes', 'photoRationale', 'illustrationAlt'];
let knownLanguages = null;
try { knownLanguages = new Intl.DisplayNames(['en'], {type:'language', fallback:'none'}); } catch {}
function parseLanguages(value) {
  const list = Array.isArray(value) ? value : String(value || '').split(/[\s,]+/).filter(Boolean);
  try {
    const tags = Intl.getCanonicalLocales(list);
    return tags.every(tag => /^[a-z]{2,3}(-|$)/.test(tag) && (!knownLanguages || knownLanguages.of(tag))) ? tags : null;
  } catch { return null; }
}
function languages() { return parseLanguages(storedPageFor({id:'about'})?.languages) || []; }
function languageName(tag) {
  try {
    const name = new Intl.DisplayNames([tag], {type:'language'}).of(tag);
    return name ? name.charAt(0).toLocaleUpperCase(tag) + name.slice(1) : tag;
  } catch { return tag; }
}
const langKey = () => 'we3-manual-v2/lang/' + location.pathname + '/' + brand.id;
function rememberedLanguage() {
  const asked = new URLSearchParams(location.search).get('lang');
  if (asked) return parseLanguages(asked)?.[0] || null;
  try { return localStorage.getItem(langKey()); } catch { return null; }
}
let chosenLanguage = null;
function readingLanguage() {
  const list = languages();
  return list.includes(chosenLanguage) ? chosenLanguage : list[0] || null;
}
// The language being written or read, when it isn't the main one.
function translating() {
  const lang = readingLanguage();
  return lang && lang !== languages()[0] ? lang : null;
}
function hasWords(words) {
  return !!(words && (WORD_FIELDS.some(key => words[key]) || Object.values(words.craft || {}).some(Boolean)));
}
// A page's words in one language: full, partly translated (the rest in the main language) or none yet.
function inLanguage(page, lang) {
  const words = page?.translations?.[lang];
  if (!hasWords(words)) return {page, status:'none'};
  const shown = {...page};
  for (const key of WORD_FIELDS) if (words[key]) shown[key] = words[key];
  if (words.craft) shown.craft = {...page.craft, ...Object.fromEntries(Object.entries(words.craft).filter(([,v]) => v))};
  const missing = WORD_FIELDS.some(key => page[key] && !words[key]) || Object.keys(page.craft || {}).some(key => page.craft[key] && !words.craft?.[key]);
  return {page:shown, status:missing ? 'partial' : 'full'};
}
// A spread in the reading language. Its words carry their language; the sketchbook's labels keep the page's.
function drawSpread(topic, page) {
  const lang = translating(), main = languages()[0];
  if (!lang) return brandSpread(topic, page, main);
  const shown = inLanguage(page, lang);
  wordsIn = lang;
  let spread;
  try { spread = brandSpread(topic, shown.page, shown.status === 'none' ? main : lang); }
  finally { wordsIn = null; }
  if (has(page) && shown.status !== 'full') {
    const note = el('p', '', 'translation-status');
    if (shown.status === 'none') note.append('Not written in ', languageNameIn(lang), ' yet. Showing ', languageNameIn(main), '.');
    else note.append('Partly written in ', languageNameIn(lang), '. The rest shows in ', languageNameIn(main), '.');
    spread.prepend(note);
  }
  return spread;
}
function languageNameIn(tag) { const name = el('span', languageName(tag)); name.lang = tag; return name; }
function renderLanguageSwitch() {
  const nav = $('language-switch'), list = languages(), current = readingLanguage();
  nav.hidden = list.length < 2;
  const items = nav.querySelector('ul'); items.replaceChildren();
  if (nav.hidden) return;
  for (const tag of list) {
    const item = el('li');
    if (tag === current) {
      const name = languageNameIn(tag);
      name.setAttribute('aria-current', 'true'); name.id = 'current-language'; name.tabIndex = -1;
      item.append(name);
    } else {
      const link = el('a', languageName(tag));
      link.lang = tag; link.hreflang = tag; link.rel = 'alternate';
      link.href = '?lang=' + encodeURIComponent(tag) + location.hash;
      link.onclick = event => { event.preventDefault(); chooseLanguage(tag); };
      item.append(link);
    }
    items.append(item);
  }
}
// Switch in place: the reader stays on the same page, and nothing typed is lost.
function chooseLanguage(tag) {
  chosenLanguage = tag;
  try { localStorage.setItem(langKey(), tag); } catch {}
  const url = new URL(location.href);
  if (tag === languages()[0]) url.searchParams.delete('lang'); else url.searchParams.set('lang', tag);
  history.replaceState(history.state, '', url);
  render();
  $('current-language')?.focus();
}
function has(page) { return !!(page && (page.title || page.notes || page.photoRationale || page.illustrationAlt || page.image || page.font || page.favicon || page.photoStudy || page.motionStudy || page.websiteComposition || page.craft || page.graphicStudy || page.productStudy || page.layoutStudy || page.typeStudy || page.iconSet?.length || page.iconStudy || page.illustrationStudy || Object.values(page.roles || {}).some(Boolean) || Object.values(page.translations || {}).some(hasWords))); }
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
  return typeof url === 'string' && (/^data:image\/(png|jpeg|webp|svg\+xml);base64,[a-z0-9+/=]+$/i.test(url) ||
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
    chosenLanguage = rememberedLanguage();
    render();
  };
}
function progressLabel(started, total) {
  const pages = total === 1 ? 'page' : 'pages';
  return started === 0 ? `Unstarted · ${total} ${pages}` : `${started} of ${total} ${pages} started`;
}

function render(colourDraft) {
  $('book-name').textContent = brand.name === 'My brand' ? 'Brand sketchbook' : brand.name;
  renderLanguageSwitch();
  const [chapterId, topicId] = location.hash.slice(1).split('/');
  const chapter = chapters.find(item => item.id === chapterId);
  const references = chapterId === 'references';
  const reading = chapterId === 'book';
  const contents = !chapter && !references && !reading;
  $('reader').hidden = !reading;
  $('read-link').hidden = reading;
  document.querySelector('footer').hidden = reading;
  if (reading) renderReader();
  $('references').hidden = !references;
  $('contents-references').hidden = !contents;
  $('panels').hidden = !contents;
  document.querySelector('.hero').hidden = !contents;
  document.querySelector('.section-head').hidden = !contents;
  $('spread').hidden = !chapter;
  $('count').textContent = progressLabel(topics.filter(t => has(pageFor(t))).length, topics.length);
  $('panels').replaceChildren();
  for (const c of chapters) {
    const link = el('a', '', 'panel ' + c.art);
    link.href = '#' + c.id;
    const art = el('span', '', 'panel-art');
    art.setAttribute('aria-hidden','true');
    art.append(el('span', ({voice:'…',type:'Aa'})[c.art], 'figure'));
    const body = el('span', '', 'panel-body');
    const started = c.topics.filter(t => has(pageFor(t)));
    const palettePage = pageFor({id:'colour'});
    const primary = palettePage?.roles?.primary || swatches(palettePage?.notes)[0]?.hex;
    if (started.length && primary) link.style.setProperty('--accent', primary);
    body.append(el('span', progressLabel(started.length, c.topics.length), 'panel-meta'),
      el('strong',c.name),el('span',c.brief,'panel-copy'));
    link.append(art,body); $('panels').append(link);
  }
  if (references) renderReferences(topicId);
  if (!chapter) return;
  $('chapter-title').textContent = chapter.name;
  $('chapter-brief').textContent = chapter.brief;
  const topic = chapter.topics.find(item => item.id === topicId) ||
    chapter.topics[0];
  const route = t => '#' + chapter.id + '/' + t.id;
  const index = $('lesson-index');
  index.replaceChildren(el('h3','In this chapter'));
  for (const item of chapter.topics) {
    const link = el('a',item.name);
    link.href = route(item);
    if (item === topic) link.setAttribute('aria-current','page');
    if (has(pageFor(item))) link.append(el('small',' · Started'));
    index.append(link);
  }
  const page = pageFor(topic) || {};
  const lesson = $('topics');
  const keepTools = lesson.dataset.topic === topic.id && lesson.dataset.brand === brand.id && lesson.querySelector('.practice')?.open;
  lesson.dataset.topic = topic.id; lesson.dataset.brand = brand.id;
  const heading = el('h3',topic.name);
  heading.tabIndex = -1;
  const {plate,proof} = createPlate(topic,page,colourDraft);
  const button = el('button',has(page)?'Edit your page':'Make it yours');
  if (topic.id === 'logos') button.textContent = has(page) ? 'Edit logo proof' : 'Add your logo';
  if (topic.id === 'photography') button.textContent = 'Edit style card';
  if (topic.id === 'illustration') button.textContent = has(page) ? 'Edit illustration card' : 'Add your illustration';
  if (topic.id === 'graphics') button.textContent = 'Edit motif notes and artwork';
  if (chapter.id === 'product') button.textContent = 'Edit page notes';
  if (topic.id === 'motion') button.textContent = 'Edit motion brief';
  if (topic.id === 'layout') button.textContent = 'Edit layout notes';
  if (topic.id === 'icons') button.textContent = 'Edit family notes';
  const writingIn = translating();
  if (writingIn) button.replaceChildren(hasWords(page.translations?.[writingIn]) ? 'Edit the words in ' : 'Write this page in ', languageNameIn(writingIn));
  button.id = 'edit-' + topic.id;
  button.onclick = () => edit(topic,button.id);
  const {prompt,sources} = topicGuidance(topic,page);
  const tools = el('details','','book-drawer practice'); tools.open = Boolean(keepTools);
  tools.append(el('summary','Try the tools and worked example'));
  if (topic.id === 'photography') tools.append(photoDirection());
  tools.append(plate);
  const exercise = el('div','','exercise'), steps = el('div');
  steps.append(el('h4','Try it with your brand'),el('p',topic.start),el('h4','Check your work'),el('p',proof));
  exercise.append(steps); tools.append(exercise,toolkitFor(topic));
  const editBar = el('div','','spread-actions colour-controls'); editBar.append(button);
  if (topic.id === 'website' && !page.websiteComposition && ['mission','onramp','logos'].some(id=>has(pageFor({id})))) {
    const compose = el('button','Compose from my brand pages');
    compose.onclick = () => {
      writePage(topic,{...page,websiteComposition:true});
      render(); $('edit-website').focus();
    };
    editBar.append(compose);
  }
  if (brand.useShared?.includes(topic.id) && !own(edits,topic.id) && !own(brand.pages || {},topic.id))
    editBar.append(el('small','From family foundations'));
  lesson.replaceChildren(heading,drawSpread(topic,page),editBar,prompt,tools,sources);
  const n = chapter.topics.indexOf(topic);
  const turn = $('turn'); turn.replaceChildren();
  for (const [offset,dir] of [[-1,'← '],[1,' →']]) {
    const next = chapter.topics[n + offset];
    if (next) {
      const link = el('a',offset < 0 ? dir + next.name : next.name + dir);
      link.href = route(next); turn.append(link);
    }
  }
  if (topic === topics.at(-1)) {
    const link = el('a','References →');
    link.href = '#references';
    turn.append(link);
  }
}
function renderReader() {
  const reader = $('reader');
  const lang = translating(), about = storedPageFor({id:'about'});
  const aboutTitle = lang ? inLanguage(about, lang).page?.title : about?.title;
  const name = brand.name === 'My brand' ? aboutTitle || 'Brand book' : brand.name;
  const title = el('h1',name); title.tabIndex = -1;
  const titleLang = lang && hasWords(about?.translations?.[lang]) ? lang : languages()[0];
  if (brand.name === 'My brand' && aboutTitle && titleLang) title.lang = titleLang;
  const cover = el('header','','reader-cover');
  const mark = pageFor({id:'logos'});
  if (safeImage(mark?.image) && mark.showInBook !== false) {
    const image = el('img'); image.src = mark.image; image.alt = ''; cover.append(image);
  }
  applyBookFace(title,'display',pageFor({id:'fonts'}) || {});
  cover.append(title);
  reader.replaceChildren(cover);
  for (const chapter of chapters) {
    const entries = chapter.topics.filter(topic=>has(pageFor(topic)) && pageFor(topic).showInBook !== false);
    if (!entries.length) continue;
    const section = el('section'); section.append(el('h2',chapter.name));
    for (const topic of entries) section.append(drawSpread(topic,pageFor(topic)));
    reader.append(section);
  }
  if (reader.children.length === 1) {
    const start = el('a','Start with your purpose'); start.href = '#direction/purpose';
    reader.append(el('p','Your first saved decision will appear here.'),start);
  }
}
function roleDefinitions(topic) {
  if (topic.kind === 'palette') return [...paletteRoles,...pageColourRoles];
  if (topic.kind === 'font') return typeRoles;
  return [];
}
function editRoleFields(topic,page) {
  const fields = $('role-fields'); fields.replaceChildren();
  for (const [key,name,reason] of roleDefinitions(topic)) {
    const group = el('div','','role-row');
    const label = el('label',name);
    const input = el('input'); input.id = 'role-' + key;
    label.htmlFor = input.id;
    input.value = page.roles?.[key] || '';
    input.maxLength = 120;
    input.placeholder = 'Family, then fallbacks: Fraunces, Georgia, serif';
    if (topic.kind === 'palette') {
      input.placeholder = '#RRGGBB';
      input.pattern = '#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})';
      input.title = 'Use a 3- or 6-digit hex colour, or leave blank.';
      const picker = el('input'); picker.type = 'color';
      picker.setAttribute('aria-label','Choose ' + name.toLowerCase() + ' colour');
      const token = {lightPage:'palette-sheet', darkPage:'palette-ink'}[key] || 'study-' + key;
      const fallback = getComputedStyle(fields).getPropertyValue('--sketch-' + token).trim();
      const sync = () => {
        let hex = input.value || fallback;
        if (/^#[0-9a-f]{3}$/i.test(hex)) hex = '#' + [...hex.slice(1)].map(c => c+c).join('');
        if (/^#[0-9a-f]{6}$/i.test(hex)) picker.value = hex;
      };
      sync(); input.oninput = sync;
      picker.oninput = () => { input.value = picker.value; };
      group.append(label,picker,input);
    } else group.append(label,input);
    const hint = el('small',reason); hint.id = input.id + '-hint';
    input.setAttribute('aria-describedby',hint.id);
    group.append(hint); fields.append(group);
  }
}
let editSession = 0, editingIn = null;
const WORD_INPUTS = ['headline','notes','craft-board','craft-tensions','craft-limits','photo-reason','drawing-alt'];
function edit(topic,trigger) {
  editSession++;
  active = topic; lastTrigger = trigger;
  editingIn = translating();
  const stored = pageFor(topic) || {};
  const page = editingIn ? stored.translations?.[editingIn] || {} : stored;
  if (editingIn) $('role-fields').replaceChildren(); else editRoleFields(topic,page);
  $('edit-title').textContent = topic.name;
  if (editingIn) $('edit-title').append(' · ', languageNameIn(editingIn));
  // Translating shows the main language's words, and leaves colours, fonts and files to the main page.
  const main = languages()[0], source = $('source-words');
  source.hidden = !editingIn || !hasWords(stored);
  source.replaceChildren();
  if (!source.hidden) {
    const words = el('div'); words.lang = main;
    for (const text of [stored.title, stored.notes, stored.photoRationale, ...Object.values(stored.craft || {}), stored.illustrationAlt]) if (text) words.append(el('p',text));
    source.append(el('p','In ' + languageName(main) + ', the main language:','source-label'),words);
  }
  for (const id of WORD_INPUTS) { if (editingIn || main) $(id).lang = editingIn || main; else $(id).removeAttribute('lang'); }
  $('languages-field').hidden = topic.id !== 'about' || Boolean(editingIn);
  $('languages').value = (parseLanguages(stored.languages) || []).join(', ');
  $('languages').setCustomValidity('');
  $('prompt').textContent = topic.purpose; $('method').textContent = topic.start;
  $('headline-label').textContent = topic.label; $('notes-label').textContent = topic.detail;
  $('headline').placeholder = topic.label; $('notes').placeholder = topic.kind === 'palette' ? 'One role and value per line, e.g. Link #215A48' : topic.detail;
  $('show-in-book').checked = stored.showInBook !== false;
  $('show-in-book').parentElement.hidden = Boolean(editingIn);
  $('headline').value = page.title || ''; $('notes').value = page.notes || '';
  $('craft-fields').hidden = topic.id !== 'craft';
  for (const key of ['board','tensions','limits']) $('craft-'+key).value = page.craft?.[key] || '';
  $('photo-reason-field').hidden = topic.id !== 'photography';
  $('photo-reason').value = page.photoRationale || '';
  const font = topic.kind === 'font';
  $('art-field').hidden = Boolean(editingIn) || (!font && topic.kind !== 'image');
  const logo = topic.id === 'logos';
  const art = $('art');
  const favicon = $('favicon');
  document.querySelector('label[for=art]').textContent = logo ? 'Header logo' : font ? 'Display font file (optional)' : 'Artwork or specimen';
  const drawing = topic.id === 'illustration';
  $('drawing-alt-field').hidden = !drawing;
  $('drawing-alt').value = page.illustrationAlt || '';
  const vectorArt = logo || drawing || topic.id === 'graphics';
  art.accept = vectorArt ? favicon.accept : font ? '.woff2' : 'image/png,image/jpeg,image/webp';
  const formats = vectorArt ? 'SVG, PNG, JPEG or WebP' : font ? 'WOFF2' : 'PNG, JPEG or WebP';
  $('file-hint').textContent = formats + ', up to 1 MB. Use files you have permission to share.';
  $('favicon-field').hidden = !logo;
  for (const input of [art,favicon]) {
    input.value = '';
    input.setCustomValidity('');
  }
  $('remove-art').checked = false;
  $('remove-art').parentElement.hidden = !page.image && !page.font;
  $('remove-favicon').checked = false;
  $('remove-favicon').parentElement.hidden = !page.favicon;
  $('clear').hidden = editingIn ? !hasWords(page) : !has(page);
  $('clear').textContent = editingIn ? 'Remove the words in this language' : 'Return to sketch';
  $('editor').showModal(); ($('role-fields').querySelector('input:not([type=color])') || $('headline')).focus();
}
function writePage(topic,page) {
  edits[topic.id] = page;
  sessionEdits.set(brand.id, edits);
  try {
    localStorage.setItem(localKey(brand.id),JSON.stringify(edits));
    return true;
  } catch {
    $('storage').textContent = 'Changes are only in this tab. Download your book to keep them.';
    return false;
  }
}
function save(page) {
  writePage(active,page);
  $('editor').close(); render(); $(lastTrigger)?.focus();
}
async function readAttachment(file, isFont, accept) {
  const allowed = isFont ? /\.woff2$/i.test(file.name) : accept.split(',').includes(file.type);
  if (!allowed || file.size > 1_000_000) throw new Error('Choose a supported file of 1 MB or less.');
  const reader = new FileReader();
  const data = await new Promise((resolve,reject) => {
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('This file could not be read. Choose it again.'));
    reader.readAsDataURL(file);
  });
  if (isFont) return 'data:font/woff2;base64,' + data.split(',')[1];
  const image = new Image();
  image.src = data;
  try { await image.decode(); }
  catch { throw new Error('This image could not be opened. Choose another file.'); }
  return data;
}
// The words on the form, in whichever language is being written.
function formWords() {
  const words = {title:$('headline').value.trim(), notes:$('notes').value.trim()};
  if (active.id === 'illustration' && $('drawing-alt').value.trim()) words.illustrationAlt = $('drawing-alt').value.trim();
  if (active.id === 'craft') {
    const craft = {};
    for (const key of ['board','tensions','limits']) {
      const value = $('craft-'+key).value.trim();
      if (value) craft[key] = value;
    }
    if (Object.keys(craft).length) words.craft = craft;
  }
  const rationale = $('photo-reason').value.trim();
  if (active.id === 'photography' && rationale) words.photoRationale = rationale;
  return words;
}
// A translation changes only that language's words. Everything else stays as the main page has it.
function withTranslation(old, lang, words) {
  const page = {...old}, translations = {...old.translations};
  if (words && hasWords(words)) translations[lang] = words; else delete translations[lang];
  if (Object.keys(translations).length) page.translations = translations; else delete page.translations;
  return page;
}
$('languages').oninput = () => $('languages').setCustomValidity('');
$('form').onsubmit = async event => {
  event.preventDefault();
  if (editingIn) { const page = withTranslation(pageFor(active) || {},editingIn,formWords()); save(has(page)?page:null); return; }
  const {title,notes,...otherWords} = formWords();
  const page = {title,notes};
  if (!$('show-in-book').checked) page.showInBook = false;
  Object.assign(page,otherWords);
  if (active.id === 'about' && $('languages').value.trim()) {
    const tags = parseLanguages($('languages').value);
    if (!tags) {
      $('languages').setCustomValidity('Write language tags separated by commas, the main language first, such as en, pt.');
      $('languages').reportValidity();
      return;
    }
    page.languages = tags;
  }
  const roles = {};
  for (const [key] of roleDefinitions(active)) {
    const value = $('role-' + key).value.trim();
    if (value) roles[key] = value;
  }
  if (Object.keys(roles).length) page.roles = roles;
  const old = pageFor(active) || {};
  if (active.id === 'icons' && old.iconSet?.length) page.iconSet = old.iconSet;
  if (active.id === 'icons' && old.iconStudy) page.iconStudy = old.iconStudy;
  if (active.id === 'illustration' && old.illustrationStudy) page.illustrationStudy = old.illustrationStudy;
  if (old.websiteComposition) page.websiteComposition = true;
  if (old.translations) page.translations = old.translations;
  if (old.productStudy) page.productStudy = old.productStudy;
  if (active.id === 'graphics' && old.graphicStudy) page.graphicStudy = {...old.graphicStudy};
  if (active.id === 'motion' && old.motionStudy) page.motionStudy = old.motionStudy;
  if (active.id === 'layout' && old.layoutStudy) page.layoutStudy = old.layoutStudy;
  if (active.id === 'photography' && old.photoStudy) page.photoStudy = old.photoStudy;
  if (active.id === 'typography' && old.typeStudy) page.typeStudy = old.typeStudy;
  if (old.image && !$('remove-art').checked) page.image = old.image;
  if (old.font && !$('remove-art').checked) page.font = old.font;
  const logo = active.id === 'logos';
  if (logo && old.favicon && !$('remove-favicon').checked) page.favicon = old.favicon;
  const artKey = active.kind === 'font' ? 'font' : 'image';
  const uploads = [[$('art'),artKey]];
  if (logo) uploads.push([$('favicon'),'favicon']);
  const session = editSession;
  const submit = event.submitter;
  if (submit) submit.disabled = true;
  try {
    for (const [input,key] of uploads) {
      if (!input.files.length) continue;
      try { page[key] = await readAttachment(input.files[0],key === 'font',input.accept); }
      catch (error) {
        if (session === editSession && $('editor').open) {
          input.setCustomValidity(error.message);
          input.reportValidity();
        }
        return;
      }
      if (session !== editSession || !$('editor').open) return;
    }
  } finally { if (submit) submit.disabled = false; }
  if (active.id === 'graphics' && page.graphicStudy) {
    if (page.image && page.image !== old.image) page.graphicStudy.motif = 'own';
    if (!page.image && page.graphicStudy.motif === 'own') page.graphicStudy.motif = 'stitch';
  }
  save(has(page)?page:null);
};
for (const input of [$('art'),$('favicon')]) input.onchange = () => input.setCustomValidity('');
$('cancel').onclick = () => $('editor').close();
$('clear').onclick = () => {
  if (editingIn) { if (confirm('Remove the words in ' + languageName(editingIn) + ' from this page?')) { const page = withTranslation(pageFor(active) || {},editingIn,null); save(has(page)?page:null); } return; }
  if (confirm('Clear this page in your book?')) save(null);
};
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
// A pasted repository link goes into the kickoff, so the agent knows which copy to work in.
const kickoffText = $('kickoff-prompt').value;
$('kickoff-repo').oninput = () => {
  const repo = $('kickoff-repo').value.trim();
  $('kickoff-prompt').value = repo ? kickoffText.replace(/^My project’s repository \(optional\):.*$/m, 'My project’s repository: ' + repo) : kickoffText;
  $('kickoff-status').textContent = '';
};
bindPromptCopy($('copy-kickoff'),$('kickoff-prompt'),$('kickoff-status'));
chosenLanguage = rememberedLanguage();
selectBrand(brands); render();
window.addEventListener('hashchange',() => {
  render();
  if (!$('reader').hidden) $('reader').querySelector('h1').focus();
  else if (!$('references').hidden) {
    if (document.activeElement !== $('reference-topic')) $('references-title').focus();
  } else if (!$('spread').hidden) {
    $('topics').querySelector('h3')?.focus();
  } else {
    $('top').scrollIntoView();
  }
});
