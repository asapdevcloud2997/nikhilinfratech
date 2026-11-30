<script setup>
// Projects laid out along a road: a dashed centre line with a milestone for each year.
defineProps({
  projects: { type: Array, required: true }, // [{ id, year }]
  copy: { type: Object, required: true }, // text for each project id
})
</script>

<template>
  <ol class="road">
    <li v-for="p in projects" :key="p.id" class="road-stop">
      <div class="milestone" aria-hidden="true"><span>{{ p.year }}</span></div>
      <article class="road-card">
        <p class="road-meta"><span class="sr-only">{{ p.year }}, </span>{{ copy[p.id].client }}</p>
        <h3>{{ copy[p.id].title }}</h3>
        <p class="road-place">{{ copy[p.id].location }}</p>
        <p>{{ copy[p.id].text }}</p>
      </article>
    </li>
  </ol>
</template>
