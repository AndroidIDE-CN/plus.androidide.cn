<script setup lang="ts">
import {computed, ref, watch} from "vue"
import {RouterLink, RouterView, useRoute, useRouter} from "vue-router"
import {useI18n} from "vue-i18n"
import {useDisplay, useTheme} from "vuetify"
import {changeLanguage, LANGUAGE_NAMES, LANGUAGES} from "@/lang/i18n"
import {showImages, toggleImages} from "@/utils/images"
import {applyThemeMode, MONO, savedThemeMode, themeColor} from "@/plugins/vuetify"
import type {ThemeMode} from "@/plugins/vuetify"
import ColorPicker from "@/components/ColorPicker.vue"
import {LOGO_URL, REPO_URL, TOTALS_URL} from "@/config"

/** 导航项：宽屏在顶栏，窄屏在抽屉 */
const NAV_ITEMS = [
  {path: '/', icon: 'home', titleKey: 'menu.home'},
  {path: '/feature', icon: 'featured_play_list', titleKey: 'menu.feature'},
  {path: '/docs', icon: 'menu_book', titleKey: 'menu.docs'},
  {path: '/plugins', icon: 'extension', titleKey: 'menu.plugins'},
  {path: '/download', icon: 'file_download', titleKey: 'menu.download'},
  {path: '/about', icon: 'info', titleKey: 'menu.about'}
]

/** 明暗模式菜单 */
const THEME_MODES: { mode: ThemeMode, icon: string }[] = [
  {mode: 'light', icon: 'light_mode'},
  {mode: 'dark', icon: 'dark_mode'},
  {mode: 'auto', icon: 'brightness_auto'}
]

const route = useRoute()
const router = useRouter()
const {t, locale} = useI18n()
const {mdAndUp} = useDisplay()
const theme = useTheme()

/** 窄屏下抽屉是否打开 */
const drawer = ref(false)
const themeMode = ref<ThemeMode>(savedThemeMode())
const year = new Date().getFullYear()

/** 当前页面是否有截图（首页和文档），有才显示图片开关 */
const hasImages = computed(() => route.path === '/' || route.path.startsWith('/docs'))
const imagesLabel = computed(() => t(showImages.value ? 'docs.hideImages' : 'docs.showImages'))
const imagesIcon = computed(() => showImages.value ? 'hide_image' : 'image')

const title = computed(() => t((route.meta.titleKey as string) || 'menu.home'))
/** 浅色模式下顶栏用主题色；黑白配色和深色模式下用卡片底色，深色背景上不铺大片亮色 */
const barColor = computed(() => themeColor.value === MONO || theme.global.current.value.dark ? 'surface' : themeColor.value)
const themeIcon = computed(() => THEME_MODES.find(m => m.mode === themeMode.value)?.icon ?? 'brightness_auto')

/**
 * 判断导航项是否为当前页面，/docs/xxx 也算文档页。
 * @param path 导航项路径
 */
function isActive(path: string): boolean {
  return path === '/' ? route.path === '/' : route.path.startsWith(path)
}

/**
 * 点击抽屉里的导航项：跳转并收起抽屉。
 * @param path 目标路径
 */
function navigate(path: string) {
  router.push(path).catch(() => {})
  drawer.value = false
}

/**
 * 切换明暗模式。
 * @param mode light / dark / auto
 */
function setThemeMode(mode: ThemeMode) {
  themeMode.value = mode
  applyThemeMode(mode)
}

// 网页标题与描述跟随路由和语言；变宽后收起抽屉
watch(() => route.path === '/' ? `AIDE+ - ${t('home.badge')}` : `${title.value} - AIDE+`, v => document.title = v, {immediate: true})
watch(() => route.meta.descKey ? t(route.meta.descKey as string) : '', text => {
  const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (desc && text) desc.content = text
}, {immediate: true})
watch(mdAndUp, () => drawer.value = false)
</script>

<template>
  <v-app>
    <v-app-bar :color="barColor" elevation="2" density="comfortable">
      <v-app-bar-nav-icon v-if="!mdAndUp" :aria-label="$t('menu.navigation')" @click="drawer = !drawer"></v-app-bar-nav-icon>
      <RouterLink class="bar-brand" to="/">
        <img :src="LOGO_URL" alt="" width="32" height="32">
        <span>AIDE+</span>
      </RouterLink>
      <nav v-if="mdAndUp" class="bar-nav">
        <RouterLink v-for="item in NAV_ITEMS" :key="item.path" :to="item.path"
                    :class="['bar-link', {active: isActive(item.path)}]"
                    :aria-current="isActive(item.path) ? 'page' : undefined">{{ $t(item.titleKey) }}</RouterLink>
        <a class="bar-link" :href="TOTALS_URL" target="_blank" rel="noopener">{{ $t('menu.totals') }}</a>
      </nav>
      <v-spacer></v-spacer>

      <template #append>
        <v-btn v-if="mdAndUp && hasImages" :icon="imagesIcon" :aria-label="imagesLabel" :title="imagesLabel" @click="toggleImages"></v-btn>
        <v-menu>
          <template #activator="{ props }">
            <v-btn icon="translate" v-bind="props" :aria-label="$t('menu.submenu.language')" :title="$t('menu.submenu.language')"></v-btn>
          </template>
          <v-list density="compact" :selected="[locale]">
            <v-list-item v-for="l in LANGUAGES" :key="l" :value="l" :title="LANGUAGE_NAMES[l]" :lang="l" @click="changeLanguage(l)"></v-list-item>
          </v-list>
        </v-menu>

        <v-menu>
          <template #activator="{ props }">
            <v-btn :icon="themeIcon" v-bind="props" :aria-label="$t('menu.submenu.theme')" :title="$t('menu.submenu.theme')"></v-btn>
          </template>
          <v-list density="compact" :selected="[themeMode]">
            <v-list-item v-for="m in THEME_MODES" :key="m.mode" :value="m.mode" :prepend-icon="m.icon"
                         :title="$t(`menu.theme.${m.mode}`)" @click="setThemeMode(m.mode)"></v-list-item>
          </v-list>
        </v-menu>

        <v-menu :close-on-content-click="false">
          <template #activator="{ props }">
            <v-btn icon="palette" v-bind="props" :aria-label="$t('menu.submenu.color')" :title="$t('menu.submenu.color')"></v-btn>
          </template>
          <ColorPicker/>
        </v-menu>

        <v-btn class="d-none d-sm-flex" icon="code" :href="REPO_URL" target="_blank" rel="noopener"
               :aria-label="$t('common.viewOnGithub')" :title="$t('common.viewOnGithub')"></v-btn>
      </template>
    </v-app-bar>

    <v-navigation-drawer v-if="!mdAndUp" v-model="drawer" temporary width="256">
      <v-list nav color="primary">
        <v-list-item v-for="item in NAV_ITEMS" :key="item.path" :prepend-icon="item.icon"
                     :title="$t(item.titleKey)" :active="isActive(item.path)" @click="navigate(item.path)">
        </v-list-item>
        <v-list-item prepend-icon="bar_chart" :title="$t('menu.totals')" :href="TOTALS_URL" target="_blank" rel="noopener"></v-list-item>
        <v-divider class="my-2"></v-divider>
        <v-list-item :prepend-icon="imagesIcon" :title="imagesLabel" @click="toggleImages"></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <div class="page-wrapper">
        <RouterView/>
      </div>
      <footer class="site-footer">
        <span>{{ $t('footer.copyright', {year}) }}</span>
        <span>{{ $t('footer.madeWith') }}</span>
        <a :href="REPO_URL" target="_blank" rel="noopener">GitHub</a>
        <a :href="TOTALS_URL" target="_blank" rel="noopener">{{ $t('menu.totals') }}</a>
      </footer>
    </v-main>
  </v-app>
</template>
