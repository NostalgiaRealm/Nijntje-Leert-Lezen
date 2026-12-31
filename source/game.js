// Nijntje Leert Lezen (2003): everything the general layer has to know about this game.
export const SIZE = [800, 600];
export const EDITIONS = { nl: { name: 'nederlands', title: 'Nijntje Leert Lezen' } };
export const FIRST = 'html/regular/buitenfs_mainholder.htm';
export const MENU = ['main', 'html/regular/p004040.htm']; // The house in the bar on the left.
// Pages without a spoken line of their own that can still be skipped, and where that leads: the same place as their end.
const NEXT = {
  'p004010.htm': 'p004020.htm', // The opening film.
  'p00410111.htm': 'binnenfs_home.htm', // Hidden closing screen: back to the menu.
  'end.htm': 'end_short.htm', // The goodbye, as the disc's own skip button there.
  // The films' second page kept the name of the sister game (p0030…); an unused copy is called p0040….
  ...Object.fromEntries([1, 2, 3, 4].flatMap((n) => [[`p004060${n}a.htm`, `p003060${n}b.htm`], [`p003060${n}b.htm`, '../generated/p004060.htm']])),
};
export const skipTo = (page) => NEXT[page] || null;
// Where nothing else can be pressed, a press anywhere skips too.
export const onlyWatch = (page) => /^p004010\.htm$|^p00410111\.htm$|^p004060\da\.htm$/.test(page);
// Places where Internet Explorer divided tables or lines in another way: measured in the running original (docs/screens.json).
export const LAYOUT = {
  ...Object.fromEntries([1, 2, 3, 4].map((n) => [`p003060${n}b.htm`, 'a img { position: relative; top: 7px }'])), // Its empty lines were a little taller.
  'parents_01.htm': 'td[height="5"] { height: 24px } td[height="49"] { height: 62px }', // Spread over all rows, not only the last.
  'parents_02_1.htm': 'td[width="45"] img[src*="left_icon"] { position: relative; left: -44px }', // It divided the two columns differently.
  'parents_06b.htm': 'img[src*="left_icon"] { position: relative; left: -431px }', // The arrow stood below the pictures.
  // The films of the balloon and of Miffy walking have a background of their own, which shows as a hairline at sizes that are not a whole multiple. The page has the film's own colour.
  ...Object.fromEntries([1, 2, 3, 4].flatMap((t) => [1, 2, 3].map((l) => [`p004050${t}${l}.htm`, 'ruffle-embed[height="340"], ruffle-embed[height="125"] { clip-path: inset(3px) }']))),
};
// Pages on the disc that nothing in the game leads to (docs/hidden-content.md).
export const HIDDEN = [
  { page: 'html/regular/p00410111.htm', whole: true, nl: 'Ander slotscherm met muziek' },
  { page: 'html/generated/intraquesttest.html', nl: 'Testpagina van de makers' },
];
