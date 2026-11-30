# Nikhil Infratech website

Vue 3 + Vite. Every page is pre-rendered to static HTML.

The Kannada version is switched off for now. To bring it back, set `KANNADA_ENABLED = true` in `src/data/base.js` and rebuild.

## Commands
- `npm install` then `npm run dev`: local development
- `npm run build`: production site in `dist/` (8 static pages, sitemap.xml, robots.txt). Host this folder over HTTPS.
- `npm run build:single`: one self-contained `dist-single/index.html` for previewing and sharing

## Where things live
- `src/data/base.js`: facts (projects, clients, fleet, turnover, which photos and clients go with each service)
- `src/i18n/en.js`, `src/i18n/kn.js`: all wording, English and Kannada
- `src/pages/Home.vue`, `src/pages/Service.vue`: the two page layouts
- `src/assets/`: logo and photos taken from the company profile PDF

## Addresses
- `/` and `/kn`: home page
- `/services/<slug>` and `/kn/services/<slug>`: one page per service

The site address used for canonical links and the sitemap is `SITE_URL` in `src/data/base.js`.

## Hosting
The site is published to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.
The domain `www.nikhilinfratech.com` (registered at GoDaddy) points to GitHub Pages through DNS:
- four `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- one `CNAME` record for `www`: `asapdevcloud2997.github.io`

The custom domain and "Enforce HTTPS" are set in the repository under Settings > Pages.
