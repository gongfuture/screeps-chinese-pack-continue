/* eslint-disable no-unused-vars */

/**
 * 一条翻译内容。
 *
 * - `en-US` 是匹配源：字符串（精确匹配，匹配前会去掉首尾空白）或正则（对去掉首尾空白后的文本做 test）
 * - `zh-CN` 是翻译结果：字符串（直接替换）或函数（自己处理元素/文本）
 * - `selector`：带上它时不再走文本匹配，而是每次页面刷新都主动用选择器找元素处理
 *   （用于属性、动态数字、需要保留原节点的情况）
 * - `attr`：配合 selector 使用，表示要翻译的是元素的某个属性（placeholder / title / aria-label / alt）
 * - `protect`：配合 selector 使用，修改的是原节点的「替身」，原节点保留但隐藏（避免破坏框架对原节点的控制）
 */
type TranslationContent = {
    [Language in Languages]?: string | RegExp | ZhCallback
} & {
    /**
     * 该翻译是否可以被重复使用（v2 里恒为真，保留该字段只为兼容旧词典写法）
     */
    reuse?: boolean

    /**
     * 文本元素 css 选择器，设置后走选择器翻译而不是文本匹配
     */
    selector?: string

    /**
     * 要翻译的属性名，配合 selector 使用
     */
    attr?: string

    /**
     * 保护原始 dom 节点：改的是原节点的替身，原节点 display:none 保留
     */
    protect?: boolean

    /**
     * 是否禁用查重检查（选择器模式下默认会跳过内容未变化的元素）
     */
    ingnoreRepeatedCheck?: boolean
}

/**
 * 页面翻译内容：按 hash 前缀分组，减少不同页面之间的串味
 */
interface PageContent {
    hashs: string[]
    content: TranslationContent[]
}

/**
 * 翻译回调：文本模式下入参是原文，选择器模式下入参是元素
 */
type ZhCallback = (target: any) => any

/**
 * 元素更新时触发的回调
 */
type ElementUpdateCallback = BaseCallback<HTMLElement>

/**
 * 文本更新时触发的回调，返回值作为新文本
 */
type TextUpdateCallback = BaseCallback<string>

type BaseCallback<T extends HTMLElement | string = HTMLElement> = (
    updateTarget: T
) => T extends HTMLElement ? any : T

type Languages = 'en-US' | 'zh-CN'

/**
 * 多行翻译源：键为原文，值为译文
 */
interface MultipleMap {
    [originContent: string]: string
}

/**
 * 运行时对外暴露的接口（挂在 window.__screepsZhPack 上）
 */
interface ZhPackApi {
    version: string
    enabled: boolean
    /** persist=false 时不写 localStorage（调试/自动测试用） */
    enable(persist?: boolean): void
    disable(persist?: boolean): void
    toggle(): void
    refresh(): void
    report(): Record<string, string>
    stats(): {
        rules: number
        translated: number
        nodes: number
        perf: {
            flushes: number
            avgFlushMs: number
            lastFlushMs: number
            selectorRuns: number
            avgSelectorMs: number
        }
    }
    resetPerf(): void
}
