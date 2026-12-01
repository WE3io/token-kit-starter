import { copyFile, mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { themeCss } from './theme-css.mjs';

// The ten core roles the example's CSS needs. The optional roles are mapped when
// the map names them. Without them, the example's CSS falls back to a core role.
const groups = {
  color: {
    type: 'color',
    roles: ['page', 'text', 'link', 'action', 'onAction', 'focus'],
    optional: ['surface', 'surfaceRaised', 'surfaceSunken', 'border', 'textMuted', 'error', 'warning', 'success', 'info']
  },
  space: { type: 'dimension', roles: ['inset', 'section'] },
  font: { type: 'fontFamily', roles: ['body', 'display'] }
};

async function readJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

function mappedTokens(source, mapping, theme) {
  const result = {};
  for (const [group, { type, roles, optional = [] }] of Object.entries(groups)) {
    result[group] = { $type: type };
    for (const role of [...roles, ...optional.filter(role => (group + '.' + role) in mapping)]) {
      const name = group + '.' + role;
      const path = mapping[name];
      if (typeof path !== 'string' || !path.length) throw new Error('Missing path for ' + name);
      let node = source;
      let tokenType;
      for (const part of path.split('.')) {
        tokenType = node?.$type ?? tokenType;
        node = node?.[part];
      }
      const value = node?.$value;
      if ((node?.$type ?? tokenType) !== type || value == null ||
          (typeof value === 'string' && /^\{.*\}$/.test(value))) {
        throw new Error(`${theme}: ${name} needs a resolved ${type} at ${path}`);
      }
      result[group][role] = { $value: value };
    }
  }
  return result;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 3 || args.length > 4) {
    throw new Error('Usage: npm run preview:kit -- LIGHT.json DARK.json MAP.json [output-parent]');
  }
  const [light, dark, mapFile, parent = 'local-preview'] = args;
  const mapping = await readJson(mapFile);
  const outputs = [];
  for (const [theme, file] of [['light', light], ['dark', dark]]) {
    const tokens = mappedTokens(await readJson(file), mapping, theme);
    outputs.push(await themeCss(theme, { tokens }));
  }
  await mkdir(parent, { recursive: true });
  const directory = await mkdtemp(join(resolve(parent), 'kit-'));
  for (const name of ['index.html', 'guide.html', 'site.css']) {
    await copyFile(new URL('./example/' + name, import.meta.url), join(directory, name));
  }
  await copyFile(new URL('./docs/theme.js', import.meta.url), join(directory, 'theme.js'));
  // The copied pages read the preview's own stylesheet and switch instead of the book's.
  for (const name of ['index.html', 'guide.html']) {
    const page = join(directory, name);
    await writeFile(page, (await readFile(page, 'utf8')).replace('../docs/kit/kit.css', 'tokens.css').replace('../docs/theme.js', 'theme.js'));
  }
  await writeFile(join(directory, 'tokens.css'), outputs.join('\n\n') + '\n');
  console.log('Open ' + join(directory, 'index.html'));
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
