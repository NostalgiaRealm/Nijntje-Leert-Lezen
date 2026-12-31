# The original, taken apart

*Nijntje Leert Lezen*, 2003, Dutch. The game is not a program. It is a set of web pages with JavaScript, and Flash films with small
scripts of their own, shown full screen in Internet Explorer. No edition in another language was found.

| Folder or file | What |
|---|---|
| [PAGES.md](PAGES.md) | every page: what it shows, its scripts, where it leads |
| [files.tsv](files.tsv) | every file of the disc in this repository with its SHA-256 |
| `../game-data/nl` | the pages, scripts, pictures and Flash films themselves, readable as they are |
| `flash-scripts/nl` | the scripts inside the Flash films, 490 files, exported with JPEXS FFDec |
| `original/nl` | the starter program and root files of the disc |
| `decompiled/`, `inventory/` | the starter program in Ghidra: C, assembly, tables |
| `scripts/` | how this was made |

[LLM_GUIDE.md](LLM_GUIDE.md) says where each behaviour lives.

## The program on the disc

`autorun.exe` opens `index.html`. All 26 functions were found and decompiled. The file is byte for byte the same as on the disc of *Nijntje
Speelt met Cijfers*, so its Ghidra result was taken from that port. The port does not run it. The pseudocode is machine-made and was not
compiled again.

## Left out

The installer of Macromedia's Flash 6 player and the four AVI films (the port has them as MP4 and WebM in `game-data/films`).

```text
0e24a0a290d06509d052205aca3dcd1b70d46f388c61da3fe5f587767ef8e741  flash_install/swflash.cab
```
