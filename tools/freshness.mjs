// Keep the sheets true as the web changes.
//
//   npm run freshness                    links and anchors between files, and each sheet's checked-on date
//   npm run freshness -- --external      also request every outside link (slow; some sites refuse scripts)
//   npm run freshness -- --claims        list dated or perishable claims to re-verify
//   npm run freshness -- --baseline view-transitions
//                                        look a feature up in the web-features (Baseline) data
//   --max-age 180                        days before a checked-on date counts as stale
//
// A sheet records when its figures were checked with a line such as
// "Figures were checked on 29 November 2026." Re-check the claims, then update that date.
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';

const args = process.argv.slice(2);
const flag = name => args.includes('--' + name);
const option = (name, fallback) => {
  const i = args.indexOf('--' + name);
  return i === -1 ? fallback : args[i + 1];
};
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

if (flag('baseline')) {
  const query = option('baseline', '');
  const url = `https://cdn.jsdelivr.net/npm/web-features@${option('data-version', '3')}/data.json`;
  const { features } = await (await fetch(url)).json();
  let feature = features[query];
  if (feature?.kind === 'moved') feature = features[feature.redirect_target];
  const matches = feature ? [[query, feature]] : Object.entries(features)
    .filter(([id, f]) => f.name && (id.includes(query) || f.name.toLowerCase().includes(query.toLowerCase())));
  if (!matches.length) console.log(`No feature matches "${query}".`);
  for (const [id, f] of matches.slice(0, 8)) {
    const s = f.status ?? {};
    const state = s.baseline === 'high' ? `Baseline widely available since ${s.baseline_high_date} (newly available ${s.baseline_low_date})`
      : s.baseline === 'low' ? `Baseline newly available since ${s.baseline_low_date}`
      : 'Limited availability: not yet in every core browser';
    console.log(`${f.name} (${id})\n  ${state}\n  Support from: ${Object.entries(s.support ?? {}).map(([b, v]) => `${b} ${v}`).join(', ') || 'none listed'}\n`);
  }
  console.log(`Source: ${url}`);
  process.exit(0);
}

const root = resolve('.');
const files = [
  ...(await readdir(root)).filter(f => f.endsWith('.md')),
  ...(await readdir(join(root, 'docs'))).filter(f => f.endsWith('.md')).map(f => 'docs/' + f),
  ...(await readdir(join(root, 'evals')).catch(() => [])).filter(f => f.endsWith('.md')).map(f => 'evals/' + f),
  ...(await readdir(join(root, 'handoffs')).catch(() => [])).filter(f => f.endsWith('.md')).map(f => 'handoffs/' + f)
];
const problems = [];

// GitHub's heading anchors: lower case, punctuation dropped, spaces to hyphens, repeats numbered.
function anchors(markdown) {
  const seen = new Map();
  const found = new Set();
  for (const [, text] of markdown.replace(/```[\s\S]*?```/g, '').matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const plain = text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*_]/g, '');
    const base = plain.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    found.add(n ? `${base}-${n}` : base);
  }
  return found;
}

const sources = Object.fromEntries(await Promise.all(files.map(async f => [f, await readFile(join(root, f), 'utf8')])));
const external = new Map();
for (const [file, text] of Object.entries(sources)) {
  const body = text.replace(/```[\s\S]*?```/g, block => block.replace(/[^\n]/g, ' '));
  for (const m of body.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    const target = m[1];
    const line = body.slice(0, m.index).split('\n').length;
    if (/^https?:/.test(target)) {
      if (!external.has(target)) external.set(target, `${file}:${line}`);
      continue;
    }
    if (/^mailto:/.test(target)) continue;
    const [path, hash] = target.split('#');
    const targetFile = path ? relative(root, resolve(root, dirname(file), path)) : file;
    let content = sources[targetFile];
    if (content === undefined && path) {
      const isFolder = await stat(join(root, targetFile)).then(s => s.isDirectory()).catch(() => false);
      if (isFolder) continue;
      content = await readFile(join(root, targetFile), 'utf8').catch(() => null);
      if (content === null) {
        problems.push(`${file}:${line}  missing file ${target}`);
        continue;
      }
    }
    if (hash && targetFile.endsWith('.md') && !anchors(content).has(hash)) problems.push(`${file}:${line}  no heading #${hash} in ${targetFile}`);
  }
}

const maxAge = Number(option('max-age', 180));
const today = new Date();
// Guides teach a method and carry no dated figures, so they need no date.
const guides = ['README.md', 'AGENTS.md', 'CLAUDE.md', 'TODO.md', 'BRAND-GUIDE.md', 'EXISTING-KIT.md', 'FIELD-GUIDE.md'];
const sheets = Object.keys(sources).filter(f => /^[A-Z-]+\.md$/.test(f) && !guides.includes(f));
const undated = [];
for (const sheet of sheets) {
  const m = sources[sheet].match(new RegExp(`(?:checked|tested|run)\\b[^.]{0,40}?\\bon (\\d{1,2}) (${months.join('|')}) (\\d{4})`, 'i'));
  if (!m) { undated.push(sheet); continue; }
  const date = new Date(Date.UTC(+m[3], months.indexOf(m[2]), +m[1]));
  const age = Math.floor((today - date) / 86400000);
  if (age > maxAge) problems.push(`${sheet}  checked ${age} days ago (${m[1]} ${m[2]} ${m[3]}). Re-verify its claims, then update the date.`);
}

if (flag('claims')) {
  const perishable = new RegExp([
    `since (?:${months.join('|')}) \\d{4}`, 'Baseline', 'Limited availability', 'widely available',
    '\\b(?:Chrome|Safari|Firefox|Chromium)(?: and \\w+)? only', '\\d+(?:\\.\\d+)?% (?:supported|of)', '\\bv\\d+\\.\\d+', '@\\d+\\.\\d+\\.\\d+', '\\bversion \\d',
    'free tier', 'per month', '\\$\\d', '€\\d', 'beta', 'preview'
  ].join('|'), 'i');
  console.log('Dated or perishable claims to re-verify:\n');
  for (const [file, text] of Object.entries(sources)) {
    text.split('\n').forEach((line, i) => {
      const m = line.match(perishable);
      if (m) console.log(`${file}:${i + 1}  [${m[0]}]  ${line.replace(/\s+/g, ' ').trim().slice(0, 110)}`);
    });
  }
  console.log('');
}

if (flag('external')) {
  const urls = [...external.keys()];
  const blocked = [];
  let next = 0;
  async function worker() {
    while (next < urls.length) {
      const url = urls[next++];
      let status;
      for (const method of ['HEAD', 'GET']) {
        try {
          const res = await fetch(url, { method, redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'token-kit-starter link check' } });
          status = res.status;
          if (res.ok) break;
        } catch (error) {
          status = error.name === 'TimeoutError' ? 'timeout' : 'unreachable';
        }
      }
      if ([401, 403, 429, 999].includes(status)) blocked.push(`${external.get(url)}  ${status}  ${url}`);
      else if (status !== 200 && !(status >= 200 && status < 400)) problems.push(`${external.get(url)}  ${status}  ${url}`);
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  console.log(`${urls.length} outside links requested.`);
  if (blocked.length) console.log(`These refuse scripts, so check them in a browser:\n${blocked.join('\n')}\n`);
}

for (const p of problems) console.log(p);
if (undated.length) console.log(`No "checked on" date: ${undated.join(', ')}`);
console.log(`${files.length} files read, ${external.size} outside links found, ${problems.length} problems.`);
if (problems.length) process.exitCode = 1;
