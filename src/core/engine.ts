import { BLACKLIST_SELECTOR, TRANSLATE_ATTRS } from '../config'
import { IGNORE_ATTR, isHTMLElement, isText, normalizeText } from './helpers'
import { getSelectorRules, lookup, Rule } from './store'

/** 被翻译过的文本节点 -> 原始内容（关掉脚本时还原用） */
const originals = new Map<Text, string>()
/** 被翻译过的元素属性 -> 原始值 */
const attrOriginals = new Map<Element, Map<string, string>>()
/** 我们写进节点的内容，用于避免自己触发的 mutation 造成死循环 */
const lastWritten = new WeakMap<Text, string>()
/** 我们写进属性的内容 */
let attrWritten = new WeakMap<Element, Map<string, string>>()
/** 选择器规则的查重缓存 */
const selectorCache = new Map<string, string>()

let translatedCount = 0

export const resetCounters = () => {
    translatedCount = 0
}

export const getTranslatedCount = () => translatedCount

/** 判断这个元素本身就不该被翻译 */
const isSkippedElement = function (el: Element): boolean {
    const tag = el.tagName
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') return true
    if (el.hasAttribute(IGNORE_ATTR)) return true
    if (el.getAttribute('translate') === 'no') return true
    const editable = el.getAttribute('contenteditable')
    if (editable !== null && editable !== 'false') return true
    if (BLACKLIST_SELECTOR && el.matches(BLACKLIST_SELECTOR)) return true
    return false
}

/** 判断这个文本节点是否处在不该翻译的祖先里 */
const inSkippedTree = function (node: Node): boolean {
    const parent = node.parentElement
    if (!parent) return false
    if (BLACKLIST_SELECTOR && parent.closest(BLACKLIST_SELECTOR)) return true
    return !!parent.closest(`[${IGNORE_ATTR}]`)
}

/**
 * 翻译一个文本节点（原地改 data，不替换节点，保证 Angular 的绑定还活着）
 *
 * @returns 是否发生了翻译
 */
export const translateText = function (node: Text): boolean {
    const raw = node.data
    if (!raw || raw.length < 2) return false
    if (!/[A-Za-z]/.test(raw)) return false

    const key = normalizeText(raw)
    if (key.length < 2) return false

    const rule = lookup(key)
    if (!rule) return false

    let result: string | null = null
    if (typeof rule.zh === 'string') {
        result = rule.zh
    } else if (typeof rule.zh === 'function') {
        // 注意：回调拿到的是规范化后的文本（首尾空白已去掉、连续空白已折叠），
        // 这样正则规则不用再自己处理包裹文本的换行；首尾空白稍后原样补回去
        const ret = (rule.zh as (arg: any) => any)(key)
        if (typeof ret === 'string') result = ret
    }
    if (!result) return false

    const lead = /^\s*/.exec(raw)?.[0] ?? ''
    const trail = /\s*$/.exec(raw)?.[0] ?? ''
    const next = lead + result + trail
    if (next === raw) return false

    if (!originals.has(node)) originals.set(node, raw)
    lastWritten.set(node, next)
    // 观察者靠这个标记跳过我们自己造成的 mutation，避免自产自销
    ;(node as any).__zhWritten = next
    node.data = next
    translatedCount += 1
    return true
}

/** 翻译元素上的属性（placeholder / title / aria-label / alt） */
export const translateElementAttrs = function (el: Element): void {
    for (const attr of TRANSLATE_ATTRS) {
        const value = el.getAttribute(attr)
        if (!value) continue

        const written = attrWritten.get(el)
        if (written && written.get(attr) === value) continue

        const key = normalizeText(value)
        if (!/[A-Za-z]/.test(key)) continue

        const rule = lookup(key)
        if (!rule || typeof rule.zh !== 'string') continue
        if (rule.zh === value) continue

        let store = attrOriginals.get(el)
        if (!store) {
            store = new Map()
            attrOriginals.set(el, store)
        }
        if (!store.has(attr)) store.set(attr, value)

        let mine = attrWritten.get(el)
        if (!mine) {
            mine = new Map()
            attrWritten.set(el, mine)
        }
        mine.set(attr, rule.zh)
        el.setAttribute(attr, rule.zh)
    }
}

/** 递归遍历：元素检查黑名单 + 翻属性，文本节点翻内容 */
const walk = function (node: Node): void {
    if (node.nodeType === Node.TEXT_NODE) {
        translateText(node as Text)
        return
    }
    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return

    if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as Element
        if (isSkippedElement(el)) return
        translateElementAttrs(el)
    }

    const children = node.childNodes
    for (let i = 0; i < children.length; i += 1) walk(children[i])
}

/**
 * 遍历一棵子树，翻译其中的文本和属性
 */
export const translateSubtree = function (root: Node): void {
    if (isText(root)) {
        if (!inSkippedTree(root)) translateText(root)
        return
    }
    if (!isHTMLElement(root) && root.nodeType !== 9 && root.nodeType !== 11) return
    if (isHTMLElement(root) && isSkippedElement(root)) return
    walk(root)
}

/** 创建受保护节点的替身（选择器规则里 protect 时使用） */
const makeStandNode = function (el: HTMLElement, rule: Rule): HTMLElement {
    const existing = (el as any).__zhStand as HTMLElement | undefined
    if (existing && existing.isConnected) return existing

    el.style.display = 'none'
    el.setAttribute('data-zh-hidden', '1')

    const clone = el.cloneNode(true) as HTMLElement
    clone.style.display = ''
    clone.setAttribute('data-zh-stand', '1')
    clone.removeAttribute('data-zh-hidden')

    if (typeof rule.zh === 'string') clone.innerHTML = rule.zh
    else if (typeof rule.zh === 'function') (rule.zh as any)(clone)

    el.after(clone)
    ;(el as any).__zhStand = clone

    // 原节点 class 变化时同步给替身（地图里的储量条靠临时 class 做动画）
    const observer = new MutationObserver(() => {
        if (clone.isConnected) clone.className = el.className
    })
    observer.observe(el, { attributes: true, attributeFilter: ['class'] })
    ;(el as any).__zhObserver = observer
    return clone
}

/**
 * 跑一遍选择器规则（属性、动态文本、受保护节点等）
 */
export const runSelectorRules = function (root: ParentNode = document.body): void {
    for (const rule of getSelectorRules()) {
        if (!rule.selector) continue

        let elements: Element[]
        try {
            elements = Array.from(root.querySelectorAll(rule.selector))
        } catch {
            continue
        }

        elements.forEach((el, index) => {
            if (!isHTMLElement(el)) return
            if (el.hasAttribute(IGNORE_ATTR) && !rule.selector?.includes(IGNORE_ATTR)) return

            // 属性模式
            if (rule.attr) {
                const value = el.getAttribute(rule.attr)
                if (!value) return
                const cacheKey = `${rule.selector}#${index}@${rule.attr}`
                if (!rule.skipCheck && selectorCache.get(cacheKey) === value) return
                const out =
                    typeof rule.zh === 'string'
                        ? rule.zh
                        : typeof rule.zh === 'function'
                          ? (rule.zh as any)(value)
                          : undefined
                if (typeof out === 'string' && out !== value) {
                    el.setAttribute(rule.attr, out)
                    selectorCache.set(cacheKey, out)
                }
                return
            }

            // protect 模式：改替身
            if (rule.protect) {
                const cacheKey = `${rule.selector}#${index}#protect`
                const html = el.innerHTML
                if (!rule.skipCheck && selectorCache.get(cacheKey) === html) return
                makeStandNode(el as HTMLElement, rule)
                selectorCache.set(cacheKey, html)
                return
            }

            if (typeof rule.zh === 'string') {
                const cacheKey = `${rule.selector}#${index}`
                if (!rule.skipCheck && selectorCache.get(cacheKey) === el.innerHTML) return
                if (el.innerHTML.trim() !== rule.zh) {
                    el.innerHTML = rule.zh
                    selectorCache.set(cacheKey, rule.zh)
                }
            } else if (typeof rule.zh === 'function') {
                ;(rule.zh as any)(el)
            }
        })
    }
}

/** 把所有翻译还原成英文 */
export const restoreAll = function (): void {
    for (const [node, original] of originals) {
        if (node.isConnected) node.data = original
        ;(node as any).__zhWritten = undefined
    }
    originals.clear()

    for (const [el, attrs] of attrOriginals) {
        for (const [attr, value] of attrs) {
            try {
                el.setAttribute(attr, value)
            } catch {
                /* ignore */
            }
        }
    }
    attrOriginals.clear()
    attrWritten = new WeakMap()
    selectorCache.clear()

    document.querySelectorAll('[data-zh-stand]').forEach((el) => el.remove())
    document.querySelectorAll('[data-zh-hidden]').forEach((el) => {
        ;(el as HTMLElement).style.display = ''
        el.removeAttribute('data-zh-hidden')
    })
    document.querySelectorAll(`[${IGNORE_ATTR}]`).forEach((el) => el.removeAttribute(IGNORE_ATTR))
}

/** 判断一条文本是否已经被词典覆盖（用于未翻译报告） */
export const isTranslatable = function (text: string): boolean {
    const key = normalizeText(text)
    if (!key || key.length < 2) return false
    return !!lookup(key)
}

export const getSelectorCacheSize = () => selectorCache.size

/**
 * 清理已经被移除的节点，避免长时间挂机时 originals 无限增长
 */
export const pruneOriginals = function (): number {
    let removed = 0
    for (const node of originals.keys()) {
        if (!node.isConnected) {
            originals.delete(node)
            removed += 1
        }
    }
    return removed
}
