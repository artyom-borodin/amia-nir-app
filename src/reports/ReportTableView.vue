<template>
  <div class="nir-page">
    <ReportFilterPanel v-model:period="period" v-model:filters="filters" :fields="REPORT_FILTER_FIELDS[props.kind]" @update:period="onChange" @search="onLoad" />
    <ErrorAlert :message="error" :fields="fieldErrors" :field-labels="fieldLabels" />
    <ReportActions :kind="props.kind" :loading="loading" :exporting="exporting" @load="onLoad" @reset="onReset" @export="onExport" />
    <el-card v-loading="loading" :element-loading-text="TEXT_LOADING" class="nir-report-card" :shadow="UI_CARD_SHADOW">
      <div v-if="data">
        <div class="nir-hint nir-hint-top">{{ TEXT_DRILL_HINT }}</div>
        <div class="nir-report-scroll">
          <el-table
            v-if="items.length"
            v-bind="TABLE_ATTRS"
            :data="pagedItems"
            class="nir-report-table"
          >
            <el-table-column v-for="c in columns" :key="c.prop" :prop="c.prop" :label="c.label" :min-width="columnMinWidth(c.prop, c.width)">
              <template #default="scope">
                <ReportCell
                  :row="scope.row"
                  :prop="c.prop"
                  :value="scope.row[c.prop]"
                  :drillable="canDrill(scope.row, c.prop, scope.$index)"
                  :show-course-tags="showCourseTags && c.prop === REPORT_BY_COURSE_PROP"
                  @drill="onCell(scope.row, c, scope.$index)"
                  @drill-course="(course, count) => onCourseCell(scope.row, scope.$index, course, count)"
                />
              </template>
            </el-table-column>
          </el-table>
        </div>
        <NirPagination :page="page" :page-size="pageSize" :total="total" @page-change="onPage" @size-change="onSize" />
        <el-empty v-if="!items.length" :description="TEXT_EMPTY" />
        <ReportTotals :totals="totals" @drill="onTotalCell" />
      </div>
      <div v-else class="nir-report-empty-state">
        <el-icon class="nir-report-empty-icon"><component :is="getReportIcon(props.kind)" /></el-icon>
        <div class="nir-muted">{{ TEXT_REPORT_IDLE }}</div>
      </div>
    </el-card>
    <DrillDownDrawer v-model="drawer" :title="drillTitle" :rows="drillRows" :columns="drillColumns" :exporting="exporting" @export="onExportDrill" />
  </div>
</template>

<script setup>
import { getReportIcon } from '../constants/icons.js'
import ErrorAlert from '../components/ErrorAlert.vue'
import NirPagination from '../components/NirPagination.vue'
import DrillDownDrawer from './DrillDownDrawer.vue'
import ReportFilterPanel from './ReportFilterPanel.vue'
import ReportCell from './ReportCell.vue'
import { REPORT_FILTER_FIELDS, REPORT_BY_COURSE_PROP } from '../constants/reports.js'
import ReportActions from './ReportActions.vue'
import ReportTotals from './ReportTotals.vue'
import { useReportPage } from '../composables/useReportPage.js'
import { TEXT_DRILL_HINT, TEXT_EMPTY, TEXT_LOADING, TEXT_REPORT_IDLE } from '../constants/texts.js'
import { TABLE_ATTRS, UI_CARD_SHADOW } from '../constants/ui.js'
import { columnMinWidth } from '../utils/columnWidth.js'

const props = defineProps({
  kind: { type: String, required: true },
  showCourseTags: { type: Boolean, default: false }
})

const {
  period,
  filters,
  data,
  loading,
  error,
  fieldErrors,
  fieldLabels,
  exporting,
  items,
  columns,
  totals,
  total,
  page,
  pageSize,
  pagedItems,
  drawer,
  drillTitle,
  drillRows,
  drillColumns,
  canDrill,
  onCell,
  onCourseCell,
  onTotalCell,
  onChange,
  onLoad,
  onReset,
  onExport,
  onExportDrill,
  onPage,
  onSize
} = useReportPage(props.kind)
</script>
