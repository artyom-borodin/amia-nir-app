import { computed, ref, watch } from 'vue'
import { useDictionariesStore, buildCacheKey } from '../stores/dictionaries.js'
import { getServerSearchOrdering, isServerSearchEndpoint } from '../constants/tables.js'
import {
  QUERY_LIMIT,
  QUERY_OFFSET,
  QUERY_ORDERING,
  QUERY_SEARCH,
  isEmptyValue
} from '../constants/api.js'
import {
  DICT_VALUE_FIELD,
  DICT_LABEL_FIELD,
  UI_DICT_SEARCH_LIMIT,
  UI_SEARCH_DEBOUNCE_MS
} from '../constants/ui.js'
import {
  buildOptionDescriptor,
  buildSearchText,
  matchSearchTokens
} from '../utils/entityCards.js'
import { usePending } from './usePending.js'

export function useDictionarySelect(
  endpoint,
  labelField = DICT_LABEL_FIELD,
  paramsGetter,
  onParamsChange,
  getSelectedIds
) {
  const store = useDictionariesStore()
  const options = ref([])
  const allOptions = ref([])
  const { pending: loading, run: runLoading } = usePending()
  const loaded = ref(false)
  const currentSearchText = ref('')
  const serverSearch = isServerSearchEndpoint(endpoint)
  let loadedKey = ''
  let loadedRows = null
  let requestSeq = 0
  let serverLoaded = 0
  let serverTotal = null
  const accumulated = new Map()

  function mapRow(row) {
    const { label, card } = buildOptionDescriptor(row, labelField)
    return {
      value: row[DICT_VALUE_FIELD],
      label,
      card,
      searchText: buildSearchText(row, label, card),
      raw: row
    }
  }

  function selectedIds() {
    const raw = getSelectedIds()
    const ids = Array.isArray(raw) ? raw : [raw]
    return ids.filter((v) => !isEmptyValue(v))
  }

  function syncAccumulated() {
    allOptions.value = [...accumulated.values()]
  }

  function dedupOptions(list) {
    const seen = new Set()
    return list.filter((opt) => {
      if (seen.has(opt.value)) return false
      seen.add(opt.value)
      return true
    })
  }

  async function fetchSelectedRows() {
    const rows = await store.ensureRows(endpoint, selectedIds())
    for (const row of rows) {
      const opt = mapRow(row)
      accumulated.set(opt.value, opt)
    }
    syncAccumulated()
    return rows
  }

  function pinnedOptions() {
    return selectedIds()
      .map((id) => accumulated.get(id))
      .filter(Boolean)
  }

  async function ensureLoaded() {
    const extra = paramsGetter()
    if (extra === null) {
      loadedKey = ''
      loadedRows = null
      allOptions.value = []
      options.value = []
      return []
    }
    const params = extra || {}
    const key = buildCacheKey(endpoint, params)
    const cached = store.cache[key]
    if (cached && key === loadedKey && cached === loadedRows) {
      return allOptions.value
    }
    return runLoading(async () => {
      const rows = await store.load(endpoint, params)
      if (!rows) return null
      loadedKey = key
      loadedRows = rows
      allOptions.value = rows.map(mapRow)
      return allOptions.value
    })
  }

  async function searchLocal(text = '') {
    currentSearchText.value = text || ''
    try {
      const list = await ensureLoaded()
      if (list === null) return null
      loaded.value = true
      options.value = text ? list.filter((item) => matchSearchTokens(item, text)) : list
      return options.value
    } catch {
      return null
    }
  }

  async function searchServer(text = '', append = false) {
    const requestId = ++requestSeq
    if (!append) {
      currentSearchText.value = text || ''
      serverLoaded = 0
      serverTotal = null
    }
    return runLoading(async () => {
      try {
        if (text && !append) {
          await new Promise((resolve) => setTimeout(resolve, UI_SEARCH_DEBOUNCE_MS))
          if (requestId !== requestSeq) return null
        }
        const extra = paramsGetter()
        if (extra === null) {
          accumulated.clear()
          syncAccumulated()
          options.value = []
          loaded.value = true
          return []
        }
        const ordering = getServerSearchOrdering(endpoint)
        const params = {
          [QUERY_LIMIT]: UI_DICT_SEARCH_LIMIT,
          ...(ordering ? { [QUERY_ORDERING]: ordering } : {}),
          ...(text ? { [QUERY_SEARCH]: text } : {}),
          ...extra,
          ...(append ? { [QUERY_OFFSET]: serverLoaded } : {})
        }
        const [rows] = await Promise.all([store.load(endpoint, params), fetchSelectedRows()])
        if (!rows || requestId !== requestSeq) return null
        loaded.value = true
        const total = store.counts[buildCacheKey(endpoint, params)]
        if (total !== undefined) serverTotal = total
        const mapped = rows.map(mapRow)
        if (append) {
          for (const opt of mapped) accumulated.set(opt.value, opt)
          serverLoaded += rows.length
          options.value = dedupOptions([...options.value, ...mapped])
        } else {
          serverLoaded = rows.length
          const complete = serverTotal !== null && mapped.length >= serverTotal
          const pinned = complete ? [] : pinnedOptions()
          accumulated.clear()
          for (const opt of [...pinned, ...mapped]) accumulated.set(opt.value, opt)
          options.value = dedupOptions([...pinned, ...mapped])
        }
        syncAccumulated()
        return options.value
      } catch {
        if (requestId === requestSeq && !append) {
          options.value = pinnedOptions()
        }
        return null
      }
    })
  }

  async function loadMore() {
    if (!serverSearch || loading.value) return options.value
    if (serverTotal !== null && serverLoaded >= serverTotal) return options.value
    return searchServer(currentSearchText.value, true)
  }

  async function search(text = '') {
    return serverSearch ? searchServer(text) : searchLocal(text)
  }

  async function ensureSelected() {
    if (!selectedIds().length) return options.value
    if (!serverSearch) {
      if (loaded.value) return options.value
      return search('')
    }
    await fetchSelectedRows()
    options.value = dedupOptions([...pinnedOptions(), ...options.value])
    return options.value
  }

  watch(
    () => {
      const extra = paramsGetter()
      return extra ? buildCacheKey(endpoint, extra) : extra
    },
    async () => {
      const list = await search('')
      if (list) onParamsChange(list)
    }
  )

  const selectedLoading = computed(() =>
    selectedIds().some((id) => store.isCardPending(endpoint, id))
  )

  return { options, allOptions, loading, loaded, selectedLoading, currentSearchText, search, loadMore, ensureSelected }
}
