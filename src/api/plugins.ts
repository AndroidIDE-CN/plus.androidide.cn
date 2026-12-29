import {loadSnapshot} from './snapshot'
import type {Snapshot} from './snapshot'

/** 按语言标签的文字，英文总是有的，其他语言可能缺 */
export type Texts = Record<string, string | undefined>

/** 插件目录里的一项，由 scripts/fetch-plugins.mjs 生成 */
export interface Plugin {
    id: string
    name: string
    names: Record<string, string>
    version: string
    versionCode: number
    author: string
    description: string
    /** 按语言标签的介绍，缺少的语言用 description（英文） */
    descriptions: Texts
    /** 需要的宿主 API 版本 */
    minHostApi: number
    languageServer: boolean
    /** 实现方式 */
    kind: 'java' | 'lua' | 'declarative'
    /** 电脑版也能用 */
    desktop: boolean
    homepage: string
    sha256: string
    /** 本版更新说明，一般是英文 */
    notes: string
    languages: { name: string, extensions: string[] }[]
    templates: { name: Texts, description: Texts }[]
    settings: { title: Texts, summary: Texts }[]
    /** 全部版本的下载次数，构建时取不到则为 null */
    downloads: number | null
    history: { versionCode: number, version: string, published: string, url: string }[]
    official: boolean
    license: string
    size: number
    published: string
    url: string
    icon: string
}

export type PluginCategory = 'language' | 'preview' | 'build' | 'tools'

export const PLUGIN_CATEGORIES: PluginCategory[] = ['language', 'preview', 'build', 'tools']

/** 目录本身没有分类，按 id 归类；语言服务按声明判断，没列出的归入工具 */
const CATEGORY_IDS: Partial<Record<PluginCategory, string[]>> = {
    language: ['aidl', 'smali', 'cmake', 'markdown', 'sql', 'diff', 'toml', 'lua', 'proguard'],
    preview: ['pdf', 'sqlite', 'media', 'binaryplist', 'certificate', 'csv', 'json', 'font', 'notebook', 'mermaid', 'libgdx'],
    build: ['javac', 'bundle', 'aboutlibraries', 'p4a', 'stringfog', 'blackobfuscator', 'dexvmp', 'dptshell', 'arkjiagu']
}

/**
 * 插件所属分类。
 * @param plugin 插件
 */
export function pluginCategory(plugin: Plugin): PluginCategory {
    if (plugin.languageServer) return 'language'
    const key = plugin.official ? plugin.id.replace(/^io\.github\.aideplus\./, '') : ''
    return PLUGIN_CATEGORIES.find(c => CATEGORY_IDS[c]?.includes(key)) ?? 'tools'
}

/**
 * 当前语言下的插件名。
 * @param plugin 插件
 * @param locale 界面语言
 */
export function pluginName(plugin: Plugin, locale: string): string {
    return plugin.names[locale === 'zh' ? 'zh-CN' : locale] || plugin.name
}

/** 本次访问中已加载的目录，再次进入插件页时直接使用 */
let cached: Promise<Plugin[] | null> | null = null

/**
 * 加载插件目录，成功后本次访问内不再重复请求。
 * @returns 按名称排序的插件，加载失败时返回 null
 */
export function fetchPlugins(): Promise<Plugin[] | null> {
    cached ??= loadPlugins().then(list => {
        if (!list) cached = null
        return list
    })
    return cached
}

async function loadPlugins(): Promise<Plugin[] | null> {
    const data = await loadSnapshot<Snapshot & { plugins: Plugin[] }>('plugins.json')
    if (!data?.plugins?.length) return null
    return [...data.plugins].sort((a, b) => a.name.localeCompare(b.name, 'en'))
}
