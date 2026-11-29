// Check that every asset says where it came from and that its licence lets you use it.
//
//   npm run assets -- assets/             any folders of images, video, SVG and fonts
//
// Each asset needs a record beside it: photo.jpg with photo.md or photo.provenance.json.
// A record names the creator or the tool that made it, links the source, and names the
// licence. Markdown records are read as prose; JSON records use the fields
// { "creator", "source", "licence", "date", "notes" }.
// Fonts are also read directly: the tool prints the licence the font declares in its own
// name table and warns when it declares a Reserved Font Name, because a subset or other
// modified copy may not use that name (FONTS.md).
import { readFile, readdir, stat } from 'node:fs/promises';
import { brotliDecompressSync, inflateSync } from 'node:zlib';
import { basename, extname, join, relative } from 'node:path';

const assetTypes = /\.(?:jpe?g|png|webp|avif|gif|svg|mp4|webm|mov|ttf|otf|woff2?)$/i;
const fontTypes = /\.(?:ttf|otf|woff2?)$/i;
// Licences that allow use on a public site without asking. Edit to suit the project.
const allowed = [
  [/\bCC0\b|public domain|creativecommons\.org\/publicdomain/i, 'CC0 or public domain'],
  [/\bCC[ -]BY[ -]4\.0\b|creativecommons\.org\/licenses\/by\/4\.0/i, 'CC BY 4.0 (credit required)'],
  [/\bCC[ -]BY[ -]SA\b|creativecommons\.org\/licenses\/by-sa\//i, 'CC BY-SA (credit, and changes share alike)'],
  [/unsplash(?:\.com\/)? ?license/i, 'Unsplash License'],
  [/pexels(?:\.com\/)? ?license/i, 'Pexels License'],
  [/pixabay content license|pixabay\.com\/service\/license/i, 'Pixabay Content License'],
  [/\bOFL\b|open font license|openfontlicense\.org|scripts\.sil\.org\/OFL/i, 'SIL Open Font License'],
  [/\bMIT\b(?: licen[cs]e)?|opensource\.org\/licenses\/MIT/i, 'MIT'],
  [/apache(?: licen[cs]e)?,? (?:version )?2\.0|apache\.org\/licenses\/LICENSE-2\.0/i, 'Apache 2.0'],
  [/\bISC\b licen[cs]e/i, 'ISC'],
  [/own work|commissioned|made by (?:us|the team)/i, 'Own or commissioned work'],
  [/generated (?:with|by)|image model/i, 'Generated: check the tool\'s terms (LOGOS.md)']
];
const refused = [
  [/\bCC[ -]BY[ -](?:SA[ -])?NC\b|\/by-nc/i, 'non-commercial only'],
  [/\bCC[ -]BY[ -](?:NC[ -])?ND\b|\/by-nd/i, 'no derivatives: no crops, colour treatments or subsets'],
  [/editorial use only/i, 'editorial use only']
];
const aiTraining = /no ai training|not (?:be )?used (?:to|for) (?:ai )?train/i;

async function collect(path, files = []) {
  if ((await stat(path)).isDirectory()) {
    for (const entry of await readdir(path)) if (!['node_modules', '.git'].includes(entry)) await collect(join(path, entry), files);
  } else if (assetTypes.test(path)) files.push(path);
  return files;
}

// Read a font's name table from TTF, OTF, WOFF or WOFF2.
function fontNames(buffer) {
  const tag = buffer.toString('latin1', 0, 4);
  let name;
  if (tag === 'wOFF') {
    const count = buffer.readUInt16BE(12);
    for (let i = 0; i < count; i++) {
      const at = 44 + i * 20;
      if (buffer.toString('latin1', at, at + 4) !== 'name') continue;
      const [offset, compLength, origLength] = [4, 8, 12].map(o => buffer.readUInt32BE(at + o));
      const data = buffer.subarray(offset, offset + compLength);
      name = compLength < origLength ? inflateSync(data) : data;
    }
  } else if (tag === 'wOF2') {
    const known = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca', 'prep'];
    const count = buffer.readUInt16BE(12);
    const compressedSize = buffer.readUInt32BE(20);
    let at = 48;
    const base128 = () => { let v = 0; for (let i = 0; i < 5; i++) { const b = buffer[at++]; v = v * 128 + (b & 127); if (!(b & 128)) break; } return v; };
    const tables = [];
    for (let i = 0; i < count; i++) {
      const flags = buffer[at++];
      let t = known[flags & 63] ?? '?';
      if ((flags & 63) === 63) { t = buffer.toString('latin1', at, at + 4); at += 4; }
      const version = flags >> 6;
      const length = base128();
      const transformed = ['glyf', 'loca'].includes(t) ? version !== 3 : version !== 0;
      tables.push({ t, length: transformed ? base128() : length });
    }
    if (buffer.toString('latin1', 4, 8) === 'ttcf') return null;
    const data = brotliDecompressSync(buffer.subarray(at, at + compressedSize));
    let offset = 0;
    for (const { t, length } of tables) {
      if (t === 'name') name = data.subarray(offset, offset + length);
      offset += length;
    }
  } else {
    const count = buffer.readUInt16BE(4);
    for (let i = 0; i < count; i++) {
      const at = 12 + i * 16;
      if (buffer.toString('latin1', at, at + 4) === 'name') name = buffer.subarray(buffer.readUInt32BE(at + 8), buffer.readUInt32BE(at + 8) + buffer.readUInt32BE(at + 12));
    }
  }
  if (!name) return null;
  const records = {};
  const stringStart = name.readUInt16BE(4);
  for (let i = 0; i < name.readUInt16BE(2); i++) {
    const at = 6 + i * 12;
    const [platform, , , id, length, offset] = [0, 2, 4, 6, 8, 10].map(o => name.readUInt16BE(at + o));
    const bytes = name.subarray(stringStart + offset, stringStart + offset + length);
    const text = platform === 1 ? bytes.toString('latin1') : Buffer.from(bytes).swap16().toString('utf16le');
    if (!records[id] || platform === 3) records[id] = text;
  }
  return records;
}

const targets = process.argv.slice(2).length ? process.argv.slice(2) : ['assets'];
const files = (await Promise.all(targets.map(t => collect(t).catch(() => [])))).flat();
let errors = 0;
for (const file of files) {
  const stem = file.slice(0, -extname(file).length);
  const record = await readFile(stem + '.provenance.json', 'utf8').then(JSON.parse).catch(() => null)
    ?? await readFile(stem + '.md', 'utf8').catch(() => null);
  const notes = [];
  let ok = true;
  if (fontTypes.test(file)) {
    const names = fontNames(await readFile(file));
    if (names) {
      // OFL fonts usually declare a Reserved Font Name in the OFL.txt beside them, not in the font.
      const dir = file.slice(0, file.length - basename(file).length) || '.';
      const licenceFile = (await Promise.all(['OFL.txt', 'OFL-1.1.txt', 'LICENSE', 'LICENSE.txt', 'LICENCE.txt']
        .map(f => readFile(join(dir, f), 'utf8').catch(() => '')))).join(' ').trim();
      const declared = [names[0], names[13], names[14], licenceFile].filter(Boolean).join(' ');
      if (/OFL|Open Font License/i.test(declared) && !licenceFile) notes.push('WARN no OFL.txt beside the file: the OFL requires it, and it says whether a name is reserved');
      const rfn = [...declared.matchAll(/Reserved Font Names? ['"“]?([^'"”,.]+)/gi)].map(m => m[1].trim());
      notes.push(`declares: ${(allowed.find(([re]) => re.test(declared))?.[1]) ?? (names[13] ?? 'no licence in its name table').slice(0, 60)}`);
      if (rfn.length) notes.push(`WARN Reserved Font Name "${rfn.join('", "')}": ship it whole, or rename any subset or modified copy`);
    }
  }
  if (!record) {
    ok = false;
    notes.unshift(`no record: add ${basename(stem)}.md or ${basename(stem)}.provenance.json`);
  } else {
    const text = typeof record === 'string' ? record : Object.values(record).join(' ');
    const licence = allowed.find(([re]) => re.test(text));
    const problem = refused.find(([re]) => re.test(text));
    if (problem) { ok = false; notes.unshift(`licence problem: ${problem[1]}`); }
    else if (!licence) { ok = false; notes.unshift('record names no licence this project allows'); }
    else notes.unshift(licence[1]);
    if (aiTraining.test(text)) notes.push('WARN forbids AI training: keep it out of model inputs and style references');
    if (!/https?:\/\//.test(text) && !/own work|commissioned|generated/i.test(text)) { ok = false; notes.push('record has no source link'); }
  }
  if (!ok) errors++;
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${relative('.', file)}  ${notes.join('; ')}`);
}
console.log(`${files.length} assets checked, ${errors} need attention.`);
if (errors) process.exitCode = 1;
