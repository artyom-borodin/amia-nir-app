import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useCrud } from './useCrud.js'
import { usePending } from './usePending.js'
import { useApiErrorState } from './useApiErrorState.js'
import { useDictionariesStore } from '../stores/dictionaries.js'
import { getEndpoint } from '../constants/tables.js'
import {
  buildCrudFilename,
  QUERY_EXPORT_SCOPE,
  QUERY_IDS
} from '../constants/api.js'
import { CSV_JOINER } from '../constants/formats.js'
import { EXPORT_SCOPE_SELECTED } from '../constants/reports.js'
import { shouldAutoCreate } from '../constants/routes.js'
import { BTN_WARNING, CONFIRM_BOX_CLASS, CONFIRM_DANGER_BTN_CLASS } from '../constants/ui.js'
import { TEXT_DELETE, TEXT_CONFIRM_TITLE, TEXT_CANCEL, TEXT_CHECK_FORM, TEXT_SAVED, TEXT_CREATED, TEXT_DELETED_COUNT, TEXT_NOT_DELETED_COUNT, formatDeleteConfirm, formatBulkDeleteConfirm } from '../constants/texts.js'
import { fillForm, emptyFilters, buildFilterQuery, getRowLabel } from '../features/_shared.js'

export function useCrudPage(key, { filterDefs, emptyFormFn, validateFn = null, normalizeFn = null }) {
  const {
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
    crud: crudApi
  } = useCrud(getEndpoint(key))
  const dicts = useDictionariesStore()

  const route = useRoute()

  const filters = ref(emptyFilters(filterDefs))
  const selectedRows = ref([])
  const drawer = ref(false)
  const editId = ref(null)
  const form = ref(emptyFormFn())
  const { pending: saving, run: runSaving } = usePending()
  const {
    error: formError,
    fieldErrors: formFields,
    setError: setFormError,
    setMessage: setFormMessage,
    clearError: clearFormError
  } = useApiErrorState()
  const formViewRef = ref(null)

  async function onSearch() {
    setQuery(buildFilterQuery(filters.value, filterDefs))
    await fetch()
  }

  async function onReset() {
    filters.value = emptyFilters(filterDefs)
    setQuery({})
    await fetch()
  }

  async function onRemoveFilter(prop) {
    if (!prop) return
    filters.value = { ...filters.value, [prop]: '' }
    await onSearch()
  }

  function onCreate() {
    editId.value = null
    form.value = emptyFormFn()
    clearFormError()
    drawer.value = true
  }

  function onEdit(row) {
    editId.value = row.id
    form.value = fillForm(emptyFormFn(), row)
    clearFormError()
    drawer.value = true
  }

  async function confirmDelete(message) {
    try {
      await ElMessageBox.confirm(message, TEXT_CONFIRM_TITLE, {
        confirmButtonText: TEXT_DELETE,
        cancelButtonText: TEXT_CANCEL,
        type: BTN_WARNING,
        customClass: CONFIRM_BOX_CLASS,
        confirmButtonClass: CONFIRM_DANGER_BTN_CLASS
      })
      return true
    } catch (e) {
      return false
    }
  }

  async function onRemove(row) {
    if (!(await confirmDelete(formatDeleteConfirm(getRowLabel(row))))) return
    await remove(row.id)
    dicts.clear()
  }

  function onSelectionChange(list) {
    selectedRows.value = Array.isArray(list) ? list : []
  }

  function selectedIds() {
    return selectedRows.value.map((r) => r.id).filter(Boolean)
  }

  async function onRemoveSelected() {
    const ids = selectedIds()
    if (!ids.length) return
    if (!(await confirmDelete(formatBulkDeleteConfirm(ids.length)))) return
    const { deleted, failed } = await removeMany(ids)
    if (!failed) selectedRows.value = []
    dicts.clear()
    if (deleted > 0) {
      ElMessage.success(TEXT_DELETED_COUNT + deleted)
    }
    if (failed > 0) {
      ElMessage.warning(TEXT_NOT_DELETED_COUNT + failed)
    }
  }

  async function validateAll() {
    const ok = formViewRef.value ? await formViewRef.value.validate() : true
    if (!ok) {
      ElMessage.warning(TEXT_CHECK_FORM)
      return false
    }
    if (validateFn) {
      const learnerError = validateFn(form.value)
      if (learnerError) {
        setFormMessage(learnerError)
        ElMessage.warning(TEXT_CHECK_FORM)
        return false
      }
    }
    return true
  }

  async function onSave() {
    if (!(await validateAll())) return
    await runSaving(async () => {
      clearFormError()
      try {
        const payload = normalizeFn ? normalizeFn(form.value) : form.value
        if (editId.value) {
          await crudApi.update(editId.value, payload)
          ElMessage.success(TEXT_SAVED)
        } else {
          await crudApi.create(payload)
          ElMessage.success(TEXT_CREATED)
        }
        drawer.value = false
        dicts.clear()
        await fetch()
      } catch (e) {
        setFormError(e)
      }
    })
  }

  async function onExport(extraParams = {}) {
    const params = {
      ...buildFilterQuery(filters.value, filterDefs),
      ...(extraParams || {})
    }
    if (params[QUERY_EXPORT_SCOPE] === EXPORT_SCOPE_SELECTED) {
      const ids = selectedIds()
      if (ids.length) {
        params[QUERY_IDS] = ids.join(CSV_JOINER)
      }
    }
    await exportXlsx(buildCrudFilename(key), params)
  }

  async function initPage() {
    await fetch()
    if (shouldAutoCreate(route)) onCreate()
  }

  onMounted(initPage)

  return {
    rows,
    total,
    loading,
    exporting,
    error,
    fieldErrors,
    page,
    pageSize,
    filters,
    selectedRows,
    drawer,
    editId,
    form,
    saving,
    formError,
    formFields,
    formViewRef,
    onSearch,
    onReset,
    onRemoveFilter,
    onCreate,
    onEdit,
    onRemove,
    onSelectionChange,
    onRemoveSelected,
    onPage,
    onSize,
    onSave,
    onSortChange,
    onExport
  }
}
