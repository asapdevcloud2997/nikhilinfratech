<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { base } from '../data/base.js'
import { useLocale } from '../composables/useLocale.js'
import { usePageHead } from '../composables/usePageHead.js'
import { workImg } from '../assets.js'
import ProjectTimeline from '../components/ProjectTimeline.vue'

const route = useRoute()
const router = useRouter()
const { t, home, servicePath } = useLocale()

const service = computed(() => base.services.find((s) => s.slug === route.params.slug))
const copy = computed(() => (service.value ? t.value.services.items[service.value.slug] : null))
const others = computed(() => base.services.filter((s) => s.slug !== route.params.slug))
const projects = computed(() => base.projects.filter((p) => service.value?.projects.includes(p.id)))

// Unknown service address: go back to the home page
watchEffect(() => { if (!service.value) router.replace(home.value) })

usePageHead({
  title: computed(() => (copy.value ? t.value.meta.serviceTitle(copy.value.title) : t.value.meta.homeTitle)),
  description: computed(() => (copy.value ? copy.value.intro : t.value.meta.homeDesc)),
  lang: computed(() => t.value.htmlLang),
})
</script>

<template>
  <main v-if="service" id="main" tabindex="-1" class="service-page">
    <section class="page-hero">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <RouterLink :to="home">{{ t.servicePage.breadcrumbHome }}</RouterLink>
          <span aria-hidden="true">/</span>
          <RouterLink :to="{ path: home, hash: '#services' }">{{ t.nav.services }}</RouterLink>
        </nav>
        <h1>{{ copy.title }}</h1>
        <p class="lead">{{ copy.intro }}</p>
        <RouterLink class="btn btn-primary" :to="{ path: home, hash: '#contact' }">{{ t.servicePage.ctaBtn }}</RouterLink>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="service-photos">
          <img :src="workImg(service.img)" :alt="t.photoAlt[service.img]" />
          <img v-for="ph in service.photos" :key="ph" :src="workImg(ph)" :alt="t.photoAlt[ph]" loading="lazy" />
        </div>

        <div class="service-cols">
          <article class="panel">
            <h2 class="h3">{{ t.servicePage.scopeTitle }}</h2>
            <ul class="check-list">
              <li v-for="item in copy.scope" :key="item">{{ item }}</li>
            </ul>
          </article>

          <article class="panel">
            <h2 class="h3">{{ t.servicePage.equipmentTitle }}</h2>
            <template v-for="group in service.fleet" :key="group">
              <h3 class="h4">{{ t.fleet.groups[group] }}</h3>
              <ul class="fleet-list" lang="en">
                <li v-for="item in base.fleet[group]" :key="item">{{ item }}</li>
              </ul>
            </template>
          </article>
        </div>

        <template v-if="projects.length">
          <h2 class="sub-head">{{ t.servicePage.projectsTitle }}</h2>
          <div class="tone-asphalt road-panel"><ProjectTimeline :projects="projects" :copy="t.projects.items" /></div>
        </template>

        <template v-if="service.clients.length">
          <h2 class="sub-head">{{ t.servicePage.clientsTitle }}</h2>
          <ul class="client-rows">
            <li v-for="c in service.clients" :key="c">
              <span class="client-short" lang="en">{{ c }}</span>
              <h3>{{ t.clients.items[c].name }}</h3>
              <p>{{ t.clients.items[c].text }}</p>
            </li>
          </ul>
        </template>
      </div>
    </section>

    <section class="section tone-concrete">
      <div class="container">
        <div class="cta-band">
          <div>
            <h2>{{ t.servicePage.ctaTitle }}</h2>
            <p>{{ t.servicePage.ctaText }}</p>
          </div>
          <RouterLink class="btn btn-primary" :to="{ path: home, hash: '#contact' }">{{ t.servicePage.ctaBtn }}</RouterLink>
        </div>

        <h2 class="sub-head">{{ t.servicePage.otherTitle }}</h2>
        <ul class="chip-list">
          <li v-for="s in others" :key="s.slug" class="chip-link">
            <RouterLink :to="servicePath(s.slug)">{{ t.services.items[s.slug].title }}</RouterLink>
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>
