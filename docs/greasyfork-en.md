> Chinese localization for the [Screeps](https://screeps.com) web client (`screeps.com/a`). A rewrite of the community script [HoPGoldy/screeps-chinese-pack](https://github.com/HoPGoldy/screeps-chinese-pack) (v1.3, last updated 2021), following everything the client gained since then: seasons lobby, arena, the power era, the new market, inventory pixelization and the runtime tab.

## What gets translated

- Top bar, left main menu, CPU / memory meters
- Overview, seasons overview, leaderboards, world map
- Room view: the object side panel, script / console / memory panels, display options, creep creation, replays
- Market: all / my / history orders, plus every resource name (minerals, bars, compounds, factory commodities)
- Inventory, tutorials 1–5, account settings, CPU page, messages, profile, registration and password reset

Terminology follows the [Chinese Screeps docs](https://screeps-cn.github.io/) (奥纯 / 克安 / 灵摩 / 仁笛 / 萃托 / 寇丁, 超能, etc.) rather than ad-hoc transliteration.

## What is left alone

The code editor, console output, the memory viewer, usernames, chat, `pre` / `code` samples and the news feed. Translating them only breaks copying and pasting.

## Usage

| Action | Effect |
| --- | --- |
| Click the dot in the bottom-right corner | Toggle localization (turning it off restores English completely) |
| `Alt + Shift + Z` | Keyboard toggle |
| `Alt + Shift + R` | Re-translate the current page |

The state is remembered across reloads. `__screepsZhPack.report()` in the console lists whatever English is still on screen — issues based on that are welcome.

## Known issues

- The new client bundles some sentences as "half sentence + number + half sentence"; translating the pieces separately reads badly, so those stay in English for now
- Page translators such as KISS-Translator can fight over the same text nodes; keep only one enabled

## License

MIT. Original script © HoPGoldy (huang puguang); v2 updates © gongfuture. Source on [GitHub](https://github.com/gongfuture/screeps-chinese-pack-continue).
