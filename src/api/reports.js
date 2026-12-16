import { api } from './client.js'
import {
  API_REPORT_PREFIX,
  API_REPORT_DETAILS_SUFFIX,
  RESPONSE_TYPE_BLOB,
  exportUrl
} from '../constants/api.js'
import { API_LONG_TIMEOUT_MS } from '../constants/config.js'

function reportUrl(kind, forExport) {
  const base = API_REPORT_PREFIX + kind + '/'
  return forExport ? exportUrl(base) : base
}

function reportDetailsExportUrl(kind) {
  return exportUrl(reportUrl(kind, false) + API_REPORT_DETAILS_SUFFIX + '/')
}

export async function getReport(kind, params = {}) {
  const res = await api.get(reportUrl(kind, false), { params, timeout: API_LONG_TIMEOUT_MS })
  return res.data
}

export async function exportReport(kind, params = {}) {
  const res = await api.get(reportUrl(kind, true), {
    params,
    responseType: RESPONSE_TYPE_BLOB,
    timeout: API_LONG_TIMEOUT_MS
  })
  return res.data
}

export async function exportDrillDetails(kind, params = {}) {
  const res = await api.get(reportDetailsExportUrl(kind), {
    params,
    responseType: RESPONSE_TYPE_BLOB,
    timeout: API_LONG_TIMEOUT_MS
  })
  return res.data
}
