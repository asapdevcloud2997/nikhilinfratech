<script setup>
import { computed, ref } from 'vue'
import { base, SITE_URL } from '../data/base.js'
import { useLocale } from '../composables/useLocale.js'
import { usePageHead } from '../composables/usePageHead.js'
import { heroImg, roadImg, workImg, equipmentImg } from '../assets.js'
import ContactForm from '../components/ContactForm.vue'
import StatCounter from '../components/StatCounter.vue'
import ProjectTimeline from '../components/ProjectTimeline.vue'
import { useInView } from '../composables/useInView.js'

const { t, home, servicePath } = useLocale()

const fleetTypes = Object.values(base.fleet).reduce((sum, items) => sum + items.length, 0)
const stats = [
  { value: new Date().getFullYear() - base.founded, suffix: '+' },
  { value: base.clients.length },
  { value: base.services.length },
  { value: fleetTypes },
]
// Turnover bars grow when the section scrolls into view
const { el: barsEl, seen: barsSeen } = useInView()

// Equipment: photo carousel and a tab per fleet group
const rail = ref(null)
const slide = (dir) => rail.value?.scrollBy({ left: dir * rail.value.clientWidth * 0.8, behavior: 'smooth' })
const fleetGroups = Object.keys(base.fleet)
const activeGroup = ref(fleetGroups[0])

const maxTurnover = Math.max(...base.turnover)
const barWidth = (amount) => `${Math.round((amount / maxTurnover) * 100)}%`

usePageHead({
  title: computed(() => t.value.meta.homeTitle),
  description: computed(() => t.value.meta.homeDesc),
  lang: computed(() => t.value.htmlLang),
  jsonLd: computed(() => ({
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: 'Nikhil Infratech',
    url: SITE_URL,
    foundingDate: String(base.founded),
    telephone: base.phones,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '#168, Survey No. 7/2B, Royal Enclave Front Residency Phase 1 & 2, 1st Cross, 8th Phase, JP Nagar',
      addressLocality: 'Bengaluru', addressRegion: 'Karnataka', postalCode: '560092', addressCountry: 'IN',
    },
    areaServed: 'Karnataka',
    description: t.value.meta.homeDesc,
  })),
})
</script>

<template>
  <main id="main" tabindex="-1">
    <!-- Hero -->
    <section id="top" class="hero" :style="{ '--hero-img': `url(${heroImg})` }">
      <div class="container hero-inner">
        <p class="hero-kicker">{{ t.hero.eyebrow }}</p>
        <h1>{{ t.hero.tagline }}</h1>
        <p class="lead">{{ t.hero.intro }}</p>
        <div class="hero-actions">
          <RouterLink class="btn btn-primary" :to="{ path: home, hash: '#contact' }">{{ t.hero.cta1 }}</RouterLink>
          <RouterLink class="btn btn-ghost" :to="{ path: home, hash: '#projects' }">{{ t.hero.cta2 }}</RouterLink>
        </div>
      </div>
      <div class="container">
        <ul class="hero-stats" :aria-label="t.hero.statsLabel">
          <li v-for="(s, i) in stats" :key="i">
            <StatCounter :value="s.value" :suffix="s.suffix" />
            <span>{{ t.hero.stats[i] }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- Clients and portfolio band -->
    <div class="marquee" role="region" :aria-label="t.projects.marqueeLabel">
      <ul class="marquee-track">
        <li v-for="item in t.projects.portfolio" :key="item">{{ item }}</li>
      </ul>
      <ul class="marquee-track" aria-hidden="true">
        <li v-for="item in t.projects.portfolio" :key="item">{{ item }}</li>
      </ul>
    </div>

    <!-- About -->
    <section id="about" class="section">
      <div class="container">
        <div class="about-top">
          <div>
            <h2>{{ t.about.title }}</h2>
            <p class="statement">{{ t.about.text }}</p>
          </div>
          <img class="about-img" :src="roadImg" :alt="t.about.imgAlt" loading="lazy" width="1000" height="750" />
        </div>

        <div class="values">
          <article v-for="v in t.about.values" :key="v.title">
            <h3>{{ v.title }}</h3>
            <p>{{ v.text }}</p>
          </article>
        </div>

        <h3 class="sub-head">{{ t.about.objectivesTitle }}</h3>
        <ul class="objectives">
          <li v-for="(m, i) in t.about.objectives" :key="i">
            <h4>{{ m.title }}</h4>
            <p>{{ m.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Services -->
    <section id="services" class="section tone-concrete">
      <div class="container">
        <header class="section-head">
          <h2>{{ t.services.title }}</h2>
        </header>
        <div class="tiles">
          <RouterLink v-for="s in base.services" :key="s.slug" :to="servicePath(s.slug)" class="tile">
            <img :src="workImg(s.img)" :alt="t.photoAlt[s.img]" loading="lazy" />
            <div class="tile-body">
              <h3>{{ t.services.items[s.slug].title }}</h3>
              <p>{{ t.services.items[s.slug].text }}</p>
              <span class="tile-more">{{ t.services.more }}</span>
            </div>
          </RouterLink>
          <RouterLink :to="{ path: home, hash: '#contact' }" class="tile tile-cta">
            <h3>{{ t.services.ctaTile }}</h3>
            <span class="btn btn-light">{{ t.hero.cta1 }}</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Projects -->
    <section id="projects" class="section tone-asphalt">
      <div class="container">
        <header class="section-head">
          <h2>{{ t.projects.title }}</h2>
        </header>
        <div class="photo-strip">
          <img v-for="ph in base.sitePhotos" :key="ph" :src="workImg(ph)" :alt="t.photoAlt[ph]" loading="lazy" />
        </div>
        <ProjectTimeline :projects="base.projects" :copy="t.projects.items" />
      </div>
    </section>

    <!-- Clients -->
    <section id="clients" class="section">
      <div class="container">
        <header class="section-head">
          <h2>{{ t.clients.title }}</h2>
        </header>
        <ul class="client-rows">
          <li v-for="c in base.clients" :key="c">
            <span class="client-short" lang="en">{{ c }}</span>
            <h3>{{ t.clients.items[c].name }}</h3>
            <p>{{ t.clients.items[c].text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Turnover -->
    <section id="turnover" class="section tone-concrete">
      <div class="container">
        <header class="section-head">
          <h2>{{ t.turnover.title }}</h2>
        </header>
        <div ref="barsEl" class="bars" :class="{ seen: barsSeen }" role="list">
          <div v-for="(amount, i) in base.turnover" :key="i" class="bar-row" role="listitem">
            <span class="bar-label">{{ t.turnover.periods[i] }}</span>
            <div class="bar-track" aria-hidden="true"><div class="bar-fill" :style="{ '--w': barWidth(amount), '--d': `${i * 120}ms` }"></div></div>
            <span class="bar-value">{{ t.turnover.values[i] }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Fleet -->
    <section id="fleet" class="section">
      <div class="container">
        <header class="section-head with-controls">
          <div>
            <h2>{{ t.fleet.title }}</h2>
            <p>{{ t.fleet.text }}</p>
          </div>
          <div class="rail-controls">
            <button type="button" class="round-btn" :aria-label="t.fleet.prev" @click="slide(-1)">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
            <button type="button" class="round-btn" :aria-label="t.fleet.next" @click="slide(1)">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          </div>
        </header>
      </div>
      <div ref="rail" class="rail" tabindex="0">
        <figure v-for="e in base.equipmentPhotos" :key="e" class="equip">
          <div class="equip-img"><img :src="equipmentImg(e)" :alt="t.fleet.photos[e]" loading="lazy" /></div>
          <figcaption>{{ t.fleet.photos[e] }}</figcaption>
        </figure>
      </div>
      <div class="container">
        <div class="tabs" role="tablist" :aria-label="t.fleet.listLabel">
          <button v-for="g in fleetGroups" :id="`tab-${g}`" :key="g" type="button" role="tab" class="tab"
            :aria-selected="activeGroup === g" :aria-controls="`panel-${g}`" @click="activeGroup = g">
            {{ t.fleet.groups[g] }} <span class="tab-count">{{ base.fleet[g].length }}</span>
          </button>
        </div>
        <div v-for="g in fleetGroups" v-show="activeGroup === g" :id="`panel-${g}`" :key="g" role="tabpanel" :aria-labelledby="`tab-${g}`">
          <ul class="fleet-list" lang="en">
            <li v-for="item in base.fleet[g]" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Leadership -->
    <section id="leadership" class="section tone-concrete">
      <div class="container">
        <header class="section-head">
          <h2>{{ t.about.leadershipTitle }}</h2>
        </header>
        <div class="leaders">
          <article v-for="l in t.about.leaders" :key="l.initials" class="leader">
            <div class="avatar" aria-hidden="true">{{ l.initials }}</div>
            <div>
              <h3>{{ l.name }}</h3>
              <p class="role">{{ l.role }}</p>
              <p>{{ l.bio }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="section tone-asphalt">
      <div class="container contact-grid">
        <div>
          <h2>{{ t.contact.title }}</h2>
          <p class="lead">{{ t.contact.text }}</p>
          <ul class="contact-list">
            <li>
              <span class="label">{{ t.contact.phone }}</span>
              <span><a v-for="p in base.phones" :key="p" :href="`tel:${p.replace(/\s/g, '')}`">{{ p }}</a></span>
            </li>
            <li>
              <span class="label">{{ t.contact.whatsapp }}</span>
              <span><a class="wa-link" :href="base.whatsappChatUrl" rel="noopener noreferrer" target="_blank">{{ t.contact.whatsappCta }}</a></span>
            </li>
            <li>
              <span class="label">{{ t.contact.address }}</span>
              <span>{{ t.contact.addressText }}</span>
            </li>
            <li>
              <span class="label">{{ t.contact.website }}</span>
              <a :href="base.website" rel="noopener noreferrer" target="_blank">www.nikhilinfratech.in</a>
            </li>
          </ul>
        </div>
        <ContactForm :whatsapp-number="base.whatsappNumber" :t="t.form" />
      </div>
    </section>
  </main>
</template>
