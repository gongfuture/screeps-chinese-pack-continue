# 更新日志

## 2.0.1 — 2026-12-12

修卡顿。

- **选择器规则改为节流执行**（最快 300ms 一次）。原来每个 DOM 变更批次都会对全文档跑 60 多个 `querySelectorAll`，房间页一秒几十次变更，直接掉帧；现在按时间节流
- **忽略自己写入造成的 mutation**。翻译写回文本会再次触发 MutationObserver，形成"自己吵自己"，现在给写入内容打标记，观察者直接跳过
- **跳过标记为不翻译的子树**（`data-zh-ignore`），不再对它们做收集和处理
- `stats().perf` 新增 `flushes` / `avgFlushMs` / `avgSelectorMs` 等计数，卡了能直接看是扫描慢还是选择器慢
- 补 `Store` / `Empty` 等房间面板文案

实测（~1800 个节点的房间页）：单次批量处理 0.05ms，选择器规则一次 0.8ms，且每秒最多跑 3 次。

## 2.0.0 — 2026-12-12

对照 2021 年的 v1.3 重写，跟进官方这几年的界面改动。

### 引擎

- 文本改为**原地修改** `Text.data`，不再替换节点：Angular 的绑定和动态内容（数字、倒计时、列表刷新）不再被破坏
- 新增**属性翻译**：`placeholder` / `title` / `aria-label` / `alt`
- 词典匹配改为「全局词典 + 页面词典覆盖」，避免官方改路由后整片失效
- 精确匹配走 Map（O(1)），正则单独一层；翻译过的条目不再被移除，重复出现的词也能翻
- MutationObserver 改为按帧批量处理，`,` `attributeFilter` 只监听需要翻译的属性
- 新增开关（右下角圆点 / `Alt+Shift+Z`）、关闭时**完整还原英文**、`Alt+Shift+R` 重翻
- 新增 `window.__screepsZhPack` 调试接口：`stats()` / `report()` / `refresh()` / `disable()`
- 黑名单改为选择器集合（代码、控制台、内存、聊天、用户名、`pre` / `code`、contenteditable）

### 词典

- 保留 v1 的 800+ 条译法（`src/pages/`），术语与社区文档保持一致
- 新增 400+ 条，覆盖 2021 年后的新界面：赛季总览、竞技场、生存、Power 时代、Pixel 化商店、新市场、账号运行时代、新排行榜说明、校验提示等
- 模板文案覆盖 97.6%（462 条中剩 11 条，多为 `&times;` 这类符号）、属性提示 32/32、app2 bundle 文案 87.4%

### 工程

- 构建从 rollup 2 + TS 4.0 换成 esbuild + TS 5，构建时间 20ms 级
- 测试改为 vitest + jsdom，**直接跑构建产物**（10 个用例：文本/属性/正则/黑名单/动态插入/还原/重复注入）
- 新增离线覆盖率工具：`dev/extract-templates.mjs`、`dev/export-dict.mjs`、`dev/coverage.mjs`、`dev/check-templates.mjs`
- 新增 `dev/serve.mjs`，带 CORS 的本地静态服务器，方便在浏览器里注入调试
- 产物同时输出 `dist/screeps-chinese-pack.user.js` 和 `dist/main.js`（兼容旧发布仓库）

## 1.3 — 2021-04-14

HoPGoldy/screeps-chinese-pack 的最后一个版本。
