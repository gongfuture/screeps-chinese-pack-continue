> 把 [Screeps](https://screeps.com) 网页客户端（`screeps.com/a`）汉化。基于社区旧版 [HoPGoldy/screeps-chinese-pack](https://github.com/HoPGoldy/screeps-chinese-pack)（v1.3，2021 年停更）重写，跟进这几年的新界面：赛季大厅、竞技场、超能时代、新市场、库存像素化、账号运行时代。

![房间里的大多数面板已经是中文](https://raw.githubusercontent.com/gongfuture/screeps-chinese-pack-continue/main/docs/img/room.jpg)

![市场里的资源名：仁笛、灵摩、奥纯、克安、萃托](https://raw.githubusercontent.com/gongfuture/screeps-chinese-pack-continue/main/docs/img/market.jpg)

## 翻了什么

- 顶栏、左侧主菜单、CPU / 内存条
- 总览、赛季总览、排行榜、世界地图
- 房间界面：右侧对象面板、脚本 / 控制台 / 内存面板、显示设置、创建 creep、回放
- 市场：全部订单 / 我的订单 / 历史，以及全部资源名（矿物、矿物锭、化合物、工厂商品）
- 库存、教程 1~5、账号设置、CPU 页、消息、个人资料、注册 / 找回密码

术语以 [Screeps 中文文档](https://screeps-cn.github.io/) 为准：奥纯 / 克安 / 灵摩 / 仁笛 / 萃托 / 寇丁、超能、氢化 / 氧化 / 酸 / 碱 等，不自行音译。

## 不翻什么

代码编辑器、控制台输出、Memory 面板、用户名、聊天、`pre` / `code` 里的示例代码、新闻流。翻了只会破坏复制粘贴。

## 用法

| 操作 | 说明 |
| --- | --- |
| 点右下角的小圆点 | 开关汉化（关掉会完整还原英文，不留半中半英） |
| `Alt + Shift + Z` | 键盘开关 |
| `Alt + Shift + R` | 用最新词典重翻当前页面 |

开关状态会被记住。控制台还挂了 `__screepsZhPack.report()`，可以列出当前页面还没翻到的英文，欢迎照这个提 issue。

## 已知问题

- 新客户端（app2）里有些文案被拆成「半句 + 数字 + 半句」，逐段翻语序会不通，这类先留英文
- 和页面翻译类扩展（如 KISS-Translator）同时开启可能互相覆盖，建议只留一个

## 许可

MIT。原始脚本版权归 HoPGoldy（huang puguang），本版更新归 gongfuture。源码在 [GitHub](https://github.com/gongfuture/screeps-chinese-pack-continue)。
