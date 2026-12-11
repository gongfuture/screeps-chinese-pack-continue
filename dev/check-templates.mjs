#!/usr/bin/env node
/**
 * 离线跑一遍官方模板，统计汉化覆盖率。
 *
 * 做法：把 .research/tpl 里的 AngularJS 模板塞进 jsdom，执行构建产物，
 * 然后看还剩下多少英文没被翻译。比肉眼看页面靠谱，也方便回归。
 *
 * 用法：node dev/check-templates.mjs [模板目录] [脚本路径]
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { JSDOM } from 'jsdom'

const tplDir = process.argv[2] || '.research/tpl'
const scriptPath = process.argv[3] || 'dist/screeps-chinese-pack.user.js'
const code = readFileSync(scriptPath, 'utf8')

const files = readdirSync(tplDir).filter((f) => f.endsWith('.html'))
const report = []
let totalStrings = 0
let totalTranslated = 0

/** 根据模板文件名猜一个 hash，让页面词典能正确命中 */
const hashFor = (file) => {
    if (file.startsWith('game__market')) return '#!/market/all'
    if (file.startsWith('profile__account__auth-tokens')) return '#!/account/auth-tokens'
    if (file.startsWith('profile__account__runtime')) return '#!/account/runtime'
    if (file.startsWith('profile__account__subscription')) return '#!/account/subscription'
    if (file.startsWith('profile__account__badge')) return '#!/account/badge'
    if (file.startsWith('profile__account__account-email')) return '#!/account/email'
    if (file.startsWith('profile__account__account-password')) return '#!/account/password'
    if (file.startsWith('profile__account')) return '#!/account'
    if (file.startsWith('profile__cpu')) return '#!/account/cpu'
    if (file.startsWith('profile__messages')) return '#!/messages'
    if (file.startsWith('profile__profile')) return '#!/profile/tester'
    if (file.startsWith('profile__early-preview')) return '#!/early-preview'
    if (file.startsWith('game__room')) return '#!/room/shard3/W22S49'
    if (file.startsWith('game__lobby') || file.startsWith('game__overview')) return '#!/overview'
    if (file.startsWith('game__world-map')) return '#!/map'
    if (file.startsWith('game__shards')) return '#!/shards'
    if (file.startsWith('game__tutorial')) return '#!/sim/tutorial/1'
    if (file.startsWith('game__editor-panel')) return '#!/room/shard3/W22S49'
    if (file.startsWith('login__register')) return '#!/register'
    return '#!/'
}

for (const file of files) {
    const html = readFileSync(join(tplDir, file), 'utf8')
    const dom = new JSDOM(`<!DOCTYPE html><html><body><div id="app">${html}</div></body></html>`, {
        url: `https://screeps.com/a/${hashFor(file)}`,
        runScripts: 'outside-only',
        pretendToBeVisual: true
    })
    const { window } = dom

    // 先记下原始文案
    const before = collect(window.document)

    try {
        window.eval(code)
    } catch (err) {
        report.push({ file, error: String(err) })
        continue
    }
    const api = window.__screepsZhPack
    if (api) api.refresh()

    const after = collect(window.document)
    const translated = before.filter((t) => !after.includes(t))
    // 只有「还在页面上且原样没变」的才算没翻
    const remained = after.filter((t) => before.includes(t))
    totalStrings += before.length
    totalTranslated += translated.length

    report.push({
        file,
        total: before.length,
        translated: translated.length,
        remained: remained.slice(0, 12)
    })
    window.close()
}

/** 收集可见文本节点（跳过 script/style/代码，过滤掉纯表达式） */
function collect(document) {
    const out = []
    const walker = document.createTreeWalker(document.body, 4 /* SHOW_TEXT */)
    let node = walker.nextNode()
    while (node) {
        const text = (node.data || '').replace(/\s+/g, ' ').trim()
        const parent = node.parentElement
        if (text && parent && /[A-Za-z]/.test(text) && !/^(SCRIPT|STYLE)$/.test(parent.tagName)) {
            if (!/^\{\{/.test(text) && !/^(px|rem|em)$/.test(text)) out.push(text)
        }
        node = walker.nextNode()
    }
    return out
}

const worst = report
    .filter((r) => r.total > 0)
    .sort((a, b) => a.translated / a.total - b.translated / b.total)
    .slice(0, 15)

console.log(`total strings: ${totalStrings}, translated: ${totalTranslated} (${((totalTranslated / totalStrings) * 100).toFixed(1)}%)`)
console.log('\n覆盖率最低的模板：')
for (const w of worst) {
    console.log(`  ${w.file.padEnd(52)} ${w.translated}/${w.total}  remains: ${JSON.stringify(w.remained.slice(0, 6))}`)
}

mkdirSync('dev/out', { recursive: true })
writeFileSync('dev/out/template-check.json', JSON.stringify(report, null, 2))
console.log('\nwrote dev/out/template-check.json')
