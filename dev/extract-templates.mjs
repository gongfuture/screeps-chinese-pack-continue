#!/usr/bin/env node
/**
 * 从 screeps.com 的 AngularJS 模板 HTML 中抽取所有界面文案。
 *
 * 用法：
 *   node dev/extract-templates.mjs <模板目录> > dev/out/templates.json
 *
 * 模板目录里的文件名为 a__b__c.html，对应原路径 components/a/b/c.html。
 * 输出为 { strings: [...], attrs: [...] } 结构，便于后续和词典做差集。
 */
import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const dir = process.argv[2]
if (!dir) {
    console.error('usage: node dev/extract-templates.mjs <template-dir> [out.json]')
    process.exit(1)
}
const outFile = process.argv[3]

/** 从一段 html 中抽取文本节点和常见属性值 */
function extract(html) {
    const strings = new Set()
    const attrs = new Set()

    // 去掉注释与 script/style
    const clean = html
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '')

    let m
    const reText = />([^<>]{1,200})</g
    while ((m = reText.exec(clean))) {
        const v = normalize(m[1])
        if (v) strings.add(v)
    }
    const reAttr = /\b(placeholder|title|aria-label|alt|md-tooltip)\s*=\s*("([^"]{1,200})"|'([^']{1,200})')/gi
    while ((m = reAttr.exec(clean))) {
        const v = normalize(m[3] !== undefined ? m[3] : m[4])
        if (v) attrs.add(`${m[1].toLowerCase()}: ${v}`)
    }
    return { strings, attrs }
}

/** 判断一段文本是否是「需要翻译的界面文案」 */
function normalize(raw) {
    let v = raw
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, ' ')
        .trim()

    if (!v) return null
    // 必须含字母
    if (!/[A-Za-z]{1}/.test(v)) return null
    // 纯 angular 表达式 / 插值
    if (/^\{\{[\s\S]*\}\}$/.test(v)) return null
    // 看上去是代码或样式
    if (/[{}]|=>|\|\s*\w+$/.test(v)) return null
    if (v.length > 160) return null
    return v
}

const files = readdirSync(dir).filter((f) => f.endsWith('.html'))
const allStrings = new Map() // text -> [files]
const allAttrs = new Map()

for (const f of files) {
    const html = readFileSync(join(dir, f), 'utf8')
    const { strings, attrs } = extract(html)
    for (const s of strings) {
        if (!allStrings.has(s)) allStrings.set(s, [])
        allStrings.get(s).push(f)
    }
    for (const a of attrs) {
        if (!allAttrs.has(a)) allAttrs.set(a, [])
        allAttrs.get(a).push(f)
    }
}

const result = {
    generatedAt: new Date().toISOString(),
    templateCount: files.length,
    strings: [...allStrings.entries()].map(([text, where]) => ({ text, where })),
    attrs: [...allAttrs.entries()].map(([text, where]) => ({ text, where })),
}

const json = JSON.stringify(result, null, 2)
if (outFile) {
    mkdirSync(dirname(outFile), { recursive: true })
    writeFileSync(outFile, json)
    console.log(`wrote ${outFile} (${files.length} templates, ${allStrings.size} strings, ${allAttrs.size} attrs)`)
} else {
    process.stdout.write(json)
}
