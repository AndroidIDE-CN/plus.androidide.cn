<script setup lang="ts">
import {computed, onMounted, ref} from "vue"
import {fetchReleases, fetchRepoStats, totalDownloads} from "@/api/github"
import type {Release, RepoStats} from "@/api/github"
import {COMMUNITY} from "@/config"
import {HIGHLIGHTS, STEPS} from "@/data/features"
import {SHOTS, shotUrl} from "@/data/shots"
import ImageViewer from "@/components/ImageViewer.vue"
import type {ViewerImage} from "@/components/ImageViewer.vue"
import {formatCount} from "@/utils/format"
import {showImages} from "@/utils/images"
import {MONO, themeColor} from "@/plugins/vuetify"

const latest = ref<Release | null>(null)
const stats = ref<RepoStats | null>(null)
const downloads = ref<number | null>(null)
/** 正在放大查看的截图 */
const viewing = ref<ViewerImage | null>(null)
const releaseCount = ref<number | null>(null)
/** 统计是否还在加载：先显示占位，数字到了直接换上，下面的内容不会被顶下去 */
const pending = ref(true)
/** 黑白配色时横幅用白底、深色按钮；选了主题色时横幅用主题色、白色按钮 */
const mono = computed(() => themeColor.value === MONO)

/**
 * 加载首页统计：最新版本号、Star/Fork 与累计下载。失败时这些数字不显示，不影响页面。
 */
async function loadStats() {
  const [releases, repo] = await Promise.allSettled([fetchReleases(), fetchRepoStats()])
  if (releases.status === 'fulfilled' && releases.value.releases.length) {
    latest.value = releases.value.releases[0]
    downloads.value = totalDownloads(releases.value.releases)
    releaseCount.value = releases.value.releases.length
  }
  if (repo.status === 'fulfilled') stats.value = repo.value
  pending.value = false
}

onMounted(loadStats)
</script>

<template>
  <v-sheet :class="['hero', {mono}]" :color="mono ? 'surface' : 'primary'" rounded elevation="1">
    <div class="hero-text">
      <div class="hero-badge">{{ $t('home.badge') }}</div>
      <h1 class="hero-title">{{ $t('home.title') }}</h1>
      <p class="hero-subtitle">{{ $t('home.subtitle') }}</p>
      <div class="hero-actions">
        <v-btn :color="mono ? 'primary' : 'white'" :class="{'text-primary': !mono}" size="large" prepend-icon="file_download" to="/download">
          {{ $t('home.download') }}
        </v-btn>
        <v-btn variant="outlined" :color="mono ? undefined : 'white'" size="large" prepend-icon="menu_book" to="/docs">
          {{ $t('home.docs') }}
        </v-btn>
      </div>
      <p class="hero-version">
        <template v-if="latest">{{ $t('home.latest', {version: latest.tag}) }} · </template>{{ $t('home.requirement') }}
      </p>
      <p class="hero-version">{{ $t('home.alpha') }}</p>
    </div>
    <div v-if="showImages" class="hero-shots" aria-hidden="true">
      <img :src="shotUrl('editor')" alt="" width="720" height="1600">
      <img :src="shotUrl('designer')" alt="" width="720" height="1600">
    </div>
  </v-sheet>

  <div class="stats-grid" v-if="pending || stats || downloads !== null">
    <v-card v-if="pending || stats" class="stat" elevation="1">
      <div class="stat-value">{{ stats ? formatCount(stats.stars) : '–' }}</div>
      <div class="stat-label">{{ $t('home.stats.stars') }}</div>
    </v-card>
    <v-card v-if="pending || stats" class="stat" elevation="1">
      <div class="stat-value">{{ stats ? formatCount(stats.forks) : '–' }}</div>
      <div class="stat-label">{{ $t('home.stats.forks') }}</div>
    </v-card>
    <v-card v-if="pending || downloads !== null" class="stat" elevation="1">
      <div class="stat-value">{{ downloads !== null ? formatCount(downloads) : '–' }}</div>
      <div class="stat-label">{{ $t('home.stats.downloads') }}</div>
    </v-card>
    <v-card v-if="pending || releaseCount !== null" class="stat" elevation="1">
      <div class="stat-value">{{ releaseCount ?? '–' }}</div>
      <div class="stat-label">{{ $t('home.stats.releases') }}</div>
    </v-card>
  </div>

  <section class="section">
    <h2 class="section-title">{{ $t('home.highlightsTitle') }}</h2>
    <div class="highlight-grid">
      <v-card v-for="h in HIGHLIGHTS" :key="h.id" class="feature-card" elevation="1" :to="h.to">
          <v-card-item>
            <template #prepend>
              <v-avatar color="primary" variant="tonal" rounded="circle">
                <v-icon :icon="h.icon"></v-icon>
              </v-avatar>
            </template>
            <v-card-title>{{ $t(`home.highlights.${h.id}.title`) }}</v-card-title>
          </v-card-item>
          <v-card-text>{{ $t(`home.highlights.${h.id}.desc`) }}</v-card-text>
      </v-card>
    </div>
  </section>

  <section v-if="showImages" class="section">
    <h2 class="section-title">{{ $t('home.shotsTitle') }}</h2>
    <p class="section-desc">{{ $t('home.shotsDesc') }}</p>
    <div class="shot-strip" tabindex="0" :aria-label="$t('home.shotsTitle')">
      <button v-for="id in SHOTS" :key="id" type="button" class="shot" @click="viewing = {src: shotUrl(id), title: $t(`shots.${id}`)}">
        <img :src="shotUrl(id)" :alt="$t(`shots.${id}`)" decoding="sync" width="720" height="1600">
        <span>{{ $t(`shots.${id}`) }}</span>
      </button>
    </div>
  </section>
  <ImageViewer :image="viewing" @close="viewing = null"/>

  <section class="section">
    <h2 class="section-title">{{ $t('home.stepsTitle') }}</h2>
    <v-card elevation="1">
      <v-list lines="two">
        <template v-for="(s, i) in STEPS" :key="s.id">
          <v-divider v-if="i > 0" inset></v-divider>
          <v-list-item :title="$t(`home.steps.${s.id}.title`)" :subtitle="$t(`home.steps.${s.id}.desc`)">
            <template #prepend>
              <v-avatar color="primary">{{ i + 1 }}</v-avatar>
            </template>
          </v-list-item>
        </template>
      </v-list>
    </v-card>
  </section>

  <section class="section">
    <h2 class="section-title">{{ $t('home.communityTitle') }}</h2>
    <p class="section-desc">{{ $t('home.communityDesc') }}</p>
    <div class="chip-row">
      <v-chip v-for="(c, i) in COMMUNITY" :key="i" :prepend-icon="c.icon" :href="c.url" :target="c.url && '_blank'"
              rel="noopener" color="primary" variant="outlined">
        {{ $t(`about.community.${c.nameKey}`) }}<template v-if="c.extra">&nbsp;{{ c.extra }}</template>
      </v-chip>
    </div>
  </section>
</template>
