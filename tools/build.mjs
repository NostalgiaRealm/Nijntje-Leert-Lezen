#!/usr/bin/env node
// Builds dist/web: the page, the packs with the disc's files, the Flash player and the films.
//   node tools/build.mjs [--out dist/web]
// Needs game-data/nl (the disc's own files) and game-data/films (tools/films.sh).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import { EDITIONS } from '../source/game.js';
import { filesOf, makePacks } from './packs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (...p) => path.join(ROOT, ...p);
const out = path.resolve(process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : at('dist/web'));
const { version } = JSON.parse(fs.readFileSync(at('package.json'), 'utf8')), release = path.join(out, 'v', version);
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(release, { recursive: true });

// Every spoken line that a page or script of the disc names.
const asked = new Set(filesOf(at('game-data/nl')).filter((f) => /\.(html?|js)$/i.test(f)).flatMap((f) => fs.readFileSync(at('game-data/nl', f), 'latin1').toLowerCase().match(/[^"'\/=>]+\.swf/g) || []));
// Which download a file belongs to; null leaves it out. What both editions share comes once, in "base".
function packOf(p, edition, shared) {
  if (!edition) return 'player';
  if (!/^(html|flash|images)\/.*\.(html?|js|gif|jpg|swf)$/.test(p) || /\/lib\/web\/|_vti|^html\/(generated\/)?sw\//.test(p)) return null; // Nothing names the two spare sw folders.
  if (shared) return 'base';
  const media = /^html\/generated\/media\/(.*)$/.exec(p)?.[1]; if (!media) return `${edition}-start`;
  if (!asked.has(media)) return null; // 210 spoken lines no page or script names (docs/hidden-content.md).
  // One download per part and level: letters11 to letters43, colour1 to colour4, puzzle1 to puzzle3.
  const [, part, a, b] = /^p0040(5|7|8)0(\d)(\d)/.exec(media) || [];
  return `${edition}-${part === '5' ? `letters${a}${b}` : part === '7' ? `colour${a}` : part === '8' ? `puzzle${a}` : 'start'}`;
}
const flash = at('source/flash'), extra = { '_/compat.js': fs.readFileSync(at('source/cdweb/compat.js')) };
for (const f of ['ruffle.js', 'ruffle.wasm']) extra[`_/flash/${f}`] = fs.readFileSync(path.join(flash, f));
// p00405032.htm misspells its balloon in the part for other browsers, the part Ruffle reads. Internet Explorer read the right name.
extra['nl/html/regular/media/def_sideani_baloon.swf_geel'] = fs.readFileSync(at('game-data/nl/html/regular/media/def_sideani_baloon_geel.swf'));
const { list, raw } = makePacks({ editions: Object.fromEntries(Object.keys(EDITIONS).map((e) => [e, at('game-data', e)])), extra, packOf, out: path.join(release, 'packs') });
list.films = {};
for (const e of Object.keys(EDITIONS)) for (const f of fs.readdirSync(at('game-data/films', e))) {
  const data = fs.readFileSync(at('game-data/films', e, f)), name = `films/${crypto.createHash('sha256').update(data).digest('hex').slice(0, 16)}.${f.split('.').pop()}`;
  fs.mkdirSync(path.join(out, 'films'), { recursive: true }); fs.writeFileSync(path.join(out, name), data); list.films[`${e}/${f}`] = [name, data.length];
}
fs.writeFileSync(path.join(release, 'files.json'), JSON.stringify(list));

const bundle = esbuild.buildSync({ entryPoints: [at('source/web/main.js')], bundle: true, format: 'esm', target: 'es2022', minify: true, write: false, legalComments: 'none' });
fs.writeFileSync(path.join(release, 'main.js'), bundle.outputFiles[0].contents);
fs.copyFileSync(at('source/cdweb/worker.js'), path.join(release, 'worker.js'));
fs.copyFileSync(at('source/web/style.css'), path.join(release, 'style.css'));
fs.cpSync(at('source/web/art'), path.join(release, 'art'), { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), fs.readFileSync(at('source/web/index.html'), 'utf8').replaceAll('%V%', version));
for (const f of ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'favicon.ico']) if (fs.existsSync(at('source/web/app', f))) fs.copyFileSync(at('source/web/app', f), path.join(out, f));
if (fs.existsSync(at('THIRD-PARTY-NOTICES.txt'))) fs.copyFileSync(at('THIRD-PARTY-NOTICES.txt'), path.join(out, 'THIRD-PARTY-NOTICES.txt'));
console.log(`release ${version}: ${Object.keys(list.files).length} files, ${(raw / 1e6).toFixed(1)} MB unpacked`);
for (const p of list.packs) console.log(`  ${p.name.padEnd(12)} ${(p.size / 1e6).toFixed(2)} MB (${(p.raw / 1e6).toFixed(2)})`);
