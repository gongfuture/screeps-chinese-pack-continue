import { normalizeText, getNoQueryHash } from './helpers'

/** 一条可用规则 */
export interface Rule {
    /** 匹配源：字符串（精确匹配）或正则 */
    source: string | RegExp
    /** 译文：字符串或处理函数 */
    zh: string | ((arg: any) => any)
    /** 选择器模式 */
    selector?: string
    /** 属性模式 */
    attr?: string
    /** 保护原节点 */
    protect?: boolean
    /** 关闭查重 */
    skipCheck?: boolean
}

let allPages: PageContent[] = []

/** 精确匹配表 */
let exactMap = new Map<string, Rule>()
/** 正则规则表 */
let regexRules: Rule[] = []
/** 选择器规则表 */
let selectorRules: Rule[] = []

/** 当前生效的 hash */
let currentHash: string | null = null

/** 判断某个页面词典是否适用于当前 hash */
const matchPage = function (page: PageContent, hash: string): boolean {
    return page.hashs.some((pageHash) => {
        if (hash === '') return pageHash === ''
        if (pageHash === '') return false
        return hash.startsWith(pageHash)
    })
}

const isGlobalPage = (page: PageContent) => page.hashs.some((h) => h === '#!/')

/** 把一条词典条目收进对应的表 */
const collect = function (item: TranslationContent): void {
    const source = item['en-US']
    const raw = item['zh-CN']
    if (raw === undefined) return
    const zh = raw as string | ((arg: any) => any)

    if (item.selector) {
        selectorRules.push({
            source: typeof source === 'string' ? source : '',
            zh,
            selector: item.selector,
            attr: item.attr,
            protect: item.protect,
            skipCheck: item.ingnoreRepeatedCheck
        })
        return
    }

    if (typeof source === 'string') {
        const key = normalizeText(source)
        if (!key) return
        // 后写入的覆盖先写入的（页面词典排在全局词典后面）
        exactMap.set(key, { source: key, zh })
        return
    }

    if (source instanceof RegExp) {
        // 去掉 g / y，避免 test() 的状态残留
        const re = new RegExp(source.source, source.flags.replace(/[gy]/g, ''))
        regexRules.push({ source: re, zh })
    }
}

/**
 * 注册全部页面词典
 */
export const initRules = function (pages: PageContent[]): void {
    allPages = pages
    currentHash = null
}

/**
 * 按当前 hash 重建可用的规则表。
 *
 * 全局词典（hashs 里含 '#!/'）先入表，页面词典后入表，
 * 因此同名条目会以页面词典为准。
 */
export const loadForHash = function (hash: string): boolean {
    const next = getNoQueryHash(hash)
    if (next === currentHash) return false

    currentHash = next
    exactMap = new Map()
    regexRules = []
    selectorRules = []

    const globals: PageContent[] = []
    const scoped: PageContent[] = []
    for (const page of allPages) {
        if (!matchPage(page, next)) continue
        if (isGlobalPage(page)) globals.push(page)
        else scoped.push(page)
    }

    for (const page of globals) page.content.forEach(collect)
    for (const page of scoped) page.content.forEach(collect)

    return true
}

/** 精确匹配 + 正则匹配 */
export const lookup = function (text: string): Rule | undefined {
    const hit = exactMap.get(text)
    if (hit) return hit
    for (const rule of regexRules) {
        if ((rule.source as RegExp).test(text)) return rule
    }
    return undefined
}

export const getSelectorRules = (): Rule[] => selectorRules

export const getStats = () => ({
    rules: exactMap.size + regexRules.length + selectorRules.length
})
