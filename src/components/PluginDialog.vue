<script setup lang="ts">
import {computed, ref, watch} from "vue"
import {useI18n} from "vue-i18n"
import {useDisplay} from "vuetify"
import {FEATURE_ACCESS, isUnsafe, pluginCategory, pluginName, SENSITIVE_ACCESS} from "@/api/plugins"
import type {Plugin, Texts} from "@/api/plugins"
import {translateAll} from "@/api/translate"
import type {Translation} from "@/api/translate"
import {formatCount, formatDate, formatSize} from "@/utils/format"
import {downloadUrl} from "@/utils/mirror"

/** 插件详情：电脑上是居中的双栏弹窗，手机上占满屏幕、下载按钮固定在底部 */
const props = defineProps<{ plugin: Plugin | null }>()
const emit = defineEmits<{ close: [] }>()

/** 可以翻译成的语言 */
const LANGUAGES = [
  {tag: 'zh-CN', name: '简体中文'}, {tag: 'en', name: 'English'}, {tag: 'de', name: 'Deutsch'},
  {tag: 'ja', name: '日本語'}, {tag: 'ko', name: '한국어'}, {tag: 'ru', name: 'Русский'},
  {tag: 'es', name: 'Español'}, {tag: 'fr', name: 'Français'}, {tag: 'pt', name: 'Português'}
]

const {locale} = useI18n()
const {smAndDown} = useDisplay()

/** 关闭动画期间仍要显示的内容 */
const shown = ref<Plugin | null>(null)
/** 选定的翻译语言，null 表示跟随界面语言、不联网翻译 */
const target = ref<string | null>(null)
const translations = ref(new Map<string, Translation>())
const translating = ref(false)
const failed = ref(false)
const copied = ref(false)

const uiTag = computed(() => locale.value === 'zh' ? 'zh-CN' : locale.value)
const tag = computed(() => target.value ?? uiTag.value)
const service = computed(() => translations.value.values().next().value?.service)

const sensitive = computed(() => SENSITIVE_ACCESS.filter(a => shown.value?.access?.includes(a)))
const features = computed(() => FEATURE_ACCESS.filter(a => shown.value?.access?.includes(a)))

/** 弹窗里能翻译的全部文字 */
const texts = computed<Texts[]>(() => {
  const p = shown.value
  if (!p) return []
  return [
    {...p.descriptions, en: p.description}, {en: p.notes}, p.advisory?.text ?? {},
    ...p.templates.flatMap(t => [t.name, t.description]),
    ...p.settings.flatMap(s => [s.title, s.summary])
  ].filter(t => t.en)
})
/** 当前语言下没有现成译文的原文 */
const missing = computed(() => texts.value.filter(t => !t[tag.value]).map(t => t.en!))

/**
 * 按当前语言取文字：清单自带的译文优先，其次是在线翻译，最后是英文原文。
 * @param t 各语言的文字
 */
function text(t: Texts): string {
  return t[tag.value] || translations.value.get(t.en ?? '')?.text || t.en || ''
}

/**
 * 翻译成指定语言。
 * @param language 语言标签
 */
async function translate(language: string) {
  target.value = language
  translations.value = new Map()
  failed.value = false
  if (!missing.value.length) return
  const id = shown.value?.id
  const current = () => id === shown.value?.id && language === target.value
  translating.value = true
  try {
    const result = await translateAll(missing.value, language)
    if (current()) translations.value = result
  } catch {
    if (current()) failed.value = true
  } finally {
    if (current()) translating.value = false
  }
}

/** 回到界面语言与原文 */
function showOriginal() {
  target.value = null
  translations.value = new Map()
  translating.value = false
  failed.value = false
}

async function copyHash(hash: string) {
  await navigator.clipboard.writeText(hash)
  copied.value = true
  setTimeout(() => copied.value = false, 1500)
}

watch(() => props.plugin, p => {
  if (!p) return
  shown.value = p
  showOriginal()
}, {immediate: true})
watch(locale, showOriginal)
</script>

<template>
  <v-dialog :model-value="!!plugin" :fullscreen="smAndDown" :max-width="smAndDown ? undefined : 880" :close-on-back="false"
            :transition="smAndDown ? 'dialog-bottom-transition' : 'dialog-transition'" scrollable
            @update:model-value="v => v || emit('close')">
    <v-card v-if="shown" :class="['plugin-dialog', {full: smAndDown}]" role="document">
      <header class="pd-bar">
        <v-btn v-if="smAndDown" icon="arrow_back" variant="text" :aria-label="$t('plugins.detail.back')" @click="emit('close')"></v-btn>
        <img v-if="shown.icon" :src="shown.icon" alt="" :width="smAndDown ? 36 : 56" :height="smAndDown ? 36 : 56">
        <v-icon v-else icon="extension" :size="smAndDown ? 36 : 56"></v-icon>
        <div class="pd-title">
          <h2>{{ pluginName(shown, locale) }}</h2>
          <span>{{ $t(shown.official ? 'plugins.official' : 'plugins.community') }} · {{ $t(`plugins.categories.${pluginCategory(shown)}`) }}</span>
        </div>
        <v-menu>
          <template #activator="{ props: menu }">
            <v-btn v-if="smAndDown" icon="translate" variant="text" v-bind="menu" :loading="translating" :aria-label="$t('plugins.detail.translate')"></v-btn>
            <v-btn v-else variant="text" prepend-icon="translate" append-icon="arrow_drop_down" v-bind="menu" :loading="translating">{{ $t('plugins.detail.translate') }}</v-btn>
          </template>
          <v-list density="compact" max-width="280" :selected="[tag]">
            <v-list-item v-for="l in LANGUAGES" :key="l.tag" :value="l.tag" :title="l.name" :lang="l.tag" @click="translate(l.tag)"></v-list-item>
            <v-divider></v-divider>
            <p class="pd-hint">{{ $t('plugins.detail.hint') }}</p>
          </v-list>
        </v-menu>
        <v-btn v-if="!smAndDown" icon="close" variant="text" :aria-label="$t('common.close')" @click="emit('close')"></v-btn>
      </header>
      <v-divider></v-divider>

      <v-card-text class="pd-body">
        <div class="pd-main">
          <p v-if="service || failed || target" class="pd-state" role="status">
            <span v-if="failed">{{ $t('plugins.detail.failed') }}</span>
            <span v-else-if="translating">{{ $t('plugins.detail.translating') }}</span>
            <span v-else-if="service">{{ $t('plugins.detail.translated', {service}) }}</span>
            <v-btn variant="text" size="small" color="primary" @click="showOriginal">{{ $t('plugins.detail.original') }}</v-btn>
          </p>
          <v-alert v-if="shown.advisory" type="error" variant="tonal" density="compact" class="pd-advisory" :title="$t('plugins.detail.advisory')">
            {{ text(shown.advisory.text) }}
            {{ isUnsafe(shown) ? $t('plugins.detail.noFix') : $t('plugins.detail.fixed', {version: shown.version}) }}
          </v-alert>
          <p class="pd-desc">{{ text({...shown.descriptions, en: shown.description}) }}</p>

          <template v-if="shown.notes">
            <h3>{{ $t('plugins.detail.notes') }}</h3>
            <p>{{ text({en: shown.notes}) }}</p>
          </template>
          <v-btn v-if="!target && missing.length" class="pd-quick" variant="outlined" size="small" color="primary" prepend-icon="translate"
                 @click="translate(uiTag)">{{ $t('plugins.detail.translateTo', {lang: LANGUAGES.find(l => l.tag === uiTag)?.name}) }}</v-btn>

          <template v-if="shown.access">
            <h3>{{ $t('plugins.detail.access') }}</h3>
            <ul v-if="sensitive.length" class="pd-access">
              <li v-for="a in sensitive" :key="a">{{ $t(`plugins.access.${a}`) }}</li>
            </ul>
            <p v-if="features.length">{{ $t('plugins.detail.accessFeatures', {list: features.map(a => $t(`plugins.access.${a}`)).join($t('plugins.detail.comma'))}) }}</p>
            <p v-if="!sensitive.length && !features.length">{{ $t('plugins.detail.accessNone') }}</p>
            <p class="pd-note">{{ $t('plugins.detail.accessNote') }}</p>
          </template>

          <template v-if="shown.languages.length">
            <h3>{{ $t('plugins.detail.languages') }}</h3>
            <div v-for="l in shown.languages" :key="l.name" class="pd-language">
              <strong>{{ l.name }}</strong>
              <code v-for="f in l.files" :key="f">{{ f }}</code>
            </div>
          </template>

          <template v-if="shown.templates.length">
            <h3>{{ $t('plugins.detail.templates') }}</h3>
            <ul class="pd-list">
              <li v-for="t in shown.templates" :key="t.name.en"><strong>{{ text(t.name) }}</strong><span>{{ text(t.description) }}</span></li>
            </ul>
          </template>

          <template v-if="shown.settings.length">
            <h3>{{ $t('plugins.detail.settings') }}</h3>
            <ul class="pd-list">
              <li v-for="(s, i) in shown.settings" :key="i"><strong>{{ text(s.title) }}</strong><span>{{ text(s.summary) }}</span></li>
            </ul>
          </template>

          <h3>{{ $t('plugins.detail.how') }}</h3>
          <p>{{ $t('plugins.detail.howText', {name: pluginName(shown, locale)}) }}</p>
        </div>

        <aside class="pd-side">
          <v-btn v-if="!smAndDown" block color="primary" prepend-icon="file_download" :href="downloadUrl(shown.url)" rel="noopener">{{ $t('plugins.detail.downloadFile') }}</v-btn>
          <h3>{{ $t('plugins.detail.info') }}</h3>
          <dl class="pd-info">
            <div><dt>{{ $t('plugins.detail.version') }}</dt><dd>{{ shown.version }}</dd></div>
            <div><dt>{{ $t('plugins.detail.size') }}</dt><dd>{{ formatSize(shown.size) }}</dd></div>
            <div v-if="shown.downloads !== null"><dt>{{ $t('plugins.detail.downloads') }}</dt><dd>{{ formatCount(shown.downloads) }}</dd></div>
            <div><dt>{{ $t('plugins.detail.date') }}</dt><dd>{{ formatDate(shown.published, locale) }}</dd></div>
            <div><dt>{{ $t('plugins.detail.api') }}</dt><dd>{{ $t('plugins.detail.apiValue', {api: shown.minHostApi}) }}</dd></div>
            <div><dt>{{ $t('plugins.detail.kind') }}</dt><dd>{{ $t(`plugins.detail.kinds.${shown.kind}`) }}</dd></div>
            <div v-if="shown.desktop"><dt>{{ $t('plugins.detail.desktop') }}</dt><dd>{{ $t('plugins.detail.desktopYes') }}</dd></div>
            <div v-if="shown.author"><dt>{{ $t('plugins.detail.author') }}</dt><dd>{{ shown.author }}</dd></div>
            <div><dt>{{ $t('plugins.detail.licenseLabel') }}</dt><dd>{{ shown.license }}</dd></div>
            <div class="wide"><dt>ID</dt><dd><code>{{ shown.id }}</code></dd></div>
            <div v-if="shown.sha256" class="wide">
              <dt>SHA-256 <v-btn variant="text" size="x-small" color="primary" @click="copyHash(shown.sha256)">{{ $t(copied ? 'download.copied' : 'download.copy') }}</v-btn></dt>
              <dd><code>{{ shown.sha256 }}</code></dd>
            </div>
          </dl>
          <a v-if="shown.homepage" class="pd-link" :href="shown.homepage" target="_blank" rel="noopener">{{ $t('plugins.detail.homepage') }}</a>
          <template v-if="shown.history.length">
            <h3>{{ $t('plugins.detail.history') }}</h3>
            <a v-for="h in shown.history" :key="h.versionCode" class="pd-link" :href="downloadUrl(h.url)" rel="noopener">{{ h.version }} · {{ formatDate(h.published, locale) }}</a>
          </template>
        </aside>
      </v-card-text>

      <footer v-if="smAndDown" class="pd-footer">
        <v-btn block size="large" color="primary" prepend-icon="file_download" :href="downloadUrl(shown.url)" rel="noopener">{{ $t('plugins.detail.downloadFile') }} · {{ formatSize(shown.size) }}</v-btn>
      </footer>
    </v-card>
  </v-dialog>
</template>
