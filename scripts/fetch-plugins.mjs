// 构建前从插件仓库 AIDE-Plus-Plugins 拉取官方与社区目录，精简后写入 public/plugins.json，供插件页使用。
// 拉取失败不会让构建失败：保留已有快照，没有则写入空列表。
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const BASE = 'https://raw.githubusercontent.com/AndroidIDE-CN/AIDE-Plus-Plugins/main'
const DOWNLOAD_PREFIX = 'https://github.com/AndroidIDE-CN/AIDE-Plus-Plugins/releases/download/'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = resolve(root, 'public/plugins.json')

const RELEASES = 'https://api.github.com/repos/AndroidIDE-CN/AIDE-Plus-Plugins/releases'

/** 站点支持的语言，按清单里的语言标签 */
const TAGS = ['en', 'zh-CN', 'de']

/**
 * 只留站点用得到的语言，减小快照。
 * @param text 字符串，或按语言标签的对象
 */
function pick(text) {
    if (!text) return {}
    if (typeof text === 'string') return {en: text}
    return Object.fromEntries(TAGS.filter(t => text[t]).map(t => [t, text[t]]))
}

/**
 * 插件支持的语言：语言服务器、清单声明的高亮，以及目录里注明的由代码注册的语言；名称相同的合并。
 * @param m 清单
 * @param registered 目录项的 languages，files 是 *.aidl 这样的文件名
 */
function languages(m, registered) {
    const found = new Map()
    const add = (name, files) => found.set(name, [...new Set([...(found.get(name) || []), ...files])])
    for (const l of [...(m.languageServers || []), ...(m.languages || [])]) {
        if (l.name) add(l.name, [...(l.extensions || []).map(e => '.' + e.replace(/^\./, '')), ...(l.fileNames || [])])
    }
    for (const l of registered || []) add(l.name, (l.files || []).map(f => f.replace(/^\*\./, '.')))
    return [...found].map(([name, files]) => ({name, files}))
}

/**
 * 读取插件仓库的全部发布，按插件 id 汇总下载次数与历史版本。标签形如 <id>-<versionCode>。
 * 失败时（例如匿名请求被限流）沿用上次快照里的数据，没有则返回 null，页面不显示这两项。
 */
async function loadReleases() {
    const headers = {Accept: 'application/vnd.github+json', 'User-Agent': 'plus.androidide.cn-build'}
    const token = process.env.GITHUB_TOKEN
    if (token) headers.Authorization = `Bearer ${token}`
    const byId = new Map()
    try {
        for (let page = 1; page <= 10; page++) {
            const res = await fetch(`${RELEASES}?per_page=100&page=${page}`, {headers})
            if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
            const list = await res.json()
            for (const r of list) {
                const [, id, code] = r.tag_name.match(/^(.+)-(\d+)$/) || []
                const asset = r.assets.find(a => a.name.endsWith('.aplug'))
                if (!id || !asset || r.draft) continue
                const item = byId.get(id) || {downloads: 0, versions: []}
                item.downloads += asset.download_count
                // 发布说明第一行形如 “YAML 1.0，AIDE+ 的官方插件”
                const version = r.body?.split('\n')[0].match(/ (\d[\w.-]*)，/)?.[1] || code
                item.versions.push({versionCode: Number(code), version, published: r.published_at, url: asset.browser_download_url})
                byId.set(id, item)
            }
            if (list.length < 100) break
        }
        return byId
    } catch (err) {
        console.warn(`[fetch-plugins] releases skipped: ${err.message}`)
        if (!existsSync(output)) return null
        const old = JSON.parse(readFileSync(output, 'utf8')).plugins.filter(p => p.downloads != null)
        return new Map(old.map(p => [p.id, {downloads: p.downloads, versions: [...p.history, {versionCode: p.versionCode, version: p.version, published: p.published, url: p.url}]}]))
    }
}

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
            kind: m.lua ? 'lua' : m.entry ? 'java' : 'declarative',
            desktop: !!m.desktop,
            homepage: String(m.homepage || '').startsWith('https://') ? m.homepage : '',
            sha256: p.sha256 || '',
            notes: p.notes || '',
            languages: languages(m, p.languages),
            access: Array.isArray(p.access) ? p.access : null,
            advisory: p.advisory?.below > 0 && p.advisory.text ? {below: p.advisory.below, text: {...pick(p.advisory.texts), en: p.advisory.text}} : null,
            templates: (m.templates || []).map(t => ({
                name: {...pick(t.names), en: t.name},
                description: {...pick(t.descriptions), en: t.description || ''}
            })),
            settings: (m.settings || []).filter(s => s.title).map(s => ({title: pick(s.title), summary: pick(s.summary)})),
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
    const [official, community, releases] = await Promise.all([load('official.json', true), load('index.json', false), loadReleases()])
    const plugins = [...official, ...community].map(p => {
        const release = releases?.get(p.id)
        return {
            ...p,
            downloads: release?.downloads ?? null,
            history: (release?.versions || []).filter(v => v.versionCode < p.versionCode).sort((a, b) => b.versionCode - a.versionCode)
        }
    })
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
