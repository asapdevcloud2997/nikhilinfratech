<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

// Counts up from 0 the first time it scrolls into view.
// The real value is in the static HTML, so it is correct without JavaScript and for search engines.
const props = defineProps({
  value: { type: Number, required: true },
  suffix: { type: String, default: '' },
  duration: { type: Number, default: 1400 },
})

const shown = ref(props.value)
const el = ref(null)
let observer, frame

function run() {
  const start = performance.now()
  const tick = (now) => {
    const p = Math.min((now - start) / props.duration, 1)
    shown.value = Math.round(props.value * (1 - Math.pow(1 - p, 3))) // ease-out
    if (p < 1) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !('IntersectionObserver' in window)) return
  shown.value = 0
  observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { observer.disconnect(); run() }
  }, { threshold: 0.4 })
  observer.observe(el.value)
})
onBeforeUnmount(() => { observer?.disconnect(); cancelAnimationFrame(frame) })
</script>

<template>
  <strong ref="el" class="stat-num">{{ shown }}{{ suffix }}</strong>
</template>
