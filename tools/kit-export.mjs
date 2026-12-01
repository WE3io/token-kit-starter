// Export a kit to other platforms: our engine resolves it, Style Dictionary translates it.
//
//   npm run kit:export                                        kit/ → kit/platforms/, for ios, android, js
//   npm run kit:export -- kit/kit.resolver.json --platforms ios,android,compose,flutter,js,scss --out dir
//
// For the default combination and for each other modifier context (theme, brand, density,
// motion), it writes:
//   resolved/<context>.tokens.json   fully resolved DTCG with standard types only, for any tool
//   <platform>/<context>/…           Style Dictionary's output for that platform
// Android's dark theme goes to values-night, so the system picks it up. The web keeps kit.css
// (npm run kit:css): it carries the themes, attributes and media queries a stylesheet needs.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import StyleDictionary from 'style-dictionary';
import { NS, SPEC_TYPES, isObj, isToken, alias, get, loadResolver, applyExtends, resolvePointers, resolveAlias, linearRgb } from './kit-lib.mjs';

const args = process.argv.slice(2);
const opt = name => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const suppliedResolver = args.find((a, i) => !a.startsWith('--') && !['--platforms', '--out'].includes(args[i - 1]));
const projectResolver = 'kit/kit.resolver.json';
const resolverPath = suppliedResolver ?? (existsSync(projectResolver) ? projectResolver : 'docs/kit/kit.resolver.json');
const outDir = opt('--out') ?? join(dirname(suppliedResolver ?? projectResolver), 'platforms');
const platforms = (opt('--platforms') ?? 'ios,android,js').split(',').filter(Boolean);

const PLATFORMS = {
  ios: ctx => ({ transformGroup: 'ios-swift', files: [{ destination: 'BrandTokens.swift', format: 'ios-swift/class.swift', options: { className: `BrandTokens${pascal(ctx)}` } }] }),
  android: () => ({ transformGroup: 'android', files: [{ destination: 'tokens.xml', format: 'android/resources' }] }),
  compose: ctx => ({ transformGroup: 'compose', files: [{ destination: 'BrandTokens.kt', format: 'compose/object', options: { className: `BrandTokens${pascal(ctx)}`, packageName: 'brand.tokens' } }] }),
  flutter: ctx => ({ transformGroup: 'flutter', files: [{ destination: 'brand_tokens.dart', format: 'flutter/class.dart', options: { className: `BrandTokens${pascal(ctx)}` } }] }),
  js: () => ({ transformGroup: 'js', files: [{ destination: 'tokens.js', format: 'javascript/es6' }, { destination: 'tokens.d.ts', format: 'typescript/es6-declarations' }] }),
  scss: () => ({ transformGroup: 'scss', files: [{ destination: '_tokens.scss', format: 'scss/variables' }] }),
};
const unknown = platforms.filter(p => !PLATFORMS[p]);
if (unknown.length) { console.error(`Unknown platform: ${unknown.join(', ')}. Choose from ${Object.keys(PLATFORMS).join(', ')}.`); process.exit(1); }
const pascal = s => (s === 'default' ? '' : s.split(/[-_ ]/).map(w => w[0].toUpperCase() + w.slice(1)).join(''));

const problems = [];
const kit = loadResolver(resolverPath, (w, m) => problems.push(`${w}: ${m}`));
const contexts = [['default', {}]];
for (const [mod, m] of Object.entries(kit.modifiers)) for (const ctx of Object.keys(m.contexts)) if (ctx !== kit.defaults[mod]) contexts.push([`${mod}-${ctx}`, { [mod]: ctx }]);

// Resolve every alias and pointer, keep only the format's own types, and name $root "root".
const typeOf = (tree, path) => {
  let node = tree, inherited;
  for (const p of path.split('.')) { if (node?.$type) inherited = node.$type; node = node?.[p]; }
  if (!isToken(node)) return undefined;
  return node.$type ?? (alias(node.$value) ? typeOf(tree, node.$value.slice(1, -1)) : inherited);
};
const deep = (tree, v, where) => {
  if (alias(v)) return deep(tree, resolveAlias(tree, v).value, where);
  v = resolvePointers(v, tree, where, (w, m) => problems.push(`${w}: ${m}`));
  if (Array.isArray(v)) return v.map(x => deep(tree, x, where));
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(tree, x, where)]));
  return v;
};
const skipped = new Set();
function resolved(choice) {
  const tree = applyExtends(kit.build({ ...kit.defaults, ...choice }), (w, m) => problems.push(`${w}: ${m}`));
  const out = {};
  const walk = (node, path) => {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$') && k !== '$root') continue;
      const p = path ? `${path}.${k}` : k;
      if (p === 'book') continue; // book-only pieces have no values
      if (isToken(v)) {
        const type = typeOf(tree, p);
        if (!SPEC_TYPES.includes(type)) { skipped.add(`${type} (${p.split('.')[0]})`); continue; }
        let value = deep(tree, v.$value, p);
        if (type === 'typography' && isObj(value)) { const { fontStyle, fontFeatures, ...standard } = value; value = standard; }
        const name = p.replace(/\.\$root$/, '.root').split('.');
        let at = out; for (const part of name.slice(0, -1)) at = at[part] ??= {};
        at[name.at(-1)] = { $type: type, $value: value, ...(v.$description ? { $description: v.$description } : {}) };
      } else if (isObj(v)) walk(v, p);
    }
  };
  walk(tree, '');
  return out;
}

// Style Dictionary reads plain values most reliably: hex colours and unit strings. Native platforms
// (Swift, Kotlin, Dart, Android) also need durations as milliseconds, easing as four numbers,
// composites as separate tokens, and, for code, strings as quoted literals.
const NATIVE = ['ios', 'compose', 'flutter', 'android'], CODE = ['ios', 'compose', 'flutter'];
const hex = c => {
  const lin = linearRgb(c); if (!lin) return '#000000';
  const g = x => Math.round(Math.min(1, Math.max(0, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055)) * 255).toString(16).padStart(2, '0');
  const a = c.alpha !== undefined && c.alpha < 1 ? Math.round(c.alpha * 255).toString(16).padStart(2, '0') : '';
  return '#' + lin.map(g).join('') + a;
};
function forPlatform(node, platform) {
  const native = NATIVE.includes(platform), quote = CODE.includes(platform);
  const num = v => ({ $type: 'number', $value: v });
  const tok = (type, v) => {
    switch (type) {
      case 'color': return { $type: 'color', $value: hex(v) };
      case 'dimension': return { $type: 'dimension', $value: `${v.value}${v.unit}` };
      case 'duration': return native ? num(v.unit === 's' ? v.value * 1000 : v.value) : { $type: 'duration', $value: `${v.value}${v.unit}` };
      case 'cubicBezier': return native ? Object.fromEntries(['x1', 'y1', 'x2', 'y2'].map((k, i) => [k, num(v[i])])) : { $type: 'cubicBezier', $value: v };
      case 'number': case 'fontWeight': return num(v);
      case 'fontFamily': { const name = Array.isArray(v) ? v[0] : v; return { $type: 'fontFamily', $value: quote ? JSON.stringify(name) : name }; } // apps name one font
      case 'strokeStyle': return native ? undefined : { $type: 'strokeStyle', $value: typeof v === 'string' ? v : 'dashed' };
      case 'border': return { color: tok('color', v.color), width: tok('dimension', v.width), ...(native ? {} : { style: tok('strokeStyle', v.style) }) };
      case 'shadow': { const s = Array.isArray(v) ? v[0] : v; return { color: tok('color', s.color), offsetX: tok('dimension', s.offsetX), offsetY: tok('dimension', s.offsetY), blur: tok('dimension', s.blur), spread: tok('dimension', s.spread) }; } // platforms take one shadow
      case 'transition': return { duration: tok('duration', v.duration), delay: tok('duration', v.delay), timing: tok('cubicBezier', v.timingFunction) };
      case 'typography': return { fontFamily: tok('fontFamily', v.fontFamily), fontSize: tok('dimension', v.fontSize), fontWeight: num(v.fontWeight), letterSpacing: tok('dimension', v.letterSpacing), lineHeight: num(v.lineHeight) };
      default: return undefined; // gradients have no platform format
    }
  };
  const walk = n => Object.fromEntries(Object.entries(n).map(([k, v]) => [k, isToken(v) ? tok(v.$type, v.$value) : walk(v)]).filter(([, v]) => v !== undefined && !(isObj(v) && !Object.keys(v).length)));
  return walk(node);
}
// Android: text sizes in sp, so they follow the reader's font size; other sizes stay in dp.
// Decimal numbers can't be <integer> resources, so they become float items.
const androidText = xml => xml
  .replace(/(<dimen name="(?:font_size_[^"]*|[^"]*_font_size|web_[^"]*)">[-\d.]+)dp</g, '$1sp<')
  .replace(/<integer name="([^"]+)">(-?\d*\.\d+)<\/integer>/g, '<item name="$1" format="float" type="dimen">$2</item>');

const written = [];
for (const [name, choice] of contexts) {
  const tokens = resolved(choice);
  const file = join(outDir, 'resolved', `${name}.tokens.json`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(tokens, null, 2) + '\n');
  written.push(file);
  for (const platform of platforms) {
    const folder = platform === 'android' ? (name === 'default' ? 'values' : name === 'theme-dark' ? 'values-night' : name) : name;
    const config = PLATFORMS[platform](name);
    const sd = new StyleDictionary({ tokens: forPlatform(tokens, platform), log: { verbosity: 'silent', warnings: 'disabled' }, platforms: { [platform]: { ...config, buildPath: join(outDir, platform, folder) + '/' } } });
    await sd.buildAllPlatforms();
    if (platform === 'android') { const f = join(outDir, platform, folder, 'tokens.xml'); writeFileSync(f, androidText(readFileSync(f, 'utf8'))); }
    for (const f of config.files) written.push(join(outDir, platform, folder, f.destination));
  }
}
console.log(`${outDir}: ${contexts.length} contexts (${contexts.map(c => c[0]).join(', ')}) × ${platforms.join(', ')}, plus resolved DTCG for each. ${written.length} files.`);
if (skipped.size) console.log(`Left out because no platform format exists for them: ${[...skipped].sort().join(', ')}. The web keeps them in kit.css.`);
if (problems.length) { console.log(`${problems.length} problems:\n  ${[...new Set(problems)].slice(0, 15).join('\n  ')}`); process.exitCode = 1; }
