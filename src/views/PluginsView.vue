<script setup lang="ts">
import {computed, onMounted, ref} from "vue"
import {useI18n} from "vue-i18n"
import {fetchPlugins, PLUGIN_CATEGORIES, pluginCategory} from "@/api/plugins"
import type {Plugin} from "@/api/plugins"
import {PLUGINS_REPO_URL} from "@/config"
import {formatDate, formatSize} from "@/utils/format"

const {locale} = useI18n()

/** 界面语言在插件清单里的语言标签 */
const tag = computed(() => locale.value === 'zh' ? 'zh-CN' : locale.value)

const plugins = ref<Plugin[]>([])
const loading = ref(true)
const failed = ref(false)
const category = ref('all')
const keyword = ref('')
/** 展开全文的插件 id */
const expanded = ref<Set<string>>(new Set())

const shown = computed(() => {
  const words = (keyword.value ?? '').trim().toLowerCase()
  return plugins.value.filter(p =>
      (category.value === 'all' || pluginCategory(p) === category.value)
      && (!words || `${p.name} ${displayName(p)} ${p.description} ${description(p)}`.toLowerCase().includes(words)))
})

/**
 * 当前语言下的插件名。
 * @param p 插件
 */
function displayName(p: Plugin): string {
  return p.names[tag.value] || p.name
}

/**
 * 当前语言下的介绍，没有时用英文。
 * @param p 插件
 */
function description(p: Plugin): string {
  return p.descriptions[tag.value] || p.description
}

/**
 * 展开或收起介绍全文。
 * @param id 插件 id
 */
function toggle(id: string) {
  const next = new Set(expanded.value)
  next.has(id) ? next.delete(id) : next.add(id)
  expanded.value = next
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
    <p class="feature-count">{{ $t('plugins.count', {n: shown.length}) }}</p>
    <p v-if="!shown.length" class="empty-state">{{ $t('plugins.noMatch') }}</p>
    <div class="plugin-grid">
      <v-card v-for="p in shown" :key="p.id" class="plugin-card" elevation="1">
        <div class="plugin-head">
          <img v-if="p.icon" :src="p.icon" alt="" width="40" height="40">
          <v-icon v-else icon="extension" size="40"></v-icon>
          <div class="plugin-name">
            <strong>{{ displayName(p) }}</strong>
            <span>{{ $t(p.official ? 'plugins.official' : 'plugins.community') }} · {{ p.version }} · {{ formatSize(p.size) }}</span>
          </div>
          <v-btn icon="file_download" variant="text" size="small" :href="p.url" rel="noopener"
                 :aria-label="$t('plugins.download', {name: displayName(p)})" :title="$t('plugins.download', {name: displayName(p)})"></v-btn>
        </div>
        <p :class="['plugin-desc', {open: expanded.has(p.id)}]">{{ description(p) }}</p>
        <div v-if="expanded.has(p.id)" class="plugin-meta">
          <span>{{ $t('plugins.host', {api: p.minHostApi}) }}</span>
          <span>{{ $t('plugins.updated', {date: formatDate(p.published, locale)}) }}</span>
          <span>{{ $t('plugins.license', {name: p.license}) }}</span>
        </div>
        <v-btn class="plugin-more" variant="text" size="small" color="primary" :aria-expanded="expanded.has(p.id)" @click="toggle(p.id)">
          {{ $t(expanded.has(p.id) ? 'plugins.less' : 'plugins.more') }}
        </v-btn>
      </v-card>
    </div>
  </template>

  <section class="section">
    <h2 class="section-title">{{ $t('plugins.installTitle') }}</h2>
    <p class="section-desc">{{ $t('plugins.install') }}</p>
    <div class="chip-row">
      <v-btn variant="outlined" prepend-icon="menu_book" to="/docs/plugin-dev">{{ $t('plugins.develop') }}</v-btn>
      <v-btn variant="outlined" prepend-icon="code" :href="PLUGINS_REPO_URL" target="_blank" rel="noopener">{{ $t('plugins.repo') }}</v-btn>
    </div>
  </section>
</template>
