// Render pages the way visitors meet them and run the checks a script can run.
//
//   npm run review                       the two example pages
//   npm run review -- docs/index.html    any local file or http(s) URL
//
// Writes a new folder under review/ (ignored by Git) with screenshots in each theme and
// width, forced colours, text spacing and right to left, a contact sheet (index.html) and record.md.
// The record fills in the automated and emulated rows only. Keyboard paths, zoom by eye,
// screen readers and testing with people stay "not checked" until a person does them.
//
// Uses the system Chrome or Chromium through the DevTools protocol, so it needs no browser
// download. Set CHROME_PATH to choose one. Needs Node.js 22 or newer for WebSocket.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf('--' + name);
  return i === -1 ? fallback : args.splice(i, 2)[1];
};
const themeAttribute = option('theme-attribute', 'data-theme');
const pages = args.length ? args : ['example/index.html', 'example/guide.html'];
const widths = { phone: 390, desktop: 1280 };
const axeTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    ...['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']
      .flatMap(name => (process.env.PATH ?? '').split(':').map(dir => join(dir, name)))
  ];
  const found = candidates.find(path => path && existsSync(path));
  if (!found) throw new Error('No Chrome or Chromium found. Set CHROME_PATH.');
  return found;
}

async function launch() {
  const profile = await mkdtemp(join(tmpdir(), 'review-chrome-'));
  const chrome = spawn(findChrome(), [
    '--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + profile,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  const port = await new Promise((done, fail) => {
    let text = '';
    chrome.stderr.on('data', chunk => {
      text += chunk;
      const match = text.match(/DevTools listening on ws:\/\/[^:]+:(\d+)\//);
      if (match) done(match[1]);
    });
    chrome.on('exit', () => fail(new Error('Chrome exited before it was ready:\n' + text)));
  });
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = await connect(targets.find(target => target.type === 'page').webSocketDebuggerUrl);
  return {
    page,
    close: async () => {
      page.close();
      chrome.kill();
      await new Promise(done => chrome.once('exit', done));
      await rm(profile, { recursive: true, force: true });
    }
  };
}

function connect(url) {
  const socket = new WebSocket(url);
  const pending = new Map();
  const waiting = [];
  let id = 0;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.id && pending.has(message.id)) {
      const { done, fail } = pending.get(message.id);
      pending.delete(message.id);
      message.error ? fail(new Error(message.error.message)) : done(message.result);
    } else {
      for (const waiter of waiting.filter(w => w.method === message.method)) {
        waiting.splice(waiting.indexOf(waiter), 1);
        waiter.done(message.params);
      }
    }
  };
  const send = (method, params = {}) => new Promise((done, fail) => {
    pending.set(++id, { done, fail });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const once = method => new Promise(done => waiting.push({ method, done }));
  return new Promise(done => {
    socket.onopen = () => done({ send, once, close: () => socket.close() });
  });
}

async function evaluate(page, expression) {
  const { result, exceptionDetails } = await page.send('Runtime.evaluate', {
    expression, awaitPromise: true, returnByValue: true
  });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
  return result.value;
}

async function open(page, url, { width, theme, media = [], mobile = width < 600 }) {
  await page.send('Emulation.setDeviceMetricsOverride', {
    width, height: 900, deviceScaleFactor: 1, mobile
  });
  await page.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-color-scheme', value: theme }, ...media]
  });
  const loaded = page.once('Page.loadEventFired');
  const navigation = await page.send('Page.navigate', { url });
  if (navigation.errorText) throw new Error('Could not open page: ' + navigation.errorText);
  // Hash routes stay in the document. Reload so each proof starts in the same state.
  if (!navigation.loaderId) await page.send('Page.reload');
  await loaded;
  await evaluate(page, `document.documentElement.setAttribute(${JSON.stringify(themeAttribute)}, ${JSON.stringify(theme)});
    document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))`);
}

async function shoot(page, path) {
  const { cssContentSize } = await page.send('Page.getLayoutMetrics');
  const { data } = await page.send('Page.captureScreenshot', {
    format: 'png', captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: cssContentSize.width, height: Math.min(cssContentSize.height, 6000), scale: 1 }
  });
  await writeFile(path, Buffer.from(data, 'base64'));
}

// Each check runs in the page and returns plain data.
const checks = {
  reflow: `(() => {
    const limit = innerWidth;
    const wide = [...document.querySelectorAll('body *')]
      .filter(el => el.getBoundingClientRect().right > limit + 1 && getComputedStyle(el).position !== 'fixed')
      .filter(el => !el.closest('pre, table, [data-review-allow-scroll]'))
      .slice(0, 5).map(el => el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : ''));
    return { scrolls: document.documentElement.scrollWidth > limit + 1, wide };
  })()`,
  textSpacing: `(() => {
    const style = document.createElement('style');
    style.textContent = '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-block-end: 2em !important; }';
    document.head.append(style);
    return [...document.querySelectorAll('body *')].filter(el => {
      const s = getComputedStyle(el);
      const clips = /hidden|clip/.test(s.overflowX + s.overflowY);
      return clips && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1);
    }).slice(0, 5).map(el => el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : ''));
  })()`,
  targets: `(() => {
    const selector = 'a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [tabindex]:not([tabindex="-1"])';
    const items = [...document.querySelectorAll(selector)].map(el => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.width && r.height);
    const centre = r => [r.left + r.width / 2, r.top + r.height / 2];
    const inSentence = el => {
      const block = el.closest('p, li, dd, td, figcaption, blockquote');
      return block && block.textContent.trim().length > el.textContent.trim().length + 20;
    };
    return items.filter(({ el, r }) => (r.width < 24 || r.height < 24) && !inSentence(el)).filter(({ el, r }) => {
      const [x, y] = centre(r);
      return items.some(other => other.el !== el && Math.hypot(...centre(other.r).map((v, i) => v - [x, y][i])) < 24);
    }).map(({ el, r }) => ({ target: el.tagName.toLowerCase() + ' "' + (el.textContent.trim() || el.getAttribute('aria-label') || '').slice(0, 30) + '"', size: Math.round(r.width) + '×' + Math.round(r.height) }));
  })()`,
  focused: `(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return null;
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return {
      target: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + ' "' + (el.textContent.trim() || el.value || el.getAttribute('aria-label') || '').slice(0, 30) + '"',
      visible: (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none',
      obscured: !!top && top !== el && !el.contains(top) && !top.contains(el)
    };
  })()`
};

async function keyboard(page) {
  await page.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  const path = [];
  for (let i = 0; i < 80; i++) {
    for (const type of ['keyDown', 'keyUp']) {
      await page.send('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
    }
    const step = await evaluate(page, checks.focused);
    if (!step || (path.length && step.target === path[0].target)) break;
    path.push(step);
  }
  return path;
}

const here = new Date();
const stamp = here.toISOString().slice(0, 19).replace(/:/g, '-');
const out = resolve('review', stamp);
await mkdir(out, { recursive: true });
const axeSource = await readFile(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const { page, close } = await launch();
await page.send('Page.enable');
const results = [];

try {
  for (const input of pages) {
    const [file, hash] = input.split('#');
    const url = /^(https?|file):/.test(input) ? input : pathToFileURL(resolve(file)).href + (hash ? '#' + hash : '');
    const location = new URL(url);
    const slug = [basename(location.pathname), location.hash.slice(1)].filter(Boolean).join('-')
      .replace(/[^a-z0-9_-]+/gi, '-').slice(0, 80) || 'page';
    const name = (results.length + 1) + '-' + slug;
    const result = { input, name, shots: [], axe: {}, keyboard: [], reflow: null, textSpacing: [], targets: [] };
    for (const theme of ['light', 'dark']) {
      for (const [label, width] of Object.entries(widths)) {
        await open(page, url, { width, theme });
        const file = `${name}-${theme}-${label}.png`;
        await shoot(page, join(out, file));
        result.shots.push({ file, caption: `${theme}, ${width}px` });
        if (label === 'desktop') {
          await evaluate(page, axeSource);
          const run = await evaluate(page, `axe.run(document, { runOnly: { type: 'tag', values: ${JSON.stringify(axeTags)} } })
            .then(r => ({ violations: r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.map(n => n.target.join(' ')) })), incomplete: r.incomplete.map(v => v.id), passes: r.passes.length }))`);
          result.axe[theme] = run;
        }
        if (label === 'phone' && theme === 'light') result.targets = await evaluate(page, checks.targets);
      }
    }
    await open(page, url, { width: widths.desktop, theme: 'light' });
    result.keyboard = await keyboard(page);

    // Reflow means a desktop window narrowed to 320 CSS pixels (or 1280 at 400% zoom), so no mobile viewport.
    await open(page, url, { width: 320, theme: 'light', mobile: false });
    result.reflow = await evaluate(page, checks.reflow);
    await shoot(page, join(out, `${name}-reflow-320.png`));
    result.shots.push({ file: `${name}-reflow-320.png`, caption: 'reflow at 320px' });

    await open(page, url, { width: widths.desktop, theme: 'light' });
    result.textSpacing = await evaluate(page, checks.textSpacing);
    await shoot(page, join(out, `${name}-text-spacing.png`));
    result.shots.push({ file: `${name}-text-spacing.png`, caption: 'text spacing (1.4.12)' });

    await open(page, url, { width: widths.desktop, theme: 'light' });
    await evaluate(page, `document.documentElement.dir = 'rtl'`);
    await shoot(page, join(out, `${name}-rtl.png`));
    result.shots.push({ file: `${name}-rtl.png`, caption: 'right to left' });

    for (const [media, caption] of [
      [[{ name: 'forced-colors', value: 'active' }], 'forced colours'],
      [[{ name: 'prefers-contrast', value: 'more' }], 'more contrast'],
      [[{ name: 'prefers-reduced-motion', value: 'reduce' }], 'reduced motion']
    ]) {
      await open(page, url, { width: widths.desktop, theme: 'light', media });
      const file = `${name}-${caption.replace(/ /g, '-')}.png`;
      await shoot(page, join(out, file));
      result.shots.push({ file, caption });
    }
    results.push(result);
  }
} finally {
  await close();
}

const escape = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
await writeFile(join(out, 'index.html'), `<!doctype html><meta charset="utf-8"><title>Review ${stamp}</title>
<style>body{font:14px/1.4 system-ui,sans-serif;margin:16px;background:#fff;color:#111}figure{margin:0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;align-items:start}
img{width:100%;border:1px solid #999}figcaption{margin-top:4px}</style>
<h1>Review, ${escape(here.toUTCString())}</h1>
${results.map(r => `<h2>${escape(r.input)}</h2><div class="grid">${r.shots.map(s =>
  `<figure><a href="${s.file}"><img src="${s.file}" alt="${escape(r.name + ', ' + s.caption)}" loading="lazy"></a><figcaption>${escape(s.caption)}</figcaption></figure>`).join('')}</div>`).join('\n')}`);

let failed = false;
const lines = [];
for (const r of results) {
  const violations = ['light', 'dark'].flatMap(theme => r.axe[theme].violations.map(v => ({ ...v, theme })));
  const hidden = r.keyboard.filter(step => !step.visible);
  const obscured = r.keyboard.filter(step => step.obscured);
  if (violations.length || r.reflow.scrolls || r.textSpacing.length || hidden.length) failed = true;
  lines.push(`# ${r.input} accessibility record

- **Surface and version:** ${r.input}
- **Standard:** WCAG 2.2 AA
- **Date and who checked:** ${here.toISOString().slice(0, 10)}, tools/review.mjs (automated and emulated layers only)

| Check | Result | Notes |
| --- | --- | --- |
| Automated (axe-core, WCAG 2.2 A/AA), light and dark | ${violations.length ? violations.length + ' violations' : '0 violations'} | ${r.axe.light.passes} rules passed in light. To review by hand: ${[...new Set([...r.axe.light.incomplete, ...r.axe.dark.incomplete])].join(', ') || 'none'} |
| Reflow at 320px (1.4.10) | ${r.reflow.scrolls ? 'Scrolls sideways' : 'No sideways scroll'} | ${r.reflow.wide.join(', ')} |
| Text spacing (1.4.12) | ${r.textSpacing.length ? 'Clipped' : 'Nothing clipped'} | ${r.textSpacing.join(', ')} |
| Target size at 390px (2.5.8), heuristic | ${r.targets.length ? r.targets.length + ' to inspect' : 'Nothing under 24px without spacing'} | ${r.targets.map(t => t.target + ' ' + t.size).join('; ')} |
| Focus indicator on each Tab stop (2.4.7, 2.4.11) | ${hidden.length ? hidden.length + ' stops with no outline or shadow' : 'Every stop draws an outline or shadow'}${obscured.length ? ', ' + obscured.length + ' may be covered' : ''} | Tab order: ${r.keyboard.map(step => step.target).join(' → ')} |
| Emulated: forced colours, more contrast, reduced motion, dark | Screenshots to review | See index.html. The script can't judge these. |
| Keyboard path for the main task | Not checked | Needs a person: complete the task with the keyboard alone. |
| Zoom 200% by eye | Not checked | Needs a person. |
| Screen readers | Not checked | Needs a person with each screen reader and browser you support. |
${violations.length ? `
## Violations

| Theme | Rule | Impact | Help | Elements |
| --- | --- | --- | --- | --- |
${violations.map(v => `| ${v.theme} | ${v.id} | ${v.impact} | ${v.help} | ${v.nodes.slice(0, 3).join(', ')} |`).join('\n')}
` : ''}`);
}
await writeFile(join(out, 'record.md'), lines.join('\n'));
console.log(lines.join('\n'));
console.log(`\nScreenshots and contact sheet: ${join(out, 'index.html')}`);
if (failed) process.exitCode = 1;
