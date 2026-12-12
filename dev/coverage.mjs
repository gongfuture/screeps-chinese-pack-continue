#!/usr/bin/env node
/**
 * 覆盖率报告：官方模板 / 客户端 bundle 里抓到的英文文案，有多少已经被当前词典覆盖。
 *
 * 用法：node dev/export-dict.mjs && node dev/coverage.mjs
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const OUT = 'dev/out'
const read = (p) => JSON.parse(readFileSync(p, 'utf8'))

const dict = read(join(OUT, 'current-dict.json'))
const templates = read(join(OUT, 'templates.json'))

const norm = (s) => s.replace(/\s+/g, ' ').trim()

const exact = new Set()
const regexes = []
let selectorCount = 0
for (const page of dict) {
    for (const c of page.content) {
        if (c.selector) {
            selectorCount += 1
            continue
        }
        const src = c['en-US']
        if (typeof src === 'string') exact.add(norm(src))
        else if (src && src.__re) regexes.push(new RegExp(src.__re, src.flags))
    }
}

const isCovered = (s) => {
    const n = norm(s)
    if (!n) return true
    if (exact.has(n)) return true
    return regexes.some((re) => re.test(n))
}

// 模板文案
const tplMissing = templates.strings.filter((i) => !isCovered(i.text)).map((i) => ({ text: i.text, where: i.where[0] }))
const tplAttrMissing = templates.attrs
    .map((i) => {
        const [attr, ...rest] = i.text.split(': ')
        return { attr, text: rest.join(': '), where: i.where[0] }
    })
    .filter((i) => !isCovered(i.text))

// app2 文案
const app2Files = readdirSync(OUT).filter((f) => /^app2-strings-raw.*\.txt$/.test(f))
const app2 = []
for (const f of app2Files) {
    for (const line of readFileSync(join(OUT, f), 'utf8').split('\n')) {
        const t = line.trim()
        if (t) app2.push(t)
    }
}
const app2Unique = [...new Set(app2)]
const app2Missing = app2Unique.filter((s) => !isCovered(s))

// 真机上抓下来的未翻译清单（市场 / 库存），当作回归基线
let harvest = { total: 0, missing: [] }
try {
    const files = readdirSync('dev/fixtures').filter((f) => /^harvest-.*\.txt$/.test(f))
    const all = []
    for (const f of files) {
        for (const line of readFileSync(join('dev/fixtures', f), 'utf8').split('\n')) {
            const t = line.trim()
            if (t) all.push(t)
        }
    }
    harvest.total = all.length
    harvest.missing = [...new Set(all)].filter((s) => !isCovered(s))
} catch {
    /* 没有 fixtures 就跳过 */
}

const pct = (a, b) => `${((a / b) * 100).toFixed(1)}%`

const report = {
    generatedAt: new Date().toISOString(),
    dict: { exact: exact.size, regex: regexes.length, selector: selectorCount },
    template: {
        total: templates.strings.length,
        missing: tplMissing.length,
        coverage: pct(templates.strings.length - tplMissing.length, templates.strings.length)
    },
    templateAttr: { total: templates.attrs.length, missing: tplAttrMissing.length },
    app2: { total: app2Unique.length, missing: app2Missing.length, coverage: pct(app2Unique.length - app2Missing.length, app2Unique.length) },
    harvest: { total: harvest.total, missing: harvest.missing.length, missingList: harvest.missing },
    tplMissing,
    tplAttrMissing,
    app2Missing
}

mkdirSync(OUT, { recursive: true })
writeFileSync(join(OUT, 'coverage.json'), JSON.stringify(report, null, 2))

console.log(
    JSON.stringify(
        {
            dict: report.dict,
            template: report.template,
            templateAttr: report.templateAttr,
            app2: report.app2,
            harvest: { total: report.harvest.total, missing: report.harvest.missing }
        },
        null,
        2
    )
)
