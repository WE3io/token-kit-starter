// Write CSS custom properties from a kit's resolver.
//
//   npm run kit:css                                   kit/kit.resolver.json → kit/kit.css
//   npm run kit:css -- catalogue/catalogue.resolver.json --out some/file.css
//
// The default combination goes on :root. Aliases stay as var() references, so themes, brands
// and density compose. Every other modifier context becomes a data attribute holding only what
// changes: data-theme, data-density, data-motion, data-brand. Without an attribute, the reader's
// own settings choose: prefers-color-scheme, prefers-contrast and prefers-reduced-motion.
// Text styles also get a class each (.text-body), and fluid web type becomes clamp().
import { writeFileSync, mkdirSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadResolver, applyExtends, resolvePointers, resolveAlias, isObj, isToken, alias, get } from './kit-lib.mjs';

// When a page fixes the theme, the reader's contrast setting still picks its more-contrast version.
const FIXED = { theme: { lightMoreContrast: { query: '(prefers-contrast: more)', theme: 'light' }, darkMoreContrast: { query: '(prefers-contrast: more)', theme: 'dark' } } };
// Which reader settings stand in for a modifier context when no attribute is set.
const MEDIA = {
  theme: { dark: '(prefers-color-scheme: dark)', lightMoreContrast: '(prefers-contrast: more)', darkMoreContrast: '(prefers-color-scheme: dark) and (prefers-contrast: more)' },
  motion: { reduced: '(prefers-reduced-motion: reduce)' },
};
const GENERIC = ['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-serif', 'ui-sans-serif', 'ui-monospace', 'ui-rounded', 'math', 'emoji', 'fangsong'];
const WEIGHTS = { thin: 100, hairline: 100, 'extra-light': 200, 'ultra-light': 200, light: 300, normal: 400, regular: 400, book: 400, medium: 500, 'semi-bold': 600, 'demi-bold': 600, bold: 700, 'extra-bold': 800, 'ultra-bold': 800, black: 900, heavy: 900, 'extra-black': 950, 'ultra-black': 950 };

// A damped spring (stiffness, damping, mass) sampled into a CSS linear() curve, plus how long it takes to settle.
export function springCurve({ stiffness = 170, damping = 26, mass = 1 } = {}) {
  let x = 0, v = 0, t = 0; const dt = 1 / 1000, trace = [];
  while (t < 5) {
    const a = (-stiffness * (x - 1) - damping * v) / mass;
    v += a * dt; x += v * dt; t += dt; trace.push(x);
    if (Math.abs(x - 1) < 0.001 && Math.abs(v) < 0.001) break;
  }
  const samples = 32, points = Array.from({ length: samples + 1 }, (_, i) => (i === samples ? 1 : +trace[Math.round((i / samples) * (trace.length - 1))].toFixed(3)));
  points[0] = 0;
  return { curve: `linear(${points.join(', ')})`, duration: `${Math.round(t * 1000)}ms` };
}
const kebab = s => String(s).replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
export const cssVar = path => '--' + path.replace(/\.\$root$/, '').split('.').map(kebab).join('-');
const n = x => +Number(x).toFixed(4);

// Collect every token in a resolved tree as a CSS custom property (and, for text styles, a class).
export function declarations(tree, problems = []) {
    const out = new Map(), classes = new Map();
    const typeOf = path => {
      let node = tree, inherited;
      for (const p of path.split('.')) { if (node?.$type) inherited = node.$type; node = node?.[p]; }
      if (!isToken(node)) return undefined;
      if (node.$type) return node.$type;
      if (alias(node.$value)) return typeOf(node.$value.slice(1, -1));
      return inherited;
    };
    const ref = v => `var(${cssVar(v.slice(1, -1))})`;
    const value = (v, type, where) => {
      if (alias(v)) return ref(v);
      v = resolvePointers(v, tree, where, (w, m) => problems.push(`${w}: ${m}`));
      switch (type) {
        case 'color': {
          if (!isObj(v)) return null;
          const c = v.components.map(x => (x === 'none' ? 'none' : n(x)));
          const a = v.alpha !== undefined && v.alpha < 1 ? ` / ${n(v.alpha)}` : '';
          if (v.hex && !a) return v.hex; // the format's hex fallback: exact for colours inside sRGB, and readable by any script
          if (v.colorSpace === 'oklch') return `oklch(${c[0]} ${c[1]} ${c[2]}${a})`;
          if (v.colorSpace === 'srgb') return a ? `rgb(${c.map(x => (x === 'none' ? x : n(x * 255))).join(' ')}${a})` : v.hex ?? '#' + c.map(x => Math.round((x === 'none' ? 0 : x) * 255).toString(16).padStart(2, '0')).join('');
          return `color(${v.colorSpace} ${c.join(' ')}${a})`;
        }
        case 'dimension': case 'duration': return isObj(v) ? `${n(v.value)}${v.unit}` : null;
        case 'number': return String(v);
        case 'fontWeight': return String(WEIGHTS[v] ?? v);
        case 'fontFamily': return (Array.isArray(v) ? v : [v]).map(f => (GENERIC.includes(f) ? f : `"${f}"`)).join(', ');
        case 'cubicBezier': return `cubic-bezier(${v.map(n).join(', ')})`;
        case 'strokeStyle': return typeof v === 'string' ? v : 'dashed';
        case 'border': return [value(v.width, 'dimension', where), value(v.style, 'strokeStyle', where), value(v.color, 'color', where)].join(' ');
        case 'transition': return [value(v.duration, 'duration', where), value(v.timingFunction, 'cubicBezier', where), value(v.delay, 'duration', where)].join(' ');
        case 'shadow': return (Array.isArray(v) ? v : [v]).map(s => (alias(s) ? ref(s) : [s.inset ? 'inset' : '', ...['offsetX', 'offsetY', 'blur', 'spread'].map(k => value(s[k], 'dimension', where)), value(s.color, 'color', where)].filter(Boolean).join(' '))).join(', ');
        case 'gradient': {
          const ext = get(tree, where)?.$extensions?.['io.github.we3io.kit'] ?? {};
          const stops = v.map(s => (alias(s) ? ref(s) : `${value(s.color, 'color', where)} ${n((typeof s.position === 'number' ? s.position : 0) * 100)}%`));
          const space = `in ${ext.interpolation ?? 'oklab'}`;
          if (ext.kind === 'radial') return `radial-gradient(${ext.shape ?? 'circle'} ${space}, ${stops.join(', ')})`;
          if (ext.kind === 'conic') return `conic-gradient(from ${ext.angle ?? 0}deg ${space}, ${stops.join(', ')})`;
          return `linear-gradient(${ext.angle ?? 180}deg ${space}, ${stops.join(', ')})`;
        }
        case 'fontStyle': case 'string': return String(v);
        case 'file': return `url("${v}")`;
        default: return null;
      }
    };
    const walk = (node, path) => {
      for (const [k, v] of Object.entries(node)) {
        if (k.startsWith('$') && k !== '$root') continue;
        const p = path ? `${path}.${k}` : k;
        if (isToken(v)) {
          const type = typeOf(p), name = cssVar(p);
          if (type === 'typography') {
            const t = v.$value;
            if (alias(t)) {
              const target = cssVar(t.slice(1, -1));
              out.set(name, `var(${target})`);
              for (const part of ['letter-spacing', 'font-feature-settings']) out.set(`${name}-${part}`, `var(${target}-${part}, normal)`);
            } else {
              const part = (k2, ty) => (t[k2] === undefined ? null : value(t[k2], ty, p));
              out.set(name, [part('fontStyle', 'fontStyle'), part('fontWeight', 'fontWeight'), `${part('fontSize', 'dimension')}/${part('lineHeight', 'number')}`, part('fontFamily', 'fontFamily')].filter(Boolean).join(' '));
              out.set(`${name}-letter-spacing`, part('letterSpacing', 'dimension'));
              if (t.fontFeatures !== undefined) out.set(`${name}-font-feature-settings`, part('fontFeatures', 'string'));
              if (p.startsWith('text.')) classes.set(`.${name.slice(2)}`, [`font: var(${name})`, `letter-spacing: var(${name}-letter-spacing)`, ...(t.fontFeatures !== undefined ? [`font-feature-settings: var(${name}-font-feature-settings)`] : [])]);
            }
          } else {
            const css = value(v.$value, type, p);
            if (css !== null) out.set(name, css);
            const spring = v.$extensions?.['io.github.we3io.kit']?.spring;
            if (spring) { const s = springCurve(spring); out.set(`${name}-spring`, s.curve); out.set(`${name}-spring-duration`, s.duration); }
          }
        } else if (isObj(v)) walk(v, p);
      }
    };
    walk(tree, '');
    // Fluid web type: web.<style>.min and .max become one clamp() between breakpoint.sm and .xl.
    const rem = path => { const d = resolveAlias(tree, get(tree, path)?.$value).value; return isObj(d) ? (d.unit === 'px' ? d.value / 16 : d.value) : undefined; };
    const [from, to] = [rem('breakpoint.sm'), rem('breakpoint.xl')];
    for (const [k, g] of Object.entries(tree.web ?? {})) {
      if (!isObj(g) || !g.min || !g.max || !from || !to) continue;
      const [lo, hi] = [rem(`web.${k}.min`), rem(`web.${k}.max`)];
      const slope = (hi - lo) / (to - from), intercept = lo - slope * from;
      out.set(cssVar(`web.${k}`), `clamp(${n(lo)}rem, ${n(intercept)}rem + ${n(slope * 100)}vw, ${n(hi)}rem)`);
    }
    // The browser's own controls follow the theme: color.scheme becomes color-scheme.
    if (out.has('--color-scheme')) out.set('color-scheme', out.get('--color-scheme'));
    return { out, classes };
}

export const block = (selector, map, indent = '') => map.size ? `${indent}${selector} {\n${[...map].map(([k, v]) => `${indent}  ${k}: ${v};`).join('\n')}\n${indent}}` : '';
const diff = (base, next) => new Map([...next].filter(([k, v]) => base.get(k) !== v));

export function kitCss(resolverPath, { header } = {}) {
  const problems = [];
  const kit = loadResolver(resolverPath, (w, m) => problems.push(`${w}: ${m}`));
  const treeFor = choice => applyExtends(kit.build({ ...kit.defaults, ...choice }), (w, m) => problems.push(`${w}: ${m}`));
  const declarations_ = tree => declarations(tree, problems);

  const base = declarations_(treeFor({}));
  const parts = [block(':root', base.out)];
  for (const [mod, m] of Object.entries(kit.modifiers)) {
    for (const ctx of Object.keys(m.contexts)) {
      if (ctx === kit.defaults[mod]) continue;
      const changes = diff(base.out, declarations_(treeFor({ [mod]: ctx })).out);
      if (!changes.size) continue;
      const attr = `data-${kebab(mod)}`;
      parts.push(block(`[${attr}="${ctx}"]`, changes));
      const query = MEDIA[mod]?.[ctx];
      if (query) parts.push(`@media ${query} {\n${block(`:root:not([${attr}])`, changes, '  ')}\n}`);
      // A page that fixes its theme with data-theme still keeps the reader's contrast setting.
      const fixed = FIXED[mod]?.[ctx];
      if (fixed) parts.push(`@media ${fixed.query} {\n${block(`[${attr}="${fixed.theme}"]`, changes, '  ')}\n}`);
    }
  }
  // A text style whose name has a fluid web size (web.display) uses it in its class.
  for (const [sel, decl] of base.classes) { const fluid = `--web-${sel.slice(6)}`; if (base.out.has(fluid)) decl.push(`font-size: var(${fluid})`); }
  const classes = [...base.classes].map(([sel, decl]) => `${sel} { ${decl.join('; ')}; }`).join('\n');
  // Each font file in the kit (font.file.primary) loads the first family named in its slot (font.family.primary).
  const tree0 = treeFor({});
  const faces = Object.entries(tree0.font?.file ?? {}).filter(([k, v]) => !k.startsWith('$') && isToken(v)).map(([slot, v]) => {
    const family = resolveAlias(tree0, tree0.font?.family?.[slot]?.$value).value;
    const name = Array.isArray(family) ? family[0] : family;
    return name ? `@font-face { font-family: "${name}"; src: url("${v.$value}"); font-display: swap; }` : '';
  }).filter(Boolean).join('\n');
  header ??= `/* Generated from ${basename(resolverPath)} by npm run kit:css. Don't edit by hand.\n   Attributes on <html>: ${Object.entries(kit.modifiers).map(([k, m]) => `data-${kebab(k)}="${Object.keys(m.contexts).join(' | ')}"`).join(', ')}. */`;
  return { css: `${header}\n${faces ? faces + '\n' : ''}@layer kit {\n${[...parts.filter(Boolean), classes].join('\n\n')}\n}\n`, problems, count: base.out.size };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const resolverPath = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--out') ?? 'kit/kit.resolver.json';
  const out = args.includes('--out') ? args[args.indexOf('--out') + 1] : join(dirname(resolverPath), 'kit.css');
  const { css, problems, count } = kitCss(resolverPath);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, css);
  console.log(`${out}: ${count} custom properties on :root, plus the changes for each modifier context.`);
  if (problems.length) { console.log(`${problems.length} problems:\n  ${[...new Set(problems)].slice(0, 20).join('\n  ')}`); process.exitCode = 1; }
}
