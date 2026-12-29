<script setup lang="ts">
/** 点开截图后的大图，点图片或按 Esc 关闭 */
export interface ViewerImage {
  src: string
  title: string
}

defineProps<{ image: ViewerImage | null }>()
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <v-dialog :model-value="!!image" width="auto" max-width="96vw" @update:model-value="v => v || emit('close')">
    <v-card v-if="image" class="viewer">
      <div class="viewer-bar">
        <span>{{ image.title }}</span>
        <v-btn icon="close" variant="text" size="small" :aria-label="$t('common.close')" @click="emit('close')"></v-btn>
      </div>
      <img :src="image.src" :alt="image.title" @click="emit('close')">
    </v-card>
  </v-dialog>
</template>
