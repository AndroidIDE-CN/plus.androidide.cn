// 构建前读取蓝奏云公开文件夹的文件列表，生成 public/lanzou.json（文件名与分享页地址）。
// 网页不能跨域读取蓝奏云，所以在构建时取；官网服务器上由 deploy/lanzou.php 实时读取，解析方式相同。
// 失败不影响构建：保留已有快照，没有则写入空列表。
import {existsSync, mkdirSync, writeFileSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const ORIGIN = 'https://greglee.lanzouu.com'
const FOLDER = '/b0dpj2ceb'
const output = resolve(dirname(fileURLToPath(import.meta.url)), '../public/lanzou.json')

/** 请求一个地址，返回响应。 */
function request(path, options = {}) {
    return fetch(ORIGIN + path, {
        ...options,
        signal: AbortSignal.timeout(15000),
        headers: {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36', 'Accept-Language': 'zh-CN,zh;q=0.9', Referer: ORIGIN + FOLDER}
    })
}

/** 取正则的第一个分组，没有匹配说明页面改版了。 */
function pick(pattern, text) {
    const value = text.match(pattern)?.[1]
    if (value === undefined) throw new Error(`page changed: ${pattern}`)
    return value
}

/** 取请求参数：值可能直接写出，也可能是页面里的一个变量。 */
function param(name, page) {
    const value = pick(new RegExp(`'${name}'\\s*:\\s*([^,\\s]+)`), page)
    if (value.startsWith("'") || /^\d+$/.test(value)) return value.replaceAll("'", '')
    return pick(new RegExp(`var ${value}\\s*=\\s*'([^']*)'`), page)
}

/** 文件夹里的全部文件。 */
async function listFiles() {
    const page = await (await request(FOLDER)).text()
    const url = pick(/url\s*:\s*'(\/filemoreajax\.php[^']*)'/, page)
    const form = {lx: 2, rep: 0, up: 1}
    for (const name of ['fid', 'uid', 'puid', 't', 'k']) form[name] = param(name, page)
    const files = []
    for (let pg = 1; pg <= 5; pg++) {
        const data = await (await request(url, {method: 'POST', body: new URLSearchParams({...form, pg})})).json()
        if (Number(data.zt) !== 1) {
            // 2 表示没有更多文件；第一页就出错才算失败
            if (Number(data.zt) === 2 || files.length) break
            throw new Error(data.info || 'list failed')
        }
        for (const f of data.text) {
            // t 为 1 的是推广
            if (Number(f.t) !== 1 && /^\w+$/.test(f.id)) files.push({name: f.name_all.replaceAll('&amp;', '&'), url: `${ORIGIN}/${f.id}`})
        }
        if (data.text.length < 50) break
    }
    return files
}

mkdirSync(dirname(output), {recursive: true})
try {
    const files = await listFiles()
    writeFileSync(output, JSON.stringify({fetchedAt: new Date().toISOString(), files}))
    console.log(`[fetch-lanzou] ${files.length} files -> public/lanzou.json`)
} catch (err) {
    console.warn(`[fetch-lanzou] skipped: ${err.message}`)
    if (!existsSync(output)) writeFileSync(output, JSON.stringify({fetchedAt: new Date(0).toISOString(), files: []}))
}
