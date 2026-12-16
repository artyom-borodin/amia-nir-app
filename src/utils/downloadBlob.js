import { UI_BLOB_REVOKE_TIMEOUT_MS } from '../constants/ui.js'

export function downloadBlob(blob, filename) {
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => window.URL.revokeObjectURL(url), UI_BLOB_REVOKE_TIMEOUT_MS)
}
