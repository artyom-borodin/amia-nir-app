<template>
  <div
    class="nir-resizer"
    :class="[extraClass, { 'is-active': active }]"
    :title="title"
    @pointerdown="$emit(EMIT_RESIZE_START, $event)"
    @dblclick="$emit(EMIT_RESIZE_RESET)"
    @mouseenter="$emit(EMIT_RESIZE_HOVER, true)"
    @mouseleave="$emit(EMIT_RESIZE_HOVER, false)"
  />
</template>

<script setup>
import { EMIT_RESIZE_START, EMIT_RESIZE_RESET, EMIT_RESIZE_HOVER } from '../constants/events.js'

defineProps({
  active: { type: Boolean, default: false },
  title: { type: String, default: '' },
  extraClass: { type: String, default: '' }
})

defineEmits([EMIT_RESIZE_START, EMIT_RESIZE_RESET, EMIT_RESIZE_HOVER])
</script>
