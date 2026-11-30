<script setup>
import { useLocale } from '../composables/useLocale.js'
const { t } = useLocale()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-row">
      <p>© {{ year }} {{ t.company }}. {{ t.footer.rights }}</p>
      <p class="muted">{{ t.contact.addressText }}</p>
    </div>
  </footer>
</template>
