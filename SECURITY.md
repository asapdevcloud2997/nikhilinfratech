# Security notes

- Static Vue 3 + Vite build. No server-side code, no database, no secrets in the repo.
- Content Security Policy in index.html: same-origin scripts/styles/images only, no object embeds, no form posting, no third-party origins.
- Contact form has no backend. It validates and length-limits input, strips control characters, uses a honeypot field, and opens a WhatsApp message. Vue escapes all rendered text.
- Outbound links to external sites use rel="noopener noreferrer".
- Run `npm audit` before each deployment. Build passes with 0 production vulnerabilities at delivery.
- Before going live: serve over HTTPS, add HSTS and the CSP as HTTP headers at the host (meta tags cannot set frame-ancestors or HSTS), and add a server-side form endpoint with rate limiting if form submissions must be stored.

- Hosting: GitHub Pages serves the site over HTTPS (turn on "Enforce HTTPS" in Settings > Pages). Pages cannot set custom response headers, so the Content Security Policy stays in the page's meta tag.
- The deploy workflow runs `npm audit` and stops if a high-severity issue is found in a production dependency.
