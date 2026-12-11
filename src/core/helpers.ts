/**
 * 词典里会用到的小工具。
 *
 * 这些函数的签名保持和 v1（HoPGoldy/screeps-chinese-pack）一致，
 * 这样旧词典文件可以原样复用。
 */

/** 给元素打上「不要翻译」的标记（翻译引擎每轮都会跳过带该标记的子树） */
export const IGNORE_ATTR = 'data-zh-ignore'

/**
 * 禁止翻译某个选择器匹配到的元素（通常用于玩家内容）
 */
export const dontTranslate = function (selector: string): TranslationContent {
    return {
        selector,
        reuse: true,
        'zh-CN': (el: HTMLElement) => {
            if (!el.hasAttribute(IGNORE_ATTR)) {
                el.setAttribute(IGNORE_ATTR, '1')
                // 标记后顺便把已经翻过的内容还原，避免污染代码/输出
                el.removeAttribute('data-zh-translated')
            }
        }
    }
}

/**
 * 多行翻译：按「原 innerHTML → 译文」的映射批量替换
 */
export const translateMultiple = function (contents: MultipleMap) {
    return (el: HTMLElement) => {
        const key = trim(el.innerHTML)
        const newContent = contents[key]
        if (newContent) el.innerHTML = newContent
    }
}

/** 去掉首尾空白 */
export const trim = function (str: string): string {
    return str.replace(/(^\s*)|(\s*$)/g, '')
}

/** 文本归一化：折叠连续空白，用于词典匹配 */
export const normalizeText = function (str: string): string {
    return str.replace(/\s+/g, ' ').trim()
}

/** 判断是否是元素节点 */
export const isHTMLElement = function (el: Node): el is HTMLElement {
    return el.nodeType === 1
}

/** 判断是否是文本节点 */
export const isText = function (el: Node): el is Text {
    return el.nodeType === 3
}

/** 去掉 hash 里的 query 参数 */
export const getNoQueryHash = function (hash: string): string {
    return hash.split('?')[0]
}
