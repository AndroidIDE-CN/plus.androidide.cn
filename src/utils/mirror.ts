import {computed, reactive, ref} from 'vue'
import {fetchReleases} from '@/api/github'
import {DOWNLOAD_MIRRORS} from '@/config'

/** 选择的 GitHub 下载线路前缀，下载页与插件页共用并记住；线路已经下架时回到直连 */
const saved = ref(localStorage.getItem('downloadMirror') ?? '')

export const mirror = computed({
    get: () => DOWNLOAD_MIRRORS.some(m => m.prefix === saved.value) ? saved.value : '',
    set: value => {
        saved.value = value
        localStorage.setItem('downloadMirror', value)
    }
})

/**
 * 按所选线路拼接下载地址，不是 GitHub 的地址不变。
 * @param url 原始下载地址
 */
export function downloadUrl(url: string): string {
    return url.startsWith('https://github.com/') ? mirror.value + url : url
}

/** 测速结果：毫秒数，或不可用；没有记录表示没测 */
export const speeds = reactive(new Map<string, number | 'failed'>())
export const testing = ref(false)

/**
 * 从访问者的网络测试各条线路：下载一个最小的发布附件，内容与 GitHub 公布的 SHA-256 一致才算可用。
 * 只有允许网页跨域读取的线路能测。
 */
export async function testMirrors(): Promise<void> {
    if (testing.value) return
    testing.value = true
    speeds.clear()
    try {
        const {releases} = await fetchReleases()
        const file = releases[0]?.assets.filter(a => a.digest).sort((a, b) => a.size - b.size)[0]
        if (!file) return
        await Promise.all(DOWNLOAD_MIRRORS.filter(m => m.testable).map(async ({prefix}) => {
            const start = performance.now()
            try {
                const res = await fetch(prefix + file.url, {cache: 'no-store', signal: AbortSignal.timeout(10000)})
                const data = await res.arrayBuffer()
                const time = Math.round(performance.now() - start)
                const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)), b => b.toString(16).padStart(2, '0')).join('')
                speeds.set(prefix, file.digest === `sha256:${hash}` ? time : 'failed')
            } catch {
                speeds.set(prefix, 'failed')
            }
        }))
    } catch {
        // 取不到发布列表时没有可以校验的文件，全部显示为未测
    } finally {
        testing.value = false
    }
}
