<template>
  <el-drawer :model-value="modelValue" :size="drawerSize || DRAWER_FORM_SIZE" :class="{ 'is-dragging': dragResizer }" :close-on-click-modal="false" @close="$emit(UPDATE_MODEL_EVENT, false)">
    <DragResizer extra-class="nir-drawer-resizer" :active="hoverResizer || dragResizer" :title="TEXT_RESIZE_HINT" @resize-start="onResizeStart" @resize-reset="onResizeReset" @resize-hover="(v) => (hoverResizer = v)" />
    <template #header>
      <span class="nir-drawer-title">{{ title }}</span>
    </template>
    <slot />
    <template #footer>
      <el-button @click="$emit(UPDATE_MODEL_EVENT, false)">{{ TEXT_CANCEL }}</el-button>
      <el-button :type="BTN_PRIMARY" :loading="loading" @click="$emit(EMIT_SAVE)">{{ TEXT_SAVE }}</el-button>
    </template>
  </el-drawer>
</template>

<script setup>
import { TEXT_CANCEL, TEXT_SAVE, TEXT_DEFAULT_RECORD, TEXT_RESIZE_HINT } from '../constants/texts.js'
import { DRAWER_FORM_SIZE, BTN_PRIMARY } from '../constants/ui.js'
import { UPDATE_MODEL_EVENT, EMIT_SAVE } from '../constants/events.js'
import { STORAGE_FORM_WIDTH_KEY } from '../constants/api.js'
import { useDrawerResize } from '../composables/useDrawerResize.js'
import DragResizer from './DragResizer.vue'

defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: TEXT_DEFAULT_RECORD },
  loading: { type: Boolean, default: false }
})

defineEmits([UPDATE_MODEL_EVENT, EMIT_SAVE])

const { drawerSize, hoverResizer, dragResizer, onResizeStart, onResizeReset } = useDrawerResize(STORAGE_FORM_WIDTH_KEY)
</script>
