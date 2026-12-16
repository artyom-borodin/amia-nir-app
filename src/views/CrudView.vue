<template>
  <div class="nir-crud">
    <PageHeader :group="groupLabel" :title="title" />
    <component :is="currentList.component" v-if="currentList" :key="props.tableKey" v-bind="currentList.props" />
    <div v-else>
      <p>{{ TEXT_TABLE_NOT_FOUND }}: {{ tableKey }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getTableTitle, getTableGroupTitle } from '../constants/tables.js'
import { TEXT_TABLE_NOT_FOUND } from '../constants/texts.js'
import PageHeader from '../components/PageHeader.vue'
import { CRUD_LIST_MAP } from '../features/registry.js'

const props = defineProps({ tableKey: { type: String, default: '' } })

const currentList = computed(() => CRUD_LIST_MAP[props.tableKey] || null)
const title = computed(() => getTableTitle(props.tableKey))
const groupLabel = computed(() => getTableGroupTitle(props.tableKey))
</script>
