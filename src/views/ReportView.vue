<template>
  <div class="nir-crud">
    <PageHeader :group="TEXT_REPORTS" :title="label" />
    <component :is="entry.component" v-if="entry" :key="kind" v-bind="entry.props" />
    <div v-else>{{ TEXT_REPORT_NOT_FOUND }}: {{ kind }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { TEXT_REPORT_NOT_FOUND, TEXT_REPORTS } from '../constants/texts.js'
import { getReportLabel, REPORT_KIND_SUMMARY } from '../constants/tables.js'
import PageHeader from '../components/PageHeader.vue'
import { REPORT_VIEW_MAP } from '../reports/reportRegistry.js'

const props = defineProps({ kind: { type: String, default: REPORT_KIND_SUMMARY } })

const entry = computed(() => REPORT_VIEW_MAP[props.kind] || null)
const label = computed(() => getReportLabel(props.kind))
</script>
