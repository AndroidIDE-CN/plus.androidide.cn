/** 首页展示的应用截图：id 对应 public/shots/<id>.webp，标题在 i18n 的 shots.<id> */
export const SHOTS = ['home', 'templates', 'editor', 'preview', 'designer', 'terminal', 'plugins', 'toolchain', 'icons'] as const

/**
 * 截图地址，带上部署子路径。
 * @param id 截图 id
 */
export function shotUrl(id: string): string {
    return `${import.meta.env.BASE_URL}shots/${id}.webp`
}
