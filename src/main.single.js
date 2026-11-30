// Entry for the single-file build. It has to work when opened from disk and inside embedded previews.
import { createApp } from 'vue'
import { createRouter, createWebHashHistory, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import App from './App.vue'
import { routes, scrollBehavior } from './routes.js'
import './style.css'

// Some viewers (embedded previews, sandboxed frames) do not allow the page to change its own address.
// There, keep the current page in memory instead of in the address bar.
function canUseAddressBar() {
  try {
    window.history.replaceState(window.history.state, '', window.location.hash || '#/')
    return true
  } catch {
    return false
  }
}

const history = canUseAddressBar() ? createWebHashHistory() : createMemoryHistory()
const router = createRouter({ history, routes, scrollBehavior })
if (!canUseAddressBar()) router.replace('/')
createApp(App).use(router).use(createHead()).mount('#app')
