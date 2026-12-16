<template>
  <div class="mb-12 max-w-2xl md:mb-16">
    <p class="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.25em] text-secondary">
      <span class="h-px w-8 bg-gradient-to-r from-primary to-secondary" aria-hidden="true"></span>
      {{ eyebrow }}
    </p>
    <h2 class="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-[2.75rem]">
      {{ title }} <span v-if="highlight" class="text-gradient">{{ highlight }}</span>
    </h2>
    <p v-if="description" class="mt-4 text-base leading-relaxed text-slate-400 sm:text-[17px]">
      {{ description }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  highlight: { type: String, default: '' },
  description: { type: String, default: '' },
})
</script>
