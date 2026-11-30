// Writes sitemap.xml and robots.txt into dist/ after the build.
import { writeFileSync, copyFileSync } from 'node:fs'
import { SITE_URL, serviceSlugs, KANNADA_ENABLED } from '../src/data/base.js'

const en = ['/', ...serviceSlugs.map((s) => `/services/${s}`)]
const kn = (p) => (p === '/' ? '/kn' : `/kn${p}`)
const alternates = (p) => `
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${p.replace(/^\/kn(?=\/|$)/, '') || '/'}"/>
    <xhtml:link rel="alternate" hreflang="kn" href="${SITE_URL}${kn(p.replace(/^\/kn(?=\/|$)/, '') || '/')}"/>`
const entry = (p) => `  <url>
    <loc>${SITE_URL}${p}</loc>${KANNADA_ENABLED ? alternates(p) : ''}
  </url>`
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...en, ...(KANNADA_ENABLED ? en.map(kn) : [])].map(entry).join('\n')}
</urlset>
`
writeFileSync('dist/sitemap.xml', xml)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
// Unknown addresses get the home page, which then routes the visitor back to a real page
copyFileSync('dist/index.html', 'dist/404.html')
console.log('sitemap.xml, robots.txt and 404.html written')
