import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import { SITE_URL, KANNADA_ENABLED } from '../data/base.js'

// Title, description, canonical URL and language alternates for the current page.
export function usePageHead({ title, description, lang, jsonLd }) {
  const route = useRoute()
  const enPath = computed(() => route.path.replace(/^\/kn(?=\/|$)/, '') || '/')
  const knPath = computed(() => (enPath.value === '/' ? '/kn' : `/kn${enPath.value}`))
  const url = (p) => SITE_URL + (p === '/' ? '/' : p)
  useHead({
    title,
    htmlAttrs: { lang },
    meta: [
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
    ],
    link: computed(() => [
      { rel: 'canonical', href: url(route.path) },
      ...(KANNADA_ENABLED
        ? [
            { rel: 'alternate', hreflang: 'en', href: url(enPath.value) },
            { rel: 'alternate', hreflang: 'kn', href: url(knPath.value) },
            { rel: 'alternate', hreflang: 'x-default', href: url(enPath.value) },
          ]
        : []),
    ]),
    script: computed(() => (jsonLd ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd.value) }] : [])),
  })
}
