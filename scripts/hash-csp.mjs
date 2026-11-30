// Adds a SHA-256 hash of the inlined module script to the CSP so the page stays strict (no 'unsafe-inline' for scripts).
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const file = process.argv[2]
let html = readFileSync(file, 'utf8')
const re = /<script type="module" crossorigin>([\s\S]*?)<\/script>/
const m = html.match(re)
if (!m) throw new Error('inline module script not found')
const hash = createHash('sha256').update(m[1], 'utf8').digest('base64')
html = html.replace("script-src 'self'", `script-src 'sha256-${hash}'`)
// Fonts are embedded in the single file as data: URLs
html = html.replace("font-src 'self'", "font-src data:")
// Embed the tab icon too, so the single file needs nothing else beside it
const icon = readFileSync('public/favicon.svg', 'utf8').trim()
html = html.replace(/(<link rel="icon" href=")[^"]*(")/, `$1data:image/svg+xml,${encodeURIComponent(icon)}$2`)
writeFileSync(file, html)
console.log('CSP script hash added:', hash)
