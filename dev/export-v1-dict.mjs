#!/usr/bin/env node
/**
 * 把 v1（HoPGoldy / screeps-cn / gongfuture 三库同源）的词典导出成 JSON，
 * 方便新引擎复用其中已经翻好的条目，并统计覆盖率。
 *
 * 用法：node dev/export-v1-dict.mjs <v1-src-dir> [out.json]
 */
import { build } from 'esbuild'
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const v1src = resolve(process.argv[2] || '')
const outFile = process.argv[3] || 'dev/out/v1-dict.json'
if (!existsSync(join(v1src, 'pages/index.ts'))) {
    console.error('usage: node dev/export-v1-dict.mjs <v1-src-dir> [out.json]')
    process.exit(1)
}

const tmp = join(v1src, '__v1_bundle.mjs')

await build({
    entryPoints: [join(v1src, 'pages/index.ts')],
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    outfile: tmp,
    logLevel: 'silent',
    alias: { utils: join(v1src, 'utils.ts') }
})

// v1 的 tips.ts 在模块初始化时就会读 localStorage，这里给个最小桩
globalThis.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
}
const noop = () => {}
const fakeEl = () => ({
    style: {},
    dataset: {},
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
    appendChild: noop,
    removeChild: noop,
    insertBefore: noop,
    setAttribute: noop,
    getAttribute: () => null,
    addEventListener: noop,
    querySelector: () => null,
    querySelectorAll: () => [],
    cloneNode: fakeEl
})
globalThis.document = {
    head: fakeEl(),
    body: fakeEl(),
    createElement: fakeEl,
    createTextNode: () => ({}),
    querySelector: fakeEl,
    querySelectorAll: () => []
}
globalThis.window = globalThis

const mod = await import(pathToFileURL(tmp).href)
const pages = mod.default

const serialize = (v) => {
    if (typeof v === 'function') return { __fn: v.toString() }
    if (v instanceof RegExp) return { __re: v.source, flags: v.flags }
    if (Array.isArray(v)) return v.map(serialize)
    if (v && typeof v === 'object') {
        const o = {}
        for (const k of Object.keys(v)) o[k] = serialize(v[k])
        return o
    }
    return v
}

const data = serialize(pages)
mkdirSync(dirname(outFile), { recursive: true })
writeFileSync(outFile, JSON.stringify(data, null, 2))

let plain = 0
let regex = 0
let fn = 0
let selector = 0
for (const page of data) {
    for (const c of page.content) {
        if (c.selector) selector++
        const src = c['en-US']
        if (typeof src === 'string') plain++
        else if (src && src.__re) regex++
        else if (src && src.__fn) fn++
    }
}
console.log(
    `v1 dict exported: ${data.length} pages, ${plain} plain, ${regex} regex, ${fn} fn, ${selector} selector entries -> ${outFile}`
)
