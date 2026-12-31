# What the next port can use

This port took its general parts from *Nijntje Speelt met Cijfers* (GitHub `NostalgiaRealm/Nijntje-Speelt-met-Cijfers`, `docs/reuse.md` there has the
part list and the copy command). They are newer here: **start a new port of a page-and-Flash disc from this repository**, with that same command.

## Changed in the general layer

| Part | Change |
|---|---|
| `source/cdweb/compat.js` | `TGotoLabel` for a Flash object. Ruffle has no such function, and the page library showed its error on screen. The film is loaded again without the `stop()` of its first frame, then once more as it was |
| `source/cdweb/compat.js` | skipping a spoken line also stops it when the film is wider than 20 pixels and not in `#Q_Tip`: the film is recognised by its address |
| `source/cdweb/host.js`, `source/web/main.js` | a film that does not play from memory (mp4 in WebKit on Linux) plays from its own address. WebKit on Linux takes the address first: trying the memory first could crash the tab. `tools/check-films.mjs` opens every film. Both from *Nijntje Speelt met Cijfers* |
| `tools/check-slow.mjs` | sound and film on simulated 4G and 3G: counts holes at every buffer Ruffle hands to the speaker; `--block` proves that the check can fail |
| `tools/build.mjs` | `asked`: leaves out recordings that no page or script names (14.5 MB here) |
| `tools/build.mjs` | an alias in `extra` for a file whose name the disc misspells |
| `source/web/` | a start screen with one button for a disc with one language |
| `tools/player.mjs` | presses on after a jigsaw that waits for it at the end |
| `tools/player.mjs` | uses the kit's own `sleep`, so `check-installed.mjs firefox` works |
| `tools/check-play.mjs` | after a jigsaw, waits for the menu of the level: the page before it goes on by itself |
| `tools/original/tour.htm` | goes on after 10 seconds when a page never finishes loading |

## Learned here

- `git push` of 170 MB to GitLab hung for hours without a message. `git -c http.version=HTTP/1.1 -c http.postBuffer=536870912 push` took 12 seconds. Use a time limit.
- Compare `param movie` with `embed src` on every page: Internet Explorer read the first, Ruffle reads the second inside an `object`. Two pages differed.
- `intraQuest` has two versions: the engine is in `lib/core/ext/` here and in `lib/dynapi/ext/` in the sister game. The patterns for `Q` are the same.
- Look inside HTML comments before calling a link broken. All broken links here were in comments or on pages nothing leads to.
- Flash 6 on the Windows 98 PC: unpack `swflash.cab` on the test ISO and run `regsvr32 d:\fl\flash.ocx`. The ISO must keep that path.
- 800 x 600 on that PC: `control desk.cpl,,3`, `h`, Tab, Right, Return, Return, and Yes. The original refuses to start at 640 x 480.
- Park the emulated PC's pointer, then look where it really ended before writing the comparison's `ignore` box.
- A film with its own background colour shows a line at sizes that are not a whole multiple: `clip-path: inset(3px)` in `LAYOUT`. Look at a phone-sized picture.

## Also with this page system

*Miffy's World of Colours and Shapes* (https://archive.org/details/miffys-world, English) has the same structure with pages `p0070…`.
It was only looked at, not run.
