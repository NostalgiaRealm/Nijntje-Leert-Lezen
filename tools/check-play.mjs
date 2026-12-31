#!/usr/bin/env node
// Plays parts of the game by itself and opens the rest once.
//   quiet-audio node tools/check-play.mjs [letters|puzzle|colour|smoke|all] [--engine chromium] [--jobs 4]
// letters: every question page with five right answers; puzzle, colour: every one to its end; smoke: every other page opens.
import { OUT, SITE, argv, browser, game, opt, own, player, pool, ready, results } from './kit/lib.mjs';
import { serve } from './kit/serve.mjs';
import { open, page, play, reach, toMenu } from './player.mjs';

const what = /^\w+$/.test(argv[0] || '') ? argv[0] : 'all', engine = opt('engine', 'chromium'), { check, finish } = results(`play ${what} ${engine}`), jobs = [], range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const server = await serve(SITE, { ...game.host, path: game.path });
const answers = (page, count, done) => jobs.push(async (p) => { await open(p, `generated/${page}.htm`); await reach(p, `${page}.htm`); const r = await play(p, { seconds: 60, done: (seen, n) => n >= count && seen.length > 1 && done(seen.at(-1)) }); check(page, r.ok, `${r.moves} answers, then ${r.seen.at(-1)}`); });
if (/letters|all/.test(what)) for (const s of range(4)) for (const l of range(3)) answers(`p004050${s}${l}`, 5, (to) => (l < 3 ? to === `p004050${s}${l}_up.htm` : /finalgood/.test(to)));
// p004080.htm goes on to the menu of the level by itself: the next one may only be opened from there.
if (/puzzle|all/.test(what)) for (const l of range(3)) for (const n of range(4)) answers(`p004080${l}${n}`, 1, (to) => /^p004080\d\.htm/.test(to));
if (/colour|all/.test(what)) for (const n of range(4)) answers(`p004070${n}`, 4, (to) => to === 'p004070.htm');
if (/smoke|all/.test(what)) for (const path of ['regular/p004050.htm', 'generated/p004070.htm', 'generated/p004080.htm', 'generated/p004060.htm', ...range(4).flatMap((n) => [`regular/p004060${n}a.htm`, `regular/p003060${n}b.htm`]), ...range(4).flatMap((s) => range(3).flatMap((l) => [`generated/p004050${s}${l}i.htm`])), ...range(4).flatMap((s) => [`generated/p004050${s}_finalgood.htm`, `generated/p004050${s}_finalwrong.htm`]), 'regular/parents_frameset_pre.htm', ...['a', 'b', 'c', 'd'].map((s) => `regular/p004052${s}.htm`), 'regular/end.htm', 'regular/end_short.htm'])
  jobs.push(async (p) => { await open(p, path); const name = path.split('/').pop(); await p.until((n) => cdGame.pages.slice(-8).includes(n), name, 15000, name); await p.sleep(1200);
    const bad = await p.page.evaluate(() => [...cdGame.windows()].flatMap((w) => [...w.document.querySelectorAll('ruffle-object, ruffle-embed')].filter((e) => !e.metadata && !e.isPlaying).map((e) => e.outerHTML.slice(0, 80)))); check(name, !bad.length, bad.join(' ')); });
await pool(range(Number(opt('jobs', 4))).map(() => async () => {
  const b = await browser(engine, { viewport: { width: 800, height: 600 } }), p = player(b.page, { engine, out: `${OUT}/play` });
  try { await b.page.goto(server.url); await ready(p); await toMenu(p); for (let j; (j = jobs.shift());) try { await j(p); } catch (e) { check('run', false, `${await page(p)}: ${e.message}`); await p.shot(`stuck-${await page(p)}`); } } catch (e) { check('start', false, e.message); }
  const e = own(p.errors); if (e.length) check('no errors', false, e.slice(0, 4).join(' | ')); await b.close();
}), 9);
server.close(); finish(); process.exit();
