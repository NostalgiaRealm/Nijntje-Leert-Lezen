# Where to look

Paths are below `game-data/nl/`. `Q` is the question engine's state on each activity page.

| Question | Look in |
|---|---|
| How does the game start? | `html/regular/buitenfs_mainholder.htm` (resets the level cookies) → `p004010.htm` (opening) → `p004020.htm` → `binnenfs_home.htm` (bar and menu) |
| What does a menu button do? | the Flash script of that menu in `flash-scripts/`, then `PAGES.md`. Presses count only after the opening movement of the film |
| Which page opens for a letters picture? | `miffy_link` in `html/regular/p004050.htm`: the cookie `VastNiveau`, set on the parents' page `parents_03.htm`, 1 at every start |
| How is a question asked and judged? | `html/generated/p004050<theme><level>.htm` (its settings), `html/generated/items/` (one file per question) and `html/generated/lib/core/ext/` (the engine, by Reinder Nijhoff) |
| When does the level go up or down? | `html/generated/lib/core/ext/model/miffy_*.js`, `Q_NijntjeGem==5`: three or more of five right goes up, else down; from the third visit without that it goes to `Q_NijntjeDrieKeerFout` |
| Dragging a word or letter | `model/miffy_puzzle_to_hotspot.js` |
| Which spoken line plays? | the engine embeds `html/generated/media/<page><letters>.swf`; the film calls back when it ends |
| Miffy with the balloon | `html/regular/media/miffy_ball_*.swf` calls the page's `nijntje('playbal')`, which sends `def_sideani_baloon*.swf` to its label |
| Jigsaws | `p004080<level><n>.htm`, `model/miffypuzzle.js`: the last four scores decide the level |
| Colouring | `p004070<n>.htm`, `model/miffy_color.js` |
| Printing | `p004050<theme>_finalgood.htm` → `colorme<n>.htm`, which calls the browser's own print |
| Films | `html/regular/p003060<n>b.htm` (the name was not changed from the sister game) |
| Leaving | `end_short.htm` (stay or go) and `end.htm` |

Keep apart: what the pages say (confirmed), what the port adds (`source/`), and what is only inferred. A fault in the port is looked for
in the original page first; the port runs these files unchanged.
