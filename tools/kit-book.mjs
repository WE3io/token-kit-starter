// Build a project's kit from its sketchbook, and report where every decision lives.
//
//   npm run kit:book                               docs/content.js → kit/
//   npm run kit:book -- path/content.js --out dir  another book or folder
//   npm run kit:book -- --with print,social        add scenarios the book doesn't show yet
//
// It reads the book, works out which scenarios it needs, keeps the catalogue pieces those
// scenarios use, and applies each saved decision through the piece's fedBy link. Every saved
// field must have a home: a kit token, the book itself, or an asset and its record. A field with
// no home is listed, and the command fails, so the catalogue gains a home for it.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { NS, isObj, isToken, get, loadResolver, applyExtends, checkTree, checkContrast, hexToSrgb, srgbToOklch, oklchToLinear } from './kit-lib.mjs';
import { kitCss } from './kit-css.mjs';

const args = process.argv.slice(2);
const opt = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const bookPath = args.find((a, i) => !a.startsWith('--') && !['--out', '--with', '--catalogue', '--brand', '--add'].includes(args[i - 1])) ?? 'docs/content.js';
// A project's own component tokens, added as a set after the catalogue's components: --add path.tokens.json (repeatable).
const added = args.flatMap((a, i) => (a === '--add' ? [args[i + 1]] : []));
const outDir = opt('--out') ?? 'kit';
const cataloguePath = opt('--catalogue') ?? 'catalogue/catalogue.resolver.json';
const forced = (opt('--with') ?? '').split(',').filter(Boolean);
const catRoot = dirname(cataloguePath);

// ---------- the book ----------
const win = {};
new Function('window', readFileSync(bookPath, 'utf8'))(win);
const book = win.sketchbookContent ?? {};
const brands = book.brands ?? [];
if (!brands.length) { console.error(`${bookPath}: no brands found`); process.exit(1); }
const chapters = new Function('window', 'document', readFileSync('docs/manual.js', 'utf8') + ';return chapters;')({}, {});
const topicIds = chapters.flatMap(c => c.topics.map(t => t.id));
const pagesFor = brand => Object.fromEntries(topicIds.map(id => [id, Object.hasOwn(brand.pages ?? {}, id) ? brand.pages[id] : brand.useShared?.includes(id) ? book.shared?.[id] : undefined]).filter(([, p]) => p));
const main = brands.find(b => b.id === opt('--brand')) ?? brands[0];
const pages = pagesFor(main);
const filled = id => { const p = pages[id]; return p && Object.values(p).some(v => v !== '' && v !== null && v !== undefined && !(Array.isArray(v) && !v.length)); };

// ---------- scenarios ----------
const scenarios = new Set(['core', 'modes', ...forced]);
const any = ids => ids.some(filled);
if (any(['components', 'interaction', 'evidence', 'science', 'accessibility'])) scenarios.add('product');
if (filled('evidence')) scenarios.add('data');
if (filled('science')) scenarios.add('specialist');
if (any(['business-cards', 'letterhead', 'posters', 'journals', 'stickers'])) scenarios.add('print');
if (filled('signatures')) scenarios.add('email');
if (any(['social', 'profiles'])) scenarios.add('social');
if (filled('decks')) scenarios.add('slides');
if (filled('contact')) scenarios.add('contact');
if (any(['hoodie', 'bottle', 'stickers'])) scenarios.add('merch');
// Languages are BCP 47 tags, main first, from the About page: ['en', 'pt'] or "en, pt".
// A tag must be well formed and name a language Intl knows ("english" is well formed but isn't one).
const known = new Intl.DisplayNames(['en'], { type: 'language', fallback: 'none' });
const tagsOf = v => {
  try {
    const tags = Intl.getCanonicalLocales((Array.isArray(v) ? v : String(v ?? '').split(/[\s,]+/)).filter(Boolean));
    return tags.every(t => /^[a-z]{2,3}(-|$)/.test(t) && known.of(t)) ? tags : null;
  } catch { return null; }
};
if ((tagsOf(pages.about?.languages) ?? []).length > 1) scenarios.add('languages');
const family = brands.filter(b => b !== main && b.pages?.colour?.roles);
if (family.length) scenarios.add('family');

// ---------- the catalogue, pruned to the scenarios ----------
const ignore = () => {};
const cat = loadResolver(cataloguePath, ignore);
cat.permutations().forEach(c => cat.build(c)); // load every file
const files = new Map(cat.files().map(f => [relative(catRoot, f), JSON.parse(readFileSync(f, 'utf8'))]));
const keep = m => !m?.scenarios || m.scenarios.some(s => scenarios.has(s));
const prune = node => {
  if (!isObj(node) || isToken(node)) return node;
  const out = {};
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) { out[k] = v; continue; }
    if (isObj(v) && !keep(v.$extensions?.[NS]?.piece ? v.$extensions[NS] : undefined)) continue;
    out[k] = prune(v);
  }
  return out;
};
const prunedPaths = new Set();
const notePruned = (node, path) => { if (!isObj(node) || isToken(node)) return; for (const [k, v] of Object.entries(node)) { if (k.startsWith('$')) continue; const p = path ? `${path}.${k}` : k; if (isObj(v) && !keep(v.$extensions?.[NS]?.piece ? v.$extensions[NS] : undefined)) prunedPaths.add(p); else notePruned(v, p); } };
for (const [, j] of files) notePruned(j, '');
for (const [f, j] of files) files.set(f, prune(j));
// A piece left out by scenario is left out everywhere, including mode files that override it.
const dropPath = (node, path) => { const parts = path.split('.'); const last = parts.pop(); const parent = parts.reduce((o, k) => o?.[k], node); if (isObj(parent)) delete parent[last]; };
for (const [, j] of files) for (const p of prunedPaths) dropPath(j, p);
if (!scenarios.has('family')) files.delete('family/second-brand.tokens.json');
const resolver = structuredClone(cat.resolver);
resolver.name = `${main.name ?? main.id} kit`;
resolver.description = `Generated from ${bookPath} by npm run kit:book. Scenarios: ${[...scenarios].join(', ')}.`;
if (!scenarios.has('modes')) { delete resolver.modifiers.theme.contexts.lightMoreContrast; delete resolver.modifiers.theme.contexts.darkMoreContrast; }

// ---------- where each field lands ----------
const links = new Map(); // field -> [{ file, path, as }]
const visit = (file, node, path) => {
  if (!isObj(node)) return;
  for (const f of node.$extensions?.[NS]?.fedBy ?? []) (links.get(f.field) ?? links.set(f.field, []).get(f.field)).push({ file, path, as: f.as });
  for (const [k, v] of Object.entries(node)) if (k === '$root' || !k.startsWith('$')) visit(file, v, path ? `${path}.${k}` : k);
};
for (const [f, j] of [...cat.files()].map(p => [relative(catRoot, p), JSON.parse(readFileSync(p, 'utf8'))])) visit(f, j, '');

// ---------- transforms ----------
// The ramp rule (step names, lightness, chroma scale) comes from the catalogue, so the two can't drift apart.
const rule = files.get('base/color.tokens.json')?.palette?.$extensions?.[NS]?.rule ?? {};
const STEPS = rule.steps ?? [100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const inGamut = l => l.every(c => c >= -1e-4 && c <= 1 + 1e-4);
const gamma = c => { c = Math.min(1, Math.max(0, c)); return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055; };
const oklch = ([L, C, H]) => { let c = C; while (c > 0 && !inGamut(oklchToLinear([L, c, H]))) c -= 0.002; c = Math.max(0, c); return { colorSpace: 'oklch', components: [+L.toFixed(3), +c.toFixed(3), +H.toFixed(1)], hex: '#' + oklchToLinear([L, c, H]).map(gamma).map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('') }; };
const srgb = hex => { const rgb = hexToSrgb(hex); return { colorSpace: 'srgb', components: rgb.map(x => +x.toFixed(4)), hex: '#' + rgb.map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('') }; };
const isHex = v => typeof v === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v);
const TYPE_SCALES = { compact: { small: 16, large: 16, narrowRatio: 1.2, wideRatio: 1.2 }, editorial: { small: 18, large: 20, narrowRatio: 1.2, wideRatio: 1.25 } }; // as docs/type-study.js
const SCENE_PACE = { confirm: 'quick', step: 'measured', finish: 'deliberate' }; // as docs/motion-study.js
const EXT = { 'image/svg+xml': 'svg', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'font/woff2': 'woff2', 'font/woff': 'woff', 'font/ttf': 'ttf', 'font/otf': 'otf', 'application/font-woff2': 'woff2' };
const assets = [];
const recordAssets = [];
const repoFiles = [];
const bareFonts = [];
const badLanguages = [];
const writeAsset = (value, wanted, record) => {
  const m = typeof value === 'string' && value.match(/^data:([^;,]+)(;base64)?,(.*)$/s);
  if (!m) {
    // A file kept in the repository beside the book (docs/assets/…): the kit points at it rather
    // than copying it. Its record sits beside it, and npm run assets checks that folder.
    if (typeof value === 'string' && !/^[a-z][a-z0-9+.-]*:/i.test(value) && !value.startsWith('/')) {
      const file = join(dirname(bookPath), value);
      if (existsSync(file)) { repoFiles.push(value); return relative(outDir, file).split('\\').join('/'); }
    }
    return value; // a URL, or a path that isn't there yet
  }
  const ext = EXT[m[1]] ?? 'bin';
  const path = wanted.replace(/\.[a-z0-9]+$/i, '') + '.' + ext;
  const data = m[2] ? Buffer.from(m[3], 'base64') : Buffer.from(decodeURIComponent(m[3]));
  assets.push({ path, data });
  if (record) assets.push({ path: path.replace(/\.[a-z0-9]+$/i, '.md'), data: Buffer.from(record.join('\n') + '\n') });
  recordAssets.push(path);
  return path;
};
// What the book knows about an attachment, written as its record for npm run assets.
const recordFor = (topic, page, name) => (['fonts', 'icons'].includes(topic)
  ? [`# ${name}`, '', `From ${page.title || `the ${topic} page`}, added in the brand sketchbook. Add its source link.`]
  : [`# ${name}`, '', `Own or commissioned work, from the brand sketchbook's ${topic} page. Change this line if it came from elsewhere.`]);
const slug = s => String(s).toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'icon';
const decided = new Map(); // "file::path" -> fields
const mark = (file, path, field) => { const k = `${file}::${path}`; (decided.get(k) ?? decided.set(k, []).get(k)).push(field); };
const node = (file, path) => get(files.get(file) ?? {}, path);

const apply = (link, value, field, page) => {
  const target = node(link.file, link.path);
  if (target === undefined && !['motionScene', 'density', 'book', 'asset', 'preview', 'note'].includes(link.as)) return false; // pruned by scenario
  switch (link.as) {
    case 'rampRoot': {
      if (!isHex(value)) return false;
      const group = node(link.file, link.path.replace(/\.\$root$/, ''));
      const [, C, H] = srgbToOklch(hexToSrgb(value));
      STEPS.forEach((s, i) => { if (group[s]) group[s].$value = oklch([rule.lightness?.[i] ?? 0.5, C * (rule.chromaScale?.[i] ?? 1), H]); });
      target.$value = srgb(value);
      break;
    }
    case 'colour': if (!isHex(value)) return false; target.$value = srgb(value); break;
    case 'fontFamily': {
      // "Fraunces, Georgia, serif" is used as written. A bare name keeps the slot's fallbacks, and the report asks for one.
      const stack = String(value).split(',').map(f => f.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
      if (stack.length > 1) target.$value = stack;
      else { target.$value = [stack[0], ...(Array.isArray(target.$value) ? target.$value.slice(1) : [])]; bareFonts.push(`${field} (${stack[0]})`); }
      break;
    }
    case 'typeScale': {
      const s = TYPE_SCALES[value]; if (!s) return false;
      const base = s.small / 16, rem = v => ({ value: +v.toFixed(3), unit: 'rem' });
      if (link.path === 'font.size') {
        const exps = { xs: -2, sm: -1, md: 0, lg: 1, xl: 2, '2xl': 3, '3xl': 4, '4xl': 5 };
        for (const [k, e] of Object.entries(exps)) if (target[k]) target[k].$value = rem(base * s.wideRatio ** e);
        target.$extensions[NS].rule = { base, ratio: s.wideRatio, scale: value };
      } else {
        for (const [k, e] of [['display', 5], ['heading1', 4]]) if (target[k]) { target[k].min.$value = rem(base * s.narrowRatio ** e); target[k].max.$value = rem((s.large / 16) * s.wideRatio ** e); }
      }
      break;
    }
    case 'measure': { const chars = Number(value); if (!chars) return false; target.$value = { value: chars / 2, unit: 'rem' }; target.$extensions = { ...(target.$extensions ?? {}), [NS]: { ...(target.$extensions?.[NS] ?? {}), characters: chars } }; break; }
    case 'motionScene': {
      if (!field.endsWith('.scene')) return true; // pace and ease are applied with the scene
      const study = page.motionStudy ?? {}, sceneName = String(value);
      const pace = study.pace && study.pace !== 'auto' ? study.pace : SCENE_PACE[sceneName] ?? 'measured';
      const group = node(link.file, link.path);
      group[sceneName] = { ...(group[sceneName] ?? {}), $value: { duration: `{duration.${pace}}`, delay: { value: 0, unit: 'ms' }, timingFunction: `{easing.${study.ease || 'settle'}}` } };
      mark(link.file, `${link.path}.${sceneName}`, field);
      return true;
    }
    case 'string': target.$value = String(value); break;
    case 'number': if (Number.isNaN(Number(value))) return false; target.$value = Number(value); break;
    case 'boolean': { const values = target.$extensions?.[NS]?.values ?? { true: 'true', false: 'false' }; target.$value = values[String(Boolean(value))]; break; }
    case 'locale': {
      const tags = tagsOf(value);
      if (!tags?.length) { badLanguages.push(String(value)); return false; }
      target.default.$value = tags[0];
      target.supported.$value = tags.join(' ');
      break;
    }
    case 'density': resolver.modifiers.density.default = value === 'roomy' ? 'comfortable' : value; return true;
    case 'file': { if (!isToken(target)) return false; const topic = field.split('.')[0]; target.$value = writeAsset(value, target.$value, recordFor(topic, page, `${page.title || topic} (${field.split('.').pop()})`)); break; }
    case 'iconSet': {
      if (!Array.isArray(value)) return false;
      for (const icon of value) {
        const name = slug(icon.label || icon.name);
        target[name] = { $value: writeAsset(icon.src, `assets/icons/${slug(icon.name || name)}.svg`, recordFor('icons', page, icon.label || icon.name)), ...(icon.label ? { $description: icon.label } : {}) };
      }
      break;
    }
    case 'asset': {
      // An attachment travels as a file with a record beside it (npm run assets reads the record).
      if (!field.endsWith('.image') || typeof value !== 'string' || !value.startsWith('data:')) return true;
      const topic = field.split('.')[0], photo = topic === 'photography';
      const study = page.photoStudy ?? {};
      const lines = photo
        ? [`# ${study.headline || page.title || 'Photograph'}`, '',
           study.credit ? `Photograph by ${study.credit}.` : 'Photographer not recorded yet.',
           study.source ? `[Source](${study.source})` : 'Source not recorded yet.', '',
           `Alt text: ${study.alt || 'not written yet.'}`, '',
           `Focal point: ${study.x ?? 50}% across, ${study.y ?? 50}% down. Use it for object-position.`]
        : [`# Proof: ${page.title || topic}`, '', `Own work: a proof made in the brand sketchbook's ${topic} page.`];
      writeAsset(value, `assets/${photo ? 'photos' : 'proofs'}/${slug(topic)}.img`, lines);
      return true;
    }
    case 'book': case 'preview': case 'note': return true;
    default: return false;
  }
  mark(link.file, link.path, field);
  return true;
};

// ---------- walk the book's decisions ----------
// Every page's own words, their translations, what was tried, and whether it appears in the reading edition, live in the book.
const BOOK_FIELDS = new Set(['title', 'notes', 'showInBook', 'tried']);
// An open review's candidates live in the book until one is chosen.
const inBook = key => BOOK_FIELDS.has(key) || key.startsWith('translations.') || key === 'review' || key.startsWith('review.');
const homes = { kit: [], book: [], asset: [], preview: [], none: [] };
const leaves = (obj, prefix) => Object.entries(obj).flatMap(([k, v]) => (isObj(v) ? leaves(v, `${prefix}.${k}`) : [[`${prefix}.${k}`, v]]));
const applyPage = (topic, page) => {
  for (const [field, value] of leaves(page, topic)) {
    if (value === '' || value === null || value === undefined || (Array.isArray(value) && !value.length)) continue;
    const key = field.slice(topic.length + 1);
    let list = links.get(field);
    if (!list) { const parent = [...links.keys()].filter(f => field.startsWith(f + '.')).sort((a, b) => b.length - a.length)[0]; list = parent && links.get(parent); }
    if (!list) {
      if (inBook(key)) { homes.book.push(field); continue; }
      homes.none.push(field); continue;
    }
    let landed = false;
    for (const link of list) landed = apply(link, value, field, page) || landed;
    const as = list[0].as;
    const bucket = ['book', 'note'].includes(as) ? 'book' : as === 'asset' ? 'asset' : as === 'preview' ? 'preview' : 'kit';
    if (bucket === 'kit' && !landed) { homes.book.push(`${field} (its piece isn't in this kit's scenarios)`); continue; }
    homes[bucket].push(field);
  }
};
for (const [topic, page] of Object.entries(pages)) applyPage(topic, page);

// Other brands in a family: their colour decisions become brand contexts.
if (family.length) {
  delete resolver.modifiers.brand.contexts.second;
  files.delete('family/second-brand.tokens.json');
  for (const b of family) {
    const roles = b.pages.colour.roles;
    const fam = { palette: { $type: 'color', $description: `${b.name ?? b.id}: overrides the brand hues. Roles and components follow.` } };
    for (const hue of ['primary', 'secondary', 'tertiary']) {
      if (!isHex(roles[hue])) continue;
      const [, C, H] = srgbToOklch(hexToSrgb(roles[hue]));
      fam.palette[hue] = Object.fromEntries(STEPS.map((s, i) => [s, { $value: oklch([rule.lightness?.[i] ?? 0.5, C * (rule.chromaScale?.[i] ?? 1), H]) }]));
      fam.palette[hue].$root = { $value: srgb(roles[hue]) };
    }
    files.set(`family/${slug(b.id)}.tokens.json`, fam);
    resolver.modifiers.brand.contexts[slug(b.id)] = [{ $ref: `family/${slug(b.id)}.tokens.json` }];
    homes.kit.push(`${b.id}: colour.roles → family/${slug(b.id)}.tokens.json`);
  }
} else {
  delete resolver.modifiers.brand;
  resolver.resolutionOrder = resolver.resolutionOrder.filter(r => r.$ref !== '#/modifiers/brand');
}

// ---------- piece status ----------
const pieceRows = [];
const statusOf = (file, path) => [...decided.keys()].filter(k => k === `${file}::${path}` || k.startsWith(`${file}::${path}.`));
for (const [file, j] of files) {
  const walk = (n, path) => {
    if (!isObj(n) || isToken(n)) return;
    const m = n.$extensions?.[NS];
    if (m?.piece) {
      const hits = statusOf(file, path);
      const status = m.tier === 'book' ? 'book' : hits.length ? 'decided' : 'example';
      if (m.tier !== 'book') n.$extensions[NS] = { ...m, status, ...(hits.length ? { decisions: [...new Set(hits.flatMap(h => decided.get(h)))] } : {}) };
      pieceRows.push({ path, piece: m.piece, tier: m.tier, status, from: hits.length ? [...new Set(hits.flatMap(h => decided.get(h)))] : [] });
    }
    for (const [k, v] of Object.entries(n)) if (!k.startsWith('$')) walk(v, path ? `${path}.${k}` : k);
  };
  walk(j, '');
}

// A file token only stays when its file exists: placeholders would point the CSS at nothing.
const dropMissingFiles = (node, path, inherited) => {
  if (!isObj(node)) return;
  const type = node.$type ?? inherited;
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$') && k !== '$root') continue;
    const p = path ? `${path}.${k}` : k;
    if (isToken(v) && (v.$type ?? type) === 'file' && typeof v.$value === 'string' && !assets.some(a => a.path === v.$value) && !existsSync(join(outDir, v.$value))) { delete node[k]; missingFiles.push(p); }
    else if (isObj(v) && !isToken(v)) dropMissingFiles(v, p, type);
  }
};
const missingFiles = [];
for (const [, j] of files) dropMissingFiles(j, '', undefined);

// ---------- write the kit ----------
mkdirSync(outDir, { recursive: true });
for (const [f, j] of files) { const p = join(outDir, f); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, JSON.stringify(j, null, 2) + '\n'); }
for (const s of Object.values(resolver.sets)) s.sources = s.sources.filter(r => !r.$ref || files.has(r.$ref));
if (added.length) {
  resolver.sets.project = { description: "The project's own components, built on the kit's roles", sources: added.map(f => ({ $ref: `project/${f.split('/').pop()}` })) };
  for (const f of added) { const p = join(outDir, 'project', f.split('/').pop()); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, readFileSync(f, 'utf8')); }
  const at = resolver.resolutionOrder.findIndex(r => r.$ref === '#/sets/components');
  resolver.resolutionOrder.splice(at < 0 ? resolver.resolutionOrder.length : at + 1, 0, { $ref: '#/sets/project' });
}
writeFileSync(join(outDir, 'kit.resolver.json'), JSON.stringify(resolver, null, 2) + '\n');
for (const a of assets) { const p = join(outDir, a.path); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, a.data); }

// ---------- check what was written, then write the CSS ----------
const problems = [];
const problem = (w, m) => problems.push(`${w}: ${m}`);
const built = kitCss(join(outDir, 'kit.resolver.json'));
writeFileSync(join(outDir, 'kit.css'), built.css);
built.problems.forEach(p => problems.push(`kit.css: ${p}`));
const kit = loadResolver(join(outDir, 'kit.resolver.json'), problem);
for (const choice of kit.permutations()) {
  const tree = applyExtends(kit.build(choice), problem);
  checkTree(tree, problem);
  checkContrast(tree, Object.entries(choice).map(([k, v]) => `${k}=${v}`).join(' '), problem);
}

// ---------- report ----------
const counts = pieceRows.reduce((o, r) => ((o[r.status] = (o[r.status] ?? 0) + 1), o), {});
const lines = [
  `# Kit report: ${main.name ?? main.id}`, '',
  `Generated from \`${bookPath}\` into \`${outDir}/\`, with \`kit.css\` (${built.count} custom properties). Scenarios: ${[...scenarios].join(', ')}.${family.length ? ` Brands: ${[main, ...family].map(b => b.name ?? b.id).join(', ')}.` : ''}`, '',
  `**Pieces:** ${counts.decided ?? 0} decided, ${counts.example ?? 0} still the catalogue's example, ${counts.book ?? 0} that live in the book.`, '',
  ...(bareFonts.length ? [`**Fonts named without a fallback:** ${bareFonts.join(', ')}. Without its file, a font falls back to the slot's example. Write the fallback after a comma, such as \`Fraunces, Georgia, serif\`.`, ''] : []),
  ...(badLanguages.length ? [`**Languages not understood:** ${badLanguages.join('; ')}. Write BCP 47 tags, main first, such as \`en, pt\` or \`pt-BR, en\`.`, ''] : []),
  ...(missingFiles.length ? [`**Files not added yet:** ${missingFiles.map(p => `\`${p}\``).join(', ')}. Their groups stay empty until the book has the file; pages use the fallbacks meanwhile.`, ''] : []),
  ...(repoFiles.length ? [`**Files from the repository:** ${repoFiles.map(a => `\`${a}\``).join(', ')}. The kit points at them where they are. Check their records with \`npm run assets -- ${dirname(bookPath)}/assets\`.`, ''] : []),
  ...(recordAssets.length ? [`**Assets written with their records:** ${recordAssets.map(a => `\`${a}\``).join(', ')}.`, ''] : []),
  `**Decisions found in the book:** ${homes.kit.length} landed in kit tokens, ${homes.book.length} live in the book, ${homes.asset.length} travel with their assets, ${homes.preview.length} were preview settings${homes.none.length ? `, and **${homes.none.length} ${homes.none.length === 1 ? 'has' : 'have'} no home yet**` : ''}.`, '',
  '| Piece | Tier | Status | From |', '| --- | --- | --- | --- |',
  ...pieceRows.filter(r => r.tier !== 'book').sort((a, b) => (a.status === b.status ? a.path.localeCompare(b.path) : a.status === 'decided' ? -1 : 1)).map(r => `| \`${r.path}\` ${r.piece} | ${r.tier} | ${r.status} | ${r.from.join(', ')} |`),
  '', '## Decisions and their homes', '',
  ...(['kit', 'book', 'asset', 'preview'].flatMap(h => homes[h].length ? [`- **${h}:** ${homes[h].join(', ')}`] : [])),
  ...(homes.none.length ? ['', '## No home yet', '', 'Add a piece or a book home to the catalogue for each of these, with a fedBy link, then run this again:', '', ...homes.none.map(f => `- \`${f}\``)] : []),
  '', '## Checks', '', problems.length ? [...new Set(problems)].slice(0, 30).map(p => `- ${p}`).join('\n') : `The generated kit passes \`npm run kit -- ${join(outDir, 'kit.resolver.json')}\`: every combination resolves and every colour role meets its contrast minimum.`,
];
writeFileSync(join(outDir, 'report.md'), lines.join('\n') + '\n');
console.log(lines.slice(0, 7).join('\n'));
if (homes.none.length) console.log(`\nNo home yet:\n  ${homes.none.join('\n  ')}`);
if (problems.length) console.log(`\n${[...new Set(problems)].length} problems in the generated kit:\n  ${[...new Set(problems)].slice(0, 15).join('\n  ')}`);
console.log(`\nFull report: ${join(outDir, 'report.md')}`);
if (homes.none.length || problems.length) process.exitCode = 1;
