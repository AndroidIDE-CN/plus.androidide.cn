import axios from 'axios'
import {REMOTE_DATA_URL} from '@/config'

/** 构建时生成的数据快照，都带生成时间 */
export interface Snapshot {
    fetchedAt: string
}

/**
 * 读取一份快照。
 * @param url 快照地址
 * @returns 快照内容，加载失败或格式不对时返回 null
 */
async function loadFrom<T extends Snapshot>(url: string): Promise<T | null> {
    try {
        const res = await axios.get(url, {timeout: 6000})
        return typeof res.data?.fetchedAt === 'string' ? res.data : null
    } catch {
        return null
    }
}

/**
 * 加载快照：随站点部署的一份只在重新部署时更新，GitHub Pages 上的一份每 6 小时更新，取较新的。
 * @param file 文件名，例如 releases.json
 * @returns 较新的快照，都加载失败时返回 null
 */
export async function loadSnapshot<T extends Snapshot>(file: string): Promise<T | null> {
    const [local, remote] = await Promise.all([
        loadFrom<T>(`${import.meta.env.BASE_URL}${file}`),
        loadFrom<T>(`${REMOTE_DATA_URL}${file}`)
    ])
    if (!local || !remote) return local ?? remote
    return remote.fetchedAt > local.fetchedAt ? remote : local
}
