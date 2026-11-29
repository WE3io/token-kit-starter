import { themeCss } from './theme-css.mjs';
import { readFile, writeFile } from 'node:fs/promises';

const check = process.argv.includes('--check');
const outputs = [];
for (const theme of ['light', 'dark']) {
  outputs.push(await themeCss(theme, {
    source: ['tokens/foundations.tokens.json', `tokens/${theme}.tokens.json`]
  }));
}

const css = '/* Generated from tokens/. Run npm run build to refresh. */\n' + outputs.join('\n\n') + '\n';
const path = 'example/tokens.css';
if (check) {
  if (await readFile(path, 'utf8') !== css) {
    console.error('The preview stylesheet is stale. Run npm run build.');
    process.exitCode = 1;
  }
} else {
  await writeFile(path, css);
}
