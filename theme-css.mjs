// One theme's CSS custom properties, from the same engine as npm run kit:css (tools/kit-css.mjs).
// Light goes on :root and dark on [data-theme="dark"]. Pass source files, or a tokens object.
import { readFileSync } from 'node:fs';
import { merge } from './tools/kit-lib.mjs';
import { declarations, block } from './tools/kit-css.mjs';

export async function themeCss(theme, { source = [], tokens } = {}) {
  const tree = tokens ?? source.reduce((all, file) => merge(all, JSON.parse(readFileSync(file, 'utf8'))), {});
  const problems = [];
  const { out } = declarations(tree, problems);
  if (problems.length) throw new Error(problems.join('\n'));
  return block(theme === 'light' ? ':root' : '[data-theme="dark"]', out);
}
