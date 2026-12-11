#!/usr/bin/env node
/**
 * 导出当前词典（src/dict + src/pages）为 JSON，给覆盖率脚本用。
 *
 * 用法：node dev/export-dict.mjs [out.json]
 */
import { build } from 'esbuild'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'

const outFile = process.argv[2] || 'dev/out/current-dict.json'
const tmp = 'dev/out/__dict_bundle.mjs'

// 词典文件里会碰到 localStorage / document，给个最小桩
const noop = () => {}
const fakeEl = () => ({
    style: {},
    dataset: {},
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
    appendChild: noop,
    setAttribute: noop,
    getAttribute: () => null,
    addEventListener: noop,
    querySelector: () => null,
    querySelectorAll: () => []
})
globalThis.localStorage = { getItem: () => null, setItem: noop, removeItem: noop }
globalThis.document = {
    head: fakeEl(),
    body: fakeEl(),
    createElement: fakeEl,
    querySelector: () => fakeEl(),
    querySelectorAll: () => []
}
globalThis.window = globalThis

mkdirSync(dirname(tmp), { recursive: true })
await build({
    entryPoints: ['src/dict/index.ts'],
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    outfile: tmp,
    logLevel: 'silent',
    alias: {
        utils: './src/core/helpers.ts',
        setting: './src/config.ts',
        '@/setting': './src/config.ts'
    }
})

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

let exact = 0
let regex = 0
let selector = 0
for (const page of data) {
    for (const c of page.content) {
        if (c.selector) selector++
        else if (typeof c['en-US'] === 'string') exact++
        else if (c['en-US'] && c['en-US'].__re) regex++
    }
}
console.log(`current dict: ${data.length} page groups, ${exact} exact, ${regex} regex, ${selector} selector -> ${outFile}`)
