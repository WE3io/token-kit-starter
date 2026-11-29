const sections = [
  { id: 'direction', name: 'Direction', brief: 'Who you serve and why.', title: 'Brand name', detail: 'Who is it for, and what does it help them do?' },
  { id: 'voice', name: 'Voice', brief: 'What your brand sounds like.', title: 'Voice principle', detail: 'Write one line the way your brand would say it.', mark: '…' },
  { id: 'colour', name: 'Colour', brief: 'A palette with a purpose.', title: 'Colour role', detail: 'Where should someone use this colour? Pick the swatch below.' },
  { id: 'type', name: 'Typography', brief: 'How your words take shape.', title: 'Typeface or text role', detail: 'Describe its size, fallback and place on the page.', mark: 'Aa' },
  { id: 'marks', name: 'Marks', brief: 'The shapes people recognise.', title: 'Mark or symbol', detail: 'Describe the mark, where to find it and when to use it.' },
  { id: 'applications', name: 'Applications', brief: 'Your identity in use.', title: 'Example application', detail: 'Describe a real use and the design decisions it brings together.' }
];

const $ = id => document.getElementById(id);
const storageKey = 'we3-sketchbook-v1/' + location.pathname;
const records = Object.create(null);
const overrides = Object.create(null);
let active;
function readEntries(data, local = false) {
  for (const { id } of sections) {
    const item = data?.[id];
    if (item === null) {
      delete records[id];
      if (local) overrides[id] = null;
    }
    else if (typeof item?.title === 'string' && item.title.trim() &&
             typeof item.notes === 'string' && item.notes.trim() && /^#[\da-f]{6}$/i.test(item.colour)) {
      records[id] = {title: item.title, notes: item.notes, colour: item.colour};
      if (local) overrides[id] = records[id];
    }
  }
}

readEntries(window.sketchbookContent);
try {
  readEntries(JSON.parse(localStorage.getItem(storageKey)), true);
} catch {
  $('storage').textContent = 'Browser storage is unavailable. Download your book to keep it.';
}

function persist() {
  overrides[active.id] = records[active.id] ?? null;
  try {
    localStorage.setItem(storageKey, JSON.stringify(overrides));
  } catch {
    $('storage').textContent = 'Browser storage is unavailable. Download your book to keep it.';
  }
}
function span(className, value) {
  const element = document.createElement('span');
  element.className = className;
  element.textContent = value;
  return element;
}

function render() {
  const filled = Object.keys(records).length;
  $('count').textContent = filled + ' / ' + sections.length + ' in colour';
  $('progress').max = sections.length;
  $('progress').value = filled;
  $('panels').replaceChildren();
  for (const section of sections) {
    const item = records[section.id];
    const panel = document.createElement('button');
    panel.type = 'button';
    panel.id = 'panel-' + section.id;
    panel.className = 'panel ' + section.id;
    if (item) panel.style.setProperty('--accent', item.colour);
    const art = span('panel-art', '');
    art.setAttribute('aria-hidden', 'true');
    art.append(span('figure', section.mark ?? ''));
    const body = span('panel-body', '');
    const status = span('panel-meta', item ? '✓ In colour' : '✎ Sketch');
    const arrow = span('', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    status.append(arrow);
    const heading = document.createElement('strong');
    heading.textContent = section.name;
    body.append(status, heading, span('panel-copy', item ? item.title : section.brief));
    if (item) body.append(span('excerpt', item.notes));
    panel.append(art, body);
    panel.addEventListener('click', () => edit(section));
    $('panels').append(panel);
  }
}

function edit(section) {
  active = section;
  const item = records[section.id];
  $('edit-title').textContent = section.name;
  $('prompt').textContent = section.brief;
  $('headline-label').textContent = section.title;
  $('notes-label').textContent = section.detail;
  $('headline').value = item?.title ?? '';
  $('notes').value = item?.notes ?? '';
  $('accent').value = item?.colour ?? getComputedStyle(document.documentElement)
    .getPropertyValue('--sketch-section-' + section.id).trim();
  $('clear').hidden = !item;
  $('editor').showModal();
  $('headline').focus();
}

function finish() {
  persist();
  $('editor').close();
  render();
  $('panel-' + active.id).focus();
}
$('form').addEventListener('submit', event => {
  event.preventDefault();
  for (const id of ['headline', 'notes']) {
    const input = $(id);
    input.value = input.value.trim();
    if (!input.reportValidity()) return;
  }
  records[active.id] = { title: $('headline').value, notes: $('notes').value, colour: $('accent').value };
  finish();
});
$('cancel').addEventListener('click', () => $('editor').close());
$('clear').addEventListener('click', () => {
  if (window.confirm('Clear this panel’s saved content and return it to sketch?')) {
    delete records[active.id];
    finish();
  }
});
$('export').addEventListener('click', () => {
  const source = 'window.sketchbookContent = ' + JSON.stringify(records, null, 2) + ';\n';
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'content.js';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
});
render();
