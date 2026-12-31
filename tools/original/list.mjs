// Writes docs/screens.json from the tour and the pictures: node tools/original/list.mjs   (then: npm run check:screens)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../../', import.meta.url), tour = Function(`${readFileSync(new URL('tour.js', import.meta.url), 'utf8')};return TOUR`)();
const box = (b, why) => ({ box: b, why });
const frame = [box([780, 70, 20, 36], "the PC's mouse pointer, parked at the edge"), box([0, 590, 800, 10], "the edge of the emulated screen and the tour's own mark")];
const walk = [box([115, 515, 685, 75], 'Miffy walks along the bottom with her balloon on a clock of her own'), box([669, 120, 125, 380], 'the balloon that flies away on that same clock')];
const extra = (n) => {
  if (/^question-..$|^answer-|^drag-/.test(n)) return { ignore: [...frame, ...walk] };
  if (/^film-.$/.test(n)) return { ignore: [...frame, box([267, 185, 320, 240], "the film itself: its colours come out differently on the emulated PC than the disc's frames decode; the port follows the decoded frames (docs/validation.md)")] };
  if (/^parents/.test(n)) return { ignore: frame, difference: "text in the visitor's own Arial-like font with modern smoothing, with lines 15 instead of 16 pixels high, so words can break elsewhere and what stands under a text sits a little higher" };
  if (/^puzzles-/.test(n)) return { ignore: frame, difference: 'the edges of small pictures inside the Flash film are smoothed a little differently by Ruffle; position, shapes and colours are the same' };
  if (/^puzzle-2.$/.test(n)) return { ignore: frame, difference: 'the letter pictures of this level are 201 pixels wide on the disc and shown at 200: Internet Explorer drops a line, today\'s browsers smooth it' };
  if (n === 'question-42-start') return { ignore: frame, difference: 'the film stands 1 pixel higher: probably a half pixel in the middle of the page that Internet Explorer rounded the other way (inferred)' };
  return { ignore: frame };
};
const screens = tour.map(([id, page, wait, act]) => ({
  id, source: `html/${page}`, how: `the tour opens this page${act ? ', presses or fills in there,' : ''} and takes the picture ${wait ? `after ${wait} s or more` : 'at once'}; moving pages: the port's picture of the same moment`, reference: `screens/original/${id}.png`, port: `screens/port/${id}.png`, ...extra(id),
})).filter((s) => existsSync(new URL(`docs/${s.reference}`, root)));
const none = (why) => ({ none: why });
writeFileSync(new URL('docs/screens.json', root), JSON.stringify({
  reference: 'The disc in Internet Explorer 5 with its own Flash Player 6 on Windows 98 (86Box), 800x600 in 16-bit colour, opened by tools/original/tour.htm',
  port: "The browser build in Playwright Chromium at 800x600, the port's own buttons hidden with F9 (tools/original/tour.mjs)",
  gamma: 1, screens,
  replaced: [{ original: 'Windows Media Player object on the film pages', port: 'source/cdweb/compat.js (film)', screens: ['film-1', 'film-2', 'film-3', 'film-4'] }],
  behavior: [
    { id: 'question-lines', source: 'Q.Vraag in html/generated/items/p004050*1.js', how: 'open the first question of every theme and level, and note the first spoken film that starts', reference: 'behavior/original/question-lines.json', port: 'behavior/port/question-lines.json', evidence: 'read from the item scripts' },
  ],
  cases: {
    'first-start': ['menu'], 'every-menu': ['menu', 'letters', 'colouring', 'puzzles-1', 'puzzles-2', 'puzzles-3', 'films', 'parents'], settings: ['parents-03'],
    'in-game-menu': none('the original has no pause or Escape menu, only the house, Miffy and the door in the bar on the left'), quit: ['leave', 'goodbye'], failure: ['answer-wrong', 'three-times-wrong', 'level-down'],
    result: ['answer-right', 'all-right-1', 'level-up', 'drag-right', 'puzzle-11-solved'], 'finished-game': none('the game has no completed state; the level is the only thing it remembers'), reward: ['all-right-1', 'all-right-2', 'all-right-3', 'all-right-4'],
    'full-list': none('no list of the game has more rows than fit'), 'longest-text': ['parents-02_1', 'parents-04', 'parents-12'], 'control-states': ['colouring-1-red', 'answer-right', 'parents-03'],
    'new-save': none("the game's own scripts store the level in cookies and run unchanged; the parents' page parents-03 shows the same starting level in both"), 'player-name': none('the game never asks for or shows a name'), sounds: ['question-lines'],
    'given-once': none('there are no prizes, unlocks or payments that are kept'), 'every-win': none('winning only moves the level up; nothing is owned'), 'shop-and-locks': none('everything is open from the start'), 'old-save': none('this is the first release of the port'),
    'unused-files': none('the original pages open every file themselves; files no page asks for are in docs/hidden-content.md'),
  },
}, null, 1) + '\n');
console.log(screens.length, 'screens');
