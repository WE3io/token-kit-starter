// Shared engine for the kit tools: load a DTCG 2025.10 resolver, resolve its combinations,
// check every token against the format (plus the kit's extensions), and measure contrast.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

export const NS = 'io.github.we3io.kit';
export const TIERS = ['base', 'alias', 'component', 'book'];
export const SCENARIOS = ['core', 'product', 'data', 'print', 'email', 'social', 'slides', 'contact', 'merch', 'specialist', 'family', 'modes', 'languages'];
export const TRANSFORMS = ['rampRoot', 'colour', 'fontFamily', 'typeScale', 'measure', 'motionScene', 'string', 'number', 'boolean', 'density', 'file', 'iconSet', 'locale', 'book', 'asset', 'preview', 'note'];
// The format's seven types and six composites, plus the kit's extension types.
export const SPEC_TYPES = ['color', 'dimension', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'number', 'strokeStyle', 'border', 'transition', 'shadow', 'gradient', 'typography'];
export const KIT_TYPES = ['fontStyle', 'file', 'string'];

export const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
export const isToken = n => isObj(n) && '$value' in n;
export const alias = v => typeof v === 'string' && /^\{[^{}]+\}$/.test(v);
export const get = (tree, path) => path.split('.').reduce((o, k) => (o === undefined || o === null ? undefined : o[k]), tree);
export const merge = (a, b, onTypeChange, path = '') => {
  const out = { ...a };
  if (onTypeChange && a.$type && b.$type && a.$type !== b.$type) onTypeChange(path || '(root)', a.$type, b.$type);
  for (const [k, v] of Object.entries(b)) out[k] = isObj(v) && !isToken(v) && isObj(out[k]) && !isToken(out[k]) ? merge(out[k], v, onTypeChange, path ? `${path}.${k}` : k) : v;
  return out;
};

export function loadResolver(resolverPath, problem) {
  const root = dirname(resolverPath);
  const resolver = JSON.parse(readFileSync(resolverPath, 'utf8'));
  if (resolver.version !== '2025.10') problem(resolverPath, 'version must be "2025.10"');
  if (!Array.isArray(resolver.resolutionOrder)) problem(resolverPath, 'resolutionOrder is required');
  const cache = new Map();
  const loadFile = ref => {
    const p = join(root, ref);
    if (!cache.has(p)) {
      if (!existsSync(p)) { problem(resolverPath, `missing file ${ref}`); cache.set(p, {}); } else cache.set(p, JSON.parse(readFileSync(p, 'utf8')));
    }
    return cache.get(p);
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
  const defaults = Object.fromEntries(Object.entries(modifiers).map(([k, m]) => [k, m.default ?? Object.keys(m.contexts ?? {})[0]]));
  const permutations = () => {
    let combos = [{}];
    for (const [name, m] of Object.entries(modifiers)) combos = combos.flatMap(c => Object.keys(m.contexts ?? {}).map(ctx => ({ ...c, [name]: ctx })));
    return combos;
  };
  const build = choice => {
    let tree = {};
    for (const item of resolver.resolutionOrder ?? []) {
      const target = item.$ref ? pointer(item.$ref) : item;
      if (!target) { problem(resolverPath, `bad reference ${item.$ref}`); continue; }
      const name = item.$ref?.split('/').pop();
      const list = item.$ref?.startsWith('#/modifiers/') ? target.contexts?.[choice[name] ?? target.default] : target.sources;
      for (const s of sources(list)) tree = merge(tree, s.tokens, (where, was, now) => problem(where, `group $type changes from ${was} to ${now} when ${s.file} merges; set $type on the tokens instead`));
    }
    return tree;
  };
  return { resolver, modifiers, defaults, permutations, build, loadFile, files: () => [...cache.keys()] };
}

export function applyExtends(tree, problem) {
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
    out = { ...out };
    for (const [k, v] of Object.entries(out)) if (!k.startsWith('$')) out[k] = walk(v, `${path}.${k}`);
    return out;
  };
  return walk(tree, '(root)');
}

// Property-level references (format 7.3): { "$ref": "#/path/to/$value/part" } anywhere inside a value.
export function resolvePointers(value, tree, where, problem, depth = 0) {
  if (Array.isArray(value)) return value.map(v => resolvePointers(v, tree, where, problem, depth));
  if (!isObj(value)) return value;
  if (typeof value.$ref === 'string' && Object.keys(value).length === 1) {
    if (!value.$ref.startsWith('#/')) { problem(where, `only same-document $ref pointers are supported: ${value.$ref}`); return undefined; }
    let node = tree;
    for (const seg of value.$ref.slice(2).split('/').map(s => s.replace(/~1/g, '/').replace(/~0/g, '~'))) {
      if (isToken(node) && seg !== '$value' && alias(node.$value)) node = get(tree, node.$value.slice(1, -1));
      node = node?.[seg];
      if (seg === '$value' && alias(node) && depth < 10) node = resolveAlias(tree, node).value;
    }
    if (node === undefined) { problem(where, `${value.$ref} does not resolve`); return undefined; }
    return resolvePointers(node, tree, where, problem, depth + 1);
  }
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolvePointers(v, tree, where, problem, depth)]));
}
export function resolveAlias(tree, v, seen = 0) {
  if (!alias(v)) return { value: v };
  const t = get(tree, v.slice(1, -1));
  if (!isToken(t) || seen > 20) return { value: undefined };
  return resolveAlias(tree, t.$value, seen + 1);
}

const SPACES = ['srgb', 'srgb-linear', 'hsl', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'display-p3', 'a98-rgb', 'prophoto-rgb', 'rec2020', 'xyz-d65', 'xyz-d50'];
const WEIGHTS = ['thin', 'hairline', 'extra-light', 'ultra-light', 'light', 'normal', 'regular', 'book', 'medium', 'semi-bold', 'demi-bold', 'bold', 'extra-bold', 'ultra-bold', 'black', 'heavy', 'extra-black', 'ultra-black'];
const STROKES = ['solid', 'dashed', 'dotted', 'double', 'groove', 'ridge', 'outset', 'inset'];

// Check one resolved tree. Returns what it found; problems go to the callback.
export function checkTree(tree, problem, { collectPieces = false } = {}) {
  const usedTypes = new Set(), features = new Set(), pieces = new Map();
  let tokens = 0;
  const groupType = path => { let node = tree, t; for (const p of path.split('.').slice(0, -1)) { if (node?.$type) t = node.$type; node = node?.[p]; } return node?.$type ?? t; };
  const typeOf = (path, seen = new Set()) => {
    let node = tree, inherited;
    for (const p of path.split('.')) { if (node?.$type) inherited = node.$type; node = node?.[p]; }
    if (!isToken(node)) return undefined;
    if (node.$type) return node.$type;
    if (alias(node.$value) && !seen.has(path)) { seen.add(path); return typeOf(node.$value.slice(1, -1), seen); }
    return inherited;
  };
  const sub = (where, v, type, check) => {
    if (alias(v)) {
      const ref = v.slice(1, -1), target = get(tree, ref);
      if (!isToken(target)) return problem(where, `${v} ${isObj(target) ? "is a group; reference a token, or the group's .$root" : 'does not exist'}`);
      const t = typeOf(ref); if (t !== type) problem(where, `${v} is ${t}, expected ${type}`);
      return;
    }
    check(where, resolvePointers(v, tree, where, problem));
  };
  const num = (w, v, label) => { if (typeof v !== 'number') problem(w, `${label} must be a number`); };
  const checks = {
    color: (w, v) => {
      if (!isObj(v) || !SPACES.includes(v.colorSpace)) return problem(w, 'color needs a supported colorSpace');
      if (!Array.isArray(v.components) || v.components.length !== 3 || !v.components.every(c => typeof c === 'number' || c === 'none')) problem(w, 'color needs three components');
      if (v.alpha !== undefined && !(v.alpha >= 0 && v.alpha <= 1)) problem(w, 'alpha must be 0–1');
      if (v.hex !== undefined && !/^#[0-9a-f]{6}$/i.test(v.hex)) problem(w, 'hex must be #rrggbb');
    },
    dimension: (w, v) => { if (!isObj(v) || typeof v.value !== 'number' || !['px', 'rem'].includes(v.unit)) problem(w, 'dimension needs a number and px or rem'); },
    fontFamily: (w, v) => { if (!(typeof v === 'string' || (Array.isArray(v) && v.length && v.every(s => typeof s === 'string')))) problem(w, 'fontFamily is a string or a list of strings'); },
    fontWeight: (w, v) => { if (!((typeof v === 'number' && v >= 1 && v <= 1000) || WEIGHTS.includes(v))) problem(w, 'fontWeight is 1–1000 or a named weight'); },
    duration: (w, v) => { if (!isObj(v) || typeof v.value !== 'number' || !['ms', 's'].includes(v.unit)) problem(w, 'duration needs a number and ms or s'); },
    cubicBezier: (w, v) => { if (!Array.isArray(v) || v.length !== 4 || !v.every(n => typeof n === 'number') || v[0] < 0 || v[0] > 1 || v[2] < 0 || v[2] > 1) problem(w, 'cubicBezier is four numbers with x in 0–1'); },
    number: (w, v) => num(w, v, 'value'),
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
      // Kit extensions to the composite.
      if (v.fontStyle !== undefined) { features.add('typography.fontStyle'); sub(`${w}.fontStyle`, v.fontStyle, 'fontStyle', checks.fontStyle); }
      if (v.fontFeatures !== undefined) { features.add('typography.fontFeatures'); sub(`${w}.fontFeatures`, v.fontFeatures, 'string', checks.string); }
    },
    // Kit extension types, from the format's list of likely future types (8.8).
    fontStyle: (w, v) => { if (!['normal', 'italic', 'oblique'].includes(v)) problem(w, 'fontStyle is normal, italic or oblique'); },
    file: (w, v) => { if (typeof v !== 'string' || !v.trim()) problem(w, 'file is a relative path or URL'); },
    string: (w, v) => { if (typeof v !== 'string') problem(w, 'string expected'); },
  };
  const checkMeta = (m, where) => {
    if (m.tier && !TIERS.includes(m.tier)) problem(where, `unknown tier ${m.tier}`);
    for (const s of m.scenarios ?? []) if (!SCENARIOS.includes(s)) problem(where, `unknown scenario ${s}`);
    for (const f of m.fedBy ?? []) if (!TRANSFORMS.includes(f.as)) problem(where, `unknown transform ${f.as} for ${f.field}`);
  };
  const checkToken = (t, path) => {
    tokens++;
    if (t.$deprecated !== undefined) { features.add('$deprecated'); if (!(typeof t.$deprecated === 'boolean' || typeof t.$deprecated === 'string')) problem(path, '$deprecated is true, false or a reason'); }
    if (t.$extensions) { features.add('$extensions'); if (t.$extensions[NS]) checkMeta(t.$extensions[NS], path); }
    if (t.$description !== undefined) features.add('$description');
    if (alias(t.$value)) {
      const ref = t.$value.slice(1, -1), target = get(tree, ref);
      if (!isToken(target)) return problem(path, `${t.$value} ${isObj(target) ? "is a group; reference a token, or the group's .$root" : 'does not exist'}`);
      const own = t.$type ?? groupType(path), resolved = typeOf(ref);
      if (own && resolved && own !== resolved) return problem(path, `${t.$value} is ${resolved}, but this token is ${own}`);
    }
    if (JSON.stringify(t.$value).includes('"$ref"')) features.add('$ref (JSON Pointer)');
    const type = typeOf(path);
    if (!type) return problem(path, 'type cannot be determined');
    if (!checks[type]) return problem(path, `unknown type ${type}`);
    usedTypes.add(type);
    sub(path, t.$value, type, checks[type]);
  };
  const walk = (node, path) => {
    const keys = Object.keys(node).filter(k => !k.startsWith('$'));
    if (!keys.length && !isToken(node) && path) features.add('empty groups');
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$')) {
        if (k === '$root' && isToken(v)) { features.add('$root'); checkToken(v, `${path}.$root`); continue; }
        if (!['$extends', '$deprecated', '$description', '$extensions', '$type'].includes(k)) { problem(path || '(root)', `unknown property ${k}`); continue; }
        features.add(k);
        if (k === '$extensions' && v[NS]) { checkMeta(v[NS], path); if (collectPieces && v[NS].piece) pieces.set(path, v[NS]); }
        if (k === '$deprecated' && !(typeof v === 'boolean' || typeof v === 'string')) problem(path, '$deprecated is true, false or a reason');
        continue;
      }
      const p = path ? `${path}.${k}` : k;
      if (/[{}.]/.test(k)) { problem(p, 'names may not contain { } or .'); continue; }
      if (isToken(v)) checkToken(v, p); else if (isObj(v)) walk(v, p); else problem(p, 'is neither a token nor a group');
    }
  };
  walk(tree, '');
  return { usedTypes, features, pieces, tokens };
}

// ---------- colour and contrast ----------
export function linearRgb(c) {
  if (!isObj(c)) return null;
  const comp = (c.components ?? []).map(x => (x === 'none' ? 0 : x));
  if (c.colorSpace === 'srgb') return comp.map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  if (c.colorSpace === 'oklch') return oklchToLinear(comp).map(x => Math.min(1, Math.max(0, x)));
  if (c.hex) return hexToSrgb(c.hex).map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return null;
}
export function oklchToLinear([L, C, H]) {
  const h = H * Math.PI / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
}
export const hexToSrgb = hex => { const h = hex.replace('#', ''); const f = h.length === 3 ? h.split('').map(x => x + x).join('') : h; return [0, 2, 4].map(i => parseInt(f.slice(i, i + 2), 16) / 255); };
export function srgbToOklch(rgb) {
  const lin = rgb.map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  const l = Math.cbrt(0.4122214708 * lin[0] + 0.5363325363 * lin[1] + 0.0514459929 * lin[2]);
  const m = Math.cbrt(0.2119034982 * lin[0] + 0.6806995451 * lin[1] + 0.1073969566 * lin[2]);
  const s = Math.cbrt(0.0883024619 * lin[0] + 0.2817188376 * lin[1] + 0.6299787005 * lin[2]);
  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  const b = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
  return [L, Math.hypot(a, b), ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360];
}
export const luminance = c => { const l = linearRgb(c); return l ? 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2] : null; };
export const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const SURFACES = ['page', 'surface', 'surfaceRaised', 'surfaceSunken'];
export const PAIRS = [
  ...['text', 'textMuted', 'link', 'error', 'warning', 'success', 'info'].flatMap(f => SURFACES.map(s => [f, s, 4.5])),
  ...['focus', 'border'].flatMap(f => SURFACES.map(s => [f, s, 3])),
  ['onAction', 'action', 4.5], ['onAccent', 'accent', 4.5], ['onSelection', 'selection', 4.5],
];
export function checkContrast(tree, label, problem) {
  const value = path => { const t = get(tree, path); return isToken(t) ? resolvePointers(resolveAlias(tree, t.$value).value, tree, path, () => {}) : undefined; };
  let worst = null;
  for (const [f, s, min] of PAIRS) {
    const a = value(`color.${f}`), b = value(`color.${s}`);
    if (!a || !b) continue;
    const r = contrast(a, b);
    if (r < min) problem(label, `color.${f} on color.${s} is ${r.toFixed(2)}:1, needs ${min}:1`);
    if (!worst || r / min < worst.r / worst.min) worst = { f, s, r, min };
  }
  return worst;
}
