<script setup lang="ts">
import {computed, ref} from "vue"
import {useDisplay} from "vuetify"
import {DOWNLOAD_MIRRORS} from "@/config"
import {mirror, speeds, testing, testMirrors} from "@/utils/mirror"

/** GitHub 下载线路：按钮显示当前线路，点开后测速并选择 */
const {smAndDown} = useDisplay()
const open = ref(false)

const host = (prefix: string) => new URL(prefix).host
/** 直连在最前，然后是测通的（从快到慢）、没测的、不可用的 */
const items = computed(() => {
  const rank = (prefix: string) => {
    const speed = speeds.get(prefix)
    return !prefix ? -1 : typeof speed === 'number' ? speed : speed ? 2e5 : 1e5
  }
  return [...DOWNLOAD_MIRRORS].sort((a, b) => rank(a.prefix) - rank(b.prefix))
})
/** 测通的线路里最快的一条 */
const fastest = computed(() => items.value.find(m => typeof speeds.get(m.prefix) === 'number')?.prefix)

function show() {
  open.value = true
  if (!speeds.size) testMirrors()
}

function select(prefix: string) {
  mirror.value = prefix
  open.value = false
}
</script>

<template>
  <v-btn class="mirror-button" variant="outlined" prepend-icon="speed" append-icon="arrow_drop_down" :title="$t('download.mirror')" @click="show">
    {{ mirror ? host(mirror) : $t('download.mirrors.github') }}
  </v-btn>
  <v-dialog v-model="open" :fullscreen="smAndDown" :max-width="smAndDown ? undefined : 480" scrollable>
    <v-card class="mirror-dialog">
      <header class="mirror-bar">
        <h2>{{ $t('download.mirror') }}</h2>
        <v-btn icon="refresh" variant="text" :loading="testing" :aria-label="$t('download.mirrors.test')" :title="$t('download.mirrors.test')" @click="testMirrors"></v-btn>
        <v-btn icon="close" variant="text" :aria-label="$t('common.close')" @click="open = false"></v-btn>
      </header>
      <p class="mirror-hint">{{ $t('download.mirrors.hint') }}</p>
      <v-divider></v-divider>
      <v-card-text class="pa-0">
        <v-list density="compact" :selected="[mirror]" color="primary">
          <v-list-item v-for="m in items" :key="m.prefix" :value="m.prefix" :title="m.prefix ? host(m.prefix) : $t('download.mirrors.github')"
                       :prepend-icon="m.prefix === mirror ? 'radio_button_checked' : 'radio_button_unchecked'" @click="select(m.prefix)">
            <template #append>
              <span :class="['mirror-speed', {bad: speeds.get(m.prefix) === 'failed'}]">
                <template v-if="!m.prefix"></template>
                <template v-else-if="typeof speeds.get(m.prefix) === 'number'">{{ speeds.get(m.prefix) }} ms</template>
                <template v-else-if="speeds.has(m.prefix)">{{ $t('download.mirrors.failed') }}</template>
                <template v-else-if="testing && m.testable">…</template>
                <template v-else>{{ $t('download.mirrors.untested') }}</template>
              </span>
            </template>
          </v-list-item>
        </v-list>
      </v-card-text>
      <v-divider></v-divider>
      <v-card-actions>
        <v-btn block color="primary" variant="flat" :disabled="testing || !fastest" @click="select(fastest!)">{{ $t('download.mirrors.fastest') }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
