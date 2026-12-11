import { api } from './client.js'
import {
  baseUrl,
  itemUrl,
  exportUrl,
  PAGINATION_RESULTS_KEY,
  PAGINATION_COUNT_KEY,
  RESPONSE_TYPE_BLOB,
  API_LONG_TIMEOUT_MS
} from '../constants/api.js'

function normalizeList(data) {
  if (data && Array.isArray(data[PAGINATION_RESULTS_KEY])) {
    const results = data[PAGINATION_RESULTS_KEY]
    return { results, count: data[PAGINATION_COUNT_KEY] ?? results.length }
  }
  if (Array.isArray(data)) {
    return { results: data, count: data.length }
  }
  return { results: [], count: 0 }
}

export function makeCrud(endpoint) {
  const base = baseUrl(endpoint)
  return {
    endpoint,
    async list(params = {}) {
      const res = await api.get(base, { params })
      return normalizeList(res.data)
    },
    async get(id) {
      const res = await api.get(itemUrl(base, id))
      return res.data
    },
    async create(payload) {
      const res = await api.post(base, payload)
      return res.data
    },
    async update(id, payload) {
      const res = await api.put(itemUrl(base, id), payload)
      return res.data
    },
    async patch(id, payload) {
      const res = await api.patch(itemUrl(base, id), payload)
      return res.data
    },
    async remove(id) {
      await api.delete(itemUrl(base, id))
      return true
    },
    async exportXlsx(params = {}) {
      const res = await api.get(exportUrl(base), {
        params,
        responseType: RESPONSE_TYPE_BLOB,
        timeout: API_LONG_TIMEOUT_MS
      })
      return res.data
    }
  }
}
