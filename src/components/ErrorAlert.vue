<template>
  <div v-if="message">
    <el-alert :title="message" type="error" show-icon :closable="false" class="nir-error-alert" />
    <ul v-if="hasFields" class="nir-error-list">
      <li v-for="e in formattedFields" :key="e.key">
        <span class="nir-error-field">{{ e.field }}{{ KV_JOINER }}</span>
        <span class="nir-error-text">{{ e.text }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { KV_JOINER, SEMICOLON_JOINER } from '../constants/formats.js'

const props = defineProps({
  message: { type: String, default: '' },
  fields: { type: Object, default: () => ({}) },
  fieldLabels: { type: Object, default: () => ({}) }
})

const formattedFields = computed(() => {
  const src = props.fields ?? {}
  return Object.keys(src).map((field) => {
    const v = src[field]
    const text = Array.isArray(v) ? v.join(SEMICOLON_JOINER) : String(v ?? '')
    const label = props.fieldLabels[field] || field.replace(/_/g, ' ')
    return { key: field, field: label, text }
  })
})
const hasFields = computed(() => formattedFields.value.length > 0)
</script>
