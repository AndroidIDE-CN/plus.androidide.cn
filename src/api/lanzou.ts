import axios from 'axios'
import {loadSnapshot} from './snapshot'
import type {Snapshot} from './snapshot'

interface LanzouList extends Snapshot {
    files: { name: string, url: string }[]
}

/** 服务器上的解析脚本，只有部署到官网的构建才有（见 scripts/package-site.mjs） */
const RESOLVER: string = import.meta.env.VITE_LANZOU_RESOLVER || ''

/**
 * 获取蓝奏云上已有的文件。官网上由服务器解析，点了直接下载；其他部署给出分享页。
 * @returns 文件名到下载地址的对应，取不到时为空
 */
export async function fetchLanzou(): Promise<Map<string, string>> {
    if (RESOLVER) {
        try {
            const {data} = await axios.get<LanzouList>(RESOLVER, {timeout: 15000})
            return new Map(data.files.map(f => [f.name, `${RESOLVER}?name=${encodeURIComponent(f.name)}`]))
        } catch {
            // 脚本不可用时改用快照里的分享页
        }
    }
    const list = await loadSnapshot<LanzouList>('lanzou.json')
    return new Map((list?.files ?? []).map(f => [f.name, f.url]))
}
