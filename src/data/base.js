// Language-independent facts from the Nikhil Infratech Company Profile 2026.
// All wording lives in src/i18n/en.js and src/i18n/kn.js.

export const SITE_URL = 'https://www.nikhilinfratech.in'

// Kannada version: the translation is kept in src/i18n/kn.js but switched off for now.
// Set this to true to bring back the language switch and the /kn pages.
export const KANNADA_ENABLED = false

export const base = {
  founded: 2012,
  phones: ['+91 90088 21155', '+91 93419 85014'],
  // WhatsApp number in international format (91 = India), used by the contact form and the chat link
  whatsappNumber: '919880129358',
  whatsappChatUrl: 'https://wa.me/919880129358?text=Welcome',
  website: 'https://www.nikhilinfratech.in',
  clients: ['NHAI', 'BBMP', 'BWSSB', 'KIADB'],
  // Chronological, oldest first (used by the timeline)
  projects: [
    { id: 'nh44', year: '2019' },
    { id: 'hosur', year: '2025' },
    { id: 'junctions', year: '2026' },
  ],
  sitePhotos: ['asphalt-urban', 'night-median', 'embankment', 'concrete-pump'],
  // Turnover as stated in the profile (INR)
  turnover: [115987770, 208429040, 193600600],
  fleet: {
    excavation: ['SANY 225 Excavators – 2', 'Tata Hitachi 200 Excavator – 1', 'CAT Backhoe Loaders – 2', 'Hitachi ZX47 Excavator – 1'],
    paving: ['CAT Motor Grader 120K2 – 1', 'Apollo Sensor Paver AP600 – 1', 'Apollo Paver WM6 – 2', 'Volvo Sensor Paver – 1', 'Tandem Rollers – 3', 'Volvo Ptr Roller PT 220', 'Soil Compactors – 2', 'Bitumen Distributor – 2', 'Emulsion Sprayer – 2', 'Hot Mix Plant (DM50) – 2'],
    concrete: ['Concrete Batching Plants – 2', 'Transit Mixers – 2', 'Tipper 10-Wheelers – 6', 'Mahindra Tractor Trailer (55 T) – 1', 'Ajax Fiori Argo 4300 – 1'],
    support: ['Water Tankers 12 KL – 2', 'Mahindra Bolero Camper – 2'],
  },
  equipmentPhotos: ['cat-120k2-grader', 'bharatbenz-3143', 'cat-backhoe-loader', 'cat-cs533e-compactor', 'hitachi-excavator', 'volvo-ptr-roller', 'volvo-sensor-paver', 'ajax-fiori'],
  // Each service links only to clients, projects and equipment the profile itself ties to that kind of work.
  services: [
    { slug: 'civil-construction', img: 'civil-reinforcement', photos: ['concrete-slab', 'concrete-pump'], clients: ['NHAI'], projects: ['nh44'], fleet: ['concrete'] },
    { slug: 'roads-highways', img: 'highway-road', photos: ['asphalt-urban', 'night-median'], clients: ['NHAI', 'BBMP'], projects: ['nh44', 'hosur', 'junctions'], fleet: ['paving'] },
    { slug: 'industrial-commercial', img: 'concrete-slab', photos: ['concrete-pump', 'civil-reinforcement'], clients: ['KIADB'], projects: [], fleet: ['concrete'] },
    { slug: 'residential-layouts', img: 'survey-layout', photos: ['earthwork-roller', 'drain'], clients: [], projects: [], fleet: ['excavation'] },
    { slug: 'urban-smart-city', img: 'urban-median', photos: ['night-median', 'asphalt-urban'], clients: ['BBMP'], projects: ['hosur', 'junctions'], fleet: ['paving'] },
    { slug: 'water-sewerage-drainage', img: 'drain', photos: ['embankment', 'earthwork-roller'], clients: ['BWSSB', 'BBMP'], projects: [], fleet: ['excavation'] },
    { slug: 'site-development-earthworks', img: 'earthwork-roller', photos: ['embankment', 'survey-layout'], clients: [], projects: [], fleet: ['excavation', 'support'] },
  ],
}

export const serviceSlugs = base.services.map((s) => s.slug)
