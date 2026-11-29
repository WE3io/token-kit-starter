// Check icons against a written style before they join the set (ICONS.md).
//
//   npm run icons -- icons/                       every .svg in the folder, against icons/style.json
//   npm run icons -- icons/ --style other.json    another style file
//   npm run icons -- icons/ --sheet               also write a contact sheet to review/
//
// Each SVG is checked for: the style's viewBox and stroke attributes, only the allowed
// elements, no transforms, filters, inline styles or typed colours, every shape on the
// "line" or "tone" layer, every point inside the padding, stroke widths and decimals.
// The contact sheet shows each icon at 16, 24 and 48 px in one colour, duotone and blend,
// in light and dark, for a person to judge by eye.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { basename, join, relative, resolve } from 'node:path';

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf('--' + name);
  return i === -1 ? fallback : args.splice(i, 2)[1];
};
const wantSheet = args.includes('--sheet') && args.splice(args.indexOf('--sheet'), 1);
const folder = args[0] ?? 'icons';
const style = JSON.parse(await readFile(option('style', join(folder, 'style.json')), 'utf8'));
const canvas = style.canvas ?? 24;
const padding = style.padding ?? 0;
const drawing = new Set(style.elements ?? ['path', 'line', 'polyline', 'polygon', 'circle', 'ellipse', 'rect']);
const structural = new Set(['svg', 'g', 'title', 'desc']);
const plainPaint = /^(?:none|currentColor)$/;

function tags(svg) {
  const list = [];
  for (const m of svg.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g)) {
    const attrs = Object.fromEntries([...m[3].matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)].map(a => [a[1], a[2]]));
    list.push({ close: !!m[1], name: m[2], attrs, selfClosing: !!m[4] || m[3].trim().endsWith('/') });
  }
  return list;
}

// Every point a path visits, including control points, in absolute coordinates.
function pathPoints(d) {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? [];
  const sizes = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };
  const points = [];
  let x = 0, y = 0, startX = 0, startY = 0, command = null, i = 0;
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) command = tokens[i++];
    const lower = command.toLowerCase();
    const relativeMove = command === lower;
    if (lower === 'z') { x = startX; y = startY; continue; }
    const n = tokens.slice(i, i + sizes[lower]).map(Number);
    i += sizes[lower];
    const ox = relativeMove ? x : 0, oy = relativeMove ? y : 0;
    if (lower === 'h') x = ox + n[0];
    else if (lower === 'v') y = oy + n[0];
    else if (lower === 'a') { x = ox + n[5]; y = oy + n[6]; }
    else {
      for (let k = 0; k < n.length - 2; k += 2) points.push([ox + n[k], oy + n[k + 1]]);
      x = ox + n[n.length - 2]; y = oy + n[n.length - 1];
    }
    points.push([x, y]);
    if (lower === 'm') { startX = x; startY = y; command = relativeMove ? 'l' : 'L'; }
  }
  return points;
}

function shapePoints(name, a) {
  const num = key => Number(a[key] ?? 0);
  switch (name) {
    case 'path': return pathPoints(a.d ?? '');
    case 'line': return [[num('x1'), num('y1')], [num('x2'), num('y2')]];
    case 'circle': return [[num('cx') - num('r'), num('cy') - num('r')], [num('cx') + num('r'), num('cy') + num('r')]];
    case 'ellipse': return [[num('cx') - num('rx'), num('cy') - num('ry')], [num('cx') + num('rx'), num('cy') + num('ry')]];
    case 'rect': return [[num('x'), num('y')], [num('x') + num('width'), num('y') + num('height')]];
    case 'polyline': case 'polygon': {
      const n = (a.points ?? '').trim().split(/[\s,]+/).map(Number);
      return n.flatMap((v, i) => (i % 2 ? [] : [[v, n[i + 1]]]));
    }
    default: return [];
  }
}

function check(svg) {
  const problems = [];
  const stack = [];
  const list = tags(svg);
  const root = list.find(t => t.name === 'svg' && !t.close);
  if (!root) return ['no <svg> root'];
  if (style.viewBox && root.attrs.viewBox !== style.viewBox) problems.push(`viewBox is "${root.attrs.viewBox}", the style says "${style.viewBox}"`);
  const stroke = style.stroke ?? {};
  for (const [attr, want] of [['stroke-width', stroke.width], ['stroke-linecap', stroke.linecap], ['stroke-linejoin', stroke.linejoin], ['stroke', stroke.color]]) {
    if (want !== undefined && root.attrs[attr] !== undefined && String(root.attrs[attr]) !== String(want)) problems.push(`root ${attr}="${root.attrs[attr]}", the style says "${want}"`);
  }
  for (const tag of list) {
    if (tag.close) { stack.pop(); continue; }
    const { name, attrs } = tag;
    if (!drawing.has(name) && !structural.has(name)) problems.push(`<${name}> isn't an allowed element`);
    for (const attr of ['transform', 'filter', 'style']) if (attrs[attr] !== undefined) problems.push(`<${name}> has ${attr}`);
    for (const attr of ['fill', 'stroke']) if (attrs[attr] !== undefined && !plainPaint.test(attrs[attr])) problems.push(`<${name}> types a colour: ${attr}="${attrs[attr]}"`);
    if (attrs['stroke-width'] !== undefined && stroke.width !== undefined && Number(attrs['stroke-width']) !== Number(stroke.width)) problems.push(`<${name}> stroke-width="${attrs['stroke-width']}"`);
    const decimals = Object.values(attrs).join(' ').match(/\d+\.(\d+)/g) ?? [];
    if (style.decimals !== undefined && decimals.some(v => v.split('.')[1].length > style.decimals)) problems.push(`<${name}> has numbers with more than ${style.decimals} decimals`);
    const layer = [attrs.class, ...stack].join(' ');
    if (drawing.has(name)) {
      if (!/\b(?:line|tone)\b/.test(layer)) problems.push(`<${name}> isn't on the line or tone layer`);
      const outside = shapePoints(name, attrs).filter(([x, y]) => x < padding - 1e-6 || y < padding - 1e-6 || x > canvas - padding + 1e-6 || y > canvas - padding + 1e-6);
      if (outside.length) problems.push(`<${name}> reaches outside the ${padding}-unit padding at ${outside.slice(0, 2).map(p => p.join(',')).join(' ')}`);
    }
    if (!tag.selfClosing) stack.push(attrs.class ?? '');
  }
  return [...new Set(problems)];
}

const files = (await readdir(folder)).filter(f => f.endsWith('.svg')).sort();
let failures = 0;
const icons = [];
for (const file of files) {
  const svg = await readFile(join(folder, file), 'utf8');
  const problems = check(svg);
  if (problems.length) failures++;
  console.log(`${problems.length ? 'FAIL' : 'ok  '}  ${file}${problems.map(p => '\n        ' + p).join('')}`);
  icons.push({ id: basename(file, '.svg'), svg });
}
console.log(`${files.length} icons checked, ${failures} with problems.`);
if (failures) process.exitCode = 1;

if (wantSheet) {
  const out = resolve('review');
  await mkdir(out, { recursive: true });
  const path = join(out, `icons-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.html`);
  const symbols = icons.map(({ id, svg }) => svg
    .replace(/<svg\b[^>]*?viewBox="([^"]*)"[^>]*>/, `<symbol id="${id}" viewBox="$1">`).replace(/<\/svg>\s*$/, '</symbol>')).join('\n');
  const row = mode => [16, 24, 48].map(size => icons.map(({ id }) =>
    `<svg class="icon ${mode}" style="--icon-size:${size}px" role="img" aria-label="${id}"><use href="#${id}"/></svg>`).join('')).join('<br>');
  // A gradient takes its colours from where it's defined, so each theme's panel defines its own.
  const panel = theme => `<section data-theme="${theme}"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="blend-${theme}" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
<stop offset="0" style="stop-color: var(--color-action)"/><stop offset="1" style="stop-color: var(--color-info)"/></linearGradient></defs></svg><h2>${theme}</h2>${['', 'is-duotone', 'is-blend'].map(mode =>
    `<h3>${mode.replace('is-', '') || 'one colour'}</h3><p>${row(mode)}</p>`).join('')}</section>`;
  await writeFile(path, `<!doctype html><meta charset="utf-8"><title>Icon contact sheet</title>
<link rel="stylesheet" href="${relative(out, resolve('example/tokens.css'))}">
<style>
body { margin: 0; font: 14px/1.4 system-ui, sans-serif; display: grid; grid-template-columns: 1fr 1fr; }
section { padding: 16px; background: var(--color-page); color: var(--color-text); }
.icon { width: var(--icon-size); height: var(--icon-size); margin: 4px; fill: none; stroke-width: ${style.stroke?.width ?? 2};
  stroke-linecap: ${style.stroke?.linecap ?? 'round'}; stroke-linejoin: ${style.stroke?.linejoin ?? 'round'}; }
.line { stroke: var(--icon-stroke, currentColor); }
.tone { fill: var(--color-action); opacity: var(--icon-tone-opacity, 0); stroke: none; }
.is-duotone { --icon-tone-opacity: .3; }
.is-blend { --icon-stroke: url(#blend-light); --icon-tone-opacity: .2; }
[data-theme="dark"] .is-blend { --icon-stroke: url(#blend-dark); }
</style>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
${symbols}</defs></svg>
${panel('light')}${panel('dark')}`);
  console.log(`Contact sheet: ${path}`);
}
