import Home from './pages/Home.vue'
import Service from './pages/Service.vue'
import { KANNADA_ENABLED } from './data/base.js'

export const routes = [
  { path: '/', component: Home },
  { path: '/services/:slug', component: Service },
  ...(KANNADA_ENABLED ? [{ path: '/kn', component: Home }, { path: '/kn/services/:slug', component: Service }] : []),
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const HEADER_OFFSET = 84

export function scrollBehavior(to, from, saved) {
  if (saved) return saved
  if (to.hash) return { el: to.hash, top: HEADER_OFFSET }
  return { top: 0 }
}
