import {watch} from 'vue'
import {fetchReleases} from '@/api/github'
import {fetchPlugins} from '@/api/plugins'
import {SHOTS, shotUrl} from '@/data/shots'
import {DOCS, loadDoc} from '@/docs'
import i18n from '@/lang/i18n'
import router from '@/router'
import {showImages} from './images'

/** 保留引用，图片才会一直留在内存里，切换页面时直接显示 */
const images: HTMLImageElement[] = []

function loadImages() {
    if (images.length) return
    for (const id of [...SHOTS, 'tablet']) {
        const img = new Image()
        img.src = shotUrl(id)
        images.push(img)
    }
}

/**
 * 首屏显示完、浏览器空闲后，提前加载其他页面的代码、文档、数据和截图，之后切换页面不用再等。
 * 用户开了省流量模式时不加载；隐藏图片时不下载截图。
 */
export function prefetchPages() {
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return
    const idle = window.requestIdleCallback ?? ((run: () => void) => setTimeout(run, 300))
    idle(() => {
        for (const route of router.getRoutes()) {
            const page = route.components?.default
            if (typeof page === 'function') (page as () => Promise<unknown>)().catch(() => {})
        }
        watch(i18n.global.locale, locale => DOCS.forEach(d => loadDoc(d.id, locale).catch(() => {})), {immediate: true})
        fetchPlugins()
        fetchReleases().catch(() => {})
        watch(showImages, show => show && loadImages(), {immediate: true})
    })
}
