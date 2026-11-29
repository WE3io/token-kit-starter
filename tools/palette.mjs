// Check a categorical chart palette by computation, not by eye.
//
//   npm run palette -- "#007e61,#c17429,#a65091" --surface "#ffffff"
//   npm run palette -- "#269b7f,#d28937,#c471ae" --surface "#2c3134" --pairs all
//
// For each colour: OKLCH lightness inside the mode's band, chroma high enough to read as a
// hue, and 3:1 contrast against the chart surface (WCAG 1.4.11).
// For each neighbouring pair (or every pair with --pairs all): the colour difference in
// OKLab ×100 under normal vision and under simulated protanopia, deuteranopia and
// tritanopia (Machado, Oliveira and Fernandes 2009, severity 1).
//
//   normal vision below 15         FAIL  readers with full colour vision can't tell them apart
//   protan or deutan below 6       FAIL
//   protan or deutan from 6 to 8   WARN  legal only with direct labels, gaps or texture
//   contrast below 3:1             WARN  needs visible labels or a table view
// Tritan results are shown for information. Run once per theme, against that theme's surface.
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf('--' + name);
  return i === -1 ? fallback : args.splice(i, 2)[1];
};
const surfaceHex = option('surface', '#ffffff');
const pairsMode = option('pairs', 'adjacent');
const colours = args.join(',').split(/[\s,]+/).filter(Boolean);
if (colours.length < 2) {
  console.error('Usage: npm run palette -- "#hex,#hex,…" [--surface "#hex"] [--mode light|dark] [--pairs adjacent|all]');
  process.exit(2);
}

const parse = hex => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? [...h].map(c => c + c).join('') : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error('Not a hex colour: ' + hex);
  return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16) / 255);
};
const toLinear = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const clamp01 = v => Math.min(1, Math.max(0, v));
const multiply = (m, v) => m.map(row => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);

function oklab([r, g, b]) {
  const [l, m, s] = multiply([
    [0.4122214708, 0.5363325363, 0.0514459929],
    [0.2119034982, 0.6806995451, 0.1073969566],
    [0.0883024619, 0.2817188376, 0.6299787005]
  ], [r, g, b]).map(Math.cbrt);
  return multiply([
    [0.2104542553, 0.7936177850, -0.0040720468],
    [1.9779984951, -2.4285922050, 0.4505937099],
    [0.0259040371, 0.7827717662, -0.8086757660]
  ], [l, m, s]);
}

// Machado, Oliveira and Fernandes (2009), severity 1.0, applied to linear RGB.
const simulations = {
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]]
};

const linear = hex => parse(hex).map(toLinear);
const lab = (hex, vision) => oklab(vision ? multiply(simulations[vision], linear(hex)).map(clamp01) : linear(hex));
const deltaE = (a, b, vision) => 100 * Math.hypot(...lab(a, vision).map((v, i) => v - lab(b, vision)[i]));
const luminance = hex => { const [r, g, b] = linear(hex); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const surfaceL = lab(surfaceHex)[0];
const mode = option('mode', surfaceL > 0.5 ? 'light' : 'dark');
const band = mode === 'light' ? [0.43, 0.78] : [0.48, 0.70];
let fail = false;

console.log(`Mode ${mode}, surface ${surfaceHex}. Lightness band ${band.join('–')}, chroma at least 0.10, contrast at least 3:1.\n`);
console.log('Colour     L     C      Contrast  ');
for (const hex of colours) {
  const [L, a, b] = lab(hex);
  const C = Math.hypot(a, b);
  const ratio = contrast(hex, surfaceHex);
  const notes = [
    L < band[0] || L > band[1] ? 'WARN lightness outside the band' : '',
    C < 0.10 ? 'WARN chroma below 0.10, reads as grey' : '',
    ratio < 3 ? 'WARN below 3:1, add labels or a table' : ''
  ].filter(Boolean);
  console.log(`${hex.padEnd(9)}  ${L.toFixed(3)} ${C.toFixed(3)}  ${ratio.toFixed(2).padStart(5)}:1  ${notes.join('; ') || 'ok'}`);
}

const pairs = pairsMode === 'all'
  ? colours.flatMap((a, i) => colours.slice(i + 1).map(b => [a, b]))
  : colours.slice(1).map((b, i) => [colours[i], b]);
console.log(`\n${pairsMode === 'all' ? 'Every pair' : 'Neighbouring pairs'} (ΔE in OKLab ×100)`);
console.log('Pair                  Normal  Protan  Deutan  Tritan');
let worst = { cvd: Infinity, normal: Infinity };
for (const [a, b] of pairs) {
  const d = Object.fromEntries(['normal', 'protan', 'deutan', 'tritan'].map(v => [v, deltaE(a, b, v === 'normal' ? null : v)]));
  const cvd = Math.min(d.protan, d.deutan);
  const verdict = d.normal < 15 ? 'FAIL normal vision below 15'
    : cvd < 6 ? 'FAIL colour-blind difference below 6'
    : cvd < 8 ? 'WARN 6–8: only with labels, gaps or texture' : 'ok';
  if (verdict.startsWith('FAIL')) fail = true;
  if (cvd < worst.cvd) worst.cvd = cvd, worst.cvdPair = `${a} ${b} (${d.protan < d.deutan ? 'protan' : 'deutan'})`;
  if (d.normal < worst.normal) worst.normal = d.normal;
  console.log(`${a} ${b}  ${['normal', 'protan', 'deutan', 'tritan'].map(v => d[v].toFixed(1).padStart(6)).join('  ')}  ${verdict}`);
}
console.log(`\nWorst colour-blind pair: ${worst.cvd.toFixed(1)}, ${worst.cvdPair}. Normal-vision floor: ${worst.normal.toFixed(1)}.`);
if (fail) process.exitCode = 1;
