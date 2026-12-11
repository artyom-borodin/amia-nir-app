import { api } from './client.js'
import {
  API_REPORT_PREFIX,
  API_REPORT_DETAILS_SUFFIX,
  REPORT_FILE_DEFAULT,
  REPORT_MIME_XLSX,
  RESPONSE_TYPE_BLOB,
  exportUrl,
  API_LONG_TIMEOUT_MS
} from '../constants/api.js'
import { UI_BLOB_REVOKE_TIMEOUT_MS } from '../constants/ui.js'

export { REPORT_MIME_XLSX }

export function reportUrl(kind, forExport) {
  const base = API_REPORT_PREFIX + kind + '/'
  return forExport ? exportUrl(base) : base
}

export function reportDetailsExportUrl(kind) {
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

export function downloadBlob(blob, filename) {
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename || REPORT_FILE_DEFAULT
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => window.URL.revokeObjectURL(url), UI_BLOB_REVOKE_TIMEOUT_MS)
}
