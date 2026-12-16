<template>
  <div class="nir-page">
    <ReportFilterPanel v-model:period="period" v-model:filters="filters" :fields="REPORT_FILTER_FIELDS[KIND]" @update:period="onChange" @search="onLoad" />
    <ErrorAlert :message="error" :fields="fieldErrors" :field-labels="fieldLabels" />
    <ReportActions :kind="KIND" :loading="loading" :exporting="exporting" @load="onLoad" @reset="onReset" @export="onExport" />
    <el-card v-loading="loading" :element-loading-text="TEXT_LOADING" class="nir-report-card" :shadow="UI_CARD_SHADOW">
      <div v-if="data">
        <div class="nir-hint nir-hint-top">{{ TEXT_DRILL_HINT }}</div>
        <div class="nir-report-scroll">
          <el-table
            v-if="summaryRows.length"
            v-bind="TABLE_ATTRS"
            :data="pagedSummary"
            class="nir-report-table nir-report-table-sm"
          >
            <el-table-column prop="label" :label="TEXT_METRIC" :min-width="TABLE_SUMMARY_LABEL_MIN_WIDTH" />
            <el-table-column prop="value" :label="TEXT_COUNT" :min-width="TABLE_SUMMARY_VALUE_MIN_WIDTH" :width="TABLE_SUMMARY_VALUE_WIDTH">
              <template #default="scope">
                <ReportCell :value="scope.row.value" :drillable="canDrillSummary(scope.row)" @drill="onDrill(scope.row)" />
              </template>
            </el-table-column>
          </el-table>
        </div>
        <NirPagination :page="page" :page-size="pageSize" :total="summaryTotal" @page-change="onPage" @size-change="onSize" />
        <el-empty v-if="!summaryRows.length" :description="TEXT_EMPTY" />
      </div>
      <div v-else class="nir-report-empty-state">
        <el-icon class="nir-report-empty-icon"><component :is="getReportIcon(KIND)" /></el-icon>
        <div class="nir-muted">{{ TEXT_REPORT_IDLE }}</div>
      </div>
    </el-card>
    <DrillDownDrawer v-model="drawer" :title="drillTitle" :rows="drillRows" :columns="drillColumns" :exporting="exporting" @export="onExportDrill" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getReportIcon } from '../constants/icons.js'
import { REPORT_FILTER_FIELDS, SUMMARY_METRIC_LABELS, REPORT_STRATEGY_KEYS_LENGTH } from '../constants/reports.js'
import ErrorAlert from '../components/ErrorAlert.vue'
import NirPagination from '../components/NirPagination.vue'
import DrillDownDrawer from './DrillDownDrawer.vue'
import ReportFilterPanel from './ReportFilterPanel.vue'
import ReportCell from './ReportCell.vue'
import ReportActions from './ReportActions.vue'
import { useReportPage } from '../composables/useReportPage.js'
import { TEXT_DRILL_HINT, TEXT_EMPTY, TEXT_LOADING, TEXT_REPORT_IDLE, TEXT_METRIC, TEXT_COUNT } from '../constants/texts.js'
import { TABLE_ATTRS, TABLE_SUMMARY_LABEL_MIN_WIDTH, TABLE_SUMMARY_VALUE_MIN_WIDTH, TABLE_SUMMARY_VALUE_WIDTH, UI_CARD_SHADOW } from '../constants/ui.js'
import { REPORT_KIND_SUMMARY } from '../constants/tables.js'
import { normalizeSummary, hasDetails, isPositiveNumber } from './reportHelpers.js'

const KIND = REPORT_KIND_SUMMARY
const {
  period,
  filters,
  data,
  loading,
  error,
  fieldErrors,
  fieldLabels,
  exporting,
  drawer,
  drillTitle,
  drillRows,
  drillColumns,
  onDrill,
  page,
  pageSize,
  paginateRows,
  onChange,
  onLoad,
  onReset,
  onExport,
  onExportDrill,
  onPage,
  onSize
} = useReportPage(KIND, { reloadOnPeriodChange: true })

const summaryRows = computed(() => normalizeSummary(data.value, SUMMARY_METRIC_LABELS))
const summaryTotal = computed(() => summaryRows.value.length)
const pagedSummary = computed(() => paginateRows(summaryRows.value))

function canDrillSummary(row) {
  if (!isPositiveNumber(row.value)) return false
  return hasDetails(data.value, row.key, undefined, { missing: true, objectStrategy: REPORT_STRATEGY_KEYS_LENGTH })
}
</script>
