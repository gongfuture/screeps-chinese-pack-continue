# screeps-chinese-pack-continue

[![Greasy Fork](https://img.shields.io/badge/Greasy%20Fork-install-blue.svg)](https://greasyfork.org/en/scripts/610436-screeps-chinese-pack-continue)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

A Simplified Chinese localization userscript for the Screeps web client (screeps.com/a).

This is a rewrite and continuation of the community script [HoPGoldy/screeps-chinese-pack](https://github.com/HoPGoldy/screeps-chinese-pack) (v1.3, last updated in 2021), updated for everything the official client gained since then: seasons lobby, arena, power era, the new market, the runtime tab, pixelization shop, and so on.

## Install

### From Greasy Fork (recommended)

Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/), then hit **Install this script** on:

<https://greasyfork.org/en/scripts/610436-screeps-chinese-pack-continue>

### Straight from GitHub

```
https://raw.githubusercontent.com/gongfuture/screeps-chinese-pack-continue/main/dist/screeps-chinese-pack.user.js
```

Both routes ship the same code — do not install both.

Then reload <https://screeps.com/a/>: a `中` dot in the bottom-right corner means it is active, and `__screepsZhPack.stats().version` in the console prints the running version.

## Usage

| Action | Effect |
| --- | --- |
| Click the `中` dot | Toggle localization on/off (turning it off restores English) |
| `Alt + Shift + Z` | Same as above |
| `Alt + Shift + R` | Re-translate the current page |

Debug API (browser console): `__screepsZhPack.stats()`, `.report()`, `.refresh()`, `.disable()`.

## What is not translated on purpose

Code editor, console output, the memory viewer, usernames, chat, `pre`/`code` samples and news feeds. Translating them only breaks copying and pasting.

## Development

```bash
npm install
npm run build     # -> dist/screeps-chinese-pack.user.js
npm test          # jsdom integration tests against the built bundle
npm run typecheck
```

Coverage tooling lives in `dev/` — see the Chinese README for the full workflow.

## License

MIT. Original work © 2020 huang puguang (HoPGoldy); v2 updates © 2026 gongfuture. See [LICENSE](LICENSE).
