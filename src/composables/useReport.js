import { ref } from 'vue'
import { getReport, exportReport, exportDrillDetails } from '../api/reports.js'
import { downloadBlob } from '../utils/downloadBlob.js'
import { buildPeriodParams } from '../constants/periods.js'
import { buildReportFilename, buildDrillDetailsFilename, QUERY_DRILL_KEY, QUERY_DRILL_COL, isEmptyValue } from '../constants/api.js'
import { usePending } from './usePending.js'
import { useApiErrorState } from './useApiErrorState.js'

function cleanParams(params) {
  const out = { ...params }
  for (const key of Object.keys(out)) {
    if (isEmptyValue(out[key])) delete out[key]
  }
  return out
}

export function useReport(kind) {
  const data = ref(null)
  const { pending: loading, run: runLoading } = usePending()
  const { error, fieldErrors, setError, clearError } = useApiErrorState()
  const { pending: exporting, run: runExporting } = usePending()
  let loadSeq = 0

  function isBusy() {
    return loading.value || exporting.value
  }

  function reportParams(periodState, filters = {}, extra = {}) {
    return cleanParams({ ...buildPeriodParams(periodState), ...filters, ...(extra || {}) })
  }

  async function load(periodState, filters = {}) {
    const seq = ++loadSeq
    await runLoading(async () => {
      clearError()
      try {
        const result = await getReport(kind, reportParams(periodState, filters))
        if (seq !== loadSeq) return
        data.value = result
      } catch (err) {
        if (seq !== loadSeq) return
        setError(err)
        data.value = null
      }
    })
  }

  async function runExport(task) {
    if (isBusy()) return
    await runExporting(async () => {
      clearError()
      try {
        await task()
      } catch (err) {
        setError(err)
      }
    })
  }

  async function exportXlsx(periodState, filters = {}, extraParams = {}) {
    await runExport(async () => {
      const blob = await exportReport(kind, reportParams(periodState, filters, extraParams))
      downloadBlob(blob, buildReportFilename(kind))
    })
  }

  async function exportDrill(periodState, filters = {}, drill = {}) {
    await runExport(async () => {
      const { key, col, ...rest } = drill || {}
      const drillParams = { ...rest, [QUERY_DRILL_KEY]: key, [QUERY_DRILL_COL]: col }
      const blob = await exportDrillDetails(kind, reportParams(periodState, filters, drillParams))
      downloadBlob(blob, buildDrillDetailsFilename(kind))
    })
  }

  return { data, loading, error, fieldErrors, exporting, load, exportXlsx, exportDrill }
}
