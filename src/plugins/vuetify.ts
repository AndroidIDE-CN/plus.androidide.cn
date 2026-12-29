import 'vuetify/styles'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import {ref} from 'vue'
import {createVuetify} from 'vuetify'
import {md2} from 'vuetify/blueprints'
import {aliases, md} from 'vuetify/iconsets/md'
import {CUSTOM_THEME_COLOR} from '@/config'

/** 明暗模式：light / dark / auto（跟随系统） */
export type ThemeMode = 'light' | 'dark' | 'auto'

const media = window.matchMedia('(prefers-color-scheme: dark)')

/** 黑白配色的标识，也是默认主题色 */
export const MONO = 'mono'

/** 当前主题色（HEX 或 MONO），浅色模式的顶栏直接用它 */
export const themeColor = ref(CUSTOM_THEME_COLOR)

/**
 * 相对亮度（WCAG），0 为黑、1 为白。
 * @param rgb 0 到 255 的三个分量
 */
function luminance(rgb: number[]): number {
    const [r, g, b] = rgb.map(v => {
        const c = v / 255
        return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4
    })
    return .2126 * r + .7152 * g + .0722 * b
}

/**
 * 把颜色逐步调深（浅色主题）或调浅（深色主题），直到在卡片底色上看得清（对比度至少 4.5）。
 * @param color HEX 颜色
 * @param dark 是否深色主题
 */
function readable(color: string, dark: boolean): string {
    const base = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16))
    const target = dark ? 255 : 0
    const surface = dark ? luminance([30, 30, 30]) : 1
    let rgb = base
    for (let step = 1; step <= 20; step++) {
        const own = luminance(rgb)
        if ((Math.max(own, surface) + .05) / (Math.min(own, surface) + .05) >= 4.5) break
        rgb = base.map(v => Math.round(v + (target - v) * step / 20))
    }
    return '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('')
}

/**
 * 求某个明暗主题下实际使用的主色：黑白配色在浅色下为近黑色，深色下为近白色；其他颜色保证文字看得清。
 * @param color HEX 颜色或 MONO
 * @param dark 是否深色主题
 * @returns HEX 颜色
 */
function primaryOf(color: string, dark: boolean): string {
    if (color === MONO) return dark ? '#EEEEEE' : '#212121'
    return /^#[\da-f]{6}$/i.test(color) ? readable(color, dark) : color
}

/**
 * 读取保存的明暗模式，旧版本存的值不合法时回退为跟随系统。
 * @returns 明暗模式
 */
export function savedThemeMode(): ThemeMode {
    const v = localStorage.getItem('theme')
    return v === 'light' || v === 'dark' ? v : 'auto'
}

/**
 * 把明暗模式解析为 Vuetify 主题名。
 * @param mode 明暗模式
 * @returns 'light' 或 'dark'
 */
function resolveTheme(mode: ThemeMode): 'light' | 'dark' {
    if (mode === 'auto') return media.matches ? 'dark' : 'light'
    return mode
}

// MD2 蓝图：大写按钮、4dp 圆角、阴影卡片、filled 输入框；图标改用本地 Material Icons 字体
const vuetify = createVuetify({
    blueprint: md2,
    icons: {
        defaultSet: 'md',
        aliases,
        sets: {md}
    },
    theme: {
        defaultTheme: resolveTheme(savedThemeMode()),
        themes: {
            light: {
                colors: {
                    primary: primaryOf(CUSTOM_THEME_COLOR, false),
                    secondary: '#616161',
                    background: '#FAFAFA'
                }
            },
            dark: {
                colors: {
                    primary: primaryOf(CUSTOM_THEME_COLOR, true),
                    secondary: '#BDBDBD',
                    background: '#121212',
                    surface: '#1E1E1E'
                }
            }
        }
    }
})

/**
 * 切换明暗模式并保存；auto 时会继续跟随系统变化。
 * @param mode 明暗模式
 */
export function applyThemeMode(mode: ThemeMode) {
    localStorage.setItem('theme', mode)
    vuetify.theme.change(resolveTheme(mode))
}

/**
 * 修改主题色（明暗两套同时修改）并保存。
 * @param color HEX 颜色或 MONO
 */
export function applyPrimaryColor(color: string) {
    localStorage.setItem('themeColor', color)
    themeColor.value = color
    vuetify.theme.themes.value.light.colors.primary = primaryOf(color, false)
    vuetify.theme.themes.value.dark.colors.primary = primaryOf(color, true)
}

media.addEventListener('change', () => {
    if (savedThemeMode() === 'auto') vuetify.theme.change(resolveTheme('auto'))
})

export default vuetify
