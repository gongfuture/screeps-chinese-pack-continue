import { HOTKEY_TOGGLE, HOTKEY_REFRESH, STORAGE_KEY, VERSION } from './config'
import {
    getTranslatedCount,
    isTranslatable,
    resetCounters,
    restoreAll,
    runSelectorRules,
    translateSubtree
} from './core/engine'
import { normalizeText, IGNORE_ATTR } from './core/helpers'
import { flush, perf, resetPerf, schedule, startObserver, stopObserver } from './core/observer'
import { getStats, initRules, loadForHash } from './core/store'
import pages from './dict'

let enabled = true
let booted = false
let toastTimer: number | null = null
let chip: HTMLElement | null = null

/** 读取持久化的开关状态 */
const readEnabled = (): boolean => {
    try {
        return localStorage.getItem(STORAGE_KEY) !== '0'
    } catch {
        return true
    }
}

const saveEnabled = (value: boolean): void => {
    try {
        localStorage.setItem(STORAGE_KEY, value ? '1' : '0')
    } catch {
        /* ignore */
    }
}

/** 屏幕中间偏下的提示条 */
const toast = (text: string): void => {
    let el = document.querySelector<HTMLElement>('#zh-pack-toast')
    if (!el) {
        el = document.createElement('div')
        el.id = 'zh-pack-toast'
        el.setAttribute(IGNORE_ATTR, '1')
        document.body.appendChild(el)
    }
    el.textContent = text
    el.style.cssText = [
        'position:fixed',
        'left:50%',
        'bottom:64px',
        'transform:translateX(-50%)',
        'z-index:2147483000',
        'padding:8px 16px',
        'border-radius:6px',
        'background:rgba(20,24,34,.92)',
        'color:#e8ecf5',
        'font:13px/1.4 "Microsoft YaHei",sans-serif',
        'box-shadow:0 4px 16px rgba(0,0,0,.35)',
        'pointer-events:none',
        'transition:opacity .2s'
    ].join(';')
    el.style.opacity = '1'
    if (toastTimer !== null) window.clearTimeout(toastTimer)
    toastTimer = window.setTimeout(() => {
        if (el) el.style.opacity = '0'
    }, 1600)
}

const renderChip = (): void => {
    if (!chip) return
    chip.textContent = enabled ? '中' : 'EN'
    chip.style.color = enabled ? '#7fd6a0' : '#cfd6e4'
    chip.title = enabled ? '汉化已开启，点击关闭（Alt+Shift+Z）' : '汉化已关闭，点击开启（Alt+Shift+Z）'
}

/** 右下角常驻的小开关 */
const mountChip = (): void => {
    if (chip && chip.isConnected) return
    chip = document.createElement('div')
    chip.id = 'zh-pack-chip'
    chip.setAttribute(IGNORE_ATTR, '1')
    chip.style.cssText = [
        'position:fixed',
        'right:8px',
        'bottom:8px',
        'z-index:2147483000',
        'width:26px',
        'height:26px',
        'border-radius:50%',
        'display:flex',
        'align-items:center',
        'justify-content:center',
        'font:12px/1 "Microsoft YaHei",sans-serif',
        'color:#cfd6e4',
        'background:rgba(20,24,34,.6)',
        'border:1px solid rgba(255,255,255,.12)',
        'cursor:pointer',
        'opacity:.45',
        'user-select:none',
        'transition:opacity .2s'
    ].join(';')
    chip.addEventListener('mouseenter', () => {
        if (chip) chip.style.opacity = '1'
    })
    chip.addEventListener('mouseleave', () => {
        if (chip) chip.style.opacity = enabled ? '.45' : '1'
    })
    chip.addEventListener('click', () => toggle(!enabled))
    document.body.appendChild(chip)
    renderChip()
}

/** 全量重扫 */
const rescan = (): void => {
    resetCounters()
    loadForHash(document.location.hash)
    translateSubtree(document.body)
    runSelectorRules()
}

const enable = (persist = true): void => {
    if (enabled) return
    enabled = true
    if (persist) saveEnabled(true)
    renderChip()
    rescan()
    startObserver(rescan)
    toast('汉化已开启')
}

const disable = (persist = true): void => {
    if (!enabled) return
    enabled = false
    if (persist) saveEnabled(false)
    renderChip()
    stopObserver()
    restoreAll()
    toast('汉化已关闭')
}

const toggle = (next?: boolean): void => {
    const target = next === undefined ? !enabled : next
    if (target) enable()
    else disable()
}

/** 收集当前页面上没被翻译的英文，方便后续补词典 */
const report = (): Record<string, string> => {
    const out: Record<string, string> = {}
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node: Node) {
            const value = (node as Text).data
            if (!value || !/[A-Za-z]{2}/.test(value)) return NodeFilter.FILTER_REJECT
            // 已经带上中文的就不用报了
            if (/[\u4e00-\u9fa5]/.test(value)) return NodeFilter.FILTER_REJECT
            const parent = node.parentElement
            if (!parent) return NodeFilter.FILTER_REJECT
            if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(parent.tagName)) return NodeFilter.FILTER_REJECT
            if (parent.closest('style,script,svg')) return NodeFilter.FILTER_REJECT
            if (parent.closest(`[${IGNORE_ATTR}],#zh-pack-chip,#zh-pack-toast`)) return NodeFilter.FILTER_REJECT
            const style = getComputedStyle(parent)
            if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
                return NodeFilter.FILTER_REJECT
            }
            return NodeFilter.FILTER_ACCEPT
        }
    })

    let node = walker.nextNode()
    while (node) {
        const text = normalizeText((node as Text).data)
        if (text.length >= 2 && !isTranslatable(text) && !out[text]) {
            out[text] = (node.parentElement?.tagName || '').toLowerCase()
        }
        node = walker.nextNode()
    }
    return out
}

/** 快捷键 */
const onKeydown = (event: KeyboardEvent): void => {
    const key = event.key ? event.key.toUpperCase() : ''
    const isToggle = event.altKey === HOTKEY_TOGGLE.alt && event.shiftKey === HOTKEY_TOGGLE.shift && key === HOTKEY_TOGGLE.key
    const isRefresh =
        event.altKey === HOTKEY_REFRESH.alt && event.shiftKey === HOTKEY_REFRESH.shift && key === HOTKEY_REFRESH.key
    if (!isToggle && !isRefresh) return

    event.preventDefault()
    event.stopPropagation()
    if (isToggle) {
        toggle()
    } else {
        if (!enabled) enable()
        else rescan()
        toast('已重新翻译当前页面')
    }
}

const boot = (): void => {
    if (booted) return
    booted = true

    initRules(pages)
    loadForHash(document.location.hash)
    enabled = readEnabled()

    mountChip()

    if (enabled) {
        rescan()
        startObserver(rescan)
    }

    window.addEventListener('keydown', onKeydown, true)

    const api: ZhPackApi = {
        version: VERSION,
        get enabled() {
            return enabled
        },
        enable,
        disable,
        toggle: () => toggle(),
        refresh: () => {
            if (!enabled) enable()
            else rescan()
        },
        report,
        stats: () => ({
            rules: getStats().rules,
            translated: getTranslatedCount(),
            nodes: document.querySelectorAll('*').length,
            perf: {
                flushes: perf.flushes,
                avgFlushMs: perf.flushes ? Math.round((perf.flushMs / perf.flushes) * 100) / 100 : 0,
                lastFlushMs: Math.round(perf.lastFlushMs * 100) / 100,
                selectorRuns: perf.selectorRuns,
                avgSelectorMs: perf.selectorRuns ? Math.round((perf.selectorMs / perf.selectorRuns) * 100) / 100 : 0
            }
        }),
        resetPerf
    }
    ;(window as any).__screepsZhPack = api

    // 首帧之后再补一次，覆盖异步渲染出来的组件
    window.setTimeout(() => {
        if (!enabled) return
        flush()
        schedule()
    }, 800)
}

const start = (): void => {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot, { once: true })
    } else {
        boot()
    }
}

start()
