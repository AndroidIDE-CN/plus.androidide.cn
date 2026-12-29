// 构建前从插件仓库 AIDE-Plus-Plugins 拉取官方与社区目录，精简后写入 public/plugins.json，供插件页使用。
// 拉取失败不会让构建失败：保留已有快照，没有则写入空列表。
import {existsSync, mkdirSync, writeFileSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const BASE = 'https://raw.githubusercontent.com/AndroidIDE-CN/AIDE-Plus-Plugins/main'
const DOWNLOAD_PREFIX = 'https://github.com/AndroidIDE-CN/AIDE-Plus-Plugins/releases/download/'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = resolve(root, 'public/plugins.json')

/**
 * 读取一份目录，每个插件只留最新版本。
 * @param file 目录文件名
 * @param official 是否官方目录
 */
async function load(file, official) {
    const res = await fetch(`${BASE}/${file}`)
    if (!res.ok) throw new Error(`${file}: ${res.status} ${res.statusText}`)
    const latest = new Map()
    for (const p of (await res.json()).plugins || []) {
        const m = p.manifest
        if (!m?.id || !m.name || !String(p.url).startsWith(DOWNLOAD_PREFIX)) continue
        const old = latest.get(m.id)
        if (old && old.versionCode >= (m.versionCode || 0)) continue
        latest.set(m.id, {
            id: m.id,
            name: m.name,
            names: m.names || {},
            version: m.version,
            versionCode: m.versionCode || 0,
            author: m.author || '',
            description: m.description || '',
            descriptions: {'zh-CN': m.descriptions?.['zh-CN'], de: m.descriptions?.de},
            minHostApi: m.minHostApi || 0,
            languageServer: !!m.languageServers,
            official,
            license: p.license || '',
            size: p.size,
            published: p.published,
            url: p.url,
            icon: String(p.icon || '').startsWith('data:image/') ? p.icon : ''
        })
    }
    return [...latest.values()]
}

async function main() {
    const plugins = (await Promise.all([load('official.json', true), load('index.json', false)])).flat()
    mkdirSync(dirname(output), {recursive: true})
    writeFileSync(output, JSON.stringify({fetchedAt: new Date().toISOString(), plugins}))
    console.log(`[fetch-plugins] ${plugins.length} plugins -> public/plugins.json`)
}

main().catch(err => {
    console.warn(`[fetch-plugins] skipped: ${err.message}`)
    if (!existsSync(output)) {
        mkdirSync(dirname(output), {recursive: true})
        writeFileSync(output, JSON.stringify({fetchedAt: new Date(0).toISOString(), plugins: []}))
    }
})
