<script setup lang="ts">
import {computed, onMounted, ref} from "vue"
import {useRoute, useRouter} from "vue-router"
import {useI18n} from "vue-i18n"
import {fetchPlugins, isUnsafe, PLUGIN_CATEGORIES, pluginCategory, pluginName} from "@/api/plugins"
import type {Plugin} from "@/api/plugins"
import {PLUGINS_REPO_URL} from "@/config"
import MirrorSelect from "@/components/MirrorSelect.vue"
import PluginDialog from "@/components/PluginDialog.vue"
import {downloadUrl} from "@/utils/mirror"
import {formatCount, formatDate} from "@/utils/format"

const route = useRoute()
const router = useRouter()
const {t, locale} = useI18n()

/** 界面语言在插件清单里的语言标签 */
const tag = computed(() => locale.value === 'zh' ? 'zh-CN' : locale.value)

const plugins = ref<Plugin[]>([])
const loading = ref(true)
const failed = ref(false)
const category = ref('all')
const keyword = ref('')
const sort = ref<'name' | 'date' | 'downloads'>('name')
const sorts = computed(() => (['name', 'date', 'downloads'] as const).map(value => ({value, title: t(`plugins.detail.sorts.${value}`)})))
/** 打开详情的插件，写在地址里：可以分享链接，手机按返回键关闭 */
const selected = computed(() => plugins.value.find(p => p.id === route.query.id) ?? null)
/** 详情是否由列表点开，决定关闭时是返回还是替换地址 */
let opened = false

const shown = computed(() => {
  const words = (keyword.value ?? '').trim().toLowerCase()
  return plugins.value.filter(p =>
      (category.value === 'all' || pluginCategory(p) === category.value)
      && (!words || `${p.name} ${pluginName(p, locale.value)} ${p.description} ${description(p)}`.toLowerCase().includes(words)))
      .sort((a, b) => sort.value === 'date' ? b.published.localeCompare(a.published)
          : sort.value === 'downloads' ? (b.downloads ?? 0) - (a.downloads ?? 0) : 0)
})

/**
 * 当前语言下的介绍，没有时用英文。
 * @param p 插件
 */
function description(p: Plugin): string {
  return p.descriptions[tag.value] || p.description
}

/** 关闭详情 */
function close() {
  if (opened) router.back()
  else router.replace({query: {}})
  opened = false
}

async function load() {
  loading.value = true
  failed.value = false
  const data = await fetchPlugins()
  plugins.value = data ?? []
  failed.value = !data
  loading.value = false
}

onMounted(load)
</script>

<template>
  <header class="page-header">
    <h1>{{ $t('plugins.title') }}</h1>
    <p>{{ $t('plugins.intro') }}</p>
  </header>

  <div class="plugin-filter">
    <v-text-field v-model="keyword" :placeholder="$t('plugins.search')" :aria-label="$t('plugins.search')"
                  prepend-inner-icon="search" hide-details clearable density="compact"></v-text-field>
    <v-chip-group v-model="category" mandatory color="primary">
      <v-chip value="all" variant="outlined">{{ $t('features.filterAll') }}</v-chip>
      <v-chip v-for="c in PLUGIN_CATEGORIES" :key="c" :value="c" variant="outlined">{{ $t(`plugins.categories.${c}`) }}</v-chip>
    </v-chip-group>
  </div>

  <v-progress-linear v-if="loading" indeterminate color="primary"></v-progress-linear>
  <v-card v-else-if="failed" class="state-card" elevation="1">
    <v-icon icon="error_outline" color="error" size="40"></v-icon>
    <p>{{ $t('common.loadFailed') }}</p>
    <div>
      <v-btn @click="load">{{ $t('common.retry') }}</v-btn>
      <v-btn variant="text" :href="PLUGINS_REPO_URL" target="_blank" rel="noopener">{{ $t('common.viewOnGithub') }}</v-btn>
    </div>
  </v-card>
  <template v-else>
    <div class="plugin-count">
      <span class="feature-count">{{ $t('plugins.count', {n: shown.length}) }}</span>
      <MirrorSelect/>
      <v-select v-model="sort" :items="sorts" :label="$t('plugins.detail.sort')" density="compact" variant="underlined" hide-details></v-select>
    </div>
    <p v-if="!shown.length" class="empty-state">{{ $t('plugins.noMatch') }}</p>
    <div class="plugin-grid">
      <v-card v-for="p in shown" :key="p.id" class="plugin-card" elevation="1">
        <div class="plugin-head">
          <img v-if="p.icon" :src="p.icon" alt="" width="40" height="40">
          <v-icon v-else icon="extension" size="40"></v-icon>
          <div class="plugin-name">
            <RouterLink :to="{query: {id: p.id}}" :title="$t('plugins.detail.details', {name: pluginName(p, locale)})" @click="opened = true">{{ pluginName(p, locale) }}</RouterLink>
            <span>{{ $t(p.official ? 'plugins.official' : 'plugins.community') }} · {{ $t(`plugins.categories.${pluginCategory(p)}`) }}</span>
          </div>
          <v-btn class="plugin-download" icon="file_download" variant="text" size="small" :href="downloadUrl(p.url)" rel="noopener"
                 :aria-label="$t('plugins.download', {name: pluginName(p, locale)})" :title="$t('plugins.download', {name: pluginName(p, locale)})"></v-btn>
        </div>
        <p v-if="isUnsafe(p)" class="plugin-unsafe">{{ $t('plugins.detail.advisory') }}</p>
        <p class="plugin-desc">{{ description(p) }}</p>
        <p class="plugin-meta">
          <span>{{ p.version }}</span>
          <span>{{ formatDate(p.published, locale) }}</span>
          <span v-if="p.downloads !== null">{{ $t('plugins.detail.times', {n: formatCount(p.downloads)}) }}</span>
        </p>
      </v-card>
    </div>
  </template>

  <PluginDialog :plugin="selected" @close="close"/>

  <section class="section">
    <h2 class="section-title">{{ $t('plugins.installTitle') }}</h2>
    <p class="section-desc">{{ $t('plugins.install') }}</p>
    <div class="chip-row">
      <v-btn variant="outlined" prepend-icon="menu_book" to="/docs/plugin-dev">{{ $t('plugins.develop') }}</v-btn>
      <v-btn variant="outlined" prepend-icon="code" :href="PLUGINS_REPO_URL" target="_blank" rel="noopener">{{ $t('plugins.repo') }}</v-btn>
    </div>
  </section>
</template>
