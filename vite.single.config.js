import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Single-file build: all JS, CSS, fonts and images inlined into one index.html.
// Uses hash-based routing (src/main.single.js) so it works when opened from disk.
const useSingleEntry = {
  name: 'single-entry',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replace('/src/main.js', '/src/main.single.js') },
}

export default defineConfig({
  plugins: [useSingleEntry, vue(), viteSingleFile()],
  build: { outDir: 'dist-single', sourcemap: false, assetsInlineLimit: 100000000 },
})
