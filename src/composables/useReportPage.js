import { ref, computed, watch } from 'vue'
import { useReport } from './useReport.js'
import { usePagination } from './usePagination.js'
import { useReportFiltersStore } from '../stores/reportFilters.js'
import {
  REPORT_HIDDEN_COLUMNS,
  REPORT_ROW_KEYS,
  REPORT_STRATEGY_SOME_ARRAY,
  REPORT_FILTER_FIELDS,
  resolveReportFilterDefs
} from '../constants/reports.js'
import { useDrill } from '../reports/useDrill.js'
import {
  reportItems,
  reportTotals,
  buildReportColumns,
  createRowKeys,
  makeCanDrill,
  buildDrillPayload,
  buildCourseDrillPayload,
  buildTotalDrillPayload,
  isDrillableTotal
} from '../reports/reportHelpers.js'
import { formatCourseLabel } from '../constants/texts.js'
import { buildFieldLabels } from '../utils/format.js'

export function useReportPage(kind, options = {}) {
  const hidden = REPORT_HIDDEN_COLUMNS[kind] ?? []
  const rowKeys = REPORT_ROW_KEYS[kind] ?? { key: ['key', 'id'], label: ['name', 'key'] }
  const keyPriority = rowKeys.key
  const labelPriority = rowKeys.label
  const extraGuard = options.extraGuard ?? null
  const objectStrategy = options.objectStrategy ?? REPORT_STRATEGY_SOME_ARRAY
  const reloadOnPeriodChange = options.reloadOnPeriodChange ?? false

  const store = useReportFiltersStore()
  store.ensure(kind)
  const period = ref({ ...store.byKind[kind].period })
  const filters = ref({ ...store.byKind[kind].filters })
  const { data, loading, error, fieldErrors, exporting, load, exportXlsx, exportDrill } = useReport(kind)
  const { drawer, drillTitle, drillRows, drillColumns, drillKey, drillCol, onDrill } = useDrill(data)

  const items = computed(() => reportItems(data.value))
  const columns = computed(() => buildReportColumns(items.value[0], hidden))
  const totals = computed(() => reportTotals(data.value))
  const { page, pageSize, resetPage, paginateRows, onPage, onSize } = usePagination()
  const total = computed(() => items.value.length)
  const pagedItems = computed(() => paginateRows(items.value))

  watch(total, resetPage)

  const { keyOf, labelOf } = createRowKeys({ keyPriority, labelPriority })
  const canDrill = makeCanDrill({
    hidden,
    keyOf,
    getData: () => data.value,
    extraGuard,
    objectStrategy
  })

  function onCell(row, col, idx) {
    onDrill(buildDrillPayload(row, col, idx, { keyOf, labelOf }))
  }

  function onCourseCell(row, idx, course, count) {
    onDrill(buildCourseDrillPayload(row, idx, course, count, { keyOf, labelOf }, formatCourseLabel(course)))
  }

  function onTotalCell(entry) {
    if (!isDrillableTotal(entry)) return
    onDrill(buildTotalDrillPayload(entry))
  }

  function onChange() {
    store.setPeriod(kind, { ...period.value })
    if (reloadOnPeriodChange) return onLoad()
    return undefined
  }

  const fieldLabels = buildFieldLabels(resolveReportFilterDefs(REPORT_FILTER_FIELDS[kind]))

  async function onLoad() {
    store.setPeriod(kind, { ...period.value })
    store.setFilters(kind, { ...filters.value })
    resetPage()
    await load(period.value, filters.value)
  }

  async function onReset() {
    store.reset(kind)
    period.value = { ...store.byKind[kind].period }
    filters.value = { ...store.byKind[kind].filters }
    resetPage()
    await load(period.value, filters.value)
  }

  async function onExport(extraParams = {}) {
    await exportXlsx(period.value, filters.value, extraParams)
  }

  async function onExportDrill(extraParams = {}) {
    if (!drillKey.value) return
    await exportDrill(period.value, filters.value, { ...(extraParams || {}), key: drillKey.value, col: drillCol.value })
  }

  return {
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
    paginateRows,
    drawer,
    drillTitle,
    drillRows,
    drillColumns,
    onDrill,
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
  }
}
