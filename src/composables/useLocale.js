import { computed } from 'vue'
import { useRoute } from 'vue-router'
import en from '../i18n/en.js'
import kn from '../i18n/kn.js'

// The language comes from the URL: /kn/... is Kannada, everything else is English.
export function useLocale() {
  const route = useRoute()
  const isKn = computed(() => route.path === '/kn' || route.path.startsWith('/kn/'))
  const t = computed(() => (isKn.value ? kn : en))
  const home = computed(() => (isKn.value ? '/kn' : '/'))
  const servicePath = (slug) => `${isKn.value ? '/kn' : ''}/services/${slug}`
  // Same page in the other language
  const otherPath = computed(() => {
    const rest = isKn.value ? route.path.replace(/^\/kn/, '') || '/' : route.path
    return isKn.value ? rest : rest === '/' ? '/kn' : `/kn${rest}`
  })
  return { t, isKn, home, servicePath, otherPath }
}
