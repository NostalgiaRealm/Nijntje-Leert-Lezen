# Validation

How to repeat each check, and the results of 31 December 2026 for 1.0.1. Start everything that can sound through `quiet-audio` (AGENTS.md).
"Passed" covers what the check does and no more. Summary and differences: [functional-parity.md](functional-parity.md).

The kit checks play the same round: main menu, letters, theme 1, the first film skipped, five questions right, the step up in level, a
changed setting, everything closed and opened again.

| Check | Command | Result |
|---|---|---|
| Browsers | `node tools/kit/check-browsers.mjs` | passed in Playwright Chromium, Firefox and WebKit |
| Installed browsers | `node tools/kit/check-installed.mjs chrome`, and `firefox` | passed in Chrome 159 and Firefox 162 on Fedora |
| Phone screens | `check-browsers.mjs --engines webkit,chromium --phone`, turned halfway | passed |
| Controls | `node tools/check-controls.mjs` | 32 of 32 in Chromium: touch cursor, simulated controller, pause with silence, skip with the voice stopping, F9, printing one page, leaving and starting again |
| Activities to the end | `node tools/check-play.mjs` | 67 of 67: 12 question sets, 12 jigsaws, 4 colouring pictures to their end, 39 other pages opened |
| Films | watched by a script that took a picture every 20 seconds | all four from start to end, with sound, then on to the next page |
| Films start | `node tools/check-films.mjs`, and `--refuse` | all four in Chromium, Firefox and WebKit; also with the film in memory made unusable |
| Screens | `npm run check:screens` | 85 screens compared with the original, see below |
| Busy server | `node tools/kit/check-limit.mjs` | played through with 8 requests per 4 seconds: 429, 429 with `Retry-After`, 503; and with answers cut in half. 10 requests to the start screen and 33 in all without a limit |
| Website update | `node tools/kit/check-upgrade.mjs --old … --new dist/web` | from 1.0.0 to 1.0.1: 30 of 30 in Chromium |
| Speed | `node tools/kit/check-speed.mjs` | 0.46 ms of processor time per picture (4 ms or less is enough); memory level at 17 MB over repeated play. The computer was not quiet (43% busy) |
| Sound on a slow line | `node tools/check-slow.mjs`, `--engine firefox`, `webkit` | 5 of 5 on 4G in Chromium, Firefox and WebKit and on 3G in Chromium: 0 ms of sound lost. With blocking reads put in (`--block`, 3G) it lost 8 seconds and failed, as it should |
| Android | `node tools/kit/check-android.mjs` | passed in Chrome 159 on an Android 15 emulator with real taps: five questions, phone turned, closed and opened again |
| Linux packages | `node tools/kit/check-app.mjs --exe FILE` | 6 of 6 for the tar.gz and the AppImage; nothing asked from outside the app |
| Windows packages | `tools/kit/check-wine.sh SETUP ZIP NEW_FOLDER` | setup and zip under Wine 11.23: visible first screen at both cold starts, the round played, closed and played again with the setting kept |
| macOS packages | made by `tools/kit/dist-mac.mjs` | signatures and contents compared. **Never started** |

## Screens

The CD-ROM ran in Internet Explorer 5 with its own Flash Player 6 on Windows 98 (86Box, 800 x 600, 16-bit colour). `tools/original/tour.htm`
walked past the screens, and `tour.mjs` past the same screens in the port. For pages that move, the port took a series and
the picture of the same moment was kept. `docs/screens.json` lists every screen, its pictures and each deliberate difference.

Found and corrected this way: the spread of the icons on the parents' first page and an arrow in the wrong column on two others. Four jigsaws
were photographed again: their example picture had come out garbled on the emulated PC, once, while the file on the disc is whole.

## Found while playing

- A balloon that should rise beside the questions stood still, and the page library showed "TGotoLabel is not a function". Ruffle cannot be sent to
  a label from outside; `source/cdweb/compat.js` now does that.
- Skipping a spoken line went on to the next step, while the voice went on talking. It stops now.
- `p00405032.htm` names one film with a typing mistake. The build adds the film under that name too.
- A thin coloured line showed at the right on phones: the edge of the film in which Miffy walks. Seen on the Android emulator. Three pixels of its edge
  are now left out.
- In WebKit on Linux the films stayed black: that browser plays no mp4 from memory. The film now plays from its own address when the copy in memory
  fails. WebKit also asks for one press on the film when the last press was too long ago.

- That first attempt, with the film in memory tried first, could still crash the tab in WebKit on Linux: 3 of 4 tabs within 14 film changes in 1.0.0, measured
  after it was published. Since 1.0.1 those browsers take the address first: no crash in 120 changes. Other browsers keep the order.

Repeated on the files of 1.0.1: browsers, phone screens, controls, busy server, slow line, films, the update from 1.0.0, Linux and Windows packages.
Not repeated since the film changes: Android, installed browsers, screens, speed, every activity to its end.

## Unresolved

The colours inside the four films. The port shows the colours that FFmpeg decodes from the disc's Cinepak files. On the emulated Windows 98 PC
they were a little different. The sister game showed the same; it points to the emulated video card. That was not proven.
