<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

// A lane marking along the top of the window that is "painted" as you scroll down the page.
const progress = ref(0)
let ticking = false
function update() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0
  ticking = false
}
function onScroll() {
  if (!ticking) { ticking = true; requestAnimationFrame(update) }
}
onMounted(() => { update(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll) })
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) })
</script>

<template>
  <div class="scroll-lane" aria-hidden="true"><div class="scroll-lane-paint" :style="{ width: `${progress * 100}%` }"></div></div>
</template>
