/**
 * 全局配置。
 */

/** 构建时由 build.mjs 通过 define 注入 */
declare const __ZH_PACK_VERSION__: string
export const VERSION: string = typeof __ZH_PACK_VERSION__ === 'undefined' ? 'dev' : __ZH_PACK_VERSION__

/** 源语言 */
export const TRANSLATE_FROM: Languages = 'en-US'

/** 目标语言 */
export const TRANSLATE_TO: Languages = 'zh-CN'

/** 开关状态存在这里（和站点同源，重装脚本会保留） */
export const STORAGE_KEY = 'screeps-zh-pack:enabled'

/** 中文文档站（旧脚本里就有，指向社区的汉化文档） */
export const DOCUMENT_CN = 'https://screeps-cn.gitee.io'

/**
 * 永不翻译的区域。
 *
 * 这些地方要么是玩家自己写的内容（代码、控制台输出、内存、聊天），
 * 要么是外部数据（新闻流），翻译了只会帮倒忙。
 */
export const BLACKLIST_SELECTOR = [
    // 代码 / 控制台 / 内存
    '.ace_editor',
    'ace-editor',
    '.console-messages-list',
    '.console-input',
    '.memory-content',
    '.memory-segment-content',
    '.jsoneditor',
    // 玩家内容
    '.chat-messages',
    '.chat-input',
    '.username',
    // 外部内容
    '.news-feed',
    'pre',
    'code'
].join(',')

/** 需要一起翻译的属性 */
export const TRANSLATE_ATTRS = ['placeholder', 'title', 'aria-label', 'alt'] as const

/** 翻译热键：Alt+Shift+Z 开关，Alt+Shift+R 重翻当前页 */
export const HOTKEY_TOGGLE = { alt: true, shift: true, key: 'Z' }
export const HOTKEY_REFRESH = { alt: true, shift: true, key: 'R' }

/** 一次批量翻译最多处理的节点数，防止大页面卡顿 */
export const BATCH_LIMIT = 4000
