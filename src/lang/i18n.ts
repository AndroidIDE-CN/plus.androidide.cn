import { createI18n } from 'vue-i18n'
import de from './de'
import en from './en'
import zh from './zh'

/** 支持的语言 */
export const LANGUAGES = ['zh', 'en', 'de'] as const
export type Language = typeof LANGUAGES[number]

/** 语言菜单里显示的名字 */
export const LANGUAGE_NAMES: Record<Language, string> = {zh: '简体中文', en: 'English', de: 'Deutsch'}

/**
 * 决定初始语言：优先用户手动选择，其次浏览器语言，都不支持时用英文。
 * @returns 语言代码
 */
function detectLanguage(): Language {
    const saved = localStorage.getItem('language')
    if (saved && (LANGUAGES as readonly string[]).includes(saved)) return saved as Language
    const browser = navigator.language?.toLowerCase() ?? ''
    return LANGUAGES.find(l => browser.startsWith(l)) ?? 'en'
}

export const i18n = createI18n({
    legacy: false,
    locale: detectLanguage(),
    fallbackLocale: 'en',
    globalInjection: true,
    messages: { de, en, zh }
})

/** 让 <html lang> 跟随界面语言，屏幕阅读器与断字依赖它 */
function applyHtmlLang(language: Language) {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language
}

applyHtmlLang(i18n.global.locale.value as Language)

/**
 * 就地切换语言并记住选择，不刷新页面。
 * @param language 目标语言
 */
export function changeLanguage(language: Language) {
    localStorage.setItem('language', language)
    i18n.global.locale.value = language
    applyHtmlLang(language)
}

export default i18n
