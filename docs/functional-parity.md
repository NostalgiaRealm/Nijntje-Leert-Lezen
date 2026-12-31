# Comparison with the original

What was checked, what differs from the 2003 CD-ROM and what is still open. Full parity is not claimed.

## What was played

| Activity | How | Where |
|---|---|---|
| Letters, theme 1, level 2 | five questions right, up a level | every browser and package below |
| Letters and first words, all twelve question sets | all right answers; levels 1 and 2 up a level, level 3 to the closing page | Chromium |
| Word jigsaws | all twelve solved | Chromium |
| Colouring | all four pictures, areas coloured, on to the menu | Chromium |
| Films | all four watched from start to end with sound | Chromium |
| Parents' pages, alphabet, leaving | opened, compared on pictures | Chromium |

Browsers and packages: Playwright Chromium, Firefox and WebKit, phone screens in Chromium and WebKit, Chrome on an Android emulator, the Linux
packages, and the Windows packages under Wine. Results per check: [validation.md](validation.md).

**Simulated mobile lines** (`tools/check-slow.mjs`, empty cache, opening film, menus, two questions with every line heard, 20 seconds of a film):

| Line | Browser | Sound heard | Lost | Film, 20 seconds |
|---|---|---|---|---|
| 4G: 70 ms, 12 Mbit/s | Chromium | 68 s | 0 ms | no stalls, starts after 14 s |
| 4G | Firefox | 68 s | 0 ms | no stalls, 14 s |
| 4G | WebKit | 68 s | 0 ms | no stalls, 14 s |
| 3G: 200 ms, 3 Mbit/s | Chromium | 67 s | 0 ms | no stalls, 32 s |

The time before the film starts includes the page that introduces it. A film is downloaded whole before it plays.

These are simulated lines on a local server, not a real phone on a mobile network.

**Not tested:** native Windows, macOS (never started), a real phone or tablet, Safari on Apple hardware, a real controller, a real printer.

## Deliberate differences

- A start screen with one button. Browsers allow sound only after a press.
- Added around the game: pause, skipping, a controller, a cursor for touch, settings. F9 hides all of it.
- The text of the parents' pages uses the visitor's own Arial-like font. Lines are 15 instead of 16 pixels high.
- The check for the Flash plug-in and its installer are left out. Ruffle plays the films.
- The door ends at the start screen instead of closing Internet Explorer.
- No vibration: the original has none, and no console version is known.

## Known limits

- Firefox private windows have no service worker, so the game cannot start there. The page says so.
- Safari can show a hairline between two pictures that touch, at window sizes that are not a whole multiple of 800 x 600.
- A small film, such as the green arrow, can show its own white background for about a tenth of a second when a page opens.
- After a press on an answer, the dot stands 1 or 2 pixels lower than in the original.
- Lines in the jigsaw pictures that are 201 pixels wide and shown at 200 can differ by one pixel.

## Open

The colours inside the four films: [validation.md](validation.md#unresolved).

## Left as it is on the disc

- "Three times wrong" does not start again within one visit. The script that resets it has its call commented out (inferred to be deliberate).
- Some page titles still say "nijntje speelt met cijfers", the name of the sister game.
- Pages and files nothing leads to: [hidden-content.md](hidden-content.md).
