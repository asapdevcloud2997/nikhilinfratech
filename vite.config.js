import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { serviceSlugs, KANNADA_ENABLED } from './src/data/base.js'

const pages = ['/', ...serviceSlugs.map((s) => `/services/${s}`)]

export default defineConfig({
  plugins: [vue()],
  build: { sourcemap: false, cssCodeSplit: false },
  // Pre-render every page to static HTML (both languages when Kannada is switched on)
  ssgOptions: {
    dirStyle: 'nested',
    formatting: 'none',
    script: 'async',
    includedRoutes: () => [...pages, ...(KANNADA_ENABLED ? pages.map((p) => (p === '/' ? '/kn' : `/kn${p}`)) : [])],
  },
  server: {
    headers: { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' },
  },
})
