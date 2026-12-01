const $ = id => document.getElementById(id);
const topics = chapters.flatMap(chapter => chapter.topics);
const topicIds = new Set(topics.map(topic => topic.id));
const seed = window.sketchbookContent || {};
const isNewBook = seed.version === 2 && seed.brands?.length > 0;
const brands = isNewBook ? seed.brands : [{ id: 'main', name: 'My brand', pages: {} }];
const shared = isNewBook ? seed.shared || {} : {};
const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
// The book lives in the repository, in docs/content.js, and the LLM writes it as you talk.
// The sketchbook only reads it: nothing is saved in the browser.
let brand = brands[0];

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
function storedPageFor(topic) {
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
  try { spread = brandSpread(topic, shown.page, main); }
  finally { wordsIn = null; }
  if (has(page) && shown.status !== 'full') {
    const note = el('p', '', 'translation-status');
    note.lang = document.documentElement.lang;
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
  renderLanguageSwitch();
  if (!$('reader').hidden) renderReader();
  if (!$('spread').hidden) {
    const topic = topics.find(item => item.id === $('topics').dataset.topic);
    const page = storedPageFor(topic) || {};
    $('topics').querySelector('.brand-spread').replaceWith(drawSpread(topic, page));
    const previous = $('topics').querySelector('.conversation');
    const {prompt} = topicGuidance(topic, page);
    prompt.open = previous.open;
    previous.replaceWith(prompt);
  }
  $('current-language')?.focus();
}
function has(page) { return !!(page && (page.title || page.notes || page.languages?.length || page.photoRationale || page.illustrationAlt || page.image || page.font || page.favicon || page.photoStudy || page.motionStudy || page.websiteComposition || page.craft || page.graphicStudy || page.productStudy || page.layoutStudy || page.typeStudy || page.iconSet?.length || page.iconStudy || page.illustrationStudy || Object.values(page.roles || {}).some(Boolean) || Object.values(page.translations || {}).some(hasWords) || page.tried?.length || page.review?.options?.length)); }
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
    !url.split('/').includes('..') && /^[\w-]+(?:\/[\p{L}\p{N} _.()-]+)+\.(?:png|jpe?g|webp|svg)$/iu.test(url));
}
const faces = new Map();
async function renderFont(sample, data) {
  let font = faces.get(data);
  try {
    if (!font) {
      font = new FontFace('BookFace' + faces.size, 'url(' + JSON.stringify(data) + ')');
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
    // kit:book names each additional brand's CSS context from its ID.
    if (brand === brands[0]) delete document.documentElement.dataset.brand;
    else document.documentElement.dataset.brand = brand.id.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'icon';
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
  const {prompt,sources} = topicGuidance(topic,page);
  const tools = el('details','','book-drawer practice'); tools.open = Boolean(keepTools);
  tools.append(el('summary','Try the tools and worked example'));
  if (topic.id === 'photography') tools.append(photoDirection());
  tools.append(plate);
  const exercise = el('div','','exercise'), steps = el('div');
  steps.append(el('h4','Try it with your brand'),el('p',topic.start),el('h4','Check your work'),el('p',proof));
  exercise.append(steps); tools.append(exercise,toolkitFor(topic));
  const notes = el('div','','spread-actions');
  if (brand.useShared?.includes(topic.id) && !own(brand.pages || {},topic.id)) notes.append(el('small','From family foundations'));
  prompt.open = true;
  lesson.replaceChildren(...[heading,drawSpread(topic,page),reviewPanel(topic,page),triedList(page),notes.children.length && notes,prompt,tools,sources].filter(Boolean));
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
  const titleLang = lang && about?.translations?.[lang]?.title ? lang : languages()[0];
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
    const start = el('a','Choose where to start'); start.href = '#top';
    reader.append(el('p','Your first saved decision will appear here.'),start);
  }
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
// What was tried on a page, and why it lost: the trail of experiments, kept in the book.
function triedList(page) {
  const tried = (Array.isArray(page?.tried) ? page.tried : [page?.tried]).filter(Boolean);
  if (!tried.length) return null;
  const box = el('details','','book-drawer tried'); box.open = true;
  box.append(el('summary','What we tried'));
  const list = el('ul');
  for (const item of tried) list.append(el('li',String(item)));
  box.append(list); return box;
}
// All three prompts return the owner to the project copy that received the decision.
function showSketchbookChange(topicId) {
  const chapter = chapters.find(c => c.topics.some(t => t.id === topicId));
  const page = chapter ? 'docs/index.html#' + chapter.id + '/' + topicId : 'docs/index.html with the changed topic’s hash';
  return 'Once we agree, apply the choice in my project’s docs/content.js and run npm run build. Open the rebuilt sketchbook and check what changed. Link me to the changed topic on my project’s site if it shows this build, or point me to ' + page + ' in my local copy. Tell me what to look for there. If the choice also changes something elsewhere in the sketchbook, point out one place you verified. If you cannot edit, build or preview it, say which steps remain.';
}

// A study doesn't save anything. It copies what you chose as a note for your LLM, which talks it
// through with you and records it in docs/content.js, with what you compared and why the others lost.
function handToLLM(topicId, receipt, summary, values, files = []) {
  const topic = topics.find(t => t.id === topicId) || {name:topicId};
  const note = [
    projectRepositoryLine(),
    topic.name + ' page. ' + summary,
    'Once we agree, merge these fields into the ' + topicId + ' page for brand ' + JSON.stringify(brand.id) + ' in docs/content.js: ' + JSON.stringify(values) + '. Ask what I compared. Add the alternatives I actually tried and my reasons to the page\'s tried list.',
    files.length && 'I tried my own ' + (files.length === 1 ? 'file' : 'files') + ': ' + files.join(', ') + '. Ask me for ' + (files.length === 1 ? 'it' : 'them') + ', put ' + (files.length === 1 ? 'it' : 'them') + ' in docs/assets/' + topicId + '/ with a record beside each, and point the page at the path.',
    'Question the choice before you record it if the reason isn\'t clear.',
    showSketchbookChange(topicId)
  ].filter(Boolean).join('\n\n');
  const show = text => { if (receipt) receipt.textContent = text; };
  // Without clipboard access, show the note selected so it can be copied by hand.
  const fallback = () => {
    if (!receipt) return;
    const box = el('textarea'); box.value = note; box.readOnly = true; box.rows = 6;
    box.setAttribute('aria-label','Note for your LLM');
    receipt.replaceChildren(el('span','Copy this note into your chat: '),box); box.focus(); box.select();
  };
  if (navigator.clipboard) navigator.clipboard.writeText(note).then(() => show('Copied. Paste it into your chat with your LLM.'),fallback);
  else fallback();
  return note;
}
// Keep the project link in the page so it follows the owner into a topic conversation.
function projectRepositoryLine() {
  const repo = $('kickoff-repo').value.trim();
  return repo ? 'My project’s repository: ' + repo : '';
}

const kickoffTopic = $('kickoff-topic');
for (const chapter of chapters) {
  const group = el('optgroup'); group.label = chapter.name;
  for (const topic of chapter.topics) group.append(new Option(topic.name, chapter.id + '/' + topic.id));
  kickoffTopic.append(group);
}

function updateKickoff() {
  const repo = projectRepositoryLine();
  const route = kickoffTopic.value;
  const topic = kickoffTopic.selectedOptions[0].text;
  const link = $('open-kickoff-topic');
  link.hidden = !route;
  if (route) { link.href = '#' + route; link.textContent = 'Open ' + topic; }
  else link.removeAttribute('href');
  $('kickoff-prompt').value = [
    repo || 'Help me start or continue my brand project.',
    route && 'I want to start with ' + topic + '. Start our conversation there.',
    repo ? 'Work in that repository. Look for an existing brand book, assets or pages relevant to our starting point. Briefly tell me what you find. If you cannot open the repo, ask me for the relevant files.' :
      'Ask whether I have a repository or materials to share. If I need a new repository and you can use GitHub, offer to create one from the starter.',
    route ? 'Ask what I want to make or change in this section and which existing choices to keep.' :
      'If the project is empty, ask what I want to make first. If it already has brand work, ask what to keep, extend or revisit. Help me choose a section or offer a broader audit if that would help.',
    'Use https://github.com/WE3io/token-kit-starter for the guides and https://we3io.github.io/token-kit-starter/ for the sketchbook. Ask one question at a time.',
    showSketchbookChange(route.split('/')[1]),
    'Ask before making the site public. If you cannot edit my files, keep the book in our conversation and give me a complete docs/content.js when we pause.'
  ].filter(Boolean).join('\n\n');
  $('kickoff-status').textContent = '';
}
$('kickoff-repo').oninput = updateKickoff;
kickoffTopic.onchange = updateKickoff;
updateKickoff();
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
