<script setup>
import { ref } from 'vue'
import { useLocale } from '../composables/useLocale.js'
import { logo } from '../assets.js'
import { KANNADA_ENABLED } from '../data/base.js'

const { t, home, otherPath } = useLocale()
const menuOpen = ref(false)
const sections = ['about', 'services', 'projects', 'clients', 'fleet', 'contact']

// Re-clicking the link of the section you are already on would otherwise do nothing.
function go(id) {
  menuOpen.value = false
  document.getElementById(id)?.scrollIntoView()
}
</script>

<template>
  <header class="site-header">
    <div class="container nav-row">
      <RouterLink :to="home" class="brand" :aria-label="t.nav.home" @click="menuOpen = false">
        <img class="brand-logo" :src="logo" alt="Nikhil Infratech" width="103" height="48" />
      </RouterLink>
      <button class="menu-toggle" :aria-expanded="menuOpen" aria-controls="primary-nav" @click="menuOpen = !menuOpen">
        <span class="sr-only">{{ t.nav.menu }}</span>☰
      </button>
      <nav id="primary-nav" class="primary-nav" :class="{ open: menuOpen }" aria-label="Primary">
        <RouterLink v-for="id in sections" :key="id" :to="{ path: home, hash: `#${id}` }" @click="go(id)">{{ t.nav[id] }}</RouterLink>
        <RouterLink v-if="KANNADA_ENABLED" class="lang-switch" :to="otherPath" :lang="t.nav.switchLang" :aria-label="t.nav.switchLabel" @click="menuOpen = false">{{ t.nav.switchTo }}</RouterLink>
        <RouterLink class="btn btn-small" :to="{ path: home, hash: '#contact' }" @click="go('contact')">{{ t.nav.quote }}</RouterLink>
      </nav>
    </div>
  </header>
</template>
