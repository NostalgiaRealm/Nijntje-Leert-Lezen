# Hidden and unused content

How this was found: every link, script address and Flash name in the pages, scripts and films of the disc was followed from the first
page (`original-game-decompiled/PAGES.md`). There is no developer menu, cheat or debug key in the scripts.

## Can be opened in the port

Settings, "Verborgen op de cd-rom". Closed by default; nothing changes in the normal game.

| Page | Content |
|---|---|
| `regular/p00410111.htm` | another closing screen, with music. No page leads to it |
| `generated/intraquesttest.html` | the makers' test page for the question engine |

## Only on the disc

| File | Why it is not offered |
|---|---|
| 210 spoken lines in `html/generated/media/` | no page or script names them. Kept in `game-data/`, left out of the download |
| `html/sw/`, `html/generated/sw/` | spare copies of the recordings: 363 of 510 are the same, the others are other takes. Nothing names the folders |
| `p00405013i.htm`, `…23i`, `…33i`, `…43i` | openings for level 3. The game goes straight to level 3, and `p00405013i` asks for a film that is not on the disc |
| `p0040502` to `p0040504_finalwrong.htm`, `p004050_finalgood.htm` | nothing links to them. One of them leads to a page that does not exist |
| `p004001.htm`, `p004101…`, `p003101…`, `p0030802.htm` | older pages; the first asks for a film that is not on the disc |
| `p0040601b.htm` to `p0040604b.htm` | unused copies of the film pages. The game opens the ones still named `p003060…` |
| `P_underlayer.htm`, `test.html`, `baloon_under.html`, `lib/web/` | empty or authoring files |
| Flash 6 installer (`flash_install/swflash.cab`) | third-party installer, left out of this repository. SHA-256 in `original-game-decompiled/README.md` |
