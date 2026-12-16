<template>
  <span :class="keyClass">{{ label }}:</span><span :class="valClass">{{ value }}</span>
</template>

<script setup>
defineProps({
  label: { type: String, default: '' },
  value: { type: [String, Number], default: '' },
  keyClass: { type: String, default: 'nir-ref-meta-key' },
  valClass: { type: String, default: 'nir-ref-meta-val' }
})
</script>
