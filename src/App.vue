<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import ScrollLane from './components/ScrollLane.vue'
import { useLocale } from './composables/useLocale.js'

const { t } = useLocale()
const skip = () => document.getElementById('main')?.focus()
</script>

<template>
  <div :lang="t.htmlLang" :class="`lang-${t.code}`">
    <a class="skip-link" href="#main" @click.prevent="skip">{{ t.nav.skip }}</a>
    <ScrollLane />
    <SiteHeader />
    <RouterView />
    <SiteFooter />
  </div>
</template>
