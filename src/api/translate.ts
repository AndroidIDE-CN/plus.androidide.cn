import axios from 'axios'

/** 一段译文及提供翻译的服务 */
export interface Translation {
    text: string
    service: string
}

interface Service {
    name: string
    translate: (text: string, target: string) => Promise<string>
}

/** MyMemory 单次请求的长度上限（字节） */
const MYMEMORY_LIMIT = 480

/**
 * 按句子把长文本切成不超过上限的几段。
 * @param text 原文
 */
function chunks(text: string): string[] {
    const size = (s: string) => new TextEncoder().encode(s).length
    const result: string[] = []
    let current = ''
    // 先按句子，句子仍然过长时按空格
    const parts = (text.match(/[^.!?。！？;；]+[.!?。！？;；]*\s*/g) ?? [text])
        .flatMap(s => size(s) > MYMEMORY_LIMIT ? s.match(/\S+\s*/g) ?? [s] : [s])
    for (const part of parts) {
        if (current && size(current + part) > MYMEMORY_LIMIT) {
            result.push(current)
            current = ''
        }
        current += part
    }
    if (current) result.push(current)
    return result
}

/** 可以从网页直接调用的翻译服务，前一个不通时换下一个（Google 在部分地区不可用） */
const SERVICES: Service[] = [
    {
        name: 'Google',
        async translate(text, target) {
            const res = await axios.get('https://translate.googleapis.com/translate_a/single', {
                params: {client: 'gtx', sl: 'auto', tl: target, dt: 't', q: text},
                timeout: 5000
            })
            return (res.data[0] as [string][]).map(s => s[0]).join('')
        }
    },
    {
        name: 'MyMemory',
        async translate(text, target) {
            const parts = await Promise.all(chunks(text).map(async q => {
                const res = await axios.get('https://api.mymemory.translated.net/get', {
                    params: {q, langpair: `en|${target}`},
                    timeout: 10000
                })
                if (Number(res.data.responseStatus) !== 200) throw new Error(res.data.responseDetails)
                return res.data.responseData.translatedText as string
            }))
            return parts.join(/^(zh|ja)/.test(target) ? '' : ' ')
        }
    }
]

/** 本次访问中可用的服务下标，避免每次都等不通的服务超时 */
let working = 0
/** 已翻译的内容，键为“语言 + 原文” */
const cache = new Map<string, Translation>()

/**
 * 翻译一组文字。
 * @param texts 原文
 * @param target 目标语言标签
 * @returns 原文到译文的对应
 * @throws 所有服务都不可用时
 */
export async function translateAll(texts: string[], target: string): Promise<Map<string, Translation>> {
    const missing = [...new Set(texts)].filter(t => !cache.has(`${target}\n${t}`))
    if (missing.length) {
        let failure: unknown
        let done = false
        for (let i = working; i < SERVICES.length && !done; i++) {
            const {name, translate} = SERVICES[i]
            try {
                const results = await Promise.all(missing.map(t => translate(t, target)))
                results.forEach((text, k) => cache.set(`${target}\n${missing[k]}`, {text, service: name}))
                working = i
                done = true
            } catch (e) {
                failure = e
            }
        }
        if (!done) {
            working = 0
            throw failure
        }
    }
    return new Map(texts.map(t => [t, cache.get(`${target}\n${t}`)!]))
}
