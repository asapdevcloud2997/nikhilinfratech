<script setup>
import { reactive, ref } from 'vue'

const props = defineProps({
  whatsappNumber: { type: String, required: true },
  t: { type: Object, required: true }, // form strings for the current language
})

// Field limits (defence in depth: enforced in the UI and again in the script)
const LIMITS = { name: 80, company: 120, phone: 20, email: 120, message: 1000 }
const PHONE_RE = /^\+?[0-9 ()-]{8,20}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const form = reactive({ name: '', company: '', phone: '', email: '', message: '', website: '' }) // "website" is a hidden honeypot
const errors = reactive({})
const status = ref('idle')

// Strip control characters and trim; never render raw HTML (Vue escapes text by default)
const clean = (value) => String(value ?? '').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim()

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  const v = {
    name: clean(form.name), company: clean(form.company), phone: clean(form.phone),
    email: clean(form.email), message: clean(form.message),
  }
  if (!v.name || v.name.length > LIMITS.name) errors.name = props.t.errName
  if (v.company.length > LIMITS.company) errors.company = props.t.errCompany
  if (!PHONE_RE.test(v.phone)) errors.phone = props.t.errPhone
  if (v.email && (!EMAIL_RE.test(v.email) || v.email.length > LIMITS.email)) errors.email = props.t.errEmail
  if (v.message.length < 10 || v.message.length > LIMITS.message) errors.message = props.t.errMessage(LIMITS.message)
  return Object.keys(errors).length === 0 ? v : null
}

function submit() {
  // Honeypot: real users never fill this in; bots usually do
  if (form.website) { status.value = 'sent'; return }
  const v = validate()
  if (!v) return

  status.value = 'sending'
  const lines = [
    'Hello Nikhil Infratech, I would like to discuss a project.',
    `Name: ${v.name}`,
    v.company && `Company: ${v.company}`,
    `Phone: ${v.phone}`,
    v.email && `Email: ${v.email}`,
    `Requirement: ${v.message}`,
  ].filter(Boolean)

  // Hand off to WhatsApp with an encoded message. No data is sent to a server by this site.
  const url = `https://wa.me/${props.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
  window.open(url, '_blank', 'noopener,noreferrer')
  status.value = 'sent'
  Object.assign(form, { name: '', company: '', phone: '', email: '', message: '' })
}
</script>

<template>
  <form class="contact-form" novalidate @submit.prevent="submit">
    <h3>{{ t.title }}</h3>

    <div class="field">
      <label for="cf-name">{{ t.name }} *</label>
      <input id="cf-name" v-model="form.name" type="text" autocomplete="name" :maxlength="LIMITS.name" required
        :aria-invalid="!!errors.name" aria-describedby="err-name" />
      <small id="err-name" class="error" v-if="errors.name">{{ errors.name }}</small>
    </div>

    <div class="field">
      <label for="cf-company">{{ t.company }}</label>
      <input id="cf-company" v-model="form.company" type="text" autocomplete="organization" :maxlength="LIMITS.company" />
      <small class="error" v-if="errors.company">{{ errors.company }}</small>
    </div>

    <div class="row">
      <div class="field">
        <label for="cf-phone">{{ t.phone }} *</label>
        <input id="cf-phone" v-model="form.phone" type="tel" autocomplete="tel" :maxlength="LIMITS.phone"
          :aria-invalid="!!errors.phone" aria-describedby="err-phone" />
        <small id="err-phone" class="error" v-if="errors.phone">{{ errors.phone }}</small>
      </div>
      <div class="field">
        <label for="cf-email">{{ t.email }}</label>
        <input id="cf-email" v-model="form.email" type="email" autocomplete="email" :maxlength="LIMITS.email"
          :aria-invalid="!!errors.email" aria-describedby="err-email" />
        <small id="err-email" class="error" v-if="errors.email">{{ errors.email }}</small>
      </div>
    </div>

    <div class="field">
      <label for="cf-message">{{ t.message }} *</label>
      <textarea id="cf-message" v-model="form.message" rows="5" :maxlength="LIMITS.message"
        :aria-invalid="!!errors.message" aria-describedby="err-message" :placeholder="t.placeholder"></textarea>
      <small id="err-message" class="error" v-if="errors.message">{{ errors.message }}</small>
    </div>

    <!-- Honeypot: hidden from people and screen readers -->
    <div class="hp" aria-hidden="true">
      <label for="cf-website">{{ t.honeypot }}</label>
      <input id="cf-website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
    </div>

    <button class="btn btn-primary full" type="submit" :disabled="status === 'sending'">
      {{ status === 'sending' ? t.sending : t.submit }}
    </button>
    <p v-if="status === 'sent'" class="success" role="status">{{ t.sent }}</p>
    <p class="muted small">{{ t.privacy }}</p>
  </form>
</template>
