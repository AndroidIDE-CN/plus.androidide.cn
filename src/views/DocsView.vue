<script setup lang="ts">
import {computed, ref, watch} from "vue"
import {useRoute, useRouter} from "vue-router"
import {useI18n} from "vue-i18n"
import {cachedDoc, DOCS, loadDoc} from "@/docs"
import {REPO_URL} from "@/config"
import {renderMarkdown} from "@/utils/format"
import {showImages, toggleImages} from "@/utils/images"
import {shotUrl} from "@/data/shots"
import ImageViewer from "@/components/ImageViewer.vue"
import type {ViewerImage} from "@/components/ImageViewer.vue"

interface TocItem {
  id: string
  text: string
  level: number
}

const route = useRoute()
const router = useRouter()
const {locale} = useI18n()

const html = ref('')
const toc = ref<TocItem[]>([])
const loading = ref(true)
const notFound = ref(false)
const content = ref<HTMLElement | null>(null)
/** 当前文档是否带截图，没有时不显示开关 */
const hasImages = ref(false)
/** 正在放大查看的截图 */
const viewing = ref<ViewerImage | null>(null)

/** 当前文档 id，未指定时显示第一篇 */
const currentId = computed(() => (route.params.id as string) || DOCS[0].id)
const index = computed(() => DOCS.findIndex(d => d.id === currentId.value))
const prev = computed(() => index.value > 0 ? DOCS[index.value - 1] : null)
const next = computed(() => index.value >= 0 && index.value < DOCS.length - 1 ? DOCS[index.value + 1] : null)

/**
 * 给 h2/h3 生成锚点 id，并收集成目录。
 * @param raw 已过滤的 HTML
 * @returns 带锚点的 HTML 与目录
 */
function buildToc(raw: string): { html: string, toc: TocItem[] } {
  const tpl = document.createElement('template')
  tpl.innerHTML = raw
  const items: TocItem[] = []
  tpl.content.querySelectorAll('h2, h3').forEach((el, i) => {
    const id = `section-${i + 1}`
    el.id = id
    items.push({id, text: el.textContent || '', level: el.tagName === 'H2' ? 2 : 3})
  })
  return {html: tpl.innerHTML, toc: items}
}

/**
 * 把正文里的 ![标题](/shots/<id>.webp) 换成带标题、可点开放大的截图。
 * 隐藏时靠样式去掉；懒加载的图片在隐藏时不会下载，打开后已提前加载过，直接显示。
 * @param raw 已过滤的 HTML
 * @returns 处理后的 HTML 与是否含有截图
 */
function buildShots(raw: string): { html: string, found: boolean } {
  const tpl = document.createElement('template')
  tpl.innerHTML = raw
  const images = tpl.content.querySelectorAll<HTMLImageElement>('img[src^="/shots/"]')
  images.forEach(img => {
    const id = img.getAttribute('src')!.replace(/^\/shots\/|\.webp$/g, '')
    const wide = id === 'tablet'
    const title = img.alt
    const button = document.createElement('button')
    button.type = 'button'
    button.className = wide ? 'shot wide' : 'shot'
    button.dataset.shot = id
    img.setAttribute('loading', 'lazy')
    img.setAttribute('decoding', 'sync')
    img.setAttribute('width', wide ? '1920' : '720')
    img.setAttribute('height', wide ? '1200' : '1600')
    img.setAttribute('src', shotUrl(id))
    const caption = document.createElement('span')
    caption.textContent = title
    img.parentElement?.classList.add('doc-shots')
    img.replaceWith(button)
    button.append(img, caption)
  })
  return {html: tpl.innerHTML, found: images.length > 0}
}

/**
 * 显示一篇文档。
 * @param md 原文，null 表示文档不存在
 */
function show(md: string | null) {
  notFound.value = md === null
  loading.value = false
  const result = buildToc(md === null ? '' : renderMarkdown(md))
  const shots = buildShots(result.html)
  html.value = shots.html
  hasImages.value = shots.found
  toc.value = result.toc
}

/**
 * 切换到当前文档。加载过的立即换上；没加载过的先保留原来的内容，到了再换，页面不会变空。
 */
async function load() {
  const id = currentId.value
  const lang = locale.value
  const ready = cachedDoc(id, lang)
  if (ready !== undefined) return show(ready)
  const md = index.value >= 0 ? await loadDoc(id, lang).catch(() => null) : null
  // 等待期间又切到别的文档时，丢弃这次结果
  if (id === currentId.value && lang === locale.value) show(md)
}

/**
 * 打开另一篇文档。
 * @param id 文档 id
 */
function open(id: string) {
  router.push(`/docs/${id}`)
}

/**
 * 滚动到目录中的小节。
 * @param id 小节锚点
 */
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({behavior: 'smooth', block: 'start'})
}

/**
 * 点截图时放大；站内链接改用前端路由跳转，避免整页刷新。
 * @param event 点击事件
 */
function onContentClick(event: MouseEvent) {
  const shot = (event.target as HTMLElement).closest<HTMLElement>('[data-shot]')
  if (shot) {
    viewing.value = {src: shotUrl(shot.dataset.shot!), title: shot.textContent || ''}
    return
  }
  const link = (event.target as HTMLElement).closest('a')
  const href = link?.getAttribute('href')
  if (href && href.startsWith('/') && !href.startsWith('//')) {
    event.preventDefault()
    router.push(href)
  }
}

watch([currentId, locale], load, {immediate: true})
</script>

<template>
  <div class="docs-layout">
    <aside class="docs-nav">
      <v-select class="docs-select" :aria-label="$t('docs.title')" :model-value="currentId" :items="DOCS" item-value="id"
                :item-title="d => $t(`docs.items.${d.id}`)" prepend-inner-icon="menu_book" hide-details
                @update:model-value="open"></v-select>
      <v-card class="docs-list" elevation="1">
        <v-list nav density="compact" color="primary">
          <v-list-subheader>{{ $t('docs.title') }}</v-list-subheader>
          <v-list-item v-for="d in DOCS" :key="d.id" :prepend-icon="d.icon" :title="$t(`docs.items.${d.id}`)"
                       :active="d.id === currentId" @click="open(d.id)"></v-list-item>
        </v-list>
      </v-card>
    </aside>

    <v-card class="docs-content" elevation="1">
      <v-progress-linear v-if="loading" indeterminate color="primary"></v-progress-linear>
      <p v-else-if="notFound" class="empty-state">{{ $t('docs.notFound') }}</p>
      <v-btn v-if="!loading && !notFound && hasImages" class="docs-images" variant="text" size="small" color="primary"
             :aria-label="$t(showImages ? 'docs.hideImages' : 'docs.showImages')" @click="toggleImages">
        <v-icon :icon="showImages ? 'hide_image' : 'image'" size="20"></v-icon>
        <span>{{ $t(showImages ? 'docs.hideImages' : 'docs.showImages') }}</span>
      </v-btn>
      <div v-if="!loading && !notFound" ref="content" :class="['markdown-body', {'no-shots': !showImages}]" v-html="html" @click="onContentClick"></div>

      <nav class="docs-pager" v-if="!loading && !notFound">
        <v-btn v-if="prev" variant="outlined" prepend-icon="arrow_back" @click="open(prev.id)">
          {{ $t(`docs.items.${prev.id}`) }}
        </v-btn>
        <span class="spacer"></span>
        <v-btn v-if="next" variant="outlined" append-icon="arrow_forward" @click="open(next.id)">
          {{ $t(`docs.items.${next.id}`) }}
        </v-btn>
      </nav>
      <p class="docs-edit">
        <a :href="`${REPO_URL}/issues`" target="_blank" rel="noopener">{{ $t('docs.edit') }}</a>
      </p>
    </v-card>

    <ImageViewer :image="viewing" @close="viewing = null"/>

    <aside class="docs-toc" v-if="toc.length">
      <div class="docs-toc-title">{{ $t('docs.toc') }}</div>
      <a v-for="item in toc" :key="item.id" :class="['toc-item', `toc-level-${item.level}`]"
         :href="`#${item.id}`" @click.prevent="scrollTo(item.id)">{{ item.text }}</a>
    </aside>
  </div>
</template>
