#!/usr/bin/env node
/**
 * 打包脚本：把 src 打成单个油猴脚本。
 *
 * 用法：
 *   node build.mjs           # 构建一次
 *   node build.mjs --watch   # 监听构建
 */
import { build, context } from 'esbuild'
import { mkdirSync, readFileSync, copyFileSync } from 'node:fs'
import { dirname } from 'node:path'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const watch = process.argv.includes('--watch')

const OUT_FILE = 'dist/screeps-chinese-pack.user.js'

const banner = `// ==UserScript==
// @name         screeps-chinese-pack-continue
// @name:zh-CN   Screeps 汉化（续）
// @name:en      Screeps Chinese Pack (continued)
// @namespace    https://github.com/gongfuture/screeps-chinese-pack-continue
// @version      ${pkg.version}
// @description  Chinese localization for the Screeps web client: room panels, market, inventory, seasons lobby, account pages.
// @description:zh-CN 把 screeps.com 网页客户端汉化：房间面板、市场、库存、赛季大厅、账号设置都翻，代码/控制台/聊天保持原样。
// @author       gongfuture（原作者 HoPGoldy）
// @homepageURL  https://github.com/gongfuture/screeps-chinese-pack-continue
// @supportURL   https://github.com/gongfuture/screeps-chinese-pack-continue/issues
// @match        https://screeps.com/*
// @match        https://*.screeps.com/*
// @run-at       document-start
// @grant        none
// @license      MIT
// @compatible   chrome
// @compatible   firefox
// @compatible   edge
// ==/UserScript==
`

mkdirSync(dirname(OUT_FILE), { recursive: true })

/** @type {import('esbuild').BuildOptions} */
const options = {
    entryPoints: ['src/main.ts'],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['chrome76'],
    outfile: OUT_FILE,
    banner: { js: banner },
    charset: 'utf8',
    legalComments: 'none',
    sourcemap: false,
    minify: false,
    define: {
        __ZH_PACK_VERSION__: JSON.stringify(pkg.version)
    },
    alias: {
        utils: './src/core/helpers.ts',
        setting: './src/config.ts',
        '@/setting': './src/config.ts'
    },
    logLevel: 'info'
}

const finalize = () => {
    // 兼容旧发布仓库的文件名（screeps-cn/screeps-chinese-pack-release 里是 main.js）
    copyFileSync(OUT_FILE, 'dist/main.js')
    console.log(`✓ built ${OUT_FILE}`)
}

if (watch) {
    const ctx = await context({
        ...options,
        plugins: [
            {
                name: 'notify',
                setup(build) {
                    build.onEnd((result) => {
                        if (result.errors.length === 0) finalize()
                    })
                }
            }
        ]
    })
    await ctx.watch()
    console.log('watching...')
} else {
    await build(options)
    finalize()
}
