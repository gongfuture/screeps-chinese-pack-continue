这个仓库是由大肥鱼帮我整得，在还在玩这个游戏的时间里应该会对所有issue都做处理
我自己也会用这个脚本，所以应该不会出现大问题

---

# screeps-chinese-pack-continue

[![Greasy Fork](https://img.shields.io/badge/Greasy%20Fork-%E5%AE%89%E8%A3%85-blue.svg)](https://greasyfork.org/zh-CN/scripts/610436-screeps-chinese-pack-continue)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Screeps 网页客户端（screeps.com/a）的简体中文汉化油猴脚本。

原仓库 [HoPGoldy/screeps-chinese-pack](https://github.com/HoPGoldy/screeps-chinese-pack) 2021 年停更，这个仓库是它的续作：历史从原作者第 170 个提交接上，之后的改动都在上面。

![房间界面](docs/img/room.jpg)

![市场里的资源名](docs/img/market.jpg)

## 现在翻到什么程度

以下数字是对着**官方页面里的文案**实测出来的，不是估的：

| 范围 | 覆盖 |
| --- | --- |
| AngularJS 模板里的界面文案（99 个模板，462 条） | 451 / 462（97.6%） |
| 输入框 / 按钮的属性提示（placeholder、title 等） | 32 / 32 |
| 新客户端（app2）bundle 里的文案（357 条） | 312 / 357（87.4%，没翻的大多是被拆成半句的碎片，见下） |

已经能用的界面：

- 顶栏、左侧主菜单、右下角 CPU / 内存条
- 总览、赛季总览、世界地图入口、排行榜
- 房间界面：右侧对象面板（creep / 建筑 / 资源 / 废墟 / 旗帜）、底部脚本-控制台-内存面板、显示设置、创建 creep、回放
- 市场：全部订单、我的订单、历史、资源详情、下单/改价/续期
- 库存（装饰 / 像素化）、教程 1~5、账号设置（邮箱、密码、徽章、令牌、运行时代、订阅）、CPU 页、消息、个人资料、注册/找回密码

**故意不翻**的地方（翻了只会帮倒忙）：

- 代码编辑器、控制台输出、Memory 面板（`.ace_editor`、`.console-messages-list`、`.memory-content`）
- 玩家自己起的内容：用户名、聊天、旗帜名
- `pre` / `code` 里的示例代码
- 新闻流这类外部内容

## 安装

### 方式一：Greasy Fork（推荐）

1. 装 [Tampermonkey](https://www.tampermonkey.net/)、[Violentmonkey](https://violentmonkey.github.io/) 这类用户脚本管理器
2. 打开脚本页点「安装此脚本」：

**<https://greasyfork.org/zh-CN/scripts/610436-screeps-chinese-pack-continue>**

装上去的脚本会从 Greasy Fork 自动更新（仓库这边一推，油叉经 webhook 同步，你再点一下「检查脚本更新」就行）。

### 方式二：直接从 GitHub 装

打开下面这个链接，油猴会弹出安装页：

```
https://raw.githubusercontent.com/gongfuture/screeps-chinese-pack-continue/main/dist/screeps-chinese-pack.user.js
```

> 这条走的是仓库产物，更新跟着 GitHub 走，和 Greasy Fork 那份是同一份代码，**两个不要同时装**。

### 生效确认

打开或刷新 <https://screeps.com/a/>，右下角出现一个「中」字小圆点就是生效了。控制台执行 `__screepsZhPack.stats().version` 能看到当前版本号。

### 方式三：手动粘贴

打开油猴面板 → 新建脚本 → 把 `dist/screeps-chinese-pack.user.js` 的全部内容粘进去 → Ctrl+S 保存。

## 用法

| 操作 | 说明 |
| --- | --- |
| 点右下角的「中」 | 开关汉化；关掉时会**还原成英文**，不会留下半中半英 |
| `Alt + Shift + Z` | 同上，键盘开关 |
| `Alt + Shift + R` | 用最新词典重翻当前页面 |

开关状态存在 `localStorage['screeps-zh-pack:enabled']`，刷新和重开标签页都会记住。

页面上还挂了一个调试接口（F12 控制台可用）：

```js
__screepsZhPack.stats()      // { rules, translated, nodes }
__screepsZhPack.report()     // 当前页面还没翻到的英文 { 文案: 标签名 }
__screepsZhPack.refresh()    // 重翻当前页
__screepsZhPack.disable()    // 关
__screepsZhPack.version
```

`report()` 是用来补词典的：打开某个还没翻好的界面，跑一下它，就能拿到该补哪些词。

## 和旧版（v1.3）的差别

旧版能用，但它的实现方式在现在的客户端上会咬人，所以引擎重写了：

1. **原地改文本节点，而不是替换节点。** 旧版把文本节点整个换成新节点，Angular 手里的引用就成了孤儿——之后模型再变，页面上也不会跟着变（所以旧版只能靠 `dontTranslate` 把动态区域整个放弃掉）。v2 直接改 `Text.data`，绑定还在，数字和倒计时照样动。
2. **翻译属性。** placeholder、title、aria-label、alt 一起翻，输入框和悬浮提示不再是英文。
3. **词典改成「全局 + 页面覆盖」。** v1 是纯按 hash 分页，官方一改路由就整片失效；v2 默认全局生效，只在有歧义的地方才用页面词典覆盖。
4. **用完不删。** 旧版为了性能，翻译过的条目会从待翻译队列里删掉，导致同一个词第二次出现（列表、弹窗）就漏翻。v2 用 Map 查表，条目一直在。
5. **能关、能还原、能自检。** 开关、还原、`report()` 都是新加的。
6. **词典补了 400+ 条。** 主要是 2021 年之后新加的东西：赛季总览、竞技场、Power 时代、Pixel 化商店、新市场、账号运行时代、新的排行榜说明等。

## 开发

```bash
npm install

npm run build       # 打包到 dist/screeps-chinese-pack.user.js（同时复制一份 dist/main.js）
npm run dev         # 监听构建
npm run typecheck   # tsc 类型检查
npm test            # jsdom 集成测试（真的跑构建产物）
```

### 目录

```
src/
├─ main.ts              入口：启动、开关、快捷键、对外 API
├─ config.ts            语种、黑名单选择器、存储键、热键
├─ core/
│  ├─ helpers.ts        词典里用的小工具（dontTranslate / translateMultiple）
│  ├─ store.ts          规则表（精确 Map + 正则 + 选择器），按 hash 装载
│  ├─ engine.ts         翻文本、翻属性、跑选择器规则、还原
│  └─ observer.ts       MutationObserver + 路由变化 -> 重新装载词典
├─ dict/
│  ├─ index.ts          词典汇总（全局词典在前，页面词典在后覆盖）
│  ├─ common.ts         通用按钮/字段/状态/单位
│  ├─ lobby.ts          主菜单、赛季、竞技场、生存、Power
│  ├─ room-extra.ts     房间面板、创建 creep、Power 技能说明
│  ├─ market-extra.ts   市场
│  └─ account-extra.ts  账号、订阅、CPU、注册、消息
└─ pages/               v1 的页面词典（原样保留，按 hash 生效）
```

### 词典怎么写

```ts
// 普通文本：英文原文 -> 中文
{ 'en-US': 'Close', 'zh-CN': '关闭' }

// 带变量的句子：正则会拿到「去掉首尾空白后」的文本
{
    'en-US': /^(\d+) rooms?$/,
    'zh-CN': (text: string) => text.replace(/^(\d+) rooms?$/, '$1 个房间')
}

// 属性：selector + attr（在元素匹配时翻译该属性）
{ selector: 'input.x', attr: 'placeholder', 'en-US': 'Search', 'zh-CN': '搜索' }

// 干脆不要翻的区域
dontTranslate('.some-player-content')

// 复杂元素：自己处理
{
    selector: 'div.tooltip-inner',
    'zh-CN': (el: HTMLElement) => { el.innerHTML = '...' }
}
```

匹配顺序：**精确匹配优先，正则其次**；同一条英文在页面词典里出现时会覆盖全局词典。

### 怎么核对覆盖率

仓库里带了两个开发者脚本，用来量化「官方页面里还有多少英文没翻」：

```bash
# 1. 把官方模板抓下来（开发期做过一次，产物在 .research/tpl，不入库）
node dev/extract-templates.mjs <模板目录> dev/out/templates.json

# 2. 导出当前词典
node dev/export-dict.mjs

# 3. 出报告：模板文案、属性、app2 bundle 文案各差多少
node dev/coverage.mjs

# 4. 用 jsdom 真跑一遍模板，看渲染后还剩多少英文
node dev/check-templates.mjs
```

`dev/serve.mjs` 是个带 CORS 的小静态服务器，用来在浏览器控制台里直接注入构建产物调试：

```js
const code = await (await fetch('http://127.0.0.1:8751/screeps-chinese-pack.user.js')).text()
const s = document.createElement('script'); s.textContent = code; document.head.appendChild(s)
```

## 已知问题

- **app2 那层还有碎片没翻。** 官方新客户端把一句话拆成「半句 + 数字 + 半句」渲染，静态词典只能逐段翻，逐段翻出来语序会怪，所以宁可先留英文。这类要在 `dict/` 里加 `selector` 规则，对父元素整体处理。
- **聊天/用户名保持原样**是故意的：翻译别人的话没有意义，还会破坏复制粘贴。
- **赛季倒计时等纯数字区域**不翻。
- 和页面翻译类扩展（如 KISS-Translator）同时开启时，两边可能互相覆盖，建议只留一个。

## 致谢与许可

- 原始脚本：[HoPGoldy/screeps-chinese-pack](https://github.com/HoPGoldy/screeps-chinese-pack)（MIT），以及同源的 [screeps-cn/screeps-chinese-pack](https://github.com/screeps-cn/screeps-chinese-pack)
- 部分文案借自 [zkl2333/screeps-chinese-pack](https://github.com/zkl2333/screeps-chinese-pack)（MIT，同一份老底子的另一个续作）：服务器维护、订阅兑换、传送门、结构解说等 157 条，另有一批措辞比 v1 干净的修订
- 术语来源：[Screeps 中文文档](https://screeps-cn.github.io/)——矿物名（奥纯 / 克安 / 灵摩 / 仁笛 / 萃托 / 寇丁）、化合物规律、超能（power）等都以它为准，不做自行音译
- 本仓库沿用 MIT 许可，见 [LICENSE](LICENSE)

Screeps 是 Artem Zatsepin 的作品，本项目与官方无隶属关系。
