# 更新日志

## 2.1.3 — 2026-12-13

- 中文环境显示的标题改成 **Screeps 汉化（续）**，一眼看出是续作；英文名同步为 `Screeps Chinese Pack (continued)`
- 从 [zkl2333 的 screeps-chinese-pack](https://github.com/zkl2333/screeps-chinese-pack)（Greasy Fork 589620，同为 MIT、同一份老底子）借来 **157 条**我们没有的文案：服务器维护提示、订阅与点数兑换、端口传送门、结构解说、通知间隔、论坛发帖限制等
- 就地修掉 27 条中文里还夹着英文的译文：`Spawn` → 母巢、`Suicide` → 自毁、`View memory` → 查看内存、`Structure:` → 建筑：、`Power processed` → 超能处理量、`Inter-shard Portal` → 跨位面传送门、`Upscaling` → 升采样……（他们的措辞比 v1 的「自杀 suicide」「查看 memory」干净）
- 术语统一：他们的「镜面」按我们的口径改成「位面」，「守卫巢穴」→ 守护者巢穴
- 模板覆盖率：app2 87.7% → **88.8%**，词典 1320 → 1477 条精确匹配

## 2.1.2 — 2026-12-12

- 补 `docs/img/room.jpg`、`docs/img/market.jpg` 两张截图，README 与 Greasy Fork 脚本页都引用
- Greasy Fork 自己不支持上传图片，所以走 raw 地址引用

## 2.1.1 — 2026-12-12

- 更名：仓库 → `gongfuture/screeps-chinese-pack-continue`，脚本 `@name` → `screeps-chinese-pack-continue`，和原仓库区分开（这是续作，不是原版）
- ⚠️ 脚本标识（`@name` + `@namespace`）变了，油猴会把它当成另一个脚本：装新版前先把旧的 `screeps-chinese-pack` 删掉，否则两个会同时注入、重复翻译
- 仓库地址同步写进 `@homepageURL` / `@supportURL` / package.json / 文档 / Greasy Fork 的同步链接

## 2.1.0 — 2026-12-12

- 发布到 Greasy Fork：补 `@homepageURL` / `@supportURL` / `@compatible`，加 `@name:zh-CN` / `@name:en`（中文环境显示「Screeps 汉化」）
- 新增 `docs/GREASYFORK.md`：导入 URL、发布流程、脚本页文案
- 脚本页附加信息改为从仓库 `docs/greasyfork-zh.md` 同步

## 2.0.6 — 2026-12-12

- 商品名统一到同一套译法：`Microchip` 微芯片、`Machine` 整机（避开产业链名「机械」）、其余沿用 导线/开关/晶体管/电路/装置/细胞/粘液/组织/肌肉/类器官/生物体/冷凝液/浓缩液/提取液/精魂/散发物/精华
- 结构名对齐中文文档：`Power Bank` → **超能宝库**、`Power Spawn` → **超能母巢**（文档原文就是这两个名字）
- `ops` 保留英文：文档里也是「100 点 ops 资源」
- 资源译名断言扩到 19 条

## 2.0.5 — 2026-12-12

- **资源译名改成照抄社区中文文档**（<https://screeps-cn.github.io/resources.html> 的「矿物中译名」表），不再自己音译：奥纯（Utrium）、克安（Keanium）、灵摩（Lemergium）、仁笛（Zynthium）、萃托（Catalyst）、寇丁（Ghodium）、氢氧（Hydroxide）、仁克（Zynthium Keanite）、奥灵（Utrium Lemergite）；化合物按文档规律「氢化X / 氧化X、X酸 / X碱、萃X酸 / 萃X碱」
- 商品沿用文档里的中文：金属 / 生物质 / 硅 / **迷雾**（之前是「雾」）
- 术语统一：power → **超能**（Power Creeps → 超能 creep、Power Rank → 超能排名、Power points → 超能点）
- 测试新增 16 条资源译名断言，以后改词典改错了会直接红

## 2.0.4 — 2026-12-12

- `enable(persist?)` / `disable(persist?)` 支持不写 `localStorage`，调试和自动化测试用，避免测试动作把用户自己的开关关掉
- 版本号 2.0.4

## 2.0.3 — 2026-12-12

补市场 / 库存。

- **市场资源名全部汉化**：一级矿物（氢、氧、乌特里姆、勒默基姆、基尼姆、锌锡姆、催化剂、戈迪姆）、矿物锭、化合物（氢化物 / 酸 / 氧化物 / 碱化物 / 催化形态，用正则按「元素 + 后缀」生成，不是逐条硬写）、工厂商品（金属、生物质、硅、雾、净化剂、电池、氧化剂、还原剂、导线、电路、装置等 30 多种）
- **库存页**：像素化进度、怎么获得像素、按主题筛选、全选、转换为像素、Steam 库存 / 社区市场 / 拖拽转移等
- 把真机上抓到的未翻译清单固化成 `dev/fixtures/harvest-*.txt`，`dev/coverage.mjs` 会把它当回归基线一起核对（现在 100 条全过）
- 词典规模：1033 条精确 + 37 条正则 + 62 条选择器规则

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
