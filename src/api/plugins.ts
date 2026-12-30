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
    /** files 是 .aidl 这样的扩展名或完整的文件名 */
    languages: { name: string, files: string[] }[]
    /** 代码里用到的接口，目录没有登记时为 null */
    access: string[] | null
    /** 安全公告：versionCode 小于 below 的版本有严重问题 */
    advisory: { below: number, text: Texts } | null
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

/** 会联网、运行程序、改文件等要留意的接口，与应用的 PluginAccess 一致；其余是 AIDE+ 自己的功能 */
export const SENSITIVE_ACCESS = ['ai', 'network', 'process', 'server', 'terminal', 'files', 'code', 'reflection', 'clipboard', 'apps']
export const FEATURE_ACCESS = ['edit', 'project', 'build', 'editor', 'preview', 'actions', 'mcp', 'language', 'content']

/**
 * 目录里的最新版本自己有没有安全问题（还没有修好的版本）。
 * @param plugin 插件
 */
export function isUnsafe(plugin: Plugin): boolean {
    return !!plugin.advisory && plugin.versionCode < plugin.advisory.below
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
