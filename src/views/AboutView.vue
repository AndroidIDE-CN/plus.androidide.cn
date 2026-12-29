<script setup lang="ts">
import {COMMUNITY, MEMBERS, REPO_OWNER, REPOS} from "@/config"
import type {MemberRole} from "@/config"
import {THANKS} from "@/data/thanks"

const ROLES: MemberRole[] = ['founder', 'collaborator', 'helper']
/** 成员按角色分组 */
const GROUPS = ROLES.map(role => ({role, members: MEMBERS.filter(m => m.roleKey === role)}))
</script>

<template>
  <header class="page-header">
    <h1>{{ $t('about.title') }}</h1>
    <p>{{ $t('about.intro') }}</p>
  </header>

  <section class="section">
    <h2 class="section-title">{{ $t('about.noticeTitle') }}</h2>
    <p class="section-desc">{{ $t('about.notice') }}</p>
  </section>

  <section class="section">
    <h2 class="section-title">{{ $t('about.membersTitle') }}</h2>
    <template v-for="g in GROUPS" :key="g.role">
      <h3 class="group-title">{{ $t(`about.roles.${g.role}`) }}</h3>
      <div class="link-grid">
        <a v-for="m in g.members" :key="m.name" class="link-tile" :href="m.url" target="_blank" rel="noopener">
          <v-avatar color="primary" size="40">
            <v-img v-if="m.github" :src="`https://github.com/${m.github}.png?size=96`" :alt="m.name">
              <template #error><span>{{ m.name.slice(0, 1) }}</span></template>
            </v-img>
            <span v-else>{{ m.name.slice(0, 1) }}</span>
          </v-avatar>
          <span class="link-text">
            <strong>{{ m.name }}</strong>
            <small>{{ m.url.replace('https://', '') }}</small>
          </span>
        </a>
      </div>
    </template>
  </section>

  <section class="section">
    <h2 class="section-title">{{ $t('about.communityTitle') }}</h2>
    <div class="link-grid">
      <component :is="c.url ? 'a' : 'div'" v-for="c in COMMUNITY" :key="c.nameKey" class="link-tile"
                 :href="c.url" :target="c.url && '_blank'" :rel="c.url && 'noopener'">
        <v-icon :icon="c.icon"></v-icon>
        <span class="link-text">
          <strong>{{ $t(`about.community.${c.nameKey}`) }}</strong>
          <small>{{ c.extra || c.url?.replace('https://', '') }}</small>
        </span>
      </component>
    </div>
  </section>

  <section class="section">
    <h2 class="section-title">{{ $t('about.reposTitle') }}</h2>
    <div class="link-grid">
      <a v-for="r in REPOS" :key="r.repo" class="link-tile" :href="`https://github.com/${REPO_OWNER}/${r.repo}`"
         target="_blank" rel="noopener">
        <v-icon :icon="r.icon"></v-icon>
        <span class="link-text">
          <strong>{{ r.name }}</strong>
          <small>{{ $t(`about.repos.${r.descKey}`) }}</small>
        </span>
      </a>
    </div>
  </section>

  <section class="section">
    <h2 class="section-title">{{ $t('about.thanksTitle') }}</h2>
    <p class="section-desc">{{ $t('about.thanksDesc') }}</p>
    <template v-for="g in THANKS" :key="g.id">
      <h3 class="group-title">{{ $t(`about.thanks.${g.id}`) }}</h3>
      <div class="chip-row">
        <v-chip v-for="[name, repo] in g.projects" :key="name" variant="outlined"
                :href="repo && `https://github.com/${repo}`" :target="repo && '_blank'" rel="noopener">{{ name }}</v-chip>
      </div>
    </template>
  </section>
</template>
