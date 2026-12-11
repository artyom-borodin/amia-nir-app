import { defineStore } from 'pinia'
import { makeCrud } from '../api/crud.js'
import { UI_DICT_CACHE_LIMIT } from '../constants/ui.js'
import { PAGINATION_LIMIT_KEY, isEmptyValue } from '../constants/api.js'
import { STORE_DICTS } from '../constants/stores.js'
import { getEndpoint, isServerSearchEndpoint } from '../constants/tables.js'
import { buildOptionDescriptor, inferEndpointKind } from '../utils/entityCards.js'

const inflight = {}
const rowInflight = {}

export function buildCacheKey(endpoint, params) {
  const norm = getEndpoint(endpoint)
  const sorted = Object.keys(params || {}).sort()
  return norm + '|' + JSON.stringify(params || {}, sorted)
}

export const useDictionariesStore = defineStore(STORE_DICTS, {
  state: () => ({
    cache: {},
    counts: {},
    byId: {},
    byLabel: {},
    rowsById: {}
  }),
  actions: {
    indexRows(endpoint, rows) {
      const norm = getEndpoint(endpoint)
      const kind = inferEndpointKind(norm)
      const idMap = { ...(this.byId[norm] || {}) }
      const labelMap = { ...(this.byLabel[norm] || {}) }
      const rowMap = { ...(this.rowsById[norm] || {}) }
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
      if (key in inflight) return inflight[key]
      const promise = makeCrud(norm)
        .list({ [PAGINATION_LIMIT_KEY]: UI_DICT_CACHE_LIMIT, ...params })
        .then(({ results, count }) => {
          this.cache[key] = results
          this.counts[key] = count
          this.indexRows(norm, results)
          return results
        })
        .finally(() => {
          delete inflight[key]
        })
      inflight[key] = promise
      return promise
    },
    ensureEndpoint(endpoint) {
      const norm = getEndpoint(endpoint)
      const key = buildCacheKey(norm, {})
      if (!(key in this.cache) && !(key in inflight)) {
        this.load(norm, {}).catch(() => {})
      }
    },
    async fetchRow(endpoint, id) {
      if (isEmptyValue(id)) return null
      const norm = getEndpoint(endpoint)
      const cached = this.rowsById[norm]?.[id]
      if (cached) return cached
      const key = norm + '|' + id
      if (!rowInflight[key]) {
        rowInflight[key] = makeCrud(norm)
          .get(id)
          .then((row) => {
            if (row) this.indexRows(norm, [row])
            return row || null
          })
          .catch(() => null)
          .finally(() => {
            delete rowInflight[key]
          })
      }
      return rowInflight[key]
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
      if (!isServerSearchEndpoint(norm)) {
        this.ensureEndpoint(norm)
        return this.byId[norm]?.[id] || null
      }
      this.fetchRow(norm, id)
      return null
    },
    getCard(endpoint, id) {
      return this.ensureCard(endpoint, id)
    },
    peekCard(endpoint, id) {
      if (isEmptyValue(id)) return null
      return this.byId[getEndpoint(endpoint)]?.[id] || null
    },
    peekCardByLabel(endpoint, label) {
      if (isEmptyValue(label)) return null
      return this.byLabel[getEndpoint(endpoint)]?.[String(label)] || null
    },
    clear() {
      this.cache = {}
      this.counts = {}
      this.byId = {}
      this.byLabel = {}
      this.rowsById = {}
    }
  }
})
