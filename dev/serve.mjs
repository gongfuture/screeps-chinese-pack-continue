#!/usr/bin/env node
/**
 * 本地调试用的小服务器：给 screeps.com 页面提供构建产物（带 CORS 头）。
 *
 * 用法：node dev/serve.mjs [port]
 * 然后在游戏页面控制台里：
 *   const code = await (await fetch('http://127.0.0.1:8751/screeps-chinese-pack.user.js')).text()
 *   const s = document.createElement('script'); s.textContent = code; document.head.appendChild(s)
 */
import { createServer } from 'node:http'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const port = Number(process.argv[2] || 8751)
const root = 'dist'

const server = createServer((req, res) => {
    const url = (req.url || '/').split('?')[0].replace(/^\//, '') || 'screeps-chinese-pack.user.js'
    const file = join(root, url)
    if (!existsSync(file)) {
        res.writeHead(404, { 'Access-Control-Allow-Origin': '*' })
        res.end('not found')
        return
    }
    const body = readFileSync(file)
    res.writeHead(200, {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-store'
    })
    res.end(body)
})

server.listen(port, '127.0.0.1', () => {
    console.log(`serving ${root} on http://127.0.0.1:${port}/`)
})
