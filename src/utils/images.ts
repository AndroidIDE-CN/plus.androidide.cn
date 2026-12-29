import {ref} from 'vue'

/** 是否显示截图：顶栏、抽屉和文档页的开关共用，选择会记住 */
export const showImages = ref(localStorage.getItem('docsImages') !== 'off')

/**
 * 切换截图显隐，各页面立即生效。
 */
export function toggleImages() {
    showImages.value = !showImages.value
    localStorage.setItem('docsImages', showImages.value ? 'on' : 'off')
}
