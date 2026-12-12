import { readFileSync } from 'node:fs'
import { describe, expect, it, beforeEach } from 'vitest'
import { JSDOM } from 'jsdom'

const code = readFileSync('dist/screeps-chinese-pack.user.js', 'utf8')

/** 造一个最小页面并执行汉化脚本，返回 window */
function boot(html: string, hash = '#!/overview') {
    const dom = new JSDOM(`<!DOCTYPE html><html><body>${html}</body></html>`, {
        url: `https://screeps.com/a/${hash}`,
        runScripts: 'outside-only',
        pretendToBeVisual: true
    })
    dom.window.eval(code)
    const api = (dom.window as any).__screepsZhPack
    api?.refresh()
    return dom
}

const textOf = (dom: JSDOM, selector: string) => dom.window.document.querySelector(selector)?.textContent?.trim()

describe('文本翻译', () => {
    it('翻译普通按钮文案', () => {
        const dom = boot('<button id="b">Close</button>')
        expect(textOf(dom, '#b')).toBe('关闭')
    })

    it('保留首尾空白，不破坏相邻元素排版', () => {
        const dom = boot('<div id="d"> Overview </div>')
        const node = dom.window.document.querySelector('#d')!.firstChild as Text
        expect(node.data).toBe(' 总览 ')
    })

    it('支持正则规则（带变量的短句）', () => {
        const dom = boot('<span id="s">3 rooms</span>')
        expect(textOf(dom, '#s')).toBe('3 个房间')
    })

    it('字典里没有的文案保持原样', () => {
        const dom = boot('<span id="s">Some totally unknown text</span>')
        expect(textOf(dom, '#s')).toBe('Some totally unknown text')
    })

    it('不翻译代码与玩家内容', () => {
        const dom = boot(
            '<div><div class="ace_editor"><span>Close</span></div><span class="username">Close</span><pre>Close</pre></div>'
        )
        const texts = [...dom.window.document.querySelectorAll('span, pre')].map((el) => el.textContent)
        expect(texts).toEqual(['Close', 'Close', 'Close'])
    })

    it('翻译 placeholder / title 属性', () => {
        const dom = boot('<input id="i" placeholder="Search by room or player name..."><i id="t" title="New window"></i>')
        expect(dom.window.document.querySelector('#i')!.getAttribute('placeholder')).toBe('按房间或玩家名搜索...')
        expect(dom.window.document.querySelector('#t')!.getAttribute('title')).toBe('新窗口')
    })
})

describe('从 zkl2333 那份借来的条目', () => {
    const cases: Array<[string, string]> = [
        ['Tombstone', '墓碑'],
        ['Inter-shard Portal', '跨位面传送门'],
        ['The server is under maintenance. Please reload the page.', '服务器正在维护中，请重新加载页面。'],
        ['Activation code is invalid', '激活码无效'],
        ['No tokens', '暂无令牌'],
        ['Every 3 hours', '每 3 小时']
    ]

    it.each(cases)('%s -> %s', (en, zh) => {
        const dom = boot(`<span id="s">${en}</span>`)
        expect(textOf(dom, '#s')).toBe(zh)
    })
})

describe('资源名（照 screeps-cn 中文文档的译名表）', () => {
    const cases: Array<[string, string]> = [
        ['Zynthium', '仁笛'],
        ['Utrium', '奥纯'],
        ['Lemergium', '灵摩'],
        ['Keanium', '克安'],
        ['Catalyst', '萃托'],
        ['Ghodium', '寇丁'],
        ['Hydroxide', '氢氧'],
        ['Zynthium Keanite', '仁克'],
        ['Utrium Lemergite', '奥灵'],
        ['Utrium bar', '奥纯锭'],
        ['Utrium Hydride', '氢化奥纯'],
        ['Utrium Acid', '奥纯酸'],
        ['Catalyzed Utrium Acid', '萃奥纯酸'],
        ['Catalyzed Keanium Alkalide', '萃克安碱'],
        ['Mist', '迷雾'],
        ['Biomass', '生物质'],
        ['Microchip', '微芯片'],
        ['Machine', '整机'],
        ['Composite', '复合材料']
    ]

    it.each(cases)('%s -> %s', (en, zh) => {
        const dom = boot(`<span id="s">${en}</span>`)
        expect(textOf(dom, '#s')).toBe(zh)
    })
})

describe('运行时行为', () => {
    it('动态插入的节点会被翻译', async () => {
        const dom = boot('<div id="root"></div>')
        const span = dom.window.document.createElement('span')
        span.id = 'late'
        span.textContent = 'Cancel'
        dom.window.document.querySelector('#root')!.appendChild(span)
        await new Promise((r) => setTimeout(r, 120))
        expect(textOf(dom, '#late')).toBe('取消')
    })

    it('关闭后能还原成英文', () => {
        const dom = boot('<div id="d">Overview</div>')
        expect(textOf(dom, '#d')).toBe('总览')
        ;(dom.window as any).__screepsZhPack.disable()
        expect(textOf(dom, '#d')).toBe('Overview')
    })

    it('对外暴露的 API 能报出未翻译文案', () => {
        const dom = boot('<div><span id="a">Cancel</span><span id="b">Never seen phrase</span></div>')
        const missing = (dom.window as any).__screepsZhPack.report()
        expect(Object.keys(missing)).toContain('Never seen phrase')
        expect(Object.keys(missing)).not.toContain('Cancel')
    })

    it('脚本重复注入不会抛错', () => {
        const dom = boot('<div id="d">Cancel</div>')
        expect(() => dom.window.eval(code)).not.toThrow()
    })
})
