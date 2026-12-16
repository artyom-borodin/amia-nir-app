import { ref } from 'vue'
import { parseApiError } from '../api/errors.js'

export function useApiErrorState({ fallback = '' } = {}) {
  const error = ref('')
  const fieldErrors = ref({})

  function clearError() {
    error.value = ''
    fieldErrors.value = {}
  }

  function setError(err) {
    const parsed = parseApiError(err)
    error.value = parsed.message || fallback
    fieldErrors.value = parsed.fields || {}
  }

  function setMessage(message) {
    error.value = message
    fieldErrors.value = {}
  }

  return { error, fieldErrors, setError, setMessage, clearError }
}
