// npm run build: the book's kit. npm run build -- --check fails when it's stale.
//   docs/kit/   built from the book (docs/content.js) by the same path every project uses: kit:book,
//               with the notebook's own components added. The sketchbook and the example pages read it.
//               The notebook offers its book in several languages, so its kit always has the switcher.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, existsSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';

const check = process.argv.includes('--check');
const stale = path => { console.error(path + ' is stale. Run npm run build.'); process.exitCode = 1; };

const kitOut = check ? mkdtempSync('docs/.kit-check-') : 'docs/kit';
try {
  execFileSync(process.execPath, ['tools/kit-book.mjs', 'docs/content.js', '--out', kitOut, '--with', 'languages', '--add', 'tokens/sketchbook.tokens.json'], { stdio: check ? 'pipe' : 'inherit' });
  if (check) {
    const files = dir => readdirSync(dir, { recursive: true }).filter(f => !f.endsWith('report.md') && /\.(json|css)$/.test(f));
    const fresh = files(kitOut), committed = existsSync('docs/kit') ? files('docs/kit') : [];
    for (const f of new Set([...fresh, ...committed])) {
      const a = join(kitOut, f), b = join('docs/kit', f);
      if (!existsSync(a) || !existsSync(b) || readFileSync(a, 'utf8') !== readFileSync(b, 'utf8')) stale(relative('.', b));
    }
  }
} finally {
  if (check) rmSync(kitOut, { recursive: true, force: true });
}
