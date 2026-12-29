import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

// 新增路由时同步修改 scripts/spa-fallback.mjs 的 ROUTES
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // 切换页面时回到顶部，浏览器前进后退时恢复原位置；同一页面只改参数（打开、关闭插件详情）时不动
  scrollBehavior: (to, from, saved) => to.path === from.path ? false : saved ?? { top: 0 },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { titleKey: 'menu.home', descKey: 'menu.siteDesc.home' }
    },
    {
      path: '/feature',
      name: 'feature',
      component: () => import('@/views/FeatureView.vue'),
      meta: { titleKey: 'menu.feature', descKey: 'menu.siteDesc.feature' }
    },
    {
      path: '/docs/:id?',
      name: 'docs',
      component: () => import('@/views/DocsView.vue'),
      meta: { titleKey: 'menu.docs', descKey: 'menu.siteDesc.docs' }
    },
    {
      path: '/plugins',
      name: 'plugins',
      component: () => import('@/views/PluginsView.vue'),
      meta: { titleKey: 'menu.plugins', descKey: 'menu.siteDesc.plugins' }
    },
    {
      path: '/download',
      name: 'download',
      component: () => import('@/views/DownloadView.vue'),
      meta: { titleKey: 'menu.download', descKey: 'menu.siteDesc.download' }
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
      meta: { titleKey: 'menu.about', descKey: 'menu.siteDesc.about' }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router
