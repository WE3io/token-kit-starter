import { readFile } from 'node:fs/promises';

// Colours a visitor reads together, and the contrast each pair needs (WCAG 2.2).
// Text, links and status messages need 4.5:1 (1.4.3) on every surface they sit on.
// Focus rings and the borders that identify a control need 3:1 (1.4.11).
// Add a pair whenever a new role is read on, or drawn over, another.
const surfaces = ['color.page', 'color.surface', 'color.surfaceRaised', 'color.surfaceSunken'];
const on = (roles, min) => roles.flatMap(fg => surfaces.map(bg => [fg, bg, min]));
const pairs = [
  ...on(['color.text', 'color.textMuted', 'color.link', 'color.error', 'color.warning', 'color.success', 'color.info'], 4.5),
  ...on(['color.focus', 'color.border'], 3),
  ['color.onAction', 'color.action', 4.5]
];

const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));

function resolve(sources, path, seen = []) {
  if (seen.includes(path)) throw new Error('Alias loop: ' + [...seen, path].join(' → '));
  const node = sources.map(tree => path.split('.').reduce((n, key) => n?.[key], tree)).findLast(Boolean);
  if (node?.$value === undefined) throw new Error('No token at ' + path);
  const alias = typeof node.$value === 'string' && node.$value.match(/^\{(.+)\}$/);
  return alias ? resolve(sources, alias[1], [...seen, path]) : node.$value;
}

// Linear sRGB from a DTCG colour (Color Module 2025.10). Reads srgb and oklch components,
// treats the "none" keyword as 0, and falls back to the optional hex for other spaces.
function linearRgb({ colorSpace, components, hex }) {
  const c = components?.map(v => (v === 'none' ? 0 : v));
  const decode = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  if (colorSpace === 'srgb') return c.map(decode);
  if (colorSpace === 'oklch') {
    const [L, C, H] = c;
    const a = C * Math.cos((H * Math.PI) / 180);
    const b = C * Math.sin((H * Math.PI) / 180);
    const [l, m, s] = [
      L + 0.3963377774 * a + 0.2158037573 * b,
      L - 0.1055613458 * a - 0.0638541728 * b,
      L - 0.0894841775 * a - 1.2914855480 * b
    ].map(v => v ** 3);
    return [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    ].map(v => Math.min(1, Math.max(0, v)));
  }
  if (hex) return [1, 3, 5].map(i => decode(parseInt(hex.slice(i, i + 2), 16) / 255));
  throw new Error(`This check reads srgb and oklch colours, or any colour with a hex fallback, not ${colorSpace}`);
}

function luminance(colour) {
  const [r, g, b] = linearRgb(colour);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const foundations = await read('tokens/foundations.tokens.json');
for (const theme of ['light', 'dark']) {
  const sources = [foundations, await read(`tokens/${theme}.tokens.json`)];
  let lowest;
  for (const [fg, bg, min] of pairs) {
    const value = ratio(resolve(sources, fg), resolve(sources, bg));
    const line = `${theme}: ${fg} on ${bg} ${value.toFixed(2)}:1 (needs ${min}:1)`;
    if (value < min) {
      process.exitCode = 1;
      console.log('FAIL  ' + line);
    }
    if (!lowest || value / min < lowest.margin) lowest = { margin: value / min, line };
  }
  console.log(`${theme}: ${pairs.length} pairs checked. Closest to its minimum: ${lowest.line.slice(theme.length + 2)}`);
}
