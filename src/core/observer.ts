import { TRANSLATE_ATTRS } from '../config'
import { pruneOriginals, runSelectorRules, translateElementAttrs, translateSubtree } from './engine'
import { loadForHash } from './store'

/** 待处理节点 */
const pending = new Set<Node>()
let scheduled = false
let observer: MutationObserver | null = null
/** 全量重扫回调（页面切路由时用） */
let onFullRescan: (() => void) | null = null
/** 批次数，用来定期做点清理 */
let batches = 0

/** 把节点排进队列，等下一帧统一处理 */
export const schedule = function (node?: Node): void {
    if (node) pending.add(node)
    if (scheduled) return
    scheduled = true
    // 后台标签页没有 requestAnimationFrame，退回定时器，否则会一直不翻
    if (document.hidden) {
        window.setTimeout(flush, 50)
    } else {
        requestAnimationFrame(flush)
    }
}

/** 立即处理队列 */
export const flush = function (): void {
    scheduled = false

    // 路由变了就换一套词典，并整体重扫一次
    if (loadForHash(document.location.hash)) {
        pending.clear()
        onFullRescan?.()
        return
    }

    if (pending.size === 0) {
        runSelectorRules()
        return
    }

    for (const node of pending) {
        if (!node.isConnected) continue
        translateSubtree(node)
    }
    pending.clear()
    runSelectorRules()

    // 每 200 批清理一次脱离文档的节点
    batches += 1
    if (batches % 200 === 0) pruneOriginals()
}

/** 收集 MutationRecord 里值得处理的节点 */
const collect = function (records: MutationRecord[]): void {
    for (const record of records) {
        if (record.type === 'childList') {
            record.addedNodes.forEach((node) => {
                if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) pending.add(node)
            })
        } else if (record.type === 'characterData') {
            pending.add(record.target)
        } else if (record.type === 'attributes') {
            if (record.target.nodeType === Node.ELEMENT_NODE) {
                translateElementAttrs(record.target as Element)
            }
        }
    }
}

/**
 * 启动监听
 */
export const startObserver = function (rescan: () => void): void {
    onFullRescan = rescan
    if (observer) return

    observer = new MutationObserver((records) => {
        collect(records)
        if (!scheduled) schedule()
    })

    observer.observe(document.body, {
        childList: true,
        characterData: true,
        subtree: true,
        attributes: true,
        attributeFilter: [...TRANSLATE_ATTRS]
    })

    window.addEventListener('hashchange', () => schedule())
}

export const stopObserver = function (): void {
    observer?.disconnect()
    observer = null
    pending.clear()
}
