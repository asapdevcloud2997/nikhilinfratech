import { ref, onMounted, onBeforeUnmount } from 'vue'

// True once the element has scrolled into view. Starts true in the static HTML and for reduced motion.
export function useInView(threshold = 0.35) {
  const el = ref(null)
  const seen = ref(true)
  let observer
  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window) || !el.value) return
    seen.value = false
    observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { seen.value = true; observer.disconnect() }
    }, { threshold })
    observer.observe(el.value)
  })
  onBeforeUnmount(() => observer?.disconnect())
  return { el, seen }
}
