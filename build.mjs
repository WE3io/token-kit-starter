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
const bookCss = await themeCss('light', { source: ['tokens/sketchbook.tokens.json'] });
const bookHeader = '/* Generated from tokens/sketchbook.tokens.json. Run npm run build to refresh. */\n';
const files = { 'example/tokens.css': css, 'docs/tokens.css': bookHeader + bookCss.trim() + '\n' };
for (const [path, content] of Object.entries(files)) {
  if (check) {
    if (await readFile(path, 'utf8') !== content) {
      console.error(path + ' is stale. Run npm run build.');
      process.exitCode = 1;
    }
  } else {
    await writeFile(path, content);
  }
}
