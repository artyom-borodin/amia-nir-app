import { defineStore } from 'pinia'
import { makeCrud } from '../api/crud.js'
import { UI_DICT_CACHE_LIMIT } from '../constants/ui.js'
import { PAGINATION_LIMIT_KEY, isEmptyValue } from '../constants/api.js'
import { STORE_DICTS } from '../constants/stores.js'
import { getEndpoint } from '../constants/tables.js'
import { buildOptionDescriptor, inferEndpointKind } from '../utils/entityCards.js'

const inflight = {}
const rowInflight = {}
const CACHE_KEY_SEPARATOR = '|'
let cacheGeneration = 0

export function buildCacheKey(endpoint, params) {
  const norm = getEndpoint(endpoint)
  const sorted = Object.keys(params || {}).sort()
  return norm + CACHE_KEY_SEPARATOR + JSON.stringify(params || {}, sorted)
}

function buildRowKey(norm, id) {
  return norm + CACHE_KEY_SEPARATOR + id
}

function runTracked(map, key, pending, task) {
  pending[key] = true
  if (key in map) return map[key]
  const generation = cacheGeneration
  map[key] = task(generation).finally(() => {
    if (generation === cacheGeneration) {
      delete map[key]
      delete pending[key]
    }
  })
  return map[key]
}

export const useDictionariesStore = defineStore(STORE_DICTS, {
  state: () => ({
    cache: {},
    counts: {},
    byId: {},
    byLabel: {},
    rowsById: {},
    pending: {}
  }),
  actions: {
    indexRows(endpoint, rows) {
      const norm = getEndpoint(endpoint)
      const kind = inferEndpointKind(norm)
      const idMap = this.byId[norm] || (this.byId[norm] = {})
      const labelMap = this.byLabel[norm] || (this.byLabel[norm] = {})
      const rowMap = this.rowsById[norm] || (this.rowsById[norm] = {})
      for (const row of rows || []) {
        if (!row || isEmptyValue(row.id)) continue
        const { label, card } = buildOptionDescriptor(row, undefined, kind)
        idMap[row.id] = card
        rowMap[row.id] = row
        if (label) labelMap[label] = card
        if (row.subdivision_short_name) labelMap[String(row.subdivision_short_name)] = card
        if (row.subdivision_name) labelMap[String(row.subdivision_name)] = card
        if (row.name) labelMap[String(row.name)] = card
      }
      this.byId[norm] = idMap
      this.byLabel[norm] = labelMap
      this.rowsById[norm] = rowMap
    },
    async load(endpoint, params = {}) {
      const norm = getEndpoint(endpoint)
      const key = buildCacheKey(norm, params)
      if (key in this.cache) return this.cache[key]
      return runTracked(inflight, key, this.pending, async (generation) => {
        const { results, count } = await makeCrud(norm).list({
          [PAGINATION_LIMIT_KEY]: UI_DICT_CACHE_LIMIT,
          ...params
        })
        if (generation !== cacheGeneration) return null
        this.cache[key] = results
        this.counts[key] = count
        this.indexRows(norm, results)
        return results
      })
    },
    async fetchRow(endpoint, id) {
      if (isEmptyValue(id)) return null
      const norm = getEndpoint(endpoint)
      const cached = this.rowsById[norm]?.[id]
      if (cached) return cached
      const key = buildRowKey(norm, id)
      return runTracked(rowInflight, key, this.pending, async (generation) => {
        try {
          const row = await makeCrud(norm).get(id)
          if (generation !== cacheGeneration) return null
          if (row) this.indexRows(norm, [row])
          return row || null
        } catch {
          return null
        }
      })
    },
    async ensureRows(endpoint, ids) {
      const norm = getEndpoint(endpoint)
      const uniqueIds = [...new Set((ids || []).filter((id) => !isEmptyValue(id)))]
      if (!uniqueIds.length) return []
      const rows = await Promise.all(uniqueIds.map((id) => this.fetchRow(norm, id)))
      return rows.filter(Boolean)
    },
    ensureCard(endpoint, id) {
      if (isEmptyValue(id)) return null
      const norm = getEndpoint(endpoint)
      const cached = this.byId[norm]?.[id]
      if (cached) return cached
      this.fetchRow(norm, id)
      return null
    },
    peekCard(endpoint, id) {
      if (isEmptyValue(id)) return null
      return this.byId[getEndpoint(endpoint)]?.[id] || null
    },
    peekCardByLabel(endpoint, label) {
      if (isEmptyValue(label)) return null
      return this.byLabel[getEndpoint(endpoint)]?.[String(label)] || null
    },
    isCardPending(endpoint, id) {
      if (this.peekCard(endpoint, id)) return false
      const norm = getEndpoint(endpoint)
      return !!this.pending[buildRowKey(norm, id)] || !!this.pending[buildCacheKey(norm, {})]
    },
    clear() {
      cacheGeneration += 1
      this.cache = {}
      this.counts = {}
      this.byId = {}
      this.byLabel = {}
      this.rowsById = {}
      this.pending = {}
      for (const key of Object.keys(inflight)) delete inflight[key]
      for (const key of Object.keys(rowInflight)) delete rowInflight[key]
    }
  }
})
