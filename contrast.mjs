import { readFile } from 'node:fs/promises';

// Colours a visitor reads together, and the contrast each pair needs (WCAG 2.2).
// Text and links need 4.5:1 (1.4.3). A focus ring needs 3:1 against the page (1.4.11).
// Add a pair whenever a new role is read on, or drawn over, another.
const pairs = [
  ['color.text', 'color.page', 4.5],
  ['color.link', 'color.page', 4.5],
  ['color.onAction', 'color.action', 4.5],
  ['color.focus', 'color.page', 3]
];

const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));

function resolve(sources, path, seen = []) {
  if (seen.includes(path)) throw new Error('Alias loop: ' + [...seen, path].join(' → '));
  const node = sources.map(tree => path.split('.').reduce((n, key) => n?.[key], tree)).findLast(Boolean);
  if (node?.$value === undefined) throw new Error('No token at ' + path);
  const alias = typeof node.$value === 'string' && node.$value.match(/^\{(.+)\}$/);
  return alias ? resolve(sources, alias[1], [...seen, path]) : node.$value;
}

function luminance({ colorSpace, components }) {
  if (colorSpace !== 'srgb') throw new Error('This check reads sRGB colours only, not ' + colorSpace);
  const [r, g, b] = components.map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const foundations = await read('tokens/foundations.tokens.json');
for (const theme of ['light', 'dark']) {
  const sources = [foundations, await read(`tokens/${theme}.tokens.json`)];
  for (const [fg, bg, min] of pairs) {
    const value = ratio(resolve(sources, fg), resolve(sources, bg));
    const pass = value >= min;
    if (!pass) process.exitCode = 1;
    console.log(`${pass ? 'pass' : 'FAIL'}  ${theme}: ${fg} on ${bg} ${value.toFixed(2)}:1 (needs ${min}:1)`);
  }
}
