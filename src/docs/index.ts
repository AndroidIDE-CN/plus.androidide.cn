/** 文档条目：id 对应 zh/、en/ 与 de/ 目录下的 Markdown 文件名，标题在 i18n 的 docs.items 中 */
export interface DocEntry {
    id: string
    icon: string
}

/** 文档顺序，决定侧边栏与上一篇/下一篇 */
export const DOCS: DocEntry[] = [
    {id: 'getting-started', icon: 'rocket_launch'},
    {id: 'home-plugins', icon: 'home'},
    {id: 'plugin-dev', icon: 'extension'},
    {id: 'project-build', icon: 'build'},
    {id: 'java-compiler', icon: 'code'},
    {id: 'ndk-cmake', icon: 'memory'},
    {id: 'editor-preview', icon: 'preview'},
    {id: 'debug-logcat', icon: 'bug_report'},
    {id: 'signing-protection', icon: 'verified_user'},
    {id: 'terminal', icon: 'terminal'},
    {id: 'faq', icon: 'help'}
]

const sources = import.meta.glob('./*/*.md', {query: '?raw', import: 'default'}) as Record<string, () => Promise<string>>

/** 已加载的原文，键为文件路径 */
const loaded = new Map<string, string>()

/**
 * 当前语言的文档路径，缺失时依次回退到英文、中文。
 * @param id 文档 id
 * @param locale 当前语言
 */
function docPath(id: string, locale: string): string | undefined {
    return [locale, 'en', 'zh'].map(l => `./${l}/${id}.md`).find(p => p in sources)
}

/**
 * 取已经加载过的文档，没有加载过时返回 undefined。已加载的文档可以在同一帧内换上，切换时不闪。
 * @param id 文档 id
 * @param locale 当前语言
 */
export function cachedDoc(id: string, locale: string): string | undefined {
    return loaded.get(docPath(id, locale) ?? '')
}

/**
 * 按语言加载文档原文。
 * @param id 文档 id
 * @param locale 当前语言
 * @returns Markdown 原文，文档不存在时返回 null
 */
export async function loadDoc(id: string, locale: string): Promise<string | null> {
    const path = docPath(id, locale)
    if (!path) return null
    const md = loaded.get(path) ?? await sources[path]()
    loaded.set(path, md)
    return md
}
