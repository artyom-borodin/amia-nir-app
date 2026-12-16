import { ref } from 'vue'
import { makeCrud } from '../api/crud.js'
import { downloadBlob } from '../utils/downloadBlob.js'
import { QUERY_ORDERING } from '../constants/api.js'
import { SORT_DESC, ORDER_DESC_PREFIX, DELETE_BATCH_SIZE } from '../constants/ui.js'
import { usePending } from './usePending.js'
import { useApiErrorState } from './useApiErrorState.js'
import { usePagination } from './usePagination.js'

export function useCrud(endpoint) {
  const crud = makeCrud(endpoint)
  const rows = ref([])
  const total = ref(0)
  const { pending: loading, run: runLoading } = usePending()
  const { pending: exporting, run: runExporting } = usePending()
  const { error, fieldErrors, setError, clearError } = useApiErrorState()
  const { page, pageSize, resetPage, pageParams, withPageScope } = usePagination()
  const query = ref({})
  const sorting = ref({ prop: '', order: '' })

  function isBusy() {
    return loading.value || exporting.value
  }

  function orderingValue() {
    if (!sorting.value.prop) return ''
    if (sorting.value.order === SORT_DESC) return ORDER_DESC_PREFIX + sorting.value.prop
    return sorting.value.prop
  }

  function withOrdering(params = {}) {
    const next = { ...params }
    const ordering = orderingValue()
    if (ordering && !next[QUERY_ORDERING]) {
      next[QUERY_ORDERING] = ordering
    }
    return next
  }

  let fetchSeq = 0

  async function fetch(extra = {}) {
    const seq = ++fetchSeq
    await runLoading(async () => {
      clearError()
      try {
        const { results, count } = await crud.list(
          withOrdering({ ...pageParams(), ...query.value, ...extra })
        )
        if (seq !== fetchSeq) return
        rows.value = results
        total.value = count
      } catch (err) {
        if (seq === fetchSeq) setError(err)
      }
    })
  }

  async function remove(id) {
    await runLoading(async () => {
      try {
        await crud.remove(id)
        await fetch()
      } catch (err) {
        setError(err)
      }
    })
  }

  async function removeMany(ids) {
    if (!Array.isArray(ids) || !ids.length) return { deleted: 0, failed: 0 }
    return runLoading(async () => {
      clearError()
      const settled = []
      for (let i = 0; i < ids.length; i += DELETE_BATCH_SIZE) {
        const batch = ids.slice(i, i + DELETE_BATCH_SIZE)
        settled.push(...(await Promise.allSettled(batch.map((id) => crud.remove(id)))))
      }
      const failedItems = settled.filter((r) => r.status === 'rejected')
      const deleted = settled.length - failedItems.length
      await fetch()
      if (failedItems.length > 0 && !error.value) {
        setError(failedItems[0].reason)
      }
      return { deleted, failed: failedItems.length }
    })
  }

  function setQuery(next) {
    query.value = { ...next }
    resetPage()
  }

  function setSorting(prop, order) {
    sorting.value = { prop: prop || '', order: order || '' }
    resetPage()
  }

  function onPage(p) {
    page.value = p
    fetch()
  }

  function onSize(s) {
    pageSize.value = s
    page.value = 1
    fetch()
  }

  async function onSortChange(info) {
    const prop = info?.prop || ''
    const order = info?.order || ''
    setSorting(prop, order)
    await fetch()
  }

  async function exportXlsx(filename, params = query.value) {
    if (isBusy()) return
    await runExporting(async () => {
      clearError()
      try {
        const blob = await crud.exportXlsx(withOrdering(withPageScope(params)))
        downloadBlob(blob, filename)
      } catch (err) {
        setError(err)
      }
    })
  }

  return {
    rows,
    total,
    loading,
    exporting,
    error,
    fieldErrors,
    page,
    pageSize,
    fetch,
    remove,
    removeMany,
    setQuery,
    onSortChange,
    onPage,
    onSize,
    exportXlsx,
    crud
  }
}
