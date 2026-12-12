# Greasy Fork 发布信息

发布方式：**从 URL 导入并同步**，GitHub 仓库是唯一事实来源。

- 导入 URL：`https://raw.githubusercontent.com/gongfuture/screeps-chinese-pack-continue/main/dist/screeps-chinese-pack.user.js`
- 之后每次发版：改 `package.json` 的 version → `npm run build` → 提交推送，Greasy Fork 会在同步时把新版本拉过去
- 注意：Greasy Fork 会剥掉 `@updateURL` / `@downloadURL`，所以从 Greasy Fork 安装的脚本只会从 Greasy Fork 更新，这是它的规则，不用管

## 脚本页「附加信息」（覆盖安装、功能、已知问题）

```markdown
## 这是什么

把 [Screeps](https://screeps.com) 网页客户端（`screeps.com/a`）的界面汉化。基于社区旧版
[HoPGoldy/screeps-chinese-pack](https://github.com/HoPGoldy/screeps-chinese-pack)（v1.3，2021 年停更）重写，
跟进这几年的新界面：赛季大厅、竞技场、超能时代、新市场、库存像素化、账号运行时代。

## 翻了什么

- 顶栏、左侧主菜单、CPU / 内存条
- 总览、赛季总览、排行榜、世界地图
- 房间界面：右侧对象面板、脚本 / 控制台 / 内存面板、显示设置、创建 creep、回放
- 市场：全部订单 / 我的订单 / 历史、资源名（矿物、矿物锭、化合物、工厂商品）
- 库存、教程 1~5、账号设置、CPU 页、消息、个人资料、注册 / 找回密码

术语以 [Screeps 中文文档](https://screeps-cn.github.io/) 为准（奥纯 / 克安 / 灵摩 / 仁笛 / 萃托 / 寇丁、超能等），不自行音译。

## 不翻什么

代码编辑器、控制台输出、Memory 面板、用户名、聊天、`pre` / `code` 里的示例代码、新闻流。
这些翻了只会破坏复制粘贴。

## 用法

- 右下角的小圆点：点击开关汉化（关掉会完整还原英文）
- `Alt + Shift + Z`：开关
- `Alt + Shift + R`：用最新词典重翻当前页面
- 控制台可用 `__screepsZhPack.report()` 列出当前页还没翻的英文，欢迎按这个提 issue

## 已知问题

- 新客户端（app2）里有些文案被拆成「半句 + 数字 + 半句」，逐段翻会语序不通，这类先留英文
- 和页面翻译类扩展（如 KISS-Translator）同时开启可能互相覆盖

## 许可

MIT。原始脚本版权归 HoPGoldy（huang puguang），本版更新归 gongfuture。
```

## 截图准备

两张就够：

1. 房间页（右侧面板 + 底部三个 tab 都是中文）
2. 市场页（资源名一列中文：奥纯 / 灵摩 / 仁笛 / 克安 / 萃托）

截图里不要出现别人家的房间签名、私聊之类的东西（当前房间签名是 `Room Reserved by AngryAn`，那是公开路牌，问题不大）。
