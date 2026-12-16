import { STORAGE_ACCESS_KEY, STORAGE_REFRESH_KEY, isEmptyValue } from '../constants/api.js'
import { readStorage, writeStorage, removeStorage } from '../utils/storage.js'

export function getAccess() {
  return readStorage(STORAGE_ACCESS_KEY)
}

export function getRefresh() {
  return readStorage(STORAGE_REFRESH_KEY)
}

export function setTokens(access, refresh) {
  if (!isEmptyValue(access)) writeStorage(STORAGE_ACCESS_KEY, access)
  if (!isEmptyValue(refresh)) writeStorage(STORAGE_REFRESH_KEY, refresh)
}

export function clearTokens() {
  removeStorage(STORAGE_ACCESS_KEY)
  removeStorage(STORAGE_REFRESH_KEY)
}
