# screeps-chinese-pack

A Simplified Chinese localization userscript for the Screeps web client (screeps.com/a).

This is a rewrite and continuation of the community script [HoPGoldy/screeps-chinese-pack](https://github.com/HoPGoldy/screeps-chinese-pack) (v1.3, last updated in 2021), updated for everything the official client gained since then: seasons lobby, arena, power era, the new market, the runtime tab, pixelization shop, and so on.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or Violentmonkey).
2. Open:

```
https://raw.githubusercontent.com/gongfuture/screeps-chinese-pack-continue/main/dist/screeps-chinese-pack.user.js
```

3. Reload https://screeps.com/a/ — a green `中` dot appears in the bottom-right corner when it is active.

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
