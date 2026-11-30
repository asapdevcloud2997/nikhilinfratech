import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes, scrollBehavior } from './routes.js'
import './style.css'

// Every page is pre-rendered to static HTML at build time (good for search engines), then hydrated in the browser.
export const createApp = ViteSSG(App, { routes, scrollBehavior })
