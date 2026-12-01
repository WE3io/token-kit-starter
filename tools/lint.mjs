// Catch the ways a page drifts away from its kit.
//
//   npm run lint                     example/ and tokens/
//   npm run lint -- path/to/site     any folders or files: .css, .html, .tokens.json
//   npm run lint -- *.md             the CSS examples in the sheets, so they teach what lint enforces
//
// Errors fail the run. Warnings ask for a look.
//   raw-colour         a hex or colour function typed into a page's CSS instead of a role
//   palette-reference  a page or component reading the palette, skipping the role a theme changes.
//                      A role defined in a :root or [data-theme] block may point at the palette:
//                      that's what the generated stylesheet does.
//   font-literal       a font family typed by name instead of var(--font-…)
//   clamp-zoom         fluid type whose largest size is more than 2.5× its smallest, which can stop
//                      text reaching 200% when zoomed (WCAG 1.4.4)
//   component-alias    a component token pointing at a foundation instead of a role
//   raw-duration       a transition or animation time typed in instead of a duration token
//   reduced-motion     motion with no prefers-reduced-motion rule anywhere in the files checked
//   physical-direction left or right where a logical property (inline-start, inline-end) would flip
//                      for right-to-left scripts
// Generated stylesheets (first line mentions "Generated") are skipped. To keep a deliberate exception,
// such as a type specimen that must name its family, add /* lint-allow font-literal */ on that line.
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';

const targets = process.argv.slice(2).length ? process.argv.slice(2) : ['example', 'tokens'];
const skipDirs = new Set(['node_modules', '.git', 'review', 'local-preview']);
const findings = [];
const reportFinding = (level, file, line, rule, message) => findings.push({ level, file: relative('.', file), line, rule, message });

async function collect(path, files = []) {
  if ((await stat(path)).isDirectory()) {
    for (const entry of await readdir(path)) if (!skipDirs.has(entry)) await collect(join(path, entry), files);
  } else if (/\.(css|html?)$|\.tokens\.json$/.test(path) || (/\.md$/.test(path) && targets.includes(path))) files.push(path);
  return files;
}

// Keep line numbers while blanking out comments.
const blank = text => text.replace(/\S/g, ' ');
const stripComments = css => css.replace(/\/\*[\s\S]*?\*\//g, blank);
const lineAt = (text, index) => text.slice(0, index).split('\n').length;

// Pull CSS out of a sheet's ```css blocks, keeping line numbers.
const cssFromMarkdown = md => md.split('\n').reduce((acc, line) => {
  if (/^```css/.test(line.trim())) acc.inside = true;
  else if (/^```/.test(line.trim())) acc.inside = false;
  else if (acc.inside) { acc.out.push(line); return acc; }
  acc.out.push('');
  return acc;
}, { inside: false, out: [] }).out.join('\n');

// Pull CSS out of HTML: <style> blocks and style="" attributes, at their original offsets.
function cssFromHtml(html) {
  let css = blank(html);
  const keep = (start, end) => { css = css.slice(0, start) + html.slice(start, end) + css.slice(end); };
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) keep(m.index + m[0].indexOf(m[1]), m.index + m[0].indexOf(m[1]) + m[1].length);
  for (const m of html.matchAll(/\sstyle="([^"]*)"/gi)) {
    const start = m.index + m[0].indexOf(m[1]);
    css = css.slice(0, start - 1) + '{' + html.slice(start, start + m[1].length) + '}' + css.slice(start + m[1].length + 1);
  }
  return css;
}

const hex = /#[0-9a-f]{3,8}\b/i;
const namedInColourProps = /^(?:color|background(?:-color)?|border(?:-[a-z]+)*-color|border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?|outline(?:-color)?|fill|stroke|accent-color|caret-color|text-decoration(?:-color)?|box-shadow|text-shadow)$/;
const named = /(?:^|[\s,(])(white|black|red|green|blue|gray|grey|silver|yellow|orange|purple|pink|navy|teal)(?=$|[\s,)])/i;
const fontKeywords = /^(?:inherit|initial|unset|revert(?:-layer)?|caption|icon|menu|message-box|small-caption|status-bar)$/;
const toRem = (value, unit) => unit === 'px' ? value / 16 : value;
// Masks read only transparency, so a colour in a mask isn't a design decision.
const alphaOnly = /^(?:-webkit-)?mask(?:-image)?$/;
const themeScope = /^(?:(?::root|html)(?:\[data-theme[^\]]*\])?|\[data-theme[^\]]*\])(?:\s*,\s*(?:(?::root|html)(?:\[data-theme[^\]]*\])?|\[data-theme[^\]]*\]))*$/;

// The selector of the innermost rule around each position.
function ruleBlocks(css) {
  const blocks = [];
  const open = [];
  let from = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === '{') { open.push({ start: i, selector: css.slice(from, i).trim() }); from = i + 1; }
    else if (css[i] === '}') { const b = open.pop(); if (b) blocks.push({ ...b, end: i }); from = i + 1; }
    else if (css[i] === ';') from = i + 1;
  }
  return index => blocks.filter(b => b.start < index && index < b.end).sort((a, b) => b.start - a.start)[0]?.selector ?? '';
}
// A colour function counts as typed only when no role feeds it, so hsl(var(--shadow) / .1) passes.
const typedColour = value => hex.test(value) || [...value.replace(/color-mix\(/g, '').matchAll(/\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(([^()]*(?:\([^()]*\)[^()]*)*)\)/gi)].some(m => !/var\(/.test(m[1]));
let sawMotion = null;
let sawReducedMotion = false;

function lintCss(file, source) {
  const lines = source.split('\n');
  const report = (level, file, line, rule, message) => {
    if (!new RegExp('lint-allow[^*]*\\b' + rule + '\\b').test(lines[line - 1] ?? '')) reportFinding(level, file, line, rule, message);
  };
  const css = stripComments(source);
  const selectorAt = ruleBlocks(css);
  if (/prefers-reduced-motion/.test(css)) sawReducedMotion = true;
  const atKeyframes = css.search(/@keyframes\b/);
  if (atKeyframes !== -1) sawMotion ??= { file, line: lineAt(css, atKeyframes) };
  // A declaration follows { or ; and ends at ; or }. Selectors end at {, so a:hover is never read as one.
  for (const m of css.matchAll(/(?<=[{;]\s*)(--[\w-]+|[a-z-]+)\s*:\s*([^;{}]+)(?=[;}])/gi)) {
    const property = m[1].toLowerCase();
    const value = m[2].trim();
    const line = lineAt(css, m.index);
    if (property.startsWith('--')) {
      if (/var\(--palette-/.test(value) && !themeScope.test(selectorAt(m.index))) report('error', file, line, 'palette-reference', `${property} reads the palette inside ${selectorAt(m.index) || 'a rule'}. Define it as a role in :root or a theme, or point it at a role.`);
      if (typedColour(value)) report('error', file, line, 'raw-colour', `${property} holds a typed colour (${value.slice(0, 40)}). Define colours in tokens/.`);
      continue;
    }
    const outsideVar = value.replace(/var\([^()]*(?:\([^()]*\)[^()]*)*\)/g, '');
    if (alphaOnly.test(property)) {
      // nothing to check
    } else if (typedColour(value)) {
      report('error', file, line, 'raw-colour', `${property}: ${value.slice(0, 50)} types a colour. Use a role, such as var(--color-text).`);
    } else if (namedInColourProps.test(property) && named.test(outsideVar)) {
      report('error', file, line, 'raw-colour', `${property}: ${value.slice(0, 50)} names a colour. Use a role.`);
    }
    if (/var\(--palette-/.test(value)) report('error', file, line, 'palette-reference', `${property} reads the palette directly, so a theme can't change it. Use a role.`);
    const logical = { 'margin-left': 'margin-inline-start', 'margin-right': 'margin-inline-end', 'padding-left': 'padding-inline-start',
      'padding-right': 'padding-inline-end', 'border-left': 'border-inline-start', 'border-right': 'border-inline-end', left: 'inset-inline-start', right: 'inset-inline-end' };
    if (logical[property]) report('warn', file, line, 'physical-direction', `${property} won't flip for right-to-left scripts. Use ${logical[property]}.`);
    if (/^(?:text-align|float|clear)$/.test(property) && /^(?:left|right)$/.test(value)) report('warn', file, line, 'physical-direction', `${property}: ${value} won't flip for right-to-left scripts. Use ${value === 'left' ? 'start' : 'end'}${property === 'text-align' ? '' : ' (inline-' + (value === 'left' ? 'start' : 'end') + ')'}.`);
    if (property === 'font-family' && !/var\(/.test(value) && !fontKeywords.test(value)) {
      report('error', file, line, 'font-literal', `font-family: ${value.slice(0, 40)} names a family. Use var(--font-…).`);
    }
    if (property === 'font' && !/var\(/.test(value) && !fontKeywords.test(value)) {
      report('error', file, line, 'font-literal', `font: ${value.slice(0, 40)} names a family. Use var(--font-…) in the shorthand.`);
    }
    if (property === 'font-size' || property === 'font') {
      for (const c of value.matchAll(/clamp\(\s*([\d.]+)(rem|px|em)\s*,[^,]+,\s*([\d.]+)(rem|px|em)\s*\)/g)) {
        const ratio = toRem(+c[3], c[4]) / toRem(+c[1], c[2]);
        if (ratio > 2.5) report('error', file, line, 'clamp-zoom', `clamp() grows ${ratio.toFixed(2)}× from its smallest to its largest size. Keep it at 2.5× or less so zoom can reach 200%.`);
        if (c[2] === 'px' || c[4] === 'px') report('warn', file, line, 'clamp-zoom', 'clamp() bounds in px ignore the reader\'s font-size setting. Use rem.');
      }
    }
    if (/^(?:transition|animation)(?:-duration|-delay)?$/.test(property)) {
      if (/(?<![\w-])(?:0?\.\d+|[1-9]\d*(?:\.\d+)?)m?s\b/.test(outsideVar)) {
        report('warn', file, line, 'raw-duration', `${property}: ${value.slice(0, 40)} types a time. Use a duration token, such as var(--duration-…).`);
      }
      // A transition timed by kit tokens is covered by the kit's reduced-motion context (KIT.md#css).
      if (!/^(?:none|0m?s)/.test(value) && !/var\(--(?:transition|duration|motion)-/.test(value)) sawMotion ??= { file, line };
    }
  }
}

function lintTokens(file, json, foundationGroups) {
  const isComponentFile = /component/i.test(file);
  const walk = (node, path) => {
    if (node && typeof node === 'object' && '$value' in node) {
      const inComponent = isComponentFile || path[0] === 'component' || path[0] === 'components';
      const alias = typeof node.$value === 'string' && node.$value.match(/^\{([^.}]+)/);
      if (inComponent && alias && foundationGroups.has(alias[1])) {
        reportFinding('error', file, 0, 'component-alias', `${path.join('.')} points at ${node.$value}, a foundation. Point component tokens at roles, so each theme can change them.`);
      }
      return;
    }
    for (const [key, child] of Object.entries(node ?? {})) if (!key.startsWith('$')) walk(child, [...path, key]);
  };
  walk(json, []);
}

const files = (await Promise.all(targets.map(t => collect(t)))).flat();
const foundationGroups = new Set();
for (const file of files.filter(f => /foundations\.tokens\.json$/.test(f))) {
  for (const key of Object.keys(JSON.parse(await readFile(file, 'utf8')))) if (!key.startsWith('$')) foundationGroups.add(key);
}
for (const file of files) {
  const text = await readFile(file, 'utf8');
  if (file.endsWith('.tokens.json')) lintTokens(file, JSON.parse(text), foundationGroups);
  else if (/Generated/.test(text.split('\n')[0])) continue;
  else if (file.endsWith('.md')) lintCss(file, cssFromMarkdown(text));
  else lintCss(file, extname(file) === '.css' ? text : cssFromHtml(text));
}
if (sawMotion && !sawReducedMotion) {
  reportFinding('warn', sawMotion.file, sawMotion.line, 'reduced-motion', 'Motion with no prefers-reduced-motion rule in the files checked. See MOTION.md.');
}

for (const f of findings) console.log(`${f.level === 'error' ? 'error' : 'warn '}  ${f.file}${f.line ? ':' + f.line : ''}  ${f.rule}  ${f.message}`);
const errors = findings.filter(f => f.level === 'error').length;
console.log(`${files.length} files checked: ${errors} errors, ${findings.length - errors} warnings.`);
if (errors) process.exitCode = 1;
