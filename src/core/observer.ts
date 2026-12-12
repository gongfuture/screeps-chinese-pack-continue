import { TRANSLATE_ATTRS } from '../config'
import { pruneOriginals, runSelectorRules, translateElementAttrs, translateSubtree } from './engine'
import { IGNORE_ATTR } from './helpers'
import { loadForHash } from './store'

/** 待处理节点 */
const pending = new Set<Node>()
let scheduled = false
let observer: MutationObserver | null = null
/** 全量重扫回调（页面切路由时用） */
let onFullRescan: (() => void) | null = null

/** 选择器规则最快多久跑一次（毫秒）。它要扫全文档，跑太勤会掉帧 */
const SELECTOR_INTERVAL = 300
let lastSelectorRun = 0
let selectorTimer: number | null = null

/** 性能计数，方便排查卡顿 */
export const perf = {
    flushes: 0,
    flushMs: 0,
    scanMs: 0,
    selectorRuns: 0,
    selectorMs: 0,
    lastFlushMs: 0
}

/** 排队等下一帧 */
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

/**
 * 选择器规则节流：它每次都要对全文档做 N 次 querySelectorAll，
 * 页面高频更新时按帧跑会明显掉帧，所以最多每 SELECTOR_INTERVAL 毫秒一次
 */
const runSelectorsSoon = function (): void {
    const now = performance.now()
    const wait = SELECTOR_INTERVAL - (now - lastSelectorRun)

    if (wait <= 0) {
        lastSelectorRun = now
        const t0 = performance.now()
        runSelectorRules()
        perf.selectorRuns += 1
        perf.selectorMs += performance.now() - t0
        return
    }

    if (selectorTimer !== null) return
    selectorTimer = window.setTimeout(() => {
        selectorTimer = null
        lastSelectorRun = performance.now()
        const t1 = performance.now()
        runSelectorRules()
        perf.selectorRuns += 1
        perf.selectorMs += performance.now() - t1
    }, wait)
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

    const t0 = performance.now()

    if (pending.size > 0) {
        for (const node of pending) {
            if (!node.isConnected) continue
            translateSubtree(node)
        }
        pending.clear()
    }

    perf.flushes += 1
    perf.lastFlushMs = performance.now() - t0
    perf.flushMs += perf.lastFlushMs
    perf.scanMs += perf.lastFlushMs

    runSelectorsSoon()

    // 每 200 批清理一次脱离文档的节点
    if (perf.flushes % 200 === 0) pruneOriginals()
}

/** 这个文本节点是不是我们自己刚写进去的（避免自产自销的 mutation） */
const isOwnWrite = function (node: Node): boolean {
    if (node.nodeType !== Node.TEXT_NODE) return false
    const text = node as Text
    return (text as any).__zhWritten === text.data
}

/** 收集 MutationRecord 里值得处理的节点 */
const collect = function (records: MutationRecord[]): void {
    for (const record of records) {
        const target = record.target as Node

        if (record.type === 'childList') {
            const parent = target.nodeType === Node.ELEMENT_NODE ? (target as Element) : (target.parentElement as Element)
            if (parent && parent.closest(`[${IGNORE_ATTR}]`)) continue
            record.addedNodes.forEach((node) => {
                if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) pending.add(node)
            })
        } else if (record.type === 'characterData') {
            // 自己写的内容不用再看一遍
            if (isOwnWrite(target)) continue
            pending.add(target)
        } else if (record.type === 'attributes') {
            if (target.nodeType === Node.ELEMENT_NODE) {
                translateElementAttrs(target as Element)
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
        if (pending.size > 0 && !scheduled) schedule()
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
    if (selectorTimer !== null) {
        window.clearTimeout(selectorTimer)
        selectorTimer = null
    }
}

export const resetPerf = () => {
    perf.flushes = 0
    perf.flushMs = 0
    perf.scanMs = 0
    perf.selectorRuns = 0
    perf.selectorMs = 0
    perf.lastFlushMs = 0
}
