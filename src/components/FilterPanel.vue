<template>
  <el-card class="nir-filter-card" :shadow="UI_CARD_SHADOW">
    <el-form label-position="top" class="nir-filter-form" @submit.prevent="onSearch">
      <div ref="gridRef" class="nir-filter-grid" :class="{ 'is-collapsed': collapsed }" @keydown.enter="onGridEnter">
        <el-form-item v-if="showSearch" :label="TEXT_SEARCH_ALL">
          <el-input
            v-model="search"
            :prefix-icon="Search"
            :placeholder="TEXT_ALL"
            clearable
            @clear="onSearch"
          />
        </el-form-item>
        <slot />
        <div v-if="showActions || hasExtra" class="nir-filter-actions">
          <el-button v-if="showActions" :type="BTN_PRIMARY" :icon="Search" @click="onSearch">{{ TEXT_FIND }}</el-button>
          <el-button v-if="showActions" :icon="RefreshLeft" @click="onReset">{{ TEXT_RESET }}</el-button>
          <el-button v-if="hasExtra" link :type="BTN_PRIMARY" :icon="Filter" @click="collapsed = !collapsed">
            {{ collapsed ? TEXT_SHOW_FILTERS : TEXT_HIDE_FILTERS }}
          </el-button>
        </div>
      </div>
    </el-form>
  </el-card>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Search, RefreshLeft, Filter } from '@element-plus/icons-vue'
import { UI_CARD_SHADOW, BTN_PRIMARY } from '../constants/ui.js'
import { useFilterCollapse } from '../composables/useFilterCollapse.js'
import { QUERY_SEARCH } from '../constants/api.js'

import { UPDATE_MODEL_EVENT, EMIT_SEARCH, EMIT_RESET } from '../constants/events.js'
import { TEXT_SEARCH_ALL, TEXT_ALL, TEXT_FIND, TEXT_RESET, TEXT_SHOW_FILTERS, TEXT_HIDE_FILTERS } from '../constants/texts.js'

const props = defineProps({
  modelValue: { type: Object, default: () => ({}) },

  showActions: { type: Boolean, default: true },

  showSearch: { type: Boolean, default: true }
})
const emit = defineEmits([UPDATE_MODEL_EVENT, EMIT_SEARCH, EMIT_RESET])

const search = computed({
  get: () => props.modelValue?.[QUERY_SEARCH] ?? '',
  set: (v) => emit(UPDATE_MODEL_EVENT, { ...props.modelValue, [QUERY_SEARCH]: v })
})

const collapsed = ref(true)
const gridRef = ref(null)
const { hasExtra } = useFilterCollapse(gridRef, collapsed)

function onGridEnter(e) {
  if (e && e.target && e.target.closest && e.target.closest('button, a')) return
  onSearch()
}

function onSearch() {
  emit(EMIT_SEARCH)
}

function onReset() {
  emit(UPDATE_MODEL_EVENT, { [QUERY_SEARCH]: '' })
  emit(EMIT_RESET)
}
</script>
