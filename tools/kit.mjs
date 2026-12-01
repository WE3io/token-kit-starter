// Check a kit against the Design Tokens format (DTCG 2025.10) and the kit's extensions.
//
//   npm run kit                          check catalogue/catalogue.resolver.json
//   npm run kit -- path/x.resolver.json  check another kit, such as a project's
//   npm run kit -- --map                 also cross-reference the catalogue with the
//                                        sketchbook's topics and the sheets' token sections
//
// It resolves every combination of the resolver's modifiers and checks names, every type and
// composite, aliases, $root, $extends, $deprecated, property-level $ref pointers, the kit's
// extension types (fontStyle, file, string) and the contrast of the colour roles in every theme.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { relative } from 'node:path';
import { NS, SPEC_TYPES, KIT_TYPES, isObj, isToken, loadResolver, applyExtends, checkTree, checkContrast } from './kit-lib.mjs';

const args = process.argv.slice(2);
const mapMode = args.includes('--map');
const quiet = args.includes('--quiet');
const log = (...a) => { if (!quiet) console.log(...a); };
const resolverPath = args.find(a => !a.startsWith('--')) ?? 'catalogue/catalogue.resolver.json';
const problems = [];
const problem = (where, message) => problems.push(`${where}: ${message}`);

const kit = loadResolver(resolverPath, problem);
const combos = kit.permutations();
const usedTypes = new Set(), features = new Set(), closest = new Map();
let pieces = new Map(), tokensEach = 0;
for (const choice of combos) {
  const tree = applyExtends(kit.build(choice), problem);
  const isDefault = Object.entries(kit.defaults).every(([k, v]) => choice[k] === v);
  const found = checkTree(tree, problem, { collectPieces: isDefault });
  found.usedTypes.forEach(t => usedTypes.add(t)); found.features.forEach(f => features.add(f));
  if (isDefault) { pieces = found.pieces; tokensEach = found.tokens; }
  const theme = choice.theme ?? 'default';
  const label = Object.entries(choice).map(([k, v]) => `${k}=${v}`).join(' ');
  const worst = checkContrast(tree, label, problem);
  if (worst && (!closest.has(theme) || worst.r / worst.min < closest.get(theme).r / closest.get(theme).min)) closest.set(theme, worst);
}

log(`${relative('.', resolverPath)}: ${combos.length} combinations resolved, ${tokensEach} tokens in the default.`);
const missing = SPEC_TYPES.filter(t => !usedTypes.has(t));
log(`Format types used: ${SPEC_TYPES.length - missing.length} of ${SPEC_TYPES.length}${missing.length ? ` (not used: ${missing.join(', ')})` : ''}. Kit extension types used: ${KIT_TYPES.filter(t => usedTypes.has(t)).join(', ') || 'none'}.`);
log(`Format features: ${[...features].filter(f => !['$type'].includes(f)).sort().join(', ')}.`);
log(`Resolver: sets ${Object.keys(kit.resolver.sets ?? {}).join(', ')}; modifiers ${Object.entries(kit.modifiers).map(([k, m]) => `${k} (${Object.keys(m.contexts).join(', ')})`).join('; ') || 'none'}.`);

const rows = [...pieces].map(([p, m]) => ({ path: p, ...m }));
const byTier = t => rows.filter(r => r.tier === t).sort((a, b) => a.path.localeCompare(b.path));
log('\nPieces (tier, path, scenarios, decided on):');
for (const tier of ['base', 'alias', 'component', 'book']) {
  const list = byTier(tier); if (!list.length) continue;
  const w = Math.max(...list.map(r => r.path.length));
  for (const r of list) log(`  ${tier.padEnd(9)} ${r.path.padEnd(w)}  ${(r.scenarios ?? []).join(' ').padEnd(12)} ${(r.decidedBy ?? []).join(' ')}${r.optional ? ' (optional)' : ''}`);
}
log('\nContrast, closest pair per theme:');
for (const [theme, w] of closest) log(`  ${theme}: color.${w.f} on color.${w.s}, ${w.r.toFixed(2)}:1 (needs ${w.min}:1)`);

// ---------- cross-reference ----------
let mapGaps = 0;
if (mapMode) {
  const gaps = [];
  // 1. Sketchbook topics: each one leads to kit pieces or a book home.
  const manualPath = 'docs/manual.js';
  const chapters = existsSync(manualPath) ? new Function('window', 'document', readFileSync(manualPath, 'utf8') + ';return chapters;')({}, {}) : [];
  const topics = chapters.flatMap(c => c.topics.map(t => ({ id: t.id, name: t.name, chapter: c.name })));
  const topicIds = new Set(topics.map(t => t.id));
  const homes = new Map();
  const fields = [];
  const visit = (node, path) => {
    if (!isObj(node)) return;
    const m = node.$extensions?.[NS];
    if (m) {
      for (const t of m.decidedBy ?? []) { if (!topicIds.has(t)) gaps.push(`${path}: decidedBy names an unknown sketchbook topic "${t}"`); else (homes.get(t) ?? homes.set(t, []).get(t)).push(`${path}${m.tier === 'book' ? ' (book)' : ''}`); }
      for (const f of m.fedBy ?? []) { fields.push({ ...f, piece: path }); const t = f.field.split('.')[0]; if (!topicIds.has(t)) gaps.push(`${path}: fedBy names an unknown topic in ${f.field}`); }
    }
    for (const [k, v] of Object.entries(node)) if (k === '$root' || !k.startsWith('$')) visit(v, path ? `${path}.${k}` : k);
  };
  const allFiles = kit.files();
  for (const f of allFiles) visit(JSON.parse(readFileSync(f, 'utf8')), '');
  log(`\nSketchbook topics → kit (${topics.length} topics):`);
  for (const t of topics) {
    const h = homes.get(t.id);
    if (!h) gaps.push(`topic "${t.id}" (${t.chapter}) has no piece and no book home`);
    const list = h ? [...new Set(h)] : [];
    log(`  ${h ? '✓' : '✗'} ${t.id.padEnd(15)} ${h ? list.slice(0, 6).join(', ') + (list.length > 6 ? ', …' : '') : 'NO HOME'}`);
  }
  // 2. Book fields that feed the kit, by home.
  const tally = fields.reduce((o, f) => ((o[f.as] = (o[f.as] ?? 0) + 1), o), {});
  log(`\nBook fields with a declared home: ${fields.length} (${Object.entries(tally).map(([k, v]) => `${v} ${k}`).join(', ')}).`);
  // 3. Every token named in a sheet's "In the token files" section exists in the catalogue.
  const norm = s => s.toLowerCase().replace(/[-_]/g, '').replace(/\.\*$/, '');
  const paths = new Set();
  const collect = (node, path) => { if (!isObj(node) || isToken(node)) { if (path) paths.add(norm(path)); return; } if (path) paths.add(norm(path)); for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) collect(v, path ? `${path}.${k}` : k); };
  for (const f of allFiles) collect(JSON.parse(readFileSync(f, 'utf8')), '');
  let named = 0;
  for (const sheet of readdirSync('.').filter(f => f.endsWith('.md'))) {
    const text = readFileSync(sheet, 'utf8');
    const start = text.indexOf('\n## In the token files\n');
    if (start < 0) continue;
    const rest = text.slice(start + 1);
    const next = rest.indexOf('\n## ', 3);
    const section = next < 0 ? rest : rest.slice(0, next);
    for (const [, code] of section.matchAll(/`([^`\s]+)`/g)) {
      if (!/^[a-z][a-zA-Z0-9-]*(\.[a-zA-Z0-9*-]+)+$/.test(code) || /^(com|io|org|net)\./.test(code) || /\.(json|md|m?js|css|svg)$/.test(code)) continue;
      named++;
      if (!paths.has(norm(code))) gaps.push(`${sheet} names \`${code}\`, which isn't in the catalogue`);
    }
  }
  log(`Sheet token names checked against the catalogue: ${named}.`);
  // 4. Every topic names one to three guide sections (manual.js guides), and each exists: the file
  //    in this repository and, for an anchor, its heading. The topic's prompts follow those sections,
  //    so a moved or renamed section can't quietly cut a topic off from its method.
  const REPO = 'https://github.com/WE3io/token-kit-starter/blob/main/';
  const slug = h => h.replace(/`/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
  const headingCache = new Map();
  const headings = file => {
    if (!headingCache.has(file)) {
      const seen = new Map(), set = new Set();
      const text = readFileSync(file, 'utf8').replace(/^```[\s\S]*?^```/gm, '');
      for (const [, h] of text.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)) { const base = slug(h), n = seen.get(base) ?? 0; set.add(n ? `${base}-${n}` : base); seen.set(base, n + 1); }
      headingCache.set(file, set);
    }
    return headingCache.get(file);
  };
  let guideLinks = 0;
  for (const c of chapters) for (const t of c.topics) {
    const guides = t.guides ?? [];
    if (guides.length < 1 || guides.length > 3) gaps.push(`topic "${t.id}" names ${guides.length} guides in manual.js; give it one to three`);
    for (const url of guides) {
      guideLinks++;
      if (!url.startsWith(REPO)) { gaps.push(`topic "${t.id}": ${url} isn't a guide in this repository`); continue; }
      const [file, anchor] = url.slice(REPO.length).split('#');
      if (!existsSync(file)) gaps.push(`topic "${t.id}": ${file} doesn't exist`);
      else if (anchor && !headings(file).has(anchor)) gaps.push(`topic "${t.id}": ${file} has no heading #${anchor}`);
    }
  }
  log(`Topic guide links checked: ${guideLinks}.`);
  mapGaps = gaps.length;
  if (gaps.length) { console.log(`\n${gaps.length} cross-reference gaps:\n  ${gaps.join('\n  ')}`); process.exitCode = 1; }
  else log('Cross-reference: every topic has a home and one to three guide sections that exist, and every sheet token name is in the catalogue.');
}

const unique = [...new Set(problems)];
console.log(unique.length ? `\n${unique.length} problems:\n  ${unique.slice(0, 40).join('\n  ')}` : quiet ? `Kit: ${relative('.', resolverPath)}, ${combos.length} combinations, no problems${mapMode ? (mapGaps ? `, ${mapGaps} cross-reference gaps (above)` : ', cross-reference complete') : ''}.` : '\nNo problems.');
if (unique.length) process.exitCode = 1;
