<template>
  <div v-if="card && card.rich" class="nir-ref-option">
    <div class="nir-ref-option-head">
      <span class="nir-ref-option-title">{{ card.title }}</span>
      <el-tag v-if="card.badge" v-bind="CARD_TAG_ATTRS" :type="card.badge.type">
        {{ card.badge.text }}
      </el-tag>
    </div>
    <div v-if="card.meta && card.meta.length" class="nir-ref-meta-list">
      <MetaItem v-for="(m, idx) in card.meta" :key="idx" :label="m.label" :value="m.value" />
    </div>
  </div>
  <span v-else class="nir-ref-option-simple">{{ (card && card.title) || label }}</span>
</template>

<script setup>
import { CARD_TAG_ATTRS } from '../constants/ui.js'
import MetaItem from './MetaItem.vue'

defineProps({
  card: { type: Object, default: null },
  label: { type: String, default: '' }
})
</script>
