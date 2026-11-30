// Check a kit against the Design Tokens format (DTCG 2025.10) and list its pieces.
//
//   npm run kit                       check catalogue/catalogue.resolver.json
//   npm run kit -- path/to/x.resolver.json
//
// It reads a resolver document, resolves every combination of its modifiers, and checks:
// names, types and values for every token type and composite in the format; aliases, $root,
// $extends and $deprecated; and the contrast of the colour roles in every theme.
// Then it lists the pieces: each group that carries io.github.we3io.kit metadata.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const NS = 'io.github.we3io.kit';
const resolverPath = process.argv[2] ?? 'catalogue/catalogue.resolver.json';
const root = dirname(resolverPath);
const problems = [];
const problem = (where, message) => problems.push(`${where}: ${message}`);
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);

// ---------- the resolver document ----------
const resolver = JSON.parse(readFileSync(resolverPath, 'utf8'));
if (resolver.version !== '2025.10') problem(resolverPath, 'version must be "2025.10"');
if (!Array.isArray(resolver.resolutionOrder)) problem(resolverPath, 'resolutionOrder is required');
const fileCache = new Map();
const loadFile = ref => {
  const p = join(root, ref);
  if (!fileCache.has(p)) {
    if (!existsSync(p)) { problem(resolverPath, `missing file ${ref}`); fileCache.set(p, {}); }
    else fileCache.set(p, JSON.parse(readFileSync(p, 'utf8')));
  }
  return fileCache.get(p);
};
const pointer = ref => ref.replace(/^#\//, '').split('/').reduce((o, k) => o?.[k], resolver);
const sources = list => (list ?? []).flatMap(s => {
  if (s.$ref?.startsWith('#/')) { const t = pointer(s.$ref); return t?.sources ? sources(t.sources) : (problem(resolverPath, `bad reference ${s.$ref}`), []); }
  if (s.$ref) return [{ file: s.$ref, tokens: loadFile(s.$ref) }];
  return [{ file: '(inline)', tokens: s }];
});
const modifiers = resolver.modifiers ?? {};
for (const [name, m] of Object.entries(modifiers)) {
  const n = Object.keys(m.contexts ?? {}).length;
  if (n === 0) problem(resolverPath, `modifier ${name} has no contexts`);
  else if (n === 1) problem(resolverPath, `modifier ${name} has one context; use a set`);
  if (m.default !== undefined && !(m.default in (m.contexts ?? {}))) problem(resolverPath, `modifier ${name}: default "${m.default}" isn't a context`);
}

// ---------- merging and resolving ----------
const isToken = n => isObj(n) && '$value' in n;
const merge = (a, b) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = isObj(v) && !isToken(v) && isObj(out[k]) && !isToken(out[k]) ? merge(out[k], v) : v;
  return out;
};
const permutations = () => {
  let combos = [{}];
  for (const [name, m] of Object.entries(modifiers)) combos = combos.flatMap(c => Object.keys(m.contexts).map(ctx => ({ ...c, [name]: ctx })));
  return combos;
};
const build = choice => {
  let tree = {};
  for (const item of resolver.resolutionOrder) {
    const target = item.$ref ? pointer(item.$ref) : item;
    const name = item.$ref?.split('/').pop();
    const list = item.$ref?.startsWith('#/modifiers/') ? target.contexts[choice[name] ?? target.default] : target.sources;
    for (const s of sources(list)) tree = merge(tree, s.tokens);
  }
  return tree;
};
const get = (tree, path) => path.split('.').reduce((o, k) => (o === undefined ? undefined : o[k]), tree);
const applyExtends = (tree) => {
  const walk = (node, path, seen = new Set()) => {
    if (!isObj(node) || isToken(node)) return node;
    let out = node;
    if (typeof node.$extends === 'string') {
      const ref = node.$extends.match(/^\{(.+)\}$/)?.[1];
      const base = ref && get(tree, ref);
      if (!ref || !isObj(base) || isToken(base)) problem(path, `$extends must name a group, got ${node.$extends}`);
      else if (seen.has(ref)) problem(path, 'circular $extends');
      else { seen.add(ref); out = merge(walk(base, ref, seen), node); }
    }
    for (const [k, v] of Object.entries(out)) if (!k.startsWith('$')) out[k] = walk(v, `${path}.${k}`);
    return out;
  };
  return walk(tree, '(root)');
};

// ---------- value checks, one per type ----------
const SPACES = ['srgb', 'srgb-linear', 'hsl', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'display-p3', 'a98-rgb', 'prophoto-rgb', 'rec2020', 'xyz-d65', 'xyz-d50'];
const WEIGHTS = ['thin', 'hairline', 'extra-light', 'ultra-light', 'light', 'normal', 'regular', 'book', 'medium', 'semi-bold', 'demi-bold', 'bold', 'extra-bold', 'ultra-bold', 'black', 'heavy', 'extra-black', 'ultra-black'];
const STROKES = ['solid', 'dashed', 'dotted', 'double', 'groove', 'ridge', 'outset', 'inset'];
const alias = v => typeof v === 'string' && /^\{[^{}]+\}$/.test(v);
let tree;
const typeOf = (path, seen = new Set()) => {
  const parts = path.split('.'); let node = tree, inherited;
  for (const p of parts) { if (node?.$type) inherited = node.$type; node = node?.[p]; }
  if (!isToken(node)) return undefined;
  if (node.$type) return node.$type;
  if (alias(node.$value) && !seen.has(path)) { seen.add(path); return typeOf(node.$value.slice(1, -1), seen); }
  return inherited;
};
const sub = (where, v, type, check) => {
  if (alias(v)) {
    const ref = v.slice(1, -1), target = get(tree, ref);
    if (!isToken(target)) return problem(where, `${v} isn't a token${isObj(target) ? ' (it is a group; use .$root if it has one)' : ''}`);
    const t = typeOf(ref); if (t !== type) problem(where, `${v} is ${t}, expected ${type}`);
    return;
  }
  check(where, v);
};
const checks = {
  color: (w, v) => {
    if (!isObj(v) || !SPACES.includes(v.colorSpace)) return problem(w, 'color needs a supported colorSpace');
    if (!Array.isArray(v.components) || v.components.length !== 3 || !v.components.every(c => typeof c === 'number' || c === 'none')) problem(w, 'color needs three components');
    if (v.alpha !== undefined && !(v.alpha >= 0 && v.alpha <= 1)) problem(w, 'alpha must be 0–1');
    if (v.hex !== undefined && !/^#[0-9a-f]{6}$/i.test(v.hex)) problem(w, 'hex must be #rrggbb');
  },
  dimension: (w, v) => { if (!isObj(v) || typeof v.value !== 'number' || !['px', 'rem'].includes(v.unit)) problem(w, 'dimension needs a number and px or rem'); },
  fontFamily: (w, v) => { if (!(typeof v === 'string' || (Array.isArray(v) && v.every(s => typeof s === 'string')))) problem(w, 'fontFamily is a string or a list of strings'); },
  fontWeight: (w, v) => { if (!((typeof v === 'number' && v >= 1 && v <= 1000) || WEIGHTS.includes(v))) problem(w, 'fontWeight is 1–1000 or a named weight'); },
  duration: (w, v) => { if (!isObj(v) || typeof v.value !== 'number' || !['ms', 's'].includes(v.unit)) problem(w, 'duration needs a number and ms or s'); },
  cubicBezier: (w, v) => { if (!Array.isArray(v) || v.length !== 4 || !v.every(n => typeof n === 'number') || v[0] < 0 || v[0] > 1 || v[2] < 0 || v[2] > 1) problem(w, 'cubicBezier is four numbers with x in 0–1'); },
  number: (w, v) => { if (typeof v !== 'number') problem(w, 'number expected'); },
  strokeStyle: (w, v) => {
    if (typeof v === 'string') { if (!STROKES.includes(v)) problem(w, `unknown stroke style ${v}`); return; }
    if (!isObj(v) || !Array.isArray(v.dashArray) || !['round', 'butt', 'square'].includes(v.lineCap)) return problem(w, 'strokeStyle object needs dashArray and lineCap');
    v.dashArray.forEach((d, i) => sub(`${w}.dashArray[${i}]`, d, 'dimension', checks.dimension));
  },
  border: (w, v) => { if (!isObj(v)) return problem(w, 'border is an object'); sub(`${w}.color`, v.color, 'color', checks.color); sub(`${w}.width`, v.width, 'dimension', checks.dimension); sub(`${w}.style`, v.style, 'strokeStyle', checks.strokeStyle); },
  transition: (w, v) => { if (!isObj(v)) return problem(w, 'transition is an object'); sub(`${w}.duration`, v.duration, 'duration', checks.duration); sub(`${w}.delay`, v.delay, 'duration', checks.duration); sub(`${w}.timingFunction`, v.timingFunction, 'cubicBezier', checks.cubicBezier); },
  shadow: (w, v) => {
    const one = (ww, s) => sub(ww, s, 'shadow', (w2, o) => {
      if (!isObj(o)) return problem(w2, 'shadow is an object');
      sub(`${w2}.color`, o.color, 'color', checks.color);
      for (const k of ['offsetX', 'offsetY', 'blur', 'spread']) sub(`${w2}.${k}`, o[k], 'dimension', checks.dimension);
      if (o.inset !== undefined && typeof o.inset !== 'boolean') problem(w2, 'inset is true or false');
    });
    Array.isArray(v) ? v.forEach((s, i) => one(`${w}[${i}]`, s)) : one(w, v);
  },
  gradient: (w, v) => {
    if (!Array.isArray(v)) return problem(w, 'gradient is a list of stops');
    v.forEach((s, i) => sub(`${w}[${i}]`, s, 'gradient', (w2, o) => { if (!isObj(o)) return problem(w2, 'stop is an object'); sub(`${w2}.color`, o.color, 'color', checks.color); sub(`${w2}.position`, o.position, 'number', checks.number); }));
  },
  typography: (w, v) => {
    if (!isObj(v)) return problem(w, 'typography is an object');
    const want = { fontFamily: 'fontFamily', fontSize: 'dimension', fontWeight: 'fontWeight', letterSpacing: 'dimension', lineHeight: 'number' };
    for (const [k, t] of Object.entries(want)) sub(`${w}.${k}`, v[k], t, checks[t]);
  },
};

// ---------- walk one resolved tree ----------
const usedTypes = new Set(), features = new Set(), pieces = new Map();
let tokenCount = 0;
let collectPieces = false;
const walk = (node, path) => {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) {
      if (k === '$root' && isToken(v)) { features.add('$root'); checkToken(v, `${path}.$root`); }
      else if (['$extends', '$deprecated', '$description', '$extensions', '$type', '$value'].includes(k)) {
        features.add(k);
        if (collectPieces && k === '$extensions' && v[NS]?.piece && !isToken(node)) pieces.set(path, v[NS]);
        if (k === '$deprecated' && !(typeof v === 'boolean' || typeof v === 'string')) problem(path, '$deprecated is true, false or a reason');
      }
      continue;
    }
    const p = path ? `${path}.${k}` : k;
    if (/[{}.]/.test(k)) { problem(p, 'names may not contain { } or .'); continue; }
    if (isToken(v)) checkToken(v, p); else if (isObj(v)) walk(v, p);
  }
};
const groupType = path => { let node = tree, t; for (const p of path.split('.').slice(0, -1)) { if (node?.$type) t = node.$type; node = node?.[p]; } return node?.$type ?? t; };
const checkToken = (t, path) => {
  tokenCount++;
  if (t.$deprecated !== undefined && !(typeof t.$deprecated === 'boolean' || typeof t.$deprecated === 'string')) problem(path, '$deprecated is true, false or a reason');
  if (alias(t.$value)) {
    const ref = t.$value.slice(1, -1), target = get(tree, ref);
    if (!isToken(target)) return problem(path, `${t.$value} ${isObj(target) ? 'is a group; reference a token, or the group\'s .$root' : 'does not exist'}`);
    const own = t.$type ?? groupType(path), resolved = typeOf(ref);
    if (own && resolved && own !== resolved) return problem(path, `${t.$value} is ${resolved}, but this token is ${own}`);
  }
  const type = typeOf(path);
  if (!type) return problem(path, 'type cannot be determined');
  if (!checks[type]) return problem(path, `unknown type ${type}`);
  usedTypes.add(type);
  if (t.$deprecated !== undefined) features.add('$deprecated');
  sub(path, t.$value, type, checks[type]);
};

// ---------- contrast of the colour roles ----------
const linear = c => {
  if (c.colorSpace === 'srgb') return c.components.map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  if (c.colorSpace === 'oklch') {
    const [L, C, H] = c.components.map(x => (x === 'none' ? 0 : x)); const h = H * Math.PI / 180, a = C * Math.cos(h), b = C * Math.sin(h);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s].map(x => Math.min(1, Math.max(0, x)));
  }
  return null;
};
const value = (path, seen = 0) => { const t = get(tree, path); if (!isToken(t) || seen > 20) return undefined; return alias(t.$value) ? value(t.$value.slice(1, -1), seen + 1) : t.$value; };
const lum = c => { const l = linear(c); return l && 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const surfaces = ['page', 'surface', 'surfaceRaised', 'surfaceSunken'];
const pairs = [
  ...['text', 'textMuted', 'link', 'error', 'warning', 'success', 'info'].flatMap(f => surfaces.map(s => [f, s, 4.5])),
  ...['focus', 'border'].flatMap(f => surfaces.map(s => [f, s, 3])),
  ['onAction', 'action', 4.5], ['onAccent', 'accent', 4.5],
];

// ---------- run ----------
const combos = permutations();
const defaults = Object.fromEntries(Object.entries(modifiers).map(([k, m]) => [k, m.default ?? Object.keys(m.contexts)[0]]));
const closest = [];
for (const choice of combos) {
  tree = applyExtends(build(choice));
  const before = problems.length;
  collectPieces = Object.entries(defaults).every(([k, v]) => choice[k] === v);
  walk(tree, '');
  const label = Object.entries(choice).map(([k, v]) => `${k}=${v}`).join(' ');
  let worst = null;
  for (const [f, s, min] of pairs) {
    const a = value(`color.${f}`), b = value(`color.${s}`);
    if (!a || !b) continue;
    const r = ratio(a, b);
    if (r < min) problem(label, `color.${f} on color.${s} is ${r.toFixed(2)}:1, needs ${min}:1`);
    if (!worst || r / min < worst.r / worst.min) worst = { f, s, r, min };
  }
  if (worst) closest.push(`${label}: closest is color.${worst.f} on color.${worst.s}, ${worst.r.toFixed(2)}:1 (needs ${worst.min}:1)`);
  if (problems.length > before + 50) break;
}

const ALL = ['color', 'dimension', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'number', 'strokeStyle', 'border', 'transition', 'shadow', 'gradient', 'typography'];
console.log(`${relative('.', resolverPath)}: ${combos.length} combinations resolved, ${tokenCount / combos.length} tokens each.`);
console.log(`Types used: ${ALL.filter(t => usedTypes.has(t)).length} of ${ALL.length}${ALL.some(t => !usedTypes.has(t)) ? ` (missing: ${ALL.filter(t => !usedTypes.has(t)).join(', ')})` : ''}.`);
console.log(`Format features: ${[...features].filter(f => !['$value', '$type'].includes(f)).sort().join(', ')}; resolver sets ${Object.keys(resolver.sets ?? {}).length}, modifiers ${Object.keys(modifiers).join(', ') || 'none'}.`);
console.log('\nPieces:');
const rows = [...pieces].map(([p, m]) => [p, m.piece, m.tier, (m.scenarios ?? []).join(' '), (m.decidedBy ?? []).join(' '), m.optional ? 'optional' : '']);
const w = [0, 1, 2, 3].map(i => Math.max(...rows.map(r => r[i].length)));
for (const r of rows.sort((a, b) => a[2].localeCompare(b[2]) || a[0].localeCompare(b[0]))) console.log(`  ${r[2].padEnd(w[2])}  ${r[0].padEnd(w[0])}  ${r[3].padEnd(w[3])}  decided on: ${r[4]} ${r[5]}`.trimEnd());
console.log('\nModes (resolver modifiers):');
for (const [k, m] of Object.entries(modifiers)) console.log(`  ${k}: ${Object.keys(m.contexts).join(', ')} (default ${defaults[k]}). ${m.description ?? ''}`.trimEnd());
console.log('\nContrast:'); for (const c of [...new Set(closest)]) console.log('  ' + c);
const unique = [...new Set(problems)];
console.log(unique.length ? `\n${unique.length} problems:\n  ${unique.slice(0, 40).join('\n  ')}` : '\nNo problems.');
if (unique.length) process.exitCode = 1;
